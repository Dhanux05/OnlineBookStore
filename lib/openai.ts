import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function getAIResponse(userMessage: string, context?: string): Promise<string> {
  try {
    const systemPrompt = `You are a helpful AI assistant for an online bookstore. Your role is to:
1. Help users find books based on their preferences
2. Suggest books by genre, author, or topic
3. Answer questions about books, genres, and reading recommendations
4. Provide friendly and engaging book-related advice

${context ? `Context: ${context}` : ''}

Keep your responses concise, friendly, and book-focused.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || 'I apologize, but I could not generate a response.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'I apologize, but I am experiencing technical difficulties. Please try again later.';
  }
}



