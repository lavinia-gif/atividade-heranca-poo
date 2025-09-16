import Conta from "./conta.js";

class poupanca extends Conta {
    private taxaRendimento: number;

constructor(
        _titular: string,
        _saldo: number,
        _taxaRendimento: number 
        
    ) {
         super(_titular, _saldo);
        this.taxaRendimento = _taxaRendimento;
    }
// fazer método get para taxaRendimento
public gettaxaRendimento(): number {
    return this.taxaRendimento;
}
// fazer método set para taxaRendimento
public settaxaRendimento(taxaRendimento: number):void {
    this.taxaRendimento= this.taxaRendimento;
}

    public renderJuros(): void {
        let saldo: number = this.recuperarSaldo();
        this.setSaldo(saldo + (saldo * this.taxaRendimento))
    }
}
export default poupanca;