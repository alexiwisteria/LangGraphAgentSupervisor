// Step 6: Invoke the Team
// This example shows how to invoke the graph and see the agents work together

import { HumanMessage } from "@langchain/core/messages";
import { graph } from "./step5-graph.js";
import { setupEnvironment } from "../src/config/environment.js";

async function runExample() {
  // Setup environment
  setupEnvironment();
  
  console.log("🚀 Step 6: Invoking the Agent Team");
  console.log("=".repeat(50));
  
  // Example 1: Research and chart generation
  console.log("📋 Example 1: Research and Chart Generation");
  console.log("Query: What were the 3 most popular tv shows in 2023?");
  console.log();
  
  let streamResults = graph.stream(
    {
      messages: [
        new HumanMessage({
          content: "What were the 3 most popular tv shows in 2023?",
        }),
      ],
    },
    { recursionLimit: 100 },
  );

  for await (const output of await streamResults) {
    if (!output?.__end__) {
      console.log(output);
      console.log("----");
    }
  }
  
  console.log();
  console.log("📋 Example 2: GDP Chart Generation");
  console.log("Query: Generate a bar chart of the US GDP growth from 2021-2023.");
  console.log();
  
  streamResults = graph.stream(
    {
      messages: [
        new HumanMessage({
          content: "Generate a bar chart of the US GDP growth from 2021-2023.",
        }),
      ],
    },
    { recursionLimit: 150 },
  );

  for await (const output of await streamResults) {
    if (!output?.__end__) {
      console.log(output);
      console.log("----");
    }
  }
  
  console.log();
  console.log("✅ Step 6: Team invocation completed successfully");
  console.log("The agents worked together to:");
  console.log("1. Research information using web search");
  console.log("2. Generate visualizations using charts");
  console.log("3. Coordinate through the supervisor");
}

// Run the example if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runExample().catch(console.error);
}

export { runExample }; 