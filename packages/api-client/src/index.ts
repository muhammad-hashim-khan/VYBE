export * from './auth/auth.service';

import type { ApiError } from '@vybe/shared-types';

export interface ApiClientConfig {
  baseUrl: string;
  getAccessToken?: () => Promise<string | null> | string | null;
}

export class ApiClientError extends Error {
  constructor(
    public readonly status: number,
    public readonly error: ApiError,
  ) {
    super(error.message);
    this.name = 'ApiClientError';
  }
}

export function createApiClient(config: ApiClientConfig) {
  async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const token = await config.getAccessToken?.();
    const headers = new Headers(init.headers);
    headers.set('Content-Type', 'application/json');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${config.baseUrl}${path}`, {
      ...init,
      headers,
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: ApiError };
      throw new ApiClientError(response.status, {
        code: body.error?.code ?? 'HTTP_ERROR',
        message: body.error?.message ?? response.statusText,
        requestId: body.error?.requestId,
      });
    }

    return (await response.json()) as T;
  }

  return {
    get: <T>(path: string) => request<T>(path, { method: 'GET' }),
    post: <T>(path: string, body: unknown) =>
      request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  };
}
