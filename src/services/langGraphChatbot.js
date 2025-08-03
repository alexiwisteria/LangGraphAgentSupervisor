import { END, Annotation, START, StateGraph } from "@langchain/langgraph";
import { BaseMessage, HumanMessage } from "@langchain/core/messages";
import { SystemMessage } from "@langchain/core/messages";
import { TavilySearch } from "@langchain/tavily";
import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";
import * as d3 from "d3";
import { createCanvas } from "canvas";
import { ChatOpenAI } from "@langchain/openai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";

// Define the state of the graph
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

export class LangGraphChatbot {
  constructor() {
    this.llm = new ChatOpenAI({
      modelName: "gpt-3.5-turbo",
      temperature: 0,
    });
    this.tavilyTool = new TavilySearch();
    this.chartTool = this.createChartTool();
    this.graph = null;
  }

  createChartTool() {
    return new DynamicStructuredTool({
      name: "generate_bar_chart",
      description:
        "Generates a bar chart from an array of data points using D3.js and displays it for the user.",
      schema: z.object({
        data: z
          .object({
            label: z.string(),
            value: z.number(),
          })
          .array(),
      }),
      func: async ({ data }) => {
        const width = 500;
        const height = 500;
        const margin = { top: 20, right: 30, bottom: 30, left: 40 };

        const canvas = createCanvas(width, height);
        const ctx = canvas.getContext("2d");

        const x = d3
          .scaleBand()
          .domain(data.map((d) => d.label))
          .range([margin.left, width - margin.right])
          .padding(0.1);

        const y = d3
          .scaleLinear()
          .domain([0, d3.max(data, (d) => d.value) ?? 0])
          .nice()
          .range([height - margin.bottom, margin.top]);

        const colorPalette = [
          "#e6194B",
          "#3cb44b",
          "#ffe119",
          "#4363d8",
          "#f58231",
          "#911eb4",
          "#42d4f4",
          "#f032e6",
          "#bfef45",
          "#fabebe",
        ];

        data.forEach((d, idx) => {
          ctx.fillStyle = colorPalette[idx % colorPalette.length];
          ctx.fillRect(
            x(d.label) ?? 0,
            y(d.value),
            x.bandwidth(),
            height - margin.bottom - y(d.value),
          );
        });

        // Draw axes
        ctx.beginPath();
        ctx.strokeStyle = "black";
        ctx.moveTo(margin.left, height - margin.bottom);
        ctx.lineTo(width - margin.right, height - margin.bottom);
        ctx.stroke();

        // Draw x-axis labels
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        x.domain().forEach((d) => {
          const xCoord = (x(d) ?? 0) + x.bandwidth() / 2;
          ctx.fillText(d, xCoord, height - margin.bottom + 6);
        });

        // Draw y-axis
        ctx.beginPath();
        ctx.moveTo(margin.left, height - margin.top);
        ctx.lineTo(margin.left, height - margin.bottom);
        ctx.stroke();

        // Draw y-axis ticks
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        const ticks = y.ticks();
        ticks.forEach((d) => {
          const yCoord = y(d);
          ctx.moveTo(margin.left, yCoord);
          ctx.lineTo(margin.left - 6, yCoord);
          ctx.stroke();
          ctx.fillText(d.toString(), margin.left - 8, yCoord);
        });

        console.log("Chart has been generated!");
        return "Chart has been generated and displayed to the user!";
      },
    });
  }

  async createSupervisorChain() {
    const members = ["researcher", "chart_generator"];
    const options = [END, ...members];

    const systemPrompt =
      "You are a supervisor tasked with managing a conversation between the" +
      " following workers: {members}. Given the following user request," +
      " respond with the worker to act next. Each worker will perform a" +
      " task and respond with their results and status. When finished," +
      " respond with FINISH.";

    // Define the routing function
    const routingTool = {
      name: "route",
      description: "Select the next role.",
      schema: z.object({
        next: z.enum([END, ...members]),
      }),
    };

    const prompt = ChatPromptTemplate.fromMessages([
      ["system", systemPrompt],
      new MessagesPlaceholder("messages"),
      [
        "human",
        "Given the conversation above, who should act next?" +
        " Or should we FINISH? Select one of: {options}",
      ],
    ]);

    const formattedPrompt = await prompt.partial({
      options: options.join(", "),
      members: members.join(", "),
    });

    const supervisorChain = formattedPrompt
      .pipe(this.llm.bindTools(
        [routingTool],
        {
          tool_choice: "route",
        },
      ))
      // select the first one
      .pipe((x) => (x.tool_calls[0].args));

    return supervisorChain;
  }

  async buildGraph() {
    const members = ["researcher", "chart_generator"];

    // Create the supervisor chain
    const supervisorChain = await this.createSupervisorChain();

    // Create the agents using createReactAgent
    const researcherAgent = createReactAgent({
      llm: this.llm,
      tools: [this.tavilyTool],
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

    const chartGenAgent = createReactAgent({
      llm: this.llm,
      tools: [this.chartTool],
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

    return workflow.compile();
  }

  async initializeGraph() {
    if (!this.graph) {
      this.graph = await this.buildGraph();
    }
    return this.graph;
  }

  async processMessage(userMessage, recursionLimit = 100) {
    const graph = await this.initializeGraph();
    const streamResults = graph.stream(
      {
        messages: [
          new HumanMessage({
            content: userMessage,
          }),
        ],
      },
      { recursionLimit },
    );

    const outputs = [];
    for await (const output of await streamResults) {
      if (!output?.__end__) {
        outputs.push(output);
        console.log(output);
        console.log("----");
      }
    }

    return outputs;
  }

  async runExample(example) {
    console.log(`Running example: "${example}"`);
    console.log("=".repeat(50));
    return this.processMessage(example);
  }
} 