import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // ✅ AÑADIDO AQUÍ
import { environment } from '../../environments/environment';
import {
  Mentor,
  SesionMentoria,
  SolicitarMentoriaRequest,
  SesionMentoriaResponse,
  ResenaRequest,
  AgregarHabilidadRequest
} from '../models/mentoria.model';

@Injectable({
  providedIn: 'root'
})
export class MentoriaService {
  private apiUrl = `${environment.apiUrl}/connected`;

  constructor(private http: HttpClient) {}

  // ============================================================
  // SESIONES DE MENTORÍA
  // ============================================================

  /**
   * Crear sesión de mentoría
   * Backend espera: { idAlumno, idMentor, fechaInicio, canal, estado, notas? }
   * Backend devuelve: SesionViewDTO
   */
  crearSesion(request: SolicitarMentoriaRequest): Observable<SesionMentoriaResponse> {
    return this.http.post<SesionMentoriaResponse>(`${this.apiUrl}/sesiones`, request);
  }

  /**
   * Listar sesiones por alumno y fecha
   * @param idAlumno ID del alumno
   * @param fecha Fecha en formato YYYY-MM-DD
   */
  listarSesiones(idAlumno: number, fecha: string): Observable<SesionMentoriaResponse[]> {
    const params = new HttpParams()
      .set('idAlumno', idAlumno.toString())
      .set('fecha', fecha);

    return this.http.get<SesionMentoriaResponse[]>(`${this.apiUrl}/sesiones`, { params });
  }

  getSesionesPorAlumno(idAlumno: number): Observable<SesionMentoria[]> {
    // Este método podría necesitar ajustes dependiendo de cómo lo uses
    return this.http.get<SesionMentoria[]>(`${this.apiUrl}/sesiones/alumno/${idAlumno}`);
  }

  getSesionesPorMentor(idMentor: number): Observable<SesionMentoria[]> {
    return this.http.get<SesionMentoria[]>(`${this.apiUrl}/sesiones/mentor/${idMentor}`);
  }

  // ============================================================
  // MENTORES
  // ============================================================

  getMentores(): Observable<Mentor[]> {
    return this.http.get<Mentor[]>(`${this.apiUrl}/mentores`);
  }

  getMentor(id: number): Observable<Mentor> {
    return this.http.get<Mentor>(`${this.apiUrl}/mentores/${id}`);
  }

  agregarHabilidad(idMentor: number, request: AgregarHabilidadRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/mentores/${idMentor}/habilidades`, request);
  }

  // ============================================================
  // RESEÑAS
  // ============================================================

  crearResena(request: ResenaRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/resenas`, request);
  }

  getResenasPorMentor(idMentor: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/resenas/mentor/${idMentor}`);
  }

  registrarMentor(mentorData: any): Observable<Mentor> {
    return this.http.post<Mentor>(`${this.apiUrl}/mentores`, mentorData);
  }

  // ============================================================
  // UTILIDADES
  // ============================================================

  cancelarSesion(idSesion: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/sesiones/${idSesion}/cancelar`, {});
  }

  completarSesion(idSesion: number, notas?: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/sesiones/${idSesion}/completar`, { notas });
  }

  buscarMentores(query: string): Observable<Mentor[]> {
    const params = new HttpParams().set('query', query);
    return this.http.get<Mentor[]>(`${this.apiUrl}/mentores/buscar`, { params });
  }

  getMentoresRecomendados(idAlumno: number): Observable<Mentor[]> {
    return this.http.get<Mentor[]>(`${this.apiUrl}/mentores/recomendados/${idAlumno}`);
  }

  // ============================================================
  // VERIFICACIONES Y ROLES
  // ============================================================

  /**
   * Verifica si un usuario es mentor, PERO evita llamadas sin token.
   */
  esUsuarioMentor(idUsuario: number): Observable<boolean> {
    const token = localStorage.getItem('token');

    if (!token) {
      // Evita error 403 y evita hit al backend
      return of(false); // ✅ ESTA ES LA LÍNEA 91 YA SIN ERROR
    }

    return this.http.get<boolean>(`${this.apiUrl}/mentores/usuario/${idUsuario}/es-mentor`);
  }

  getMentorPorUsuario(idUsuario: number): Observable<Mentor> {
    return this.http.get<Mentor>(`${this.apiUrl}/mentores/usuario/${idUsuario}`);
  }
}
