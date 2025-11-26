import React, { useState } from "react";
import bopomofoData from "./bopomofo.json";
import "./App.css";

function Flashcard({ symbol, pinyin, example, bopomofo_example, english, hideSymbol }) {
  return (
    <div className="flashcard">
      {!hideSymbol && <div className="symbol">{symbol}</div>}
      <div className="pinyin">{pinyin}</div>
      <div className="example">{example}</div>
      <div className="bopomofo-example">{bopomofo_example}</div>
      <div className="english">{english}</div>
    </div>
  );
}

function getQuizChoices(data, correctIndex) {
  const correct = data[correctIndex];
  const choices = [correct];
  while (choices.length < 4) {
    const idx = Math.floor(Math.random() * data.length);
    const option = data[idx];
    if (!choices.some(c => c.english === option.english)) {
      choices.push(option);
    }
  }
  return choices.sort(() => Math.random() - 0.5);
}

function App() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState("flashcard");
  const [quizChoices, setQuizChoices] = useState(getQuizChoices(bopomofoData, index));
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const card = bopomofoData[index];

  function nextCard() {
    setIndex((i) => (i + 1) % bopomofoData.length);
    setSelected(null);
    setFeedback("");
    setQuizChoices(getQuizChoices(bopomofoData, (index + 1) % bopomofoData.length));
  }

  function handleChoice(choice) {
    setSelected(choice);
    if (choice.english === card.english) {
      setFeedback("Correct!");
    } else {
      setFeedback("Try again.");
    }
  }

  return (
    <div className="App">
      <h1>Bopomofo Learning</h1>
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => setMode("flashcard")}>Flashcards</button>
        <button onClick={() => setMode("quiz")}>Quiz</button>
      </div>
      {mode === "flashcard" ? (
        <>
          <Flashcard {...card} />
          <button onClick={nextCard}>Next</button>
        </>
      ) : (
        <div className="quiz">
          <div className="symbol" style={{ fontSize: "3rem", marginBottom: "1rem" }}>{card.symbol}</div>
          <div>What is the meaning of this character?</div>
          <div style={{ margin: "1rem 0", display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {quizChoices.map((choice) => (
              <button
                key={choice.english}
                onClick={() => handleChoice(choice)}
                style={{
                  margin: "0.5rem",
                  padding: 0,
                  background: selected === choice ? (choice.english === card.english ? "#b6fcb6" : "#fcb6b6") : "#ffd966",
                  border: "none",
                  borderRadius: "1rem"
                }}
                disabled={!!feedback}
              >
                <div style={{ width: "200px" }}>
                  <Flashcard {...choice} hideSymbol={true} />
                </div>
              </button>
            ))}
          </div>
          {feedback && <div style={{ margin: "1rem", fontWeight: "bold" }}>{feedback}</div>}
          {feedback && (
            <div style={{ margin: "1rem 0" }}>
              <Flashcard {...card} />
            </div>
          )}
          <button onClick={nextCard} disabled={!feedback}>Next</button>
        </div>
      )}
    </div>
  );
}

export default App;
