import { Fragment, useMemo, useState } from "react"; // Importa React y los hooks Fragment, useMemo y useState.
import { IoMdClose } from "react-icons/io"; // Importa el icono para cerrar el carrito.
import { useCartCount, useCartItems, useCartStore } from "@store/cartStore"; // Importa los hooks para leer cantidad, items y acciones del carrito.
import Input from "@components/Input"; // Importa el componente Input reutilizable con manejo de errores.
import Button from "@components/Button"; // Importa el componente Button reutilizable.
import { addPurchase } from "@utils/purchasesStorage"; // Importa la función que guarda la compra en el almacenamiento local.
import { useLocation } from "react-router-dom"; // Importa el hook que entrega la ruta actual.
import { useCartUI } from "@context/CartUIContext"; // Importa el contexto que abre y cierra el carrito.
import { imageUrl, imageUrlByName } from "@utils/productImages"; // Importa las funciones que resuelven las imágenes del catálogo.

const TAX_RATE = 0.05; // Define la tasa de impuestos del 5%.
const NAME_REGEX = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/; // Expresión regular: sólo letras (con tildes y ñ) y espacios.

/**
 * Valida el nombre y apellido del cliente.
 * @method validateName
 * @param {string} value - Texto ingresado en el campo nombre.
 * @return {string} Mensaje de error o cadena vacía si es válido.
 */
const validateName = (value) => { // Valida el nombre y apellido del cliente.
    const trimmed = value.trim(); // Quita los espacios al inicio y al final del texto.
    if (!trimmed) return "Ingresá tu nombre y apellido."; // Si está vacío, devuelve el error correspondiente.
    if (!NAME_REGEX.test(trimmed)) { // Comprueba si hay caracteres no permitidos.
        return "El nombre y apellido sólo pueden contener letras y espacios."; // Devuelve el error de formato.
    } // Cierra el condicional de formato.
    return ""; // Si pasa la validación, devuelve una cadena vacía (sin error).
}; // Cierra la función validateName.

/**
 * Valida la dirección de entrega.
 * @method validateAddress
 * @param {string} value - Texto ingresado en el campo dirección.
 * @return {string} Mensaje de error o cadena vacía si es válido.
 */
const validateAddress = (value) => { // Valida la dirección de entrega.
    const trimmed = value.trim(); // Quita los espacios al inicio y al final del texto.
    if (!trimmed) return "Ingresá tu dirección."; // Si está vacía, devuelve el error correspondiente.
    if (trimmed.length < 5) return "La dirección debe tener al menos 5 caracteres."; // Exige una longitud mínima de 5 caracteres.
    if (/^\d+$/.test(trimmed)) return "Ingresá calle y número, no sólo números."; // Rechaza direcciones formadas sólo por dígitos.
    return ""; // Si pasa la validación, devuelve una cadena vacía (sin error).
}; // Cierra la función validateAddress.

/**
 * Carrito con listado de productos, totales y formulario de compra.
 * @method Cart
 * @return {JSX.Element} Panel del carrito.
 */
const Cart = () => { // Componente del carrito y del formulario de compra.
    const { pathname } = useLocation(); // Obtiene la ruta actual para saber si estamos en /purchases.
    const { closeCart } = useCartUI(); // Obtiene la acción que cierra el panel del carrito.
    const [showForm, setShowForm] = useState(false); // Estado: si se muestra el formulario de compra.
    const [name, setName] = useState(""); // Estado: nombre y apellido del cliente.
    const [address, setAddress] = useState(""); // Estado: dirección de entrega.
    const [payment, setPayment] = useState(""); // Estado: método de pago elegido ("cash" o "card").
    const [submitAttempt, setSubmitAttempt] = useState(false); // Estado: si el usuario intentó enviar el formulario.
    const [touched, setTouched] = useState({}); // Estado: qué campos fueron tocados, para mostrar sus errores.

    const count = useCartCount(); // Cantidad total de productos en el carrito.
    const items = useCartItems(); // Lista de productos que hay en el carrito.

    const inc = useCartStore((s) => s.inc); // Acción que suma una unidad de un producto/talle.
    const dec = useCartStore((s) => s.dec); // Acción que resta una unidad de un producto/talle.
    const clear = useCartStore((s) => s.clear); // Acción que vacía el carrito.

    const subtotal = useMemo( // Calcula el subtotal sólo cuando cambia la lista de items.
        () => items.reduce((prev, item) => prev + item.price * item.quantity, 0), // Suma precio por cantidad de cada producto.
        [items], // Dependencia: vuelve a calcular si cambian los items.
    ); // Cierra el cálculo memoizado del subtotal.
    const taxes = Math.round(subtotal * TAX_RATE); // Calcula los impuestos redondeados sobre el subtotal.
    const total = subtotal + taxes; // Calcula el total final sumando subtotal e impuestos.

    const errors = { // Objeto con los mensajes de error de cada campo.
        name: validateName(name), // Error del campo nombre según su validación.
        address: validateAddress(address), // Error del campo dirección según su validación.
        payment: !payment ? "Elegí un método de pago." : "", // Error si no se eligió ningún método de pago.
    }; // Cierra el objeto de errores.

    const hasErrors = // Indica si alguno de los campos tiene errores.
        Boolean(errors.name) || Boolean(errors.address) || Boolean(errors.payment); // Convierte los mensajes en booleanos y los combina con OR.

    /**
     * Indica si debe mostrarse el error de un campo.
     * @method showError
     * @param {string} field - Nombre del campo (name, address o payment).
     * @return {string} Mensaje de error si corresponde; si no, cadena vacía.
     */
    const showError = (field) => // Define cuándo se muestra el error de un campo.
        Boolean(touched[field] || submitAttempt) && errors[field]; // Sólo si se tocó el campo o se intentó enviar el formulario.

    /**
     * Marca un campo como tocado para recién entonces mostrar su error.
     * @method markTouched
     * @param {string} field - Nombre del campo que se tocó.
     * @return {void}
     */
    const markTouched = (field) => // Marca un campo como tocado.
        setTouched((prev) => ({ ...prev, [field]: true })); // Copia el estado y pone en true ese campo.

    /**
     * Pasa del listado de productos al formulario de compra.
     * @method onConfirmProducts
     * @return {void}
     */
    const onConfirmProducts = () => { // Pasa del listado de productos al formulario de compra.
        if (!items.length) return; // No hace nada si el carrito está vacío.
        setShowForm(true); // Muestra el formulario de compra.
    }; // Cierra la función onConfirmProducts.

    /**
     * Vuelve del formulario al listado de productos.
     * @method onBack
     * @return {void}
     */
    const onBack = () => { // Vuelve del formulario al listado de productos.
        setShowForm(false); // Oculta el formulario.
        setSubmitAttempt(false); // Reinicia el registro de envío intentado.
        setTouched({}); // Limpia los campos marcados como tocados.
    }; // Cierra la función onBack.

    /**
     * Valida el formulario, guarda la compra y redirige a Mis compras.
     * @method onSubmit
     * @param {Event} e - Evento de envío del formulario.
     * @return {void}
     */
    const onSubmit = (e) => { // Maneja el envío del formulario de compra.
        e.preventDefault(); // Evita que la página se recargue al enviar.
        setSubmitAttempt(true); // Marca que se intentó enviar para poder mostrar todos los errores.
        if (hasErrors) return; // Si hay errores, interrumpe la compra.

        addPurchase({ // Guarda la compra en el almacenamiento local.
            name: name.trim(), // Guarda el nombre sin espacios extremos.
            address: address.trim(), // Guarda la dirección sin espacios extremos.
            payment, // Guarda el método de pago elegido.
            items: [...items], // Guarda una copia de los items del carrito.
            subtotal, // Guarda el subtotal calculado.
            taxes, // Guarda los impuestos calculados.
            total, // Guarda el total calculado.
        }); // Cierra el objeto de la compra guardada.

        alert(`¡Gracias ${name.trim()}! Total: $${total}`); // Muestra la confirmación con el nombre y el total.
        clear(); // Vacía el carrito.
        setShowForm(false); // Cierra el formulario.
        closeCart(); // Cierra el panel del carrito.

        setName(""); // Limpia el campo nombre.
        setAddress(""); // Limpia el campo dirección.
        setPayment(""); // Limpia el método de pago seleccionado.

        if (pathname === "/purchases") { // Comprueba si estamos en la página de historial.
            window.location.reload(); // Recarga la página para actualizar el historial de compras.
        } // Cierra el condicional de la ruta.
    }; // Cierra la función onSubmit.

    const nameId = "cart-name"; // Id del campo nombre, usado por label e input.
    const addressId = "cart-address"; // Id del campo dirección, usado por label e input.
    const cashPaymentId = "payment-cash"; // Id del radio de pago en efectivo.
    const cardPaymentId = "payment-card"; // Id del radio de pago con tarjeta.

    return ( // Devuelve la interfaz del carrito.
        // Fondo oscuro que cubre la pantalla mientras el carrito está abierto.
        <div className="cart-overlay">
            {/* Panel que contiene el carrito y el formulario. */}
            <div className="cart">
                {/* Icono de cerrar: al hacer clic cierra el carrito. */}
                <IoMdClose onClick={closeCart} className="cart__close" />
                {/* Título del panel. */}
                <h3 className="cart__title">Carrito</h3>
                {/* Muestra la cantidad de productos del carrito. */}
                <span className="cart__subtitle">{count} producto(s)</span>

                {/* Si no hay items, muestra el mensaje de carrito vacío. */}
                {items.length === 0 && (
                    // Contenedor del mensaje de carrito vacío.
                    <div className="cart-message">
                        {/* Texto informativo del carrito vacío. */}
                        Tu carrito está vacío
                    {/* Cierra el contenedor del mensaje de carrito vacío. */}
                    </div>
                )}
                {/* Cierra el condicional del carrito vacío. */}

                {/* Si no se muestra el formulario y hay items, lista los productos. */}
                {!showForm && items.length > 0 && (
                    // Fragmento que agrupa la lista de productos y el subtotal.
                    <Fragment>
                        {/* Recorre cada item del carrito. */}
                        {items.map((item) => {
                            // Devuelve una fila por cada producto.
                            return (
                                // Contenedor del producto; la clave combina id y talle.
                                <div className="cart-product" key={`${item.id}-${item.size}`}>
                                    {/* Imagen del producto con texto alternativo para accesibilidad. */}
                                    <img src={imageUrlByName(item.name) || imageUrl(item.image)} alt={item.name} className="cart-product__image" />
                                    {/* Datos del producto: nombre y talle. */}
                                    <div className="cart-product__info">
                                        {/* Nombre del producto. */}
                                        <h5>{item.name}</h5>
                                        {/* Talle seleccionado del producto. */}
                                        <span>Tamaño: {item.size}</span>
                                    </div>
                                    {/* Cierra los datos del producto. */}

                                    {/* Controles para modificar la cantidad. */}
                                    <div className="cart-product__counter">
                                        {/* Botón que resta una unidad de este producto/talle. */}
                                        <button onClick={() => dec(item.id, item.size)}>-</button>
                                        {/* Cantidad actual del producto. */}
                                        <span>{item.quantity}</span>
                                        {/* Botón que suma una unidad de este producto/talle. */}
                                        <button onClick={() => inc(item.id, item.size)}>+</button>
                                    </div>
                                    {/* Cierra los controles de cantidad. */}
                                </div>
                            );
                            // Cierra el retorno de la fila del producto.
                        })}
                        {/* Cierra el recorrido de items. */}

                        {/* Bloque con el subtotal y el botón para continuar. */}
                        <div className="cart-total">
                            {/* Muestra el subtotal calculado. */}
                            <span>Subtotal: ${subtotal}</span>
                            {/* Botón que abre el formulario de compra. */}
                            <Button onClick={onConfirmProducts} isWhite={true}>Confirmar Productos</Button>
                        </div>
                        {/* Cierra el bloque del subtotal. */}
                    </Fragment>
                )}
                {/* Cierra el condicional de la lista de productos. */}

                {/* Si se muestra el formulario y hay items, muestra el formulario. */}
                {showForm && items.length > 0 && (
                    // Fragmento que agrupa el formulario de compra.
                    <Fragment>
                        {/* Formulario: desactiva la validación nativa y usa onSubmit propio. */}
                        <form className="cart-form" noValidate onSubmit={onSubmit}>
                            {/* Etiqueta del nombre, enlazada al input mediante htmlFor/id. */}
                            <label htmlFor={nameId} className="label">Nombre y apellido:</label>
                            {/* Input controlado del nombre y apellido. */}
                            <Input
                                /* Id que coincide con el label para accesibilidad. */
                                id={nameId}
                                /* Tipo de input de texto. */
                                type="text"
                                /* Ancho del campo en caracteres. */
                                size={40}
                                /* Texto de ejemplo cuando el campo está vacío. */
                                placeholder="John Doe"
                                /* Valor controlado por el estado name. */
                                value={name}
                                /* Al escribir: actualiza el valor y marca el campo como tocado. */
                                onChange={(e) => {
                                    // Guarda el texto escrito en el estado.
                                    setName(e.target.value);
                                    // Marca el campo como tocado para habilitar su error.
                                    markTouched("name");
                                }}
                                /* Cantidad máxima de caracteres permitidos. */
                                maxLength={50}
                                /* Indica al Input si debe mostrarse con estilo de error. */
                                error={showError("name")}
                                /* Atributo aria-* que asocia el input con su mensaje de error. */
                                aria-describedby={
                                    /* Sólo apunta al error cuando éste se está mostrando. */
                                    showError("name") ? `${nameId}-error` : undefined
                                }
                                /* Cierra el atributo aria-describedby. */
                            />
                            {/* Si hay error de nombre, muestra el mensaje. */}
                            {showError("name") && (
                                /* Mensaje con role="alert" para anunciarlo a lectores de pantalla. */
                                <small id={`${nameId}-error`} className="error-text" role="alert">
                                    {/* Texto del error de validación del nombre. */}
                                    {errors.name}
                                {/* Cierra el mensaje de error del nombre. */}
                                </small>
                            )}
                            {/* Cierra el condicional del error de nombre. */}

                            {/* Etiqueta de la dirección, enlazada al input mediante htmlFor/id. */}
                            <label htmlFor={addressId} className="label">Dirección:</label>
                            {/* Input controlado de la dirección. */}
                            <Input
                                /* Id que coincide con el label para accesibilidad. */
                                id={addressId}
                                /* Tipo de input de texto. */
                                type="text"
                                /* Ancho del campo en caracteres. */
                                size={50}
                                /* Texto de ejemplo cuando el campo está vacío. */
                                placeholder="Av. Siempre Viva 123"
                                /* Valor controlado por el estado address. */
                                value={address}
                                /* Al escribir: actualiza el valor y marca el campo como tocado. */
                                onChange={(e) => {
                                    // Guarda el texto escrito en el estado.
                                    setAddress(e.target.value);
                                    // Marca el campo como tocado para habilitar su error.
                                    markTouched("address");
                                }}
                                /* Cantidad máxima de caracteres permitidos. */
                                maxLength={100}
                                /* Indica al Input si debe mostrarse con estilo de error. */
                                error={showError("address")}
                                /* Atributo aria-* que asocia el input con su mensaje de error. */
                                aria-describedby={
                                    /* Sólo apunta al error cuando éste se está mostrando. */
                                    showError("address") ? `${addressId}-error` : undefined
                                }
                                /* Cierra el atributo aria-describedby. */
                            />
                            {/* Si hay error de dirección, muestra el mensaje. */}
                            {showError("address") && (
                                /* Mensaje con role="alert" para anunciarlo a lectores de pantalla. */
                                <small id={`${addressId}-error`} className="error-text" role="alert">
                                    {/* Texto del error de validación de la dirección. */}
                                    {errors.address}
                                {/* Cierra el mensaje de error de la dirección. */}
                                </small>
                            )}
                            {/* Cierra el condicional del error de dirección. */}

                            {/* Grupo de opciones de pago con su aria-describedby. */}
                            <fieldset
                                /* Clase para estilizar el grupo de métodos de pago. */
                                className="payment-fieldset"
                                /* Atributo aria-* que asocia el grupo con su mensaje de error. */
                                aria-describedby={
                                    /* Sólo apunta al error cuando éste se está mostrando. */
                                    showError("payment") ? "payment-error" : undefined
                                }
                                /* Cierra el atributo aria-describedby. */
                            >
                                {/* Leyenda que describe el grupo de opciones. */}
                                <legend className="payment-text">Método de pago:</legend>
                                {/* Contenedor de las dos opciones de pago. */}
                                <div className="payment-row">
                                    {/* Etiqueta clickeable del pago en efectivo. */}
                                    <label className="radio-label" htmlFor={cashPaymentId}>
                                        {/* Radio button del pago en efectivo. */}
                                        <input
                                            /* Id que coincide con el label para accesibilidad. */
                                            id={cashPaymentId}
                                            /* Clase para estilizar el radio. */
                                            className="radio"
                                            /* Tipo de control: opción única dentro del grupo. */
                                            type="radio"
                                            /* Nombre del grupo, compartido con la otra opción. */
                                            name="payment"
                                            /* Valor guardado en el estado al elegir efectivo. */
                                            value="cash"
                                            /* Marca el radio si el estado payment es "cash". */
                                            checked={payment === "cash"}
                                            /* Al elegirlo: guarda "cash" y marca el campo como tocado. */
                                            onChange={() => {
                                                // Guarda "cash" como método de pago.
                                                setPayment("cash");
                                                // Marca el grupo como tocado para habilitar su error.
                                                markTouched("payment");
                                            }}
                                            /* Cierra el atributo onChange. */
                                        />
                                        {/* Texto visible de la opción en efectivo. */}
                                        Efectivo
                                    </label>
                                    {/* Cierra la etiqueta de la opción en efectivo. */}

                                    {/* Etiqueta clickeable del pago con tarjeta. */}
                                    <label className="radio-label" htmlFor={cardPaymentId}>
                                        {/* Radio button del pago con débito/crédito. */}
                                        <input
                                            /* Id que coincide con el label para accesibilidad. */
                                            id={cardPaymentId}
                                            /* Clase para estilizar el radio. */
                                            className="radio"
                                            /* Tipo de control: opción única dentro del grupo. */
                                            type="radio"
                                            /* Nombre del grupo, compartido con la otra opción. */
                                            name="payment"
                                            /* Valor guardado en el estado al elegir tarjeta. */
                                            value="card"
                                            /* Marca el radio si el estado payment es "card". */
                                            checked={payment === "card"}
                                            /* Al elegirlo: guarda "card" y marca el campo como tocado. */
                                            onChange={() => {
                                                // Guarda "card" como método de pago.
                                                setPayment("card");
                                                // Marca el grupo como tocado para habilitar su error.
                                                markTouched("payment");
                                            }}
                                            /* Cierra el atributo onChange. */
                                        />
                                        {/* Texto visible de la opción con tarjeta. */}
                                        Débito/Crédito
                                    </label>
                                    {/* Cierra la etiqueta de la opción con tarjeta. */}
                                </div>
                                {/* Cierra el contenedor de las opciones de pago. */}
                            </fieldset>
                            {/* Cierra el grupo de métodos de pago. */}

                            {/* Si no se eligió método de pago, muestra el mensaje de error. */}
                            {showError("payment") && (
                                /* Mensaje con role="alert" para anunciarlo a lectores de pantalla. */
                                <small id="payment-error" className="error-text" role="alert">
                                    {/* Texto del error de validación del pago. */}
                                    {errors.payment}
                                {/* Cierra el mensaje de error del pago. */}
                                </small>
                            )}
                            {/* Cierra el condicional del error de pago. */}

                            {/* Pie del formulario con importes y botones. */}
                            <div className="form-footer">
                                {/* Bloque con el desglose de importes. */}
                                <div className="totals">
                                    {/* Muestra el subtotal de los productos. */}
                                    <span>Productos: ${subtotal}</span>
                                    {/* Muestra los impuestos calculados (5%). */}
                                    <span>Impuestos (5%): ${taxes}</span>
                                    {/* Muestra el total final de la compra. */}
                                    <h5>Total: ${total}</h5>
                                </div>
                                {/* Cierra el desglose de importes. */}

                                {/* Contenedor de los botones del pie. */}
                                <div className="footer-buttons">
                                    {/* Botón que vuelve al listado de productos. */}
                                    <Button type="button" onClick={onBack} withBorder={true}>
                                        {/* Texto del botón de retorno. */}
                                        Volver
                                    </Button>
                                    {/* Botón que envía el formulario y confirma la compra. */}
                                    <Button type="submit" isWhite={true}>
                                        {/* Texto del botón de compra. */}
                                        Comprar
                                    {/* Cierra el botón de compra. */}
                                    </Button>
                                </div>
                                {/* Cierra el contenedor de botones. */}
                            </div>
                            {/* Cierra el pie del formulario. */}
                        </form>
                        {/* Cierra el formulario de compra. */}
                    </Fragment>
                )}
                {/* Cierra el condicional del formulario. */}
            </div>
            {/* Cierra el panel del carrito. */}
        </div>
        // Cierra el fondo oscuro.
    );
    // Cierra el retorno del componente.
};
// Cierra el componente Cart.

export default Cart; // Exporta el componente para usar en otras partes de la aplicación.
