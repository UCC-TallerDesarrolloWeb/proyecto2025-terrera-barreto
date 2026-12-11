import { BrowserRouter, Routes, Route } from "react-router-dom"; // importa el enrutador y sus componentes
import Home from "@pages/Home"; // importa la página principal
import PageLayout from "@/layout/PageLayout"; // importa el layout común de las páginas
import Purchases from "@pages/Purchases"; // importa la página de compras
import Legal from "@pages/Legal"; // importa la página de textos legales

/**
 * Componente principal que define las rutas de la aplicación.
 * @method App
 * @return {JSX.Element} Aplicación con el enrutador y las rutas.
 */
const App = () => ( // define el componente principal que arma las rutas
    // habilita el enrutamiento en el navegador
    <BrowserRouter>
        {/* define el conjunto de rutas disponibles */}
        <Routes>
            {/* agrupa las rutas que comparten el mismo layout */}
            <Route element={<PageLayout />}>
                {/* ruta de la página de compras */}
                <Route path="/purchases" element={<Purchases />} />
                {/* ruta legal con el parámetro dinámico slug */}
                <Route path="/legal/:slug" element={<Legal />} />
                {/* ruta principal del sitio */}
                <Route path="/" element={<Home />} />
                {/* cierra el grupo de rutas */}
            </Route>
            {/* cierra el conjunto de rutas */}
        </Routes>
        {/* cierra el enrutador */}
    </BrowserRouter>
); // termina la definición del componente

export default App; // exporta el componente principal por defecto
