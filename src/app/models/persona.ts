export type TipoMarcacion = 'Entrada' | 'Salida';

export interface Marcacion {
  id: number;
  tipo: TipoMarcacion;
  fechaHora: string;
}

export interface Persona {
  id: number;
  documento: string;
  nombre: string;
  cargo: string;
  totalMarcaciones: number;
  ultimoTipo: TipoMarcacion | null;
  ultimaMarcacion: string | null;
  marcaciones: Marcacion[];
}

export interface CrearPersona {
  documento: string;
  nombre: string;
  cargo: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
}
