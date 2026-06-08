import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Candidato, EleccionResponse, ResultadoEleccion } from '../models/candidato.model';

@Injectable({ providedIn: 'root' })
export class EleccionService {
  private readonly http = inject(HttpClient);

  /**
   * El API de la ONPE bloquea CORS desde el navegador.
   * En desarrollo, el proxy reescribe /api/* → https://resultadosegundavuelta.onpe.gob.pe/*
   * Ver proxy.conf.json en la raíz del proyecto.
   * En producción, necesitas un backend propio que actúe como proxy.
   */
  private readonly API_URL =
    '/api/presentacion-backend/resumen-general/participantes?idEleccion=10&tipoFiltro=eleccion';

  private readonly headers = new HttpHeaders({
    accept: '*/*',
    'accept-language': 'es-419,es;q=0.6',
    'content-type': 'application/json',
    referer: 'https://resultadosegundavuelta.onpe.gob.pe/main/resumen',
    'user-agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  });

  getResultados(): Observable<ResultadoEleccion> {
    return this.http
      .get<EleccionResponse>(this.API_URL, { headers: this.headers })
      .pipe(map((res) => this.procesarResultados(res.data)));
  }

  private procesarResultados(candidatos: Candidato[]): ResultadoEleccion {
    const ordenados = [...candidatos].sort(
      (a, b) => b.porcentajeVotosValidos - a.porcentajeVotosValidos
    );

    const ganador = ordenados[0];
    const perdedor = ordenados[1];

    return {
      ganador,
      perdedor,
      diferenciaPorcentaje: parseFloat(
        (ganador.porcentajeVotosValidos - perdedor.porcentajeVotosValidos).toFixed(3)
      ),
      diferenciaVotos: ganador.totalVotosValidos - perdedor.totalVotosValidos,
    };
  }
}
