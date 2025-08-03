import { setupEnvironment } from "./config/environment.js";
import { LangGraphChatbot } from "./services/langGraphChatbot.js";

async function main() {
  console.log("🤖 LangGraph Agent Supervisor Demo");
  console.log("=".repeat(50));
  console.log("This demo showcases the Agent Supervisor pattern using OpenAI and Tavily.");
  console.log();

  try {
    // Setup environment
    setupEnvironment();
    console.log("✅ Environment configured successfully");
    console.log();

    // Create LangGraph chatbot
    const chatbot = new LangGraphChatbot();
    console.log("✅ LangGraph chatbot initialized");
    console.log();

    // Run a demonstration
    console.log("🚀 Running demonstration...");
    console.log();

    const demoQuestion = "What were the 3 most popular TV shows in 2023?";
    console.log(`📋 Demo Question: "${demoQuestion}"`);
    console.log();

    const results = await chatbot.processMessage(demoQuestion);

    console.log("🎯 Demonstration Results:");
    console.log("=".repeat(40));

    // Display results
    results.forEach((result, index) => {
      const nodeName = Object.keys(result)[0];
      const nodeData = result[nodeName];

      console.log(`\n${index + 1}. ${nodeName.toUpperCase()} NODE:`);
      
      if (nodeData.messages && nodeData.messages.length > 0) {
        const message = nodeData.messages[0];
        console.log(`   Agent: ${message.name || 'Unknown'}`);
        console.log(`   Content: ${message.content.substring(0, 300)}${message.content.length > 300 ? '...' : ''}`);
      }

      if (nodeData.next) {
        console.log(`   Next: ${nodeData.next}`);
      }
    });

    console.log();
    console.log("✅ Demo completed successfully!");
    console.log();
    console.log("💡 Try running specific examples:");
    console.log("   npm run js:langgraph - LangGraph agent supervisor (JavaScript)");
    console.log("   npm run js:test     - Simple test (JavaScript)");

  } catch (error) {
    console.error("❌ Error in main demo:", error);
    process.exit(1);
  }
}

// Run the main function if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { main }; 