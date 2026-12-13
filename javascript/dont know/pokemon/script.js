const pokemonImage = document.getElementById("pokemonImage");
const pokemonName = document.getElementById("pokemonName");
const pokemonId = document.getElementById("pokemonId");
const pokemonType = document.getElementById("pokemonType");
const pokemonHeight = document.getElementById("pokemonHeight");
const pokemonWeight = document.getElementById("pokemonWeight");
const pokemonAbilities = document.getElementById("pokemonAbilities");
const nextBtn = document.getElementById("nextBtn");

async function getPokemon() {

    try {

        // Generate random Pokemon ID
        let randomId = Math.floor(Math.random() * 1025) + 1;

        // Create API URL
        let url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

        // Send API request
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("Pokemon not found");
        }

        // Convert response into JSON
        let data = await response.json();

        // Display Pokemon image
        pokemonImage.src =
            data.sprites.other["official-artwork"].front_default
            || data.sprites.front_default;

        // Display Pokemon name and ID
        pokemonName.textContent = data.name;
        pokemonId.textContent = `#${data.id}`;

        // Display Pokemon types
        pokemonType.innerHTML = "";

        data.types.forEach(item => {

            let span = document.createElement("span");

            span.classList.add("type");

            span.textContent = item.type.name;

            pokemonType.appendChild(span);

        });

        // Display height and weight
        pokemonHeight.textContent = `${data.height / 10} m`;

        pokemonWeight.textContent = `${data.weight / 10} kg`;

        // Display abilities
        let abilities = data.abilities.map(item => {
            return item.ability.name;
        });

        pokemonAbilities.textContent = abilities.join(", ");

    }
    catch (error) {

        console.log("Error:", error);

        pokemonName.textContent = "Something went wrong!";
    }

}

// Button click event
nextBtn.addEventListener("click", getPokemon);

// Load first Pokemon automatically
getPokemon();