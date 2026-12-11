import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs'
import { config } from './config'
import { Materia } from './materias.service'

// El service hace la petición HTTP para que esa responsabilidad no quede en los componentes
@Injectable({ providedIn: 'root' })
export class MateriasApiService {
  constructor(private http: HttpClient) {}

  buscar(texto: string): Observable<Materia[]> {
    return this.http.get<Materia[]>(`${config.apiUrl}/materias`, {
      params: { q: texto },
      // evita la página de aviso de ngrok-free
      headers: new HttpHeaders({ 'ngrok-skip-browser-warning': 'true' }),
    })
  }
}
