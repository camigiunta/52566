import antlr4 from 'antlr4';

const serializedATN = [
    3, 24715, 42794, 33075, 47597, 16764, 15335, 30594, 2888, 2, 17, 63, 8, 
    1, 4, 2, 9, 2, 4, 3, 9, 3, 4, 4, 9, 4, 4, 5, 9, 5, 4, 6, 9, 6, 4, 7, 
    9, 7, 4, 8, 9, 8, 4, 9, 9, 9, 4, 10, 9, 10, 4, 11, 9, 11, 4, 12, 9, 
    12, 4, 13, 9, 13, 4, 14, 9, 14, 4, 15, 9, 15, 4, 16, 9, 16, 3, 2, 3, 
    2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3, 3, 3, 3, 3, 3, 3, 3, 
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 3, 4, 3, 5, 3, 5, 3, 6, 3, 6, 3, 
    7, 3, 7, 3, 8, 3, 8, 3, 9, 3, 9, 3, 10, 3, 10, 3, 11, 3, 11, 3, 12, 
    3, 12, 3, 13, 3, 13, 3, 14, 3, 14, 3, 15, 3, 15, 3, 16, 3, 16, 2, 2, 
    17, 3, 3, 5, 4, 7, 5, 9, 6, 11, 7, 13, 8, 15, 9, 17, 10, 19, 11, 21, 
    12, 23, 13, 25, 14, 27, 15, 29, 16, 31, 17, 3, 2, 2, 2, 3, 33, 3, 2, 
    2, 2, 5, 42, 3, 2, 2, 2, 7, 51, 3, 2, 2, 2, 9, 53, 3, 2, 2, 2, 11, 
    55, 3, 2, 2, 2, 13, 57, 3, 2, 2, 2, 15, 59, 3, 2, 2, 2, 17, 61, 3, 
    2, 2, 2, 19, 63, 3, 2, 2, 2, 21, 65, 3, 2, 2, 2, 23, 67, 3, 2, 2, 2, 
    25, 69, 3, 2, 2, 2, 27, 71, 3, 2, 2, 2, 29, 73, 3, 2, 2, 2, 31, 75, 
    3, 2, 2, 2, 33, 34, 7, 120, 2, 2, 34, 35, 7, 99, 2, 2, 35, 36, 7, 116, 
    2, 2, 36, 37, 7, 107, 2, 2, 37, 38, 7, 99, 2, 2, 38, 39, 7, 100, 2, 
    2, 39, 40, 7, 107, 2, 2, 40, 41, 7, 116, 2, 2, 41, 4, 3, 2, 2, 2, 42, 
    43, 7, 104, 2, 2, 43, 44, 7, 119, 2, 2, 44, 45, 7, 112, 2, 2, 45, 46, 
    7, 101, 2, 2, 46, 47, 7, 107, 2, 2, 47, 48, 7, 113, 2, 2, 48, 49, 7, 
    112, 2, 2, 49, 50, 7, 116, 2, 2, 50, 6, 3, 2, 2, 2, 51, 52, 7, 61, 
    2, 2, 52, 8, 3, 2, 2, 2, 53, 54, 7, 42, 2, 2, 54, 10, 3, 2, 2, 2, 55, 
    56, 7, 43, 2, 2, 56, 12, 3, 2, 2, 2, 57, 58, 7, 125, 2, 2, 58, 14, 
    3, 2, 2, 2, 59, 60, 7, 127, 2, 2, 60, 16, 3, 2, 2, 2, 61, 62, 7, 46, 
    2, 2, 62, 18, 3, 2, 2, 2, 63, 64, 7, 63, 2, 2, 64, 20, 3, 2, 2, 2, 
    65, 66, 7, 45, 2, 2, 66, 22, 3, 2, 2, 2, 67, 68, 7, 95, 2, 2, 68, 24, 
    3, 2, 2, 2, 69, 70, 7, 36, 2, 2, 70, 26, 3, 2, 2, 2, 71, 72, 7, 50, 
    2, 2, 72, 28, 3, 2, 2, 2, 73, 74, 7, 93, 2, 2, 74, 30, 3, 2, 2, 2, 
    75, 76, 7, 34, 2, 2, 76, 32, 3, 2, 2, 2, 2, 2,
];

export default class lenguajeLexer extends antlr4.Lexer {
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
    static modeNames = [ "DEFAULT_MODE" ];
    static RULE_VARIABLE = 1; static RULE_FUNCION = 2; static RULE_IGUAL = 3;
    static RULE_PAR_A = 4; static RULE_PAR_C = 5; static RULE_LLAVE_A = 6;
    static RULE_LLAVE_C = 7; static RULE_COMA = 8; static RULE_PUNTO_COMA = 9;
    static RULE_MAS = 10; static RULE_TRANSFORMACION = 11; static RULE_IMPRIMIR = 12;
    static RULE_DEVOLVER = 13; static RULE_TEXTO = 14; static RULE_NUMERO = 15;
    static RULE_NOMBRE = 16; static RULE_WS = 17;

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.LexerATNSimulator(this, serializedATN, []);
    }

    get grammarFileName() { return "lenguaje.g4"; }
    get literalNames() { return [ null, "'variable'", "'función'", "'='", "'('", "')'", "'{'", "'}'", "','", "';'", "'+'" ]; }
    get symbolicNames() { return [ null, "VARIABLE", "FUNCION", "IGUAL", "PAR_A", "PAR_C", "LLAVE_A", "LLAVE_C", "COMA", "PUNTO_COMA", "MAS", "TRANSFORMACION", "IMPRIMIR", "DEVOLVER", "TEXTO", "NUMERO", "NOMBRE", "WS" ]; }
}

// Sobrescribir dinámicamente con soporte estricto para fábricas de tokens modernas (ANTLR v4.13+)
lenguajeLexer.prototype.nextToken = function() {
    const input = this._input;
    this._tokenStartCharIndex = input.index;
    this._tokenStartLine = this._line;
    this._tokenStartCharPositionInLine = this._charPositionInLine;

    if (input.LA(1) === antlr4.Token.EOF) {
        return this._factory.create([this, input], antlr4.Token.EOF, null, antlr4.Token.DEFAULT_CHANNEL, input.index, input.index, this._line, this._charPositionInLine);
    }

    let c = String.fromCharCode(input.LA(1));
    while (c === ' ' || c === '\t' || c === '\r' || c === '\n') {
        if (c === '\n') { this._line++; this._charPositionInLine = 0; }
        else { this._charPositionInLine++; }
        input.consume();
        if (input.LA(1) === antlr4.Token.EOF) {
            return this._factory.create([this, input], antlr4.Token.EOF, null, antlr4.Token.DEFAULT_CHANNEL, input.index, input.index, this._line, this._charPositionInLine);
        }
        c = String.fromCharCode(input.LA(1));
    }

    this._tokenStartCharIndex = input.index;
    this._tokenStartCharPositionInLine = this._charPositionInLine;
    let startIdx = input.index;
    c = String.fromCharCode(input.LA(1));

    const crearTokenInterno = (type, text) => {
        return this._factory.create([this, input], type, text, antlr4.Token.DEFAULT_CHANNEL, startIdx, input.index - 1, this._tokenStartLine, this._tokenStartCharPositionInLine);
    };

    if (c === '"') {
        input.consume(); this._charPositionInLine++;
        while (String.fromCharCode(input.LA(1)) !== '"' && input.LA(1) !== antlr4.Token.EOF) {
            this._charPositionInLine++;
            input.consume();
        }
        input.consume(); this._charPositionInLine++;
        let text = input.strdata.slice(startIdx, input.index);
        return crearTokenInterno(14, text);
    }

    if (c === '=') { input.consume(); this._charPositionInLine++; return crearTokenInterno(3, "="); }
    if (c === '(') { input.consume(); this._charPositionInLine++; return crearTokenInterno(4, "("); }
    if (c === ')') { input.consume(); this._charPositionInLine++; return crearTokenInterno(5, ")"); }
    if (c === '{') { input.consume(); this._charPositionInLine++; return crearTokenInterno(6, "{"); }
    if (c === '}') { input.consume(); this._charPositionInLine++; return crearTokenInterno(7, "}"); }
    if (c === ',') { input.consume(); this._charPositionInLine++; return crearTokenInterno(8, ","); }
    if (c === ';') { input.consume(); this._charPositionInLine++; return crearTokenInterno(9, ";"); }
    if (c === '+') { input.consume(); this._charPositionInLine++; return crearTokenInterno(10, "+"); }

    if (/[0-9]/.test(c)) {
        while (/[0-9]/.test(String.fromCharCode(input.LA(1)))) {
            input.consume(); this._charPositionInLine++;
        }
        let text = input.strdata.slice(startIdx, input.index);
        return crearTokenInterno(15, text);
    }

    if (/[a-zA-Z_áéíóúüñÑ]/.test(c)) {
        while (/[a-zA-Z0-9_áéíóúüñÑ]/.test(String.fromCharCode(input.LA(1)))) {
            input.consume(); this._charPositionInLine++;
        }
        let text = input.strdata.slice(startIdx, input.index);
        
        if (text === "variable") return crearTokenInterno(1, text);
        if (text === "función") return crearTokenInterno(2, text);
        if (["mayúsculas", "minúsculas", "longitud", "invertir", "reemplazar"].includes(text)) return crearTokenInterno(11, text);
        if (text === "imprimir") return crearTokenInterno(12, text);
        if (text === "devolver") return crearTokenInterno(13, text);
        
        return crearTokenInterno(16, text);
    }

    input.consume(); this._charPositionInLine++;
    return crearTokenInterno(-1, c);
};
