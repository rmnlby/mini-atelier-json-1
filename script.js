let pokemons;
const pokemonsList = document.querySelector(".poke-list");
const searchInput = document.querySelector( "#search");
let found = [];


function createPokemonCard(pokemon){
 
 
            const card = document.createElement("article");
            card.classList.add("poke-card");

            const name = document.createElement("h2");
            name.classList.add("card-title");
            name.textContent = pokemon.name;
            card.appendChild(name);

            const img = document.createElement("img");
            img.classList.add("poke-card-img");
            img.src = pokemon.image;
            img.alt = `photo de ${pokemon.name}`;
            card.appendChild(img);

            const types = document.createElement("p");
            types.classList.add("card-type");
            types.textContent = `${pokemon.types[0]} ${pokemon.types.length == 1  ? "" : pokemon.types[1]}`;
            card.appendChild(types);

 
            return card
}


function renderPokemons(list){
    pokemonslist.textContent = "";
    list.forEach((pokemon) => {
        pokemonsList.appendChild(createPokemonCard(pokemon));
    })
    
}

// searchInput.addEventListener("input", () => {
//  const search = searchInput.value.toLowerCase();
//  found = pokemons.filter((pokemon) =>
//  pokemon.name.toLowerCase().includes(search)
//  );
//  console.log(found);
//  renderPokemons(found);
// });



fetch("data/pokemons.json")
.then((response) => response.json())
.then((data) => {
    pokemons = data;
    console.log(pokemons);
    console.log(data);
    renderPokemons(pokemons);
    // pokemons.forEach((pokemon) => {
 
    //         const card = document.createElement("article");
    //         card.classList.add("poke-card");

    //         const name = document.createElement("h2");
    //         name.classList.add("card-title");
    //         name.textContent = pokemon.name;
    //         card.appendChild(name);

    //         const img = document.createElement("img");
    //         img.classList.add("poke-card-img");
    //         img.src = pokemon.image;
    //         img.alt = `photo de ${pokemon.name}`;
    //         card.appendChild(img);

    //         const types = document.createElement("ul");
    //         const typing = pokemon.types;
    
    //         types.forEach((type) => {
    //         const li = document.createElement("li");
    //         li.textContent = type;
    //          types.appendChild(li);   
    //     })
            
    //         pokemonsList.appendChild(card);
        
    //     })
    
})

