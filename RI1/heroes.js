const personagem0 = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo americano",
    armaSecundaria: "Martelão do Thor",  //pode ser também bundinha avantajada 
    Velocidade: 85, 
    forca: 75,
    resistencia: 80,
    descricao: function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n"
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Velocidade: " + this.Velocidade + "\n"
        + "Força: " + this.forca + "\n"
        + "Resistência: " + this.resistencia;
    }
};

const personagem1 = {
    nome: "Bruce Benner",
    codinome: "Hulk",
    armaPrincipal: "energia gamma",
    armaSecundaria: "socos fortes",
    Velocidade: 70, 
    forca: 100,
    resistencia: 95,
    descricao: function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n"
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Velocidade: " + this.Velocidade + "\n"
        + "Força: " + this.forca + "\n"
        + "Resistência: " + this.resistencia;
    }
};

const personagem2 = {
    nome: "Tchala",
    codinome: "Pantera Negra",
    armaPrincipal: "armadura de vibranium",
    armaSecundaria: "",
    Velocidade: 90, 
    forca: 75,
    resistencia: 80,
    descricao: function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n"
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Velocidade: " + this.Velocidade + "\n"
        + "Força: " + this.forca + "\n"
        + "Resistência: " + this.resistencia;
    }
};

const personagem3 = {
    nome: "Tony Stark",
    codinome: "Homem de Ferro",
    armaPrincipal: "Armadura",
    armaSecundaria: "ter dinheiro",
    Velocidade: 50, 
    forca: 25,
    resistencia: 80,
    descricao: function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n"
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Velocidade: " + this.Velocidade + "\n"
        + "Força: " + this.forca + "\n"
        + "Resistência: " + this.resistencia;
    }
};

const personagem4 = {
    nome: "Thanos",
    codinome: "Thanos",
    armaPrincipal: "Joias do infinito",
    armaSecundaria: "Espada",
    Velocidade: 60, 
    forca: 100,
    resistencia: 90,
    descricao: function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n"
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Velocidade: " + this.Velocidade + "\n"
        + "Força: " + this.forca + "\n"
        + "Resistência: " + this.resistencia;
    }
};

function compararPersonagens(personagens) {



    Object.defineProperty(personagens, '__id', {
        value: "HERO_RI1_GMRDL_1337_",
    });


    for (let i = 0; i < personagens.length; i++) {
        for (let j = i + 1; j < personagens.length; j++) {
            const p1 = personagens[i];
            const p2 = personagens[j];

            console.log("=======================================");
            console.log(p1.descricao());
            console.log("VS");
            console.log(p2.descricao());

            if (p1.Velocidade > p2.Velocidade) {
                console.log(p1.codinome + " vence em Velocidade");
            } else if (p1.Velocidade < p2.Velocidade) {
                console.log(p2.codinome + " vence em Velocidade");
            } else {
                console.log("Empate em Velocidade");
            }

            if (p1.forca > p2.forca) {
                console.log(p1.codinome + " vence em Força");
            } else if (p1.forca < p2.forca) {
                console.log(p2.codinome + " vence em Força");
            } else {
                console.log("Empate em Força");
            }

            if (p1.resistencia > p2.resistencia) {
                console.log(p1.codinome + " vence em Resistência");
            } else if (p1.resistencia < p2.resistencia) {
                console.log(p2.codinome + " vence em Resistência");
            } else {
                console.log("Empate em Resistência");
            }
        }
    }
}

const personagens = [personagem0, personagem1, personagem2, personagem3, personagem4];

compararPersonagens(personagens);