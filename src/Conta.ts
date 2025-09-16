abstract class Conta {   
    private titular: string;
    private saldo : number;

    constructor(titular: string, saldo: number) { 
        this.titular = titular;
        this.saldo = saldo;
    }

    public getSaldo(): number {
        return this.saldo;
    }

    public getTitular(): string {
        return this.titular;
    }

    public setSaldo(valorNovo: number): void {
        this.saldo = valorNovo;
    }

    public depositar(valor: number): void {
        this.saldo += valor;
        console.log(`Depósito de R$${valor} realizado com sucesso!`);
    }
// precisa verificar se o saldo é suficiente para o saq
public(valor: number): void {

  if (valor <= 0) {
        console.log("O valor do saque deve ser maior que zero.");
    } else if (valor > this.saldo) {
        console.log("Saldo insuficiente para realizar o saque.");
    } else {
        this.saldo -= valor;
        console.log(`Saque de R$${valor} realizado com sucesso!`);
    }
}
       
    public sacar(valor: number): void {     
        this.saldo -= valor;
        console.log(`Saque de R$${valor} realizado com sucesso!`);
    }

    public recuperarSaldo(): number {
        return this.saldo;
    }
}
export default Conta;
