import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

const result = streamText({
  model: google('gemini-3.5-flash-lite'),
  prompt: 'What is love ?',
});

for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
