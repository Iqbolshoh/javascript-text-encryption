// AES text encryption with a user-supplied passphrase (CryptoJS, OpenSSL-compatible format).
const textArea = document.getElementById("text");
const encryptedArea = document.getElementById("encrypted");
const passphraseInput = document.getElementById("passphrase");
const statusLine = document.getElementById("status-message");

// Which field the user typed in last: 1 = plain text, 2 = encrypted text.
let lastSource = 1;

const setStatus = (message, type = "") => {
    statusLine.textContent = message;
    statusLine.className = type ? `status ${type}` : "status";
};

const encrypt = (text, passphrase) => CryptoJS.AES.encrypt(text, passphrase).toString();

// Returns null when the input is not valid ciphertext or the passphrase is wrong.
const decrypt = (encryptedText, passphrase) => {
    try {
        const plain = CryptoJS.AES.decrypt(encryptedText.trim(), passphrase).toString(CryptoJS.enc.Utf8);
        return plain === "" ? null : plain;
    } catch (error) {
        return null;
    }
};

function processText(n) {
    lastSource = n;
    const passphrase = passphraseInput.value;

    if (n === 1) {
        if (!textArea.value) {
            encryptedArea.value = "";
            setStatus("");
            return;
        }
        if (!passphrase) {
            encryptedArea.value = "";
            setStatus("Enter a passphrase to encrypt.", "warning");
            return;
        }
        encryptedArea.value = encrypt(textArea.value, passphrase);
        setStatus("Text encrypted.", "success");
        return;
    }

    if (!encryptedArea.value.trim()) {
        textArea.value = "";
        setStatus("");
        return;
    }
    if (!passphrase) {
        textArea.value = "";
        setStatus("Enter the passphrase to decrypt.", "warning");
        return;
    }
    const plain = decrypt(encryptedArea.value, passphrase);
    if (plain === null) {
        textArea.value = "";
        setStatus("Cannot decrypt: wrong passphrase or invalid encrypted text.", "error");
        return;
    }
    textArea.value = plain;
    setStatus("Text decrypted.", "success");
}

// Re-run the last operation when the passphrase changes.
function refresh() {
    processText(lastSource);
}

function togglePassphrase() {
    const button = document.getElementById("toggle-passphrase");
    const show = passphraseInput.type === "password";
    passphraseInput.type = show ? "text" : "password";
    const label = show ? "Hide passphrase" : "Show passphrase";
    button.setAttribute("aria-label", label);
    button.title = label;
}

async function copyText(n) {
    const source = n === 1 ? textArea : encryptedArea;
    if (!source.value) {
        setStatus("Nothing to copy.", "warning");
        return;
    }
    try {
        await navigator.clipboard.writeText(source.value);
    } catch (error) {
        // Fallback for browsers without the Clipboard API (e.g. some file:// pages).
        source.select();
        if (!document.execCommand("copy")) {
            setStatus("Copy failed. Select the text and copy it manually.", "error");
            return;
        }
    }
    setStatus(n === 1 ? "Plain text copied." : "Encrypted text copied.", "success");
}
