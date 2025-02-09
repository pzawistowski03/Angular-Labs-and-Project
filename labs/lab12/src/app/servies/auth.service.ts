import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInStatus = false;
  private tokenKey = 'abcdefghijklmnoprst';


  constructor(private http: HttpClient) {
    this.loadStatus()
  }
  
  get token(): string {
    return this.tokenKey
  }

  isLoggedIn(): boolean {
    return this.isLoggedInStatus;
  }

  login(): void {
    this.isLoggedInStatus = true;
    this.saveIsLoggedStatus()
  }

  logout(): void {
    this.isLoggedInStatus = false;
    this.saveIsLoggedStatus()
  }

  sendReq(): void {
    this.http.get("https://jsonplaceholder.typicode.com/todos/1").subscribe(
      data => console.log(data)
    )
  }

  private saveIsLoggedStatus(): void {
    localStorage.setItem("isLoggedIn", JSON.stringify(this.isLoggedInStatus))
  }

  private loadStatus(): void {
    const status = localStorage.getItem("isLoggedIn")
    if (status) {
      this.isLoggedInStatus = JSON.parse(status);
    }
  }
}

