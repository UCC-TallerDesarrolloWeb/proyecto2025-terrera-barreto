import db from "@/data/db.json"; // importa el catálogo para relacionar cada producto con su archivo de imagen

// Carga todas las imágenes del catálogo como URLs públicas.
const productImages = import.meta.glob("/src/assets/imagenes/*", { // busca todas las imágenes de la carpeta imagenes
    eager: true, // carga las imágenes de inmediato
    query: "?url", // pide la URL pública de cada archivo
    import: "default", // toma la exportación por defecto de cada imagen
}); // cierra la configuración del glob

// Arma un mapa de nombre de producto a nombre de archivo.
const imageByProductName = db.products.reduce((map, product) => { // recorre los productos del catálogo
    map[product.name] = product.image; // guarda el archivo de imagen de cada producto
    return map; // devuelve el mapa acumulado
}, {}); // cierra el mapa con un objeto vacío inicial

/**
 * Devuelve la URL pública de una imagen por su nombre de archivo.
 * @method imageUrl
 * @param {string} fileName - Nombre del archivo de imagen o una URL ya resuelta.
 * @return {string} URL pública de la imagen.
 */
export const imageUrl = (fileName) => { // resuelve la URL de una imagen
    if (!fileName) return ""; // devuelve vacío si no hay nombre de archivo
    if (fileName.startsWith("http")) return fileName; // respeta las URLs absolutas externas
    if (fileName.startsWith("/")) { // si ya es una ruta guardada previamente
        return fileName.replace("/images/", "/imagenes/"); // corrige la carpeta vieja "images" por "imagenes"
    } // cierra la comprobación de ruta
    return productImages["/src/assets/imagenes/" + fileName] || ""; // busca y devuelve la URL de la imagen por su archivo
}; // cierra la función imageUrl

/**
 * Devuelve la URL de la imagen de un producto por su nombre.
 * @method imageUrlByName
 * @param {string} productName - Nombre del producto.
 * @return {string} URL pública de la imagen del producto.
 */
export const imageUrlByName = (productName) => // resuelve la imagen usando el nombre del producto
    imageUrl(imageByProductName[productName]); // busca el archivo del producto y devuelve su URL
