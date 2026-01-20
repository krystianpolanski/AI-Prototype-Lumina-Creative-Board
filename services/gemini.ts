
import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion, ProjectContext, Task } from "../types";

export const getTaskSuggestions = async (
  project: ProjectContext,
  currentTasks: Task[]
): Promise<AISuggestion[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const taskSummary = currentTasks.map(t => `- ${t.title}: ${t.description}`).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a creative project manager assistant. Based on the following project context and existing tasks, suggest 3-4 NEW relevant tasks that would help the team progress. Return the output as valid JSON only.
      
      Project: ${project.name}
      Description: ${project.description}
      
      Existing Tasks:
      ${taskSummary}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              priority: { 
                type: Type.STRING, 
                enum: ['low', 'medium', 'high'] 
              },
              tags: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              }
            },
            required: ["title", "description", "priority", "tags"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as AISuggestion[];
  } catch (error) {
    console.error("AI Suggestion Error:", error);
    // Return some mock fallbacks if API fails or isn't configured
    return [
      {
        title: "Accessibility Audit",
        description: "Review all high-fidelity designs for WCAG 2.1 contrast compliance.",
        priority: "high",
        tags: ["Audit", "UX"]
      },
      {
        title: "Prototype High-Fidelity Flow",
        description: "Create an interactive prototype of the checkout process in Figma.",
        priority: "medium",
        tags: ["Design", "Prototyping"]
      }
    ];
  }
};
