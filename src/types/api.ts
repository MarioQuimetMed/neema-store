/** Envoltura de toda respuesta del backend (ResponseEstandarInterceptor). */
export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface PageMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

/** Listado paginado: viene dentro de `data`. */
export interface Page<T> {
  data: T[];
  meta: PageMeta;
}

/** Cuerpo de error (GlobalExceptionFilter). */
export interface ApiErrorBody {
  statusCode: number;
  message: string;
  error: string;
  timestamp: string;
  path: string;
}
