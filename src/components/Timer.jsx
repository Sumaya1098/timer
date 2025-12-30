import { Box, Button, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components';

export const Timer = ({ initialTime, onReset }) => {
    const { minutes, seconds } = initialTime;

    const [timeLeft, setTimeLeft] = useState(minutes * 60 + seconds);
    const [isRunning, setIsRunning] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    const timerRef = useRef();

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        }

        if (timeLeft === 0) {
            setIsFinished(true);
            setIsRunning(false);
            clearInterval(timerRef.current);
        }

        return () => clearInterval(timerRef.current);
    }, [isRunning, timeLeft]);

    const handleStartOrStop = () => {
        if (isRunning) {
            setIsRunning(false);
        } else {
            if (timeLeft > 0) {
                setIsRunning(true);
            }
        }
    };

    const handleRestart = () => {
        setTimeLeft(minutes * 60 + seconds);
        setIsRunning(false);
        setIsFinished(false);
    };

    const handleNewTime = () => {
        onReset();
    };

    const formatTime = () => {
        const min = Math.floor(timeLeft / 60);
        const sec = timeLeft % 60;
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };
    return (
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', justifyContent: 'center', width: '600px', height: '300px', borderRadius: '15px', border:'solid 40px #2365c8ff', boxShadow: ' 1px 2px 30px 15px rgba(53, 40, 40, 0.4)', overflow: 'hidden' }}>
 
            <Typography color='#1e9435ff' variant="h2" fontWeight={600}>{formatTime()}</Typography>
            <Box display="flex" justifyContent="center" gap={2}>
                <button style={{width:'75px', height:'75px',cursor:'pointer', borderRadius:"50%", border:'none', backgroundColor:'#19c23bff', color:'white', fontSize:'18px' }} variant="contained" onClick={handleStartOrStop}>
                    {isRunning ? 'Stop' : 'Start'}
                </button>
                <button style={{width:'75px', height:'75px',cursor:'pointer', borderRadius:"50%", border:'none', backgroundColor:'#19c23bff', color:'white', fontSize:'18px' }} variant="contained" onClick={handleRestart}>Restart</button>
                <button style={{width:'75px', height:'75px',cursor:'pointer', borderRadius:"50%", border:'none', backgroundColor:'#19c23bff', color:'white', fontSize:'18px' }} variant="contained" onClick={handleNewTime}>New time</button>
            </Box>
        </div>
    )
}
