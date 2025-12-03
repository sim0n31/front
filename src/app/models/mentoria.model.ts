import { Usuario } from './usuario.model';

export interface Mentor {
  idMentor?: number;
  usuario: Usuario;
  areasExperiencia: string;
  anosExperiencia: number;
  tarifaHora: number;
  disponible: boolean;
  rating?: number;
  reviews?: ResenaMentor[];
}

export interface SesionMentoria {
  idSesionMentoria?: number;
  mentor: Mentor;
  mentee: Usuario;
  fechaInicio: Date;
  canal: string;         // "ZOOM", "PRESENCIAL", etc.
  estado: EstadoSesion;
  notas?: string;
}

export enum EstadoSesion {
  AGENDADA = 'AGENDADA',
  COMPLETADA = 'COMPLETADA',
  CANCELADA = 'CANCELADA'
}

export interface ResenaMentor {
  idResena?: number;
  mentor: Mentor;
  autor: Usuario;
  puntuacion: number;
  comentario: string;
  fechaResena: Date;
}

// DTO que coincide con el backend CrearSesionDTO
export interface SolicitarMentoriaRequest {
  idMentor: number;
  idAlumno: number;
  fechaInicio: string;   // Formato: "YYYY-MM-DD"
  canal: string;         // "ZOOM", "PRESENCIAL", etc.
  estado: string;        // "PENDIENTE", "CONFIRMADA", etc.
  notas?: string;        // Opcional
}

// DTO de respuesta del backend SesionViewDTO
export interface SesionMentoriaResponse {
  idSesion: number;
  fechaInicio: string;
  canal: string;
  estado: string;
  notas: string | null;
  idAlumno: number;
  alumnoNombre: string;
  idMentor: number;
  mentorNombre: string;
}

export interface ResenaRequest {
  mentorId: number;
  autorId: number;
  puntuacion: number;
  comentario: string;
}

export interface AgregarHabilidadRequest {
  idHabilidad: number;
  desde: string; // Fecha en formato ISO
}
