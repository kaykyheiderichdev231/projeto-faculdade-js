let idade = 31;
const nome = 'kayky';
const casado = false;
const endereco = {
    rua: 'Rua ABC',
    numero: 52,
    cep: {
        numero: '36979-000',
        cidade: 'Alto Caparaó',
        UF: 'MG',
    }
    
};

endereco && endereco.cep ? console.log(endereco.cep.UF) : console.log('nao encontrado');

