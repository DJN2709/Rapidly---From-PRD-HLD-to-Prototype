/**
 * Minimal, anonymized telemetry for prototype builder
 */

export interface TelemetryEvent {
  ts: string;
  route: string;
  evt: string;
  [key: string]: any;
}

class TelemetryService {
  private enabled: boolean;
  private buffer: TelemetryEvent[] = [];
  private flushInterval: number = 10000; // 10 seconds

  constructor() {
    this.enabled = process.env.NEXT_PUBLIC_ENABLE_TELEMETRY === 'true';
    
    if (this.enabled && typeof window !== 'undefined') {
      // Flush buffer periodically
      setInterval(() => this.flush(), this.flushInterval);
      
      // Flush on page unload
      window.addEventListener('beforeunload', () => this.flush());
    }
  }

  track(route: string, event: string, data?: Record<string, any>) {
    if (!this.enabled) return;

    const telemetryEvent: TelemetryEvent = {
      ts: new Date().toISOString(),
      route,
      evt: event,
      ...data,
    };

    this.buffer.push(telemetryEvent);

    // Also log to console in dev
    if (process.env.NODE_ENV === 'development') {
      console.log('[Telemetry]', telemetryEvent);
    }

    // Flush if buffer is large
    if (this.buffer.length >= 20) {
      this.flush();
    }
  }

  private flush() {
    if (this.buffer.length === 0) return;

    // In production, this would POST to an API
    // For now, we'll store in localStorage and log
    try {
      const existing = localStorage.getItem('telemetry_events') || '[]';
      const events = JSON.parse(existing);
      events.push(...this.buffer);
      
      // Keep only last 1000 events
      const trimmed = events.slice(-1000);
      localStorage.setItem('telemetry_events', JSON.stringify(trimmed));

      // Also append to usage.jsonl format (simulated)
      this.buffer.forEach((event) => {
        console.log('[JSONL]', JSON.stringify(event));
      });

      this.buffer = [];
    } catch (error) {
      console.error('[Telemetry] Flush failed:', error);
    }
  }

  // Export events as JSONL
  exportAsJSONL(): string {
    try {
      const existing = localStorage.getItem('telemetry_events') || '[]';
      const events = JSON.parse(existing);
      return events.map((e: TelemetryEvent) => JSON.stringify(e)).join('\n');
    } catch (error) {
      console.error('[Telemetry] Export failed:', error);
      return '';
    }
  }

  // Clear all events
  clear() {
    this.buffer = [];
    localStorage.removeItem('telemetry_events');
  }
}

export const telemetry = new TelemetryService();

// Convenience methods
export const trackChatApply = (route: string, opsCount: number) => {
  telemetry.track(route, 'chat.apply', { ops: opsCount });
};

export const trackDrag = (route: string, nodeId: string, dx: number, dy: number) => {
  telemetry.track(route, 'drag', { node: nodeId, dx, dy });
};

export const trackResize = (route: string, nodeId: string, dw: number, dh: number) => {
  telemetry.track(route, 'resize', { node: nodeId, dw, dh });
};

export const trackPropertyChange = (route: string, nodeId: string, property: string, value: any) => {
  telemetry.track(route, 'property.change', { node: nodeId, prop: property, val: value });
};

export const trackScenario = (route: string, fromId: string, toId: string) => {
  telemetry.track(route, 'scenario', { from: fromId, to: toId });
};

export const trackUndo = (route: string) => {
  telemetry.track(route, 'undo');
};

export const trackRedo = (route: string) => {
  telemetry.track(route, 'redo');
};

export const trackCheckpoint = (route: string, checkpointId: string) => {
  telemetry.track(route, 'checkpoint', { id: checkpointId });
};

