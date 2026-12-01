const pokeAPIURL = "https://pokeapi.co/api/v2/pokemon";
const pokeMaxLimit = 151;
const pokeAPILimit = 40;
let pokeAPIOffset = 0;
const pokemonList = document.getElementById("pokemoncards");
let caughtPokemon = [];
let currentPokemonIndex = 0;

async function fetchPokemon() {
    const pokeCurrentLimit = getCurrentLimit();
    try {
        const data = await fetchJson(`${pokeAPIURL}?limit=${pokeCurrentLimit}&offset=${pokeAPIOffset}`);
        const pokemonPromises = createPokemonPromises(data.results);
        const loadedPokemon = await Promise.all(pokemonPromises);
        addToCaughtPokemon(loadedPokemon);
        pokeAPIOffset += pokeCurrentLimit;
        return true;
    } catch (error) {
        pokemonList.innerHTML = `<li class="no-pokemon">Pokémon could not be loaded</li>`;
        console.error(error);
        return false;
    }
}

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Server error:" + response.status);
    }
    const data = await response.json();
    return data;
}

function renderFoundPokemon(pokemonResult) {
    let foundPokemon = "";

    for (let index = 0; index < caughtPokemon.length; index++) {
        if (caughtPokemon[index].name.includes(pokemonResult)) {
            foundPokemon += getPokemonCard(index);
        }
    }
    if (foundPokemon === "") {
        pokemonList.innerHTML = `<li data-id="not-found" class="no-pokemon">No Pokemon found</li>`;
    } else {
        pokemonList.innerHTML = foundPokemon;
    }
}

function createPokemonPromises(results) {
    const pokemonPromises = [];

    for (let index = 0; index < results.length; index++) {
        pokemonPromises.push(fetchJson(results[index].url));
    }
    return pokemonPromises;
}

function addToCaughtPokemon(newPokemon) {
    for (let index = 0; index < newPokemon.length; index++) {
        caughtPokemon.push(newPokemon[index]);
    }
}

function getCurrentLimit() {
    let pokeCurrentLimit = pokeMaxLimit - pokeAPIOffset;
    if (pokeAPILimit <= pokeCurrentLimit) {
        pokeCurrentLimit = pokeAPILimit;
    }
    return pokeCurrentLimit;
}

function getStatPercent(baseStat) {
    return Math.min(baseStat / 150 * 100, 100);
}

function renderPokemonList() {
    pokemonList.innerHTML = "";
    for (let index = 0; index < caughtPokemon.length; index++) {
        pokemonList.innerHTML += getPokemonCard(index);
    }
}

async function fetchMorePokemon() {
    showLoader();
    const loaded = await fetchPokemon();
    hideLoader();
    if (loaded !== true) {
        return;
    }
    renderPokemonList();
    updateCaughtPokemon();
}

function playPokemonCry(index) {
    const pokemonCries = new Audio(caughtPokemon[index].cries.legacy);
    pokemonCries.volume = 0.1;
    pokemonCries.play();
}

function updateCaughtPokemon() {
    document.getElementById("caughtPokemonResult").innerHTML = caughtPokemon.length + " caught";
    if (pokeAPIOffset >= pokeMaxLimit) {
        document.getElementById("loadMore").classList.add("load-more-hidden");
    }
}

function openPokemoncard(index) {
    const pokemonCard = document.getElementById("modal");
    pokemonCard.innerHTML = getPokemonDetailCard(index);
    if (pokemonCard.open === false) {
        pokemonCard.showModal();
    }
    currentPokemonIndex = index;
}

function closePokemoncard() {
    const pokemonCard = document.getElementById("modal");
    pokemonCard.close();
}

function closeOnBackdropClick(event) {
    const pokemonCard = document.getElementById("modal");
    if (event.target === pokemonCard) {
        closePokemoncard();
    }
}

function nextPokemoncard() {
    currentPokemonIndex = (currentPokemonIndex + 1) % caughtPokemon.length;
    openPokemoncard(currentPokemonIndex);
}

function previousPokemoncard() {
    currentPokemonIndex = (currentPokemonIndex - 1 + caughtPokemon.length) % caughtPokemon.length;
    openPokemoncard(currentPokemonIndex);
}

function searchPokemon() {
    const pokemonResult = getSearchTerm();
    document.getElementById("loadMore").classList.add("load-more-hidden");
    renderFoundPokemon(pokemonResult);
}

function showLoader() {
    document.getElementById("loadingScreen").classList.remove("d-none");
    document.getElementById("loadMoreBtn").disabled = true;
}

function hideLoader() {
    document.getElementById("loadingScreen").classList.add("d-none");
    document.getElementById("loadMoreBtn").disabled = false;
}

function getSearchTerm() {
    const pokemonValue = document.getElementById("pokemonName").value;
    const pokemonResult = pokemonValue.toLowerCase().trim();
    return pokemonResult;
}

function checkSearchInput() {
    const pokemonResult = getSearchTerm();
    document.getElementById("search-button").disabled = pokemonResult.length < 3;
    if (pokemonResult.length < 3) {
        document.getElementById("loadMore").classList.remove("load-more-hidden");
        updateCaughtPokemon();
        renderPokemonList();
    }
}

async function init() {
    showLoader();
    const loaded = await fetchPokemon();
    hideLoader();
    if (loaded !== true) {
        return;
    }
    renderPokemonList();
    updateCaughtPokemon();
}