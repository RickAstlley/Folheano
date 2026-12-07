# OpenChatCut: editor de vídeo do Folheano

Decisão (2026-12-07): para editar vídeo com a LLM no computador da nuvem, usamos **só o
[OpenChatCut](https://github.com/0xsline/OpenChatCut)** (AGPL-3.0). É um editor com timeline
(React + Remotion) que a LLM controla por MCP. A pessoa pode abrir o mesmo projeto no navegador
e continuar à mão.

## Por que ele

Testamos cinco editores open source no mesmo trecho de um review (corte de 5 s a 17 s, título,
export 1080×1920 a 60 fps):

| Editor | Resultado |
|---|---|
| OpenChatCut | Funcionou. Editor web + MCP com 46 ferramentas; edita e exporta sem navegador aberto. 12 s exportados em ~1 min. **Escolhido.** |
| MakeMyClip | Funcionou (CLI, MCP e timeline no navegador), mas é focado em vídeo de gente falando. |
| Kinocut | Funcionou, mas só CLI/MCP sobre FFmpeg, sem editor visual. |
| OpenCut classic | Abre e exporta, mas só por cliques (Playwright), sem API. Export lento (5,5 min para 30 s). |
| OpenCut (reescrita) | O editor ainda é "Coming soon". |

## Instalar e subir

```bash
bash scripts/openchatcut/setup.sh /mnt/project-files/videos
```

O script:
- baixa o Node 24 para `~/node24` (o OpenChatCut pede Node >= 24.22.1; a imagem tem 22);
- clona em `~/editores/OpenChatCut` (mude com `OCC_DIR`);
- instala sem CUDA (`ONNXRUNTIME_NODE_INSTALL=skip`) e libera os scripts de instalação que o
  npm 11 bloqueia (esbuild, ffmpeg-static, ffprobe, koffi, protobufjs, onnxruntime-node);
- põe a pasta de mídia em `AGENT_IMPORT_ROOTS` no `.env.local` (sem isso o MCP não importa
  arquivos locais);
- sobe `npm run dev` em http://127.0.0.1:5199 (log em `/tmp/openchatcut.log`) e mostra o token.

O container da nuvem dorme: se a porta 5199 parar de responder, rode o script de novo (ele
pula o que já está instalado).

## MCP

- Endpoint: `http://127.0.0.1:5199/api/external-mcp/mcp` (Streamable HTTP).
- Token: `~/.openchatcut/dev-profiles/<perfil>/mcp-token`, enviado como
  `Authorization: Bearer <token>`. Cada checkout tem seu perfil. `OPENCHATCUT_MCP_TOKEN` no
  `.env.local` **não** foi lido no teste; use o arquivo.
- Para registrar no Claude Code:
  `claude mcp add --transport http openchatcut http://127.0.0.1:5199/api/external-mcp/mcp --header "Authorization: Bearer <token>"`

### Fluxo que funciona

1. `create_project` (1080×1920, 60 fps) e `target_project`.
2. `begin_edit_session` com `approvalMode: "auto"` (sem navegador, o modo é "offline").
3. `import_asset` com caminho absoluto dentro de `AGENT_IMPORT_ROOTS`.
4. `edit_track` `create` para uma faixa V2 **antes** de pôr texto. Texto na mesma faixa do
   vídeo vai para depois dele, e o vídeo fica mais longo.
5. `edit_item` com `adds` (vídeo com `sourceStartSeconds`/`sourceEndSeconds`; texto com
   `track` = id da V2).
6. `review_edit_session` aplica tudo de uma vez.
7. Para exportar, **feche a conexão MCP e abra outra**, chame `target_project` e
   `begin_edit_session` de novo. Na mesma conexão o servidor responde `stale`.
8. `export_video` devolve `filePath` com o MP4 (em `~/.openchatcut/dev-profiles/.../media/uploads/`).

`scripts/openchatcut/exemplo.mjs` faz exatamente isso:

```bash
~/node24/bin/node scripts/openchatcut/exemplo.mjs /mnt/project-files/videos/X.mp4 5 17 "TÍTULO"
```

O projeto também abre no navegador em `http://127.0.0.1:5199/#/editor/<id>` (Playwright serve
para tirar print da timeline).

## Ainda não testado

Balões sincronizados com a fala, legenda palavra por palavra e o pipeline do SumiSeita dentro
do OpenChatCut. Os recursos de IA embutidos (agente interno, geração, transcrição) pedem chaves
em Settings e não foram configurados.
