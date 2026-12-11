// Importa LogoText y TextButton desde el archivo de tipografía.
import { LogoText, TextButton } from "@components/Typography";
// Importa Badge para mostrar la cantidad de productos del carrito.
import Badge from "@components/Badge";
// Importa hooks del router para leer la ruta actual y navegar a otras páginas.
import { useLocation, useNavigate } from "react-router-dom";
// Importa el hook que lee la cantidad de productos del carrito.
import { useCartCount } from "@store/cartStore";
// Importa el hook que abre el carrito desde el contexto de la interfaz.
import { useCartUI } from "@context/CartUIContext";

/**
 * Cabecera con acceso al carrito, logo y navegación entre Home y Compras.
 * @method Header
 * @return {JSX.Element} Encabezado de la página.
 */
const Header = () => {
    // Obtiene la función para cambiar de ruta.
    const navigate = useNavigate();
    // Obtiene la ubicación actual y extrae su propiedad pathname.
    const { pathname } = useLocation();
    // Comprueba si la ruta actual es la de compras.
    const isPurchases = pathname === "/purchases";
    // Lee la cantidad de productos del carrito.
    const count = useCartCount();
    // Obtiene la función openCart del contexto de la interfaz del carrito.
    const { openCart } = useCartUI();

    // Devuelve la estructura JSX de la cabecera.
    return (
        /* Crea la etiqueta header con la clase "header". */
        <header className="header">
            {/* Enlace a la izquierda que abre el carrito al hacer clic. */}
            <TextButton className="header__link header__link--left" onClick={openCart}>
                {/* Texto visible del enlace. */}
                Carrito
                {/* Muestra el badge con la cantidad de productos. */}
                <Badge>
                    {/* Muestra el número de productos del carrito. */}
                    {count}
                    {/* Cierra el badge. */}
                </Badge>
                {/* Cierra el botón de texto del carrito. */}
            </TextButton>
            {/* Contenedor del logo: al hacer clic vuelve al inicio. */}
            <div
                /* Le da la clase para ubicar y estilizar el logo. */
                className="logo-container"
                /* Navega a la ruta raíz cuando se hace clic. */
                onClick={() => navigate("/")}
                /* Indica a los lectores de pantalla que se comporta como botón. */
                role="button"
                /* Etiqueta accesible que describe la acción del logo. */
                aria-label="Ir al inicio"
                /* Cierra la etiqueta de apertura del div. */
            >
                {/* Muestra la imagen del logo. */}
                <img src="/imagenes/logo.png" alt={"Mmmenú logo"}/>
                {/* Muestra el texto del logo con estilo de título. */}
                <LogoText>
                    {/* Contenido textual del logo. */}
                    Mmmenú
                    {/* Cierra el LogoText. */}
                </LogoText>
                {/* Cierra el contenedor del logo. */}
            </div>
            {/* Enlace a la derecha que alterna entre Home y Compras. */}
            <TextButton className="header__link header__link--right" onClick={() => navigate(isPurchases ? "/" : "/purchases")}>
                {/* Muestra "Home" si estamos en compras; si no, "Compras". */}
                {isPurchases ? "Home" : "Compras"}
                {/* Cierra el botón de texto derecho. */}
            </TextButton>
            {/* Cierra la cabecera. */}
        </header>
    // Cierra el paréntesis del return.
    );
};

// Exporta Header como exportación por defecto.
export default Header;
