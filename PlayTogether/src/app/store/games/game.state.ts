import { Game } from '../../features/dto/game.model';

export interface GameState {
  error: string | null;
  loading: boolean;
  games: Game[];
}

export const initalGameState: GameState = {
  error: null,
  loading: false,
  games: [],
};
