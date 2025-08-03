# LangGraph Agent Supervisor Guide

A comprehensive guide for implementing the Agent Supervisor pattern using LangGraph. This project demonstrates how to build a multi-agent system where an LLM supervisor orchestrates specialized worker agents.

## 🎯 What This Guide Covers

- **Agent Supervisor Architecture**: Building intelligent agent orchestration
- **Multi-Agent Graph Design**: Creating functional workflows with LangGraph
- **Tool Integration**: Connecting specialized tools to agents
- **State Management**: Managing conversation flow and routing
- **Production Implementation**: Real-world patterns and best practices

## 📋 Prerequisites

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp env.example .env
   # Add your API keys to .env
   OPENAI_API_KEY=sk-your-openai-api-key
   TAVILY_API_KEY=tvly-your-tavily-api-key
   ```

## 🚀 Quick Start

### Run the Complete Implementation
```bash
npm run dev          # Main demonstration
npm run langgraph    # Full agent supervisor demo
npm run test         # Basic functionality test
```

### Explore Implementation Components
```bash
# Core implementation examples
npm run example:basic     # Basic LLM functionality
npm run example:langgraph # Agent supervisor workflow

# Reference implementations
npm run tutorial:step1    # State definition
npm run tutorial:step2    # Tool creation
npm run tutorial:step3    # Supervisor logic
npm run tutorial:step4    # Agent creation
npm run tutorial:step5    # Graph construction
npm run tutorial:step6    # Complete workflow
```

## 📁 Project Structure

```
├── src/
│   ├── config/
│   │   └── environment.js          # Environment configuration
│   ├── types/
│   │   └── message.js             # JavaScript classes and types
│   ├── services/
│   │   ├── llmService.js          # LangChain LLM interactions
│   │   └── langGraphChatbot.js    # LangGraph implementation
│   ├── examples/
│   │   ├── simpleTest.js          # Basic LLM test
│   │   └── langGraphExample.js    # LangGraph feature demonstrations
│   └── index.js                   # Main application entry point
├── examples/
│   ├── step1-state.js             # Reference: State definition
│   ├── step2-tools.js             # Reference: Tool creation
│   ├── step3-supervisor.js        # Reference: Supervisor logic
│   ├── step4-agents.js            # Reference: Agent creation
│   ├── step5-graph.js             # Reference: Graph construction
│   └── step6-invoke.js            # Reference: Complete workflow
└── README.md                       # This guide
```

## 🏗️ Architecture Overview

### **Agent Supervisor Pattern**
The core architecture uses an LLM supervisor to intelligently route tasks between specialized worker agents:

```
User Request → Supervisor → Researcher → Supervisor → Chart Generator → Supervisor → Complete
```

### **Key Components**

#### **1. State Management**
```javascript
const AgentState = Annotation.Root({
  messages: Annotation({
    reducer: (x, y) => x.concat(y),
    default: () => [],
  }),
  next: Annotation({
    reducer: (x, y) => y ?? x ?? END,
    default: () => END,
  }),
});
```

#### **2. Agent Specialization**
- **Supervisor**: LLM-powered orchestrator with routing logic
- **Researcher**: Web search specialist using Tavily
- **Chart Generator**: Data visualization specialist using D3.js

#### **3. Tool Integration**
- **TavilySearch**: Real-time web research capabilities
- **D3.js + Canvas**: Professional chart generation with styling

#### **4. Intelligent Routing**
- **Conditional Edges**: Dynamic routing based on LLM decisions
- **State Tracking**: Maintains conversation context across agents
- **Tool Binding**: Structured tool calling for routing decisions

## 🎯 Implementation Guide

### **Core Concepts**

#### **Agent Supervisor Pattern**
The supervisor uses an LLM to make intelligent routing decisions:
```javascript
const supervisorChain = formattedPrompt
  .pipe(this.llm.bindTools([routingTool], { tool_choice: "route" }))
  .pipe((x) => (x.tool_calls[0].args));
```

#### **Worker Agent Creation**
Specialized agents with specific tools and roles:
```javascript
const researcherAgent = createReactAgent({
  llm: this.llm,
  tools: [this.tavilyTool],
  stateModifier: new SystemMessage("You are a web researcher...")
});
```

#### **Graph Construction**
Building the multi-agent workflow:
```javascript
const workflow = new StateGraph(AgentState)
  .addNode("researcher", researcherNode)
  .addNode("chart_generator", chartGenNode)
  .addNode("supervisor", supervisorChain);
```

### **Tool Integration Patterns**

#### **Web Search Tool**
```javascript
const tavilyTool = new TavilySearch();
```

#### **Chart Generation Tool**
```javascript
const chartTool = new DynamicStructuredTool({
  name: "generate_bar_chart",
  schema: z.object({
    data: z.object({
      label: z.string(),
      value: z.number(),
    }).array(),
  }),
  func: async ({ data }) => {
    // D3.js chart implementation
  },
});
```

### **State Management Patterns**

#### **Message Accumulation**
All agent outputs are preserved in the conversation state:
```javascript
messages: Annotation({
  reducer: (x, y) => x.concat(y),
  default: () => [],
}),
```

#### **Routing State**
Tracks which agent should act next:
```javascript
next: Annotation({
  reducer: (x, y) => y ?? x ?? END,
  default: () => END,
}),
```

## 🔧 Available Commands

```bash
# Main demonstrations
npm run dev          # Complete demo
npm run langgraph    # Agent supervisor demo
npm run test         # Basic functionality test

# Reference implementations
npm run example:basic     # Basic test
npm run example:langgraph # LangGraph demo

# Component examples
npm run tutorial:step1    # State definition
npm run tutorial:step2    # Tool creation
npm run tutorial:step3    # Supervisor logic
npm run tutorial:step4    # Agent creation
npm run tutorial:step5    # Graph construction
npm run tutorial:step6    # Complete workflow
```

## 📊 Example Output

When you run the implementation, you'll see the agents working together:

```
🤖 Running LangGraph Agent Supervisor Example
============================================================
📋 Processing: "What were the 3 most popular TV shows in 2023?"

1. SUPERVISOR NODE:
   Next: researcher

2. RESEARCHER NODE:
   Agent: Researcher
   Content: Based on the search results, I can tell you about the most popular TV shows in 2023...

3. SUPERVISOR NODE:
   Next: chart_generator

4. CHART_GENERATOR NODE:
   Agent: ChartGenerator
   Content: I've generated a bar chart showing the viewership data...

5. SUPERVISOR NODE:
   Next: __end__
```

## 🎓 Best Practices

### **Agent Design**
- **Single Responsibility**: Each agent has one clear purpose
- **Tool Specialization**: Agents use specific tools for their domain
- **Clear Communication**: Agents provide meaningful outputs

### **Supervisor Logic**
- **Intelligent Routing**: Use LLM to make routing decisions
- **State Awareness**: Consider conversation context
- **Error Handling**: Graceful handling of routing failures

### **Tool Integration**
- **Schema Validation**: Use Zod for type safety
- **Error Handling**: Proper error handling in tool functions
- **Meaningful Outputs**: Tools should produce useful results

### **Graph Construction**
- **Clear Edges**: Well-defined routing between nodes
- **Conditional Logic**: Use conditional edges for dynamic routing
- **State Management**: Proper state accumulation and routing

## 🚀 Production Considerations

### **Scalability**
- **Agent Pooling**: Multiple instances of worker agents
- **Load Balancing**: Distribute work across agent instances
- **Caching**: Cache common responses and tool results

### **Monitoring**
- **Logging**: Comprehensive logging of agent actions
- **Metrics**: Track agent performance and routing decisions
- **Error Tracking**: Monitor and alert on failures

### **Security**
- **API Key Management**: Secure handling of API keys
- **Input Validation**: Validate all user inputs
- **Rate Limiting**: Implement rate limiting for external APIs

## 📚 Reference Materials

- **examples/**: Individual component implementations
- **src/**: Complete production-ready implementation
- **LangGraph Documentation**: Official LangGraph guides
- **LangChain Documentation**: Tool integration patterns

This guide provides a solid foundation for building production-ready multi-agent systems using LangGraph!
