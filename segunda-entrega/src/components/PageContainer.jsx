/**
 * Contenedor general que envuelve el contenido de cada página.
 * @method PageContainer
 * @param {Object} props - Propiedades del contenedor.
 * @param {React.ReactNode} props.children - Contenido de la página.
 * @return {JSX.Element} Contenedor de la página.
 */
const PageContainer = ({ children }) => (
    /* Crea un div con la clase "page-container" para envolver la página. */
    <div className="page-container">
        {/* Renderiza dentro del contenedor todo el contenido recibido. */}
        {children}
        {/* Cierra el div contenedor. */}
    </div>
// Cierra la declaración del componente.
);

// Exporta PageContainer como exportación por defecto.
export default PageContainer;
