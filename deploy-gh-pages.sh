#!/bin/bash

REPO_NAME=$1

if [ -z "$REPO_NAME" ]; then
  echo "Usage: ./deploy-gh-pages.sh <repo-name>"
  exit 1
fi

echo "Creating GitHub repository..."
gh repo create "$REPO_NAME" --public --confirm

echo "Setting git remote..."
git init
git branch -M main
git remote remove origin 2>/dev/null
git remote add origin git@github.com:shameemsanoodh/$REPO_NAME.git

echo "Updating vite base path..."
sed -i "s|base: .*|base: \"/$REPO_NAME/\",|g" vite.config.ts

echo "Updating package.json..."
node -e "
let pkg=require('./package.json');
pkg.homepage='https://shameemsanoodh.github.io/$REPO_NAME';
pkg.scripts.predeploy='npm run build';
pkg.scripts.deploy='gh-pages -d dist';
require('fs').writeFileSync('package.json', JSON.stringify(pkg,null,2));
"

echo "Installing dependencies..."
npm install

echo "Committing source..."
git add .
git commit -m 'Initial commit'
git push -u origin main

echo "Building project..."
npm run build

echo "Deploying to gh-pages..."
npx gh-pages -d dist

echo ""
echo "-------------------------------------------------"
echo "Now go to:"
echo "GitHub → $REPO_NAME → Settings → Pages"
echo "Select:"
echo "Source: Deploy from branch"
echo "Branch: gh-pages"
echo "Folder: / (root)"
echo ""
echo "Your site will be live at:"
echo "https://shameemsanoodh.github.io/$REPO_NAME/"
echo "-------------------------------------------------"
