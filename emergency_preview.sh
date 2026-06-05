#!/usr/bin/env bash

cd ~/savant-www || exit 1

echo
echo "========================================"
echo "APP"
echo "========================================"

sed -n '1,200p' src/App.tsx

echo
echo "========================================"
echo "MAIN"
echo "========================================"

sed -n '1,200p' src/main.tsx

echo
echo "========================================"
echo "THREESCENE"
echo "========================================"

sed -n '1,300p' src/components/ThreeScene.tsx
