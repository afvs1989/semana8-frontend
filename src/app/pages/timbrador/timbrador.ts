import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { PersonaService } from '../../services/persona.service';
import { Persona } from '../../models/persona';

@Component({
  selector: 'app-timbrador',
  imports: [FormsModule, DatePipe],
  templateUrl: './timbrador.html',
  styleUrl: './timbrador.css',
})
export class TimbradorComponent implements OnInit {
  private readonly personaService = inject(PersonaService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly username = this.auth.username;

  readonly personas = signal<Persona[]>([]);
  readonly cargando = signal(false);
  readonly expandida = signal<number | null>(null);
  readonly timbrandoId = signal<number | null>(null);

  // --- Formulario para agregar persona ---
  documento = '';
  nombre = '';
  cargo = '';

  readonly guardando = signal(false);
  readonly errorForm = signal<string | null>(null);
  readonly exito = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {
    this.cargando.set(true);
    this.personaService.getAll().subscribe({
      next: (personas) => {
        this.personas.set(personas);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
      },
    });
  }

  agregar(): void {
    this.errorForm.set(null);
    this.exito.set(null);

    if (!this.documento.trim() || !this.nombre.trim() || !this.cargo.trim()) {
      this.errorForm.set('Complete documento, nombre y cargo.');
      return;
    }

    this.guardando.set(true);
    this.personaService
      .crear({
        documento: this.documento.trim(),
        nombre: this.nombre.trim(),
        cargo: this.cargo.trim(),
      })
      .subscribe({
        next: (persona) => {
          this.guardando.set(false);
          this.exito.set(`${persona.nombre} fue agregada correctamente.`);
          this.resetFormulario();
          this.cargarPersonas();
        },
        error: () => {
          this.guardando.set(false);
          this.errorForm.set('No se pudo agregar la persona. Intente nuevamente.');
        },
      });
  }

  timbrar(persona: Persona): void {
    this.timbrandoId.set(persona.id);
    this.personaService.timbrar(persona.id).subscribe({
      next: (actualizada) => {
        this.timbrandoId.set(null);
        this.personas.update((lista) =>
          lista.map((p) => (p.id === actualizada.id ? actualizada : p))
        );
      },
      error: () => {
        this.timbrandoId.set(null);
      },
    });
  }

  toggleHistorial(id: number): void {
    this.expandida.update((actual) => (actual === id ? null : id));
  }

  estaDentro(persona: Persona): boolean {
    return persona.ultimoTipo === 'Entrada';
  }

  private resetFormulario(): void {
    this.documento = '';
    this.nombre = '';
    this.cargo = '';
  }

  cerrarSesion(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
