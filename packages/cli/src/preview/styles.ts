export const PREVIEW_STYLES = `    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --card-border: #334155;
      --text-main: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #f59e0b;
      --accent-hover: #d97706;
      --success: #10b981;
      --danger: #ef4444;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    header {
      background: var(--card-bg);
      border-bottom: 1px solid var(--card-border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .header-left { display: flex; align-items: center; gap: 12px; }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 600;
      background: rgba(16, 185, 129, 0.15);
      color: var(--success);
      border: 1px solid rgba(16, 185, 129, 0.3);
    }
    .badge.disconnected {
      background: rgba(239, 68, 68, 0.15);
      color: var(--danger);
      border-color: rgba(239, 68, 68, 0.3);
    }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
    .main-layout {
      display: grid;
      grid-template-columns: 1fr 340px;
      flex: 1;
      height: calc(100vh - 61px);
    }
    .player-area {
      overflow-y: auto;
      padding: 40px 24px;
      display: flex;
      justify-content: center;
    }
    .story-card {
      width: 100%;
      max-width: 680px;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 16px;
      padding: 32px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
      height: fit-content;
    }
    .scene-meta {
      font-size: 13px;
      color: var(--text-muted);
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid var(--card-border);
      padding-bottom: 12px;
    }
    .prose-block {
      line-height: 1.8;
      font-size: 17px;
      margin-bottom: 24px;
    }
    .prose-block p { margin-bottom: 14px; }
    .dialogue {
      background: rgba(245, 158, 11, 0.08);
      border-left: 3px solid var(--accent);
      padding: 10px 16px;
      border-radius: 0 8px 8px 0;
      margin-bottom: 14px;
    }
    .dialogue-speaker {
      font-weight: 700;
      color: var(--accent);
      margin-bottom: 4px;
    }
    .choices-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 24px;
    }
    .choice-btn {
      background: #283548;
      border: 1px solid var(--card-border);
      color: var(--text-main);
      padding: 14px 20px;
      border-radius: 10px;
      text-align: left;
      font-size: 15px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s ease;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .choice-btn:hover:not(:disabled) {
      background: #334155;
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .choice-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .inspector {
      background: #111827;
      border-left: 1px solid var(--card-border);
      overflow-y: auto;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .inspector h3 {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      margin-bottom: 12px;
    }
    .debug-select {
      width: 100%;
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      color: var(--text-main);
      padding: 10px;
      border-radius: 8px;
      font-size: 14px;
    }
    .state-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      font-family: monospace;
    }
    .state-table th, .state-table td {
      border: 1px solid var(--card-border);
      padding: 8px 10px;
      text-align: left;
    }
    .state-table th { background: rgba(255, 255, 255, 0.05); }
    .btn-small {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      color: var(--text-main);
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 12px;
    }
    .btn-small:hover { background: #334155; }
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--accent);
      color: #000;
      padding: 10px 18px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 13px;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.2s ease;
      pointer-events: none;
    }
    .toast.show { opacity: 1; transform: translateY(0); }
    @media (max-width: 800px) {
      .main-layout { grid-template-columns: 1fr; height: auto; }
      .inspector { border-left: none; border-top: 1px solid var(--card-border); }
    }`;
