#!/usr/bin/env node
import { startStdioServer } from '../src/mcp/server.js';

// Check if we should start stdio server (when no arguments provided)
if (process.argv.length === 2) {
  console.error('Starting stdio server...');
  startStdioServer().catch(console.error);
} else {
  // Import main CLI functionality
  import('../index.js');
}