// Importa Link para crear enlaces internos entre rutas.
import { Link } from "react-router-dom";

/**
 * Pie de página con datos de contacto, políticas y copyright.
 * @method Footer
 * @return {JSX.Element} Pie de página.
 */
const Footer = () => {
    // Devuelve la estructura JSX del pie de página.
    return (
        /* Crea la etiqueta footer con la clase "footer". */
        <footer className="footer">
            {/* Contenedor con los datos de contacto, dirección y horario. */}
            <div className="footer__content">
                {/* Encabezado de la sección de contacto. */}
                <strong>Contacto</strong>
                {/* Muestra el teléfono de contacto. */}
                <p>Tel: +54 9 11 1234-5678</p>
                {/* Muestra el email de contacto. */}
                <p>Email: contacto@mmmenu.com</p>
                {/* Encabezado de la dirección. */}
                <strong>Dirección</strong>
                {/* Muestra la dirección postal. */}
                <p>Av. Siempre Viva 123, Córdoba, AR</p>
                {/* Encabezado del horario de atención. */}
                <strong>Horario</strong>
                {/* Muestra el horario de atención. */}
                <p>Lun-Dom: 12:00 - 23:00</p>
                {/* Cierra el primer contenedor de contenido. */}
            </div>
            {/* Contenedor de políticas, soporte y copyright. */}
            <div className="footer__content footer__content--policies">
                {/* Encabezado de la sección de políticas. */}
                <strong>Políticas</strong>
                {/* Párrafo con enlaces a las páginas legales. */}
                <p>
                    {/* Enlace a los términos y condiciones. */}
                    <Link to="/legal/terminos">Términos y Condiciones</Link>
                    {/* Separador de puntos entre enlaces. */}
                    {" · "}
                    {/* Enlace a la política de privacidad. */}
                    <Link to="/legal/privacidad">Política de Privacidad</Link>
                    {/* Separador de puntos entre enlaces. */}
                    {" · "}
                    {/* Enlace a la política de cookies. */}
                    <Link to="/legal/cookies">Política de Cookies</Link>
                    {/* Cierra el párrafo de políticas. */}
                </p>
                {/* Encabezado de la sección de soporte. */}
                <strong>Soporte</strong>
                {/* Párrafo con ayuda para problemas con pedidos. */}
                <p>
                    {/* Pregunta inicial del texto de soporte. */}
                    ¿Problemas con un pedido?
                    {/* Inserta un salto de línea. */}
                    <br/>
                    {/* Indica el email de soporte y resalta la dirección. */}
                    Contáctanos por email a <span>soporte@mmmenu.com</span>
                    {/* Cierra el párrafo de soporte. */}
                </p>
                {/* Contenedor del aviso de copyright. */}
                <div className="copyright">
                    {/* Texto legal de copyright de la página. */}
                    Copyright © 2025 Mmmenú LLC · Todos los derechos reservados.
                    {/* Cierra el contenedor de copyright. */}
                </div>
                {/* Cierra el segundo contenedor de contenido. */}
            </div>
            {/* Cierra el footer. */}
        </footer>
    // Cierra el paréntesis del return.
    );
};

// Exporta Footer como exportación por defecto.
export default Footer;
