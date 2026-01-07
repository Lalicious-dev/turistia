import { useEffect, useState } from "react";
import { MapPinIcon } from "lucide-react";

const RecommendationCard = ({ item }) => {
  const [open, setOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mapSrc, setMapSrc] = useState(null);

  /* Fallback visual si algo falla */
  const getPlaceholderImage = () => {
    const text = encodeURIComponent(item.nombre?.slice(0, 20) || "Lugar");
    return `https://placehold.co/800x500/1e293b/ffffff?text=${text}`;
  };

  /* Keywords reales  */
  const getImageUrl = () => {
    const keywords = item.imagenUrl;

    // lock estable por lugar (no aleatorio)
    const lock = encodeURIComponent(item.nombre);

    return `https://loremflickr.com/800/500/${keywords}/all?lock=${lock}`;
  };



  const imageUrl = getImageUrl();
  useEffect(() => {
    if (open) {
      setMapSrc(null);

      const timeout = setTimeout(() => {
        setMapSrc(
          `https://maps.google.com/maps?q=${encodeURIComponent(
            item.nombre + " " + item.ubicacion
          )}&z=15&output=embed`
        );
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [open, item]);

  return (
    <>
      {/* CARD */}
      <div
        className="card bg-base-100 shadow hover:shadow-xl transition-all cursor-pointer border border-base-200"
        onClick={() => setOpen(true)}
      >
        <figure className="relative h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={item.nombre}
            className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"
              }`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              e.currentTarget.src = getPlaceholderImage();
              e.currentTarget.onerror = null;
            }}
          />

          {!imageLoaded && (
            <div className="absolute inset-0 bg-base-200 animate-pulse" />
          )}
        </figure>

        <div className="card-body space-y-3">
          <h3 className="card-title text-lg">{item.nombre}</h3>

          <p className="text-sm opacity-80 line-clamp-3 leading-relaxed">
            {item.descripcion}
          </p>

          <div className="flex items-center text-xs opacity-70">
            <MapPinIcon className="size-4 mr-1 text-primary" />
            {item.ubicacion}
          </div>

          <span className="badge badge-primary badge-outline w-fit">
            {item.precio}
          </span>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-3xl p-0 relative">
            <div className="max-h-[90vh]  rounded-2xl">
              <div className="h-64 sm:h-80">
                <img
                  src={imageUrl}
                  alt={item.nombre}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <h3 className="font-bold text-2xl sm:text-3xl">
                  {item.nombre}
                </h3>

                <p className="leading-relaxed opacity-90">
                  {item.descripcion}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm opacity-70">
                    <MapPinIcon className="size-4 text-primary" />
                    {item.ubicacion}
                  </div>

                  {/* MODAL SECTION - MAPA */}
                  <div className="rounded-xl overflow-hidden border h-72">
                    {mapSrc ? (
                      <iframe
                        title="map"
                        src={mapSrc}
                        className="w-full h-full border-0"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full animate-pulse text-sm opacity-60">
                        Cargando mapa…
                      </div>
                    )}
                  </div>

                </div>

                {/* BOTÓN CORREGIDO */}
                {/* BOTÓN DE MAPS */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      item.nombre + " " + item.ubicacion
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary flex-1"
                  >
                    Abrir en Google Maps
                  </a>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setOpen(false)}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="modal-backdrop bg-black/50"
            onClick={() => setOpen(false)}
          />
        </dialog>
      )}
    </>
  );
};

export default RecommendationCard;
