// State Definition Reference
// This example shows the state definition pattern for LangGraph workflows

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

console.log("✅ State definition pattern implemented");
console.log("State includes:");
console.log("- messages: Array of conversation messages");
console.log("- next: Tracks which agent should act next");

export { AgentState }; 