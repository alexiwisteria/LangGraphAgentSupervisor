# LangGraph Agent Supervisor Tutorial

A comprehensive tutorial demonstrating how to create an Agent Supervisor pattern using LangGraph. This project shows how to build a multi-agent system where an LLM supervisor orchestrates specialized worker agents.

## 🎯 What You'll Learn

- How to define state for a LangGraph workflow
- How to create tools for specialized agents
- How to build an agent supervisor that routes tasks
- How to create React agents with tools
- How to construct and run a multi-agent graph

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

### Run the Complete Demo
```bash
npm run dev          # Main demonstration
npm run langgraph    # Full agent supervisor demo
npm run test         # Basic functionality test
```

### Follow the Tutorial Step by Step
```bash
# Run individual tutorial steps
npm run tutorial:step1    # Define state
npm run tutorial:step2    # Create tools
npm run tutorial:step3    # Create supervisor
npm run tutorial:step4    # Create agents
npm run tutorial:step5    # Construct graph
npm run tutorial:step6    # Invoke team

# Or run all steps at once
npm run tutorial:all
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
│   ├── step1-state.js             # Tutorial: Define state
│   ├── step2-tools.js             # Tutorial: Create tools
│   ├── step3-supervisor.js        # Tutorial: Create supervisor
│   ├── step4-agents.js            # Tutorial: Create agents
│   ├── step5-graph.js             # Tutorial: Construct graph
│   └── step6-invoke.js            # Tutorial: Invoke team
├── TUTORIAL.md                     # Comprehensive tutorial guide
└── README.md                       # This file
```

## 🏗️ Tutorial Overview

### Step 1: Define State
Learn how to define the state object that flows through your LangGraph workflow.

### Step 2: Create Tools
Build specialized tools for your agents (web search, chart generation).

### Step 3: Create Agent Supervisor
Build an LLM-powered supervisor that routes tasks between agents.

### Step 4: Create Worker Agents
Create React agents with tools and specific roles.

### Step 5: Construct the Graph
Build the graph by adding nodes and defining edges.

### Step 6: Invoke the Team
Run the complete system and see agents work together.

## 🎯 Key Concepts

### **Agent Supervisor Pattern**
- Uses an LLM to intelligently route tasks between specialized agents
- Each agent has specific tools and capabilities
- The supervisor maintains conversation context and makes routing decisions

### **State Management**
- Messages are accumulated across all agents
- The `next` field tracks which agent should act next
- State flows through the graph until completion

### **Tool Integration**
- Agents can use tools (like web search or chart generation)
- Tools are defined with schemas for type safety
- Results are integrated into the conversation flow

### **Conditional Routing**
- The supervisor uses conditional edges to route based on LLM decisions
- This allows for complex, dynamic workflows

## 📊 Example Output

When you run the tutorial, you'll see the agents working together:

1. **Supervisor** decides to route to the researcher
2. **Researcher** searches for information about popular TV shows
3. **Supervisor** decides to route to the chart generator
4. **Chart Generator** creates visualizations of the data
5. **Supervisor** decides the task is complete

## 🔧 Available Commands

```bash
# Main demonstrations
npm run dev          # Complete demo
npm run langgraph    # Agent supervisor demo
npm run test         # Basic functionality test

# Tutorial steps
npm run tutorial:step1    # Define state
npm run tutorial:step2    # Create tools
npm run tutorial:step3    # Create supervisor
npm run tutorial:step4    # Create agents
npm run tutorial:step5    # Construct graph
npm run tutorial:step6    # Invoke team
npm run tutorial:all      # Run all tutorial steps

# Alternative commands
npm run example:basic     # Basic test
npm run example:langgraph # LangGraph demo
```

## 🎓 Next Steps

- Try different queries to see how the supervisor routes tasks
- Add new agents with different capabilities
- Experiment with different tools and prompts
- Explore the LangSmith traces to understand the workflow
- Read the comprehensive `TUTORIAL.md` for detailed explanations

## 📚 Documentation

- **TUTORIAL.md**: Comprehensive step-by-step tutorial
- **examples/**: Individual tutorial steps with explanations
- **src/**: Complete implementation for reference

This tutorial provides a solid foundation for building complex multi-agent systems using LangGraph!
