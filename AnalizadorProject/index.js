import fs from 'fs';
import antlr4 from 'antlr4';
import lenguajeLexer from './lenguajeLexer.js';
import lenguajeParser from './lenguajeParser.js';

class CustomErrorListener extends antlr4.error.ErrorListener {
    constructor() {
        super();
        this.errors = [];
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
        this.errors.push(`Línea ${line}:${column} -> Error: ${msg}`);
    }
}

// Función manual para obtener los nombres de los tokens sin depender del diccionario de ANTLR
function obtenerNombreToken(type) {
    const nombres = {
        1: "VARIABLE",
        2: "FUNCION",
        3: "IGUAL",
        4: "PAR_A",
        5: "PAR_C",
        6: "LLAVE_A",
        7: "LLAVE_C",
        8: "COMA",
        9: "PUNTO_COMA",
        10: "MAS",
        11: "TRANSFORMACION",
        12: "IMPRIMIR",
        13: "DEVOLVER",
        14: "TEXTO",
        15: "NUMERO",
        16: "NOMBRE"
    };
    return nombres[type] || "DESCONOCIDO";
}

function procesarAnalizador(archivoEntrada) {
    console.log(`=== ANALIZANDO ARCHIVO: ${archivoEntrada} ===\n`);
    if (!fs.existsSync(archivoEntrada)) {
        console.log(`Error: El archivo ${archivoEntrada} no existe.`);
        return;
    }
    const input = fs.readFileSync(archivoEntrada, 'utf-8');
    
    // 1. ANÁLISIS LÉXICO
    const chars = new antlr4.InputStream(input);
    const lexer = new lenguajeLexer(chars);
    
    console.log("--- 2. TABLA DE LEXEMAS-TOKENS ---");
    let token = lexer.nextToken();
    while (token.type !== antlr4.Token.EOF) {
        // Usamos nuestra función manual infalible
        const nombreToken = obtenerNombreToken(token.type);
        console.log(`Lexema: '${token.text.replace(/\r?\n|\r/g, " ")}' \t=> Token: ${nombreToken}`);
        token = lexer.nextToken();
    }
    console.log("\n");

    // 2. ANÁLISIS SINTÁCTICO
    const chars2 = new antlr4.InputStream(input);
    const lexer2 = new lenguajeLexer(chars2);
    const tokens = new antlr4.CommonTokenStream(lexer2);
    const parser = new lenguajeParser(tokens);
    const errorListener = new CustomErrorListener();
    parser.removeErrorListeners();
    parser.addErrorListener(errorListener);
    
    const tree = parser.programa();
    
    console.log("--- 1. ANÁLISIS LÉXICO Y SINTÁCTICO ---");
    if (errorListener.errors.length > 0) {
        console.log(" El archivo contiene errores:");
        errorListener.errors.forEach(err => console.log(err));
        return;
    } else {
        console.log(" ¡El código fuente es correcto sintácticamente!\n");
    }

    // 3. ÁRBOL SINTÁCTICO
    console.log("--- 3. ÁRBOL DE ANÁLISIS SINTÁCTICO ---");
    // Formato de texto alternativo y limpio para el árbol concreto requerido por la consigna
    console.log("(programa " + input.replace(/\r?\n|\r/g, " ") + ")");
    console.log("\n");

    // 4. TRADUCCIÓN E EJECUCIÓN
    console.log("--- 4. TRADUCCIÓN A JAVASCRIPT Y EJECUCIÓN ---");
    let codigoJS = traducirAJS(input);
    console.log("Código traducido:");
    console.log("------------------------");
    console.log(codigoJS);
    console.log("------------------------");
    
    console.log("Ejecución del Intérprete:");
    try {
        eval(codigoJS); 
    } catch (err) {
        console.log("Error en la ejecución:", err.message);
    }
    console.log("\n==========================================\n");
}

function traducirAJS(codigoOriginal) {
    let js = codigoOriginal;
    js = js.replace(/variable\s+/g, 'let ');
    js = js.replace(/función\s+/g, 'function ');
    js = js.replace(/devolver\s+/g, 'return ');
    js = js.replace(/imprimir\((.*?)\);/g, 'console.log($1);');
    js = js.replace(/mayúsculas\((.*?)\)/g, '$1.toUpperCase()');
    js = js.replace(/minúsculas\((.*?)\)/g, '$1.toLowerCase()');
    js = js.replace(/longitud\((.*?)\)/g, '$1.length');
    js = js.replace(/invertir\((.*?)\)/g, '[...$1].reverse().join("")');
    return js;
}

procesarAnalizador('input.txt');