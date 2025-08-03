import { LLMService } from "../services/llmService.js";
import { setupEnvironment } from "../config/environment.js";

export async function simpleTest() {
  console.log("🧪 Running Simple Test");
  console.log("=".repeat(50));

  try {
    // Setup environment
    setupEnvironment();
    console.log("✅ Environment configured successfully");

    // Create LLM service
    const llmService = new LLMService();
    console.log("✅ LLM service created");

    // Test basic LLM functionality
    console.log("📝 Testing basic LLM response...");
    const response = await llmService.generateResponseWithSystemPrompt(
      "You are a helpful assistant that provides concise answers.",
      "What is the capital of France?"
    );
    console.log("Response:", response);
    console.log();

    // Test with a more complex query
    console.log("🔍 Testing research query...");
    const researchResponse = await llmService.generateResponseWithSystemPrompt(
      "You are a web researcher. Provide detailed information about the topic.",
      "What were the 3 most popular TV shows in 2023?"
    );
    console.log("Research Response:", researchResponse);
    console.log();

    // Test chart generation concept
    console.log("📊 Testing chart generation concept...");
    const chartResponse = await llmService.generateResponseWithSystemPrompt(
      "You are a data analyst. When asked about data, provide it in a format suitable for creating charts.",
      "Generate data for the top 5 programming languages in 2024 with their popularity percentages."
    );
    console.log("Chart Data Response:", chartResponse);
    console.log();

    console.log("✅ Simple test completed successfully!");

  } catch (error) {
    console.error("❌ Error in simple test:", error);
    throw error;
  }
}

// Run the test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  simpleTest().catch(console.error);
} 