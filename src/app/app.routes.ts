import { Routes } from '@angular/router';
import { Login } from './login/login';
import path from 'path';
import { Component } from '@angular/core';
import { Dashboard } from './dashboard/dashboard';
import { AddUser } from './add-user/add-user';
import { ViewList } from './view-list/view-list';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', component: Login },
    { path: "login", component: Login},
    { path: "dashboard", component: Dashboard, canActivate: [authGuard]},
    { path: "add-user", component: AddUser},
    { path: "view-list", component: ViewList, canActivate: [authGuard]}
];
