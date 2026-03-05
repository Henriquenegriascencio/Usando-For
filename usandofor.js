//Usando o for
let notas = [8, 7, 6, 9, 10];
let soma = 0;
for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
}
let media = soma / notas.length;
console.log("A Média é:", media);

//Contando (muito legal btw)
for (let x = 1; x <= 5; x++) {
    console.log("Contando:", x);
}

//ta errado
let numero = 7;
console.log("tabuada do ${numero}");
for(let i=1; i<=10; i++){
    let resultado = numero * i;
    console.log("${numero}X${i} =$ {resultado}");
}

//fruta of frutas
let frutas = ("Maça" , "Banana" , "Laranja")
for(const fruta of frutas) {
    console.log(fruta);
}