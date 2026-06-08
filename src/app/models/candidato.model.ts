export interface Candidato {
  nombreAgrupacionPolitica: string;
  codigoAgrupacionPolitica: number;
  nombreCandidato: string;
  dniCandidato: string;
  totalVotosValidos: number;
  porcentajeVotosValidos: number;
  porcentajeVotosEmitidos: number;
}

export interface EleccionResponse {
  success: boolean;
  message: string;
  data: Candidato[];
}

export interface ResultadoEleccion {
  ganador: Candidato;
  perdedor: Candidato;
  diferenciaPorcentaje: number;
  diferenciaVotos: number;
}
