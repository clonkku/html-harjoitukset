const lista = [];

while (true) {
    let luku = parseFloat(prompt("Anna luku (0 lopettaa)"));
    if ( luku === 0) {
        break;
    }
    lista.push(luku);
}
lista.sort((a, b) => a - b);  
lista.reverse();
console.log(lista);