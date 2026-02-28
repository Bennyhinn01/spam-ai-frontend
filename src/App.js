import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    try {
      const response = await fetch("https://spam-ai-backend.onrender.com/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      setResult("Server Error ⚠️");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📩 Spam Detector AI</h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message here..."
        />

        <button onClick={handleCheck}>Analyze Message</button>

        {result && (
          <h2 className={result === "spam" ? "spam" : "not spam"}>
            Result: {result.toUpperCase()}
          </h2>
        )}
      </div>
    </div>
  );
}

export default App;