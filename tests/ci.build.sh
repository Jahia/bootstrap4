#!/bin/bash
source ./set-env.sh

# ci.build deploys EVERY *-SNAPSHOT.jar it finds here, so the directory must exist but
# must never be seeded by hand: a leftover from a renamed artifactId would be deployed
# alongside the current one. bootstrap4-core sorts before bootstrap4-components, so the
# core module is installed first.
mkdir -p ./artifacts
rm -f ./artifacts/*.jar

for module in bootstrap4-core bootstrap4-components; do
  if [[ -e ../${module}/target ]]; then
    cp ../${module}/target/${module}-*-SNAPSHOT.jar ./artifacts/
  fi
done
rm -f ./artifacts/*-sources.jar ./artifacts/*-javadoc.jar

version=$(node -p "require('./package.json').devDependencies['@jahia/cypress']")
echo Using @jahia/cypress@$version...
npx --yes --package @jahia/cypress@$version ci.build
