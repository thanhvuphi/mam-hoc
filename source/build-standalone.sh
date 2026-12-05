#!/bin/sh
set -eu
cd "$(dirname "$0")"
node_modules/.bin/esbuild standalone.tsx --bundle --jsx=automatic --minify --define:process.env.NODE_ENV='"production"' --outfile=../public/app.js
node_modules/.bin/esbuild grading.ts --bundle --platform=node --format=esm --outfile=../grading.mjs
cp -R public/. ../public/
