class conta {
    nome;
    cpf;
    saldo;
    titular;
    constructor(_nome, _cpf, _saldo, _titular) {
        this.nome = _nome;
        this.cpf = _cpf;
        this.saldo = _saldo;
        this.titular = _titular;
    }
    getNome() {
        return this.nome;
    }
    getCpf() {
        return this.cpf;
    }
    getSaldo() {
        return this.saldo;
    }
    getTitular() {
        return this.titular;
    }
    setNome(_nome) {
        this.nome = _nome;
    }
    setCpf(_cpf) {
        this.cpf = _cpf;
    }
    setSaldo(_saldo) {
        this.saldo = _saldo;
    }
    setTitular(_titular) {
        this.titular = _titular;
    }
    sacar(valor) {
        console.log(`Saque no valor de R$${valor} realizado com sucesso!`);
    }
    recuperarSaldo() {
        return this.saldo;
    }
    depositar(valor) {
        console.log(`Depósito no valor de R$${valor} realizado com sucesso!`);
    }
}
export default conta;
//# sourceMappingURL=conta.js.map