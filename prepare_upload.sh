#!/usr/bin/env bash

cd ~/savant-www || exit 1

rm -rf node_modules

tar -czf savant-www.tar.gz \
src \
public \
package.json \
vite.config.ts \
tsconfig.json \
index.html

ls -lah savant-www.tar.gz
