// app/api/ordenes/route.ts

import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type {
  ApiResponse,
  CrearOrdenDTO,
  EstadoOrden,
  Orden,
} from "@/lib/type";

// GET - Obtener todas las órdenes o filtradas
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const estado = searchParams.get("estado") as EstadoOrden | null;

    const filtros = estado ? { estado } : {};
    const ordenes = await db.getOrdenes(filtros);

    const response: ApiResponse<Orden[]> = {
      success: true,
      data: ordenes,
      count: ordenes.length,
    };

    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: "Error al obtener órdenes",
      message: error instanceof Error ? error.message : "Error desconocido",
    };

    return NextResponse.json(response, { status: 500 });
  }
}

// POST - Crear nueva orden
export async function POST(request: NextRequest) {
  try {
    const body: CrearOrdenDTO = await request.json();

    // Validación
    if (!body.mesa || !body.mesero || !body.items || body.items.length === 0) {
      const response: ApiResponse<never> = {
        success: false,
        error: "Datos incompletos. Se requiere: mesa, mesero, items",
      };

      return NextResponse.json(response, { status: 400 });
    }

    // Validar que items tenga la estructura correcta
    for (const item of body.items) {
      if (!item.nombre || !item.cantidad || !item.precio) {
        const response: ApiResponse<never> = {
          success: false,
          error: "Cada item debe tener: nombre, cantidad, precio",
        };

        return NextResponse.json(response, { status: 400 });
      }
    }

    const nuevaOrden = await db.crearOrden(body);

    const response: ApiResponse<Orden> = {
      success: true,
      data: nuevaOrden,
      message: "Orden creada exitosamente",
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: "Error al crear orden",
      message: error instanceof Error ? error.message : "Error desconocido",
    };

    return NextResponse.json(response, { status: 500 });
  }
}
