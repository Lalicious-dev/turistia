import { useState } from "react";
import RestaurantSearchForm from "../search/RestaurantSearchForm";
import RecommendationsGrid from "../grid/RecommendationsGrid";
import { fetchAIRecommendations } from "../../lib/ai.api";

const RestaurantsTab = ({ ubicacion, setIsSearching }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters) => {
    try {
      setLoading(true);
      setIsSearching(true);
      const response = await fetchAIRecommendations({
        tipo: "restaurante",
        ubicacion,
        filtros: filters,
      });

      setResults(response.resultados || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setIsSearching(false);
    }
  };

  return (
    <div className="card bg-base-200 p-6 space-y-6">
      <h2 className="text-xl font-semibold">Restaurantes</h2>

      <RestaurantSearchForm onSearch={handleSearch} isPending={loading}/>

      

      {!loading && <RecommendationsGrid data={results} />}
    </div>
  );
};

export default RestaurantsTab;
