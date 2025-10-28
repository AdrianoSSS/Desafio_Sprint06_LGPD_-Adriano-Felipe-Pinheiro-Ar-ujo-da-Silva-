
// compare.js
// Classe Car e funções para comparar veículos

let carsToCompare = [];

class Car {
    constructor(modelo, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, imagem) {
        this.modelo = modelo;
        this.preco = preco;
        this.alturaCacamba = alturaCacamba;
        this.alturaVeiculo = alturaVeiculo;
        this.alturaSolo = alturaSolo;
        this.capacidadeCarga = capacidadeCarga;
        this.motor = motor;
        this.potencia = potencia;
        this.volumeCacamba = volumeCacamba;
        this.roda = roda;
        this.imagem = imagem;
    }
}

// Retorna a posição do carro na array
function GetCarArrPosition(car) {
    for (let i = 0; i < carsToCompare.length; i++) {
        if (carsToCompare[i].modelo === car.modelo) {
            return i;
        }
    }
    return -1;
}

// Adiciona ou remove carro da comparação
function SetCarToCompare(checkbox, car) {
    const index = GetCarArrPosition(car);

    if (checkbox.checked) {
        if (carsToCompare.length >= 2) {
            alert("Selecione no máximo dois veículos para comparar.");
            checkbox.checked = false;
            return;
        }
        if (index === -1) carsToCompare.push(car);
    } else {
        if (index !== -1) carsToCompare.splice(index, 1);
    }
}

// Mostra o pop-up de comparação
function ShowCompare() {
    if (carsToCompare.length < 2) {
        alert("Selecione dois veículos para comparar.");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

// Fecha o pop-up
function HideCompare() {
    document.getElementById("compare").style.display = "none";
}

// Atualiza a tabela com os dados dos veículos
function UpdateCompareTable() {
    for (let i = 0; i < 2; i++) {
        const car = carsToCompare[i];

        if (!car) continue;

        document.getElementById(`compare_image_${i}`).innerHTML = `<img src="${car.imagem}" width="150">`;
        document.getElementById(`compare_modelo_${i}`).innerText = car.modelo;
        document.getElementById(`compare_alturacacamba_${i}`).innerText = car.alturaCacamba;
        document.getElementById(`compare_alturaveiculo_${i}`).innerText = car.alturaVeiculo;
        document.getElementById(`compare_alturasolo_${i}`).innerText = car.alturaSolo;
        document.getElementById(`compare_capacidadecarga_${i}`).innerText = car.capacidadeCarga;
        document.getElementById(`compare_motor_${i}`).innerText = car.motor;
        document.getElementById(`compare_potencia_${i}`).innerText = car.potencia;
        document.getElementById(`compare_volumecacamba_${i}`).innerText = car.volumeCacamba;
        document.getElementById(`compare_roda_${i}`).innerText = car.roda;
        document.getElementById(`compare_preco_${i}`).innerText = `R$ ${car.preco.toLocaleString("pt-BR")}`;
    }
}
