
import { GoogleGenAI, Modality } from "@google/genai";
import { fileToBase64, getMimeType } from '../utils/imageUtils';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function removeMaskFromImage(imageFile: File): Promise<string> {
  const base64ImageData = await fileToBase64(imageFile);
  const mimeType = getMimeType(imageFile.name) || 'image/jpeg';
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image-preview',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64ImageData,
            mimeType: mimeType,
          },
        },
        {
          text: 'From this image, please remove the mask from the person\'s face. Ensure the resulting face looks natural and matches the person.',
        },
      ],
    },
    config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }
  
  throw new Error("No image was returned from the API.");
}
