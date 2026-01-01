
import { GoogleGenAI } from "@google/genai";

/**
 * Memproses gambar produk. 
 * Jika Online: Menggunakan Gemini AI.
 * Jika Offline: Menggunakan simulasi lokal (Local Vision Engine).
 */
export async function editProductImage(base64Image: string, prompt: string): Promise<string | null> {
  // Cek koneksi internet
  if (!navigator.onLine) {
    return simulateLocalVisionEngine(base64Image, prompt);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanBase64 = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: 'image/png',
            },
          },
          {
            text: `Instruction: Keep the eyeglasses exactly as they are. Change the background to: "${prompt}". High-quality product photography style.`,
          },
        ],
      },
    });

    const candidate = response.candidates?.[0];
    if (!candidate) return null;

    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Online Error, falling back to local simulation:", error);
    return simulateLocalVisionEngine(base64Image, prompt);
  }
}

/**
 * Simulasi Offline menggunakan Canvas API untuk memberikan efek visual 
 * tanpa memerlukan koneksi internet.
 */
async function simulateLocalVisionEngine(base64Image: string, prompt: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = base64Image;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(null);

      canvas.width = img.width;
      canvas.height = img.height;

      // 1. Gambar dasar
      ctx.drawImage(img, 0, 0);

      // 2. Berikan efek "Neural" atau "Vision Filter" berdasarkan prompt secara sederhana
      const lowerPrompt = prompt.toLowerCase();
      
      ctx.globalCompositeOperation = 'overlay';
      
      if (lowerPrompt.includes('neon') || lowerPrompt.includes('cyber')) {
        ctx.fillStyle = 'rgba(0, 113, 227, 0.3)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (lowerPrompt.includes('minimalist') || lowerPrompt.includes('tokyo')) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else if (lowerPrompt.includes('luxury') || lowerPrompt.includes('boutique')) {
        ctx.fillStyle = 'rgba(212, 175, 55, 0.15)'; // Emas tipis
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        // Default futuristic tint
        ctx.fillStyle = 'rgba(37, 99, 235, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // 3. Tambahkan sedikit vignetting untuk kesan premium
      const gradient = ctx.createRadialGradient(
        canvas.width/2, canvas.height/2, 0,
        canvas.width/2, canvas.height/2, canvas.width/1.2
      );
      gradient.addColorStop(0, 'rgba(0,0,0,0)');
      gradient.addColorStop(1, 'rgba(0,0,0,0.4)');
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      resolve(canvas.toDataURL('image/png'));
    };

    img.onerror = () => resolve(null);
  });
}
