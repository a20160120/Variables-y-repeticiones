document.writeln("Clase 2: BUCLES <br>")
for(let i=0;i<5;i++){
    document.writeln("Este ves el paso "+i+"<br>")
}

let numero = 5
document.writeln("<br> Tabla de pultiplicar del "+numero+"<br>")
for(let i=1;i<=10;i++){
    let producto = i*numero
    document.writeln(numero+"x"+i+"="+producto+"<br>")
}

document.writeln("Numeros de dos cifras <br>")
for(let i=10;i<=99;i=i+1){
document.writeln(i)
}
document.writeln("<br> Numeros pares menores a 100 <br>")
for(let i=0;i<=100;i=i+2){
    document.writeln(i)
}

document.writeln("<br> Numeros impares menores a 100 <br>")
for(let i=1;i<=99;i=i+2){
    document.writeln(i)
}
document.writeln("<br><br>Numeros pares e impares<br>")
for (let i=1;i<=50;i++){
    let residuo = i%2
    if (residuo == 0){
        document.writeln(i+"Par<br>")
    }else{
        document.writeln(i+" Impar<br>")
    }
}
document.writeln("<br><br>Los 20 primeros multiplos<br>")
let number = parseInt(prompt("Ingresa un número: "))
document.writeln("El numero elegido es:"+number+"<br>")
for (let i=0;i<=20;i=i+1){
document.writeln(i*number)
}
document.writeln("<br><br> Multiplos entre limites")
let minimo = parseInt(prompt("Ingrese el limite minimo: "))
let maximo = parseInt(prompt("Ingresa el limite maximo: "))
let multiplo = parseInt(prompt("Ingresa un numero: "))
document.writeln("<br> Los limites son "+minimo+" y "+maximo+"<br>")
document.writeln("Estos son los multiplos de "+multiplo+"<br>")
for (let i=minimo; i<=maximo;i++){
    if (i%multiplo==0){
        document.writeln(i)
    }
}