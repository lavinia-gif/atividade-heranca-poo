import conta from "./conta.js";
declare class corrente extends conta {
    private taxaDeOperacao;
    constructor(_nome: string, _cpf: string, _saldo: number, _limite: number);
    setTaxaManutencao(taxaDeOperacao: number): void;
    setcobrarTaxa(valor: number): void;
}
export default corrente;
//# sourceMappingURL=corrente.d.ts.map