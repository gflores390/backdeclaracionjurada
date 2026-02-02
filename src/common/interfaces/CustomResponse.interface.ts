export interface CustomResponseInterface<T = any> {
  status: 'success' | 'error' | 'fail';
  message?: string;
  data?: T;
  timestamp?: Date;
}

// Tipos específicos para diferentes estados
export type SuccessResponse<T> = {
  status: 'success';
  message?: string;
  data: T;
  timestamp?: Date;
};

export type ErrorResponse = {
  status: 'error';
  message: string;
  errors?: unknown;
  code?: string;
  details?: unknown;
  timestamp?: Date;
};

export type FailResponse = {
  status: 'fail';
  message: string;
  data?: unknown;
  timestamp?: Date;
};
