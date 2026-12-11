import js from '@eslint/js' // importa la configuración de reglas base de JavaScript
import globals from 'globals' // importa la lista de variables globales conocidas
import react from 'eslint-plugin-react' // importa el plugin de reglas de React
import reactHooks from 'eslint-plugin-react-hooks' // importa el plugin de reglas de hooks
import reactRefresh from 'eslint-plugin-react-refresh' // importa el plugin de React Refresh
import { defineConfig, globalIgnores } from 'eslint/config' // importa las utilidades para definir la configuración

export default defineConfig([ // exporta la configuración principal de ESLint
  globalIgnores(['dist']), // excluye la carpeta dist del análisis
  { // inicia un bloque de configuración
    files: ['**/*.{js,jsx}'], // aplica este bloque a archivos js y jsx
    extends: [ // incorpora configuraciones ya definidas
      js.configs.recommended, // agrega las reglas recomendadas de JavaScript
      reactHooks.configs['recommended-latest'], // agrega las reglas recomendadas de hooks
      reactRefresh.configs.vite, // agrega las reglas de React Refresh para Vite
    ], // cierra las configuraciones heredadas
    plugins: { // registra plugins adicionales
      react, // habilita el plugin de React
    }, // cierra los plugins
    rules: { // define reglas propias
      'react/jsx-uses-vars': 'error', // cuenta el uso en JSX para evitar falsos "no usada"
    }, // cierra las reglas
    languageOptions: { // ajusta las opciones del lenguaje
      ecmaVersion: 2020, // indica la versión de ECMAScript aceptada
      globals: globals.browser, // reconoce las variables globales del navegador
      parserOptions: { // configura el analizador sintáctico
        ecmaFeatures: { // activa características del lenguaje
          jsx: true, // habilita el análisis de JSX
        }, // cierra las características
      }, // cierra las opciones del analizador
    }, // cierra las opciones del lenguaje
  }, // cierra el bloque de configuración
  { // configura los archivos de test con los globales de Jest
    files: ['src/__tests__/**/*.{js,jsx}'], // aplica este bloque a los tests
    languageOptions: { // amplía las opciones del lenguaje
      globals: { ...globals.browser, ...globals.jest, ...globals.node }, // navegador + Jest + Node
    }, // cierra las opciones del lenguaje
  }, // cierra el bloque de tests
  { // configura los archivos CommonJS (Babel, Jest y mocks)
    files: ['**/*.cjs'], // aplica este bloque a los archivos .cjs
    languageOptions: { // habilita los globales de Node
      globals: globals.node, // reconoce require, module, __dirname, etc.
    }, // cierra las opciones del lenguaje
  }, // cierra el bloque de archivos CommonJS
]) // cierra la configuración exportada
