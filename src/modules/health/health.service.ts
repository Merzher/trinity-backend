import { Injectable } from '@nestjs/common';

export type HealthCheck = {
  status: 'up' | 'down';
  details?: Record<string, unknown>;
};

export type ReadinessReport = {
  status: 'ok' | 'degraded';
  checks: Record<string, HealthCheck>;
  timestamp: string;
};

@Injectable()
export class HealthService {
  status(): { module: string; ready: boolean } {
    return { module: 'health', ready: true };
  }

  liveness(): { status: 'ok'; timestamp: string } {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  async readiness(): Promise<ReadinessReport> {
    const checks: Record<string, HealthCheck> = {
      app: { status: 'up' },
    };

    const ok = Object.values(checks).every((check) => check.status === 'up');

    return {
      status: ok ? 'ok' : 'degraded',
      checks,
      timestamp: new Date().toISOString(),
    };
  }
}
