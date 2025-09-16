import conta from "./conta.js";
class corrente extends conta {
    taxaDeOperacao;
    constructor(_nome, _cpf, _saldo, _limite) {
        super(_nome, _cpf, _saldo, _limite);
        this.taxaDeOperacao = 0.5;
    }
    setTaxaManutencao(taxaDeOperacao) {
        this.taxaDeOperacao = taxaDeOperacao;
    }
    setcobrarTaxa(valor) {
        console.log(`Cobrança de taxa no valor de R$${valor} realizada com sucesso!`);
    }
}
export default corrente;
//# sourceMappingURL=corrente.js.map