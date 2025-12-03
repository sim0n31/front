import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { PuntuacionService } from '../../services/puntuacion.service';
import { AuthService } from '../../services/auth.service';
import { Puntuacion } from '../../models/puntuacion.model';

interface Mision {
  id: number;
  nombre: string;
  descripcion: string;
  puntos: number;
  completada: boolean;
}

@Component({
  selector: 'app-gamification',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent],
  templateUrl: './gamification.component.html',
  styleUrl: './gamification.component.css'
})
export class GamificationComponent implements OnInit {
  puntuaciones: Puntuacion[] = [];
  puntosTotal = 0;
  nivel = 1;
  progreso = 0;
  currentUserId: number | null = null;

  misiones: Mision[] = [
    {
      id: 1,
      nombre: 'Completar perfil',
      descripcion: 'Completa tu perfil al 100% con foto, experiencia y educación',
      puntos: 50,
      completada: false
    },
    {
      id: 2,
      nombre: 'Primera mentoría gratuita',
      descripcion: 'Ofrece tu primera mentoría completamente gratis',
      puntos: 100,
      completada: false
    },
    {
      id: 3,
      nombre: 'Experto colaborador',
      descripcion: 'Responde 5 preguntas de otros usuarios en la comunidad',
      puntos: 75,
      completada: false
    },
    {
      id: 4,
      nombre: 'Actualizar experiencia',
      descripcion: 'Actualiza tu experiencia profesional con tu trabajo actual',
      puntos: 30,
      completada: false
    },
    {
      id: 5,
      nombre: 'Conectar con la red',
      descripcion: 'Conecta con al menos 10 profesionales de tu área',
      puntos: 40,
      completada: false
    }
  ];

  constructor(
    private puntuacionService: PuntuacionService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      if (user?.idUsuario) {
        this.currentUserId = user.idUsuario;
        this.loadPuntuaciones(user.idUsuario);
      }
    });
  }

  loadPuntuaciones(usuarioId: number) {
    this.puntuacionService.getPuntosPorUsuario(usuarioId).subscribe({
      next: (data) => {
        this.puntuaciones = data || [];
        this.puntosTotal = data && data.length > 0 ? data.reduce((sum, p) => sum + (p.puntos || 0), 0) : 0;
        this.nivel = Math.floor(this.puntosTotal / 100) + 1;
        this.progreso = (this.puntosTotal % 100);
      },
      error: (err) => {
        console.error('Error loading points:', err);
        this.puntuaciones = [];
        this.puntosTotal = 0;
        this.nivel = 1;
        this.progreso = 0;
      }
    });
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
