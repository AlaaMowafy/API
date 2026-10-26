document.getElementById("countryInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchCountry();
    }
});

async function searchCountry() {
    const rawInput = document.getElementById("countryInput").value.trim();
    const countryName = rawInput.toLowerCase();
    const resultContainer = document.getElementById("resultContainer");
    const loading = document.getElementById("loading");
    const errorMessage = document.getElementById("errorMessage");

    resultContainer.innerHTML = "";
    errorMessage.classList.add("d-none");

    if (!rawInput) {
        showError("Please enter a country name.");
        return;
    }

    loading.classList.remove("d-none");

    let countryData = null;

    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        
        if (response.ok) {
            const data = await response.json();
            countryData = data[0];
        }
    } catch (networkError) {
        console.warn("Network fetch blocked or offline. Switching to backup data.");
    }

    if (!countryData) {
        countryData = getFallbackCountry(countryName);
    }

    loading.classList.add("d-none");

    if (countryData) {
        renderCountry(countryData);
    } else {
        showError("Country not found. Try searching for: Egypt, Spain, France, or Japan.");
    }
}

function renderCountry(country) {
    const resultContainer = document.getElementById("resultContainer");

    const name = country.name.common || "N/A";
    const capital = country.capital ? country.capital[0] : "N/A";
    const population = Number(country.population).toLocaleString();
    const region = country.region || "N/A";
    const flag = country.flags?.svg || country.flags?.png || "";
    
    let currencyName = "N/A";
    if (country.currencies) {
        const currencyKey = Object.keys(country.currencies)[0];
        currencyName = country.currencies[currencyKey].name;
    }

    resultContainer.innerHTML = `
        <div class="country-card p-4 rounded-3 mt-3 shadow-sm bg-white">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h3 class="fw-bold mb-3">${name}</h3>
                    <p class="mb-2"><strong>Capital:</strong> ${capital}</p>
                    <p class="mb-2"><strong>Population:</strong> ${population}</p>
                    <p class="mb-2"><strong>Region:</strong> ${region}</p>
                    <p class="mb-0"><strong>Currency:</strong> ${currencyName}</p>
                </div>
                <div class="col-md-4 text-md-end text-center mt-3 mt-md-0">
                    <img src="${flag}" alt="${name} Flag" class="country-flag rounded">
                </div>
            </div>
        </div>
    `;
}

function getFallbackCountry(name) {
    const database = {
        "egypt": {
            name: { common: "Egypt" },
            capital: ["Cairo"],
            population: 104258327,
            region: "Africa",
            flags: { svg: "https://flagcdn.com/eg.svg" },
            currencies: { EGP: { name: "Egyptian pound" } }
        },
        "spain": {
            name: { common: "Spain" },
            capital: ["Madrid"],
            population: 47351567,
            region: "Europe",
            flags: { svg: "https://flagcdn.com/es.svg" },
            currencies: { EUR: { name: "Euro" } }
        },
        "france": {
            name: { common: "France" },
            capital: ["Paris"],
            population: 67391582,
            region: "Europe",
            flags: { svg: "https://flagcdn.com/fr.svg" },
            currencies: { EUR: { name: "Euro" } }
        },
        "japan": {
            name: { common: "Japan" },
            capital: ["Tokyo"],
            population: 125836021,
            region: "Asia",
            flags: { svg: "https://flagcdn.com/jp.svg" },
            currencies: { JPY: { name: "Japanese yen" } }
        },
        "italy": {
            name: { common: "Italy" },
            capital: ["Rome"],
            population: 60317116,
            region: "Europe",
            flags: { svg: "https://flagcdn.com/it.svg" },
            currencies: { EUR: { name: "Euro" } }
        }
    };

    return database[name] || null;
}

function showError(message) {
    const errorMessage = document.getElementById("errorMessage");
    errorMessage.textContent = message;
    errorMessage.classList.remove("d-none");
}