import { Game } from './game.model';

export interface Post {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly ownerUsername: string;
  readonly microphoneRequired: boolean;
  readonly minimumAge: number;
  readonly createdAt: Date;
  readonly games: Game[];
}

export interface PostCreateDto {
  readonly title: string;
  readonly content: string;
  readonly microphoneRequired: boolean;
  readonly minimumAge: number;
  readonly games: Game[];
}

export type PostSortProperty = 'createdAt' | 'minimumAge' | 'title';

export type SortDirection = 'asc' | 'desc';

export interface PostFilterValues {
  readonly title: string | null;
  readonly game: string | null;
  readonly microphone: boolean | null;
  readonly sort: PostSortProperty;
  readonly direction: SortDirection;
}

export interface PostQuery extends PostFilterValues {
  readonly page: number;
  readonly size: number;
}

export const DEFAULT_POST_QUERY: PostQuery = {
  title: null,
  game: null,
  microphone: null,
  sort: 'createdAt',
  direction: 'desc',
  page: 0,
  size: 10,
};
