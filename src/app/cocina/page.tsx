"use client";

import { useOrdenes } from "@/hooks/useOrdenes";
import type { Orden } from "@/lib/type";

export default function CocinaPage() {
  const { data: ordenes, isLoading, error, refetch } = useOrdenes();

  if (isLoading) return <p>Cargando órdenes...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1>Cocina - Órdenes Pendientes</h1>
        <button
          type="button"
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Actualizar ahora
        </button>
      </div>

      <div className="grid gap-4">
        {ordenes?.map((orden: Orden) => (
          <OrdenCard key={orden.id} orden={orden} />
        ))}
      </div>
    </div>
  );
}

function OrdenCard({ orden }: { orden: Orden }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="font-bold mb-2">Orden #{orden.id}</h2>
      <p className="mb-2">Mesa: {orden.mesa}</p>
      <ul className="mb-2">
        {orden.items.map((item) => (
          <li key={item.id}>
            {item.cantidad} x {item.nombre} [${item.precio}]
          </li>
        ))}
      </ul>
      <p className="text-md text-gray-300">Mesero: {orden.mesero}</p>
      <p className="text-sm text-gray-500">Estado: {orden.estado}</p>
    </div>
  );
}
