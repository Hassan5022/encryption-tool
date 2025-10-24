import { useState } from "react";
import "./App.css";
import { Encryption, Decryption } from "./components";

function App() {
  const [encryptedText, setEncryptedText] = useState("");
  const [decryptedText, setDecryptedText] = useState("");

  const clearAll = () => {
    setEncryptedText("");
    setDecryptedText("");
  };

  return (
    <div className="app">
      <h1>AES Encrypt & Decrypt Tool</h1>
      <div className="container">
        <Encryption setEncryptedText={setEncryptedText} />
        <Decryption setDecryptedText={setDecryptedText} />
      </div>
      <div className="container">
        <div className="section">
          <h3>Encrypted Output</h3>
          <textarea
            value={encryptedText}
            readOnly
            rows={4}
            className="output-box"
            placeholder="Encrypted text will appear here..."
          />
        </div>
        <div className="section">
          <h3>Decrypted Output</h3>
          <textarea
            value={decryptedText}
            readOnly
            rows={4}
            className="output-box"
            placeholder="Decrypted text will appear here..."
          />
        </div>
      </div>
      <div className="actions">
        <button onClick={clearAll} className="btn clear-btn">
          Clear All
        </button>
      </div>
    </div>
  );
}

export default App;
