export interface ApiResponse<T> {
  status: boolean;
  creator: string;
  result: T;
}
