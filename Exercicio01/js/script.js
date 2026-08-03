class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    console.log(`Olá, meu nome é ${this.nome} e trabalho como ${this.cargo}.`); // [cite: 11]
  }

  calcularBonus() {
    return this.#salario * 0.1;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    if (valor > 0) {
      this.#salario += valor;
    }
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, salario, linguagem) {
    super(nome, 'Desenvolvedor', salario);
    this.linguagem = linguagem;
  }

  calcularBonus() {
    return this.verSalario() * 0.2;
  }
}

class Designer extends Funcionario {
  constructor(nome, salario, ferramenta) {
    super(nome, 'Designer', salario);
    this.ferramenta = ferramenta;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

const dev = new Desenvolvedor('Lucas', 5000, 'JavaScript');
const designer = new Designer('Marina', 4500, 'Figma');

console.log('=== EXERCÍCIO 1: SISTEMA DE FUNCIONÁRIOS ===');

dev.apresentar();
console.log(`Linguagem: ${dev.linguagem}`);
console.log(`Salário Atual: R$ ${dev.verSalario()}`);
console.log(`Bônus Calculado: R$ ${dev.calcularBonus()}\n`);

designer.apresentar();
console.log(`Ferramenta: ${designer.ferramenta}`);
console.log(`Salário Atual: R$ ${designer.verSalario()}`);
console.log(`Bônus Calculado: R$ ${designer.calcularBonus()}`);
