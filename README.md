# 📊 Excel AI Agent Website (n8n Powered)

A modern, responsive web application for interacting with Excel files using AI. Users can drag and drop `.xlsx` spreadsheets, view live interactive data tables, ask questions, perform calculations, make edits, and download the modified spreadsheet.

---

## 🚀 Features

- **Live Excel Viewer**: Instant client-side parsing using SheetJS (supports `.xlsx`, `.xls`, `.csv`).
- **Interactive Multi-sheet Tabs**: Switch between different sheets dynamically.
- **AI Chat Assistant**: Powered by your n8n AI Agent backend.
- **One-Click Download**: Generates and downloads updated `.xlsx` files.
- **Zero Build Setup**: Pure HTML5, Tailwind CSS, Lucide icons, and Vanilla JS.

---

## 🛠️ How to Connect to n8n

### 1. In your n8n Workflow:
1. Replace or connect the entry point with a **Webhook Node**:
   - **HTTP Method**: `POST`
   - **Path**: `excel-agent`
   - **Response Mode**: `When Last Node Finishes` (or `Using 'Respond to Webhook' Node`)
2. Connect the **Webhook Node** to your **AI Agent**.
3. Activate the workflow and copy the **Production Webhook URL**:
   `https://your-n8n-instance.com/webhook/excel-agent`

### 2. In the Website:
1. Open the website.
2. Click **n8n Webhook Settings** in the top header.
3. Paste your n8n Production Webhook URL and click **Save Settings**.

---

## 🌐 How to Host & Share for Free

### Option A: Deploy on Vercel (1 Minute)
1. Push this folder to a GitHub repository.
2. Go to [Vercel.com](https://vercel.com) and click **Add New Project**.
3. Select your GitHub repository and click **Deploy**.

### Option B: Deploy on Netlify
1. Drag and drop this folder directly into [Netlify Drop](https://app.netlify.com/drop).
2. You will get a free public URL (e.g. `https://your-excel-agent.netlify.app`).

### Option C: GitHub Pages
1. Push to GitHub.
2. Go to **Repository Settings** > **Pages** > Select `main` branch `/ (root)` and click **Save**.

---

## 💻 Local Testing
To open and preview locally on your computer:
- Simply double-click `index.html` in your browser, or run a simple local server:
```bash
npx serve .
# or
python -m http.server 3000
```
