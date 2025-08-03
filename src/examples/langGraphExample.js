import { LangGraphChatbot } from "../services/langGraphChatbot.js";
import { setupEnvironment } from "../config/environment.js";

export async function langGraphExample(userMessage) {
  console.log("🤖 Running LangGraph Agent Supervisor Example");
  console.log("=".repeat(60));

  try {
    // Setup environment
    setupEnvironment();

    // Create LangGraph chatbot
    const chatbot = new LangGraphChatbot();

    // Default examples if no message provided
    const examples = [
      "What were the 3 most popular TV shows in 2023?",
      "Generate a bar chart of the US GDP growth from 2021-2023.",
      "What are the top 5 programming languages in 2024 and their popularity?",
    ];

    const messageToProcess = userMessage || examples[0];

    console.log(`📋 Processing: "${messageToProcess}"`);
    console.log();

    // Process the message through the agent supervisor
    const results = await chatbot.processMessage(messageToProcess);

    console.log();
    console.log("🎯 Agent Supervisor Results:");
    console.log("=".repeat(40));

    // Display results in a structured way
    results.forEach((result, index) => {
      const nodeName = Object.keys(result)[0];
      const nodeData = result[nodeName];

      console.log(`\n${index + 1}. ${nodeName.toUpperCase()} NODE:`);
      
      if (nodeData.messages && nodeData.messages.length > 0) {
        const message = nodeData.messages[0];
        console.log(`   Agent: ${message.name || 'Unknown'}`);
        console.log(`   Content: ${message.content.substring(0, 200)}${message.content.length > 200 ? '...' : ''}`);
      }

      if (nodeData.next) {
        console.log(`   Next: ${nodeData.next}`);
      }
    });

    console.log();
    console.log("✅ LangGraph example completed successfully!");

  } catch (error) {
    console.error("❌ Error in LangGraph example:", error);
    throw error;
  }
}

export async function runMultipleExamples() {
  console.log("🔄 Running Multiple LangGraph Examples");
  console.log("=".repeat(60));

  const examples = [
    "What were the 3 most popular TV shows in 2023?",
    "Generate a bar chart of the US GDP growth from 2021-2023.",
    "What are the top 5 programming languages in 2024 and their popularity?",
  ];

  for (let i = 0; i < examples.length; i++) {
    console.log(`\n📝 Example ${i + 1}/${examples.length}`);
    console.log("-".repeat(40));
    await langGraphExample(examples[i]);
    
    if (i < examples.length - 1) {
      console.log("\n⏳ Waiting 2 seconds before next example...");
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
}

// Run the example if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.length > 0) {
    langGraphExample(args[0]).catch(console.error);
  } else {
    runMultipleExamples().catch(console.error);
  }
} 