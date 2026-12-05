const form = document.getElementById("searchForm");
const results = document.getElementById("results");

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
        results.replaceChildren();
        data.forEach((item) => {
            const name = document.createElement("h2");
            name.textContent = item.show.name;
            results.append(name);

            const link = document.createElement("a");
            link.href = item.show.url;
            link.target = "_blank";
            link.textContent = item.show.name;
            results.append(link);

            const pic = document.createElement("img");
            pic.src = item.show.image.medium;
            pic.alt = item.show.name;
            results.append(pic);
        });
        console.log(data);

    } catch (error) {
        console.log("Virhe:", error);
    }
}
