import { createAgent, tool } from "langchain";
import { AzureChatOpenAI } from "@langchain/openai";
import * as dotenv from "dotenv";
import * as z from "zod";
dotenv.config();

// AI model creation
const model = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

// Tool creation
const getTemperatue = tool(
  () => {
    const lat = 23.8103;
    const lon = 90.4125;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const response = fetch(url)
      .then((response) => response.json())
      .then((data) => data.current_weather.temperature);
    return response;
  },
  {
    name: "get_temperature",
    description: "This tool is used to fetch temperature data when user asks",
  },
);

// Agent Creation

const agent = createAgent({
  model,
  tools: [getTemperatue],
});

// Invoking

const response = await agent.invoke({
  messages: [
    {
      role: "human",
      content: "What's the temperature today?",
    },
  ],
});

// Printing
console.log(response);
