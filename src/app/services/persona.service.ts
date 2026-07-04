import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CrearPersona, Persona } from '../models/persona';

@Injectable({ providedIn: 'root' })
export class PersonaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/personas`;

  /** Público: no requiere token. */
  getPublicas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.baseUrl}/publicas`);
  }

  /** Protegido: el interceptor agrega el Bearer token. */
  getAll(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.baseUrl);
  }

  getById(id: number): Observable<Persona> {
    return this.http.get<Persona>(`${this.baseUrl}/${id}`);
  }

  crear(persona: CrearPersona): Observable<Persona> {
    return this.http.post<Persona>(this.baseUrl, persona);
  }

  /** Registra una marcación; el servidor alterna Entrada/Salida. */
  timbrar(id: number): Observable<Persona> {
    return this.http.post<Persona>(`${this.baseUrl}/${id}/timbrar`, {});
  }
}
