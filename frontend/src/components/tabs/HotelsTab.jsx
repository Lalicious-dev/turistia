import { useState } from "react";
import HotelSearchForm from "../search/HotelSearchForm";
import RecommendationsGrid from "../grid/RecommendationsGrid";
import { fetchAIRecommendations } from "../../lib/ai.api";
const HotelsTab = ({ ubicacion,setIsSearching }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters) => {
   try {
      setLoading(true);
      setIsSearching(true); // 🔥 BLOQUEA TABS

      const response = await fetchAIRecommendations({
        tipo: "hotel",
        ubicacion,
        filtros: filters,
      });

      setResults(response.resultados || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setIsSearching(false); // 🔥 LIBERA TABS
    }
  };

  return (
    <div className="card bg-base-200 p-6 space-y-6">
      <h2 className="text-xl font-semibold">Hoteles</h2>

      <HotelSearchForm onSearch={handleSearch} isPending={loading} />

      

      {!loading && <RecommendationsGrid data={results} />}
    </div>
  );
};

export default HotelsTab;
