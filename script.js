const pokeAPIURL = "https://pokeapi.co/api/v2/pokemon";
const pokeMaxLimit = 151;
const pokeAPILimit = 40;
let pokeAPIOffset = 0;
const pokemonList = document.getElementById("pokemoncards");
let catchedPokemon = [];
let currentPokemonIndex = 0;

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Server error:" + response.status);
    }
    const data = await response.json();
    return data;
}

function createPokemonPromises(results) {
    const pokemonPromises = [];

    for (let index = 0; index < results.length; index++) {
        pokemonPromises.push(fetchJson(results[index].url));
    }
    return pokemonPromises;
}

function addToCatchedPokemon(newPokemon) {
    for (let index = 0; index < newPokemon.length; index++) {
        catchedPokemon.push(newPokemon[index]);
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
    for (let index = 0; index < catchedPokemon.length; index++) {
        pokemonList.innerHTML += getPokemonCards(index);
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
    updateCatchedPokemon();
}

function playPokemonCry(index) {
    const pokemonCries = new Audio(catchedPokemon[index].cries.legacy);
    pokemonCries.volume = 0.1;
    pokemonCries.play();
}

function updateCatchedPokemon() {
    document.getElementById("catchedPokemonResult").innerHTML = catchedPokemon.length + " caught";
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
    currentPokemonIndex = (currentPokemonIndex + 1) % catchedPokemon.length;
    openPokemoncard(currentPokemonIndex);
}

function previousPokemoncard() {
    currentPokemonIndex = (currentPokemonIndex - 1 + catchedPokemon.length) % catchedPokemon.length;
    openPokemoncard(currentPokemonIndex);
}

function searchPokemon() {
    const pokemonValue = document.getElementById("pokemonName").value;
    const pokemonResult = pokemonValue.toLowerCase().trim();
    if (pokemonResult.length < 3) {
        document.getElementById("loadMore").classList.remove("load-more-hidden");
        updateCatchedPokemon();
        renderPokemonList();
        return;
    }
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

async function init() {
    showLoader();
    const loaded = await fetchPokemon();
    hideLoader();
    if (loaded !== true) {
        return;
    }
    renderPokemonList();
    updateCatchedPokemon();
}