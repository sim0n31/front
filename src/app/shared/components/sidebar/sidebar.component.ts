import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { MentoriaService } from '../../../services/mentoria.service';
import { Usuario } from '../../../models/usuario.model';

interface MenuItem {
  icon: string;
  label: string;
  route: string;
  badge: number;
  onlyMentor?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  currentUser: Usuario | null = null;
  pendingRequests = 0;
  unreadMessages = 0;
  esMentor = false;

  private yaVerificado = false; // 💥 evita spam de llamadas

  constructor(
    private authService: AuthService,
    private mentoriaService: MentoriaService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;

      // 💥 NO llamar al backend sin token
      const token = localStorage.getItem('token');
      if (!token) return;

      // 💥 NO repetir llamadas cada vez que navegas
      if (this.yaVerificado) return;

      if (user?.idUsuario) {
        this.yaVerificado = true;
        this.verificarEsMentor(user.idUsuario);
      }
    });
  }

  verificarEsMentor(idUsuario: number) {
    this.mentoriaService.esUsuarioMentor(idUsuario).subscribe({
      next: (esMentor) => {
        this.esMentor = esMentor;
      },
      error: () => {
        this.esMentor = false;
      }
    });
  }

  menuItems: MenuItem[] = [
    {
      icon: 'home',
      label: 'Inicio',
      route: '/dashboard',
      badge: 0
    },
    {
      icon: 'users',
      label: 'Mi Red',
      route: '/my-network',
      badge: 0
    },
    {
      icon: 'graduation-cap',
      label: 'Mentorías',
      route: '/mentorias',
      badge: 0
    },
    {
      icon: 'briefcase',
      label: 'Oportunidades',
      route: '/opportunities',
      badge: 0
    },
    {
      icon: 'newspaper',
      label: 'Publicaciones',
      route: '/feed',
      badge: 0
    },
    {
      icon: 'messages',
      label: 'Mensajes',
      route: '/messages',
      badge: 0
    },
    {
      icon: 'clipboard-list',
      label: 'Mis Mentorías',
      route: '/mis-mentorias',
      badge: 0,
      onlyMentor: true
    },
    {
      icon: 'calendar',
      label: 'Historial de Sesiones',
      route: '/historial-sesiones',
      badge: 0,
      onlyMentor: true
    },
    {
      icon: 'trophy',
      label: 'Gamificación',
      route: '/gamification',
      badge: 0
    },
    {
      icon: 'settings',
      label: 'Configuración',
      route: '/settings',
      badge: 0
    }
  ];

  get filteredMenuItems(): MenuItem[] {
    return this.menuItems.filter(item => !item.onlyMentor || this.esMentor);
  }
}
