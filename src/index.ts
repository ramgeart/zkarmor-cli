#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { registerSessionCommands } from './commands/session';
import { registerChatCommand } from './commands/chat';
import { registerConfigCommand } from './commands/config';

const program = new Command();

// CLI metadata
program
  .name('zkarmor')
  .description('Unified CLI interface for multiple AI assistants (Gemini, Copilot, Claude, Codex)')
  .version('0.1.0');

// Register commands
registerChatCommand(program);
registerSessionCommands(program);
registerConfigCommand(program);

// Add some helpful examples
program.addHelpText('after', `

${chalk.bold('Examples:')}
  $ zkarmor chat                    Start a new interactive chat session
  $ zkarmor chat -p gemini          Start a chat with Gemini
  $ zkarmor session list            List all active sessions
  $ zkarmor session ls -a           List all sessions (including completed)
  $ zkarmor session resume <ID>     Resume a specific session
  $ zkarmor session show <ID>       Show session details
  $ zkarmor session delete <ID>     Delete a session
  $ zkarmor config show             Show current configuration
  $ zkarmor config set-default gemini  Set default provider

${chalk.bold('Supported Providers:')}
  - gemini    Google Gemini
  - copilot   GitHub Copilot
  - claude    Anthropic Claude
  - codex     OpenAI Codex

${chalk.dim('For more information, visit: https://github.com/ramgeart/zkarmor-cli')}
`);

// Parse command line arguments
program.parse(process.argv);

// Show help if no command specified
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
