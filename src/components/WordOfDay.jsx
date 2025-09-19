import React, { useEffect, useState } from "react";
import "./WordOfDay.css"
function WordOfTheDay() {
  const [word, setWord] = useState("Serendipity"); // fixed word for now
  const [definition, setDefinition] = useState("");
  

  useEffect(() => {
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then((res) => res.json())
      .then((data) => {
        if (data[0] && data[0].meanings[0]) {
          setDefinition(data[0].meanings[0].definitions[0].definition);
        }
      })
      .catch((err) => console.error(err));
  }, [word]);

  return (
    <div>
      <h2>Word of the Day</h2>
      <p><b>{word}</b></p>
      <p>{definition}</p>
      
    </div>
  );
}

export default WordOfTheDay;