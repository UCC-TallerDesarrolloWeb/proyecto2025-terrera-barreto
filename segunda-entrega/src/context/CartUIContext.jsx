import { createContext, useContext, useMemo, useState } from "react"; // importa las herramientas para crear y consumir un contexto

const CartUIContext = createContext(null); // crea el contexto con valor inicial nulo

/**
 * Proveedor que comparte el estado de visibilidad del carrito con toda la app.
 * @method CartUIProvider
 * @param {Object} props - Propiedades del proveedor.
 * @param {React.ReactNode} props.children - Componentes hijos que consumen el contexto.
 * @return {JSX.Element} Proveedor con el valor del contexto.
 */
export const CartUIProvider = ({ children }) => { // define el proveedor que recibe los componentes hijos
    const [showCart, setShowCart] = useState(false); // guarda si el carrito debe mostrarse

    const value = useMemo( // memoiza el valor del contexto para no recrearlo en cada render
        () => ({ // devuelve el objeto con el estado y las funciones
            showCart, // expone el estado de visibilidad
            openCart: () => setShowCart(true), // función que abre el carrito
            closeCart: () => setShowCart(false), // función que cierra el carrito
        }), // cierra el objeto devuelto
        [showCart], // recalcula el valor cuando cambia la visibilidad
    ); // cierra la llamada a useMemo

    return ( // devuelve el proveedor envolviendo a los hijos
        // publica el valor calculado para los componentes que lo consuman
        <CartUIContext.Provider value={value}>
            {/* renderiza los componentes hijos */}
            {children}
            {/* cierra el proveedor */}
        </CartUIContext.Provider>
    ); // cierra el retorno
}; // cierra el proveedor

/**
 * Hook para consumir el estado de la interfaz del carrito.
 * @method useCartUI
 * @return {Object} Estado y funciones para abrir y cerrar el carrito.
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useCartUI = () => { // define el hook para consumir el contexto del carrito
    const context = useContext(CartUIContext); // lee el valor del contexto

    if (!context) { // comprueba que exista un proveedor por encima en el árbol
        throw new Error("useCartUI debe usarse dentro de un CartUIProvider"); // lanza un error si se usa fuera del proveedor
    } // cierra la comprobación

    return context; // devuelve el valor del contexto
}; // cierra el hook
