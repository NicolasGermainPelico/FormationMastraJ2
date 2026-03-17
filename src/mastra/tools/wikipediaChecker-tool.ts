import { createTool } from "@mastra/core/tools";
import { z } from "zod";

export const wikipediaChecker = createTool({
  id: "wikipedia-checker",
  description: "Check if a technology does exist on Wikipedia",
  inputSchema: z.object({
    technology: z
      .string()
      .max(100)
      .describe("The name of the technology to check on Wikipedia."),
  }),
  execute: async ({ technology }, context) => {
    const requestContext = context?.requestContext;
    const paidUser = requestContext?.get?.("paid-user");
    console.log("Request context (paid-user):", paidUser);
    const response = await fetch(`https://en.wikipedia.org/wiki/${technology}`);
    if (!response.ok) {
      console.error(`Wikipedia API error: ${response.statusText}`);
      return false;
    }
    console.log("Response:", response);
    return true;
  },
});
