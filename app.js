// State Management
let currentWorkbook = null;
let currentFileBlob = null;
let currentSheetName = '';
let currentSheetData = [];
let originalFileName = 'spreadsheet.xlsx';
let sessionId = 'sess_' + Math.random().toString(36).substring(2, 10);
let n8nWebhookUrl = localStorage.getItem('n8n_excel_webhook_url') || 'https://your-n8n-instance.com/webhook/05c7da6e-2bb6-4a26-94df-d5420166f1c0/chat';
let chartInstance = null;

// DOM Elements
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('file-input');
const uploadContainer = document.getElementById('upload-container');
const tableContainer = document.getElementById('table-container');
const sheetTabs = document.getElementById('sheet-tabs');
const excelTable = document.getElementById('excel-preview-table');
const tableSearch = document.getElementById('table-search');
const rowCountBadge = document.getElementById('row-count-badge');
const btnChangeFile = document.getElementById('btn-change-file');
const btnExportTop = document.getElementById('btn-export-top');
const btnOpenChart = document.getElementById('btn-open-chart');
const activeFileStatus = document.getElementById('active-file-status');

const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const btnClearChat = document.getElementById('btn-clear-chat');

const modalSettings = document.getElementById('modal-settings');
const btnConfig = document.getElementById('btn-config');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnSaveWebhook = document.getElementById('btn-save-webhook');
const webhookUrlInput = document.getElementById('webhook-url-input');

const modalChart = document.getElementById('modal-chart');
const btnCloseChart = document.getElementById('btn-close-chart');
const chartXAxis = document.getElementById('chart-x-axis');
const chartYAxis = document.getElementById('chart-y-axis');
const chartType = document.getElementById('chart-type');

// Mobile Tabs
const tabBtnData = document.getElementById('tab-btn-data');
const tabBtnChat = document.getElementById('tab-btn-chat');
const panelData = document.getElementById('panel-data');
const panelChat = document.getElementById('panel-chat');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  if (n8nWebhookUrl) {
    webhookUrlInput.value = n8nWebhookUrl;
  }
});

// Mobile Switcher Handlers
tabBtnData.addEventListener('click', () => {
  tabBtnData.className = 'flex-1 py-2.5 text-center font-semibold border-b-2 border-emerald-500 text-emerald-400 flex items-center justify-center gap-1.5';
  tabBtnChat.className = 'flex-1 py-2.5 text-center font-semibold text-slate-400 border-b-2 border-transparent flex items-center justify-center gap-1.5';
  panelData.classList.remove('hidden');
  panelChat.classList.add('hidden');
});

tabBtnChat.addEventListener('click', () => {
  tabBtnChat.className = 'flex-1 py-2.5 text-center font-semibold border-b-2 border-emerald-500 text-emerald-400 flex items-center justify-center gap-1.5';
  tabBtnData.className = 'flex-1 py-2.5 text-center font-semibold text-slate-400 border-b-2 border-transparent flex items-center justify-center gap-1.5';
  panelChat.classList.remove('hidden');
  panelData.classList.add('hidden');
});

// Settings Modal
btnConfig.addEventListener('click', () => modalSettings.classList.remove('hidden'));
btnCloseModal.addEventListener('click', () => modalSettings.classList.add('hidden'));
btnSaveWebhook.addEventListener('click', () => {
  n8nWebhookUrl = webhookUrlInput.value.trim();
  localStorage.setItem('n8n_excel_webhook_url', n8nWebhookUrl);
  modalSettings.classList.add('hidden');
  appendMessage('system', 'Webhook URL updated successfully!');
});

// Clear Chat
btnClearChat.addEventListener('click', () => {
  chatMessages.innerHTML = '';
  appendMessage('system', 'Chat history cleared.');
});

// File Upload Handlers
dropzone.addEventListener('click', () => fileInput.click());
dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('border-emerald-500', 'bg-slate-900');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('border-emerald-500', 'bg-slate-900'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('border-emerald-500', 'bg-slate-900');
  if (e.dataTransfer.files.length > 0) handleFile(e.dataTransfer.files[0]);
});
fileInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) handleFile(e.target.files[0]);
});

btnChangeFile.addEventListener('click', () => {
  uploadContainer.classList.remove('hidden');
  tableContainer.classList.add('hidden');
  btnExportTop.classList.add('hidden');
  btnOpenChart.classList.add('hidden');
  activeFileStatus.textContent = 'No spreadsheet loaded';
  fileInput.value = '';
});

// Sample Datasets
document.getElementById('btn-sample-sales').addEventListener('click', () => loadSampleSales());
document.getElementById('btn-sample-expenses').addEventListener('click', () => loadSampleExpenses());

function loadSampleSales() {
  const sampleData = [
    { "Region": "North", "Sales_Rep": "Sarah Connor", "Quarter": "Q1", "Product": "Enterprise Suite", "Revenue": 45000, "Units": 12, "Status": "Closed" },
    { "Region": "South", "Sales_Rep": "John Matrix", "Quarter": "Q1", "Product": "Pro Cloud", "Revenue": 28000, "Units": 20, "Status": "Closed" },
    { "Region": "East", "Sales_Rep": "Ellen Ripley", "Quarter": "Q2", "Product": "Enterprise Suite", "Revenue": 62000, "Units": 15, "Status": "Closed" },
    { "Region": "West", "Sales_Rep": "Rick Deckard", "Quarter": "Q2", "Product": "Starter Kit", "Revenue": 15500, "Units": 35, "Status": "Pending" },
    { "Region": "North", "Sales_Rep": "Sarah Connor", "Quarter": "Q3", "Product": "Pro Cloud", "Revenue": 51000, "Units": 28, "Status": "Closed" },
    { "Region": "South", "Sales_Rep": "John Matrix", "Quarter": "Q3", "Product": "Enterprise Suite", "Revenue": 39000, "Units": 9, "Status": "Closed" },
    { "Region": "West", "Sales_Rep": "Rick Deckard", "Quarter": "Q3", "Product": "Enterprise Suite", "Revenue": 74000, "Units": 18, "Status": "Closed" }
  ];
  loadRawJsonAsWorkbook(sampleData, "Sample_Sales_2024.xlsx");
}

function loadSampleExpenses() {
  const sampleData = [
    { "Date": "2024-01-15", "Category": "Cloud Infrastructure", "Vendor": "AWS", "Amount": 4200.50, "Department": "Engineering" },
    { "Date": "2024-01-20", "Category": "Marketing", "Vendor": "Google Ads", "Amount": 7850.00, "Department": "Growth" },
    { "Date": "2024-02-01", "Category": "Software Subscriptions", "Vendor": "Slack", "Amount": 1200.00, "Department": "Operations" },
    { "Date": "2024-02-14", "Category": "Travel & Events", "Vendor": "Delta Airlines", "Amount": 3400.20, "Department": "Sales" },
    { "Date": "2024-02-28", "Category": "Cloud Infrastructure", "Vendor": "Datadog", "Amount": 2100.00, "Department": "Engineering" }
  ];
  loadRawJsonAsWorkbook(sampleData, "Sample_Company_Expenses.xlsx");
}

function loadRawJsonAsWorkbook(jsonData, filename) {
  const ws = XLSX.utils.json_to_sheet(jsonData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const fileBlob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  fileBlob.name = filename;
  handleFile(fileBlob);
}

// Parse Excel File
function handleFile(file) {
  originalFileName = file.name || 'spreadsheet.xlsx';
  currentFileBlob = file;
  const reader = new FileReader();

  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      currentWorkbook = XLSX.read(data, { type: 'array' });

      renderSheetTabs();
      loadSheet(currentWorkbook.SheetNames[0]);

      uploadContainer.classList.add('hidden');
      tableContainer.classList.remove('hidden');
      btnExportTop.classList.remove('hidden');
      btnOpenChart.classList.remove('hidden');
      activeFileStatus.textContent = `${originalFileName} (${currentWorkbook.SheetNames.length} sheet)`;

      appendMessage('system', `Loaded **${originalFileName}** successfully. Ask any question or request a calculation!`);
    } catch (err) {
      alert('Error parsing spreadsheet: ' + err.message);
    }
  };

  reader.readAsArrayBuffer(file);
}

function renderSheetTabs() {
  sheetTabs.innerHTML = '';
  currentWorkbook.SheetNames.forEach((name, idx) => {
    const btn = document.createElement('button');
    btn.className = `px-3 py-1 text-xs rounded-lg transition font-medium whitespace-nowrap ${
      idx === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
    }`;
    btn.textContent = name;
    btn.addEventListener('click', () => {
      document.querySelectorAll('#sheet-tabs button').forEach(b => {
        b.className = 'px-3 py-1 text-xs rounded-lg transition font-medium whitespace-nowrap bg-slate-800 text-slate-400 hover:bg-slate-700';
      });
      btn.className = 'px-3 py-1 text-xs rounded-lg transition font-medium whitespace-nowrap bg-emerald-600 text-white';
      loadSheet(name);
    });
    sheetTabs.appendChild(btn);
  });
}

function loadSheet(sheetName) {
  currentSheetName = sheetName;
  const ws = currentWorkbook.Sheets[sheetName];
  currentSheetData = XLSX.utils.sheet_to_json(ws, { defval: '' });

  rowCountBadge.textContent = `${currentSheetData.length} rows`;
  renderTable(currentSheetData);
  populateChartOptions();
}

function renderTable(data) {
  excelTable.innerHTML = '';
  if (!data || data.length === 0) {
    excelTable.innerHTML = '<tr><td class="p-4 text-slate-500 text-center">Empty Sheet</td></tr>';
    return;
  }

  const columns = Object.keys(data[0]);

  // Thead
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  columns.forEach(col => {
    const th = document.createElement('th');
    th.textContent = col;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  excelTable.appendChild(thead);

  // Tbody (Preview first 100 rows)
  const tbody = document.createElement('tbody');
  const displayRows = data.slice(0, 100);
  displayRows.forEach(row => {
    const tr = document.createElement('tr');
    columns.forEach(col => {
      const td = document.createElement('td');
      td.textContent = row[col] !== undefined ? row[col] : '';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  excelTable.appendChild(tbody);
}

// Table Search Filter
tableSearch.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  if (!query) {
    renderTable(currentSheetData);
    rowCountBadge.textContent = `${currentSheetData.length} rows`;
    return;
  }

  const filtered = currentSheetData.filter(row => 
    Object.values(row).some(val => String(val).toLowerCase().includes(query))
  );

  renderTable(filtered);
  rowCountBadge.textContent = `${filtered.length} / ${currentSheetData.length} rows`;
});

// Chart.js Generator
btnOpenChart.addEventListener('click', () => {
  modalChart.classList.remove('hidden');
  updateChart();
});
btnCloseChart.addEventListener('click', () => modalChart.classList.add('hidden'));

function populateChartOptions() {
  chartXAxis.innerHTML = '';
  chartYAxis.innerHTML = '';
  if (!currentSheetData.length) return;

  const cols = Object.keys(currentSheetData[0]);
  cols.forEach(col => {
    const optX = document.createElement('option');
    optX.value = col;
    optX.textContent = col;
    chartXAxis.appendChild(optX);

    const optY = document.createElement('option');
    optY.value = col;
    optY.textContent = col;
    chartYAxis.appendChild(optY);
  });

  // Try auto-selecting numeric column for Y-axis
  const numCol = cols.find(c => typeof currentSheetData[0][c] === 'number');
  if (numCol) chartYAxis.value = numCol;
}

[chartXAxis, chartYAxis, chartType].forEach(el => el.addEventListener('change', updateChart));

function updateChart() {
  if (!currentSheetData.length) return;
  const ctx = document.getElementById('active-chart-canvas').getContext('2d');
  const xCol = chartXAxis.value;
  const yCol = chartYAxis.value;
  const type = chartType.value;

  const labels = currentSheetData.slice(0, 20).map(r => r[xCol] || 'N/A');
  const dataValues = currentSheetData.slice(0, 20).map(r => Number(r[yCol]) || 0);

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: type,
    data: {
      labels: labels,
      datasets: [{
        label: `${yCol} by ${xCol}`,
        data: dataValues,
        backgroundColor: [
          '#10b981', '#06b6d4', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6'
        ],
        borderColor: '#10b981',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11 } } }
      },
      scales: type !== 'pie' ? {
        x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: '#1e293b' } },
        y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: '#1e293b' } }
      } : {}
    }
  });
}

// Export to .xlsx
btnExportTop.addEventListener('click', exportExcel);

function exportExcel() {
  if (!currentWorkbook) return;
  XLSX.writeFile(currentWorkbook, `updated_${originalFileName}`);
}

// AI Chat Interaction
chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  chatInput.value = '';
  appendMessage('user', message);
  const typingId = appendTyping();

  try {
    const response = await sendToN8n(message);
    removeMessage(typingId);

    const replyText = response.output || response.text || (typeof response === 'string' ? response : JSON.stringify(response));
    appendMessage('bot', replyText);
  } catch (err) {
    removeMessage(typingId);
    appendMessage('bot', `⚠️ **Could not connect to n8n backend**: ${err.message}\n\nMake sure your n8n workflow is **Active** and that your webhook URL in **API Config** is set correctly.`);
  }
});

// Quick Prompts
document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    chatInput.value = btn.textContent.trim().replace(/^[^\w]+/, '');
    chatForm.dispatchEvent(new Event('submit'));
  });
});

// Send request to n8n Webhook
async function sendToN8n(userMessage) {
  // If user hasn't configured a custom domain, use local simulator
  if (!n8nWebhookUrl || n8nWebhookUrl.includes('your-n8n-domain')) {
    return simulateLocalAI(userMessage);
  }

  // Create FormData to send both message and actual binary file to n8n Chat Trigger
  const formData = new FormData();
  formData.append('chatInput', userMessage);
  formData.append('sessionId', sessionId);
  formData.append('action', 'sendMessage');

  if (currentFileBlob) {
    formData.append('file', currentFileBlob, originalFileName);
  }

  const res = await fetch(n8nWebhookUrl, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await res.json();
  } else {
    const text = await res.text();
    return { output: text };
  }
}

// Built-in offline fallback simulator
function simulateLocalAI(msg) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!currentSheetData.length) {
        resolve({ output: "Please upload an Excel or CSV file first so I can analyze it for you!" });
        return;
      }

      const cols = Object.keys(currentSheetData[0]);
      const lower = msg.toLowerCase();

      if (lower.includes('summary') || lower.includes('overview')) {
        resolve({
          output: `### 📊 Executive Summary\n\n- **File**: \`${originalFileName}\`\n- **Total Rows**: **${currentSheetData.length}**\n- **Columns (${cols.length})**: ${cols.map(c => `\`${c}\``).join(', ')}\n\nTo connect this to your live **Gemini AI Agent**, click **API Config** in the top right and enter your live n8n URL!`
        });
      } else if (lower.includes('export') || lower.includes('download')) {
        exportExcel();
        resolve({ output: "✅ Your Excel file download has started!" });
      } else {
        resolve({
          output: `I received your question: *"${msg}"*.\n\nTo enable full real-time reasoning with Gemini, click **API Config** and paste your n8n Production Webhook URL!`
        });
      }
    }, 600);
  });
}

// UI Message Renderers
function appendMessage(role, text) {
  const msgDiv = document.createElement('div');
  const msgId = 'msg_' + Date.now();
  msgDiv.id = msgId;

  if (role === 'user') {
    msgDiv.className = 'flex gap-3 max-w-xl ml-auto justify-end';
    msgDiv.innerHTML = `
      <div class="bg-emerald-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-xs md:text-sm leading-relaxed shadow-md">
        ${escapeHtml(text)}
      </div>
    `;
  } else if (role === 'bot') {
    msgDiv.className = 'flex gap-3 max-w-xl';
    msgDiv.innerHTML = `
      <div class="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
        <i data-lucide="bot" class="w-4 h-4"></i>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-sm p-4 text-xs md:text-sm text-slate-200 leading-relaxed shadow-md chat-markdown">
        ${marked.parse(text)}
      </div>
    `;
  } else {
    msgDiv.className = 'text-center my-2';
    msgDiv.innerHTML = `<span class="text-[11px] px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-400">${marked.parseInline(text)}</span>`;
  }

  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  lucide.createIcons();
  return msgId;
}

function appendTyping() {
  const id = 'typing_' + Date.now();
  const div = document.createElement('div');
  div.id = id;
  div.className = 'flex gap-3 max-w-xl';
  div.innerHTML = `
    <div class="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
      <i data-lucide="bot" class="w-4 h-4"></i>
    </div>
    <div class="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 text-slate-400 flex items-center gap-1.5 shadow-md">
      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce"></span>
      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]"></span>
      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]"></span>
    </div>
  `;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  lucide.createIcons();
  return id;
}

function removeMessage(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
