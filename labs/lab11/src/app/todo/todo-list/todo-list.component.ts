import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { TodoDto } from '../dto/todo.dto';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';


@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss'
})
export class TodoListComponent implements OnInit {
  todos: TodoDto[] = [];
  currentPage = 1;
  itemsPerPage = 1;

  constructor(private todoService: TodoService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos(this.currentPage, this.itemsPerPage).subscribe(todos => {
      this.todos = todos;
    });
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id).subscribe(() => {
      this.loadTodos();
    });
  }

  goToDetails(id: number): void {
    this.router.navigate(['details', id]);
  }

  nextPage(): void {
    this.currentPage++;
    this.loadTodos();
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadTodos();
    }
  }
}
