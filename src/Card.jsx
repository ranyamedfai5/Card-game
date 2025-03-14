import React from 'react';
import './Card.css';


const Card = ({ card, index, handleClick, isFlipped }) => {
    return (
        <div className={`card ${isFlipped ? "flipped" : ""}`} onClick={() => handleClick(index)}>
            {isFlipped ? (
              <img className="front-image" src={card.img} alt={card.name} /> 
             ) : (
              <img className="back-image" src="/card-back.png" alt="Back of Card" />
            )}
          </div>
    );
};


export default Card;


//Gere un carte