// Step 5: Construct the Graph
// This example shows how to build the graph by adding nodes and defining edges

import { START, StateGraph } from "@langchain/langgraph";
import { AgentState } from "./step1-state.js";
import { supervisorChain } from "./step3-supervisor.js";
import { researcherNode, chartGenNode } from "./step4-agents.js";

const members = ["researcher", "chart_generator"];

// Create the graph
const workflow = new StateGraph(AgentState)
  // Add the nodes; these will do the work
  .addNode("researcher", researcherNode)
  .addNode("chart_generator", chartGenNode)
  .addNode("supervisor", supervisorChain);

// Define the edges
// After a worker completes, report to supervisor
members.forEach((member) => {
  workflow.addEdge(member, "supervisor");
});

workflow.addConditionalEdges(
  "supervisor",
  (x) => x.next,
);

workflow.addEdge(START, "supervisor");

const graph = workflow.compile();

console.log("✅ Step 5: Graph constructed successfully");
console.log("Graph features:");
console.log("- 3 nodes: researcher, chart_generator, supervisor");
console.log("- Conditional routing based on supervisor decisions");
console.log("- Automatic compilation for execution");

export { graph }; 