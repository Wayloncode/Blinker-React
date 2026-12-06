const charactersEl = document.querySelector(".characters");
const searchInputEl = document.querySelector('.search__bar input');
const resultContainerEl = document.querySelector('.result__container');
const noResultContainerEl = document.querySelector('.no__result--container');
let characterData;

function characterHTML(character) {
    return `<div class="character">
                        <div class="character__card">
                            <figure class="character__img--wrapper">
                                <img src="https://genshin.jmp.blue/characters/${character.id}/icon" alt="" class="character__img">
                            </figure>
                            <div class="character__text">
                                <h3 class="character__name">${character.name}</h3>
                                <div class="vision__container">
                                    <img src="https://genshin.jmp.blue/elements/${character.vision.toLowerCase()}/icon" class="vision__img">
                                    <p class="character__vision">${character.vision}</p>
                                </div>
                                <div class="nation__container">
                                    <img src="https://genshin.jmp.blue/nations/${character.nation.toLowerCase()}/icon" class="nation__img">
                                    <p class="character__nation">${character.nation}</p>
                                </div>
                                <p class="character__weapon">${character.weapon}</p>
                                <p class="character__release">${character.release}</p>
                            </div>
                        </div>
                    </div>`
}

async function getData() {
    const characters = await fetch("https://genshin.jmp.blue/characters/all");
    const characterData = await characters.json();
    return characterData;
}

async function search() {
    const searchValue = searchInputEl.value.toUpperCase();
    const searchTitleEl = document.querySelector('.search__title');
    
    resultContainerEl.classList.toggle("loading");
    // clear result screen while loading
    charactersEl.innerHTML = "";
    noResultContainerEl.classList.remove("show");
    // change display to dynamically match what user typed and clear it from search bar
    searchTitleEl.innerHTML = `Search results for <span class="search__title--addons">"${searchInputEl.value}"</span>`;
    document.querySelector('.search__title--addons').classList.add("purple");
    searchInputEl.value = "";
    // re-fetch data
    characterData = await getData();
    resultContainerEl.classList.toggle("loading");
    characterData = characterData.filter((character) => character.name.toUpperCase().includes(searchValue) || character.vision_key.includes(searchValue) || character.weapon_type.includes(searchValue));
    charactersEl.innerHTML = characterData.slice(0,6).map((character) => characterHTML(character)).join("");
    if (characterData.length === 0) {        
        noResultContainerEl.classList.add("show");
    }
}

async function filterCharacters(event) {
    if (!characterData) {
        noResultContainerEl.classList.add("show");
        return;
    }
    let sortedCharacterData;
    if (event.target.value === "ALPHABETICAL") {
        sortedCharacterData = characterData.sort((a, b) => a.name.localeCompare(b.name));
        charactersEl.innerHTML = sortedCharacterData.slice(0, 6).map((character) => characterHTML(character)).join("");
    }
    else if (event.target.value === "REVERSE_ALPHABETICAL") {
        sortedCharacterData = characterData.sort((a, b) => b.name.localeCompare(a.name));
        charactersEl.innerHTML = sortedCharacterData.slice(0, 6).map((character) => characterHTML(character)).join("");
    }
    else if (event.target.value === "NEWEST") {
        sortedCharacterData = characterData.sort((a, b) => b.release.localeCompare(a.release));
        charactersEl.innerHTML = sortedCharacterData.slice(0, 6).map((character) => characterHTML(character)).join("");
    }
}

document.querySelector("input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        search();
        
    }
});