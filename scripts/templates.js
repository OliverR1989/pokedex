async function fetchPokemon() {
    const pokeCurrentLimit = getCurrentLimit();
    try {
        const data = await fetchJson(`${pokeAPIURL}?limit=${pokeCurrentLimit}&offset=${pokeAPIOffset}`);
        const pokemonPromises = createPokemonPromises(data.results);
        const loadedPokemon = await Promise.all(pokemonPromises);
        addToCatchedPokemon(loadedPokemon);
        pokeAPIOffset += pokeCurrentLimit;
        return true;
    } catch (error) {
        pokemonList.innerHTML = `<p class="no-pokemon">Pokémon could not be loaded</p>`;
        console.error(error);
        return false;
    }
}

function getPokemonCards(index) {
    return `<div role="button" data-id="card" aria-label="Show details of ${catchedPokemon[index].name}" class="pokemoncard ${catchedPokemon[index].types[0].type.name}" onclick="openPokemoncard(${index})">
                <div class="pokemoncard-headline">
                    <p class="pokemon-number">#${catchedPokemon[index].id}</p>
                    <p class="pokemon-name">${catchedPokemon[index].name}</p>
                </div>
                <div class="pokemoncard-img img">
                    <img data-id="card-image" src="${catchedPokemon[index].sprites.versions["generation-i"]["red-blue"]["front_default"]}" alt="${catchedPokemon[index].name}">
                </div>
                <div class="pokemoncard-types"> ${getPokemonTypes(index)}
                </div>
            </div>
`}

function getPokemonDetailCard(index) {
    return `<div data-id="overlay-pokemon-name" class="pokemondetailcard-wrapper">
                    <div class="pokemondetailcard-header">
                        <button aria-label="close details" data-id="close-dialog-button" class="close-pokemoncard-btn" onclick="closePokemoncard()"></button>
                    </div>
                    <div class="pokemondetailcard-main" onclick="playPokemonCry(${index})">
                        <img data-id="dialog-image" src="${catchedPokemon[index].sprites["other"]["official-artwork"].front_default}" alt="${catchedPokemon[index].name}">
                        <div class="pokemondetailcard-headline">
                        <p class="pokemon-number">#${catchedPokemon[index].id}</p>
                        <p class="pokemon-name">${catchedPokemon[index].name}</p>
                        </div>
                        <div class="pokemondetailcard-types"> ${getPokemonTypes(index)}</div>
                    </div>
                    <div class="pokemondetailcard-footer">
                        <div class="pokemondetailcard-stats">
                            <div class="pokemondetailcard-abilities">
                                ${getPokemonAbilities(index)}
                            </div>
                            <div class="pokemondetailcard-stat">
                                ${getPokemonStats(index)}
                            </div>
                            <div class="pokemondetailcard-height-weight">
                                <p class="pokemon-height">height: ${catchedPokemon[index].height / 10} m</p>
                                <p class="pokemon-weight">weight: ${catchedPokemon[index].weight / 10} kg</p>
                            </div>
                        </div>
                    </div>
                    <div class="pokemondetailcard-navbar">
                        <button aria-label="previous pokemon" data-id="prev-button" class="prev-btn" onclick="previousPokemoncard()"></button>
                        <button aria-label="next pokemon" data-id="next-button" class="next-btn" onclick="nextPokemoncard()"></button>
                    </div>
                </div>
`}

function getPokemonTypes(index) {
    let pokemonTypes = "";

    for (let typeIndex = 0; typeIndex < catchedPokemon[index].types.length; typeIndex++) {
        pokemonTypes += `<p class="type ${catchedPokemon[index].types[typeIndex].type.name}">${catchedPokemon[index].types[typeIndex].type.name}</p>`;
    }
    return pokemonTypes;
}

function getPokemonAbilities(index) {
    let pokemonAbilities = "";

    for (let abilityIndex = 0; abilityIndex < catchedPokemon[index].abilities.length; abilityIndex++) {
        pokemonAbilities += `<p>${catchedPokemon[index].abilities[abilityIndex].ability.name}</p>`;
    }
    return pokemonAbilities;
}

function getPokemonStats(index) {
    let pokemonStats = "";

    for (let statIndex = 0; statIndex < catchedPokemon[index].stats.length; statIndex++) {
        const stat = catchedPokemon[index].stats[statIndex];
        pokemonStats += `<div class="pokemon-stats">
                            <p>${stat.stat.name}:</p>
                            <div class="stats-line">
                                <div class="stats-line-fill" style="width:${getStatPercent(stat.base_stat)}%;"></div>
                            </div>
                            <p>${stat.base_stat}</p>
                        </div>`;
    }
    return pokemonStats;
}

function renderFoundPokemon(pokemonResult) {
    let foundPokemon = "";

    for (let index = 0; index < catchedPokemon.length; index++) {
        if (catchedPokemon[index].name.includes(pokemonResult)) {
            foundPokemon += getPokemonCards(index);
        }
    }
    if (foundPokemon === "") {
        pokemonList.innerHTML = `<p data-id="not-found" class="no-pokemon">No Pokemon found</p>`;
    } else {
        pokemonList.innerHTML = foundPokemon;
    }
}