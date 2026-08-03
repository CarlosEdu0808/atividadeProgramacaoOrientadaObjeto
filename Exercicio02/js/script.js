class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    return `${this.marca} ${this.modelo}`;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }

  getDiaria() {
    return this.#diaria;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `${super.descricao()} - ${this.portas} portas`;
  }

  calcularAluguel(dias) {
    const taxaManutencao = 50;
    return super.calcularAluguel(dias) + taxaManutencao;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `${super.descricao()} - ${this.cilindradas}cc`;
  }

  calcularAluguel(dias) {
    return super.calcularAluguel(dias) * 0.95;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  removerVeiculo(modelo) {
    this.veiculos = this.veiculos.filter(
      (v) => v.modelo.toLowerCase() !== modelo.toLowerCase()
    );
  }

  listarVeiculos() {
    console.log("--- Veículos na Locadora ---");
    this.veiculos.forEach((v) => console.log(v.descricao()));
  }

  calcularTotal(dias) {
    return this.veiculos.reduce(
      (total, veiculo) => total + veiculo.calcularAluguel(dias),
      0
    );
  }
}

console.log("=== EXERCÍCIO 2: LOCADORA DE VEÍCULOS ===");

const carro1 = new Carro("Toyota", "Corolla", 150, 4); 
const moto1 = new Moto("Honda", "CB 500", 90, 500); 

const locadora = new Locadora();
locadora.adicionarVeiculo(carro1);
locadora.adicionarVeiculo(moto1);

locadora.listarVeiculos();

const dias = 3;
console.log("\n--- Valor do Aluguel por 3 dias ---");
console.log(`${carro1.descricao()}: R$ ${carro1.calcularAluguel(dias)}`);
console.log(`${moto1.descricao()}: R$ ${moto1.calcularAluguel(dias)}`);

console.log(`\nValor Total da Locadora (3 dias): R$ ${locadora.calcularTotal(dias)}`);

console.log("\n--- Removendo 'Corolla' (Desafio Extra) ---");
locadora.removerVeiculo("Corolla");
locadora.listarVeiculos();