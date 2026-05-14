/**
 * Minimal LangChain.js agent example:
 * 1) Load config from .env
 * 2) Create a chat model (here: Azure-hosted OpenAI)
 * 3) Define tools the model may call
 * 4) Build an agent that can use those tools
 * 5) Send a user message and run the agent
 */

// createAgent: high-level helper to wire model + tools into a runnable agent.
// tool: wraps a function + schema so the model knows when and how to call it.
import { createAgent, tool } from "langchain";
// AzureChatOpenAI: same Chat Completions API shape as OpenAI, but endpoints/keys are Azure-specific.
import { AzureChatOpenAI } from "@langchain/openai";
// Zod describes the tool's arguments; LangChain turns this into JSON the model must fill.
import * as z from "zod";
import * as dotenv from "dotenv";

// Load AZURE_OPENAI_* (and other) vars from a .env file in the current working directory.
dotenv.config();

// The "model" is what actually generates text and (when using tools) tool calls.
// It must be configured with your Azure resource name, deployment name, API version, and key.
const model = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

// --- Tools ---
// tool(fn, metadata): first arg = code that runs when the tool is invoked (receives parsed input).
// Second arg = name/description/schema exposed to the model so it can choose this tool and fill args.
const getWeather = tool(
  (input) => {
    // input matches the Zod schema below (here: { city: string }).
    // Note: use backticks for template literals if you want ${input.city} to interpolate.
    return "It's always sunny in ${input.city}";
  },
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  },
);

// --- Agent ---
// createAgent bundles the model with tools: the runtime can loop (LLM → tool call → tool result → LLM …).
const agent = createAgent({
  model,
  tools: [getWeather],
});

// invoke runs one "turn" of the agent graph from the given state.
// messages uses the chat format: role + content (same idea as OpenAI Chat Completions).
const response = await agent.invoke({
  messages: [
    {
      role: "human",
      content: "What's the weather in Dhaka today?",
    },
  ],
});

// response is the final state object (includes messages, any tool outputs, etc.).
console.log(response);
