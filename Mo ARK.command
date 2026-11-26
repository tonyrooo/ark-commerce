#!/bin/zsh
set -eu

cd -- "${0:A:h}"
node_path=$(command -v node || true)
bundled_node='/Applications/ChatGPT.app/Contents/Resources/node'
version=''
if [[ -n "$node_path" ]]; then
  version=$("$node_path" --version 2>/dev/null || true)
  version=${version#v}
fi
if [[ "${version%%.*}" != <-> ]] || (( ${version%%.*} < 24 )); then
  if [[ ! -x "$bundled_node" ]]; then
    print -u2 'Cần Node.js 24 trở lên để chạy ARK.'
    exit 1
  fi
  node_path="$bundled_node"
fi

export PORT=4173

print 'Mở ARK tại http://127.0.0.1:4173/ khi máy chủ sẵn sàng.'
exec "$node_path" scripts/preview.mjs
