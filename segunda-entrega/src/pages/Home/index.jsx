import { Fragment, useEffect, useRef, useState } from "react"; // Importa React y los hooks Fragment, useEffect, useRef y useState.
import Button from "@components/Button"; // Importa el botón reutilizable.
import CarouselImage from "@assets/imagenes/carousel_pizza.png"; // Importa la imagen promocional del carrusel.
import ProductCard from "@components/ProductCard"; // Importa la tarjeta que muestra cada producto.
import { useCartStore } from "@store/cartStore"; // Importa el store global del carrito.
import { fetchProducts } from "@api/products"; // Importa la función que trae los productos desde la API.

const images = import.meta.glob("/src/assets/imagenes/*", { // Carga todas las imágenes de assets como URLs.
    eager: true, // Carga las imágenes de inmediato, sin esperar a que se pidan.
    query: "?url", // Solicita la URL pública de cada archivo.
    import: "default", // Toma la exportación por defecto de cada módulo de imagen.
}); // Cierra la configuración del glob de imágenes.

/**
 * Devuelve la URL de una imagen del catálogo por su nombre de archivo.
 * @method srcFor
 * @param {string} name - Nombre del archivo de imagen.
 * @return {string} URL pública de la imagen.
 */
const srcFor = (name) => images["/src/assets/imagenes/" + name]; // Devuelve la URL de una imagen a partir de su nombre de archivo.

/**
 * Página de inicio con el carrusel promocional y el menú de pizzas.
 * @method Home
 * @return {JSX.Element} Página de inicio.
 */
const Home = () => { // Componente de la página de inicio: carrusel y menú de pizzas.
    const add = useCartStore((s) => s.add); // Acción del store para agregar un producto al carrito.
    const menuRef = useRef(null); // Referencia al sector del menú para poder desplazarse hasta él.
    const [products, setProducts] = useState([]); // Estado con la lista de productos obtenida de la API.
    const [loading, setLoading] = useState(true); // Estado que indica si los productos aún se están cargando.
    const [error, setError] = useState(""); // Estado con el mensaje de error de carga, si lo hay.

    useEffect(() => { // Efecto que carga los productos cuando se monta la página.
        let cancelled = false; // Bandera para ignorar respuestas tardías si el componente se desmontó.

        /**
         * Obtiene los productos desde la API y actualiza el estado de la página.
         * @method load
         * @return {Promise<void>}
         */
        const load = async () => { // Función asíncrona que realiza la petición de productos.
            try { // Intenta ejecutar la petición y el procesamiento.
                const data = await fetchProducts(); // Espera a que la API devuelva los productos.
                if (!cancelled) { // Sólo actualiza si el componente sigue montado.
                    setProducts(data); // Guarda los productos recibidos en el estado.
                    setError(""); // Limpia cualquier error anterior.
                } // Cierra el condicional de componente montado.
            } catch (err) { // Si la petición o el procesamiento fallan:
                if (!cancelled) { // Sólo actualiza si el componente sigue montado.
                    setError(err?.message || "Error al cargar el menú"); // Guarda el mensaje de error o uno genérico.
                } // Cierra el condicional de componente montado.
            } finally { // Se ejecuta siempre, haya éxito o error.
                if (!cancelled) setLoading(false); // Deja de mostrar el estado de carga.
            } // Cierra el bloque finally.
        }; // Cierra la función load.

        load(); // Inicia la carga de productos.

        return () => { // Función de limpieza que se ejecuta al desmontar.
            cancelled = true; // Marca la carga como cancelada para no actualizar estados después.
        }; // Cierra la función de limpieza.
    }, []); // Arreglo vacío: el efecto se ejecuta una sola vez al montar.

    /**
     * Agrega al carrito el producto con el talle elegido.
     * @method handleAddToCart
     * @param {Object} product - Producto seleccionado.
     * @param {string} selectedSize - Talle elegido por el usuario.
     * @return {void}
     */
    const handleAddToCart = (product, selectedSize) => { // Agrega al carrito el producto con el talle elegido.
        const price = product.sizes[selectedSize]; // Busca el precio correspondiente a ese talle.
        if (price == null) { // Si el talle no existe o no tiene precio asignado:
            alert("Tamaño inválido"); // Avisa al usuario que el talle no es válido.
            return; // Sale de la función sin agregar nada.
        } // Cierra el condicional de talle inválido.

        add({ // Envía al carrito un objeto con los datos del producto elegido.
            id: product.id, // Identificador del producto.
            name: product.name, // Nombre del producto.
            size: selectedSize, // Talle seleccionado.
            price, // Precio correspondiente al talle.
            image: srcFor(product.image), // URL pública de la imagen del producto.
        }); // Cierra el objeto que se agrega al carrito.

        alert(`${product.name} (${selectedSize}) agregada al carrito`); // Confirma al usuario la adición.
    }; // Cierra la función handleAddToCart.

    return ( // Devuelve la interfaz de la página de inicio.
        // Fragmento que agrupa el carrusel y el menú sin agregar un contenedor extra.
        <Fragment>
            {/* Sección del carrusel promocional. */}
            <div className="carousel">
                {/* Contenedor del texto y el botón del carrusel. */}
                <div className="carousel__content">
                    {/* Título de la promoción. */}
                    <h2>Probá nuestra NUEVA Margarita</h2>
                    {/* Descripción de la promoción. */}
                    <p>Con albahaca fresca y recién salida del horno :)</p>
                    {/* Botón que desplaza la vista hacia el menú. */}
                    <Button
                        /* Al hacer clic: desplaza suavemente hasta el menú. */
                        onClick={() =>
                            /* scrollIntoView con comportamiento suave sobre la referencia del menú. */
                            menuRef.current?.scrollIntoView({ behavior: "smooth" })
                        }
                        /* Cierra el atributo onClick. */
                    >
                        {/* Texto visible del botón. */}
                        Pedir ahora
                    {/* Cierra el botón "Pedir ahora". */}
                    </Button>
                </div>
                {/* Cierra el contenido textual del carrusel. */}
                {/* Contenedor de la imagen promocional. */}
                <div className="carousel__image">
                    {/* Imagen de la pizza con texto alternativo para accesibilidad. */}
                    <img src={CarouselImage} alt="Imagen de pizza margarita con fondo" />
                </div>
                {/* Cierra el contenedor de la imagen. */}
            </div>
            {/* Cierra el carrusel. */}

            {/* Sección del menú; está referenciada para el desplazamiento del botón. */}
            <div className="menu" ref={menuRef}>
                {/* Título de la sección. */}
                <h3>Menú</h3>
                {/* Pregunta introductoria del menú. */}
                <p>¿Qué vas a pedir hoy?</p>

                {/* Mientras carga, muestra un mensaje de espera. */}
                {loading && <div className="products__status">Cargando pizzas...</div>}
                {/* Si hay error y ya terminó la carga, muestra el mensaje de error. */}
                {error && !loading && <div className="products__status products__status--error">{error}</div>}

                {/* Si terminó la carga y no hay error, muestra los productos. */}
                {!loading && !error && (
                    // Contenedor de la grilla de productos.
                    <div className="products">
                        {/* Recorre cada producto y renderiza su tarjeta. */}
                        {products.map((product) => (
                            // Tarjeta con los datos del producto y el callback de agregado.
                            <ProductCard
                                /* Clave única por producto. */
                                key={product.id}
                                /* Pasa todas las propiedades del producto. */
                                {...product}
                                /* Reemplaza el nombre de imagen por su URL pública. */
                                image={srcFor(product.image)}
                                /* Al elegir un talle, agrega el producto al carrito. */
                                onButtonClick={(selectedSize) => handleAddToCart(product, selectedSize)}
                            /> /* cierra la tarjeta del producto */
                        ))} {/* cierra el mapeo de productos */}
                    {/* Cierra la grilla de productos. */}
                    </div>
                )} {/* cierra el condicional de productos */}
            </div>
            {/* Cierra la sección del menú. */}
        </Fragment>
        // Cierra el fragmento principal.
    );
    // Cierra el retorno del componente.
};
// Cierra el componente Home.

export default Home; // Exporta el componente para usarlo en las rutas de la aplicación.
