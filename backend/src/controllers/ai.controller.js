import { genAI } from "../config/gemini.js";

export async function chatAI(req, res) {
    try {
        const { tipo, ubicacion, filtros = {} } = req.body;

        if (!tipo || !ubicacion) {
            return res.status(400).json({ message: "Tipo y ubicación son obligatorios" });
        }

        // 1. Definimos el modelo pero con responseMimeType para forzar JSON
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            generationConfig: {
                temperature: 0.6,
                maxOutputTokens: 10000,
                responseMimeType: "application/json", // Esto obliga a Gemini a dar JSON puro
            },
        });

        // 2. Prompt simplificado (ya no necesitas decirle "no markdown")
        // En tu controlador chatAI, actualiza el prompt:
        const prompt = `
    Actúa como un experto guía turístico.
    Genera 6 recomendaciones de ${tipo} en ${ubicacion}.
    Contexto adicional: ${JSON.stringify(filtros)}

    Usa estrictamente este esquema:
    [
      {
        "nombre": "Nombre del lugar",
        "descripcion": "Descripción atractiva de 1 párrafo super corto",
        "ubicacion": "Dirección exacta",
        "zona": "Barrio o sector",
        "precio": "Rango de precio aproximado super corto en 14 caracteres en moneda de México ej($1000-$1500 MXN)",
        "imagenUrl": "3 palabras en ingles separadas por comas en inglés: resort,pool,cancun" 
      }
    ]
      NOTA: las tres palabras para imagenUrl deben ser dos iguales pero solo una palabra diferente para cada lugar, sin dejar de lado que tengan que ver con este
`;

        const result = await model.generateContent(prompt);
        const rawText = result.response.text();

        // 3. Ya no necesitas sanitize ni regex complicados, Gemini enviará el array directo
        const data = JSON.parse(rawText);

        return res.status(200).json({
            tipo,
            resultados: data
        });

    } catch (error) {
        console.error("Error Gemini:", error.message);
        res.status(500).json({
            message: "Error al obtener recomendaciones de la IA",
            error: error.message
        });
    }
}