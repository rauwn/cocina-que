// hooks/useOrdenes.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ApiResponse, CrearOrdenDTO, Orden } from "@/lib/type";

export function useOrdenes() {
  return useQuery({
    queryKey: ["ordenes"],
    queryFn: async () => {
      const res = await fetch("/api/ordenes");
      if (!res.ok) throw new Error("Error fetching ordenes");
      const data: ApiResponse<Orden[]> = await res.json();
      return data.data ?? [];
    },
    refetchInterval: 10 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}

export function useCrearOrden() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (nuevaOrden: CrearOrdenDTO) => {
      // ✅ TIPAR AQUÍ
      const res = await fetch("/api/ordenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaOrden),
      });
      if (!res.ok) throw new Error("Error al crear orden");
      const data: ApiResponse<Orden> = await res.json();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ordenes"] });
    },
  });
}
