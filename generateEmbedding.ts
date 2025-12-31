import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from "@aws-sdk/client-bedrock-runtime";
import { readFileSync } from "fs";

// Read your sample text
const text = readFileSync("hr-policy.txt", "utf-8");

// Create Bedrock runtime client (not the control plane client)
const client = new BedrockRuntimeClient({ region: "us-east-1" });

// Amazon Titan Embeddings model
const modelId = "amazon.titan-embed-text-v1"; // Updated to the correct model ID for Titan embeddings

// Wrap in async function
async function runEmbedding() {
  const command = new InvokeModelCommand({
    modelId,
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify({
      inputText: text, // Corrected key for Titan embeddings request body
    }),
  });

  try {
    const response = await client.send(command);
    const output = JSON.parse(new TextDecoder().decode(response.body)); // Decode the Uint8Array body
    console.log("Embedding vector length:", output.embedding.length);
    console.log("First 10 values:", output.embedding.slice(0, 10));
  } catch (err) {
    console.error("Error generating embedding:", err);
  }
}

runEmbedding();
