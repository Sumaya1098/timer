import { Container } from '@mui/material';
import React, { useState } from 'react'
import { EnterTime } from './components/EnterTime';
import { Timer } from './components/Timer';

const App = () => {
  const [enteredTime, setEnteredTime] = useState(null);

  const handleStart = ({ minutes, seconds }) => {
    setEnteredTime({ minutes, seconds });
  };

  const handleReset = () => {
    setEnteredTime(null);
  };

  return (
    <Container style={{
      marginTop: '200px',
      display: 'flex',
      justifyContent: 'center',
    }}>
      {!enteredTime ? (
        <EnterTime onStart={handleStart}></EnterTime>
      ) : (
        <Timer initialTime={enteredTime} onReset={handleReset} ></Timer>
      )}
    </Container>
  )
}

export default App