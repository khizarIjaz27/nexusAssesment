export interface IResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
    hasNext?: boolean;
    hasPrev?: boolean;
  };
}

export interface IPaginatedQuery {
  page?: number;
  limit?: number;
  skip?: number;
}

export interface JwtPayload {
  sub: string;
  userId?: string;
  email?: string;
}