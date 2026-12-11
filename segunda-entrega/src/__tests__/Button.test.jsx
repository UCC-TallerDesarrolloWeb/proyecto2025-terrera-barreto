// Importa utilidades de testing: render monta el componente, screen consulta el DOM y fireEvent simula eventos.
import { render, screen, fireEvent } from "@testing-library/react";
// Importa el botón reutilizable desde su alias.
import Button from "@components/Button";

// Agrupa todas las pruebas del componente Button.
describe("Button", () => {
    // Comprueba que el botón muestre el texto recibido por children.
    test("renderiza el texto que recibe", () => {
        // Monta un botón con el texto "Comprar".
        render(<Button>Comprar</Button>);
        // Busca el botón por su rol y nombre accesible y verifica que exista en el documento.
        expect(screen.getByRole("button", { name: "Comprar" })).toBeInTheDocument();
    });

    // Comprueba que el botón dispare la acción recibida al hacer clic.
    test("ejecuta onClick al hacer clic", () => {
        // Crea una función espía que registra cuántas veces se la llama.
        const onClick = jest.fn();
        // Monta un botón que usa esa función como manejador de clic.
        render(<Button onClick={onClick}>Enviar</Button>);
        // Simula un clic sobre el botón llamado "Enviar".
        fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
        // Verifica que la función se haya ejecutado exactamente una vez.
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    // Comprueba que el botón aplique las clases de sus variantes.
    test("aplica las clases de las variantes", () => {
        // Monta un botón con las variantes isWhite y withBorder activadas.
        render(<Button isWhite withBorder>Blanco</Button>);
        // Obtiene el botón por su rol y nombre accesible.
        const button = screen.getByRole("button", { name: "Blanco" });
        // Verifica que tenga la clase base del botón.
        expect(button).toHaveClass("btn");
        // Verifica que tenga la clase de la variante blanca.
        expect(button).toHaveClass("btn--white");
        // Verifica que tenga la clase del borde.
        expect(button).toHaveClass("btn--border");
    }); // cierra la prueba de las variantes
}); // cierra el grupo de pruebas del componente
