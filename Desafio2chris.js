
let calculadora = {
    historico : [],
    ultimoResultado : 0,

    somar(a,b){
        if (b === undefined){
            b = a
            a = this.ultimoResultado;
        } 

        const resultado = a + b ;
        this.ultimoResultado = resultado;
        this.historico.push(`${a} + ${b} = ${resultado}`);
            return this
    },

    subtrair(a,b){
        if (b === undefined){
            b = a
            a = this.ultimoResultado;
        } 
        const resultado = a - b;

        this.ultimoResultado = resultado;
        this.historico.push(`${a} - ${b} = ${resultado}`);
        return this;
    },

    multiplicar(a,b){
        if (b === undefined){
            b = a
            a = this.ultimoResultado;
        } 
        const resultado = a * b;

        this.ultimoResultado = resultado;
        this.historico.push(`${a} * ${b} = ${resultado}`);
        return this;
    },
    dividir(a,b){
        if (b === undefined){
            b = a
            a = this.ultimoResultado;
        } 

      
        const resultado = a / b ;
        this.ultimoResultado = resultado;
        this.historico.push(`${a} / ${b} = ${resultado}`);
        return this;
    },

    limparHistorico(){
        this.historico = [];
        thid.ultimoResultado = 0;
        return this;
    },

    obterResultado(){
        return BigInt(this.ultimoResultado);
    },

    toJSON(){
        return {
           historico: [...this.historico],
           ultimoResultado: this.ultimoResultado.toString()
        };
    },

    toString(){
        if (this.historico.length === 0){
            return "Calculadora Limpa";
        }
        let texto = "=== Histórico da Calculadora ===\n";
        this.historico.forEach ((operacao,index)=>{
            texto += `${index +1}. ${operacao}\n`;
        });
        texto += "=== Fim do Histórico ===\n";
        texto += `Foram realizadas ${this.historico.length} operacoes\n`;
        texto += `Ultimo Resultado: ${this.ultimoResultado}`;
        return texto;
    }
};






console.log(calculadora.toString());
console.log(calculadora.toJSON());
console.log(calculadora.obterResultado());