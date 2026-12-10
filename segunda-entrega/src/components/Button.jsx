// Declara el componente Button y recibe isWhite, withBorder, className (vacío por defecto), children y el resto en props.
const Button = ({ isWhite, withBorder, className = "", children, ...props }) => {
    // Crea el arreglo con las clases CSS que tendrá el botón.
    const classes = [
        // Clase base del botón.
        "btn",
        // Si isWhite es verdadero agrega la clase de botón blanco; si no, una cadena vacía.
        isWhite ? "btn--white" : "",
        // Si withBorder es verdadero agrega la clase del borde; si no, una cadena vacía.
        withBorder ? "btn--border" : "",
        // Incorpora la clase personalizada recibida por props (puede estar vacía).
        className,
    ]
        // Elimina del arreglo los valores vacíos.
        .filter(Boolean)
        // Une las clases restantes en un solo texto separado por espacios.
        .join(" ");

    // Devuelve el elemento JSX del botón.
    return (
        /* Crea el botón HTML con las clases calculadas y el resto de propiedades, por ejemplo onClick. */
        <button className={classes} {...props}>
            {/* Muestra el contenido hijo dentro del botón, por ejemplo su texto. */}
            {children}
            {/* Cierra el elemento button. */}
        </button>
    // Cierra el paréntesis del return.
    );
};

// Exporta Button como exportación por defecto para poder usarlo en otros archivos.
export default Button;
