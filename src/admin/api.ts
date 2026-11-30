import type { SiteContent } from "../content";

export type Submission = {
  id: string;
  type: "volunteer" | "recommend" | "refer";
  date: string;
  values: Record<string, string>;
  emailed: boolean;
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
    credentials: "same-origin",
    ...init,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  me: () => request<{ authenticated: boolean }>("/api/me"),

  login: (username: string, password: string) =>
    request<{ ok: boolean }>("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  logout: () => request<{ ok: boolean }>("/api/logout", { method: "POST" }),

  getContent: () => request<Partial<SiteContent>>("/api/content"),

  saveContent: (content: SiteContent) =>
    request<{ ok: boolean }>("/api/content", {
      method: "PUT",
      body: JSON.stringify(content),
    }),

  changePassword: (current: string, next: string) =>
    request<{ ok: boolean }>("/api/change-password", {
      method: "POST",
      body: JSON.stringify({ current, next }),
    }),

  submissions: () => request<Submission[]>("/api/submissions"),

  subscribers: () =>
    request<{ firstName: string; email: string; date: string }[]>("/api/subscribers"),

  upload: async (file: File): Promise<string> => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/upload", {
      method: "POST",
      body: form,
      credentials: "same-origin",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "Upload failed");
    return data.url as string;
  },
};
