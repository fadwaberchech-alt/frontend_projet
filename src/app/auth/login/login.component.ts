import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

}
const routes: Routes = [
  { path: '', component: LoginComponent }
];

