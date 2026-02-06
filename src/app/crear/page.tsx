"use client";

import { useState } from "react";
import { useCrearOrden } from "@/hooks/useOrdenes";
import type { CrearOrdenDTO } from "@/lib/type";

const itemsAlazar = [
  { nombre: "Pizza", cantidad: 1, precio: 12.5, notas: "" },
  { nombre: "Coca Cola", cantidad: 2, precio: 2.5, notas: "" },
  { nombre: "Ensalada", cantidad: 1, precio: 8.0, notas: "" },
  { nombre: "Pasta", cantidad: 1, precio: 10.0, notas: "" },
  { nombre: "Agua", cantidad: 1, precio: 1.5, notas: "" },
  { nombre: "Hamburguesa", cantidad: 1, precio: 11.0, notas: "" },
];

export default function FormularioVentas() {
  const crearOrden = useCrearOrden();
  const [mesa, setMesa] = useState("");
  const [mesero, setMesero] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // escoger 2 items al azar
    const randomitem =
      itemsAlazar[Math.floor(Math.random() * itemsAlazar.length)];
    const randomitem2 =
      itemsAlazar[Math.floor(Math.random() * itemsAlazar.length)];

    const nuevaOrden: CrearOrdenDTO = {
      mesa: Number(mesa), // ✅ Fix parseInt
      mesero,
      items: [randomitem, randomitem2], // Agregamos items al azar
    };

    crearOrden.mutate(nuevaOrden, {
      // ✅ Ahora acepta CrearOrdenDTO
      onSuccess: (data) => {
        console.log("Orden creada:", data);
        alert("¡Orden creada exitosamente!");
        setMesa("");
        setMesero("");
      },
      onError: (error) => {
        alert(`Error: ${error.message}`);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md">
      <h2 className="text-2xl font-bold mb-4">Nueva Orden</h2>

      <div className="mb-4">
        <label htmlFor="mesa" className="block mb-2">
          Mesa
        </label>
        <input
          id="mesa"
          type="number"
          value={mesa}
          onChange={(e) => setMesa(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="mesero" className="block mb-2">
          Mesero
        </label>
        <input
          id="mesero"
          type="text"
          value={mesero}
          onChange={(e) => setMesero(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />
      </div>

      <button
        type="submit"
        disabled={crearOrden.isPending}
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {crearOrden.isPending ? "Creando..." : "Crear Orden"}
      </button>

      {crearOrden.isError && (
        <p className="text-red-500 mt-2">Error: {crearOrden.error.message}</p>
      )}
    </form>
  );
}
