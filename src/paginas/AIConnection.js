import { GoogleGenerativeAI } from "@google/generative-ai";

// Identificador oficial de Gemini 3.5 Flash (GA) según la documentación de Google
const MODEL_ID = "gemini-3.5-flash";

// La clave vive en el archivo .env (nunca en el código):
// VITE_GEMINI_API_KEY=tu_clave_nueva
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("Falta VITE_GEMINI_API_KEY en tu archivo .env");
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: MODEL_ID });

export async function sendMessageToAI(input) {
  if (!input) return "";

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: input }] }],
    });
    return result.response.text();
  } catch (error) {
    console.error("Error detallado:", error);
    throw error;
  }
}
