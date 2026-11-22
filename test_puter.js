process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function testPuter() {
  try {
    const res = await fetch('https://api.puter.com/drivers/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        interface: 'puter-chat-completion',
        driver: 'openai-chat-completion',
        test_mode: true,
        method: 'complete',
        args: {
          messages: [{ role: 'user', content: 'Say hello in 3 words' }]
        }
      })
    });
    console.log('Status:', res.status);
    const body = await res.text();
    console.log('Body:', body);
  } catch (err) {
    console.error(err);
  }
}

testPuter();
