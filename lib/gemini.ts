import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_GEMINI_API_KEY is not set in environment variables');
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBookSummary = async (title: string, author: string, length: string) => {
  const ai = getAI();
  const prompt = `Generate a ${length} summary of the book '${title}' by ${author}. 
Include: main theme, key plot points (no major spoilers), 
main characters, and what readers will learn. 
Format it in clean paragraphs with markdown.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  });

  return response.text;
};

export const detectGenre = async (description: string) => {
  const ai = getAI();
  const prompt = `Analyze this book description and identify its genre: '${description}'
Respond in JSON format:
{
  "primaryGenre": "",
  "secondaryGenre": "",
  "confidence": 85,
  "explanation": "",
  "similarBooks": ["Book 1 by Author", "Book 2 by Author", "Book 3 by Author"]
}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateQuotes = async (topic: string, mood: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} unique literary-style book quotes about ${topic} 
with a ${mood} mood. Make them sound like they could be from famous novels.
Return ONLY a JSON array: 
[{"quote": "", "author": "", "book": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateBookNames = async (genre: string, themes: string, audience: string, tone: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} creative and marketable book titles for a ${genre} book 
targeting ${audience} readers. Main theme/keywords: ${themes}. 
Tone should be ${tone}. 
Return ONLY a JSON array:
[{"title": "", "tagline": "", "explanation": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateChapterOutline = async (title: string, genre: string, plot: string, chapters: number) => {
  const ai = getAI();
  const prompt = `Create a detailed chapter-by-chapter outline for a ${genre} book titled '${title}'.
Plot overview: ${plot}.
Total chapters: ${chapters}.
Return ONLY a JSON array:
[{"chapter": 1, "title": "", "summary": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateBlurb = async (title: string, genre: string, plot: string, target: string) => {
  const ai = getAI();
  const prompt = `Write 3 different versions of a compelling book blurb (back cover copy) for a ${genre} book titled '${title}'.
Plot Summary: ${plot}.
Target Audience: ${target}.
Return ONLY a JSON array:
[{"type": "Hook-focused", "content": ""}, {"type": "Character-focused", "content": ""}, {"type": "Atmospheric", "content": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateCharacterProfile = async (name: string, role: string, genre: string, traits: string) => {
  const ai = getAI();
  const prompt = `Create a detailed character profile for a ${genre} story.
Character Name: ${name}.
Role: ${role}.
Traits: ${traits}.
Return ONLY a JSON object:
{
  "name": "",
  "age": "",
  "physicalAppearance": "",
  "personality": "",
  "background": "",
  "motivation": "",
  "internalConflict": "",
  "externalConflict": ""
}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateChapterTitles = async (title: string, genre: string, mood: string, description: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} creative and evocative chapter titles for a ${genre} book titled '${title}'.
Mood: ${mood}.
Context: ${description}.
The titles should range from metaphorical to direct.
Return ONLY a JSON array of strings: ["Title 1", "Title 2", ...]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateBulkCharacters = async (genre: string, premise: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} diverse and interesting book characters for a ${genre} story.
Story Premise: ${premise}.
For each character, provide: Name, Role (Protagonist, Antagonist, etc.), Age, 2 Core Traits, and a 1-sentence motivation.
Return ONLY a JSON array:
[{"name": "", "role": "", "age": "", "traits": [], "motivation": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const extractVocabulary = async (text: string) => {
  const ai = getAI();
  const prompt = `Analyze the following text and identify 5-8 complex, sophisticated, or "difficult" vocabulary words or literary terms.
For each word, provide its definition and 2-3 synonyms appropriate for a literary context.

Text: "${text}"

Return ONLY a JSON array:
[{"word": "", "definition": "", "synonyms": ["", ""]}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateWritingPrompts = async (type: 'scenario' | 'opening' | 'mixed', genre: string) => {
  const ai = getAI();
  const prompt = `Generate 5 creative and inspiring writing prompts for a writer looking for ${genre} inspiration.
Type of prompts requested: ${type === 'mixed' ? 'A mix of "What If" scenarios and opening lines' : type === 'scenario' ? '"What If" scenarios' : 'Opening lines'}.
The prompts should be evocative, unique, and designed to break writer's block.

Return ONLY a JSON array of strings:
["Prompt 1", "Prompt 2", "Prompt 3", "Prompt 4", "Prompt 5"]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};
