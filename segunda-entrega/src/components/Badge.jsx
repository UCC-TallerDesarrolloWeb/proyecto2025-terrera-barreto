// Declara el componente Badge que recibe el contenido a mostrar en children.
const Badge = ({ children }) => (
    /* Devuelve un span con la clase "badge" que muestra el contenido recibido. */
    <span className="badge">{children}</span>
// Cierra la declaración del componente.
);

// Exporta Badge como exportación por defecto.
export default Badge;
