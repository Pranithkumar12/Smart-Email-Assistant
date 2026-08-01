// Smart AI Email Assistant - Gmail content script
//
// Responsible for:
//   1. Detecting when a Gmail compose/reply window is opened (Gmail is a
//      single-page app, so it never triggers a normal page navigation -
//      we have to watch the DOM ourselves via MutationObserver).
//   2. Injecting an "AI Reply" button into Gmail's own compose toolbar,
//      styled to match Gmail's native buttons.
//   3. On click: reading the email thread being replied to, calling our
//      Spring Boot backend, and inserting the generated reply directly
//      into Gmail's contenteditable compose body.

console.log('Email Writer Extension: content script loaded');

const BACKEND_URL = 'http://localhost:8080/api/email/generate';
const DEFAULT_TONE = 'professional';

/**
 * Locates Gmail's compose action toolbar (the row that holds Send,
 * formatting options, attachments, etc). Gmail's internal class names are
 * not part of any public API and may change over time, so we probe a small
 * list of known selectors and use the first one that matches.
 */
function findComposeToolbar() {
  const selectors = [
    '.btC',
    '.aDh',
    '[role="toolbar"]',
    '.gU.Up',
  ];

  for (const selector of selectors) {
    const toolbar = document.querySelector(selector);
    if (toolbar) {
      return toolbar;
    }
  }
  return null;
}

/**
 * Extracts the plain text of the email thread currently being replied to,
 * so it can be sent to the backend as context for the AI reply.
 */
function getEmailContent() {
  const selectors = [
    '.h7',
    '.a3s.aiL',
    '.gmail_quote',
    '[role="presentation"]',
  ];

  for (const selector of selectors) {
    const content = document.querySelector(selector);
    if (content) {
      return content.innerText.trim();
    }
  }
  return '';
}

/**
 * Builds the "AI Reply" button as a <div>, cloning Gmail's own button
 * classes so it visually blends into the native toolbar.
 */
function createAIButton() {
  const button = document.createElement('div');
  button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3 ai-reply-button';
  button.style.marginRight = '8px';
  button.innerHTML = 'AI Reply';
  button.setAttribute('role', 'button');
  button.setAttribute('data-tooltip', 'Generate AI Reply');
  return button;
}

/**
 * Handles the click on the "AI Reply" button: shows a loading state, calls
 * the backend, and inserts the generated reply into the compose box.
 */
async function handleAIButtonClick(button) {
  const originalButtonText = 'AI Reply';

  try {
    button.innerHTML = 'Generating...';
    button.disabled = true;
    button.setAttribute('aria-disabled', 'true');

    const emailContent = getEmailContent();

    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emailContent,
        tone: DEFAULT_TONE,
      }),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const generatedReply = data.reply ?? (typeof data === 'string' ? data : '');

    const composeBox = document.querySelector(
      '[contenteditable="true"][role="textbox"]'
    );

    if (composeBox) {
      composeBox.focus();
      document.execCommand('insertText', false, generatedReply);
    } else {
      console.error('Email Writer Extension: compose box was not found');
    }
  } catch (error) {
    console.error('Email Writer Extension: failed to generate reply', error);
    alert('Failed to generate reply. Please check that the backend service is running and try again.');
  } finally {
    button.innerHTML = originalButtonText;
    button.disabled = false;
    button.removeAttribute('aria-disabled');
  }
}

/**
 * Removes any previously injected AI Reply button (to avoid duplicates when
 * Gmail re-renders the compose toolbar), finds the current toolbar, creates
 * a fresh button, wires up the click handler, and inserts it as the first
 * child of the toolbar.
 */
function injectButton() {
  const existingButton = document.querySelector('.ai-reply-button');
  if (existingButton) {
    existingButton.remove();
  }

  const toolbar = findComposeToolbar();
  if (!toolbar) {
    console.log('Email Writer Extension: toolbar not found');
    return;
  }

  console.log('Email Writer Extension: toolbar found, creating AI button');
  const button = createAIButton();
  button.addEventListener('click', () => handleAIButtonClick(button));

  toolbar.insertBefore(button, toolbar.firstChild);
}

// Watches the entire document body for DOM mutations so we can detect the
// moment Gmail opens a compose/reply window (which happens without any
// full page navigation).
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    const addedNodes = Array.from(mutation.addedNodes);

    const hasComposeElements = addedNodes.some((node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return false;
      }
      return (
        node.matches('.aDh, .btC, [role="dialog"]') ||
        node.querySelector('.aDh, .btC, [role="dialog"]')
      );
    });

    if (hasComposeElements) {
      console.log('Email Writer Extension: compose window detected');
      setTimeout(injectButton, 500);
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
