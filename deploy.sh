#!/bin/bash

# GitHub Pages Deployment Script for Typing Master App
# Usage: ./deploy.sh OR ./deploy.sh your-repo-name

# Color output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Typing Master - GitHub Pages Deployment ===${NC}\n"

# Get repository name from argument or use default
REPO_NAME="${1:-typing-master}"

# Determine base href
echo -e "${YELLOW}Enter your GitHub username/organization (or press Enter for user pages):${NC}"
read GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
  BASE_HREF="/"
  echo -e "${BLUE}Building for User/Organization Pages (root deployment)${NC}"
else
  BASE_HREF="/${REPO_NAME}/"
  echo -e "${BLUE}Building for Project Pages at: https://${GITHUB_USER}.github.io/${REPO_NAME}${NC}"
fi

# Build with appropriate base href
echo -e "\n${YELLOW}Building application with base href: ${BASE_HREF}${NC}"
ng build --configuration production --base-href="${BASE_HREF}"

if [ $? -ne 0 ]; then
  echo -e "${RED}Build failed!${NC}"
  exit 1
fi

echo -e "${GREEN}✓ Build successful!${NC}\n"

# Create gh-pages branch and deploy
echo -e "${YELLOW}Deploying to gh-pages branch...${NC}"

# Stash current changes if any
git stash

# Create or checkout gh-pages branch
git branch -D gh-pages 2>/dev/null
git checkout --orphan gh-pages

# Copy dist files to root
echo -e "${BLUE}Copying build artifacts...${NC}"
git rm -rf .
cp -r dist/hello/* .
touch .nojekyll

# Add and commit
git add .
git commit -m "Deploy to GitHub Pages - build $(date)"

# Push to GitHub
echo -e "${YELLOW}Pushing to GitHub...${NC}"
git push -u origin gh-pages --force

# Return to master
git checkout master
git stash pop 2>/dev/null

echo -e "\n${GREEN}=== Deployment Complete ===${NC}"
echo -e "${GREEN}Your app is being deployed!${NC}"
if [ -z "$GITHUB_USER" ]; then
  echo -e "${BLUE}Visit: https://<your-username>.github.io${NC}"
else
  echo -e "${BLUE}Visit: https://${GITHUB_USER}.github.io/${REPO_NAME}${NC}"
fi
