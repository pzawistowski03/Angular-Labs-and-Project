import { Game } from './game.model';

export interface Post {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly ownerUsername: string;
  readonly microphone: boolean;
  readonly age: number;
  readonly createdAt: Date;
  readonly games: Game[];
}
