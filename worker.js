export default {
  async fetch(request, env) {
    const data = await request.json();

    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.HF_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.text();
    return new Response(result, { headers: { "Content-Type": "application/json" } });
  }
};
