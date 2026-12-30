#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run check
if [[ ! -d ios/App ]]; then
  npx cap add ios --packagemanager SPM
fi
npx cap sync ios
python3 scripts/configure-ios.py

python3 scripts/check-ios.py
