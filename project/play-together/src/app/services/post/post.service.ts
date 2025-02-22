import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../config/api.config';
import { Observable } from 'rxjs';
import { Post, PostCreateDto, PostQuery } from '../../features/dto/post.model';
import { Page } from '../../features/dto/page.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private baseUrl = `${inject(API_BASE_URL)}/posts`;
  public constructor(private http: HttpClient) {}

  public getPosts(query: PostQuery): Observable<Page<Post>> {
    let params = new HttpParams()
      .set('page', query.page)
      .set('size', query.size)
      .set('sort', `${query.sort},${query.direction}`);

    if (query.title) {
      params = params.set('title', query.title);
    }
    if (query.game) {
      params = params.set('game', query.game);
    }
    if (query.microphone !== null) {
      params = params.set('microphone', query.microphone);
    }

    return this.http.get<Page<Post>>(this.baseUrl, { params });
  }

  public getPost(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/${id}`);
  }

  public createPost(post: PostCreateDto): Observable<Post> {
    return this.http.post<Post>(this.baseUrl, {
      ...post,
    });
  }

  public updatePost(post: PostCreateDto, id: string): Observable<Post> {
    return this.http.put<Post>(`${this.baseUrl}/${id}`, {
      ...post,
    });
  }

  public deletePost(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
