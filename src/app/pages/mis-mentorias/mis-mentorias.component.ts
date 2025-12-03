import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { MentoriaService } from '../../services/mentoria.service';
import { AuthService } from '../../services/auth.service';
import { SesionMentoria, EstadoSesion } from '../../models/mentoria.model';

@Component({
  selector: 'app-mis-mentorias',
  standalone: true,
  imports: [CommonModule, RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './mis-mentorias.component.html',
  styleUrl: './mis-mentorias.component.css'
})
export class MisMentoriasComponent implements OnInit {
  sesiones: SesionMentoria[] = [];
  sesionesAgendadas: SesionMentoria[] = [];
  sesionesCompletadas: SesionMentoria[] = [];
  sesionesCanceladas: SesionMentoria[] = [];
  isLoading = true;
  errorMessage = '';
  currentUserId: number | null = null;
  idMentor: number | null = null;

  constructor(
    private mentoriaService: MentoriaService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      if (user?.idUsuario) {
        this.currentUserId = user.idUsuario;
        this.loadMentorInfo(user.idUsuario);
      }
    });
  }

  loadMentorInfo(idUsuario: number) {
    this.mentoriaService.getMentorPorUsuario(idUsuario).subscribe({
      next: (mentor) => {
        this.idMentor = mentor.idMentor || null;
        if (this.idMentor) {
          this.loadSesiones(this.idMentor);
        }
      },
      error: (err) => {
        console.error('Error loading mentor info:', err);
        this.errorMessage = 'No tienes sesiones de mentoría como mentor';
        this.isLoading = false;
      }
    });
  }

  loadSesiones(idMentor: number) {
    this.mentoriaService.getSesionesPorMentor(idMentor).subscribe({
      next: (sesiones) => {
        this.sesiones = sesiones;
        this.filtrarSesiones();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading sesiones:', err);
        this.errorMessage = 'Error al cargar las sesiones';
        this.isLoading = false;
      }
    });
  }

  filtrarSesiones() {
    this.sesionesAgendadas = this.sesiones.filter(s => s.estado === EstadoSesion.AGENDADA);
    this.sesionesCompletadas = this.sesiones.filter(s => s.estado === EstadoSesion.COMPLETADA);
    this.sesionesCanceladas = this.sesiones.filter(s => s.estado === EstadoSesion.CANCELADA);
  }

  cancelarSesion(idSesion: number | undefined) {
    if (!idSesion) return;

    if (confirm('¿Estás seguro de que deseas cancelar esta sesión?')) {
      this.mentoriaService.cancelarSesion(idSesion).subscribe({
        next: () => {
          if (this.idMentor) {
            this.loadSesiones(this.idMentor);
          }
        },
        error: (err) => {
          console.error('Error al cancelar sesión:', err);
          alert('Error al cancelar la sesión');
        }
      });
    }
  }

  completarSesion(idSesion: number | undefined) {
    if (!idSesion) return;

    this.mentoriaService.completarSesion(idSesion).subscribe({
      next: () => {
        if (this.idMentor) {
          this.loadSesiones(this.idMentor);
        }
      },
      error: (err) => {
        console.error('Error al completar sesión:', err);
        alert('Error al completar la sesión');
      }
    });
  }

  formatFecha(fecha: Date): string {
    const d = new Date(fecha);
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  getEstadoBadgeClass(estado: EstadoSesion): string {
    switch (estado) {
      case EstadoSesion.AGENDADA:
        return 'badge-primary';
      case EstadoSesion.COMPLETADA:
        return 'badge-success';
      case EstadoSesion.CANCELADA:
        return 'badge-error';
      default:
        return '';
    }
  }
}
