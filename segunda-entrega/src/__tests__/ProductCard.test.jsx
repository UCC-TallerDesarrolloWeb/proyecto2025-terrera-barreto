// Importa utilidades de testing: render monta el componente, screen consulta el DOM y fireEvent simula eventos.
import { render, screen, fireEvent } from "@testing-library/react";
// Importa la tarjeta de producto desde su alias.
import ProductCard from "@components/ProductCard";

// Datos de ejemplo que se pasan a la tarjeta.
const product = {
    // Identificador del producto de prueba.
    id: 1,
    // Nombre que debe mostrarse en la tarjeta.
    name: "Muzzarella",
    // Imagen usada como texto alternativo y src.
    image: "muzzarella.png",
    // Descripción que debe verse en la tarjeta.
    description: "Queso fundido, masa crocante.",
    // Tamaños disponibles y sus precios.
    sizes: { S: 100, M: 130, L: 160 },
};

// Renderiza la tarjeta con un espía opcional y lo devuelve.
const renderCard = (onButtonClick = jest.fn()) => {
    // Monta la tarjeta con los datos de ejemplo y el espía de clic.
    render(<ProductCard {...product} onButtonClick={onButtonClick} />);
    // Devuelve el espía para poder revisarlo en cada prueba.
    return onButtonClick;
};

// Agrupa las pruebas del componente ProductCard.
describe("ProductCard", () => {
    // Comprueba que muestre los datos del producto.
    test("muestra el nombre, la descripción y los precios", () => {
        // Monta la tarjeta sin un espía personalizado.
        renderCard();
        // Verifica que se muestre el nombre como encabezado.
        expect(screen.getByRole("heading", { name: "Muzzarella" })).toBeInTheDocument();
        // Verifica que se muestre la descripción.
        expect(screen.getByText("Queso fundido, masa crocante.")).toBeInTheDocument();
        // Verifica que se muestre el precio del tamaño S.
        expect(screen.getByText("$100")).toBeInTheDocument();
        // Verifica que se muestre el precio del tamaño M.
        expect(screen.getByText("$130")).toBeInTheDocument();
        // Verifica que se muestre el precio del tamaño L.
        expect(screen.getByText("$160")).toBeInTheDocument();
    });

    // Comprueba que avise cuando se agrega sin elegir tamaño.
    test("avisa si se intenta agregar sin elegir tamaño", () => {
        // Monta la tarjeta y guarda el espía de clic.
        const onButtonClick = renderCard();
        // Hace clic en "Agregar al Carrito" sin haber elegido tamaño.
        fireEvent.click(screen.getByRole("button", { name: "Agregar al Carrito" }));
        // Verifica que aparezca el aviso accesible con el texto esperado.
        expect(screen.getByRole("alert")).toHaveTextContent(
            "Seleccioná un tamaño antes de agregar al carrito.", // texto esperado del aviso
        );
        // Verifica que no se haya llamado a la acción de agregar.
        expect(onButtonClick).not.toHaveBeenCalled();
    });

    // Comprueba que agregue el producto con el tamaño elegido.
    test("agrega el producto con el tamaño elegido", () => {
        // Monta la tarjeta y guarda el espía de clic.
        const onButtonClick = renderCard();
        // Hace clic en el tamaño M.
        fireEvent.click(screen.getByText("M"));
        // Hace clic en el botón de agregar.
        fireEvent.click(screen.getByRole("button", { name: "Agregar al Carrito" }));
        // Verifica que la acción se haya llamado con el tamaño "M".
        expect(onButtonClick).toHaveBeenCalledWith("M");
        // Verifica que ya no quede ningún aviso de error.
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    // Comprueba que el aviso desaparezca al elegir un tamaño.
    test("limpia el aviso al elegir un tamaño", () => {
        // Monta la tarjeta.
        renderCard();
        // Hace clic en agregar sin elegir tamaño para provocar el aviso.
        fireEvent.click(screen.getByRole("button", { name: "Agregar al Carrito" }));
        // Verifica que el aviso esté visible.
        expect(screen.getByRole("alert")).toBeInTheDocument();
        // Hace clic en el tamaño S.
        fireEvent.click(screen.getByText("S"));
        // Verifica que el aviso haya desaparecido.
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    }); // cierra la prueba de limpieza del aviso
}); // cierra el grupo de pruebas del componente
