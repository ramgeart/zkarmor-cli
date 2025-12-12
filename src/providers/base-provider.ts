import { Provider, ProviderType, Session, SessionStatus } from '../types';
import { SessionManager } from '../utils/session-manager';

/**
 * Base implementation for AI providers
 */
export abstract class BaseProvider implements Provider {
  abstract type: ProviderType;
  abstract name: string;
  
  protected sessionManager: SessionManager;
  protected currentSession?: Session;

  constructor() {
    this.sessionManager = new SessionManager();
  }

  async startSession(options?: any): Promise<Session> {
    const session: Session = {
      id: this.sessionManager.generateSessionId(),
      provider: this.type,
      status: SessionStatus.ACTIVE,
      createdAt: new Date(),
      lastActivity: new Date(),
      messageCount: 0,
      title: options?.title || `${this.name} Session`
    };

    this.sessionManager.createSession(session);
    this.currentSession = session;
    
    return session;
  }

  async resumeSession(sessionId: string): Promise<void> {
    const session = this.sessionManager.getSession(sessionId);
    
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    if (session.provider !== this.type) {
      throw new Error(`Session ${sessionId} is not a ${this.name} session`);
    }

    this.currentSession = session;
    this.sessionManager.updateSession(sessionId, {
      status: SessionStatus.ACTIVE,
      lastActivity: new Date()
    });
  }

  abstract sendMessage(message: string): Promise<string>;

  async endSession(): Promise<void> {
    if (!this.currentSession) {
      throw new Error('No active session');
    }

    this.sessionManager.updateSession(this.currentSession.id, {
      status: SessionStatus.COMPLETED,
      lastActivity: new Date()
    });

    this.currentSession = undefined;
  }

  protected updateSessionActivity(): void {
    if (this.currentSession) {
      this.sessionManager.updateSession(this.currentSession.id, {
        lastActivity: new Date(),
        messageCount: this.currentSession.messageCount + 1
      });
      
      // Update local session object
      this.currentSession.lastActivity = new Date();
      this.currentSession.messageCount++;
    }
  }
}
