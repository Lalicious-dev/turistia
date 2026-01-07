import { useState } from "react";
import HotelsTab from "../components/tabs/HotelsTab";
import RestaurantsTab from "../components/tabs/RestaurantsTab";
import PlacesTab from "../components/tabs/PlacesTab";
import { Hotel, LandPlot, MapPinIcon, Utensils } from "lucide-react";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState("hotel");
  const [ubicacion, setUbicacion] = useState("Cancún");
  const [isSearching, setIsSearching] = useState(false);
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-6">

        <h1 className="text-3xl font-bold">Explora tu destino</h1>

        {/* 📍 UBICACIÓN GLOBAL */}
        <div className="max-w-sm">
          <input
            type="text"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
            placeholder="¿A dónde viajas?"
            className="input input-bordered w-full"
          />
        </div>

        {/* TABS */}
        <div className="tabs tabs-boxed w-fit">
          <button
            className={`tab ${activeTab === "hotel" ? "tab-active" : ""} 
      ${isSearching ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isSearching}
            onClick={() => setActiveTab("hotel")}
          >
            <Hotel className="size-4 mr-1" /> Hoteles
          </button>

          <button
            className={`tab ${activeTab === "restaurant" ? "tab-active" : ""} 
      ${isSearching ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isSearching}
            onClick={() => setActiveTab("restaurant")}
          >
            <Utensils className="size-4 mr-1" /> Restaurantes
          </button>

          <button
            className={`tab ${activeTab === "place" ? "tab-active" : ""} 
      ${isSearching ? "opacity-50 cursor-not-allowed" : ""}`}
            disabled={isSearching}
            onClick={() => setActiveTab("place")}
          >
            <LandPlot className="size-4 mr-1" /> Lugares
          </button>
        </div>

        {/* CONTENIDO */}
        <div>
          {activeTab === "hotel" && (
            <HotelsTab
              ubicacion={ubicacion}
              setIsSearching={setIsSearching}
            />
          )}

          {activeTab === "restaurant" && (
            <RestaurantsTab
              ubicacion={ubicacion}
              setIsSearching={setIsSearching}
            />
          )}

          {activeTab === "place" && (
            <PlacesTab
              ubicacion={ubicacion}
              setIsSearching={setIsSearching}
            />
          )}

        </div>

      </div>
    </div>
  );
};

export default HomePage;
