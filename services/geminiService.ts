import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

// Converts a File object to a GoogleGenerativeAI.Part object.
const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as data URL."));
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

// Converts an image source (URL or data URI) to a GoogleGenerativeAI.Part object.
const imageSrcToGenerativePart = async (src: string) => {
    if (src.startsWith('data:')) {
        const [header, data] = src.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1];
        if (!mimeType || !data) {
            throw new Error('Invalid data URI for garment image.');
        }
        return {
            inlineData: { data, mimeType },
        };
    }
    
    // For external URLs, fetch the image and convert it to base64.
    const response = await fetch(src);
    if (!response.ok) {
        throw new Error(`Failed to fetch garment image from URL: ${response.statusText}`);
    }
    const blob = await response.blob();
    const reader = new FileReader();
    const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read fetched image as data URL."));
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(blob);
    });

    const data = await base64EncodedDataPromise;
    if (!blob.type) {
        throw new Error("Could not determine MIME type of fetched image.");
    }
    return {
        inlineData: { data, mimeType: blob.type },
    };
};

export const generateVirtualTryOn = async (
  userImageFile: File,
  garmentImageSrc: string,
  garmentType: 'wedding dress' | 'men suit'
): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Prepare both images as parts for the API call.
    const userImagePart = await fileToGenerativePart(userImageFile);
    const garmentImagePart = await imageSrcToGenerativePart(garmentImageSrc);

    // The text prompt instructs the model on how to combine the two images.
    const textPrompt = `From the first image provided (the user's photo), accurately extract only the person's face. Then, realistically superimpose this extracted face onto the model's face in the second image provided (the garment photo). The goal is to create a seamless face-swap. The final generated image must be a high-quality, full-body view of the model wearing the ${garmentType}, but with the user's face. The model's original pose, body, and the background of the garment image must be preserved. The output should only be the final composed image.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          userImagePart,     // The first image
          garmentImagePart,  // The second image
          { text: textPrompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }
    return null; // Return null if no image part is found in the response
  } catch (error) {
    console.error("Error generating virtual try-on:", error);
    // Re-throw the error so it can be caught by the calling component.
    throw new Error("Failed to generate virtual try-on image.");
  }
};
