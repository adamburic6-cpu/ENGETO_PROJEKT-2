const heslo = document.getElementById("heslo");
const hesloZnovu = document.getElementById("heslo-znovu");
const arrow = document.querySelector(".arrow");
const formular = document.querySelector(".formular");

// HESLO
if (heslo && hesloZnovu) {
  const overit = () => {
    const v1 = heslo.value;
    const v2 = hesloZnovu.value;

    // Pokud prázdno = bílá
    if (v1 === "" && v2 === "") {
      heslo.style.borderColor = "white";
      hesloZnovu.style.borderColor = "white";
      return;
    }

    // porovnání
    if (v1 === v2) {
      heslo.style.borderColor = "#2ecc71";
      hesloZnovu.style.borderColor = "#2ecc71";
    } else {
      heslo.style.borderColor = "#e74c3c";
      hesloZnovu.style.borderColor = "#e74c3c";
    }
  };

  heslo.addEventListener("input", overit);
  hesloZnovu.addEventListener("input", overit);
}

// ŠIPKA
if (arrow) {
  window.addEventListener(
    "scroll",
    () => {
      arrow.classList.toggle("show", window.scrollY >= 600);
    },
    { passive: true },
  );

  arrow.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

//API

const filter = document.getElementById("vyber");
const searchResultTarget = document.getElementById("search-results");

// Pokud existuje select, dám listener
if (filter) {
  filter.addEventListener("change", choose);
}

function choose() {
  const q = filter.value;

  // "Vyberte" = nic
  if (q === "") {
    searchResultTarget.innerHTML = "";
    return;
  }

  // Fetch pro vyhledávané slovo
  fetch("https://api.tvmaze.com/search/shows?q=" + q)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      const results = data;

      // Vymažeme předchozí nalezené filmy
      searchResultTarget.innerHTML = "";

      results.forEach((film) => {
        // Výchozí náhradní obrázek, pokud film v API nemá svůj plakát
        let imgPath = "https://via.placeholder.com/210x295?text=Bez+obrazku";
        const filmName = film.show.name;

        // Kontrola, zda API obsahuje obrázek pro tento konkrétní film
        let img = film.show.image;
        if (img) {
          imgPath = film.show.image.medium;
        }

        searchResultTarget.innerHTML += `
          <div class="film-item">
            <img src="${imgPath}" alt="${filmName}" />
          </div>
        `;
      });
    })
    .catch((error) => {
      console.error("Chyba při komunikaci s API:", error);
    });
}
