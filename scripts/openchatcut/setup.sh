#!/usr/bin/env bash
# Instala e sobe o OpenChatCut no computador da nuvem (Linux x64).
# Uso: bash scripts/openchatcut/setup.sh [pasta-de-midia]
set -euo pipefail
DIR=${OCC_DIR:-$HOME/editores/OpenChatCut}
MEDIA=${1:-/mnt/project-files/videos}

# Node >= 24.22.1 (o da imagem é 22)
if [ ! -x "$HOME/node24/bin/node" ]; then
  V=$(curl -s https://nodejs.org/dist/index.json | python3 -c "import json,sys;print([x['version'] for x in json.load(sys.stdin) if x['version'].startswith('v24.')][0])")
  curl -sL "https://nodejs.org/dist/$V/node-$V-linux-x64.tar.xz" | tar xJ -C "$HOME"
  mv "$HOME/node-$V-linux-x64" "$HOME/node24"
fi
export PATH=$HOME/node24/bin:$PATH

[ -d "$DIR" ] || git clone --depth 1 https://github.com/0xsline/OpenChatCut "$DIR"
cd "$DIR"
# Sem CUDA; o npm 11 bloqueia scripts de instalação, então libera os necessários e reconstrói.
export ONNXRUNTIME_NODE_INSTALL=skip
npm install --no-audit --no-fund
for p in esbuild ffmpeg-static @ffprobe-installer/linux-x64 koffi protobufjs onnxruntime-node; do
  npm install-scripts approve "$p" >/dev/null
done
npm rebuild esbuild ffmpeg-static @ffprobe-installer/linux-x64 koffi protobufjs onnxruntime-node
git checkout -- package.json  # o approve mexe no package.json

[ -f .env.local ] || cp .env.example .env.local
grep -q '^AGENT_IMPORT_ROOTS=' .env.local || echo "AGENT_IMPORT_ROOTS=$MEDIA,/tmp" >> .env.local

nohup npm run dev > /tmp/openchatcut.log 2>&1 &
for _ in $(seq 60); do curl -sf -o /dev/null http://127.0.0.1:5199/ && break; sleep 2; done
echo "Editor: http://127.0.0.1:5199"
echo "Token MCP: $(ls -t "$HOME"/.openchatcut/dev-profiles/*/mcp-token | head -1 | xargs cat)"
