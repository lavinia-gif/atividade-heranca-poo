import conta from "./conta.js";
declare class poupanca extends conta {
    private nuIdPoupanca;
    constructor(_nome: string, _cpf: string, _saldo: number, _limite: number, _nuIdPoupanca: number);
    getNuIdPoupanca(): number;
    setNuIdPoupanca(nuIdPoupanca: number): void;
    cobrarTaxa(valor: number): void;
    depositar(valor: number): void;
}
export default poupanca;
//# sourceMappingURL=poupanca.d.ts.map