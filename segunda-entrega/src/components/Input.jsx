// Declara Input: recibe error, className (vacío por defecto) y el resto de propiedades en props.
const Input = ({ error, className = "", ...props }) => {
    // Arma las clases: base, clase de error si hay error y la clase recibida.
    const classes = ["input", error ? "input--error" : "", className]
        // Descarta los valores vacíos del arreglo.
        .filter(Boolean)
        // Convierte las clases en un texto separado por espacios.
        .join(" ");

    // Devuelve el campo de formulario.
    return (
        /* Crea el elemento input con las clases calculadas. */
        <input
            /* Asigna las clases CSS armadas arriba. */
            className={classes}
            /* Marca el campo como inválido para lectores de pantalla cuando hay error. */
            aria-invalid={Boolean(error)}
            /* Pasa al input el resto de propiedades, por ejemplo value u onChange. */
            {...props}
            /* Termina la etiqueta del input, que se cierra a sí misma. */
        />
    // Cierra el paréntesis del return.
    );
};

// Exporta Input como exportación por defecto.
export default Input;
