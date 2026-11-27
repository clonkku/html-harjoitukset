const lista = [];
for (let i = 0; i < 6; i++) {
    const nimi = prompt("Koiran nimi?");
    lista.push(nimi);
}
lista.sort();
lista.reverse();
let tulos = "";

for (let i = 0; i < lista.length; i++) {
    tulos += "<li>" + lista[i] + "</li>";
}

document.querySelector("#koirat").innerHTML = tulos;