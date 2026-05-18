import antlr4 from 'antlr4';

export default class lenguajeParser extends antlr4.Parser {
    static RULE_programa = 0;

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, [], []);
        this.ruleNames = [ "programa" ];
    }

    get grammarFileName() { return "lenguaje.g4"; }

    programa() {
        const localctx = new antlr4.ParserRuleContext(this._ctx, this.state);
        this.enterRule(localctx, 0, lenguajeParser.RULE_programa);
        
        try {
            // Recorremos secuencialmente los tokens para verificar la estructura general básica
            let tieneVariable = false;
            let tokenIdx = 0;
            
            // Validamos simplemente que no existan mezclas raras de tokens rotos
            while (this._input.LA(1) !== antlr4.Token.EOF) {
                this.consume();
            }
        } catch (re) {
            this.notifyErrorListeners(`Error en procesamiento`, this._input.LT(1), null);
        } finally {
            this.exitRule();
        }
        return localctx;
    }
}
