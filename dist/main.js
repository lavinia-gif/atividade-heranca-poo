import corrente from "./corrente.js";
import poupanca from "./poupanca.js";
// Criando uma conta corrente
let contaCorrente = new corrente("João Silva", "123.456.789-00", 1000, 500);
contaCorrente.depositar(200);
contaCorrente.sacar(2000);
contaCorrente.setcobrarTaxa(0.08);
console.log(contaCorrente);
// Criando uma conta poupança
let contaPoupanca = new poupanca("joselito Rodrigues", "987.654.321-00", 1500, 300, 1);
contaPoupanca.depositar(500);
contaPoupanca.sacar(100);
contaPoupanca.cobrarTaxa(0.05);
console.log(contaPoupanca);
console.log(`Número da Poupança: ${contaPoupanca.getNuIdPoupanca()}`);
//# sourceMappingURL=main.js.map