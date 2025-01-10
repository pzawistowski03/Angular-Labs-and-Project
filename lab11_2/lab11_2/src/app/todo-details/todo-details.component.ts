import { Component, OnInit } from '@angular/core';
import { TodoDto } from '../todo/dto/todo.dto';
import { ActivatedRoute, Router } from '@angular/router';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo-details',
  standalone: true,
  imports: [],
  templateUrl: './todo-details.component.html',
  styleUrl: './todo-details.component.scss'
})
export class TodoDetailsComponent implements OnInit {
  todo!: TodoDto;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private todoService: TodoService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.todoService.getTodoById(id).subscribe(todo => {
      this.todo = todo;
    });
  }

  deleteTodo(): void {
    this.todoService.deleteTodo(this.todo.id).subscribe(() => {
      this.router.navigate(['/list']);
    });
  }

  goToEdit(id: number): void {
    this.router.navigate(['/form', id], {
      relativeTo: this.route,
    });
  }
}