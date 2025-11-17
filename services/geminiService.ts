
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY 환경 변수가 설정되지 않았습니다.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWallpapers = async (prompt: string): Promise<string[]> => {
    try {
        console.log(`'${prompt}' 프롬프트로 이미지 생성 중...`);

        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A beautiful, high-quality, 9:16 vertical phone wallpaper of: ${prompt}. Cinematic lighting, ultra-realistic, 8k.`,
            config: {
                numberOfImages: 4,
                outputMimeType: 'image/jpeg',
                aspectRatio: '9:16',
            },
        });

        console.log("API 응답 수신:", response);

        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("AI가 이미지를 생성하지 못했습니다.");
        }

        const imageUrls = response.generatedImages.map(img => {
            const base64ImageBytes = img.image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        });
        
        return imageUrls;

    } catch (error) {
        console.error("Gemini API 호출 오류:", error);
        throw new Error("AI와 통신하는 중 오류가 발생했습니다. API 키와 프롬프트를 확인해 주세요.");
    }
};
