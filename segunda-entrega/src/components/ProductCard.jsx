// Importa useState para guardar el tamaño seleccionado.
import { useState } from "react";
// Importa Button para el botón de agregar al carrito.
import Button from "@components/Button";

// Declara ProductCard y recibe los datos del producto y la acción para agregarlo.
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

            {/* Contenedor de las opciones de tamaño. */}
            <div className="size-selector">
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
                        }}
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

            {/* Botón para agregar el producto al carrito. */}
            <Button
                /* Al hacer clic envía el tamaño elegido y luego limpia la selección. */
                onClick={() => {
                    /* Solo actúa si hay un tamaño seleccionado. */
                    if(selectedSize !== null) {
                        /* Avisa al componente padre con el tamaño elegido. */
                        onButtonClick(selectedSize);
                        /* Limpia la selección después de agregar el producto. */
                        setSelectedSize(null);
                    /* Cierra el condicional del botón. */
                    }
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
