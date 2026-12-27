export const ErrorEnum = {
  HTTP_ERROR: 'HTTP_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  ABORT_ERROR: 'ABORT_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
} as const;

export type ErrorEnumType = keyof typeof ErrorEnum;

export type ProductDetailSuccessResponse = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export type ProductsSuccessResponse = ProductDetailSuccessResponse[];

export type RequestErrorResponse = {
  error: string;
};

export type ErrorResponse = {
  error: boolean;
  type: ErrorEnumType;
  message: string;
};

export type ProductsResponse = ProductsSuccessResponse | ErrorResponse;
