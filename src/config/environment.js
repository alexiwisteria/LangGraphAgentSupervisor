import dotenv from "dotenv";

export function setupEnvironment() {
  dotenv.config();
  
  const requiredEnvVars = ["OPENAI_API_KEY", "TAVILY_API_KEY"];
  
  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }
  
  console.log("Environment variables loaded successfully");
} 