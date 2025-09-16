import Conta from "./conta.js";

class Corrente extends Conta {
    private taxaManutencao: number;

    constructor(titular: string, saldo: number, taxaManutencao: number) { 
        super(titular, saldo);
        this.taxaManutencao = taxaManutencao;
    }

    // fazer método get para taxaManutencao
    public gettaxaManutencao(): number {
        return this.taxaManutencao;
    }
   // fazer método set para taxaManutencao
   public setManutencao(taxaRendimento: number):void {
    this.taxaManutencao= this.taxaManutencao;
}

    public cobrarTaxa(): void {
        let juros = this.getSaldo() * this.taxaManutencao;
        this.setSaldo(this.getSaldo() - juros);
    }
}

export default Corrente;
