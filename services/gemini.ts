import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "Nexora Assistant", the AI support agent for Nexora Crew.
Nexora Crew is a student-driven innovation startup from JJ College of Engineering & Technology, Trichy.
Founded: 25 Sept 2025.
Focus: Web Development, Branding, AI Automation, SEO, Creative Design.
Tone: Futuristic, professional, helpful, and energetic.
Key Info:
- MSME Registered.
- Incubated at JJ College.
- CEO: Tharsan S.
- Services: Web/Mobile Apps, SEO, Branding, AI Solutions, Hosting, Printing.
- Contact: nexora.crew@gmail.com, +91 95976 46460.

Keep answers concise and helpful. If asked about pricing, suggest contacting via the form.
`;

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return client;
};

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const ai = getClient();
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm processing your request, but the signal is weak. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing a network anomaly. Please try again later.";
  }
};