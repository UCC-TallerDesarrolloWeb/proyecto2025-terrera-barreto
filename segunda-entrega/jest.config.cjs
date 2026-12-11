// Configuración de Jest para testear los componentes de React con jsdom.
module.exports = { // exporta la configuración en formato CommonJS para Jest
    // Simula un navegador para poder renderizar los componentes.
    testEnvironment: "jsdom",
    // Busca los archivos de test dentro de src.
    roots: ["<rootDir>/src"],
    // Carga los matchers de jest-dom después de preparar el entorno.
    setupFilesAfterEnv: ["<rootDir>/jest.setup.cjs"],
    moduleNameMapper: { // traduce las rutas de importación a ubicaciones reales para Jest
        // Replica los alias definidos en vite.config.js.
        "^@/(.*)$": "<rootDir>/src/$1", // alias general a src
        "^@components/(.*)$": "<rootDir>/src/components/$1", // alias a los componentes
        "^@pages/(.*)$": "<rootDir>/src/pages/$1", // alias a las páginas
        "^@assets/(.*)$": "<rootDir>/src/assets/$1", // alias a los recursos
        "^@styles/(.*)$": "<rootDir>/src/styles/$1", // alias a los estilos
        "^@api/(.*)$": "<rootDir>/src/api/$1", // alias a la API
        "^@utils/(.*)$": "<rootDir>/src/utils/$1", // alias a utilidades
        "^@store/(.*)$": "<rootDir>/src/store/$1", // alias al store
        "^@context/(.*)$": "<rootDir>/src/context/$1", // alias a los contextos
        // Evita que Jest intente procesar los archivos de estilos.
        "\\.(css|scss)$": "<rootDir>/__mocks__/styleMock.cjs", // reemplaza estilos por un objeto vacío
        // Reemplaza las imágenes importadas por un texto simple.
        "\\.(png|jpg|jpeg|gif|svg)$": "<rootDir>/__mocks__/fileMock.cjs", // reemplaza imágenes por un texto fijo
    }, // cierra la configuración de alias y mocks
}; // cierra la configuración exportada
