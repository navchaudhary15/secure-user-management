import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Header } from '../header/header';

@Component({
  selector: 'app-view-list',
  imports: [CommonModule, FormsModule, RouterModule, Header],
  standalone: true,
  templateUrl: './view-list.html',
  styleUrl: './view-list.css',
})
export class ViewList {
  searchText: string = '';
  users: any[] = [];
  limit: number = 8;
  totalUsers: number = 0;
  totalPages: number = 0;
  page: number = 1;
  loading = false;
  constructor(private http: HttpClient, private router: Router, private cd: ChangeDetectorRef, private toaster: ToastrService) { }

  ngOnInit() {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
    this.getUserDataRecords();
  }

  getUserDataRecords() {
    this.loading = true;
    this.http.get<any>(`http://localhost:5000/viewUsers?search=${this.searchText}&page=${this.page}&limit=${this.limit}`).subscribe({
      next: (data) => {
        this.users = data?.users || [];
        this.totalUsers = data.total;
        this.loading = false;
        this.totalPages = Math.ceil(this.totalUsers / this.limit);
        setTimeout(() => {
          this.cd.detectChanges();
        });
      },
      error: (error) => {
        this.loading = false;
        this.users = [];
      }
    });
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.getUserDataRecords();
    }
  }

  previousPage() {
    if (this.page > 1) {
      this.page--;
      this.getUserDataRecords();
    }
  }

  selectedUser: any = {};
  editUser(user: any) {
    this.selectedUser = { ...user };
  }

  updateViewList() {
    this.loading = true;
    this.http.put(
      `http://localhost:5000/updateUser/${this.selectedUser.id}`,
      this.selectedUser
    ).subscribe({
      next: () => {
        this.loading = false;
        this.toaster.success("User Updated Successfully!");
        this.getUserDataRecords();
      },
      error: (err) => {
        this.loading = false;
        console.log(err);
      }
    });
  }

  selectedUserId: number = 0;

  openDeleteModal(id: number) {
    this.selectedUserId = id;
  }

  deleteViewListData() {
    this.loading = true;
    this.http.delete(`http://localhost:5000/delete_list_data/${this.selectedUserId}`)
      .subscribe({
        next: () => {
          this.getUserDataRecords();
          this.toaster.success("User Deleted Successfully!");
          this.loading = false;
        },
        error: (err) => {
          console.log(err);
          this.toaster.error("User not Deleted!");
          this.loading = false;
        }
      });
  }
}
