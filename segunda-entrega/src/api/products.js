const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000"; // toma la URL de la API del entorno o usa localhost por defecto

export const fetchProducts = async () => { // define una función asíncrona para obtener los productos
    const res = await fetch(`${API_BASE}/products`); // pide los productos al endpoint /products
    if (!res.ok) throw new Error("No se pudo cargar el menú"); // lanza un error si la respuesta no fue correcta
    return res.json(); // convierte la respuesta en JSON y la devuelve
}; // cierra la función
