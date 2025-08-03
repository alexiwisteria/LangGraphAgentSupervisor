import { ChatOpenAI } from "@langchain/openai";
import { StructuredTool } from "@langchain/core/tools";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";

export class LLMService {
  constructor() {
    this.llm = new ChatOpenAI({
      modelName: "gpt-3.5-turbo",
      temperature: 0,
    });
  }

  getLLM() {
    return this.llm;
  }

  async generateResponseWithSystemPrompt(systemPrompt, userMessage) {
    const response = await this.llm.invoke([
      { role: "system", content: systemPrompt },
      { role: "user", content: userMessage },
    ]);
    return response.content;
  }

  async createSupervisorChain(systemPrompt, routingTool, options) {
    const prompt = PromptTemplate.fromTemplate(`
      {system_prompt}
      
      Current conversation:
      {messages}
      
      Based on the conversation above, which worker should act next?
      Available workers: {options}
      
      Respond with just the worker name or FINISH if the task is complete.
    `);

    const chain = RunnableSequence.from([
      {
        system_prompt: () => systemPrompt,
        messages: (input) => input.messages.map(m => m.content).join("\n"),
        options: () => options.join(", "),
      },
      prompt,
      this.llm,
      new StringOutputParser(),
    ]);

    return chain;
  }
}

export function createRoutingTool(members, endState) {
  return new StructuredTool({
    name: "route_to_worker",
    description: "Routes the conversation to the appropriate worker",
    schema: {
      type: "object",
      properties: {
        next_worker: {
          type: "string",
          enum: [...members, endState],
          description: "The worker to route to next",
        },
      },
      required: ["next_worker"],
    },
    func: async ({ next_worker }) => {
      return `Routing to: ${next_worker}`;
    },
  });
} 