import fs from 'node:fs';
import path from 'node:path';
import { MCPClient } from '@mastra/mcp';

/**
 * MCPClient connecté au serveur filesystem standard de @modelcontextprotocol.
 * Transport stdio : le serveur est lancé en sous-processus (npx).
 *
 * Répertoires autorisés (le serveur n'accepte que les chemins sous ces dossiers) :
 * - output/ à la racine du projet
 * - src/mastra/public/ (pour public/output/, servi par Mastra)
 */
const cwd = process.cwd();
const outputDir = path.join(cwd, 'output');
const publicDir = path.join(cwd, 'src', 'mastra', 'public');
fs.mkdirSync(outputDir, { recursive: true });
fs.mkdirSync(path.join(publicDir, 'output'), { recursive: true });

export const filesystemMcpClient = new MCPClient({
  id: 'filesystem-mcp-client',
  servers: {
    filesystem: {
      command: 'npx',
      args: [
        '-y',
        '@modelcontextprotocol/server-filesystem',
        outputDir,
        publicDir,
      ],
    },
  },
});
