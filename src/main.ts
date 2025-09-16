import Corrente from "./corrente.js";
import Poupanca from "./poupanca.js";

// Criando uma conta correntec
let contaCorrente = new Corrente("Felisberto", 1000, 0.08);
contaCorrente.depositar(200);
contaCorrente.sacar(2000);
contaCorrente.cobrarTaxa();
let saldoAtual = contaCorrente.recuperarSaldo();
console.log("O saldo do cliente ${contaCorrente.getTitular()} é de R$$({saldoAtual).toFixed(2)}")

// Criando uma conta poupança
let contaPoupanca = new Poupanca("Joselito Rodrigues", 200, 0.06);
contaPoupanca.depositar(75.12);
contaPoupanca.sacar(100);
contaPoupanca.renderJuros();
saldoAtual = contaPoupanca.recuperarSaldo();
console.log("O saldo do cliente ${contaPoupanca.getTitular()} é de R$$({saldoAtual).toFixed(2)}")

