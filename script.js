const apiUrl = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const translateUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=";

const palavrasEmAlta = [
    "Resilience",
    "Empathy",
    "Innovation",
    "Mindfulness",
    "Authenticity",
    "Empowerment",
    "Adaptability",
    "Diversity",
    "Sustainability"
];

async function buscarPalavra(palavra = "") {

    const inputElement = document.getElementById("wordInput");

    const inputPalavra = palavra || inputElement.value.trim();

    const resultContainer = document.getElementById("resultContainer");

    if(inputPalavra === ""){
        resultContainer.innerHTML = `
            <p>Digite uma palavra válida.</p>
        `;
        return;
    }

    resultContainer.innerHTML = `
        <p>Carregando...</p>
    `;

    try{

        const response = await fetch(`${apiUrl}${inputPalavra}`);

        if(!response.ok){
            throw new Error("Erro na API");
        }

        const data = await response.json();

        const significado =
            data[0].meanings[0].definitions[0].definition;

        const exemploUso =
            data[0].meanings[0].definitions[0].example
            || "Nenhum exemplo encontrado.";

        const categoria =
            data[0].meanings[0].partOfSpeech
            || "Não encontrada";

        const sinonimos =
            data[0].meanings[0].synonyms || [];

        const antonimos =
            data[0].meanings[0].antonyms || [];

        const fonetica =
            data[0].phonetic
            || "Não disponível";

        const audio =
            data[0].phonetics[0]?.audio || "";

        const translateResponse =
            await fetch(`${translateUrl}${encodeURIComponent(inputPalavra)}`);

        const translateData =
            await translateResponse.json();

        const traducao =
            translateData[0][0][0];

        exibirResultado(
            inputPalavra,
            traducao,
            significado,
            exemploUso,
            categoria,
            sinonimos,
            antonimos,
            fonetica,
            audio
        );

        inputElement.value = "";

    }catch(error){

        resultContainer.innerHTML = `
            <h2>Erro</h2>
            <p>
                Palavra não encontrada ou erro na requisição.
            </p>
        `;

        console.error(error);
    }

}

function exibirResultado(
    palavra,
    traducao,
    significado,
    exemploUso,
    categoria,
    sinonimos,
    antonimos,
    fonetica,
    audio
){

    const resultContainer =
        document.getElementById("resultContainer");

    const listaSinonimos =
        sinonimos.length > 0
        ? sinonimos.join(", ")
        : "Nenhum encontrado.";

    const listaAntonimos =
        antonimos.length > 0
        ? antonimos.join(", ")
        : "Nenhum encontrado.";

    resultContainer.innerHTML = `
    
        <h2>${palavra}</h2>

        <p>
            <strong>Tradução:</strong>
            ${traducao}
        </p>

        <p>
            <strong>Significado:</strong>
            ${significado}
        </p>

        <p>
            <strong>Exemplo:</strong>
            ${exemploUso}
        </p>

        <p>
            <strong>Categoria:</strong>
            ${categoria}
        </p>

        <p>
            <strong>Sinônimos:</strong>
            ${listaSinonimos}
        </p>

        <p>
            <strong>Antônimos:</strong>
            ${listaAntonimos}
        </p>

        <p>
            <strong>Fonética:</strong>
            ${fonetica}
        </p>

        ${
            audio
            ?
            `
            <audio controls>
                <source src="${audio}" type="audio/mpeg">
            </audio>
            `
            :
            ""
        }

    `;
}

document
.getElementById("wordInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        buscarPalavra();
    }

});

function criarPalavrasEmAlta(){

    const trendingContainer =
        document.getElementById("trendingWords");

    palavrasEmAlta.forEach((palavra) => {

        const button =
            document.createElement("button");

        button.textContent = palavra;

        button.onclick = () => {
            buscarPalavra(palavra);
        };

        trendingContainer.appendChild(button);

    });

}

criarPalavrasEmAlta();