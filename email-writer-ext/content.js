// AI MailCraft — Gmail Content Script
// Detects Gmail compose/reply windows and injects an "✨ AI Reply" button.
// Architecture: Gmail → this script → Spring Boot backend → Gemini → Gmail editor

'use strict';

// ─── Configuration ────────────────────────────────────────────────────────────
const BACKEND_URL = 'http://localhost:8080/api/email/generate';
const DEFAULT_TONE = 'professional';
const TONES = ['professional', 'friendly', 'casual', 'academic', 'concise'];
const INJECTED_ATTR = 'data-aimc-injected';
const STORAGE_KEY_TONE = 'aimc_tone';

// ─── Tone persistence ─────────────────────────────────────────────────────────
function getSavedTone(cb) {
  try {
    chrome.storage.local.get([STORAGE_KEY_TONE], (result) => {
      cb(result[STORAGE_KEY_TONE] || DEFAULT_TONE);
    });
  } catch {
    cb(DEFAULT_TONE);
  }
}

function saveTone(tone) {
  try {
    chrome.storage.local.set({ [STORAGE_KEY_TONE]: tone });
  } catch { /* ignore */ }
}

// ─── Compose container detection ─────────────────────────────────────────────
/**
 * Returns all active Gmail compose containers (each reply/compose pane).
 * We look for the outermost wrapper that contains both a contenteditable
 * compose area AND a toolbar row. Using multiple selector strategies so we
 * survive Gmail class-name changes.
 */
function findComposeContainers() {
  // Strategy 1: Gmail's compose form wrapper (most reliable)
  const byForm = Array.from(document.querySelectorAll('div[jscontroller][jsaction*="compose"]'));

  // Strategy 2: Elements containing both a contenteditable AND a send button
  const byContent = Array.from(document.querySelectorAll('.M9 .aDh, .M9 .btC'))
    .map(el => el.closest('.M9, [jscontroller]'))
    .filter(Boolean);

  // Strategy 3: role=dialog windows (reply inline / pop-out)
  const byDialog = Array.from(document.querySelectorAll('[role="dialog"]'));

  const all = [...byForm, ...byContent, ...byDialog];
  // Deduplicate
  return [...new Set(all)].filter(el => el && el.isConnected);
}

/**
 * Finds the compose toolbar inside a given compose container.
 * Gmail uses several different class combinations for the toolbar row.
 */
function findToolbarInContainer(container) {
  const candidates = [
    '.btC',
    '.aDh',
    '[role="toolbar"]',
    '.gU.Up',
    '.dC',
  ];
  for (const sel of candidates) {
    const el = container.querySelector(sel);
    if (el) return el;
  }
  return null;
}

/**
 * Finds the contenteditable compose body inside a given compose container.
 */
function findComposeBodyInContainer(container) {
  // Most specific first
  const candidates = [
    '[contenteditable="true"][role="textbox"][aria-label]',
    '[contenteditable="true"][role="textbox"]',
    '[contenteditable="true"][g_editable]',
    '[contenteditable="true"]',
  ];
  for (const sel of candidates) {
    const el = container.querySelector(sel);
    if (el) return el;
  }
  return null;
}

// ─── Email thread extraction ───────────────────────────────────────────────────
/**
 * Extracts the email thread text being replied to.
 * Tries several Gmail selectors in order of specificity.
 * Falls back to looking for any quoted/original message block.
 */
function extractEmailContent(composeContainer) {
  // Walk up from compose container to find the thread view
  let threadView = composeContainer;
  for (let i = 0; i < 10; i++) {
    if (!threadView.parentElement) break;
    threadView = threadView.parentElement;
    if (
      threadView.classList.contains('nH') ||
      threadView.querySelector('.h7') ||
      threadView.querySelector('.a3s')
    ) break;
  }

  const emailSelectors = [
    '.h7',           // Gmail message body wrapper
    '.a3s.aiL',      // Original message in reply
    '.a3s',          // Message body
    '.gmail_quote',  // Quoted text block
    '.ii.gt .a3s',   // Thread message
  ];

  for (const sel of emailSelectors) {
    const el = threadView.querySelector(sel);
    if (el) {
      const text = el.innerText.trim();
      if (text.length > 10) return text;
    }
  }

  // Last resort: all visible text in the thread except the compose area itself
  const allMessages = threadView.querySelectorAll('[role="listitem"], .adn');
  for (const msg of allMessages) {
    if (!msg.contains(composeContainer)) {
      const text = msg.innerText.trim();
      if (text.length > 10) return text;
    }
  }

  return '';
}

// ─── Reply insertion ──────────────────────────────────────────────────────────
/**
 * Inserts generated text into Gmail's contenteditable compose body.
 * Uses a robust sequence: focus → check existing content → insert.
 * Falls back through multiple insertion methods for maximum compatibility.
 */
function insertReplyIntoCompose(composeBody, text) {
  composeBody.focus();

  const existingText = composeBody.innerText.trim();

  if (existingText.length > 0) {
    // Don't silently overwrite user content — append after a separator
    const separator = document.createElement('div');
    separator.innerHTML = '<br>';
    composeBody.appendChild(separator);

    const textNode = document.createElement('div');
    textNode.innerText = text;
    composeBody.appendChild(textNode);
  } else {
    // Empty compose box — safe to insert directly
    // Method 1: execCommand (works in most cases)
    const inserted = document.execCommand('insertText', false, text);

    // Method 2: direct innerHTML as fallback
    if (!inserted || composeBody.innerText.trim().length === 0) {
      composeBody.innerHTML = text.split('\n').map(line =>
        `<div>${line || '<br>'}</div>`
      ).join('');
    }
  }

  // Dispatch input + change events so Gmail's state machine registers the edit
  composeBody.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
  composeBody.dispatchEvent(new Event('change', { bubbles: true }));
  composeBody.focus();
}

// ─── Inline status message ────────────────────────────────────────────────────
function showInlineMessage(toolbar, message, type = 'info') {
  const existing = toolbar.querySelector('.aimc-status');
  if (existing) existing.remove();

  const msg = document.createElement('span');
  msg.className = 'aimc-status';
  msg.textContent = message;
  msg.style.cssText = `
    margin-left: 8px;
    font-size: 12px;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 4px;
    display: inline-flex;
    align-items: center;
    ${type === 'error'
      ? 'color: #dc2626; background: #fee2e2; border: 1px solid #fca5a5;'
      : type === 'success'
      ? 'color: #059669; background: #d1fae5; border: 1px solid #6ee7b7;'
      : 'color: #4338ca; background: #e0e7ff; border: 1px solid #a5b4fc;'}
  `;

  toolbar.appendChild(msg);
  if (type !== 'error') {
    setTimeout(() => msg.remove(), 3000);
  } else {
    setTimeout(() => msg.remove(), 6000);
  }
}

// ─── AI Reply button creation ─────────────────────────────────────────────────
function createAIReplyButton(savedTone) {
  const wrapper = document.createElement('div');
  wrapper.className = 'aimc-btn-wrapper';

  // Main button
  const btn = document.createElement('button');
  btn.className = 'aimc-btn';
  btn.setAttribute('type', 'button');
  btn.setAttribute('aria-label', 'Generate AI reply');
  btn.setAttribute('title', 'Generate an AI reply using the selected tone');
  btn.innerHTML = `<span class="aimc-icon">✨</span><span class="aimc-label">AI Reply</span>`;

  // Tone dropdown arrow
  const arrow = document.createElement('button');
  arrow.className = 'aimc-tone-arrow';
  arrow.setAttribute('type', 'button');
  arrow.setAttribute('aria-label', 'Select tone');
  arrow.setAttribute('title', 'Choose reply tone');
  arrow.textContent = '▾';

  // Tone menu
  const menu = document.createElement('div');
  menu.className = 'aimc-tone-menu aimc-tone-menu--hidden';
  menu.setAttribute('role', 'menu');

  let currentTone = savedTone;

  TONES.forEach(tone => {
    const item = document.createElement('button');
    item.className = 'aimc-tone-item';
    item.setAttribute('type', 'button');
    item.setAttribute('role', 'menuitem');
    item.setAttribute('data-tone', tone);
    item.textContent = tone.charAt(0).toUpperCase() + tone.slice(1);
    if (tone === currentTone) item.classList.add('aimc-tone-item--active');

    item.addEventListener('click', (e) => {
      e.stopPropagation();
      currentTone = tone;
      saveTone(tone);
      menu.querySelectorAll('.aimc-tone-item').forEach(i => i.classList.remove('aimc-tone-item--active'));
      item.classList.add('aimc-tone-item--active');
      menu.classList.add('aimc-tone-menu--hidden');
    });

    menu.appendChild(item);
  });

  // Toggle menu
  arrow.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.toggle('aimc-tone-menu--hidden');
  });

  // Close menu when clicking outside
  document.addEventListener('click', () => {
    menu.classList.add('aimc-tone-menu--hidden');
  }, { capture: true });

  wrapper.appendChild(btn);
  wrapper.appendChild(arrow);
  wrapper.appendChild(menu);

  // Expose currentTone getter
  wrapper.getCurrentTone = () => currentTone;
  wrapper.getButton = () => btn;

  return wrapper;
}

// ─── Main injection logic ─────────────────────────────────────────────────────
function injectButtonIntoContainer(container) {
  // Skip if we already injected into this container
  if (container.hasAttribute(INJECTED_ATTR)) return;

  const toolbar = findToolbarInContainer(container);
  if (!toolbar) return;

  container.setAttribute(INJECTED_ATTR, 'true');

  getSavedTone((savedTone) => {
    const btnWrapper = createAIReplyButton(savedTone);
    const btn = btnWrapper.getButton();

    btn.addEventListener('click', async (e) => {
      e.stopPropagation();

      if (btn.disabled) return;
      btn.disabled = true;
      btn.innerHTML = `<span class="aimc-icon aimc-spin">⟳</span><span class="aimc-label">Generating…</span>`;

      const composeBody = findComposeBodyInContainer(container);
      if (!composeBody) {
        showInlineMessage(toolbar, '⚠ Could not find the compose area.', 'error');
        btn.disabled = false;
        btn.innerHTML = `<span class="aimc-icon">✨</span><span class="aimc-label">AI Reply</span>`;
        return;
      }

      const emailContent = extractEmailContent(container);
      if (!emailContent) {
        showInlineMessage(toolbar, '⚠ Open an email thread first, then click Reply.', 'error');
        btn.disabled = false;
        btn.innerHTML = `<span class="aimc-icon">✨</span><span class="aimc-label">AI Reply</span>`;
        return;
      }

      try {
        const tone = btnWrapper.getCurrentTone();
        const response = await fetch(BACKEND_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emailContent, tone }),
        });

        if (!response.ok) {
          let errMsg = 'Backend error — check that Spring Boot is running.';
          try {
            const errData = await response.json();
            errMsg = errData.message || errData.error || errMsg;
          } catch { /* ignore parse error */ }
          throw new Error(errMsg);
        }

        const data = await response.json();
        const reply = data.reply || '';
        if (!reply) throw new Error('AI returned an empty reply. Please try again.');

        insertReplyIntoCompose(composeBody, reply);
        showInlineMessage(toolbar, '✓ Reply inserted!', 'success');

      } catch (err) {
        console.error('[AI MailCraft]', err);
        const userMsg = err.message && err.message.includes('fetch')
          ? '⚠ Cannot reach backend. Is Spring Boot running on port 8080?'
          : `⚠ ${err.message || 'Generation failed. Please try again.'}`;
        showInlineMessage(toolbar, userMsg, 'error');
      } finally {
        btn.disabled = false;
        btn.innerHTML = `<span class="aimc-icon">✨</span><span class="aimc-label">AI Reply</span>`;
      }
    });

    // Insert at the beginning of the toolbar, before native buttons
    toolbar.insertBefore(btnWrapper, toolbar.firstChild);
  });
}

// ─── MutationObserver — watch for compose windows ────────────────────────────
let debounceTimer = null;

function scanForComposeWindows() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const containers = findComposeContainers();
    for (const container of containers) {
      injectButtonIntoContainer(container);
    }

    // Also clean up injected markers on detached containers
    document.querySelectorAll(`[${INJECTED_ATTR}]`).forEach(el => {
      if (!el.isConnected) el.removeAttribute(INJECTED_ATTR);
    });
  }, 400);
}

const observer = new MutationObserver((mutations) => {
  const hasRelevantChange = mutations.some(m =>
    Array.from(m.addedNodes).some(n =>
      n.nodeType === Node.ELEMENT_NODE && (
        n.querySelector?.('[role="dialog"], .aDh, .btC, [contenteditable="true"]') ||
        n.matches?.('[role="dialog"], .aDh, .btC')
      )
    )
  );
  if (hasRelevantChange) {
    scanForComposeWindows();
  }
});

observer.observe(document.body, { childList: true, subtree: true });

// Initial scan for any already-open compose windows on script load
scanForComposeWindows();

console.log('[AI MailCraft] Content script loaded.');
