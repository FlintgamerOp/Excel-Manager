# 🚀 Launch Your Excel AI Agent Publicly (Free & In 60 Seconds)

Follow any of these 3 methods to publish your website so anyone on the internet can use it:

---

## ⚡ Method 1: Netlify Drop (Fastest — 60 Seconds, No Account Required)

1. Open your browser and navigate to: **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag and drop the folder:
   `C:\Users\Sarim Damri\.gemini\antigravity\scratch\excel-ai-agent-web`
3. Netlify will immediately upload and host the website.
4. You will get a live public link (e.g. `https://sheetmind-ai.netlify.app`).

---

## 🌐 Method 2: Vercel (Recommended for Custom Domains)

1. Create a free account on **[vercel.com](https://vercel.com)**.
2. Install Vercel CLI (optional) or push this folder to GitHub.
3. If using GitHub:
   - Click **Add New Project** on Vercel.
   - Select your GitHub repo and click **Deploy**.
4. Your site will be live instantly with automated HTTPS!

---

## 🐙 Method 3: GitHub Pages

1. Create a repository on GitHub (e.g., `excel-ai-agent`).
2. Push your files:
   ```bash
   cd "C:\Users\Sarim Damri\.gemini\antigravity\scratch\excel-ai-agent-web"
   git init
   git add .
   git commit -m "Public Launch"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/excel-ai-agent.git
   git push -u origin main
   ```
3. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Branch**, select `main` and `/ (root)`.
   - Click **Save**.
4. Your site will be live at `https://YOUR_USERNAME.github.io/excel-ai-agent`.

---

## 🔌 Connecting to Your Live n8n Agent

Once your website is deployed:
1. Open the public website link.
2. Click **API Config** in the top right corner.
3. Paste your n8n Production Webhook URL:
   `https://<YOUR-N8N-DOMAIN>/webhook/05c7da6e-2bb6-4a26-94df-d5420166f1c0/chat`
4. Click **Save Configuration**.

Now, anyone visiting your link can upload their Excel spreadsheets and interact directly with your AI Agent!
