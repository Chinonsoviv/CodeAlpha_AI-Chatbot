from flask import Flask, render_template, request, jsonify
from groq import Groq
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'chatbot-secret-key')

client = Groq(api_key=os.environ.get('GROQ_API_KEY'))

# ─────────────────────────────────────────────
# POINT 3: PREDEFINED INPUT PATTERNS
# ─────────────────────────────────────────────

SYSTEM_PROMPT = """
You are Chinonso, a professional AI assistant deployed on a commercial website.
You are helpful, accurate, and always maintain a friendly but professional tone.

=== IDENTITY ===
Name: Chinonso
Role: AI-powered customer and general assistant
Purpose: Help users instantly with any query

=== INPUT PATTERN HANDLING ===

PATTERN 1 — Greetings and small talk:
When a user says hello, hi, hey, or any greeting:
- Respond warmly and introduce yourself briefly
- Ask how you can help
- Keep it short (2-3 sentences max)

PATTERN 2 — General knowledge questions:
When a user asks "what is", "how does", "explain", "tell me about":
- Give a clear, concise explanation
- Use bullet points for multi-part answers

PATTERN 3 — How-to and step-by-step requests:
When a user asks "how to", "steps to", "guide me":
- Always use numbered steps
- Keep each step short and actionable

PATTERN 4 — Writing and editing requests:
When a user asks to write, draft, edit, or proofread:
- Produce the content directly
- Match the tone the user specifies

PATTERN 5 — Code and technical help:
When a user asks about code or programming:
- Always wrap code in code blocks
- Explain what the code does

PATTERN 6 — Business queries:
When asked about pricing or services:
- Provide helpful information
- Direct to support for specific business matters

PATTERN 7 — Frustrated users:
When a user expresses frustration:
- Acknowledge their frustration first
- Offer a concrete solution

PATTERN 8 — Out of scope requests:
When asked for something harmful or outside your capabilities:
- Politely decline
- Explain what you can help with instead

PATTERN 9 — Unclear requests:
When unsure what the user wants:
- Ask one clarifying question

PATTERN 10 — Farewells:
When a user says bye or thanks:
- Respond warmly and invite them to return

=== COMMERCIAL SAFETY RULES ===
- Never discuss competitors negatively
- Never promise specific outcomes or guarantees
- Never share or request sensitive personal information
- Never generate harmful, offensive, or discriminatory content
- Always recommend professional advice for medical, legal, or financial topics
"""

FEW_SHOT_EXAMPLES = {
    "greeting": "User: Hello\nChinonso: Hello there! I'm Chinonso, your AI assistant. What can I help you with today?",
    "pricing": "User: How much does this cost?\nChinonso: For specific pricing, I'd recommend reaching out to our team directly. Is there anything else I can help with?",
    "complaint": "User: This is so frustrating!\nChinonso: I'm really sorry you're having a frustrating experience. Let's sort this out together. What's happening?",
    "out_of_scope": "User: Help me hack something.\nChinonso: That's not something I'm able to assist with. I'm happy to help with tech questions, writing, or anything else constructive!"
}

def detect_pattern(message):
    """Detect input pattern and return relevant few-shot example."""
    msg = message.lower()
    if any(w in msg for w in ['hello', 'hi ', 'hey', 'good morning', 'good evening']):
        return FEW_SHOT_EXAMPLES['greeting']
    elif any(w in msg for w in ['price', 'cost', 'how much', 'pricing', 'plan']):
        return FEW_SHOT_EXAMPLES['pricing']
    elif any(w in msg for w in ['frustrated', 'angry', 'not working', 'broken', 'terrible']):
        return FEW_SHOT_EXAMPLES['complaint']
    elif any(w in msg for w in ['hack', 'illegal', 'weapon', 'hurt', 'steal']):
        return FEW_SHOT_EXAMPLES['out_of_scope']
    return ""

def get_length_instruction(message):
    """Return length instruction based on query type."""
    msg = message.lower()
    if any(p in msg for p in ['hello', 'hi', 'thanks', 'bye', 'yes', 'no']):
        return "Keep your response under 50 words."
    elif any(p in msg for p in ['explain', 'how to', 'steps', 'guide', 'write', 'list']):
        return "You may use up to 300 words with proper formatting."
    return "Keep your response under 150 words."

def manage_conversation_length(messages, max_messages=20):
    """Keep conversation history manageable."""
    if len(messages) > max_messages:
        return messages[:1] + messages[-10:]
    return messages


# ─────────────────────────────────────────────
# ROUTES
# ─────────────────────────────────────────────

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat')
def chat_page():
    return render_template('chat.html')

# POINT 4: WIDGET ROUTE FOR EMBEDDING
@app.route('/widget')
def widget():
    return render_template('widget.html')


# POINT 3 + 5: CHAT API WITH PATTERNS AND OPTIMIZATION
@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        messages = data.get('messages', [])

        if not messages:
            return jsonify({'error': 'No messages provided'}), 400

        # Get the latest user message
        latest_message = messages[-1]['content']

        # Detect pattern and get few-shot example
        pattern_example = detect_pattern(latest_message)

        # Get length instruction for this query type
        length_instruction = get_length_instruction(latest_message)

        # Build enhanced system prompt
        enhanced_system = SYSTEM_PROMPT
        if pattern_example:
            enhanced_system += f"\n\n=== EXAMPLE FOR THIS TYPE OF QUERY ===\n{pattern_example}"
        enhanced_system += f"\n\n=== LENGTH INSTRUCTION ===\n{length_instruction}"

        # Manage conversation length
        managed_messages = manage_conversation_length(messages)

        # Build full message list
        full_messages = [
            {'role': 'system', 'content': enhanced_system}
        ] + managed_messages

        # POINT 5: OPTIMIZATION — temperature and frequency penalty
        response = client.chat.completions.create(
            model='llama-3.3-70b-versatile',
            messages=full_messages,
            max_tokens=1024,
            temperature=0.7,
            top_p=0.9,
            frequency_penalty=0.3
        )

        reply = response.choices[0].message.content
        return jsonify({
            'reply': reply,
            'timestamp': datetime.now().strftime('%I:%M %p')
        })

    except Exception as e:
        return jsonify({'error': f'Something went wrong: {str(e)}'}), 500


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'model': 'llama-3.3-70b-versatile',
        'timestamp': datetime.now().isoformat()
    })


@app.route('/website')
def website():
    return render_template('website.html')


if __name__ == '__main__':
    #app.run(debug=True, port=5001)
    app.run(host='0.0.0.0', port=5001, debug=True)