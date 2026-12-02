const source = document.getElementById("source");
const target = document.getElementById("target");
const input = document.getElementById("inputText");
const output = document.getElementById("outputText");
const status = document.getElementById("status");

document.getElementById("translateBtn").addEventListener("click", async () => {
    const text = input.value.trim();

    if (!text) {
        status.textContent = "Please enter some text!";
        return;
    }

    if (source.value === target.value) {
        status.textContent = "Choose two different languages.";
        return;
    }

    status.textContent = "Translating...";
    output.value = "";

    try {
        const langPair = `${source.value === "auto" ? "en" : source.value}|${target.value}`;

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Translation service unavailable");
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed");
        }

        output.value = data.responseData.translatedText;
        status.textContent = "Translation completed successfully!";

    } catch (error) {
        status.textContent = "Error: " + error.message;
    }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
    if (!output.value) {
        status.textContent = "Nothing to copy!";
        return;
    }

    try {
        await navigator.clipboard.writeText(output.value);
        status.textContent = "Translation copied!";
    } catch {
        status.textContent = "Unable to copy text.";
    }
});

document.getElementById("clearBtn").addEventListener("click", () => {
    input.value = "";
    output.value = "";
    status.textContent = "";
});

document.getElementById("speakBtn").addEventListener("click", () => {
    if (!output.value) return;

    const speech = new SpeechSynthesisUtterance(output.value);
    speech.lang = target.value;
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
});

document.getElementById("swap").addEventListener("click", () => {
    if (source.value === "auto") {
        status.textContent = "Select a source language before swapping.";
        return;
    }

    const oldSource = source.value;
    source.value = target.value;
    target.value = oldSource;

    const oldText = input.value;
    input.value = output.value;
    output.value = oldText;
});
