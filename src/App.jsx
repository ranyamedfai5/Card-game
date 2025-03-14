import { useState } from 'react'
import { useReducer, useEffect } from 'react';
import { GameContext } from './GameContext';
import GameCards from './GameCards';
import './App.css'


const initialState = {
  pseudo: "",
  time: "",
  gameStarted: false,
  gameOver: false,
  flippedCards: [],
  level: 1,
  timer: null,
  timeLeft: 0,
  matchedPairs: [],
  score:0,
  levelCompleted: false,
};

function reducer(state, action) {
  switch(action.type) {
    case "SET_PSEUDO":
      return {
        ...state,
        pseudo: action.pseudo
      };
    case "SET_TIME":
      return {
        ...state,
        time:action.time
      };
    case "START":
      return {
        ...state,
        gameStarted: true, 
        timeLeft: state.time, 
        matchedPairs: [], 
        flippedCards: [], 
        level:1,
        score: 0,
      };
      case "RESET_GAME":
      return {
        level: 1,
        score: 0,
        matchedPairs: [],
        flippedCards: [],
        gameWon: false,
        gameStarted: false,
        timer: null,
      };
      case "END":
       return{...state,
        gameStarted: false,
        gameOver: true,
      };
    case "FLIP_CARD":
      return { 
        ...state, 
        flippedCards: [
        ...state.flippedCards, 
        action.payload],
      }; 
      case "MATCH_PAIR":
        return { 
          ...state,
          matchedPairs: [...state.matchedPairs, action.payload] ,
          score:state.score + 10,
        };
      case "RESET_FLIPPED_CARDS":
        return { 
          ...state, 
          flippedCards: [] 
        }; 
        case "UPDATE_TIME_LEFT":
          return {
          ...state,
          timeLeft: state.timeLeft - 1
        };
        case "SET_TIMER":
          return { 
            ...state, 
            timer: action.timer
        };
        case "NEXT_LEVEL":
          return { 
            ...state, 
            level: state.level + 1,
            matchedPairs: [] ,
            score: state.score + 10,
            flippedCards: [],
          };
          case "WIN_GAME":
            return {
              ...state,
              gameWon: true,
              gameStarted: false, 
              timer: null,
            };
           
           
      default:
        return state;

  }
}


function App() {
  
  
  const [state, dispatch] = useReducer(reducer, initialState);


const handlePseudoChange = (event) => {
  dispatch({ 
    type: "SET_PSEUDO", 
    pseudo: event.target.value });
};

const handleTimeChange = (event) => {
  dispatch({ 
    type: "SET_TIME", 
    time: event.target.value });
};
  

  const handlePlay = (e) => {
    e.preventDefault();
  if (!state.pseudo.trim()) {
    alert("Veuillez entrer votre pseudo !");
    return;
  }
  if (state.time <= 0) {
    alert("Veuillez entrer un temps valide !");
    return;
  }

  dispatch({ type: "START" });

};



  

  return (
    
    <GameContext.Provider value={{ state, dispatch }}>
      <div>
        {!state.gameStarted ? (
          <>
            <h1>Alice in Memoryland</h1>
            <div>
              <label>Pseudo: </label>
              <input type="text" value={state.pseudo} onChange={handlePseudoChange} placeholder="Entrez votre pseudo" className="input-pseudo"/>
            </div>
            <div>
              <label>Time: </label>
              <input type="number" value={state.time} onChange={handleTimeChange}  placeholder="Indiquez votre temps de jeu" className="input-time"/>
            </div>
            <button onClick={handlePlay} className='button-play'>
              ♠♦ 【 Play 】 ♣♥ 
            </button>
          </>
        ) : (
          <GameCards level={state.level} pseudo={state.pseudo} timeLeft={state.timeLeft} />
        )}
      </div>
    </GameContext.Provider>
  );
}
export default App;