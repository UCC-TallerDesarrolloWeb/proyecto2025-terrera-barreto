/**
 * Insignia que muestra un valor corto, por ejemplo la cantidad del carrito.
 * @method Badge
 * @param {Object} props - Propiedades del badge.
 * @param {React.ReactNode} props.children - Contenido del badge.
 * @return {JSX.Element} Insignia con su contenido.
 */
const Badge = ({ children }) => (
    /* Devuelve un span con la clase "badge" que muestra el contenido recibido. */
    <span className="badge">{children}</span>
// Cierra la declaración del componente.
);

// Exporta Badge como exportación por defecto.
export default Badge;
