export class HttpError extends Error {
  constructor(
    public status: number,
    public body: unknown,
    message?: string,
  ) {
    super(message ?? `HTTP ${status}`);
  }
}

export type HttpOptions = {
  baseUrl?: string;
  getToken?: () => string | undefined | Promise<string | undefined>;
};

export const createHttpClient = ({
  baseUrl = '',
  getToken,
}: HttpOptions = {}) => {
  const request = async <T>(
    method: string,
    path: string,
    body?: unknown,
    init?: RequestInit,
  ): Promise<T> => {
    const token = await getToken?.();
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init?.headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data =
      res.status === 204 ? undefined : await res.json().catch(() => undefined);
    if (!res.ok) throw new HttpError(res.status, data);
    return data as T;
  };

  return {
    get: <T>(path: string, init?: RequestInit) =>
      request<T>('GET', path, undefined, init),
    post: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>('POST', path, body, init),
    put: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>('PUT', path, body, init),
    delete: <T>(path: string, init?: RequestInit) =>
      request<T>('DELETE', path, undefined, init),
  };
};

export type HttpClient = ReturnType<typeof createHttpClient>;
