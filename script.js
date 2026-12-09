
async function translateText() {

    const inputText = document.getElementById("inputText").value.trim();
    const source = document.getElementById("source").value;
    const target = document.getElementById("target").value;

    const outputText = document.getElementById("outputText");
    const message = document.getElementById("message");

    if (inputText === "") {
        message.textContent = "Please enter text to translate!";
        return;
    }

    if (source === target) {
        outputText.value = inputText;
        message.textContent = "Source and target languages are the same.";
        return;
    }

    message.textContent = "Translating... Please wait.";
    outputText.value = "";

    try {

        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: inputText,
                source: source,
                target: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        outputText.value = data.translation;
        message.textContent = "Translation completed successfully!";

    } catch (error) {

        message.textContent = error.message;
    }
}


// Copy translated text
async function copyText() {

    const outputText = document.getElementById("outputText");
    const message = document.getElementById("message");

    if (outputText.value.trim() === "") {
        message.textContent = "There is no translation to copy!";
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        message.textContent = "Translation copied successfully!";
    } catch (error) {
        message.textContent = "Unable to copy translation.";
    }
}
