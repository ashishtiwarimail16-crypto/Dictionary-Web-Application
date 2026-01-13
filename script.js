const wordInput = document.getElementById('wordInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const errorMsg = document.getElementById('error');


const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";

async function searchWord() {
    const word = wordInput.value.trim();
    if (!word) return;

    try {
        const response = await fetch(`${url}${word}`);
        const data = await response.json();

        if (response.ok) {
            displayData(data[0]);
        } else {
            showError("Word not found. Please try another.");
        }
    } catch (err) {
        showError("Something went wrong. Check your connection.");
    }
}

function displayData(data) {
    errorMsg.classList.add('hidden');
    resultDiv.classList.remove('hidden');


    document.getElementById('displayWord').innerText = data.word;
    document.getElementById('phonetic').innerText = data.phonetic || "";
    

    const definition = data.meanings[0].definitions[0];
    document.getElementById('partOfSpeech').innerText = data.meanings[0].partOfSpeech;
    document.getElementById('meaning').innerText = definition.definition;


    const exampleText = definition.example;
    document.getElementById('example').innerText = exampleText ? `"${exampleText}"` : "Example not available";

    
    const audioSrc = data.phonetics.find(p => p.audio)?.audio;
    const audioBtn = document.getElementById('audioBtn');
    
    if (audioSrc) {
        audioBtn.style.display = "block";
        const audio = new Audio(audioSrc);
        audioBtn.onclick = () => audio.play();
    } else {
        audioBtn.style.display = "none";
    }
}

function showError(msg) {
    resultDiv.classList.add('hidden');
    errorMsg.innerText = msg;
    errorMsg.classList.remove('hidden');
}

searchBtn.addEventListener('click', searchWord);
wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWord();
});