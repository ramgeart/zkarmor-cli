import { Command } from 'commander';
import chalk from 'chalk';
import { SessionManager } from '../utils/session-manager';
import { SessionStatus } from '../types';

/**
 * Register session-related commands
 */
export function registerSessionCommands(program: Command): void {
  const session = program
    .command('session')
    .description('Manage chat sessions');

  // List sessions
  session
    .command('list')
    .alias('ls')
    .description('List all sessions')
    .option('-a, --all', 'Show all sessions including completed ones')
    .option('-p, --provider <provider>', 'Filter by provider')
    .action(async (options) => {
      const sessionManager = new SessionManager();
      let sessions = sessionManager.getAllSessions();

      // Filter by status
      if (!options.all) {
        sessions = sessions.filter(s => s.status !== SessionStatus.COMPLETED);
      }

      // Filter by provider
      if (options.provider) {
        sessions = sessions.filter(s => s.provider === options.provider);
      }

      if (sessions.length === 0) {
        console.log(chalk.yellow('No sessions found.'));
        return;
      }

      console.log(chalk.bold('\nSessions:\n'));
      
      sessions.forEach(session => {
        const statusColor = 
          session.status === SessionStatus.ACTIVE ? chalk.green :
          session.status === SessionStatus.PAUSED ? chalk.yellow :
          chalk.gray;

        console.log(chalk.bold('ID:'), session.id);
        console.log(chalk.bold('Provider:'), chalk.cyan(session.provider));
        console.log(chalk.bold('Status:'), statusColor(session.status));
        console.log(chalk.bold('Created:'), session.createdAt.toLocaleString());
        console.log(chalk.bold('Last Activity:'), session.lastActivity.toLocaleString());
        console.log(chalk.bold('Messages:'), session.messageCount);
        if (session.title) {
          console.log(chalk.bold('Title:'), session.title);
        }
        console.log('---');
      });
    });

  // Resume session
  session
    .command('resume <session-id>')
    .description('Resume a session by ID')
    .action(async (sessionId: string) => {
      const sessionManager = new SessionManager();
      const sessionData = sessionManager.getSession(sessionId);

      if (!sessionData) {
        console.log(chalk.red(`Session ${sessionId} not found.`));
        process.exit(1);
      }

      console.log(chalk.green(`Resuming session: ${sessionId}`));
      console.log(chalk.cyan(`Provider: ${sessionData.provider}`));
      console.log(chalk.yellow('\nNote: Interactive session mode not yet implemented.'));
      console.log(chalk.yellow('Use "zkarmor chat" command to start a new interactive session.'));
    });

  // Delete session
  session
    .command('delete <session-id>')
    .alias('rm')
    .description('Delete a session')
    .action(async (sessionId: string) => {
      const sessionManager = new SessionManager();
      
      try {
        sessionManager.deleteSession(sessionId);
        console.log(chalk.green(`Session ${sessionId} deleted successfully.`));
      } catch (error) {
        console.log(chalk.red(`Error deleting session: ${error}`));
        process.exit(1);
      }
    });

  // Show session details
  session
    .command('show <session-id>')
    .description('Show detailed information about a session')
    .action(async (sessionId: string) => {
      const sessionManager = new SessionManager();
      const session = sessionManager.getSession(sessionId);

      if (!session) {
        console.log(chalk.red(`Session ${sessionId} not found.`));
        process.exit(1);
      }

      console.log(chalk.bold('\nSession Details:\n'));
      console.log(chalk.bold('ID:'), session.id);
      console.log(chalk.bold('Provider:'), chalk.cyan(session.provider));
      console.log(chalk.bold('Status:'), session.status);
      console.log(chalk.bold('Created:'), session.createdAt.toLocaleString());
      console.log(chalk.bold('Last Activity:'), session.lastActivity.toLocaleString());
      console.log(chalk.bold('Messages:'), session.messageCount);
      if (session.title) {
        console.log(chalk.bold('Title:'), session.title);
      }
    });
}
