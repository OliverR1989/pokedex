function getPokemonCard(index) {
    return `<li>
                <button data-id="card" aria-label="Show details of ${caughtPokemon[index].name}" class="pokemoncard ${caughtPokemon[index].types[0].type.name}" onclick="openPokemoncard(${index})">
                    <span class="pokemoncard-headline">
                        <span class="pokemon-number">#${caughtPokemon[index].id}</span>
                        <span class="pokemon-name">${caughtPokemon[index].name}</span>
                    </span>
                    <span class="pokemoncard-img">
                        <img data-id="card-image" src="${caughtPokemon[index].sprites["other"]["official-artwork"].front_default}" alt="${caughtPokemon[index].name}">
                    </span>
                    <span class="pokemoncard-types"> ${getPokemonTypes(index)}
                    </span>
                </button>
            </li>
`}

function getPokemonDetailCard(index) {
    return `<div data-id="overlay-pokemon-name" class="pokemondetailcard-wrapper">
                    <div class="pokemondetailcard-header">
                        <button aria-label="close details" data-id="close-dialog-button" class="close-pokemoncard-btn" onclick="closePokemoncard()"></button>
                    </div>
                    <div class="pokemondetailcard-main">
                        <img data-id="dialog-image" src="${caughtPokemon[index].sprites["other"]["official-artwork"].front_default}" alt="${caughtPokemon[index].name}">
                        <button class="pokemon-cry-btn" data-id="pokemon-cry" onclick="playPokemonCry(${index})">Play Sound</button>
                        <div class="pokemondetailcard-headline">
                        <p class="pokemon-number">#${caughtPokemon[index].id}</p>
                        <p class="pokemon-name">${caughtPokemon[index].name}</p>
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
                                <p class="pokemon-height">height: ${caughtPokemon[index].height / 10} m</p>
                                <p class="pokemon-weight">weight: ${caughtPokemon[index].weight / 10} kg</p>
                            </div>
                        </div>
                    </div>
                    <div class="pokemondetailcard-navbar">
                        <button id="prev-button" aria-label="previous pokemon" data-id="prev-button" class="prev-btn" onclick="previousPokemoncard()"></button>
                        <button id="next-button" aria-label="next pokemon" data-id="next-button" class="next-btn" onclick="nextPokemoncard()"></button>
                    </div>
                </div>
`}

function getPokemonTypes(index) {
    let pokemonTypes = "";

    for (let typeIndex = 0; typeIndex < caughtPokemon[index].types.length; typeIndex++) {
        pokemonTypes += `<span class="type ${caughtPokemon[index].types[typeIndex].type.name}">${caughtPokemon[index].types[typeIndex].type.name}</span>`;
    }
    return pokemonTypes;
}

function getPokemonAbilities(index) {
    let pokemonAbilities = "";

    for (let abilityIndex = 0; abilityIndex < caughtPokemon[index].abilities.length; abilityIndex++) {
        pokemonAbilities += `<p>${caughtPokemon[index].abilities[abilityIndex].ability.name}</p>`;
    }
    return pokemonAbilities;
}

function getPokemonStats(index) {
    let pokemonStats = "";

    for (let statIndex = 0; statIndex < caughtPokemon[index].stats.length; statIndex++) {
        const stat = caughtPokemon[index].stats[statIndex];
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

function getLoadErrorTemplate() {
    return `<li class="no-pokemon">Pokémon could not be loaded</li>`;
}

function getNotFoundTemplate() {
    return `<li data-id="not-found" class="no-pokemon">No Pokémon found</li>`;
}

