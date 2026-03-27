const prompt = require('prompt-sync')();

let num1 = parseFloat(prompt("Ingresa el primer número: "));
let num2 = parseFloat(prompt("Ingresa el segundo número: "));
let num3 = parseFloat(prompt("Ingresa el tercer número: "));

function ordenarNumeros(num1, num2, num3) {
    if (num1 === num2 && num1 === num3){
        console.log("Los números son iguales."); 
    }
    
    else {
        if (num1 >= num2 && num1 >= num3) { 
            console.log("El mayor es: " + num1);

            if (num2 >= num3) { // Comparas los que sobran
                console.log("Mayor a menor: " + num1 + ", " + num2 + ", " + num3);
                console.log("Menor a mayor: " + num3 + ", " + num2 + ", " + num1);
            } else {
                console.log("Mayor a menor: " + num1 + ", " + num3 + ", " + num2);
                console.log("Menor a mayor: " + num2 + ", " + num3 + ", " + num1);
            }
        } 

        else if (num2 >= num1 && num2 >= num3) {
            console.log("El mayor es: " + num2);

            if (num1>= num3){
                console.log("Mayor a menor: " + num2 + ", " + num1 + ", " + num3);
                console.log("Menor a mayor: " + num3 + ", " + num1 + ", " + num2);
            } else {
                console.log("Mayor a menor: " + num2 + ", " + num3 + ", " + num1);
                console.log("Menor a mayor: " + num1 + ", " + num3 + ", " + num2);
            } 
        }

        else if (num3 >= num1 && num3 >= num2) {
            console.log("El mayor es: " + num3);

            if(num2>=num1){
                console.log("Mayor a menor: " + num3 + ", " + num2 + ", " + num1);
                console.log("Menor a mayor: " + num1 + ", " + num2 + ", " + num3);
            } else {
                console.log("Mayor a menor: " + num3 + ", " + num1 + ", " + num2);
                console.log("Menor a mayor: " + num2 + ", " + num1 + ", " + num3);
            }
            
        }
    }


}

ordenarNumeros(num1, num2, num3);