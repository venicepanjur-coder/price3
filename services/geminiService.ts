import { GoogleGenAI } from "@google/genai";
import { DIESEL_PRICE_EUR, DEFAULT_HOTEL_PRICE_EUR } from "../constants";

// Mock data generator for fallback
const getMockLogisticsData = (origin: string, destination: string): DistanceResult => {
    // Generate a somewhat realistic deterministic distance based on string length of names
    // This is just to have consistent numbers for demo purposes
    const combinedLength = origin.length + destination.length;
    const mockDistance = 300 + (combinedLength * 15);

    return {
        distanceKm: mockDistance,
        estimatedDieselPrice: DIESEL_PRICE_EUR,
        estimatedHotelPrice: DEFAULT_HOTEL_PRICE_EUR,
        groundingUrls: []
    };
};

const getGeminiClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export interface DistanceResult {
    distanceKm: number;
    estimatedDieselPrice?: number;
    estimatedHotelPrice?: number;
    groundingUrls?: { title: string; uri: string }[];
}

export const getLogisticsData = async (origin: string, destination: string): Promise<DistanceResult> => {
    try {
        const ai = getGeminiClient();

        if (!ai) {
            console.warn("Using mock data due to missing or placeholder API key");
            return getMockLogisticsData(origin, destination);
        }

        // Using gemini-3-flash-preview with googleSearch as requested
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `
            Task:
            1. Search for the driving distance in kilometers from ${origin}, Turkey to ${destination}, Turkey.
            2. Search for the current average diesel price in Turkey (in Euro).
            3. Search for the average price of a 3-star hotel per person per night in ${destination} (in Euro).

            Output:
            Provide the results in a strict JSON format at the end of your response.
            \`\`\`json
            {
                "distanceKm": 123.5,
                "dieselPrice": 1.32,
                "hotelPrice": 45.50
            }
            \`\`\`
            `,
            config: {
                tools: [{ googleSearch: {} }],
            }
        });

        const text = response.text || "";
        let distanceKm = 0;
        let estimatedDieselPrice = DIESEL_PRICE_EUR;
        let estimatedHotelPrice = DEFAULT_HOTEL_PRICE_EUR;

        // Parse the requested JSON block from the text response
        const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*"distanceKm"[\s\S]*\}/);

        if (jsonMatch) {
            try {
                const jsonStr = jsonMatch[1] || jsonMatch[0];
                const data = JSON.parse(jsonStr);
                if (typeof data.distanceKm === 'number') distanceKm = data.distanceKm;
                // If the search found a price, use it, otherwise fall back to constant which is now 1.20
                if (typeof data.dieselPrice === 'number' && data.dieselPrice > 0) estimatedDieselPrice = data.dieselPrice;
                if (typeof data.hotelPrice === 'number') estimatedHotelPrice = data.hotelPrice;
            } catch (e) {
                console.warn("Failed to parse JSON block from Gemini response", e);
            }
        } else {
            // Fallback: Attempt to find numbers near keywords if JSON block is missing
            const distMatch = text.match(/(\d+([.,]\d+)?)\s*(km|kilometers)/i);
            if (distMatch) {
                distanceKm = parseFloat(distMatch[1].replace(',', '.'));
            }
        }

        // Extract Grounding Metadata (Sources)
        const groundingUrls: { title: string; uri: string }[] = [];
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

        if (chunks) {
            chunks.forEach((chunk: any) => {
                if (chunk.web?.uri) {
                    groundingUrls.push({
                        title: chunk.web.title || "Web Source",
                        uri: chunk.web.uri
                    });
                }
            });
        }

        // If we still don't have a valid distance after API call, fall back to mock
        if (!distanceKm) {
            console.warn("API returned no valid distance, falling back to mock data");
            return getMockLogisticsData(origin, destination);
        }

        return {
            distanceKm,
            estimatedDieselPrice, // This might be from search, or fallback
            estimatedHotelPrice,
            groundingUrls
        };

    } catch (error) {
        console.error("Gemini Logistics Error:", error);
        // Fallback to mock data on error so app doesn't crash
        console.warn("Falling back to mock data due to API error");
        return getMockLogisticsData(origin, destination);
    }
};