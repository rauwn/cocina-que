// lib/db.ts

import type { CrearOrdenDTO, EstadoOrden, FiltrosOrdenes, Orden } from "./type";

let ordenes: Orden[] = [
  {
    id: 1,
    numeroOrden: 'ORD-001',
    mesa: 5,
    mesero: 'Juan Pérez',
    estado: 'pendiente',
    items: [
      {
        id: 1,
        nombre: 'Pizza Margarita',
        cantidad: 2,
        precio: 12.50,
        notas: 'Sin cebolla'
      },
      {
        id: 2,
        nombre: 'Coca Cola',
        cantidad: 2,
        precio: 2.50,
        notas: ''
      }
    ],
    total: 30.00,
    createdAt: new Date('2024-02-05T10:30:00').toISOString(),
    updatedAt: new Date('2024-02-05T10:30:00').toISOString(),
  },
  {
    id: 2,
    numeroOrden: 'ORD-002',
    mesa: 3,
    mesero: 'María González',
    estado: 'en_preparacion',
    items: [
      {
        id: 3,
        nombre: 'Hamburguesa Clásica',
        cantidad: 1,
        precio: 10.00,
        notas: 'Término medio'
      },
      {
        id: 4,
        nombre: 'Papas Fritas',
        cantidad: 1,
        precio: 4.50,
        notas: 'Extra crujientes'
      }
    ],
    total: 14.50,
    createdAt: new Date('2024-02-05T10:45:00').toISOString(),
    updatedAt: new Date('2024-02-05T10:50:00').toISOString(),
  },
  {
    id: 3,
    numeroOrden: 'ORD-003',
    mesa: 8,
    mesero: 'Carlos Ruiz',
    estado: 'pendiente',
    items: [
      {
        id: 5,
        nombre: 'Tacos al Pastor',
        cantidad: 3,
        precio: 3.50,
        notas: 'Picante'
      },
      {
        id: 6,
        nombre: 'Agua de Horchata',
        cantidad: 1,
        precio: 3.00,
        notas: ''
      }
    ],
    total: 13.50,
    createdAt: new Date('2024-02-05T11:00:00').toISOString(),
    updatedAt: new Date('2024-02-05T11:00:00').toISOString(),
  },
];

let nextId = 4;
let nextOrdenNumero = 4;
let nextItemId = 7;

// Helper para simular delay de red
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const db = {
  // Obtener todas las órdenes
  getOrdenes: async (filtros: FiltrosOrdenes = {}): Promise<Orden[]> => {
    await delay(300);
    
    let resultado = [...ordenes];
    
    if (filtros.estado) {
      resultado = resultado.filter(o => o.estado === filtros.estado);
    }
    
    resultado.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return resultado;
  },

  // Obtener orden por ID
  getOrdenById: async (id: number): Promise<Orden | null> => {
    await delay(200);
    return ordenes.find(o => o.id === id) || null;
  },

  // Crear nueva orden
  crearOrden: async (nuevaOrden: CrearOrdenDTO): Promise<Orden> => {
    await delay(400);
    
    const itemsConId = nuevaOrden.items.map(item => ({
      ...item,
      id: nextItemId++
    }));
    
    const total = itemsConId.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    const orden: Orden = {
      id: nextId++,
      numeroOrden: `ORD-${String(nextOrdenNumero++).padStart(3, '0')}`,
      mesa: nuevaOrden.mesa,
      mesero: nuevaOrden.mesero,
      estado: 'pendiente',
      items: itemsConId,
      total: Math.round(total * 100) / 100, // Redondear a 2 decimales
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    ordenes.push(orden);
    return orden;
  },

  // Actualizar estado de orden
  actualizarEstado: async (id: number, nuevoEstado: EstadoOrden): Promise<Orden | null> => {
    await delay(300);
    
    const index = ordenes.findIndex(o => o.id === id);
    if (index === -1) return null;
    
    ordenes[index] = {
      ...ordenes[index],
      estado: nuevoEstado,
      updatedAt: new Date().toISOString(),
    };
    
    return ordenes[index];
  },

  // Eliminar orden
  eliminarOrden: async (id: number): Promise<boolean> => {
    await delay(300);
    
    const index = ordenes.findIndex(o => o.id === id);
    if (index === -1) return false;
    
    ordenes.splice(index, 1);
    return true;
  },
};