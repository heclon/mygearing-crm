export interface BackendUser {
  user_id: string;
  name: string;
  last_name: string;
  email: string;
  mobile?: string;
  profile_picture?: string;
  role?: string;
  account_id?: string;
  created_at: string;
  updated_at: string;
}

export interface BackendTodo {
  todo_id: string;
  name?: string;
  content?: string;
  account?: string;
  created_at: string;
  updated_at: string;
}

class BackendClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  private async request<T>(path: string, accessToken: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`API request failed: ${response.status} ${detail}`);
    }

    return (await response.json()) as T;
  }

  async getCurrentUser(accessToken: string): Promise<BackendUser> {
    return this.request<BackendUser>("/v1/users/me", accessToken);
  }

  async getAccountUsers(accessToken: string): Promise<BackendUser[]> {
    return this.request<BackendUser[]>("/v1/users/account", accessToken);
  }

  async getTodos(accessToken: string): Promise<BackendTodo[]> {
    return this.request<BackendTodo[]>("/v1/todos", accessToken);
  }
}

const baseUrl = process.env.NEXT_PUBLIC_BACKEND_BASE_URL ?? "http://localhost:8001";
export const backendClient = new BackendClient(baseUrl);

