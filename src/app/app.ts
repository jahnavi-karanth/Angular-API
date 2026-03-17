import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserList } from './components/user-list/user-list';
import { AddUser } from "./components/add-user/add-user";
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, UserList, RouterLink, AddUser],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   
}
