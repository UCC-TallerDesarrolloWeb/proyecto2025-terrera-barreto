/**
 * Texto con estilo de botón para acciones dentro del encabezado.
 * @method TextButton
 * @param {Object} props - Propiedades del botón de texto.
 * @param {React.ReactNode} props.children - Contenido a mostrar.
 * @param {string} [props.className] - Clases extra para el botón.
 * @return {JSX.Element} Span que funciona como botón de texto.
 */
export const TextButton = ({ children, className = "", ...props }) => (
    /* Crea el span que funciona como botón de texto. */
    <span
        /* Combina la clase base "text-button" con la clase recibida, sin valores vacíos. */
        className={["text-button", className].filter(Boolean).join(" ")}
        /* Pasa al span el resto de propiedades, por ejemplo onClick. */
        {...props}
        /* Cierra la lista de atributos del span. */
    >
        {/* Muestra el contenido hijo, por ejemplo la palabra "Carrito". */}
        {children}
        {/* Cierra el span. */}
    </span>
// Cierra la declaración de TextButton.
);

/**
 * Título principal con estilo de logo.
 * @method LogoText
 * @param {Object} props - Propiedades del logo.
 * @param {React.ReactNode} props.children - Texto del logo.
 * @return {JSX.Element} Título h1 con estilo de logo.
 */
export const LogoText = ({ children }) => (
    /* Crea el elemento h1 con la clase "logo-text". */
    <h1 className="logo-text">
        {/* Muestra el texto del logo recibido en children. */}
        {children}
        {/* Cierra el h1. */}
    </h1>
// Cierra la declaración de LogoText.
);
