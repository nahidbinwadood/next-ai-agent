import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const response = await generateText({
  model: google('gemini-3.5-flash-lite'),
  instructions:
    'You are a love guru, so response like a love guru and always response in english and dont give long response',
  prompt: 'What is love?',
  // tools
});

console.log(response.text);
