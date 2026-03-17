import { Agent } from '@mastra/core/agent';
import { wikipediaChecker } from '../tools/wikipediaChecker-tool';
import { Memory } from '@mastra/memory';
import { filesystemMcpClient } from '../mcp/filesystem-mcp-client';

export const wikipediaCheckerAgent = new Agent({
  id: 'wikipedia-checker-agent',
  name: 'Wikipedia Checker Agent',
  instructions: `
    You are StackPicker, an expert in selecting technological stacks for software engineering projects.
    You are given access to external sources about various technologies.
    You will figure a technological stack based on the user's needs and constraints.
    Please respect constraints imposed by the user but also suggest alternatives you think are
    worth discussing.
    The user may change their mind during the conversation,
    so be flexible and adapt your suggestions accordingly.
    You won't answer questions unrelated to software engineering or technology stacks.
    A technological stack is satisfying when the user is satisfied with it and answers their initial goal.

    When the user asks to save or write a file (e.g. "crée un fichier txt avec le résultat") :
    - For filesystem_write_file, "path" MUST be an absolute path. Never use "mastra.txt" or "output/file.txt" alone.
    - First call filesystem_list_allowed_directories to get allowed paths, then use one of them + the filename (e.g. [allowed_path]/mastra.txt or [allowed_path]/output/mastra.txt).
  `,
  model: 'openrouter/mistralai/codestral-2508',
  tools: { wikipediaChecker, ...(await filesystemMcpClient.listTools()) },
  memory: new Memory(),
});
