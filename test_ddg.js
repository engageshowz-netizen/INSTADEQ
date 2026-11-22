process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// Test DuckDuckGo AI chat (free, no api key required)
async function testDDGAI() {
  try {
    // 1. Get status/token
    const statusRes = await fetch('https://duckduckgo.com/duckchat/v1/status', {
      headers: {
        'x-vqd-accept': '1',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      }
    });
    const vqd = statusRes.headers.get('x-vqd-4');
    console.log('VQD:', vqd);
    if (!vqd) return;

    // 2. Chat
    const chatRes = await fetch('https://duckduckgo.com/duckchat/v1/chat', {
      method: 'POST',
      headers: {
        'x-vqd-4': vqd,
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'user', content: 'Generate 4 short bullet points for a house party for 20 guests in Nagpur with live tandoor and 2 bouncers.' }
        ]
      })
    });

    console.log('Chat status:', chatRes.status);
    const body = await chatRes.text();
    console.log('Chat body snippet:', body.slice(0, 300));
  } catch (err) {
    console.error('DDG error:', err);
  }
}

testDDGAI();
