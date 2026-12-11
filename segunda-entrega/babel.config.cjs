// Configuración de Babel para que Jest entienda JSX y la sintaxis moderna.
// Se usa el formato .cjs porque el proyecto es ESM ("type": "module").
module.exports = { // exporta la configuración en formato CommonJS para Jest
    presets: [ // lista los presets (grupos de transformaciones) que se aplican al código
        // Transforma la sintaxis moderna al JavaScript que ejecuta Node.
        ["@babel/preset-env", { targets: { node: "current" } }], // ajusta el código a la versión de Node actual
        // Compila JSX sin necesidad de importar React (runtime automático).
        ["@babel/preset-react", { runtime: "automatic" }], // convierte el JSX en llamadas automáticas a React
    ], // cierra la lista de presets
}; // cierra la configuración exportada
