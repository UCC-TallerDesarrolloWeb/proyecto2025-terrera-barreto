// Importa utilidades de testing: render monta el componente y screen consulta el DOM.
import { render, screen } from "@testing-library/react";
// Importa el badge desde su alias.
import Badge from "@components/Badge";

// Agrupa todas las pruebas del componente Badge.
describe("Badge", () => {
    // Comprueba que el badge muestre la cantidad y tenga su clase.
    test("muestra la cantidad y la clase badge", () => {
        // Monta un badge con el número 3 como contenido.
        render(<Badge>3</Badge>);
        // Busca en el DOM el texto "3".
        const badge = screen.getByText("3");
        // Verifica que ese elemento tenga la clase "badge".
        expect(badge).toHaveClass("badge");
    }); // cierra la prueba del badge
}); // cierra el grupo de pruebas del componente
