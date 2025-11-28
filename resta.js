const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function saludar(nombre){
    console.log(`Hola ${nombre}, bienvenido a JavaScript`)
}

let resta = (n1,n2) =>{
    let res = n1-n2
    return res
}

rl.question(`Ingrese su nombre para saludarlo: `,(nom) =>{
    rl.question(`Ingrese el primero numero: `,(num1) =>{
        rl.question(`Ingrese el numero dos: `,(num2) =>{

            saludar(nom)
            console.log(`La resta de ambos nuneros es de: `,resta(num1,num2))
            rl.close()
        })
    })
})