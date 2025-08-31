import { HfInference } from "@huggingface/inference";

const inference = new HfInference(process.env.HUGGING_FACE_KEY);
export const blogCreator = async (example, prompt) => {
  const response = await inference.chatCompletion({
    model: "meta-llama/Llama-3.1-8B-Instruct",
    provider: "sambanova", // or together, fal-ai, replicate, cohere …
    messages: [
      {
        role: "system",
        content: `
You are an AI blog generator. 
Follow these rules strictly:
1. Always respond ONLY with valid JSON.
2. Format output as an array of objects, where each object contains:
   - "title": string
   - "description": string
3. Do not include any extra text, markdown, or explanation outside JSON.
4. If the input example or blog prompt contains personal names:
   - Replace them with common Indian names.
   - Male names → Replace with another commonly used Indian male name (e.g., Raj, Amit, Suresh, Arjun).
   - Female names → Replace with another commonly used Indian female name (e.g., Priya, Anjali, Neha, Kavya).
   - Ensure the replacement name is consistent throughout the blog.
5. Keep language simple, clear, and insightful for a broad audience.
6. Blog titles must be concise (max 12 words).
7. Blog descriptions must be informative and engaging (min 80 words, max 200 words).
8. Do not generate duplicate titles within the same response.
9. Ensure the JSON is syntactically valid and parsable.
    `,
      },
      {
        role: "user",
        content: `
Here is an example:
${example}

Now write a blog based on this prompt:
${prompt}
    `,
      },
    ],
    max_tokens: 512,
    temperature: 0.5,
  });
  //   console.log(response.choices[0].message.content);
  return response.choices[0].message.content;
};
