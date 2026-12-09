#!/bin/bash
# Publishes every package build.mjs wrote that npm doesn't have yet, so a run
# that stopped part way can be run again. Arguments go to npm publish, such
# as --dry-run.
set -e
cd "$(dirname "${BASH_SOURCE[0]}")/out"

for package in */; do
    name=$(node -p "require('./${package}package.json').name")
    version=$(node -p "require('./${package}package.json').version")
    if npm view "$name@$version" version >/dev/null 2>&1; then
        echo "$name@$version is already published"
        continue
    fi
    (cd "$package" && npm publish --access public "$@")
done
