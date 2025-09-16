declare class conta {
    private nome;
    private cpf;
    private saldo;
    private titular;
    constructor(_nome: string, _cpf: string, _saldo: number, _titular: number);
    getNome(): string;
    getCpf(): string;
    getSaldo(): number;
    getTitular(): number;
    setNome(_nome: string): void;
    setCpf(_cpf: string): void;
    setSaldo(_saldo: number): void;
    setTitular(_titular: number): void;
    sacar(valor: number): void;
    recuperarSaldo(): number;
    depositar(valor: number): void;
}
export default conta;
//# sourceMappingURL=conta.d.ts.map