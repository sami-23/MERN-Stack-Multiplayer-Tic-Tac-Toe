import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

function Home() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const startGame = () => {
    const roomId = uuidv4();
    navigate(`/game/${roomId}`);
  };

  return (
    <div>
      <h1>Welcome to Tic Tac Toe</h1>
      <button onClick={startGame}>Start New Game</button>
    </div>
  );
}

export default Home;