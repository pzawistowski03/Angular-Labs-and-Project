import {
  DEFAULT_POST_QUERY,
  Post,
  PostQuery,
} from '../../features/dto/post.model';
import { PageInfo } from '../../features/dto/page.model';

export type LoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

export interface PostState {
  posts: Post[];
  page: PageInfo | null;
  query: PostQuery;
  listStatus: LoadStatus;
  selectedPost: Post | null;
  selectedStatus: LoadStatus;
  error: string | null;
}

export const initialPostState: PostState = {
  posts: [],
  page: null,
  query: DEFAULT_POST_QUERY,
  listStatus: 'idle',
  selectedPost: null,
  selectedStatus: 'idle',
  error: null,
};
