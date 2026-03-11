const base_url = "https://starwars-databank-server.vercel.app/api/v1";


export const getStarWarsData = async (endpoint) => {
    try {
        const response = await fetch(`${base_url}/${endpoint}?page=1&limit=10`);
        if (!response.ok) throw new Error("Error al cargar datos");
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error al obtener datos de Star Wars:", error);
        return [];
    }
};

export const getStarWarsDataDetalles = async (endpoint, id) => {
    try {
        const response = await fetch(`${base_url}/${endpoint}/${id}`);
        if (!response.ok) throw new Error("Error al cargar detalles");
        const data = await response.json();
        return data;
    } catch (error) {
        console.log("Error al obtener detalles", error);
        return null;
    }
};
