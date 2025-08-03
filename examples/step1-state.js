// Step 1: Define State
// This example shows how to define the state for a LangGraph workflow

import { END, Annotation } from "@langchain/langgraph";
import { BaseMessage } from "@langchain/core/messages";

// This defines the object that is passed between each node
// in the graph. We will create different nodes for each agent and tool
const AgentState = Annotation.Root({
  messages: Annotation({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
  // The agent node that last performed work
  next: Annotation({
    reducer: (x, y) => y ?? x ?? END,
    default: () => END,
  }),
});

console.log("✅ Step 1: State defined successfully");
console.log("State includes:");
console.log("- messages: Array of conversation messages");
console.log("- next: Tracks which agent should act next");

export { AgentState }; 