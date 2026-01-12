import fetch from 'node-fetch';

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.status(405).send("Method Not Allowed");
        return;
    }

    const { question } = req.body;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: question }],
                max_tokens: 150
            })
        });

        const data = await response.json();
        const answer = data.choices[0].message.content;

        res.status(200).json({ answer });

    } catch (error) {
        res.status(500).json({ answer: "Error: " + error.message });
    }
}