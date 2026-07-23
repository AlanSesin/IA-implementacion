import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Inicialización
const genAI = new GoogleGenerativeAI(API_KEY);

// Método para obtener el modelo
async function getModel() {
  try {
    const model = await genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
    return model;
  } catch (error) {
    if (error.message.includes("404")) {
      return genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
    }
    throw error;
  }
}

export async function sendMessageToAI(input) {
  if (!input) return "";

  try {
    const model = await getModel();
    
    // Usamos el formato de objeto para asegurar compatibilidad
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: input }] }], 
    });

    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error detallado:', error);
    throw error;
  }
}