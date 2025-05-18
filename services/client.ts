type HttpMethod = 'GET' | 'POST';

export interface ApiResponse<T> { status: number; data: T | null; ok: boolean; }
export interface RequestOptions { headers?: Record<string, string>; body?: unknown; }

export class ApiClient {
  constructor(private baseUrl: string, private apiKey?: string) {}

  private headers(extra?: Record<string,string>) {
    const h: Record<string,string> = { 'Content-Type': 'application/json' };
    if (this.apiKey) h['Authorization'] = `Bearer ${this.apiKey}`;
    return { ...h, ...(extra || {}) };
  }

  async request<T>(path: string, method: HttpMethod, opts: RequestOptions = {}): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${path}`;
    const res = await fetch(url, {
      method, headers: this.headers(opts.headers),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    let data: T | null = null;
    try { data = await res.json(); } catch { data = null; }
    return { status: res.status, data, ok: res.ok };
  }

  get<T>(path: string, headers?: Record<string,string>) { return this.request<T>(path, 'GET', { headers }); }
  post<T>(path: string, body: unknown, headers?: Record<string,string>) { return this.request<T>(path, 'POST', { body, headers }); }
}

const base = process.env.BASE_URL || 'http://localhost:3000';
const key = process.env.API_KEY || undefined;
export const client = new ApiClient(base, key);
