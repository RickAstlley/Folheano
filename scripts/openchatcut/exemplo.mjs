// Exemplo de edição pelo MCP do OpenChatCut, sem navegador (modo offline).
// Corta um trecho, põe um título numa faixa por cima e exporta.
// Uso: node exemplo.mjs <video.mp4> <inicioSeg> <fimSeg> "<titulo>"
// Precisa do OpenChatCut rodando (setup.sh) e da pasta do vídeo em AGENT_IMPORT_ROOTS.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OCC = process.env.OCC_DIR ?? path.join(os.homedir(), 'editores/OpenChatCut');
const sdk = path.join(OCC, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client');
const { Client } = await import(path.join(sdk, 'index.js'));
const { StreamableHTTPClientTransport } = await import(path.join(sdk, 'streamableHttp.js'));

const [video, ini, fim, titulo] = process.argv.slice(2);
if (!video || ini === undefined || fim === undefined) {
  console.error('uso: node exemplo.mjs <video.mp4> <inicioSeg> <fimSeg> "<titulo>"');
  process.exit(1);
}
const profiles = path.join(os.homedir(), '.openchatcut/dev-profiles');
// Cada checkout tem seu perfil; sem OPENCHATCUT_MCP_TOKEN, usa o token mais recente.
const newest = fs.readdirSync(profiles).map((d) => path.join(profiles, d, 'mcp-token'))
  .filter((f) => fs.existsSync(f)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
const token = process.env.OPENCHATCUT_MCP_TOKEN ?? fs.readFileSync(newest, 'utf8').trim();

let client;
const connect = async () => {
  client = new Client({ name: 'folheano', version: '1' });
  await client.connect(new StreamableHTTPClientTransport(
    new URL('http://127.0.0.1:5199/api/external-mcp/mcp'),
    { requestInit: { headers: { Authorization: `Bearer ${token}` } } },
  ));
};
await connect();
const call = async (name, args) => {
  const r = await client.callTool({ name, arguments: args }, undefined, { timeout: 900000 });
  const text = r.content.map((c) => c.text).join('\n');
  if (r.isError) throw new Error(`${name}: ${text}`);
  console.log(`ok ${name}`);
  return JSON.parse(text);
};

const { id: pid } = await call('create_project', {
  name: titulo || path.basename(video), compositionWidth: 1080, compositionHeight: 1920, fps: 60,
});
await call('target_project', { projectId: pid });

// Sessão 1: editar e aplicar.
let s = await call('begin_edit_session', { clientName: 'Claude', approvalMode: 'auto', editorProjectId: pid });
let E = { editSessionId: s.editSessionId, editorProjectId: pid };
const { imported } = await call('import_asset', { path: path.resolve(video), ...E });
// Texto na mesma faixa do vídeo vai para depois dele: cria a V2 antes.
const { created } = await call('edit_track', { action: 'create', json: JSON.stringify({ trackType: 'video' }), ...E });
await call('edit_item', { ...E, adds: [
  { type: 'video', assetId: imported[0].id, track: 'track_v1', fromFrame: 0,
    sourceStartSeconds: Number(ini), sourceEndSeconds: Number(fim) },
  ...(titulo ? [{ type: 'text', text: titulo, track: created[0].id, fromFrame: 0,
    durationInFrames: 240, fontSize: 90, color: '#FFC93C' }] : []),
] });
await call('review_edit_session', { ...E, summary: 'corte + título' });

// Sessão 2: exportar. Depois de aplicar, a conexão MCP fica "stale": reconecta.
await client.close();
await connect();
await call('target_project', { projectId: pid });
s = await call('begin_edit_session', { clientName: 'Claude', approvalMode: 'auto', editorProjectId: pid });
E = { editSessionId: s.editSessionId, editorProjectId: pid };
const out = await call('export_video', { name: 'saida', timeoutSeconds: 900, ...E });
await call('discard_edit_session', E);
await client.close();
console.log(`editor: http://127.0.0.1:5199/#/editor/${pid}`);
console.log(`vídeo: ${out.filePath}`);
