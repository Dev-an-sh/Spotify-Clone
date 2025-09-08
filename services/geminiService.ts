
import { GoogleGenAI, Type } from "@google/genai";
import { Song } from "../types";

// FIX: Removed 'as string' cast as API_KEY is assumed to be available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePlaylist(prompt: string): Promise<Song[]> {
  // FIX: Moved detailed instructions to systemInstruction for better practice.
  const systemInstruction = `You are a world-class music recommendation engine. Based on the user's request, create a playlist of 10 songs. For each song, you must provide the title, artist, album name, approximate duration in "M:SS" format, and a placeholder image URL from picsum.photos for the cover art.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      // FIX: The 'contents' should only contain the user's prompt.
      contents: prompt,
      config: {
        // FIX: Added systemInstruction.
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              // FIX: Removed 'id' from schema as it is generated client-side.
              title: { type: Type.STRING },
              artist: { type: Type.STRING },
              album: { type: Type.STRING },
              duration: { type: Type.STRING, description: "Formatted as M:SS" },
              coverArt: { type: Type.STRING, description: "A URL from https://picsum.photos" }
            },
            // FIX: Removed 'id' from required properties.
            required: ["title", "artist", "album", "duration", "coverArt"]
          }
        }
      }
    });

    const jsonText = response.text.trim();
    // FIX: Updated type to Omit<Song, 'id'>[] for type safety, as 'id' is generated client-side.
    const playlist = JSON.parse(jsonText) as Omit<Song, 'id'>[];
    // Assign unique IDs since Gemini might not provide them reliably
    return playlist.map((song, index) => ({ ...song, id: `gemini-${Date.now()}-${index}`}));

  } catch (error) {
    console.error("Error generating playlist with Gemini:", error);
    throw new Error("Failed to communicate with the recommendation service.");
  }
}
