console.log("Hello, Pagination!");

const fetcher = new DataFetcher();
fetcher.getData().then(displayPokemon);
// pokemon => console.log(pokemon)

function displayPokemon(pokeArray) {
    const container = document.getElementById('pokemon-container');
    container.innerHTML = '';
    for (const pokemon of pokeArray) {
        const pokeP = document.createElement('p');
        pokeP.appendChild(document.createTextNode(pokemon.name));
        container.appendChild(pokeP);
    }
}

const previousButton = document.getElementById('previous-btn');
previousButton.addEventListener('click', previousButtonClicked)
function previousButtonClicked(){
    fetcher.previousPage().then(displayPokemon);

}
const nextButton = document.getElementById('next-btn');
nextButton.addEventListener('click', nextButtonClicked)
function nextButtonClicked(){
    fetcher.nextPage().then(displayPokemon);
}