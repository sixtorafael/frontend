import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../servicios/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  credenciales = {
    correo: '',
    password: ''
  };

  mensajeError = '';

  constructor(private auth: AuthService, private router: Router) {}

  iniciarSesion() {
    this.auth.login(this.credenciales).subscribe({
      next: (res: any) => {
        this.auth.guardarToken(res.token);
        this.router.navigate(['/usuarios']);
      },
      error: () => {
        this.mensajeError = 'Credenciales incorrectas';
      }
    });
  }
}
