const fetch = require("node-fetch");

exports.handler = async (event) => {
  const { text } = JSON.parse(event.body);
  const API_KEY = process.env.OPENROUTER_KEY; // This stays hidden!

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "meta-llama/llama-3.1-8b-instruct",
        "messages": [
          { "role": "system", "content": "You are HEXABYTE Threat Detector. Label input as SAFE, INFORMATIONAL, SUSPICIOUS, or DANGEROUS. Be concise." },
          { "role": "user", "content": text }
        ]
      })
    });

    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify({ content: data.choices[0].message.content })
    };
  } catch (error) {
    return { statusCode: 500, body: error.toString() };
  }
};
