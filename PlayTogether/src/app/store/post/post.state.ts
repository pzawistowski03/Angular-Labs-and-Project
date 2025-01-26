import { Post } from '../../features/dto/post.model';

export interface PostState {
  posts: Post[];
  selectedPost: Post | null;
  error: string | null;
  loading: boolean;
}

export const initialPostState: PostState = {
  posts: [],
  selectedPost: null,
  error: null,
  loading: false,
};
