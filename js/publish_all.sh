#!/bin/bash
set -e

# Fail first if any built package's type declarations don't resolve against its
# published contents (e.g. a .d.ts importing a dir missing from the package).
./check_types.sh

# Fail too if any of them needs newer JavaScript syntax than its pinned level.
node check_syntax.mjs

# A rerun after a partial release skips what already went out, and a transient
# provenance or registry error gets another try.
publish() {
    local name="$(node -p "require('./package.json').name")"
    # Private packages are build output for another package, not releases.
    if [ "$(node -p "require('./package.json').private === true")" = "true" ]; then
        echo "$name is private; not publishing"
        return 0
    fi
    local spec="$name@$(node -p "require('./package.json').version")"
    # A package's first version is published by hand, which sets up its npm
    # access, so a package not on npm yet is skipped rather than failing the
    # release after the others went out.
    local view
    if ! view="$(npm view "$name" name 2>&1)" && grep -q E404 <<< "$view"; then
        echo "::warning::$name is not on npm yet; publish its first version by hand"
        return 0
    fi
    for attempt in 1 2 3; do
        if npm view "$spec" version > /dev/null 2>&1; then
            echo "$spec is already published"
            return 0
        fi
        if npm publish "$@"; then
            return 0
        fi
        echo "Publishing $spec failed (attempt $attempt)"
        sleep 30
    done
    # The last attempt may have gone out despite its error.
    npm view "$spec" version > /dev/null 2>&1
}

for dir in ./npm/*; do
    pushd $dir > /dev/null
    echo Publishing `echo $dir | sed 's:.*/::'`
    publish "$@"
    popd > /dev/null
done
