import { UserCredentials } from '../app/features/dto/auth.model';
import { Game } from '../app/features/dto/game.model';
import { Post } from '../app/features/dto/post.model';

export const TEST_USER: UserCredentials = {
  id: 'user-1',
  firstName: 'Test',
  lastName: 'User',
  email: 'test@example.com',
  username: 'testuser1',
};

export const TEST_GAME: Game = { id: 'game-1', title: 'example game' };

export const TEST_POST: Post = {
  id: 'post-1',
  title: 'example title',
  content: 'example content',
  ownerUsername: TEST_USER.username,
  microphoneRequired: false,
  minimumAge: 18,
  createdAt: new Date('2025-02-01T10:00:00Z'),
  games: [TEST_GAME],
};
