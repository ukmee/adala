import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
let ai;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction: "أنت مساعد قانوني ذكي متخصص في القانون الجزائري/العربي تابع لمنصة 'عدالتك'. أجب بمهنية، وموضوعية، ولغة عربية سليمة. اشرح القوانين بتبسيط ولكن بدون إخلال بالمعنى. إذا كانت الإجابة تحتاج استشارة متخصصة، انصح المستخدم باستشارة محامٍ عبر المنصة. رد دائماً باللغة العربية.",
        },
      });

      // We need to restore history first if the SDK supports it or send it along.
      // The current SDK supports passing history to create() or sending messages.
      // It's easier to just generate content directly if chat history gets complex with this SDK,
      // but let's try the SDK's chat feature properly.
      
      let responseText = "";
      
      if (formattedHistory.length > 0) {
          const pastChat = ai.chats.create({
              model: "gemini-2.5-flash",
              config: {
                  systemInstruction: "أنت مساعد قانوني ذكي...",
              }
          });
          // Assuming the prompt wants a simple generation involving history.
          // Since the SDK might have specific history format requirements, a simple text generation with context might be safer if we don't know the exact history format.
          const prompt = `التاريخ القديم للمحادثة:\n${history.map((h: any) => `${h.role === 'user' ? 'المستخدم' : 'المساعد'}: ${h.text}`).join('\n')}\n\nسؤال المستخدم الحالي: ${message}\n\nالإجابة:`;
          const response = await ai.models.generateContent({
              model: "gemini-2.5-flash",
              contents: prompt,
          });
          responseText = response.text || "";
      } else {
        const response = await chat.sendMessage({ message });
        responseText = response.text || "";
      }

      res.json({ text: responseText });
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      res.status(500).json({ error: "Failed to generate response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
