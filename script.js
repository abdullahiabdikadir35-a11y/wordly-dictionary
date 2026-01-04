const form = document.getElementById("search-form");
const wordInput = document.getElementById("word-input");
const wordDetails = document.getElementById("word-details");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const word = wordInput.value.trim();
  if (word === "") {
    errorMessage.textContent = "Please enter a word.";
    wordDetails.innerHTML = "";
    return;
  }
  errorMessage.textContent = "";
  wordDetails.innerHTML = "Loading...";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );
    if (!response.ok) throw new Error("Word not found");
    const data = await response.json();
    displayWord(data[0]);
  } catch (error) {
    wordDetails.innerHTML = "";
    errorMessage.textContent = "Word not found or API error.";
  }
});

function displayWord(wordData) {
  wordDetails.innerHTML = "";

  const wordName = document.createElement("h2");
  wordName.textContent = wordData.word;

  const phonetics = document.createElement("p");
  if (wordData.phonetics && wordData.phonetics.length > 0) {
    phonetics.textContent = `Pronunciation: ${
      wordData.phonetics[0].text || "N/A"
    }`;
    if (wordData.phonetics[0].audio) {
      const audio = document.createElement("audio");
      audio.src = wordData.phonetics[0].audio;
      audio.controls = true;
      phonetics.appendChild(audio);
    }
  }

  const meaningsDiv = document.createElement("div");
  wordData.meanings.forEach((meaning) => {
    const partOfSpeech = document.createElement("h4");
    partOfSpeech.textContent = meaning.partOfSpeech;

    meaning.definitions.forEach((def) => {
      const definition = document.createElement("p");
      definition.className = "definition";
      definition.textContent = `Definition: ${def.definition}`;
      meaningsDiv.appendChild(partOfSpeech);
      meaningsDiv.appendChild(definition);
      if (def.example) {
        const example = document.createElement("p");
        example.textContent = `Example: ${def.example}`;
        meaningsDiv.appendChild(example);
      }
    });

    if (meaning.synonyms && meaning.synonyms.length > 0) {
      const synonyms = document.createElement("p");
      synonyms.className = "synonyms";
      synonyms.textContent = `Synonyms: ${meaning.synonyms.join(", ")}`;
      meaningsDiv.appendChild(synonyms);
    }
  });

  wordDetails.appendChild(wordName);
  wordDetails.appendChild(phonetics);
  wordDetails.appendChild(meaningsDiv);
}
