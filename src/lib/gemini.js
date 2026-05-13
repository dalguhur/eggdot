import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Gemini 모델을 초기화하여 반환합니다.
 * @param {string} modelName - 사용할 모델 이름 (기본값: gemini-1.5-flash)
 * @returns {import("@google/generative-ai").GenerativeModel}
 */
export const getGeminiModel = (modelName = "gemini-1.5-flash") => {
  return genAI.getGenerativeModel({ model: modelName });
};

/**
 * 간단한 텍스트 질문을 던지고 답변을 받습니다.
 * @param {string} prompt - 질문 내용
 * @returns {Promise<string>} - AI의 답변
 */
export const askGemini = async (prompt) => {
  try {
    const model = getGeminiModel();
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "에러가 발생했습니다. API 키나 네트워크를 확인해주세요.";
  }
};
