
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { Language } from "../types";

export const chatWithBharatAI = async (message: string, lang: Language, history: any[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      ...history,
      { role: 'user', parts: [{ text: `[Interaction Language: ${lang}] ${message}` }] }
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    }
  });
  return response.text;
};

export const analyzeDocument = async (base64Image: string, mimeType: string, lang: Language) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: `Explain this document in simple terms for a user speaking ${lang}. Extract document name, purpose, and any urgent deadlines.` }
      ]
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION
    }
  });
  return response.text;
};

export const startLiveVoiceSession = (lang: Language, callbacks: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  return ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-12-2025',
    callbacks,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
      },
      systemInstruction: `${SYSTEM_INSTRUCTION} You are in LIVE VOICE MODE. Keep responses extremely brief, conversational, and helpful. Current language: ${lang}.`,
    },
  });
};
