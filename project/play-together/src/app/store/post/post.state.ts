import {
  DEFAULT_POST_QUERY,
  Post,
  PostQuery,
} from '../../features/dto/post.model';
import { PageInfo } from '../../features/dto/page.model';

export interface PostState {
  posts: Post[];
  page: PageInfo | null;
  query: PostQuery;
  selectedPost: Post | null;
  error: string | null;
}

export const initialPostState: PostState = {
  posts: [],
  page: null,
  query: DEFAULT_POST_QUERY,
  selectedPost: null,
  error: null,
};
