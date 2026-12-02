#!/usr/bin/env bash
# One-time setup: installs dev tools, creates the first commit with your PERSONAL
# identity (this repo only — your work git config is not touched), and pushes to
# github.com/syedwasimahmed2803/dsa-typescript.
set -euo pipefail

GH_USER="syedwasimahmed2803"
REPO="dsa-typescript"
cd "$(dirname "$0")"

for cmd in git node npm; do
  command -v "$cmd" >/dev/null || { echo "Missing $cmd — install it first."; exit 1; }
done

[ -d .git ] || git init -b main

echo ""
read -r -p "Your name for personal commits: " NAME
read -r -p "Email on your PERSONAL GitHub account: " EMAIL
git config user.name "$NAME"      # local to this repo only
git config user.email "$EMAIL"    # local to this repo only

echo ""
echo "Installing TypeScript + Vitest..."
npm install --save-dev typescript vitest @types/node

git add -A
git commit -m "Day 1: project setup and arrays & hashing problems" || echo "(nothing new to commit)"

# Putting your username in the URL makes git ask for (and remember) your personal
# credentials separately from your work account.
REMOTE="https://${GH_USER}@github.com/${GH_USER}/${REPO}.git"
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

echo ""
echo "Now create the empty repo on GitHub (signed in as ${GH_USER}):"
echo "  https://github.com/new?name=${REPO}"
echo "Leave README, .gitignore and license UNCHECKED, click Create, then come back here."
read -r -p "Press Enter once the repo exists... "

echo ""
echo "Pushing. If asked for a password, paste a Personal Access Token for ${GH_USER}"
echo "(github.com/settings/tokens -> classic token with the 'repo' scope), not your password."
git push -u origin main

echo ""
echo "Done: https://github.com/${GH_USER}/${REPO}"
