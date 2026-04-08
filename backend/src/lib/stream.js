import { StreamChat } from "stream-chat";
import "dotenv/config";

// 🔥 ENV VARIABLES
const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

// 🔥 DEBUG (remove in production later)
console.log("STREAM KEY:", apiKey);
console.log("STREAM SECRET:", apiSecret ? "Loaded ✅" : "Missing ❌");

// ❗ VALIDATION
if (!apiKey || !apiSecret) {
  throw new Error("❌ Stream API key or Secret is missing in .env");
}

// 🔥 INIT CLIENT
const streamClient = StreamChat.getInstance(apiKey, apiSecret);

// ================== USER UPSERT ==================
export const upsertStreamUser = async (userData) => {
  try {
    if (!userData?.id) {
      throw new Error("User ID is required for Stream");
    }

    await streamClient.upsertUsers([userData]);

    return userData;
  } catch (error) {
    console.error("❌ Error upserting Stream user:", error.message);
    throw error;
  }
};

// ================== GENERATE TOKEN ==================
export const generateStreamToken = (userId) => {
  try {
    if (!userId) {
      throw new Error("User ID is required to generate token");
    }

    const userIdStr = userId.toString();

    const token = streamClient.createToken(userIdStr);

    return token;
  } catch (error) {
    console.error("❌ Error generating Stream token:", error.message);
    throw error;
  }
};