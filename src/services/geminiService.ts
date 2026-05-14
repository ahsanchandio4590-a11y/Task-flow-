import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const createTask: FunctionDeclaration = {
  name: "createTask",
  description: "Create a new to-do task in the application.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "The title of the task" },
      category: { type: Type.STRING, description: "Category like Work, Personal, Health, etc." },
      priority: { type: Type.STRING, enum: ["low", "medium", "high"], description: "Priority level" },
      details: { type: Type.STRING, description: "Additional details or notes for the task" },
      location: { type: Type.STRING, description: "Location if applicable" },
      tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of tags" },
    },
    required: ["title"],
  },
};

const createNote: FunctionDeclaration = {
  name: "createNote",
  description: "Create a new note in the application.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "The title of the note" },
      content: { type: Type.STRING, description: "The body content of the note" },
      color: { type: Type.STRING, description: "A tailwind color class like bg-amber-50, bg-sky-50, etc." },
    },
    required: ["title", "content"],
  },
};

const createEvent: FunctionDeclaration = {
  name: "createEvent",
  description: "Create a new calendar event.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING, description: "The title of the event" },
      time: { type: Type.STRING, description: "Time of the event, e.g., 09:00 AM" },
      location: { type: Type.STRING, description: "Where the event takes place" },
      type: { type: Type.STRING, description: "Type like Meeting, Social, Health, Personal" },
    },
    required: ["title", "time"],
  },
};

export const processAIRequest = async (prompt: string) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set. Please add it in Settings > Secrets.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: "You are an intelligent assistant for TaskFlow, a mobile productivity app. Your job is to help users create tasks, notes, and calendar events. When a user describes what they want to do, use the provided tools to extract the information. If the user's request is ambiguous, ask for clarification. Always be polite and helpful.",
      tools: [{ functionDeclarations: [createTask, createNote, createEvent] }],
    },
  });

  return response;
};
