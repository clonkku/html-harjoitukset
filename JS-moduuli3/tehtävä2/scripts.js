const a = prompt("Osallistujien lukumäärä?");
const lista = [];
for (let i = 0; i < a; i++) {
    const nimi = prompt("Osallistujan nimi?");
    lista.push(nimi);
}
lista.sort();
let tulos = "";

for (let i = 0; i < lista.length; i++) {
    tulos += "<li>" + lista[i] + "</li>";
}

document.querySelector("#osallistujat").innerHTML = tulos;