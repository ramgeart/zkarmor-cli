import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { Session, SessionStatus } from '../types';

/**
 * Manages session storage and retrieval
 */
export class SessionManager {
  private sessionsDir: string;
  private sessionsFile: string;

  constructor() {
    this.sessionsDir = path.join(os.homedir(), '.zkarmor');
    this.sessionsFile = path.join(this.sessionsDir, 'sessions.json');
    this.ensureSessionsDir();
  }

  /**
   * Ensure the sessions directory exists
   */
  private ensureSessionsDir(): void {
    if (!fs.existsSync(this.sessionsDir)) {
      fs.mkdirSync(this.sessionsDir, { recursive: true });
    }
  }

  /**
   * Load all sessions from disk
   */
  private loadSessions(): Session[] {
    if (!fs.existsSync(this.sessionsFile)) {
      return [];
    }

    try {
      const data = fs.readFileSync(this.sessionsFile, 'utf-8');
      const sessions: Session[] = JSON.parse(data);
      
      // Parse dates
      return sessions.map((s) => ({
        ...s,
        createdAt: new Date(s.createdAt),
        lastActivity: new Date(s.lastActivity)
      }));
    } catch (error) {
      console.error('Error loading sessions:', error);
      return [];
    }
  }

  /**
   * Save sessions to disk
   */
  private saveSessions(sessions: Session[]): void {
    try {
      fs.writeFileSync(this.sessionsFile, JSON.stringify(sessions, null, 2));
    } catch (error) {
      console.error('Error saving sessions:', error);
      throw error;
    }
  }

  /**
   * Create a new session
   */
  createSession(session: Session): void {
    const sessions = this.loadSessions();
    sessions.push(session);
    this.saveSessions(sessions);
  }

  /**
   * Get all sessions
   */
  getAllSessions(): Session[] {
    return this.loadSessions();
  }

  /**
   * Get a session by ID
   */
  getSession(id: string): Session | undefined {
    const sessions = this.loadSessions();
    return sessions.find(s => s.id === id);
  }

  /**
   * Update a session
   */
  updateSession(id: string, updates: Partial<Session>): void {
    const sessions = this.loadSessions();
    const index = sessions.findIndex(s => s.id === id);
    
    if (index === -1) {
      throw new Error(`Session ${id} not found`);
    }

    sessions[index] = { ...sessions[index], ...updates };
    this.saveSessions(sessions);
  }

  /**
   * Delete a session
   */
  deleteSession(id: string): void {
    const sessions = this.loadSessions();
    const filtered = sessions.filter(s => s.id !== id);
    this.saveSessions(filtered);
  }

  /**
   * Get active sessions
   */
  getActiveSessions(): Session[] {
    return this.loadSessions().filter(s => s.status === SessionStatus.ACTIVE);
  }

  /**
   * Generate a unique session ID
   */
  generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
}
