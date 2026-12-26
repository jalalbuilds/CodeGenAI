
async function generateCode() {
    const prompt = document.getElementById("prompt").value.trim();
    const language = document.getElementById("language").value;
    const output = document.getElementById("output");
    const status = document.getElementById("status");
    const generateBtn = document.getElementById("generateBtn");

    if (!prompt) {
        output.textContent = "Please enter a project description.";
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";
    output.textContent = "Gemini is generating your code...";
    status.textContent = "Please wait...";
    setActions(false);

    try {
        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt, language })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Generation failed");
        }

        output.textContent = data.result;
        status.textContent = "Generation completed";

        if (data.result && !data.result.startsWith("Error:") &&
            !data.result.startsWith("AI Error:")) {
            setActions(true);
        }

    } catch (error) {
        output.textContent = "Error: " + error.message;
        status.textContent = "Generation failed";

    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "✦ Generate Code";
    }
}

function setActions(enabled) {
    document.getElementById("copyBtn").disabled = !enabled;
    document.getElementById("downloadBtn").disabled = !enabled;
}

function fillPrompt(value) {
    document.getElementById("prompt").value = value;
    document.getElementById("prompt").focus();
}

async function copyCode() {
    const code = document.getElementById("output").textContent;

    try {
        await navigator.clipboard.writeText(code);
        document.getElementById("status").textContent = "Code copied!";
    } catch (error) {
        document.getElementById("status").textContent =
            "Copy failed. Select and copy the code manually.";
    }
}

function downloadCode() {
    const code = document.getElementById("output").textContent;
    const language = document.getElementById("language").value;

    const extensions = {
        Python: "py",
        Java: "java",
        C: "c",
        "C++": "cpp"
    };

    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "generated_code." + extensions[language];
    link.click();

    URL.revokeObjectURL(url);
}

function clearWorkspace() {
    document.getElementById("prompt").value = "";
    document.getElementById("output").textContent =
        "Your AI-generated code will appear here...";
    document.getElementById("status").textContent =
        "Workspace cleared";

    setActions(false);
}
