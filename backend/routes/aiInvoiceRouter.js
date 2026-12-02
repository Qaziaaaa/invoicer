import express from "express";
import dotenv from "dotenv";

dotenv.config();

const aiInvoiceRouter = express.Router();

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

function buildInvoicePrompt(promptText) {
  const invoiceTemplate = {
    invoiceNumber: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
    issueDate: new Date().toISOString().slice(0, 10),
    dueDate: "",
    fromBusinessName: "",
    fromEmail: "",
    fromAddress: "",
    fromPhone: "",
    client: {
      name: "",
      email: "",
      address: "",
      phone: "",
    },
    items: [
      {
        id: "1",
        description: "",
        qty: 1,
        unitPrice: 0,
      },
    ],
    taxPercent: 0,
    notes: "",
  };

  return `
You are an invoice generation assistant.

Task:
- Analyze the user's input text.
- Produce a valid JSON object only.
- Do not return markdown or code fences.
- Do not return explanations.
- The JSON must include all fields from the schema below, even if empty.
- Dates must be in YYYY-MM-DD format.
- qty, unitPrice, and taxPercent must be numbers.

Schema:
${JSON.stringify(invoiceTemplate, null, 2)}

User input:
${promptText}

Return JSON only.
`;
}

function extractJsonObject(text) {
  if (!text || typeof text !== "string") return null;
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return null;
  }

  return text.slice(firstBrace, lastBrace + 1);
}

async function generateWithGroq(modelName, prompt) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: modelName,
      messages: [
        {
          role: "system",
          content:
            "You are an expert invoice generator assistant. Always respond with a single valid JSON object strictly matching the requested schema. No conversational prose or markdown.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
    }),
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    const errorMsg =
      body?.error?.message || `Groq API responded with status ${res.status}`;
    const errorType = body?.error?.code || body?.error?.type || "API_ERROR";
    const err = new Error(errorMsg);
    err.status = res.status;
    err.code = errorType;
    throw err;
  }

  const rawContent = body?.choices?.[0]?.message?.content;
  if (!rawContent || !rawContent.trim()) {
    throw new Error(`Empty response content from model ${modelName}`);
  }

  return { text: rawContent.trim(), modelName };
}

aiInvoiceRouter.post("/generate", async (req, res) => {
  try {
    const apiKey = GROQ_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "Server configuration error: No AI API key found in .env (GROQ_API_KEY required).",
      });
    }

    const { prompt } = req.body || {};

    if (!prompt || !String(prompt).trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt text is required.",
      });
    }

    const fullPrompt = buildInvoicePrompt(String(prompt).trim());

    let lastError = null;
    let lastText = null;
    let usedModel = null;

    for (const modelName of GROQ_MODELS) {
      try {
        const result = await generateWithGroq(modelName, fullPrompt);
        lastText = result.text;
        usedModel = result.modelName;
        break;
      } catch (err) {
        console.warn(`Groq model ${modelName} failed:`, err.message);
        lastError = err;

        // If invalid API key, no need to retry other models
        if (err.status === 401 || err.code === "invalid_api_key") {
          return res.status(401).json({
            success: false,
            message: "Groq API key is invalid.",
            detail: err.message,
          });
        }
      }
    }

    if (!lastText) {
      return res.status(502).json({
        success: false,
        message: "AI generation failed across all candidate models.",
        detail: lastError?.message || String(lastError),
      });
    }

    const jsonText = extractJsonObject(lastText);
    if (!jsonText) {
      return res.status(502).json({
        success: false,
        message: "AI returned malformed response: no JSON object found.",
        model: usedModel,
        raw: lastText,
      });
    }

    let data;
    try {
      data = JSON.parse(jsonText);
    } catch (parseErr) {
      console.error("Failed to parse JSON from AI response:", parseErr);
      return res.status(502).json({
        success: false,
        message: "AI returned invalid JSON.",
        model: usedModel,
        raw: lastText,
      });
    }

    // Ensure items is an array with valid defaults
    if (!Array.isArray(data.items) || data.items.length === 0) {
      data.items = [
        {
          id: "1",
          description: "Service / Product",
          qty: 1,
          unitPrice: 0,
        },
      ];
    }

    // Attach data.data so both direct object access and .data access work
    return res.status(200).json({
      success: true,
      model: usedModel,
      data: {
        ...data,
        data,
      },
    });
  } catch (err) {
    console.error("AI invoice generation error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error during AI invoice generation.",
      detail: err?.message || String(err),
    });
  }
});

export default aiInvoiceRouter;
