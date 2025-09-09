// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos =[];
let amigoSorteado = 0;
let numeroAmigoSorteado = [];
let sorteoRealizado = false;
//Función para asignar texto a un elemento HTML
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.getElementById(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//Función para agregar amigos
function agregarAmigo(){
    let nombreAmigo = document.getElementById("amigo").value.trim();

    //validación:campo vacio
    if (nombreAmigo === '') {
        //alerta el campo esta vacio
        alert('Por favor, ingrese el nombre de su amigo(a).');
        return;
    }
// Validación: solo letras y espacios
let soloLetras =  /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/u;
if ( !soloLetras.test(nombreAmigo)){
    alert ("El nombre ingresado contiene números o Caracteres especiales.  Intentelo nuevamente.");
    limpiarCaja();
    return;
}
//Validación máximo 10 amigos
if (amigos.length >=10){
    alert("Ya has ingresado el máximo de 10 amigos.");
    limpiarCaja();
    return;
}
// Reiniciar sorteo si es que ya fue realizado
if (sorteoRealizado){
    amigos = [];
    numeroAmigoSorteado = [];
    sorteoRealizado = false;

    asignarTextoElemento ("resultado" , "");
}

//Agregar amigo al array
    amigos.push(nombreAmigo);
    limpiarCaja();
    mostrarAmigos();   
    }
//Función para limpiar la caja de texto
function limpiarCaja() {
    document.querySelector('#amigo').value = '';
    return;
}
//Función para mostrar amigos en una columna
function mostrarAmigos(){
    let listaAmigos = '';
    for (let i = 0; i < amigos.length; i++) {
        listaAmigos += `<li>${amigos[i]}</li>`;
        }
    asignarTextoElemento('listaAmigos', listaAmigos);
    return;
}
//Función para sortear al amigo secreto 
function sortearAmigo(){
    let numeroGenerado = Math.floor(Math.random()*amigos.length);
    //console.log(numeroGenerado); //console.log(numeroAmigoSorteado);
    if (amigos.length === 0){
 //Texto si no hay amigos en la lista
        asignarTextoElemento('resultado', '<li>No hay amigos en la lista</li>');
    }else {
        if (amigos.length == numeroAmigoSorteado.length){
 //Texto si ya fueron sorteados todos los amigos
            asignarTextoElemento('resultado', '<li>Todos los amigos ya fueron sorteados</li>');
        }else{
            //Vuelve a sortear si el número fue sorteado anteriormente
            if (numeroAmigoSorteado.includes(numeroGenerado)){
                return sortearAmigo();
            }else{
                //Devuleve el número generado y lo agrega al array de números sorteados
                document.getElementById("listaAmigos").innerHTML = '';
                asignarTextoElemento('resultado', `<li>El amigo secreto es: ${amigos[numeroGenerado]}</li>`);
                numeroAmigoSorteado.push(numeroGenerado);
                sorteoRealizado = true;
                return numeroGenerado;
            }
        }
    }    
    return;
}

