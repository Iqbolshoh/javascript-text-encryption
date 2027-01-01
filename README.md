# 🔐 JavaScript Text Encryption

A small browser app that **encrypts and decrypts text with AES** using a passphrase you choose. Type in one box and the other updates as you type. It is plain **HTML, CSS and JavaScript** with [CryptoJS](https://github.com/brix/crypto-js) 4.2.0, and no build step.

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [How It Works](#-how-it-works)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Security Notes](#-security-notes)
- [Technologies Used](#-technologies-used)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## ✨ Features

- 🔑 **Your own passphrase**: the key is never stored in the code. A show/hide button lets you check what you typed.
- 🔒 **Live encryption**: text in **Plain Text** is encrypted into **Encrypted Text** on every keystroke.
- 🔓 **Live decryption**: paste encrypted text and the original text appears at once.
- 🔁 **Passphrase changes re-run**: editing the passphrase repeats the last encrypt or decrypt.
- ⚠️ **Clear messages**: a missing passphrase, a wrong passphrase or broken ciphertext each shows a message instead of failing silently.
- 📋 **One-click copy**: each box has a copy button (Clipboard API, with a fallback for older browsers).
- ♿ **Keyboard and screen-reader friendly**: real `<button>`s with labels, and a live status line.
- 📱 **Responsive**: works on phones and desktops.

## 📸 Screenshots

All screenshots were taken from the current version running in Chrome.

| 🆕 Empty | 🔒 Encrypted |
| :---: | :---: |
| ![Empty form](./screenshots/desktop-empty.webp) | ![Text encrypted](./screenshots/desktop-encrypted.webp) |
| 🔓 **Decrypted** | ⚠️ **Wrong passphrase** |
| ![Text decrypted](./screenshots/desktop-decrypted.webp) | ![Wrong passphrase](./screenshots/desktop-wrong-passphrase.webp) |

### 📱 Mobile (390 px)

| Empty | Encrypted | Decrypted | Wrong passphrase |
| :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-empty.webp" alt="Mobile: empty form" width="180"> | <img src="./screenshots/mobile-encrypted.webp" alt="Mobile: encrypted" width="180"> | <img src="./screenshots/mobile-decrypted.webp" alt="Mobile: decrypted" width="180"> | <img src="./screenshots/mobile-wrong-passphrase.webp" alt="Mobile: wrong passphrase" width="180"> |

## 🛠 How to Use

1. 🔑 Type a passphrase in the **Passphrase** field. Share it with the person who should read your message, but not in the same place as the message.
2. 📝 Type or paste your message into **Plain Text**. The encrypted version appears in **Encrypted Text**.
3. 📋 Press the copy button in **Encrypted Text** and send the result.
4. 🔓 To read a message, enter the same passphrase and paste the encrypted text into **Encrypted Text**. The original appears in **Plain Text**.

> 💡 The encrypted output changes every time, even for the same text and passphrase, because a new random salt is used each time. Every version decrypts to the same message.

## 🧠 How It Works

All the logic is in `src/js/script.js`:

| Function | What it does |
| --- | --- |
| `encrypt(text, passphrase)` | `CryptoJS.AES.encrypt()`: derives a key and IV from the passphrase and a random 8-byte salt, encrypts with AES-256-CBC and returns Base64 in the OpenSSL `Salted__` format (it starts with `U2FsdGVkX1`). |
| `decrypt(encryptedText, passphrase)` | `CryptoJS.AES.decrypt()` plus UTF-8 decoding. Returns `null` if the input is not valid ciphertext or the passphrase is wrong. |
| `processText(n)` | Runs when you type: `1` = encrypt the plain text, `2` = decrypt the encrypted text. Shows a status message. |
| `refresh()` | Runs when the passphrase changes and repeats the last operation. |
| `copyText(n)` | Copies one of the boxes to the clipboard. |

Because it uses the OpenSSL format, the output can also be decrypted on the command line (OpenSSL prints a "deprecated key derivation" warning, see [Security Notes](#-security-notes)):

```bash
echo 'U2FsdGVkX1...' | openssl enc -d -aes-256-cbc -a -A -md md5 -pass pass:'your passphrase'
```

## 🚀 Getting Started

No installation or build is needed.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-text-encryption.git
cd javascript-text-encryption
```

### 2️⃣ Open it

Open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

An internet connection is needed, because CryptoJS is loaded from the cdnjs CDN (with a Subresource Integrity hash).

## 📁 Project Structure

```
javascript-text-encryption/
├── index.html          # Page markup, loads CryptoJS from cdnjs
├── favicon.ico
├── src/
│   ├── css/style.css   # Layout, form and status styles
│   └── js/script.js    # Encrypt, decrypt, copy, passphrase toggle
├── screenshots/        # README screenshots (WebP)
├── LICENSE
└── README.md
```

## 🛡 Security Notes

This is a learning project, so keep its limits in mind:

- 🔑 Security depends on the **passphrase**. Use a long, unique one.
- 🧂 CryptoJS's passphrase mode derives the key with OpenSSL's `EVP_BytesToKey` (one round of MD5). That is fast to brute-force compared with PBKDF2 or Argon2, so a short passphrase can be guessed.
- ✍️ AES-CBC without a MAC does not detect tampering. A wrong passphrase is usually caught, but not always.
- 🏠 Everything runs in your browser. Nothing is sent to a server, apart from downloading CryptoJS from the CDN.

For real secrets, use an audited tool such as `age`, GnuPG or the Web Crypto API with AES-GCM and PBKDF2.

## 🖥 Technologies Used

![HTML](https://img.shields.io/badge/HTML-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black)
![CryptoJS](https://img.shields.io/badge/CryptoJS-4.2.0-2E7D32?style=for-the-badge)

## 📜 License

This project is released under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
