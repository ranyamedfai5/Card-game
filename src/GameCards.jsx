import React, { useState, useEffect, useContext } from 'react';
import Card from './Card';
import { GameContext } from './GameContext';
import './GameCards.css';

const GameCards = () => {
  const { state, dispatch } = useContext(GameContext);
  const MAX_LEVEL = 5;


  
  const generateCards = (level) => {
    const cardPairs = [
      { id: 0, name: "Ann", img: '/Ann.jpg' },
      { id: 1, name: "Chishiya", img: '/chishiya.jpg' },
      { id: 2, name: "Aguni", img: '/aguni.jpg' },
      { id: 3, name: "Danma", img: '/danma.jpg' },
      { id: 4, name: "Kano", img: '/kano.jpg' },
      {id: 5, name: "Arisu", img: '/arisu.jpg'},
      { id: 6, name: "Kuina", img: '/kuina.jpg' },
      { id: 7, name: "Usagi", img: '/usagi.jpg' },
      { id: 8, name: "Niragi", img: '/niragi.jpg' },
      { id: 9, name: "Kanzaki", img: '/kanzaki.jpg' }

    ];
    
    const numPairs = level * 2; 
    const cards = [];
  
    for (let i = 0; i < numPairs; i++) {
      const card = cardPairs[i % cardPairs.length];
      cards.push(card, { ...card }); 
    }


   
    return cards.sort(() => Math.random() - 0.5);

    
  };

  const [cards, setCards] = useState(generateCards(state.level));


  useEffect(() => {
    setCards(generateCards(state.level));
  }, [state.level]);

 
  const handleClick = (index) => {
    if (!state.gameStarted) {
      dispatch({ type: "SET_TIMER" });
     // startTimer(state.time);
    }
  
    if (state.flippedCards.length === 2 || state.flippedCards.includes(index)) return;
  
    dispatch({ type: "FLIP_CARD", payload: index });
  
    if (state.flippedCards.length === 1) {
      const firstIndex = state.flippedCards[0];
      const secondIndex = index;
  
      if (cards[firstIndex].name === cards[secondIndex].name) {
        
          dispatch({ type: "MATCH_PAIR", payload: cards[firstIndex].name });
        dispatch({ type: "RESET_FLIPPED_CARDS" });
  
        if (state.matchedPairs.length + 1 === cards.length / 2) {
          setTimeout(() => {
            if (state.level === MAX_LEVEL) {
              dispatch({ type: "WIN_GAME" });
              setTimeout(() => {
                alert(` ♠♦ 【 Félicitation,  Score final : ${state.score}】 ♣♥`);
                dispatch({ type: "RESET_GAME" });
              }, 100);
            } else {
              alert(`Bravo ! Niveau suivant !`);
              dispatch({ type: "NEXT_LEVEL" });
            }
          }, 500);
        }
      } else {
        setTimeout(() => dispatch({ type: "RESET_FLIPPED_CARDS" }), 1000);
      }
    }
  };


  useEffect(() => {
    if (state.gameStarted && state.timeLeft > 0) {
      const newTimer = setInterval(() => {
        dispatch({ type: "UPDATE_TIME_LEFT" });
      }, 1000);

      return () => clearInterval(newTimer);
    }

    if (state.timeLeft <= 0 && state.gameStarted) {
      dispatch({ type: "END" });
    }
  }, [state.gameStarted, state.timeLeft, dispatch]);


  


  useEffect(() => {
    if (state.gameWon) {
      const timeoutId = setTimeout(() => {
        alert(`♠♦【 Félicitations ! Score final : ${state.score} 】♣♥`);
        dispatch({ type: "RESET_GAME" });
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [state.gameWon, dispatch, state.score]);

 
  useEffect(() => {
    if (state.timeLeft <= 0 && !state.gameWon) {
      alert(`Le temps est écoulé. Vous avez perdu ! Score final : ${state.score}`);      dispatch({ type: "RESET_GAME" });
    }
  }, [state.timeLeft, state.gameWon, dispatch]);


  const isCardFlipped = (index) => {
    return state.flippedCards.includes(index) || state.matchedPairs.includes(cards[index].name);
  };
  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return (
    <div>
      <h1>Alice in Memoryland</h1>
      <div className="game-info">
      <div className="player-section">
        <h2>Player: <span className="player-name">{state.pseudo}</span></h2>
        <h3>Level: <span className="level-indicator">{state.level}</span></h3>
      </div>

      <div className="timer-section">
        <h3 className={`timer ${state.timeLeft < 10 ? "timer-warning" : ""}`}>
          {formatTime(state.timeLeft)}
        </h3>
      </div>

      <div className="score-section">
        <h3>Score: <span className={`score-value ${state.scoreJustIncreased ? "score-increase" : ""}`}>
          {state.score}
        </span></h3>
      </div>

        <div className="card-container">
          {cards.map((card, index) => (
            <Card
              key={index}
              card={card}
              index={index}
              handleClick={handleClick}
              isFlipped={isCardFlipped(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameCards;