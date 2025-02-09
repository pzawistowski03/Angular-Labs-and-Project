import { Routes } from "@angular/router";
import { TodoListComponent } from "./todo-list/todo-list.component";
import { TodoDetailsComponent } from "../todo/todo-details/todo-details.component";
import { TodoFormComponent } from "./todo-form/todo-form.component";

export const TODO_ROUTES: Routes = [
    {
        path: "list",
        component: TodoListComponent,
        title: "Todo List"
    },
    {
        path: ":id/form",   
        component: TodoFormComponent,
        title: "Edit Todo"
    },
    {
        path: "form",
        component: TodoFormComponent,
        title: "Form Todo"
    },
    {
        path: "details/:id",
        component: TodoDetailsComponent,
        title: "Todo Details"
    }
]