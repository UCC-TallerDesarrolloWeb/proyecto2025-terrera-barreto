// Declara PageContainer, un contenedor que recibe el contenido de la página en children.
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
