import { GoogleGenAI } from '@google/genai';
import { config } from '../config/env';

class GeminiService {
  private ai: GoogleGenAI;
  private model: string;

  constructor() {
    if (!config.gemini.apiKey) {
      throw new Error('GEMINI_API_KEY is required. Please set it in your .env file.');
    }

    this.ai = new GoogleGenAI({ apiKey: config.gemini.apiKey });
    this.model = config.gemini.model;
  }

  async summarize(text: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: `Please summarize the following text. Always respond in the same language as the input text.\n\n${text}`,
    });

    return response.text || 'Failed to generate summary';
  }

  async rewrite(
    text: string,
    mode: 'comedy' | 'formal' | 'casual'
  ): Promise<string> {
    const modeInstructions = {
      comedy: 'Rewrite it in a humorous, witty, and entertaining tone. Add comedic elements while keeping the main message.',
      formal: 'Rewrite it in a formal, professional tone.',
      casual: 'Rewrite it in a casual, conversational tone.',
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: `Please rewrite the following text. ${modeInstructions[mode]} Always respond in the same language as the input text.\n\n${text}`,
    });

    return response.text || 'Failed to rewrite text';
  }

  async translate(text: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: `You are a professional translator. Detect the language of the input text:\n- If the text is in English, translate it to Arabic.\n- If the text is in Arabic, translate it to English.\nMaintain the original meaning, tone, and style. Only provide the translation, no explanations.\n\n${text}`,
    });

    return response.text || 'Failed to translate text';
  }
}

export const geminiService = new GeminiService();
