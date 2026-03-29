import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GeneratedUI {
  jsx: string;
  html: string;
  css: string;
  json: any;
  explanation: string;
}

const UI_GENERATION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    jsx: { type: Type.STRING, description: "React JSX code using Tailwind CSS classes" },
    html: { type: Type.STRING, description: "Standard HTML code with Tailwind CSS classes" },
    css: { type: Type.STRING, description: "Any custom CSS needed (usually empty if using pure Tailwind)" },
    json: { type: Type.OBJECT, description: "A JSON representation of the UI structure for dynamic rendering" },
    explanation: { type: Type.STRING, description: "A brief explanation of the design choices" },
  },
  required: ["jsx", "html", "css", "json", "explanation"],
};

export async function generateUI(prompt: string, config: any): Promise<GeneratedUI> {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `
    You are an expert UI/UX designer and React developer.
    Generate a modern, responsive, and accessible UI based on the user's prompt.
    Use Tailwind CSS for all styling.
    The output must be a JSON object containing JSX, HTML, CSS, a JSON structure, and an explanation.
    Theme: ${config.theme || 'light'}
    Framework: ${config.framework || 'react'}
    Complexity: ${config.complexity || 'intermediate'}
    Device: ${config.deviceType || 'desktop'}
    Include animations using framer-motion where appropriate.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: UI_GENERATION_SCHEMA,
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function enhancePrompt(prompt: string): Promise<string> {
  const model = "gemini-3-flash-preview";
  const response = await ai.models.generateContent({
    model,
    contents: `Enhance the following UI generation prompt to be more descriptive and professional for an AI UI generator: "${prompt}"`,
    config: {
      systemInstruction: "You are a prompt engineering expert. Return only the enhanced prompt text.",
    },
  });
  return response.text || prompt;
}

export async function editUI(originalCode: string, editPrompt: string): Promise<GeneratedUI> {
  const model = "gemini-3.1-pro-preview";
  const contents = [
    { text: `Original Code: ${originalCode}` },
    { text: `Edit Request: ${editPrompt}` }
  ];

  const response = await ai.models.generateContent({
    model,
    contents: { parts: contents },
    config: {
      systemInstruction: "You are an expert UI editor. Modify the original code based on the edit request. Return the updated UI in the same JSON format as the generation.",
      responseMimeType: "application/json",
      responseSchema: UI_GENERATION_SCHEMA,
    },
  });

  return JSON.parse(response.text || "{}");
}
