import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topik diperlukan.' }, { status: 400 });
    }

    // Mengambil API key (dukungan fallback dari OPENAI_API_KEY)
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key tidak ditemukan dalam env.' }, { status: 401 });
    }

    const promptText = `Anda adalah seorang ahli kuis untuk perusahaan 99 Group (PropTech terbesar di Asia Tenggara yang menaungi Rumah123.com, 99.co).
Buatlah kuis pilihan ganda yang berjumlah tepat 5 pertanyaan berdasarkan topik berikut: "${topic}".
Syarat dan Ketentuan:
1. Setiap pertanyaan harus relevan dengan topik, dan sedapat mungkin dihubungkan dengan konteks industri properti, PropTech, atau referensi ke 99 Group.
2. Setiap pertanyaan memiliki tepat 4 opsi pilihan ganda berawalan A, B, C, D (contoh: "A. Opsi Satu").
3. Anda harus memberikan jawaban yang benar dari salah satu opsi tersebut, tulisan jawaban harus identik dengan opsi.
4. Output KETAT harus berupa valid JSON object (tanpa markdown format tambahan seperti \`\`\`json) dengan struktur/skema berikut:
{
  "questions": [
    {
      "question": "teks pertanyaan",
      "options": [
        "A. teks opsi pertama",
        "B. teks opsi kedua",
        "C. teks opsi ketiga",
        "D. teks opsi keempat"
      ],
      "answer": "A. teks opsi pertama"
    }
  ]
}`;

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const generatePayload = {
      contents: [{
        parts: [{ text: promptText }]
      }],
      systemInstruction: {
        parts: [{ text: 'You are a PropTech professional quiz generator AI that always returns purely JSON valid representation.' }]
      },
      generationConfig: {
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    };

    const response = await fetch(geminiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(generatePayload)
    });

    if (!response.ok) {
      const errText = await response.text();
      let errMsg = response.statusText;
      try {
        const parsed = JSON.parse(errText);
        if (parsed.error && parsed.error.message) errMsg = parsed.error.message;
      } catch (e) {}
      throw new Error(`Gemini API Error: \${response.status} \${errMsg}`);
    }

    const jsonResult = await response.json();
    const content = jsonResult.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error("No text content returned from Gemini API");
    }

    // Parsing JSON
    const parsedContent = JSON.parse(content);
    return NextResponse.json(parsedContent);

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat membuat kuis: ' + error.message },
      { status: 500 }
    );
  }
}
