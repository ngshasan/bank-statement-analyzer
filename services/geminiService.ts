import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from "../types";

// Schema definition for structured output
const transactionSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      date: {
        type: Type.STRING,
        description: "Transaction date in yyyy-mm-dd format",
      },
      description: {
        type: Type.STRING,
        description: "Merchant name or transaction description",
      },
      amount: {
        type: Type.NUMBER,
        description: "Transaction amount. Positive for deposits/income, negative for expenses/withdrawals.",
      },
      category: {
        type: Type.STRING,
        description: "Auto-detected category (e.g., Groceries, Dining, Transport, Bills, Income, Transfer, etc.)",
      },
      notes: {
        type: Type.STRING,
        description: "Any additional notes or flags (e.g., 'Check #123', 'Recurring')",
      },
    },
    required: ["date", "description", "amount", "category"],
  },
};

const SYSTEM_INSTRUCTION = `
You are an advanced Bank Statement OCR and Analysis engine. 
Your task is to extract a clean list of financial transactions from the provided document (PDF or Image).

RULES:
1. **Extraction**: Extract ONLY individual transactions. Ignore header summaries, opening/closing balances, and total rows.
2. **Date Format**: Standardize all dates to 'yyyy-mm-dd'. If the year is missing in the row, look for the statement period in the header to infer the correct year.
3. **Amounts**: 
   - Ensure EXPENSES/WITHDRAWALS are NEGATIVE numbers (e.g., -50.00).
   - Ensure DEPOSITS/INCOME are POSITIVE numbers (e.g., 1200.50).
   - Carefully check column headers (e.g., 'Debit', 'Credit', 'Withdrawal', 'Deposit') to determine the sign.
4. **Categorization**: Auto-categorize based on the description. Examples: 'Walmart' -> 'Groceries', 'Shell' -> 'Transport', 'Netflix' -> 'Entertainment'.
5. **Clean Data**: Remove internal bank codes or gibberish from the description if possible, keeping the merchant name clear.
6. **Multi-page**: The document may contain multiple pages. Extract transactions from ALL pages.
`;

export const extractTransactionsFromMedia = async (
  base64Data: string,
  mimeType: string
): Promise<Transaction[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using Gemini 3 Pro Preview as requested for high-reasoning OCR capabilities
    const modelId = "gemini-3-pro-preview";

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: "Extract all transactions from this bank statement into a structured JSON list.",
          },
        ],
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: transactionSchema,
        // Using a moderate thinking budget to allow the model to parse complex layouts or multi-column oddities
        thinkingConfig: {
            thinkingBudget: 2048, 
        }
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No data returned from Gemini.");
    }

    const transactions = JSON.parse(jsonText) as Transaction[];
    return transactions;

  } catch (error) {
    console.error("Gemini Extraction Error:", error);
    throw error;
  }
};