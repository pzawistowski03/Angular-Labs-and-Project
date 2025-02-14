import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_BASE_URL } from '../../config/api.config';
import { Observable } from 'rxjs';
import {
  AuthUser,
  LoginRequestDto,
  RegisterRequestDto,
  UserCredentials,
} from '../../features/dto/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = `${inject(API_BASE_URL)}/auth`;

  public constructor(private http: HttpClient) {}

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
    // The token is already cleared from the store when this runs, so the interceptor cannot attach it
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.delete<void>(this.baseUrl, { headers });
  }
}
