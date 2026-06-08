import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import {EleccionService} from  './services/eleccion.service';
import {ResultadoEleccion} from './models/candidato.model'
/** Circunferencia del círculo SVG (r = 95): 2π × 95 ≈ 596.9 */
const CIRCUNFERENCIA = 2 * Math.PI * 95;

/** Colores por código de agrupación política */
const COLORES: Record<number, string> = {
  10: '#1E7A3C', // Juntos por el Perú (verde)
  8:  '#E85C1A', // Fuerza Popular (naranja)
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly eleccionService = inject(EleccionService);

  resultado = signal<ResultadoEleccion | null>(null);
  loading   = signal(true);
  error     = signal<string | null>(null);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading.set(true);
    this.error.set(null);

    this.eleccionService.getResultados().subscribe({
      next: (data) => {
        this.resultado.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set(
          'No se pudo conectar con el API de la ONPE. ' +
          'Revisa la configuración del proxy (proxy.conf.json) o la conexión.'
        );
        this.loading.set(false);
      },
    });
  }

  // ── Helpers para el template ─────────────────────────────

  /** Calcula el stroke-dasharray para el arco SVG */
  arcDash(porcentaje: number): string {
    const largo = (porcentaje / 100) * CIRCUNFERENCIA;
    return `${largo} ${CIRCUNFERENCIA}`;
  }

  /**
   * stroke-dashoffset = 0 porque el SVG ya está rotado -90° en CSS,
   * así el arco arranca desde la parte superior.
   */
  arcOffset(_porcentaje: number): string {
    return '0';
  }

  /** Devuelve las iniciales del candidato (ej: "SAN" → "RS") */
  iniciales(nombre: string): string {
    return nombre
      .split(' ')
      .slice(0, 2)
      .map((p) => p[0])
      .join('');
  }

  /** Color del avatar según la agrupación */
  avatarColor(codigo: number): string {
    return COLORES[codigo] ?? '#555';
  }

  /** Sigla del partido (primeras letras de cada palabra significativa) */
  siglaPartido(nombre: string): string {
    const stopWords = new Set(['POR', 'EL', 'LA', 'DE', 'DEL', 'Y']);
    return nombre
      .split(' ')
      .filter((p) => !stopWords.has(p))
      .map((p) => p[0])
      .join('')
      .slice(0, 3);
  }

  /** Primer nombre del candidato */
  primerNombre(nombreCompleto: string): string {
    return nombreCompleto.split(' ')[0];
  }
}
