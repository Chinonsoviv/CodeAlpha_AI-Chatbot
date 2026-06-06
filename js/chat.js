// ── Chinonso AI Chatbot — chat.js ──

const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const clearBtn = document.getElementById('clearBtn');
const newChatBtn = document.getElementById('newChatBtn');
const charCount = document.getElementById('charCount');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.querySelector('.chat-sidebar');

// Conversation history sent to the API
let conversationHistory = [];
let isTyping = false;

// ── AUTO RESIZE TEXTAREA ──
messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 150) + 'px';
    
    const len = messageInput.value.length;
    charCount.textContent = `${len} / 4000`;
    sendBtn.disabled = len === 0 || isTyping;
});

// ── KEYBOARD SHORTCUTS ──
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!sendBtn.disabled) sendMessage();
    }
});

// ── SEND BUTTON ──
sendBtn.addEventListener('click', sendMessage);

// ── CLEAR CHAT ──
clearBtn.addEventListener('click', () => {
    if (confirm('Clear this conversation?')) {
        clearChat();
    }
});

// ── NEW CHAT ──
newChatBtn.addEventListener('click', clearChat);

// ── SIDEBAR TOGGLE (mobile) ──
if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}

// ── SEND SUGGESTION ──
function sendSuggestion(text) {
    messageInput.value = text;
    messageInput.dispatchEvent(new Event('input'));
    sendMessage();
    if (sidebar) sidebar.classList.remove('open');
}

// ── CLEAR CHAT ──
function clearChat() {
    conversationHistory = [];
    messagesContainer.innerHTML = '';
    addWelcomeMessage();
}

// ── WELCOME MESSAGE ──
function addWelcomeMessage() {
    const welcomeHtml = `
        <div class="message bot-msg" id="welcomeMsg">
            <div class="message-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-content">
                <div class="message-bubble">
                    <p class="mb-2">👋 Hi there! I'm <strong>Chinonso</strong>, your AI assistant.</p>
                    <p class="mb-2">I can help you with:</p>
                    <ul class="mb-2">
                        <li>Answering any question</li>
                        <li>Writing and editing</li>
                        <li>Explaining complex topics</li>
                        <li>Brainstorming ideas</li>
                        <li>Code help and debugging</li>
                    </ul>
                    <p class="mb-0">What would you like to know? 💬</p>
                </div>
                <div class="message-time">Just now</div>
            </div>
        </div>`;
    messagesContainer.innerHTML = welcomeHtml;
}

// ── SEND MESSAGE ──
async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text || isTyping) return;

    // Add user message to UI
    appendMessage('user', text, getCurrentTime());

    // Add to conversation history
    conversationHistory.push({ role: 'user', content: text });

    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    charCount.textContent = '0 / 4000';
    sendBtn.disabled = true;
    isTyping = true;

    // Show typing indicator
    const typingId = showTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: conversationHistory })
        });

        const data = await response.json();

        // Remove typing indicator
        removeTypingIndicator(typingId);

        if (data.error) {
            appendMessage('bot', `⚠️ ${data.error}`, getCurrentTime(), true);
        } else {
            // Add bot reply to UI
            appendMessage('bot', data.reply, data.timestamp);
            // Add to conversation history
            conversationHistory.push({ role: 'assistant', content: data.reply });
        }

    } catch (error) {
        removeTypingIndicator(typingId);
        appendMessage('bot', '⚠️ Connection error. Please check your internet and try again.', getCurrentTime(), true);
    }

    isTyping = false;
    sendBtn.disabled = messageInput.value.length === 0;
    scrollToBottom();
}

// ── APPEND MESSAGE TO UI ──
function appendMessage(role, content, time, isError = false) {
    const isBot = role === 'bot';
    const div = document.createElement('div');
    div.className = `message ${isBot ? 'bot-msg' : 'user-msg'}`;

    const formattedContent = isBot ? formatMessage(content) : escapeHtml(content);

    div.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${isBot ? 'robot' : 'user'}"></i>
        </div>
        <div class="message-content">
            <div class="message-bubble ${isError ? 'text-warning' : ''}">
                ${formattedContent}
            </div>
            <div class="message-time">${time}</div>
        </div>`;

    messagesContainer.appendChild(div);
    scrollToBottom();
}

// ── FORMAT BOT MESSAGE (markdown-like) ──
function formatMessage(text) {
    return text
        // Code blocks
        .replace(/```(\w+)?\n?([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
        // Inline code
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        // Bold
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // Italic
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        // Numbered lists
        .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
        // Bullet lists
        .replace(/^[-•] (.+)$/gm, '<li>$1</li>')
        // Wrap list items
        .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
        // Line breaks
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>')
        // Wrap in paragraph
        .replace(/^(?!<[uop]|<pre)(.+)/, '<p>$1</p>');
}

// ── ESCAPE HTML ──
function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\n/g, '<br>');
}

// ── TYPING INDICATOR ──
function showTypingIndicator() {
    const id = 'typing-' + Date.now();
    const div = document.createElement('div');
    div.className = 'message bot-msg typing-indicator';
    div.id = id;
    div.innerHTML = `
        <div class="message-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content">
            <div class="message-bubble">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>`;
    messagesContainer.appendChild(div);
    scrollToBottom();
    return id;
}

function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

// ── HELPERS ──
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getCurrentTime() {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

// ── INIT ──
messageInput.focus();