# 🤖 Chinonso AI — Intelligent Chatbot

> **Code Alpha Internship — Task 4**
> An AI-powered generative chatbot built with Python (Flask) and Groq (LLaMA model),
> featuring a modern chat interface, predefined commercial input patterns, conversation
> memory, a floating widget, seamless website integration, and AWS deployment.

---

## 🌐 Live Demo

> Replace with your actual URL after deployment
> `http://chinonso-chatbot.eba-xxxxxxxx.us-east-1.elasticbeanstalk.com`

---

## 📌 Overview

Chinonso is a generative AI chatbot that covers all 5 task requirements:

| Requirement | Implementation |
|-------------|---------------|
| AI-powered generative model | Groq API (LLaMA 3.3 70B) |
| Instant responses | Sub-second API responses |
| Predefined patterns for commercial use | 10 named input patterns in system prompt + few-shot examples |
| Seamless website integration | Floating widget embedded in NexaCore business website |
| Optimized for accuracy & engagement | Temperature tuning, length control, full test suite |

---

## 🏗 Architecture

```
User Browser
     │
     ├── GET  /          → Chinonso AI landing page
     ├── GET  /chat      → Full chat interface
     ├── GET  /website   → NexaCore business website (Chinonso embedded)
     ├── GET  /widget    → Embeddable chat widget (loaded via iframe)
     ├── POST /api/chat  → Sends message to Groq API, returns reply
     └── GET  /api/health → Health check
     │
     ▼
Groq API (LLaMA 3.3 70B model)
     │
     ▼
Response returned to browser → JavaScript updates chat UI
```

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | HTML5, CSS3, JavaScript | Chat UI and interactions |
| Styling | Bootstrap 5, Custom CSS | Dark theme, responsive design |
| Backend | Python 3.11, Flask | API routes and Groq integration |
| AI Model | Groq — LLaMA 3.3 70B | Free, fast generative AI responses |
| Deployment | AWS Elastic Beanstalk | Cloud hosting with auto-scaling |
| Web Server | Gunicorn | Production WSGI server |

---

## 📁 Project Structure

```
chinonso-chatbot/
│
├── app.py                        ← Flask app, API routes, Groq integration,
│                                   pattern detection, optimization functions
├── requirements.txt              ← Python dependencies
├── Procfile                      ← Gunicorn startup for AWS
├── .gitignore                    ← Excludes venv, secrets
├── README.md                     ← You are here
│
├── .ebextensions/
│   └── options.config            ← AWS auto-scaling config (1-3 instances)
│
├── templates/
│   ├── base.html                 ← Shared navbar and footer
│   ├── index.html                ← Chinonso AI landing page
│   ├── chat.html                 ← Full chat interface
│   ├── widget.html               ← Compact embeddable chat widget
│   └── website.html              ← NexaCore tech company website
│                                   with Chinonso floating chatbot embedded
│
├── static/
│   ├── css/
│   │   └── style.css             ← Full dark theme stylesheet
│   └── js/
│       ├── chat.js               ← Chat logic, API calls, markdown formatting
│       └── embed.js              ← One-line embed script for external websites

---

## 🚀 Getting Started

### Run Locally

```powershell
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/chinonso-chatbot.git
cd chinonso-chatbot

# 2. Create and activate virtual environment
python -m venv venv
venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Get a free Groq API key at https://console.groq.com
#    Then set it:
$env:GROQ_API_KEY = "your-groq-api-key-here"

# 5. Run the app
python app.py

# 6. Open in browser
# http://localhost:5001
```

### Available Pages

| URL | Description |
|-----|-------------|
| `http://localhost:5001` | Chinonso AI landing page |
| `http://localhost:5001/chat` | Full chat interface |
| `http://localhost:5001/website` | NexaCore business website with Chinonso embedded |
| `http://localhost:5001/widget` | Standalone chat widget |
| `http://localhost:5001/api/health` | API health check |

---

## ✨ Features

### Core Chatbot Features
- 💬 **Real-time chat** — instant responses to any question
- 🧠 **Conversation memory** — full context sent with every message
- 🎨 **Dark theme UI** — modern, professional chat interface
- 📱 **Responsive design** — works on desktop and mobile
- ✍️ **Markdown formatting** — bold, code blocks, lists rendered beautifully
- 💡 **Suggested topics** — quick-start chips for common queries
- 🔄 **New conversation** — clear chat and start fresh anytime
- ⌨️ **Keyboard shortcuts** — Enter to send, Shift+Enter for new line
- 🛡️ **Error handling** — graceful messages for API/network errors

### Commercial Features (Task Requirements 3, 4, 5)
- 📋 **10 predefined input patterns** — greetings, complaints, pricing, code, writing, and more
- 🎯 **Pattern detection** — automatically identifies query type and adjusts response
- 📝 **Few-shot examples** — shows the model ideal responses for each pattern
- 📏 **Dynamic length control** — response length adjusts based on query type
- 🌡️ **Optimized temperature** — tuned for consistent, accurate commercial responses
- 🔗 **Floating widget** — embeds into any website as a popup chat button
- 🌐 **Business website integration** — Chinonso embedded in NexaCore tech company site
- 📜 **One-line embed script** — `embed.js` adds Chinonso to any external website

---

## 🤖 AI Model Details

| Property | Value |
|----------|-------|
| Provider | Groq |
| Model | llama-3.3-70b-versatile |
| Type | Generative LLM |
| Max tokens per response | 1024 |
| Temperature | 0.7 |
| Top P | 0.9 |
| Frequency penalty | 0.3 |
| Conversation memory | Full history per session |
| Input patterns | 10 commercial patterns |

---

## 📋 Predefined Input Patterns

The chatbot is trained with 10 commercial patterns via system prompt engineering:

| Pattern | Trigger Keywords | Response Style |
|---------|-----------------|----------------|
| Greeting | hello, hi, hey | Warm intro, ask how to help |
| General knowledge | what is, explain, tell me | Clear explanation with bullets |
| How-to | how to, steps to, guide me | Numbered step-by-step list |
| Writing | write, draft, edit, proofread | Direct content generation |
| Code help | code, debug, programming | Code blocks with explanation |
| Business queries | price, cost, how much | Helpful info, direct to support |
| Complaints | frustrated, not working, broken | Empathy first, then solution |
| Out of scope | hack, illegal, harmful | Polite decline, offer alternative |
| Unclear input | ambiguous requests | Ask one clarifying question |
| Farewell | bye, thanks, goodbye | Warm close, invite return |

---

## 🔗 Website Integration

Chinonso is embedded into the NexaCore tech company website (`/website`) as a floating chatbot:

- Click the **robot button** (bottom-right corner) to open Chinonso
- The chat loads inside an iframe pointing to `/widget`
- The button changes to an X when open and back to a robot when closed
- A tooltip appears automatically after 2 seconds inviting users to chat

To embed Chinonso on any **external** website, add one line before `</body>`:

```html
<script src="http://YOUR-AWS-URL/static/js/embed.js"></script>
```

---

## 🔒 Security

| Feature | Implementation |
|---------|---------------|
| API key protection | AWS environment vchinonsoble — never in source code |
| XSS prevention | User messages escaped with escapeHtml() |
| Input length limit | Textarea limited to 4000 characters |
| Error message safety | Generic error messages, raw exceptions hidden |
| No data persistence | Conversation history in browser memory only |

---

## 🧪 Testing

### Quick Test Checklist

| Test | Expected Result |
|------|----------------|
| Send "Hello" | Warm greeting from Chinonso |
| Send "What is AI?" | Clear explanation |
| Send "Write me an email" | Formatted email draft |
| Send "How much does this cost?" | Directed to support team |
| Send "I'm frustrated" | Empathetic response first |
| Click suggested topic chip | Pre-fills and sends |
| Open /website | NexaCore site loads |
| Click robot button on /website | Chinonso chat opens as popup |
| Send message in widget | Response appears in widget |
| Click X button on widget | Chat closes |

---

## ☁️ Deploy to AWS

```powershell
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p python-3.11 chinonso-chatbot --region us-east-1

# Create environment
eb create chinonso-chatbot-prod

# Set API key (never put this in code)
eb setenv GROQ_API_KEY=your-key-here SECRET_KEY=your-secret-key

# Deploy
eb deploy

# Open live app
eb open
```

---

## 🧩 Challenges & Solutions

| Challenge | Solution |
|-----------|----------|
| Anthropic API required paid credits | Switched to Groq — free tier, fast LLaMA model |
| Gemini free quota exhausted | Moved to Groq which has generous free limits |
| Keeping conversation context | Sent full conversationHistory array with every call |
| Formatting AI responses in HTML | Built custom formatMessage() parser in chat.js |
| Embedding chatbot in external page | Widget served via iframe, controlled by embed.js |
| API key accidentally shared publicly | Deleted key immediately, generated new one |
| Mobile sidebar layout | CSS position fixed with JS toggle class |

---

## 💡 Lessons Learned

- **Generative vs retrieval-based** — generative models handle any query naturally;
  retrieval-based bots only match predefined keywords
- **System prompts are the training** — for LLM chatbots, a well-crafted system
  prompt with named patterns replaces traditional model training
- **Conversation history is critical** — sending only the latest message loses
  context; full history enables natural multi-turn conversations
- **Never hardcode API keys** — always use environment vchinonsobles; keys in code
  can be compromised and result in unauthorized charges
- **Free AI APIs exist** — Groq provides free, fast access to powerful LLaMA
  models — no credit card required
- **iframes enable seamless embedding** — serving the widget as its own route
  allows it to be embedded anywhere with zero styling conflicts

---

## 👤 Author

**Chinonso Vivian Ojeri**
Code Alpha Internship — Task 4
[GitHub Profile](https://github.com/Chinonsoviv)

---

*Built as part of the Code Alpha Internship Program.*