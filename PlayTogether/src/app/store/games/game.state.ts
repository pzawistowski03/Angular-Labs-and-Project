import { Game } from '../../features/dto/game.model';

export interface GameState {
  error: string | null;
  games: Game[];
}

export const initalGameState: GameState = {
  error: null,
  games: [],
};
