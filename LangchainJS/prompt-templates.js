import { AzureChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import * as dotenv from "dotenv";
dotenv.config();

const model = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

// Create A Prompt Template
const prompt = ChatPromptTemplate.fromMessages([
  ["system", "Generate a song using a word provided  by user"],
  ["human", "{input}"],
]);

// Creating the chain
const chain = prompt.pipe(model);

// Call Chain
const response = await chain.invoke({ input: "dog" });

console.log(response);
