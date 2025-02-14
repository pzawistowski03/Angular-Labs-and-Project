import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../config/api.config';
import { Game } from '../../features/dto/game.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private baseUrl = `${inject(API_BASE_URL)}/games`;
  public constructor(private http: HttpClient) {}

  public getAllGame(): Observable<Game[]> {
    return this.http.get<Game[]>(this.baseUrl);
  }
}
