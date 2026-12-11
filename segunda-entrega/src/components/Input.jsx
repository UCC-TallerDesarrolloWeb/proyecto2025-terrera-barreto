/**
 * Campo de formulario reutilizable con estado de error accesible.
 * @method Input
 * @param {Object} props - Propiedades del input.
 * @param {string} [props.error] - Mensaje de error; si existe, marca el campo como inválido.
 * @param {string} [props.className] - Clases extra para el input.
 * @return {JSX.Element} Elemento input listo para usar.
 */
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
