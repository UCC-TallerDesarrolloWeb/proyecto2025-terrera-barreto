// Importa utilidades de testing: render monta el componente y screen consulta el DOM.
import { render, screen } from "@testing-library/react";
// Importa el contenedor de página desde su alias.
import PageContainer from "@components/PageContainer";

// Agrupa las pruebas del componente PageContainer.
describe("PageContainer", () => {
    // Comprueba que muestre sus hijos dentro del contenedor.
    test("muestra los children dentro del contenedor", () => {
        // Monta el contenedor con un párrafo como hijo.
        render(
            /* Abre el contenedor de página que se está probando. */
            <PageContainer>
                {/* Párrafo que se usa como contenido hijo. */}
                <p>Contenido</p>
            </PageContainer>, // cierra el contenedor de página
        );
        // Busca el párrafo por su texto.
        const content = screen.getByText("Contenido");
        // Verifica que el párrafo exista en el documento.
        expect(content).toBeInTheDocument();
        // Verifica que su elemento padre tenga la clase "page-container".
        expect(content.parentElement).toHaveClass("page-container");
    }); // cierra la prueba del contenedor
}); // cierra el grupo de pruebas del componente
