import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Game } from '../../features/dto/game.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private baseUrl = 'http://localhost:8080/api/v1/games';
  public constructor(private http: HttpClient) {}

  public getAllGame(): Observable<Game[]> {
    return this.http.get<Game[]>(this.baseUrl);
  }
}
