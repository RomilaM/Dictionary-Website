import React, { useState } from 'react'
import "./Result.css"
const Result = () => {
  const [word, setWord] = useState("")
  const [data, setData] = useState(null)
  const fetchWord = async() => {
    if(!word) return
    try{
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      const result = await res.json()
      setData(result[0]);
    }catch(error)
    {
      console.log(error);
      setData(null);
    }
    

  }
  return (
    <div className="result">
      <>
      <input type="text" onChange={e => setWord(e.target.value)} placeholder="Enter a word" value={word}/>
      <button className="search" onClick={fetchWord}>Search</button>
      
      {data && (
        <div className="ans">
        <h2>{data.word}</h2>
        <div></div>
        <p> <b>Meaning</b> : {data.meanings[0].definitions[0].definition}</p>
        <p><b>Part Of Speech</b> : {data.meanings[0].partOfSpeech}</p>
        {data.meanings[0].definitions.map((def, index) => (
          def.example?(
            <p key={index}><b>Example</b> : {def.example}</p>
          ):null
        ))  
         
        }
        
        
        </div>
      )}
      </>
      
    </div>
  )
}

export default Result
