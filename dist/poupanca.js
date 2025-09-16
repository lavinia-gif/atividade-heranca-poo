import conta from "./conta.js";
class poupanca extends conta {
    nuIdPoupanca;
    constructor(_nome, _cpf, _saldo, _limite, _nuIdPoupanca) {
        super(_nome, _cpf, _saldo, _limite);
        this.nuIdPoupanca = _nuIdPoupanca;
    }
    getNuIdPoupanca() {
        return this.nuIdPoupanca;
    }
    setNuIdPoupanca(nuIdPoupanca) {
        this.nuIdPoupanca = nuIdPoupanca;
    }
    cobrarTaxa(valor) {
        console.log(`Cobrança de taxa no valor de R$${valor} realizada com sucesso!`);
    }
    depositar(valor) {
        console.log(`Depósito no valor de R$${valor} realizado com sucesso!`);
    }
}
export default poupanca;
//# sourceMappingURL=poupanca.js.map