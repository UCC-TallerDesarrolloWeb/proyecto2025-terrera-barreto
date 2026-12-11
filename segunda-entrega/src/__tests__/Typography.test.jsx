// Importa utilidades de testing: render monta el componente, screen consulta el DOM y fireEvent simula eventos.
import { render, screen, fireEvent } from "@testing-library/react";
// Importa los dos componentes de tipografía que se van a probar.
import { LogoText, TextButton } from "@components/Typography";

// Agrupa las pruebas de los componentes de tipografía.
describe("Typography", () => {
    // Comprueba que LogoText renderice un h1 con su clase.
    test("LogoText renderiza un h1 con su clase", () => {
        // Monta un LogoText con el texto "Mmmenú".
        render(<LogoText>Mmmenú</LogoText>);
        // Busca un encabezado de nivel 1 cuyo nombre accesible sea "Mmmenú".
        const title = screen.getByRole("heading", { level: 1, name: "Mmmenú" });
        // Verifica que tenga la clase "logo-text".
        expect(title).toHaveClass("logo-text");
    }); // cierra la prueba de LogoText

    // Comprueba que TextButton dispare su acción y conserve las clases.
    test("TextButton ejecuta onClick y conserva sus clases", () => {
        // Crea una función espía para registrar los clics.
        const onClick = jest.fn();
        // Monta un TextButton con una clase extra y el manejador de clic.
        render(
            /* Abre el TextButton con la clase extra y el manejador de clic. */
            <TextButton className="header__link" onClick={onClick}>
                {/* Texto visible del botón de texto. */}
                Carrito
            </TextButton>, // cierra el componente TextButton
        );
        // Busca el elemento por su texto "Carrito".
        const button = screen.getByText("Carrito");
        // Verifica que conserve la clase base "text-button".
        expect(button).toHaveClass("text-button");
        // Verifica que conserve la clase extra recibida.
        expect(button).toHaveClass("header__link");
        // Simula un clic sobre el botón de texto.
        fireEvent.click(button);
        // Verifica que la función se haya ejecutado exactamente una vez.
        expect(onClick).toHaveBeenCalledTimes(1);
    }); // cierra la prueba de TextButton
}); // cierra el grupo de pruebas de tipografía
