import { Routes } from "@angular/router";
import { TodoListComponent } from "./todo-list/todo-list.component";
import { TodoDetailsComponent } from "../todo-details/todo-details.component";

export const TODO_ROUTES: Routes = [
    {
        path: "list",
        component: TodoListComponent,
        title: "Todo List"
    },
    {
        path: ":id/form",   
        component: TodoListComponent,
        title: "Edit Todo"
    },
    {
        path: "form",
        component: TodoListComponent,
        title: "Form Todo"
    },
    {
        path: ":id/details",
        component: TodoDetailsComponent,
        title: "Todo Details"
    }
]