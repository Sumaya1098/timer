import { Button } from '@mui/material'
import React from 'react'
import { useState } from 'react'

export const EnterTime = ({ onStart }) => {
    const [time, setTime] = useState('')
    const handleStart = () => {
        const parts = time.split(':')

        const min = parseInt(parts[0], 10)
        const sec = parseInt(parts[1], 10)

        if (parts.length !== 2 || isNaN(min) || isNaN(sec) || min < 0 || min > 23 || sec < 0 || sec > 59 || min * 60 + sec > 23 * 60 + 59) {
            return
        }
        onStart({ minutes: min, seconds: sec })
    }
    return (
        <>

            {/* <h1 style={{ color: "#0e64b4",}}>Countdown Timer</h1> */}

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', width: '450px', height: '200px', boxShadow: ' 1px 2px 16px 15px rgba(34, 60, 80, 0.2)', borderRadius: '15px' }}>

                <input
                    style={{ height: '40px', width: '250px', borderRadius: '8px', paddingLeft:'45px', border: 'solid 2px #2365c8ff', fontSize:'20px',  }}
                    type="text"
                    placeholder='Enter new time...'
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                />
                <button style={{ height: '40px', width: '70px', borderRadius: '8px', border:'none', backgroundColor:'#19c23bff', color:'white', fontSize:'19px', cursor:'pointer'}}  variant='contained' onClick={handleStart}>start</button>
            </div>
        </>
    )
}
