import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { PersonaService } from '../../services/persona.service';
import { Persona } from '../../models/persona';

@Component({
  selector: 'app-login',
  imports: [FormsModule, DatePipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly personaService = inject(PersonaService);
  private readonly router = inject(Router);

  // Precargado con las credenciales por defecto (admin/admin) para probar rápido.
  username = 'admin';
  password = 'admin';

  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);
  readonly personasPublicas = signal<Persona[]>([]);
  readonly cargandoPublicas = signal(false);

  ngOnInit(): void {
    this.cargarPersonasPublicas();
  }

  private cargarPersonasPublicas(): void {
    this.cargandoPublicas.set(true);
    this.personaService.getPublicas().subscribe({
      next: (personas) => {
        this.personasPublicas.set(personas);
        this.cargandoPublicas.set(false);
      },
      error: () => {
        this.cargandoPublicas.set(false);
      },
    });
  }

  ingresar(): void {
    if (!this.username || !this.password) {
      this.error.set('Ingrese usuario y contraseña.');
      return;
    }
    this.error.set(null);
    this.cargando.set(true);

    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/timbrador']);
      },
      error: () => {
        this.cargando.set(false);
        this.error.set('Usuario o contraseña incorrectos.');
      },
    });
  }
}
