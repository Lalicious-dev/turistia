import { useMutation } from "@tanstack/react-query";
import { fetchAIRecommendations } from "../lib/ai.api";
import { useState } from "react";

const SearchForm = ({ onResults }) => {
  const [tipo, setTipo] = useState("hoteles");
  const [ubicacion, setUbicacion] = useState("");
  const [presupuesto, setPresupuesto] = useState("");

  const { mutate, isPending, isError } = useMutation({
    mutationFn: fetchAIRecommendations,
    onSuccess: (data) => {
      onResults(data.resultados);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate({
      tipo,
      ubicacion,
      filtros: {
        presupuesto,
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card bg-base-200 p-6 space-y-4"
    >
      <h2 className="font-semibold text-lg">
        Encuentra recomendaciones con IA
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          className="select select-bordered"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="hoteles">Hoteles</option>
          <option value="restaurantes">Restaurantes</option>
          <option value="lugares">Lugares</option>
        </select>

        <input
          type="text"
          placeholder="Ubicación"
          className="input input-bordered"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Presupuesto (ej. medio)"
          className="input input-bordered"
          value={presupuesto}
          onChange={(e) => setPresupuesto(e.target.value)}
        />

        <button
          className="btn btn-primary"
          disabled={isPending}
        >
          {isPending ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {isError && (
        <p className="text-error text-sm">
          Error al obtener recomendaciones
        </p>
      )}
    </form>
  );
};

export default SearchForm;
