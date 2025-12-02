import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from "./componentes/login/login.component";
import { UsuariosComponent } from "./componentes/usuarios/usuarios.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginComponent, UsuariosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
