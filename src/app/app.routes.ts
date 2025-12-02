import { Routes } from '@angular/router';
import { UsuariosComponent } from './componentes/usuarios/usuarios.component';
import { LoginComponent } from './componentes/login/login.component';
import { AuthGuard } from './guards/auth.guard';



export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // Redirige la ruta raíz a 'login'
  
  { path: 'login', component: LoginComponent }, // Ruta para el componente de inicio de sesión

  { path: 'usuarios', component: UsuariosComponent, canActivate: [AuthGuard] }, // Ruta protegida para usuarios
  { path: '**', redirectTo: 'login' } // Redirige a login si la ruta no se encuentra
 
];
