import { StrictMode } from "react"; // importa el componente que activa comprobaciones en desarrollo
import { createRoot } from "react-dom/client"; // importa la función que crea la raíz de React
import "@styles/index.scss"; // carga los estilos base
import "@styles/components.scss"; // carga los estilos de los componentes
import "@styles/pages.scss"; // carga los estilos de las páginas
import { CartUIProvider } from "@context/CartUIContext"; // importa el proveedor del estado de la interfaz del carrito
import App from "@/App"; // importa el componente principal de la aplicación con alias

const rootElement = document.getElementById("root"); // busca en el HTML el contenedor con id "root"

if (!rootElement) { // comprueba que el contenedor exista
    throw new Error("Root element not found"); // lanza un error si no se encontró el contenedor
} // cierra la comprobación

createRoot(rootElement).render( // crea la raíz de React y renderiza el árbol de componentes
    // activa el modo estricto para detectar problemas durante el desarrollo
    <StrictMode>
        {/* comparte con toda la app el estado de visibilidad del carrito */}
        <CartUIProvider>
            {/* monta el componente principal de la aplicación */}
            <App />
            {/* cierra el proveedor del carrito */}
        </CartUIProvider>
        {/* cierra el modo estricto */}
    </StrictMode>,
); // termina la llamada de renderizado
