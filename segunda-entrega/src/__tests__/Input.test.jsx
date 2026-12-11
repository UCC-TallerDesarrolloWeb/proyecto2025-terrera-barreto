// Importa utilidades de testing: render monta el componente, screen consulta el DOM y fireEvent simula eventos.
import { render, screen, fireEvent } from "@testing-library/react";
// Importa el input reutilizable desde su alias.
import Input from "@components/Input";

// Agrupa todas las pruebas del componente Input.
describe("Input", () => {
    // Comprueba que el input muestre el placeholder y el valor inicial recibido.
    test("muestra el placeholder y el valor", () => {
        // Monta un input con un placeholder y un valor por defecto.
        render(<Input placeholder="Tu nombre" defaultValue="Athina" />);
        // Busca el input por su texto de placeholder.
        const input = screen.getByPlaceholderText("Tu nombre");
        // Verifica que el valor mostrado sea "Athina".
        expect(input).toHaveValue("Athina");
    });

    // Comprueba que el input notifique los cambios de texto al componente padre.
    test("notifica los cambios de texto", () => {
        // Crea una función espía para escuchar los cambios.
        const onChange = jest.fn();
        // Monta un input que usa esa función como manejador de cambio.
        render(<Input placeholder="Nombre" onChange={onChange} />);
        // Simula que el usuario escribe "Luciano" en el input.
        fireEvent.change(screen.getByPlaceholderText("Nombre"), {
            // Indica el nuevo valor que tendrá el campo tras el cambio.
            target: { value: "Luciano" },
        });
        // Verifica que la función se haya ejecutado exactamente una vez.
        expect(onChange).toHaveBeenCalledTimes(1);
    });

    // Comprueba que el input marque su estado inválido cuando recibe un error.
    test("marca el campo como inválido cuando recibe error", () => {
        // Monta un input con un mensaje de error.
        render(<Input placeholder="Dirección" error="Campo obligatorio" />);
        // Busca el input por su texto de placeholder.
        const input = screen.getByPlaceholderText("Dirección");
        // Verifica que tenga la clase visual de error.
        expect(input).toHaveClass("input--error");
        // Verifica que exponga aria-invalid en "true" para lectores de pantalla.
        expect(input).toHaveAttribute("aria-invalid", "true");
    }); // cierra la prueba del estado de error
}); // cierra el grupo de pruebas del componente
