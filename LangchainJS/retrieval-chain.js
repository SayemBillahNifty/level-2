import { AzureChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { Document } from "@langchain/core/documents";
// import { createStuffDocumentsChain } from "langchain/chains/combine_documents";
import { createStuffDocumentsChain } from "langchain/chains";
import * as dotenv from "dotenv";
dotenv.config();

const model = new AzureChatOpenAI({
  azureOpenAIApiKey: process.env.AZURE_OPENAI_API_KEY,
  azureOpenAIApiInstanceName: process.env.AZURE_OPENAI_API_INSTANCE_NAME,
  azureOpenAIApiDeploymentName: process.env.AZURE_OPENAI_API_DEPLOYMENT_NAME,
  azureOpenAIApiVersion: process.env.AZURE_OPENAI_API_VERSION,
});

//prompt

const prompt = ChatPromptTemplate.fromTemplate(
  `Answer user's question.
  Context: {context},
  Question: {input}`,
);
// Parser
const parser = new StringOutputParser();

// Chain
const chain = await createStuffDocumentsChain({
  llm: model,
  prompt,
});
// Documents
const documentA = new Document({
  pageContent:
    "LangChain Expression Language (LCEL) is a declarative syntax for composing LangChain components (prompts, models, retrievers, parsers) into complex chains using a pipe operator (\(|\)). It simplifies AI application development by providing built-in support for streaming, asynchronous calls, parallel execution, and debugging via LangSmith, making production-ready workflows easier to build.",
});

const response = await chain.invoke({
  input: "What is LCEL?",
  context: [documentA],
});

console.log(response);
