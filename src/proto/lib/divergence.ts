/**
 * Divergence learning system
 * Captures when humans override AI suggestions
 */

export interface DivergenceEntry {
  ts: string;
  route: string;
  reason: string;
  ops: string[];
  originalPatch?: any;
  userModification?: any;
}

class DivergenceService {
  private buffer: DivergenceEntry[] = [];

  /**
   * Record a divergence when user rejects or modifies a suggestion
   */
  async recordDivergence(
    route: string,
    reason: string,
    ops: string[],
    originalPatch?: any,
    userModification?: any
  ) {
    const entry: DivergenceEntry = {
      ts: new Date().toISOString(),
      route,
      reason,
      ops,
      originalPatch,
      userModification,
    };

    this.buffer.push(entry);

    // Log to console in dev
    if (process.env.NODE_ENV === 'development') {
      console.log('[Divergence]', entry);
    }

    // Store in localStorage
    try {
      const existing = localStorage.getItem('divergence_log') || '[]';
      const log = JSON.parse(existing);
      log.push(entry);
      
      // Keep last 500 entries
      const trimmed = log.slice(-500);
      localStorage.setItem('divergence_log', JSON.stringify(trimmed));
    } catch (error) {
      console.error('[Divergence] Failed to store:', error);
    }

    // In production, would append to rag/feedback/divergence.jsonl
    return entry;
  }

  /**
   * Prompt user for divergence reason
   */
  async promptForReason(context: {
    route: string;
    ops: string[];
  }): Promise<string | null> {
    const reason = prompt(
      `Why did you make this change? (This helps improve future suggestions)\n\nRoute: ${context.route}\nChanges: ${context.ops.join(', ')}`
    );

    if (reason && reason.trim()) {
      return reason.trim();
    }

    return null;
  }

  /**
   * Export divergence log as JSONL
   */
  exportAsJSONL(): string {
    try {
      const existing = localStorage.getItem('divergence_log') || '[]';
      const log = JSON.parse(existing);
      return log.map((e: DivergenceEntry) => JSON.stringify(e)).join('\n');
    } catch (error) {
      console.error('[Divergence] Export failed:', error);
      return '';
    }
  }

  /**
   * Get all divergence entries
   */
  getAll(): DivergenceEntry[] {
    try {
      const existing = localStorage.getItem('divergence_log') || '[]';
      return JSON.parse(existing);
    } catch (error) {
      console.error('[Divergence] Failed to get entries:', error);
      return [];
    }
  }

  /**
   * Clear divergence log
   */
  clear() {
    this.buffer = [];
    localStorage.removeItem('divergence_log');
  }
}

export const divergence = new DivergenceService();

