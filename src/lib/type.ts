export type EstadoOrden = 'pendiente' | 'en_preparacion' | 'listo' | 'entregado';

export interface ItemOrden {
  id: number;
  nombre: string;
  cantidad: number;
  precio: number;
  notas?: string;
}

export interface Orden {
  id: number;
  numeroOrden: string;
  mesa: number;
  mesero: string;
  estado: EstadoOrden;
  items: ItemOrden[];
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface CrearOrdenDTO {
  mesa: number;
  mesero: string;
  items: Omit<ItemOrden, 'id'>[];
}

export interface ActualizarEstadoDTO {
  estado: EstadoOrden;
}

export interface FiltrosOrdenes {
  estado?: EstadoOrden;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
  message?: string;
}