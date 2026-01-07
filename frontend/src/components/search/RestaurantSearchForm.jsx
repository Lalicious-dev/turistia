import { useState } from "react";

const RestaurantSearchForm = ({ onSearch, isPending }) => {
  const [filters, setFilters] = useState({
    presupuesto: "",
    tipoComida: "",
    ambiente: "",
    zona: "",
    horario: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isPending) onSearch(filters);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">

      <select name="presupuesto" className="select select-bordered" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Presupuesto</option>
        <option value="bajo">Bajo</option>
        <option value="medio">Medio</option>
        <option value="alto">Alto</option>
      </select>

      <select name="tipoComida" className="select select-bordered" onChange={handleChange} disabled={isPending} required>
        <option value="" disable selected>Tipo de comida</option>
        <option value="mexicana">Mexicana</option>
        <option value="mariscos">Mariscos</option>
        <option value="italiana">Italiana</option>
        <option value="asiatica">Asiática</option>
        <option value="internacional">Internacional</option>
      </select>

      <select name="ambiente" className="select select-bordered" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Ambiente</option>
        <option value="familiar">Familiar</option>
        <option value="romantico">Romántico</option>
        <option value="casual">Casual</option>
      </select>

      <select name="zona" className="select select-bordered" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Zona</option>
        <option value="zona hotelera">Zona Hotelera</option>
        <option value="centro">Centro</option>
        <option value="playa">Playa</option>
      </select>

      <select name="horario" className="select select-bordered md:col-span-2" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Horario</option>
        <option value="desayuno">Desayuno</option>
        <option value="comida">Comida</option>
        <option value="cena">Cena</option>
      </select>

      <button
        className="btn btn-primary md:col-span-2"
        disabled={isPending} // bloquea botón mientras se busca
      >
        {isPending ? "Buscando..." : "Buscar restaurantes"}
      </button>
    </form>
  );
};

export default RestaurantSearchForm;
