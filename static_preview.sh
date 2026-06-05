#!/usr/bin/env bash

cd ~/savant-www || exit 1

python3 -m http.server 3000
