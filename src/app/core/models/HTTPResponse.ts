export interface HTTPResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
}