import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { Config, ProviderType } from '../types';

/**
 * Manages configuration for zkarmor CLI
 */
export class ConfigManager {
  private configDir: string;
  private configFile: string;
  private defaultConfig: Config;

  constructor() {
    this.configDir = path.join(os.homedir(), '.zkarmor');
    this.configFile = path.join(this.configDir, 'config.json');
    // Using Gemini as default provider as it's widely available and free to use
    this.defaultConfig = {
      defaultProvider: ProviderType.GEMINI,
      providers: {
        [ProviderType.GEMINI]: {
          enabled: true
        },
        [ProviderType.COPILOT]: {
          enabled: true
        },
        [ProviderType.CLAUDE]: {
          enabled: true
        },
        [ProviderType.CODEX]: {
          enabled: true
        }
      }
    };
    this.ensureConfigDir();
  }

  /**
   * Ensure the config directory exists
   */
  private ensureConfigDir(): void {
    if (!fs.existsSync(this.configDir)) {
      fs.mkdirSync(this.configDir, { recursive: true });
    }
  }

  /**
   * Load configuration from disk
   */
  loadConfig(): Config {
    if (!fs.existsSync(this.configFile)) {
      return this.defaultConfig;
    }

    try {
      const data = fs.readFileSync(this.configFile, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading config:', error);
      return this.defaultConfig;
    }
  }

  /**
   * Save configuration to disk
   */
  saveConfig(config: Config): void {
    try {
      fs.writeFileSync(this.configFile, JSON.stringify(config, null, 2));
    } catch (error) {
      console.error('Error saving config:', error);
      throw error;
    }
  }

  /**
   * Get default provider
   */
  getDefaultProvider(): ProviderType {
    const config = this.loadConfig();
    return config.defaultProvider || ProviderType.GEMINI;
  }

  /**
   * Set default provider
   */
  setDefaultProvider(provider: ProviderType): void {
    const config = this.loadConfig();
    config.defaultProvider = provider;
    this.saveConfig(config);
  }
}
