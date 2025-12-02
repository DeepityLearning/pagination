class DataFetcher {
    constructor(limit = 20) {
        this.limit = limit;
        this.offset = 0;
        this.pokemonUrl=`https://pokeapi.co/api/v2/pokemon?limit=${this.limit}&offset=${this.offset}`;

    }

    getData() {

        // const pokemonUrl = `https://pokeapi.co/api/v2/pokemon?limit=${this.limit}&offset=${this.offset}`;

        return fetch(this.pokemonUrl)
            .then(resp => resp.json())
            .then((result) => this.prepareData(result))
            .catch(err => console.error('Error fetching data:', err));
    }

    prepareData(fetchedData) {
        this.nextPageUrl = fetchedData.next;
        this.previousPageUrl = fetchedData.previous;
        return fetchedData.results;
    }

    previousPage() { 
        if(this.previousPageUrl) {
            this.pokemonUrl = this.previousPageUrl;
         return this.getData();

            }
    }

    nextPage() {
        if(this.nextPageUrl) {
            this.pokemonUrl = this.nextPageUrl;
         return this.getData();

        }
    }
}