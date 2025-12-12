import { Command } from 'commander';
import chalk from 'chalk';
import inquirer from 'inquirer';
import { ProviderType } from '../types';
import { ProviderFactory } from '../providers';
import { ConfigManager } from '../utils/config-manager';

/**
 * Register chat command
 */
export function registerChatCommand(program: Command): void {
  program
    .command('chat')
    .description('Start a new interactive chat session')
    .option('-p, --provider <provider>', 'AI provider to use (gemini, copilot, claude, codex)')
    .option('-t, --title <title>', 'Session title')
    .action(async (options) => {
      const configManager = new ConfigManager();
      
      let providerType: ProviderType;

      // If provider not specified, ask user or use default
      if (options.provider) {
        providerType = options.provider as ProviderType;
        
        if (!Object.values(ProviderType).includes(providerType)) {
          console.log(chalk.red(`Invalid provider: ${options.provider}`));
          console.log(chalk.yellow('Valid providers: gemini, copilot, claude, codex'));
          process.exit(1);
        }
      } else {
        // Ask user to select provider
        const answers = await inquirer.prompt([
          {
            type: 'list',
            name: 'provider',
            message: 'Select AI provider:',
            choices: [
              { name: 'Gemini', value: ProviderType.GEMINI },
              { name: 'GitHub Copilot', value: ProviderType.COPILOT },
              { name: 'Claude', value: ProviderType.CLAUDE },
              { name: 'Codex', value: ProviderType.CODEX }
            ],
            default: configManager.getDefaultProvider()
          }
        ]);
        
        providerType = answers.provider;
      }

      // Create provider and start session
      const provider = ProviderFactory.createProvider(providerType);
      const session = await provider.startSession({ title: options.title });

      console.log(chalk.green(`\nStarted new ${provider.name} session`));
      console.log(chalk.bold('Session ID:'), session.id);
      console.log(chalk.yellow('\nNote: Interactive chat mode not fully implemented yet.'));
      console.log(chalk.yellow('This is a demonstration of session creation.'));
      console.log(chalk.cyan('\nUse "zkarmor session list" to see your sessions.'));
      console.log(chalk.cyan('Use "zkarmor session resume <ID>" to resume this session.'));
    });
}
