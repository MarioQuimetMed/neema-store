import { PUBLIC_API_URL } from "astro:env/client";
import type { ApiErrorBody, ApiResponse } from "@/types/api";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiGetOptions {
  signal?: AbortSignal;
  /**
   * Reintentos ante fallos de red o 5xx, con espera creciente (2 s, 4 s, 8 s…).
   * En el build se usan para esperar a que Render despierte.
   */
  retries?: number;
}

/** GET a la API pública: desempaqueta `data` y lanza `ApiError` si falla. */
export async function apiGet<T>(
  path: string,
  { signal, retries = 0 }: ApiGetOptions = {},
): Promise<T> {
  const url = `${PUBLIC_API_URL}${path}`;

  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal,
      });
      if (!res.ok) {
        const body = (await res
          .json()
          .catch(() => null)) as ApiErrorBody | null;
        throw new ApiError(
          res.status,
          body?.message ?? `Error ${res.status} en ${path}`,
        );
      }
      return ((await res.json()) as ApiResponse<T>).data;
    } catch (error) {
      const clientError = error instanceof ApiError && error.status < 500;
      if (clientError || signal?.aborted || attempt >= retries) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
    }
  }
}
