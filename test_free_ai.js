process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function testApiAiFree() {
  try {
    const res = await fetch('https://api.apiaifree.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer free'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'user', content: 'Say hello in 3 words' }
        ]
      })
    });
    console.log('Status:', res.status);
    const body = await res.json();
    console.log('Response:', JSON.stringify(body));
  } catch (err) {
    console.error('Error:', err);
  }
}

testApiAiFree();
