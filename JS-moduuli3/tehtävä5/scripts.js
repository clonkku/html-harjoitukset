let lista = [];
while (true) {
    let luku = parseInt(prompt("Syötä luku"))
    let tarkistaluku = lista.includes(luku)
    if (tarkistaluku) {
        console.log("tämä luku on jo syötetty")
        break
    }
    lista.push(luku)
}
lista.sort((a,b) => a - b)
console.log(lista)