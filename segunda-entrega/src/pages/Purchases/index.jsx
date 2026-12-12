import { useEffect, useMemo, useState } from "react"; // Importa los hooks useEffect, useMemo y useState de React.
import { readPurchases } from "@/utils/purchasesStorage"; // Importa la función que lee las compras guardadas.
import { imageUrl, imageUrlByName } from "@utils/productImages"; // Importa las funciones que resuelven las imágenes del catálogo.

/**
 * Página que muestra el historial de compras guardadas.
 * @method Purchases
 * @return {JSX.Element} Historial de compras.
 */
const Purchases = () => { // Componente que muestra el historial de compras.
    const [purchases, setPurchases] = useState([]); // Estado con la lista de compras leídas del almacenamiento.

    useEffect(() => { // Al montar, carga las compras y escucha cambios desde otras pestañas.
        setPurchases(readPurchases()); // Lee las compras guardadas y las pone en el estado.
        /**
         * Sincroniza la lista de compras cuando cambia desde otra pestaña.
         * @method onStorage
         * @param {StorageEvent} e - Evento de cambio en el almacenamiento.
         * @return {void}
         */
        const onStorage = (e) => { // Manejador del evento "storage" de otras pestañas.
            if (e.key === "purchases") { // Sólo reacciona cuando cambia la clave de compras.
                setPurchases(readPurchases()); // Vuelve a leer el almacenamiento y actualiza la lista.
            } // Cierra el condicional de la clave.
        }; // Cierra el manejador onStorage.
        window.addEventListener("storage", onStorage); // Suscribe el manejador para sincronizar entre pestañas.
        return () => window.removeEventListener("storage", onStorage); // Quita el manejador al desmontar.
    }, []); // Arreglo vacío: el efecto se ejecuta una sola vez al montar.

    const content = useMemo(() => { // Memoiza el contenido del historial según las compras.
        if (!purchases.length) { // Si no hay compras guardadas:
            return <div className="purchases__empty">No tenés compras aún.</div>; // Devuelve el mensaje de historial vacío.
        } // Cierra el condicional de lista vacía.

        return ( // Devuelve la grilla con una tarjeta por compra.
            // Contenedor de la grilla de compras.
            <div className="purchases__grid">
                {/* Recorre cada compra guardada. */}
                {purchases.map((p) => {
                    const created = new Date(p.createdAt); // Convierte la fecha guardada en un objeto Date.
                    const dateText = created.toLocaleString("es-AR", { // Formatea la fecha en español de Argentina.
                        dateStyle: "medium", // Estilo medio para la parte de fecha.
                        timeStyle: "short", // Estilo corto para la parte de hora.
                    }); // Cierra las opciones de formato de fecha.

                    return ( // Devuelve una tarjeta con el detalle de la compra.
                        // Tarjeta individual; la clave es el id de la compra.
                        <article className="purchase-card" key={p.id}>
                            {/* Encabezado con número de compra, fecha y total. */}
                            <header className="purchase-card__header">
                                {/* Bloque con el identificador y la fecha. */}
                                <div>
                                    {/* Número de compra: primeros 8 caracteres del id en mayúsculas. */}
                                    <h4>Compra #{p.id.slice(0, 8).toUpperCase()}</h4>
                                    {/* Fecha y hora ya formateadas. */}
                                    <span>{dateText}</span>
                                </div>
                                {/* Cierra el bloque de identificación. */}
                                {/* Bloque con el importe total. */}
                                <div>
                                    {/* Etiqueta del importe. */}
                                    <span>Total</span>
                                    {/* Valor total con signo de pesos. */}
                                    <h4>${p.total}</h4>
                                </div>
                                {/* Cierra el bloque del total. */}
                            </header>
                            {/* Cierra el encabezado de la compra. */}

                            {/* Datos del cliente y del método de pago. */}
                            <div className="purchase-card__meta">
                                {/* Nombre del comprador. */}
                                <small>Nombre: {p.name}</small>
                                {/* Dirección de entrega. */}
                                <small>Dirección: {p.address}</small>
                                {/* Método de pago legible: efectivo o débito/crédito. */}
                                <small>Pago: {p.payment === "cash" ? "Efectivo" : "Débito/Crédito"}</small>
                            </div>
                            {/* Cierra los datos del cliente. */}

                            {/* Lista de los productos comprados. */}
                            <div className="purchase-card__items">
                                {/* Recorre cada item de esta compra. */}
                                {p.items.map((it, idx) => (
                                    // Fila del producto; la clave combina ids, talle e índice.
                                    <div className="purchase-card__item" key={`${p.id}-${it.id}-${it.size}-${idx}`}>
                                        {/* Miniatura del producto con texto alternativo. */}
                                        <img className="purchase-card__thumb" src={imageUrlByName(it.name) || imageUrl(it.image)} alt={it.name} />
                                        {/* Nombre, talle y cantidad del producto. */}
                                        <div className="purchase-card__item-info">
                                            {/* Nombre del producto. */}
                                            <strong>{it.name}</strong>
                                            {/* Contenedor del talle y la cantidad. */}
                                            <span>
                                                {/* Texto con el talle y la cantidad comprada. */}
                                                Tamaño: {it.size} · Cant: {it.quantity}
                                            </span>
                                            {/* Cierra el texto de talle y cantidad. */}
                                        </div>
                                        {/* Cierra los datos del producto. */}
                                        {/* Precio unitario y subtotal de la fila. */}
                                        <div className="purchase-card__item-right">
                                            {/* Precio de una unidad. */}
                                            <span>${it.price}</span>
                                            {/* Precio unitario multiplicado por la cantidad. */}
                                            <span>${it.price * it.quantity}</span>
                                        </div>
                                        {/* Cierra los importes de la fila. */}
                                    </div>
                                ))} {/* cierra el mapeo de items */}
                            </div>
                            {/* Cierra la lista de productos comprados. */}

                            {/* Desglose de subtotal, impuestos y total. */}
                            <div className="purchase-card__totals">
                                {/* Bloque con los importes de la compra. */}
                                <div>
                                    {/* Importe de los productos sin impuestos. */}
                                    <span>Productos: ${p.subtotal}</span>
                                    {/* Impuestos aplicados (5%). */}
                                    <span>Impuestos (5%): ${p.taxes}</span>
                                    {/* Total final de la compra. */}
                                    <h5>Total: ${p.total}</h5>
                                </div>
                                {/* Cierra el bloque de importes. */}
                                {/* Contenedor vacío usado para alinear el diseño. */}
                                <div />
                            </div>
                            {/* Cierra el desglose de importes. */}
                        </article>
                    );
                    // Cierra el retorno de la tarjeta.
                })}
                {/* Cierra el recorrido de compras. */}
            </div>
        );
        // Cierra el retorno de la grilla.
    }, [purchases]); // Dependencia: vuelve a calcular el contenido cuando cambian las compras.

    return ( // Devuelve la página de historial de compras.
        // Contenedor principal de la página.
        <div className="purchases">
            {/* Título de la sección. */}
            <h2>Historial de compras</h2>
            {/* Inserta el contenido memoizado: la grilla o el mensaje de vacío. */}
            {content}
        </div>
        // Cierra el contenedor principal.
    );
    // Cierra el retorno del componente.
};
// Cierra el componente Purchases.

export default Purchases; // Exporta el componente para usarlo en las rutas de la aplicación.
