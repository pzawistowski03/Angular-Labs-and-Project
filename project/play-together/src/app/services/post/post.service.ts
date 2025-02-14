import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../config/api.config';
import { Observable } from 'rxjs';
import { Post, PostCreateDto } from '../../features/dto/post.model';
import { SortAndFilterValues } from '../../pages/dashboard/components/filter/filter.component';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private baseUrl = `${inject(API_BASE_URL)}/posts`;
  public constructor(private http: HttpClient) {}

  public getAllPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.baseUrl);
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

  public deletePost(id: string, token: string): Observable<void> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers });
  }

  public sortAndFilterPosts(
    posts: Post[],
    values: SortAndFilterValues
  ): Post[] {
    let sortedAndFilteredPosts = [...posts];

    if (values.filterTitle) {
      sortedAndFilteredPosts = sortedAndFilteredPosts.filter((post) =>
        post.title.toLowerCase().includes(values.filterTitle!.toLowerCase())
      );
    }

    if (values.filterMicrophone !== null) {
      sortedAndFilteredPosts = sortedAndFilteredPosts.filter(
        (post) => post.microphoneRequired === values.filterMicrophone
      );
    }

    if (values.filterGame) {
      sortedAndFilteredPosts = sortedAndFilteredPosts.filter((post) =>
        post.games.some((game) => game.title === values.filterGame)
      );
    }

    if (values.sortCriteria) {
      if (values.sortCriteria === 'createdAt') {
        sortedAndFilteredPosts.sort((a, b) =>
          values.sortOrder === 'asc'
            ? a.createdAt.getTime() - b.createdAt.getTime()
            : b.createdAt.getTime() - a.createdAt.getTime()
        );

        return sortedAndFilteredPosts;
      }

      if (values.sortCriteria === 'age') {
        sortedAndFilteredPosts.sort((a, b) =>
          values.sortOrder === 'asc'
            ? a.minimumAge - b.minimumAge
            : b.minimumAge - a.minimumAge
        );

        return sortedAndFilteredPosts;
      }

      sortedAndFilteredPosts.sort((a, b) =>
        values.sortOrder === 'asc'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title)
      );
    }

    return sortedAndFilteredPosts;
  }
}
