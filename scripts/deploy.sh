#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Publish a fresh artifact tree to Pages. Keep source and local credentials off the hosting branch.
unset PUBLIC_API_URL VITE_PORTAL_URL
npm run build
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
remote=https://github.com/reimage-demo/ollennu-associates.git
if git ls-remote --exit-code --heads "$remote" gh-pages >/dev/null; then
  git clone -q --depth=1 --branch gh-pages "$remote" "$stage"
else
  git -C "$stage" init -q -b gh-pages
  git -C "$stage" remote add origin "$remote"
fi
rsync -a --delete --exclude=.git dist/ "$stage/"
git -C "$stage" add -A
if ! git -C "$stage" diff --cached --quiet; then
  git -C "$stage" -c user.name=reimage-demo -c user.email=reimage-demo@users.noreply.github.com commit -qm "Publish Ollennu demo"
  git -C "$stage" push origin gh-pages
fi
