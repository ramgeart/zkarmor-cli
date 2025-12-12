import { ProviderType } from '../types';
import { BaseProvider } from './base-provider';

/**
 * Mock provider for testing and demonstration
 * This will be replaced with actual provider implementations
 */
export class MockProvider extends BaseProvider {
  type: ProviderType;
  name: string;

  constructor(type: ProviderType, name: string) {
    super();
    this.type = type;
    this.name = name;
  }

  async sendMessage(message: string): Promise<string> {
    if (!this.currentSession) {
      throw new Error('No active session. Start or resume a session first.');
    }

    this.updateSessionActivity();
    
    // Mock response
    return `[${this.name}] Mock response to: "${message}"`;
  }
}

/**
 * Provider factory to create provider instances
 */
export class ProviderFactory {
  static createProvider(type: ProviderType): BaseProvider {
    switch (type) {
      case ProviderType.GEMINI:
        return new MockProvider(ProviderType.GEMINI, 'Gemini');
      case ProviderType.COPILOT:
        return new MockProvider(ProviderType.COPILOT, 'GitHub Copilot');
      case ProviderType.CLAUDE:
        return new MockProvider(ProviderType.CLAUDE, 'Claude');
      case ProviderType.CODEX:
        return new MockProvider(ProviderType.CODEX, 'Codex');
      default:
        throw new Error(`Unknown provider type: ${type}`);
    }
  }
}
