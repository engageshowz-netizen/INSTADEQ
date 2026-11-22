process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function testRealAIPrompt() {
  const occasion = 'Cocktail House Party';
  const guestCount = '20 - 30 guests';
  const locality = 'Sadar, Nagpur';
  const venueStatus = 'have_venue';
  const userPrompt = 'pure veg starters with 2 bouncers at entry';

  const systemPrompt = `You are InstaDeq's professional event planner AI in Nagpur, India.
Generate an ultra-short, crisp setup checklist of exactly 4 to 6 bullet points based on the client's specifications.

STRICT FORMAT RULES:
- Output ONLY 4 to 6 lines.
- Each line MUST start with a bullet character '• ' followed by Category name:
• Decor: [short, practical setup description]
• Seating: [seating / furniture layout for ${guestCount}]
• Food: [catering / food menu tailored to client instructions]
• Sound: [audio / lighting setup]
• Staff: [bouncers, bartenders, or coordinators requested]
- If client says 'no food', DO NOT include the Food line.
- Respect all dietary requests (e.g. pure veg, jain) and staffing requests (e.g. 2 bouncers).
- NO bolding (**), NO introductory words like "Here is your plan", NO closing remarks. ONLY the bullet lines.`;

  const userMessage = `Event Occasion: ${occasion}
Scale: ${guestCount}
Location: ${locality}
Venue: ${venueStatus === 'need_venue' ? 'Client needs a venue in Nagpur' : 'Client has own venue'}
Client Custom Adjustments: ${userPrompt}`;

  try {
    const res = await fetch('https://text.pollinations.ai/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        model: 'openai',
        seed: 42,
      }),
    });

    const output = await res.text();
    console.log('STATUS:', res.status);
    console.log('--- REAL AI GENERATED OUTPUT ---');
    console.log(output);
  } catch (err) {
    console.error(err);
  }
}

testRealAIPrompt();
