import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Header } from '../header/header';
@Component({
  selector: 'app-add-user',
  imports: [CommonModule, RouterModule, FormsModule, Header],
  standalone: true,
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
  submitted = false;
  loading = false;
  name: string = '';
  email: string = '';
  role: string = '';

  constructor(private http: HttpClient, private router: Router, private toaster: ToastrService) { }

  ngOnInit() {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
  }

  addUserData() {
    this.submitted = true;
    this.loading = true;
    const addUser = {
      name: this.name,
      email: this.email,
      role: this.role
    }
    this.http.post<any>('http://127.0.0.1:5000/add-user', addUser).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.toaster.success("User Added Successfully!");
        this.router.navigate(['/view-list']);
      },
      error: (err) => {
        this.loading = false;
        this.toaster.warning("User Not Added!");
      }
    })
  }

}
