import PageContainer from "@components/PageContainer"; // importa el contenedor general de la página
import Header from "@components/Header"; // importa la cabecera
import Footer from "@components/Footer"; // importa el pie de página
import { Outlet } from "react-router-dom"; // importa el componente que muestra la ruta activa
import Cart from "@components/Cart"; // importa el carrito
import { useCartUI } from "@context/CartUIContext"; // importa el hook del estado de la interfaz del carrito

/**
 * Layout común con cabecera, contenido de la ruta activa, pie y carrito.
 * @method PageLayout
 * @return {JSX.Element} Estructura compartida por las páginas.
 */
const PageLayout = () => { // define el layout compartido por las páginas
    const { showCart } = useCartUI(); // lee si el carrito debe mostrarse

    return ( // devuelve la estructura común de la página
        // envuelve toda la página en el contenedor general
        <PageContainer>
            {/* muestra la cabecera */}
            <Header/>
            {/* agrupa el contenido propio de cada ruta */}
            <section className="page-content">
                {/* renderiza el componente de la ruta activa */}
                <Outlet/>
                {/* cierra la sección de contenido */}
            </section>
            {/* muestra el pie de página */}
            <Footer/>

            {/* dibuja el carrito solo cuando está abierto */}
            {showCart && (
                // renderiza el componente del carrito
                <Cart/>
            )}
            {/* cierra el contenedor general */}
        </PageContainer>
    ); // cierra el retorno
}; // cierra el layout

export default PageLayout; // exporta el layout por defecto
