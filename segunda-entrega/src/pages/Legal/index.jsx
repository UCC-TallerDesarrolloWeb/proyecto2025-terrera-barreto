import { Link, useParams } from "react-router-dom"; // Importa Link para navegar y useParams para leer los parámetros de la URL.

const policies = { // Objeto con el contenido de cada política legal disponible.
    terminos: { // Política de términos y condiciones.
        title: "Términos y Condiciones", // Título que se muestra en la página.
        paragraphs: [ // Arreglo con los párrafos del documento.
            "Al realizar un pedido a través de Mmmenú aceptás estos términos y condiciones.", // Primer párrafo: aceptación de los términos.
            "Los precios publicados incluyen los impuestos indicados al finalizar la compra. Los pedidos están sujetos a disponibilidad y al horario de atención.", // Segundo párrafo: precios, impuestos y disponibilidad.
            "Las entregas se realizan dentro de las zonas habilitadas de Córdoba. El tiempo estimado puede variar según la demanda.", // Tercer párrafo: zonas de entrega y tiempos.
        ], // Cierra el arreglo de párrafos de términos.
    }, // Cierra la política de términos.
    privacidad: { // Política de privacidad.
        title: "Política de Privacidad", // Título que se muestra en la página.
        paragraphs: [ // Arreglo con los párrafos del documento.
            "En Mmmenú recopilamos únicamente los datos necesarios para procesar tu pedido: nombre, dirección y método de pago.", // Primer párrafo: datos que se recopilan.
            "La información no se comparte con terceros ajenos a la operación de entrega.", // Segundo párrafo: no compartir con terceros.
            "Podés solicitar la eliminación de tus datos escribiendo a soporte@mmmenu.com.", // Tercer párrafo: cómo pedir la eliminación de datos.
        ], // Cierra el arreglo de párrafos de privacidad.
    }, // Cierra la política de privacidad.
    cookies: { // Política de cookies y almacenamiento local.
        title: "Política de Cookies", // Título que se muestra en la página.
        paragraphs: [ // Arreglo con los párrafos del documento.
            "Mmmenú utiliza el almacenamiento local del navegador para recordar tu carrito y tus compras recientes.", // Primer párrafo: uso del almacenamiento local.
            "No utilizamos cookies publicitarias ni de seguimiento de terceros.", // Segundo párrafo: ausencia de cookies de seguimiento.
            "Podés borrar estos datos desde la configuración de tu navegador en cualquier momento.", // Tercer párrafo: cómo borrar los datos.
        ], // Cierra el arreglo de párrafos de cookies.
    }, // Cierra la política de cookies.
}; // Cierra el objeto de políticas.

/**
 * Página legal que muestra la política indicada en la URL.
 * @method Legal
 * @return {JSX.Element} Política legal o mensaje de página no encontrada.
 */
const Legal = () => { // Componente que muestra la política indicada en la URL.
    const { slug } = useParams(); // Lee el parámetro de la ruta (terminos, privacidad o cookies).
    const policy = policies[slug]; // Busca la política que coincida con ese slug.

    if (!policy) { // Si el slug no corresponde a ninguna política:
        return ( // Devuelve la página de "no encontrada".
            // Contenedor principal de la página legal.
            <div className="legal">
                {/* Mensaje de error. */}
                <h2>Página no encontrada</h2>
                {/* Explicación del error. */}
                <p>La sección que buscás no existe.</p>
                {/* Enlace para volver al inicio de la aplicación. */}
                <Link className="legal__back" to="/">Volver al inicio</Link>
            </div>
            // Cierra el contenedor de la página no encontrada.
        );
        // Cierra el retorno del caso sin política.
    } // Cierra el condicional de política inexistente.

    return ( // Devuelve la política seleccionada.
        // Contenedor principal de la página legal.
        <div className="legal">
            {/* Título de la política elegida. */}
            <h2>{policy.title}</h2>
            {/* Recorre y muestra cada párrafo de la política. */}
            {policy.paragraphs.map((text, index) => (
                // Párrafo con clave única formada por el slug y el índice.
                <p key={`${slug}-${index}`}>{text}</p>
            ))}
            {/* Cierra el recorrido de párrafos. */}
            {/* Enlace para volver al inicio de la aplicación. */}
            <Link className="legal__back" to="/">Volver al inicio</Link>
        </div>
        // Cierra el contenedor de la política.
    );
    // Cierra el retorno del componente.
};
// Cierra el componente Legal.

export default Legal; // Exporta el componente para usarlo en las rutas de la aplicación.
