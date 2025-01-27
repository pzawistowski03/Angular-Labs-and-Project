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
