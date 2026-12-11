const PURCHASES_KEY = "purchases"; // define la clave usada en localStorage para las compras

/**
 * Convierte texto JSON en un dato sin lanzar errores.
 * @method safeParse
 * @param {string|null} raw - Texto JSON guardado en localStorage.
 * @param {*} fallback - Valor que se devuelve si el texto no es válido.
 * @return {*} Dato parseado o el valor por defecto.
 */
const safeParse = (raw, fallback) => { // convierte texto JSON en dato sin lanzar errores
    try { // intenta analizar el texto recibido
        return raw ? JSON.parse(raw) : fallback; // devuelve el JSON parseado o el valor por defecto si no hay texto
    } catch { // si el texto no es un JSON válido
        return fallback; // devuelve el valor por defecto
    } // cierra el bloque de error
}; // cierra la función

/**
 * Lee las compras guardadas en localStorage.
 * @method readPurchases
 * @return {Array} Lista de compras (vacía si no hay ninguna).
 */
export const readPurchases = () => // expone una función para leer las compras guardadas
    safeParse(localStorage.getItem(PURCHASES_KEY), []); // lee la clave y parsea con lista vacía por defecto

/**
 * Guarda la lista de compras en localStorage.
 * @method writePurchases
 * @param {Array} list - Lista de compras a guardar.
 * @return {void}
 */
const writePurchases = (list) => { // define la función que guarda la lista de compras
    localStorage.setItem(PURCHASES_KEY, JSON.stringify(list)); // guarda la lista convertida en JSON en localStorage
}; // cierra la función

/**
 * Genera un identificador único para cada compra.
 * @method genId
 * @return {string} Identificador único generado.
 */
const genId = () => (crypto?.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.floor(Math.random() * 1e6)}`); // genera un id único con UUID o con fecha y número aleatorio

/**
 * Agrega una compra nueva al historial.
 * @method addPurchase
 * @param {Object} data - Datos de la compra (cliente, items, subtotal, impuestos y total).
 * @return {Object} Compra creada con su id y fecha.
 */
export const addPurchase = (data) => { // agrega una compra nueva al historial
    const purchase = { // arma el objeto de la compra
        id: genId(), // asigna un id único
        createdAt: new Date().toISOString(), // guarda la fecha de creación en formato ISO
        ...data, // incluye los datos recibidos por parámetro
    }; // cierra el objeto
    const list = readPurchases(); // lee las compras ya guardadas
    list.unshift(purchase); // coloca la compra nueva al principio de la lista
    writePurchases(list); // guarda la lista actualizada en localStorage
    return purchase; // devuelve la compra creada
}; // cierra la función
