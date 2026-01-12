async function askAI() {
    const questionInput = document.getElementById('question');
    const question = questionInput.value;
    if (!question) return;

    const chat = document.getElementById('chat');

    // Show user message
    const userMsg = document.createElement('div');
    userMsg.className = "message user";
    userMsg.innerText = question;
    chat.appendChild(userMsg);

    // Call serverless function
    const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
    });

    const data = await response.json();

    // Show AI message
    const aiMsg = document.createElement('div');
    aiMsg.className = "message ai";
    aiMsg.innerText = data.answer;
    chat.appendChild(aiMsg);

    chat.scrollTop = chat.scrollHeight;
    questionInput.value = '';
}