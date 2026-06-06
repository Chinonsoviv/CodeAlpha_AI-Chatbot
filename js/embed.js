// Chinonso AI Chatbot — Embed Script
// Add this one script tag to any website to embed the chatbot
(function() {
    // Create floating button
    const btn = document.createElement('button');
    btn.id = 'Chinonso-chat-btn';
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
    btn.style.cssText = `
        position: fixed; bottom: 24px; right: 24px;
        width: 56px; height: 56px; border-radius: 50%;
        background: #0d6efd; border: none; cursor: pointer;
        box-shadow: 0 4px 16px rgba(13,110,253,0.4);
        z-index: 9999; transition: transform 0.2s;
        display: flex; align-items: center; justify-content: center;
    `;
    btn.onmouseover = () => btn.style.transform = 'scale(1.1)';
    btn.onmouseout = () => btn.style.transform = 'scale(1)';

    // Create chat iframe container
    const container = document.createElement('div');
    container.id = 'Chinonso-chat-container';
    container.style.cssText = `
        position: fixed; bottom: 90px; right: 24px;
        width: 360px; height: 500px;
        border-radius: 16px; overflow: hidden;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 9998; display: none;
        border: 1px solid rgba(255,255,255,0.1);
    `;

    // Create iframe
    const iframe = document.createElement('iframe');
    // Replace with your actual deployed URL
    iframe.src = 'http://localhost:5001/widget';
    iframe.style.cssText = 'width:100%; height:100%; border:none;';
    container.appendChild(iframe);

    // Toggle on button click
    btn.onclick = () => {
        const isOpen = container.style.display !== 'none';
        container.style.display = isOpen ? 'none' : 'block';
        btn.style.background = isOpen ? '#0d6efd' : '#dc3545';
    };

    document.body.appendChild(btn);
    document.body.appendChild(container);
})();