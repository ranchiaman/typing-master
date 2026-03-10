# GitHub Pages Deployment Guide - Typing Master

This guide will help you deploy your Typing Master application to GitHub Pages.

## Prerequisites

- GitHub account
- Git installed locally
- Your application code committed to a local Git repository (already done ✓)

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository with name: **typing-master** (or any name you prefer)
3. **Choose:** Public (required for free GitHub Pages)
4. Do NOT initialize with README (you already have one)
5. Click **Create repository**
6. Copy the repository URL (HTTPS or SSH)

## Step 2: Add Remote to Local Repository

```bash
git remote add origin https://github.com/YOUR-USERNAME/typing-master.git
git branch -M main
```

## Step 3: Deploy to GitHub Pages

Choose one of these methods:

### Method A: Using Windows Batch Script (Easiest for Windows)

```bash
# From your project root directory
deploy.bat typing-master
```

Then follow the interactive prompts to select your deployment type.

### Method B: Using PowerShell Commands (Manual)

```powershell
# Step 1: Build with production config
ng build --configuration production --base-href="/typing-master/"

# Step 2: Create gh-pages branch
git checkout --orphan gh-pages
git rm -rf .
Copy-Item -Path "dist/hello/*" -Destination "." -Recurse

# Step 3: Create .nojekyll file (tells GitHub to use our Angular routing)
"" | Out-File -FilePath ".nojekyll" -Encoding UTF8

# Step 4: Commit and push
git add .
git commit -m "Deploy to GitHub Pages"
git push -u origin gh-pages --force

# Step 5: Return to main branch
git checkout main
```

### Method C: Using GitHub Actions (Recommended - Automatic Deployments)

Create `.github/workflows/gh-pages.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main, master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build -- --configuration production --base-href="/typing-master/"
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist/hello
```

## Step 4: Configure GitHub Pages Settings

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages** (or directly: github.com/YOUR-USERNAME/typing-master/settings/pages)
3. **Source** should be set to:
   - Deploy from branch: `gh-pages`
   - Folder: `/ (root)`
4. Click **Save**

## Step 5: Access Your Application

- **User/Organization Pages**: `https://YOUR-USERNAME.github.io`
- **Project Pages**: `https://YOUR-USERNAME.github.io/typing-master`

The deployment may take **2-5 minutes**. Check the "Deployments" tab in your GitHub repo to monitor progress.

## Important Notes

### Base Href Configuration

The `--base-href` flag in the build command is crucial:

- **For User Pages** (`https://YOUR-USERNAME.github.io`): Use `--base-href="/"`
- **For Project Pages** (`https://YOUR-USERNAME.github.io/repo-name/`): Use `--base-href="/repo-name/"`

If you get 404 errors after deployment, the base href is likely incorrect.

### Routing (SPA)

Since this is a Single Page Application, you may need a `404.html` file to handle routing:

Create `dist/hello/404.html` with the same content as `index.html`. GitHub Pages will serve this for undefined routes, allowing Angular Router to handle navigation.

### LocalStorage

Your progress data uses LocalStorage which works fine with GitHub Pages. Each browser will have its own separate storage.

## Troubleshooting

### Issue: App opens but shows 404 errors on navigation

**Solution:** 
- Check that base href is correct for your deployment type
- Ensure 404.html is included in the deployment

### Issue: Styles not loading

**Solution:**
- Clear browser cache (Ctrl+Shift+Delete)
- Verify TailwindCSS build succeeded

### Issue: GitHub Pages still showing old version

**Solution:**
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Wait another few minutes for GitHub to update
- Check the deployment status in GitHub Actions

## Updates and Redeployment

To update your application after making changes:

```bash
git add .
git commit -m "Your update message"
git push origin main  # Push to main branch

# Then redeploy using one of the methods above
```

If using GitHub Actions (Method C), deployment happens automatically on every push!

## Custom Domain

To use a custom domain:

1. Add CNAME record to your domain DNS pointing to `YOUR-USERNAME.github.io`
2. In GitHub repo Settings → Pages, add your custom domain
3. GitHub will automatically handle SSL certificate

---

**Need Help?** 
- GitHub Pages Documentation: https://docs.github.com/en/pages
- Angular Deployment: https://angular.io/guide/deployment
