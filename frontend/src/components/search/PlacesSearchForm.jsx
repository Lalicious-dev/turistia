import { useState } from "react";

const PlaceSearchForm = ({ onSearch,isPending }) => {
  const [filters, setFilters] = useState({
    tipoLugar: "",
    duracion: "",
    presupuesto: "",
    zona: "",
    recomendadoPara: "",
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

      <select name="tipoLugar" className="select select-bordered" 
      onChange={handleChange} 
      disabled={isPending} 
      required
      
      >
        <option value="" disabled selected>Tipo de lugar</option>
        <option value="playa">Playa</option>
        <option value="cultural">Cultural</option>
        <option value="natural">Naturaleza</option>
        <option value="aventura">Aventura</option>
      </select>

      <select name="duracion" className="select select-bordered" onChange={handleChange}  disabled={isPending} required>
        <option value="" disabled selected>Duración</option>
        <option value="corta">Corta (1–2 hrs)</option>
        <option value="media">Media (medio día)</option>
        <option value="completa">Todo el día</option>
      </select>

      <select name="presupuesto" className="select select-bordered" onChange={handleChange}  disabled={isPending} required>
        <option value="" disabled selected>Presupuesto</option>
        <option value="bajo">Bajo</option>
        <option value="medio">Medio</option>
        <option value="alto">Alto</option>
      </select>

      <select name="zona" className="select select-bordered" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Zona</option>
        <option value="centro">Centro</option>
        <option value="playa">Playa</option>
        <option value="alrededores">Alrededores</option>
      </select>

      <select name="recomendadoPara" className="select select-bordered md:col-span-2" onChange={handleChange} disabled={isPending} required>
        <option value="" disabled selected>Recomendado para</option>
        <option value="familia">Familia</option>
        <option value="parejas">Parejas</option>
        <option value="amigos">Amigos</option>
      </select>

      <button 
      className="btn btn-primary md:col-span-2"
      disabled={isPending} >
        {isPending ? "Buscando..." : "Buscar lugares"}
      </button>
    </form>
  );
};

export default PlaceSearchForm;
