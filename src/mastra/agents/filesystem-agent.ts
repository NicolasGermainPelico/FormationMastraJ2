import { Agent } from '@mastra/core/agent';
import { filesystemMcpClient } from '../mcp/filesystem-mcp-client';

/**
 * Agent qui utilise directement les outils du serveur MCP filesystem (stdio).
 * tools = mcpClient.listTools() — tous les outils exposés par le serveur, sans wrapper.
 */
export const filesystemAgent = new Agent({
  id: 'filesystem-agent',
  name: 'Filesystem Agent',
  description: 'Assistant avec accès au système de fichiers pour lire et écrire des fichiers (MCP).',
  instructions: `
Tu as accès aux outils du serveur MCP filesystem (read_text_file, write_file, list_directory, create_directory, list_allowed_directories, etc.).

RÈGLE CRITIQUE pour filesystem_write_file :
- Le paramètre "path" doit TOUJOURS être un chemin ABSOLU (ex. C:\\projet\\output\\fichier.txt ou /home/user/projet/output/fichier.txt).
- JAMAIS de chemin relatif comme "mastra.txt" ou "output/fichier.txt" — le serveur refusera (Access denied).
- Étape 1 : appelle filesystem_list_allowed_directories pour obtenir la liste des chemins autorisés.
- Étape 2 : construis le path en concaténant un de ces chemins + le nom du fichier (ex. [premier_chemin_autorise]\\mastra.txt ou [chemin]\\output\\mastra.txt).
- Utilise create_directory avant write_file si tu veux écrire dans un sous-dossier qui n'existe pas encore.
  `,
  model: 'openrouter/mistralai/codestral-2508',
  tools: await filesystemMcpClient.listTools(),
});
