import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

const BASE_URL = 'https://teamgeist-hr-api-d9923c06a4fa.herokuapp.com';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
  styles: [':host { display: block; margin: -40px; }'],
})
export class Register {
  name = '';
  email = '';
  password = '';
  errorMsg = '';

  constructor(private http: HttpClient, private router: Router) {}

  handleRegister() {
    this.http.post<any>(BASE_URL + '/api/auth/register', {
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (data) => {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Registrierung fehlgeschlagen';
      }
    });
  }
}
