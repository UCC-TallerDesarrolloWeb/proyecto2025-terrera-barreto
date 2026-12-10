import { create } from "zustand"; // importa la fábrica de stores de Zustand
import { persist, createJSONStorage } from "zustand/middleware"; // importa los middleware de persistencia y almacenamiento

export const useCartStore = create( // crea el store del carrito
    persist( // aplica persistencia automática al store
        (set) => ({ // recibe la función de actualización y devuelve el estado inicial
            items: [], // guarda los productos del carrito, vacío al comienzo

            add: ({ id, name, size, price, image }) => // define la acción para agregar un producto
                set((state) => { // actualiza el estado usando el estado anterior
                    const idx = state.items.findIndex((i) => i.id === id && i.size === size); // busca el índice del mismo producto y talle
                    if (idx >= 0) { // si ya existe en el carrito
                        const items = [...state.items]; // copia la lista para no mutar el estado
                        items[idx] = { ...items[idx], quantity: items[idx].quantity + 1 }; // suma una unidad a su cantidad
                        return { items }; // devuelve la lista actualizada
                    } // cierra el caso de producto existente
                    return { // si no existe, devuelve una lista con el producto nuevo
                        items: [ // arma la nueva lista de items
                            ...state.items, // conserva los productos anteriores
                            { id, name, size, price, quantity: 1, image }, // agrega el producto con cantidad uno
                        ], // cierra la lista
                    }; // cierra el objeto devuelto
                }), // cierra la actualización del estado

            inc: (id, size) => // define la acción para incrementar la cantidad
                set((state) => { // actualiza el estado usando el estado anterior
                    const idx = state.items.findIndex((i) => i.id === id && i.size === size); // ubica el producto por id y talle
                    if (idx < 0) return state; // si no está, deja el estado sin cambios
                    const items = [...state.items]; // copia la lista para no mutar el estado
                    items[idx] = { ...items[idx], quantity: items[idx].quantity + 1 }; // suma una unidad a su cantidad
                    return { items }; // devuelve la lista actualizada
                }), // cierra la actualización del estado

            dec: (id, size) => // define la acción para reducir la cantidad
                set((state) => { // actualiza el estado usando el estado anterior
                    const idx = state.items.findIndex((i) => i.id === id && i.size === size); // ubica el producto por id y talle
                    if (idx < 0) return state; // si no está, deja el estado sin cambios
                    const current = state.items[idx]; // toma el producto actual
                    const nextQty = current.quantity - 1; // calcula la cantidad resultante
                    if (nextQty <= 0) { // si la cantidad llega a cero o menos
                        return { // devuelve una lista sin ese producto
                            items: state.items.filter((i) => !(i.id === id && i.size === size)), // quita el producto del carrito
                        }; // cierra el objeto devuelto
                    } // cierra el caso de eliminación
                    const items = [...state.items]; // copia la lista para no mutar el estado
                    items[idx] = { ...current, quantity: nextQty }; // guarda la cantidad reducida
                    return { items }; // devuelve la lista actualizada
                }), // cierra la actualización del estado

            clear: () => set({ items: [] }), // vacía por completo el carrito
        }), // cierra el objeto con el estado y las acciones
        { // inicia la configuración de persistencia
            name: "cart", // nombre de la clave bajo la que se guarda
            version: 1, // versión del estado persistido
            storage: createJSONStorage(() => localStorage), // guarda el estado como JSON en localStorage
        }, // cierra la configuración de persistencia
    ), // cierra el middleware de persistencia
); // cierra la creación del store

export const useCartItems = () => useCartStore((s) => s.items); // expone un hook con los items del carrito
export const useCartCount = () => // expone un hook con el total de unidades
    useCartStore((s) => s.items.reduce((a, i) => a + i.quantity, 0)); // suma las cantidades de todos los items

if (typeof window !== "undefined") { // comprueba que el código corra en el navegador
    window.addEventListener("storage", (e) => { // escucha cambios en localStorage de otras pestañas
        if (e.key === "cart") { // si la clave modificada es el carrito
            useCartStore.persist.rehydrate(); // vuelve a cargar el carrito desde localStorage
        } // cierra la condición
    }); // cierra el registro del evento
} // cierra la comprobación de navegador
