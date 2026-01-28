// Definir classe ContaBancaria

class Elements {
    saldo = document.getElementById('saldo');
    inputDeposito = document.getElementById('valorDeposito');
    depositarBtn = document.getElementById('depositarBtn');
    inputSaque = document.getElementById('valorSaque');
    sacarBtn = document.getElementById('sacarBtn');
}

class ContaBancaria {
    // Propriedades
    #saldo;
    constructor() {
        this.#saldo = 0;
    }

    // Metodos
    depositar(valor) {
        this.#saldo += valor;
    }

    sacar(valor) {
        if (valor <= 0 || valor > this.#saldo) return;
        this.#saldo -= valor;
    }

    temSaldoParaSacar(valor) {
        return valor <= this.#saldo;
    }

    get saldo() {
        return this.#saldo;
    }
}

class CaixaEletronico {
    constructor(conta, elements) {
        this.conta = conta;
        this.elements = elements;
    }

    depositar() {
        const valorDeposito = parseFloat(this.elements.inputDeposito.value);
        if (valorDeposito <= 0) return;

        if (isNaN(valorDeposito)) return;
        this.conta.depositar(valorDeposito);
        this.mostrarSaldo(this.conta.saldo);
    }

    sacar() {
        const valorSaque = parseFloat(this.elements.inputSaque.value);
        if (valorSaque <= 0) return;

        if (this.conta.temSaldoParaSacar(valorSaque)) {
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
        } else {
            this.elements.saldo.textContent = `Saldo insuficiente`;
            setTimeout(() => {
                this.mostrarSaldo(this.conta.saldo);
            }, 2000);
        }
    }

    mostrarSaldo(saldo) {
        let saldoFormatado = null;
        if (typeof saldo === 'number' && !isNaN(saldo)) {
            saldoFormatado = saldo.toFixed(2).toString().replace('.', ',');
        } else {
            saldoFormatado = saldo;
        }
        this.elements.saldo.textContent = `Saldo: R$ ${saldoFormatado}`;
        this.elements.inputDeposito.value = '';
        this.elements.inputSaque.value = '';
    }
}

const conta = new ContaBancaria();
const elements = new Elements();
const caixaEletronico = new CaixaEletronico(conta, elements);

elements.depositarBtn.addEventListener('click', () =>
    caixaEletronico.depositar(),
);

elements.sacarBtn.addEventListener('click', () => caixaEletronico.sacar());
