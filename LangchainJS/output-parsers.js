import { AzureChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import {
  StringOutputParser,
  CommaSeparatedListOutputParser,
  StructuredOutputParser,
} from "@langchain/core/output_parsers";
import * as dotenv from "dotenv";
import { z } from "zod";
dotenv.config();

const model = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

//StringOutputParser
async function callStringOutputParser() {
  // Create A Prompt Template
  const prompt = ChatPromptTemplate.fromMessages([
    ["system", "Generate a song using a word provided  by user"],
    ["human", "{input}"],
  ]);

  // Creating The Parser
  const parser = new StringOutputParser();

  // Creating the chain
  const chain = prompt.pipe(model).pipe(parser);

  // Call Chain
  return await chain.invoke({ input: "dog" });
}

//ListOutputParser
async function callListOutputParser() {
  const prompt = ChatPromptTemplate.fromTemplate(
    "Provide 5 synonyms from, seperated by commas, for the word {word}",
  );

  const parser = new CommaSeparatedListOutputParser();

  const chain = prompt.pipe(model).pipe(parser);

  return await chain.invoke({ word: "Relevant" });
}

//StructuredOutputParser
async function callStructuredParser() {
  const prompt = ChatPromptTemplate.fromTemplate(
    "Extract information from the phrase. Formatting Instrcution: {format_instruction}, Phrase: {phrase}",
  );
  const parser = StructuredOutputParser.fromZodSchema(
    z.object({
      recipe: z.string().describe("Name of the recipe"),
      ingredients: z.array(z.string().describe("Each of the ingredients")),
    }),
  );
  const chain = prompt.pipe(model).pipe(parser);

  return await chain.invoke({
    phrase: "To make a Tea, we nead Tea powder, sugar, milk, water, stove",
    format_instruction: parser.getFormatInstructions(),
  });
}

// const response = await callStringOutputParser();
// const response = await callListOutputParser();
const response = await callStructuredParser();
console.log(response);
