import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  loading = false;
  username: string = '';
  password: string = '';
  constructor(private http: HttpClient, private router: Router, private toaster: ToastrService) { }
  login() {
    localStorage.setItem('token', '12345'); // dummy token
    this.router.navigate(['/dashboard']);
    this.loading = true;
    const body = {
      username: this.username,
      password: this.password
    }
    this.http.post<any>('http://127.0.0.1:5000/login', body).subscribe({
      next: (res: any) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('token', res.token);
          localStorage.setItem('username', res.username);
        }
        this.loading = false;
        this.toaster.success("Login Successfully!");
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
      }
    })
  }
}
