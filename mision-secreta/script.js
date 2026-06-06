/*let js = "amazing";
console.log(40+8+23-10);
console.log(js);

/////////////////////////
console.log("Yisus");
console.log(32);

let firstName = "Jesus"
console.log(firstName);
firstName = "Kamila"
console.log(firstName);
console.log(firstName);

let yisus_guerrero = "YG";
let $function = 30;
console.log(yisus_guerrero);
console.log($function);

// Data types
let isFun = true;
console.log(isFun);
console.log(typeof isFun);
console.log(typeof 32);
console.log(typeof "Yisus");

let year;
console.log(year);
console.log(typeof year)

const birthyear = 1994;

//Basic operators
const now = 2026;
const ageYisus = now - birthyear;
const ageKamila = now - 2007;
console.log(ageYisus, ageKamila);

console.log(ageYisus * 2, ageKamila / 10, 2**3);
firstName = "Jesus";
lastName = "Guerrero";
console.log(firstName + " " + lastName);

//Assignment operators
let x = 11 + 5;
console.log(x);
x += 10;
console.log(x);
x *= 4;
console.log(x);
x++;
console.log(x);
x--;
console.log(x);

//Comparison operators
console.log(14 > 15);
console.log(18 >= 18);

let x, y;
x = y = 25 - 10 - 5;
console.log(x, y);
*/

//Ejercicio

/*const massMark = 78;
const heightMark = 1.69;
const massJhon = 92;
const heightJhon = 1.95;
const massMark = 95;
const heightMark = 1.88;
const massJhon = 85;
const heightJhon = 1.76;

const IMCMark = massMark/heightMark ** 2;
const IMCJhon = massJhon/heightJhon ** 2;
const markHigherBMI = IMCMark > IMCJhon;
console.log(IMCMark, IMCJhon, markHigherBMI);
*/

// Strings and literals
/*
const firstName = "Jesus";
const job = 'teacher';
const birthyear = 1994;
const year = 2026;

const yisus =  "I'm " + firstName + ', a ' + (year - birthyear) + ' year old ' + job + '!';
console.log(yisus);

const yisusNew = `I' m ${firstName}, a ${year - birthyear} year old ${job}!`;
console.log(yisusNew);


//Taking decisions: if / else
const age = 15;

if(age >= 18){
    console.log("Puedes conducir con tu licencia");

}else{
    console.log("No puedes conducir sin tu licencia");
}

const massMark = 95;
const heightMark = 1.88;
const massJhon = 85;
const heightJhon = 1.76;
const IMCMark = massMark/heightMark ** 2;
const IMCJhon = massJhon/heightJhon ** 2;

if(IMCMark > IMCJhon){
    console.log(`Mark tiene un IMC (${IMCMark}) es mayor que el de Jhon(${IMCJhon})`)
}else{
    console.log(`Jhon tiene un IMC (${IMCJhon}) es mayor que el de Mark(${IMCMark})`)
}


//Type convesion
let inputYear = '1994';
console.log(typeof inputYear, inputYear + 2);
inputYear = Number(inputYear);
console.log(typeof inputYear, inputYear + 2 );

console.log(Number('Yisus'));
console.log(typeof NaN);
console.log(String(23), 23);


//Type coercion

console.log('I am ' + 32 + ' years old');
console.log('32' - '10' - 3);
console.log('32' / 2);
console.log('32' * 6);

let n = '1' + 1;
n = n -1;
console.log(n);



const money = 100;
if(money){
    console.log("Hoy se sale");
}else{
    console.log("Me voy a dormir");
}


// == vs ===
const age  = '18';
if(age == 18) console.log("Sos un adulto (loose)");
if(age === 18) console.log("Sos un adulto (strict)");

const favourite = Number (prompt('Cual es tu numero favorito?'));
console.log(favourite);
console.log(typeof favourite);

if(favourite === 21){
    console.log("21 es un numero chimba!!!");

}else if(favourite === 3){
    console.log("3 es un numero chimba!!!");

}else if(favourite === 9){
    console.log("9 es un numero chimba!!!");
}

if(favourite !== 21) alert( "Por que no el 21?");


//Logical Operators

const hasDriversLicense = true;
const hasgoodVision = false;

console.log(hasDriversLicense && hasgoodVision);
console.log(hasDriversLicense || hasgoodVision);
console.log(!hasgoodVision);

if(hasDriversLicense && hasgoodVision){
    console.log("Puede manejar sin lentes");
}else{
    console.log("Debe manejar con lentes");
}

const day = "Sabado";
switch (day) {
    case "Sabado":
        alert("GO TO HOME NOW!")
        break;

    default:
        alert ("GO TO HOME RIGHT NOW!")
        break;
}
*/

/*
Hay dos equipos de gimnasia, delfines y koalas,compiten entre si 3 veces. El ganador con el puntaje promedio más alto gana un trofeo.
1.Cacula el puntaje promedio de cada equipo usando los datos de prueba a continuación.
2.Compara los puntajes promedios de los equipos para determinar el ganador de la competencia e impremelos en la consola. No olvides que también puede haber un empate, así que también debes comprobarlo(Un empate significa que tienen el mismo puntaje promedio).
3.Incluye un requisito de puntaje mínimo de 100. Con esta regla un equipo solo gana si tiene un puntaje más alto que el del otro equipo y al menos tiene un puntaje de al menos 100 puntos 
PISTA: usa un operador lógico para comprobar el puntaje mínimo así como múltiples bloques else-if.
4.El puntaje mínimo también aplica para un empate, así que un empate solo ocurre cuando ambos equipos tienen el mismo puntaje y ambos tienen un puntaje mayor o igual a 100 puntos de lo contrario ni gun equipo gana el trofeo.

1.

Delfines obtienen 96 - 108 - 89
koalas obtienen 88 - 91 -110

2.
Delfines 97 - 112 - 101
koalas 109 - 95 - 123

3.
Delfines 97 - 112 - 101
Koalas 109 - 95 - 106
*/
// Datos de prueba 1 
let promDelfines = (96 + 108 + 89) / 3;
let promKoalas = (88 + 91 + 110) / 3;
console.log("Primeros datos de prueba")
console.log(`Promedio Delfines: ${promDelfines}`);
console.log(`Promedio Koalas: ${promKoalas}`);

if (promDelfines > promKoalas && promDelfines >= 100) {
    console.log("Los delfines ganan");
}else if (promKoalas > promDelfines && promKoalas >= 100) {
    console.log("Los koalas ganan");
}else if (promDelfines === promKoalas && promDelfines >= 100) {
    console.log("Es un empate");
}else {
    console.log("Ningún equipo gana el trofeo porque no alcanzaron el puntaje mínimo de 100");
}

//Datos de prueba 2
promDelfines = (97 + 112 + 101) / 3;
promKoalas = (109 + 95 + 123) / 3;
console.log("Segundos datos de prueba")
console.log(`Promedio Delfines: ${promDelfines}`);
console.log(`Promedio Koalas: ${promKoalas}`);

if (promDelfines > promKoalas && promDelfines >= 100) {
    console.log("Los delfines ganan");
}else if (promKoalas > promDelfines && promKoalas >= 100) {
    console.log("Los koalas ganan");
}else if (promDelfines === promKoalas && promDelfines >= 100) {
    console.log("Es un empate");
}else {
    console.log("Ningún equipo gana el trofeo porque no alcanzaron el puntaje mínimo de 100");
}

//Datos de prueba 3
promDelfines = (97 + 112 + 101) / 3;
promKoalas = (109 + 95 + 106) / 3;
console.log("Terceros datos de prueba")
console.log(`Promedio Delfines: ${promDelfines}`);
console.log(`Promedio Koalas: ${promKoalas}`);

if (promDelfines > promKoalas && promDelfines >= 100) {
    console.log("Los delfines ganan");
}else if (promKoalas > promDelfines && promKoalas >= 100) {
    console.log("Los koalas ganan");
}else if (promDelfines === promKoalas && promDelfines >= 100) {
    console.log("Es un empate");
}else {
    console.log("Ningún equipo gana el trofeo porque no alcanzaron el puntaje mínimo de 100");
}

/*
console.log("Hello Word");
let key = 3;

switch (key) {
    case 1:
        console.log("Es lunes")
        break;

    default:
        console.log("No existe este dia ")
        break;
}


//Operadores teriarios

isRaining = true;

isRaining
? console.log("Necesitamos impermeable")
: console.log("No hay necesidad de impermeable")

//Arreglos

const array = [null];
console.log(array)

const array = Array(5)
console.log(array)


const numbers = [0, 3.14, 9.81, 100];
const fruit = ["banana", "mango", "limon"];
const webTechs = ["HTML", "CSS", "JS", "React", "Redux", "Node", "MongoDB"];

console.log("Numeros: ", numbers);
console.log("numeros de numeros: ", numbers.length);


const array = [
    "Yisus",
    300,
    true,
    { country: "Colombia", city: "Ocaña"},
    { skills: ["Goland", "SQL", "NoSQL", "GCP"]},
];
console.log(array);


let js = "JavaScript";
console.log(js.length);

const chartsInJJavaScript = js.split("");
console.log(chartsInJJavaScript);

//rellenar con valores estaticos

const eightemptyValues = Array(8);
eigthYisusName = eightemptyValues.fill("Yisus");
console.log(eigthYisusName);

const list =[1, 2, 3];
const secondlist =[4, 5, 6];
const thirdlist = list.concat(secondlist);
console.log(thirdlist.length)
console.log(thirdlist);
//encontar un numer con el indice
console.log(list.indexOf(3));
console.log(list.toString());
console.log(list.join())

const names = ["Yisus", "Karen", "Andres"];
console.log(names.join()); //juntar
console.log(names.join(" "));
console.log(names.join("  "));
console.log(names.join(", "));
console.log(names.join(" # "));

const names = ["Yisus", "Karen", "Andres"];
console.log(names.slice()); //cortar y no mestro lo que corto
console.log(names.slice(0));
console.log(names.slice(0, 1));

console.log(names.splice(0, 1)) //Quitar algo

const array = ["item1", "item2", "item3"];
array.push("new item") //Agregar al final
console.log(array);

array.pop(); //eliminar elemento final
console.log(array);



const firtNum = [1, 2, 3];
const secondNums = [1, 4, 6];
const arrayOfArray = [    //Arreglo dentro de arreglo
    [1, 2, 3],
    [1, 4, 6]
]


for (let index = 0; index < array.length; index++) {
    const element = array[index];
    
}

*/