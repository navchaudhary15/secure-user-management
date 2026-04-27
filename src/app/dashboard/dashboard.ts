import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule, CommonModule, Header],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(private http: HttpClient, private router: Router) { }

  username = '';
  ngOnInit() {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
    if (typeof window !== 'undefined') {
      this.username = localStorage.getItem('username') || '';
    }
  }
}
