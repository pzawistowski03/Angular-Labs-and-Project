import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  AuthUser,
  LoginRequestDto,
  RegisterRequestDto,
  UserCredentials,
} from '../../features/dto/auth.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/v1/auth';

  public constructor(
    private http: HttpClient,
    private store: Store<AppState>
  ) {}

  public login(credentials: LoginRequestDto): Observable<AuthUser> {
    return this.http.post<AuthUser>(`${this.baseUrl}/authenticate`, {
      ...credentials,
    });
  }

  public register(credentials: RegisterRequestDto): Observable<AuthUser> {
    return this.http.post<AuthUser>(`${this.baseUrl}/register`, {
      ...credentials,
    });
  }

  public getUserByToken(): Observable<UserCredentials> {
    return this.http.get<UserCredentials>(`${this.baseUrl}/user`);
  }

  public updateUser(
    credentials: RegisterRequestDto
  ): Observable<UserCredentials> {
    return this.http.patch<UserCredentials>(this.baseUrl, {
      ...credentials,
    });
  }

  public deleteUser(token: string): Observable<void> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.delete<void>(this.baseUrl, { headers });
  }
}
