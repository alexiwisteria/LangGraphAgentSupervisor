// Step 4: Create Worker Agents
// This example shows how to create React agents with tools

import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";
import { tavilyTool, chartTool } from "./step2-tools.js";
import { llm } from "./step3-supervisor.js";

// Create the researcher agent
const researcherAgent = createReactAgent({
  llm,
  tools: [tavilyTool],
  stateModifier: new SystemMessage(
    "You are a web researcher. You may use the Tavily search engine to search the web for" +
    " important information, so the Chart Generator in your team can make useful plots."
  ),
});

const researcherNode = async (state, config) => {
  const result = await researcherAgent.invoke(state, config);
  const lastMessage = result.messages[result.messages.length - 1];
  return {
    messages: [
      new HumanMessage({ content: lastMessage.content, name: "Researcher" }),
    ],
  };
};

// Create the chart generator agent
const chartGenAgent = createReactAgent({
  llm,
  tools: [chartTool],
  stateModifier: new SystemMessage(
    "You excel at generating bar charts. Use the researcher's information to generate the charts."
  ),
});

const chartGenNode = async (state, config) => {
  const result = await chartGenAgent.invoke(state, config);
  const lastMessage = result.messages[result.messages.length - 1];
  return {
    messages: [
      new HumanMessage({ content: lastMessage.content, name: "ChartGenerator" }),
    ],
  };
};

console.log("✅ Step 4: Worker Agents created successfully");
console.log("Agents include:");
console.log("- researcherAgent: Web research with Tavily");
console.log("- chartGenAgent: Chart generation with D3.js");

export { researcherNode, chartGenNode }; 