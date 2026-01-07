import RecommendationCard from "../cards/RecommendationCard";


const RecommendationsGrid = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center opacity-70">
        No hay resultados aún. Realiza una búsqueda.
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item, index) => (
        <RecommendationCard key={index} item={item} />
      ))}
    </div>
  );
};

export default RecommendationsGrid;

