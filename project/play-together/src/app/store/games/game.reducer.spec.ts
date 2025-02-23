import { gameReducer } from './game.reducer';
import * as GameActions from './game.actions';
import { initalGameState } from './game.state';
import { TEST_GAME } from '../../../testing/fixtures';

describe('gameReducer', () => {
  it('should store the loaded games and clear the error', () => {
    const state = gameReducer(
      { ...initalGameState, error: 'NETWORK' },
      GameActions.loadGamesSuccess({ games: [TEST_GAME] })
    );

    expect(state.games).toEqual([TEST_GAME]);
    expect(state.error).toBeNull();
  });

  it('should keep the games it already has when loading fails', () => {
    const state = gameReducer(
      { ...initalGameState, games: [TEST_GAME] },
      GameActions.loadGamesFailure({ error: 'NETWORK' })
    );

    expect(state.games).toEqual([TEST_GAME]);
    expect(state.error).toBe('NETWORK');
  });
});
