# 🚨 MARTY IS A FRAUD — Public Warning Website

This repository contains a high-impact, responsive, modern static website issuing a public warning regarding **Marty** (websites development non-payment scammer, defaulted on **kelvo.online**).

---

## ⚡ How to Deploy on Render.com (Free Static Site)

Deploying this website on **Render** takes less than **1 minute**:

### Option 1: GitHub / GitLab Repository (Recommended)
1. Push this folder to a GitHub or GitLab repository:
   ```bash
   git init
   git add .
   git commit -m "Marty Fraud Warning Site"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. Go to [Render Dashboard](https://dashboard.render.com/) and click **New +** -> **Static Site**.
3. Connect your GitHub repository.
4. Set the following settings:
   - **Name**: `marty-fraud-alert`
   - **Build Command**: *(Leave empty)*
   - **Publish Directory**: `./` (or `.`)
5. Click **Create Static Site**. Your site will be live instantly!

---

### Option 2: Drag & Drop / Direct Render Blueprint
Render automatically detects the included `render.yaml` file if connected to a Blueprint repository.

---

## 💻 Local Preview
To test the website locally:
```bash
npm start
```
Open `http://localhost:3000` in your browser.
