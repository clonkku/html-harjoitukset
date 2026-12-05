const form = document.getElementById("searchForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    getdata();
});

async function getdata() {
    try {
        const word = document.getElementById("query").value;

        const response = await fetch(
            "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(word)
        );

        if (!response.ok) {
            throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Virhe:", error);
    }
}