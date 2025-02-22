export interface PageInfo {
  readonly size: number;
  readonly number: number;
  readonly totalElements: number;
  readonly totalPages: number;
}

export interface Page<T> {
  readonly content: T[];
  readonly page: PageInfo;
}
