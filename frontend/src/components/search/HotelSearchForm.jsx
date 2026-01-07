import { Wallet } from "lucide-react";
import { useState } from "react";

const HotelSearchForm = ({ onSearch, isPending }) => {
  const [filters, setFilters] = useState({
    presupuesto: "",
    duracion: "",
    tipoCama: "",
    zona: "",
    tipoHotel: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isPending) onSearch(filters); // bloquear submit si ya está pending
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      
      <select
        name="presupuesto"
        className="select select-bordered"
        onChange={handleChange}
        disabled={isPending} // deshabilitado si pending
        required
      >
        <option value="" disabled selected>Presupuesto</option>
        <option value="bajo">Bajo</option>
        <option value="medio">Medio</option>
        <option value="alto">Alto</option>
      </select>

      <select
        name="duracion"
        className="select select-bordered"
        onChange={handleChange}
        disabled={isPending}
        required
      >
        <option value="" disabled selected>Duración estancia</option>
        <option value="1 noche">1 noche</option>
        <option value="3 noches">3 noches</option>
        <option value="1 semana">1 semana</option>
      </select>

      <select
        name="tipoCama"
        className="select select-bordered"
        onChange={handleChange}
        disabled={isPending}
        required
      >
        <option value="" disabled selected>Tipo de cama</option>
        <option value="individual">Individual</option>
        <option value="queen">Queen</option>
        <option value="king">King</option>
      </select>

      <select
        name="zona"
        className="select select-bordered"
        onChange={handleChange}
        disabled={isPending}
        required
      >
        <option value="" disabled selected>Zona</option>
        <option value="zona hotelera">Zona Hotelera</option>
        <option value="centro">Centro</option>
        <option value="playa">Playa</option>
      </select>

      <select
        name="tipoHotel"
        className="select select-bordered md:col-span-2"
        onChange={handleChange}
        disabled={isPending}
        required
      >
        <option value="" disabled selected>Tipo de hotel</option>
        <option value="familiar">Familiar</option>
        <option value="parejas">Parejas</option>
        <option value="adultos">Solo adultos</option>
      </select>

      <button
        className="btn btn-primary md:col-span-2"
        disabled={isPending} // bloquea botón mientras se busca
      >
        {isPending ? "Buscando..." : "Buscar hoteles"}
      </button>
    </form>
  );
};

export default HotelSearchForm;
