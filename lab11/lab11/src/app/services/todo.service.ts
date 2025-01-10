import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoDto } from "../todo/dto/todo.dto"
@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private apiUrl = 'http://localhost:3000/todos';

  constructor(private http: HttpClient) {}

  getTodos(page: number, limit: number): Observable<TodoDto[]> {
    return this.http.get<TodoDto[]>(`${this.apiUrl}?_page=${page}&_limit=${limit}`);
  }

  getTodoById(id: number): Observable<TodoDto> {
    return this.http.get<TodoDto>(`${this.apiUrl}/${id}`);
  }

  createTodo(todo: Partial<TodoDto>): Observable<TodoDto> {
    return this.http.post<TodoDto>(this.apiUrl, todo);
  }

  updateTodo(id: number, todo: Partial<TodoDto>): Observable<TodoDto> {
    return this.http.put<TodoDto>(`${this.apiUrl}/${id}`, todo);
  }

  deleteTodo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}
