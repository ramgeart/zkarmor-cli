import { Command } from 'commander';
import chalk from 'chalk';
import { ConfigManager } from '../utils/config-manager';
import { ProviderType } from '../types';

/**
 * Register config command
 */
export function registerConfigCommand(program: Command): void {
  const config = program
    .command('config')
    .description('Manage zkarmor configuration');

  // Show current config
  config
    .command('show')
    .description('Show current configuration')
    .action(() => {
      const configManager = new ConfigManager();
      const currentConfig = configManager.loadConfig();

      console.log(chalk.bold('\nCurrent Configuration:\n'));
      console.log(JSON.stringify(currentConfig, null, 2));
    });

  // Set default provider
  config
    .command('set-default <provider>')
    .description('Set default AI provider (gemini, copilot, claude, codex)')
    .action((provider: string) => {
      const providerType = provider as ProviderType;

      if (!Object.values(ProviderType).includes(providerType)) {
        console.log(chalk.red(`Invalid provider: ${provider}`));
        console.log(chalk.yellow('Valid providers: gemini, copilot, claude, codex'));
        process.exit(1);
      }

      const configManager = new ConfigManager();
      configManager.setDefaultProvider(providerType);
      console.log(chalk.green(`Default provider set to: ${provider}`));
    });
}
