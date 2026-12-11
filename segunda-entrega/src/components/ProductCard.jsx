// Importa useState para guardar el tamaño seleccionado.
import { useState } from "react";
// Importa Button para el botón de agregar al carrito.
import Button from "@components/Button";

/**
 * Tarjeta de un producto con selector de tamaño y botón para agregarlo al carrito.
 * @method ProductCard
 * @param {Object} props - Propiedades de la tarjeta.
 * @param {number} props.id - Identificador único del producto.
 * @param {string} props.name - Nombre del producto.
 * @param {string} props.image - URL de la imagen del producto.
 * @param {string} props.description - Descripción del producto.
 * @param {Object} props.sizes - Tamaños disponibles con sus precios.
 * @param {Function} props.onButtonClick - Acción que recibe el tamaño elegido.
 * @return {JSX.Element} Tarjeta del producto.
 */
const ProductCard = ({
    // Identificador único del producto.
    id,
    // Nombre del producto.
    name,
    // URL de la imagen del producto.
    image,
    // Descripción del producto.
    description,
    // Objeto con los tamaños disponibles y sus precios.
    sizes,
    // Función que avisa al componente padre al agregar el producto.
    onButtonClick,
}) => {
    // Estado local con el tamaño elegido; empieza sin ninguno.
    const [selectedSize, setSelectedSize] = useState(null);
    // Estado local con el mensaje de error al intentar agregar sin elegir tamaño.
    const [sizeError, setSizeError] = useState("");

    // Devuelve la tarjeta del producto.
    return (
        /* Crea el contenedor de la tarjeta. */
        <div className="product-card">
            {/* Muestra la imagen del producto con el nombre como texto alternativo. */}
            <img src={image} alt={name} className="product-card__image" />
            {/* Muestra el nombre del producto como título. */}
            <h4 className="product-card__title">{name}</h4>
            {/* Muestra la descripción del producto. */}
            <p className="product-card__description">{description}</p>

            {/* Contenedor de las opciones de tamaño; se asocia al aviso de error cuando se muestra. */}
            <div
                className="size-selector" /* clase del contenedor de tamaños */
                aria-describedby={sizeError ? `product-${id}-size-error` : undefined} /* asocia el contenedor con el aviso de error */
            >
                {/* Recorre el objeto sizes y crea una opción por cada tamaño y precio. */}
                {Object.entries(sizes).map(([size, price]) => (
                    /* Crea una opción de tamaño con clase según esté seleccionada. */
                    <div
                        /* Clave única para React formada por el id y el tamaño. */
                        key={`${id}-size-${size}`}
                        /* Agrega la clase "size--selected" cuando este tamaño está elegido. */
                        className={`size ${selectedSize === size ? "size--selected" : ""}`}
                        /* Al hacer clic selecciona el tamaño, o lo quita si ya estaba activo. */
                        onClick={() => {
                            /* Si el tamaño ya estaba elegido, lo deselecciona. */
                            if(selectedSize === size) {
                                setSelectedSize(null);
                            /* Si no estaba elegido, guarda el nuevo tamaño. */
                            } else {
                                setSelectedSize(size);
                            /* Cierra el condicional de selección. */
                            }
                            /* Oculta el aviso de error al elegir un tamaño (validación en tiempo real). */
                            setSizeError("");
                        }} /* cierra el manejador de clic del tamaño */
                    >
                        {/* Muestra el nombre del tamaño. */}
                        <span>{size}</span>
                        {/* Muestra el precio del tamaño precedido por el signo $. */}
                        <span>${price}</span>
                        {/* Cierra la opción de tamaño. */}
                    </div>
                // Cierra el mapeo de tamaños.
                ))}
            {/* Cierra el contenedor de tamaños. */}
            </div>

            {/* Si se intentó agregar sin elegir tamaño, muestra el mensaje de error accesible. */}
            {sizeError && (
                /* Mensaje con role="alert" para anunciarlo a lectores de pantalla. */
                <small id={`product-${id}-size-error`} className="error-text" role="alert">
                    {/* Texto del aviso de error del tamaño. */}
                    {sizeError}
                {/* Cierra el aviso de error del tamaño. */}
                </small>
            )}
            {/* Cierra el condicional del aviso de error. */}

            {/* Botón para agregar el producto al carrito. */}
            <Button
                /* Al hacer clic envía el tamaño elegido y luego limpia la selección. */
                onClick={() => {
                    /* Si no hay un tamaño seleccionado, muestra el aviso de error y no agrega. */
                    if(selectedSize === null) {
                        setSizeError("Seleccioná un tamaño antes de agregar al carrito."); // guarda el mensaje de error del tamaño
                        return;
                    /* Cierra el condicional de error del botón. */
                    }
                    /* Limpia el aviso de error y avisa al padre con el tamaño elegido. */
                    setSizeError("");
                    onButtonClick(selectedSize);
                    /* Limpia la selección después de agregar el producto. */
                    setSelectedSize(null);
                }}
                /* Aplica la clase para estilizar el botón dentro de la tarjeta. */
                className="product-card__button"
            >
                {/* Texto visible del botón. */}
                Agregar al Carrito
                {/* Cierra el componente Button. */}
            </Button>
            {/* Cierra la tarjeta del producto. */}
        </div>
    // Cierra el paréntesis del return.
    );
};

// Exporta ProductCard como exportación por defecto.
export default ProductCard;
