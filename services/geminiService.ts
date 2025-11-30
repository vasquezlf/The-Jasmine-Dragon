import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

// Singleton-ish pattern for the chat session within the component lifecycle
// We will initialize this in the React component to ensure fresh state on reload

export const createChatSession = (): Chat => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7, // Reduced slightly to better adhere to length constraints
      // Relaxing safety filters slightly to ensure Iroh's metaphors about fire/elements aren't blocked
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
        { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
        { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
      ],
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    
    // Primary way to get text
    if (response.text) {
      return response.text;
    }

    // Handle cases where text might be missing (e.g., safety filters)
    if (response.candidates && response.candidates.length > 0) {
      const candidate = response.candidates[0];
      
      if (candidate.finishReason === 'SAFETY') {
        return "I sense a disturbance. The spirits suggest we should discuss a different, more peaceful topic.";
      }
      
      // Fallback: try to extract text manually if the getter failed but content exists
      if (candidate.content?.parts?.length) {
        return candidate.content.parts.map(p => p.text || '').join('');
      }
    }

    console.warn("Gemini response missing text:", response);
    return "I am afraid the steam has obscured my vision. Could you say that again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Forgive me, but the energies of the world seem turbulent today. I cannot hear you clearly.";
  }
};