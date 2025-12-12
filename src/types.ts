/**
 * Supported AI provider types
 */
export enum ProviderType {
  GEMINI = 'gemini',
  COPILOT = 'copilot',
  CLAUDE = 'claude',
  CODEX = 'codex'
}

/**
 * Session status
 */
export enum SessionStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed'
}

/**
 * Represents a chat session with an AI provider
 */
export interface Session {
  id: string;
  provider: ProviderType;
  status: SessionStatus;
  createdAt: Date;
  lastActivity: Date;
  title?: string;
  messageCount: number;
}

/**
 * Provider interface that all AI providers must implement
 */
export interface Provider {
  type: ProviderType;
  name: string;
  
  /**
   * Start a new session with the provider
   */
  startSession(options?: any): Promise<Session>;
  
  /**
   * Resume an existing session
   */
  resumeSession(sessionId: string): Promise<void>;
  
  /**
   * Send a message in the current session
   */
  sendMessage(message: string): Promise<string>;
  
  /**
   * End the current session
   */
  endSession(): Promise<void>;
}

/**
 * Configuration for zkarmor CLI
 */
export interface Config {
  defaultProvider?: ProviderType;
  providers: {
    [key in ProviderType]?: {
      enabled: boolean;
      apiKey?: string;
      config?: any;
    };
  };
}
