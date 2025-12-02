import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url = 'http://localhost:4000/api/usuarios';

  constructor(private http: HttpClient) {}

  obtenerUsuarios(): Observable<any> {
    return this.http.get(this.url);
  }

  crearUsuario(data: any): Observable<any> {
    return this.http.post(this.url, data);
  }

  eliminarUsuario(id: string): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
