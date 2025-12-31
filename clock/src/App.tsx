import { useState, useEffect, useRef } from 'react'
import TimeSetter from './TimeSetter.tsx';
import AlarmSound from './assets/AlarmSound.mp3';
import './App.css'
import type { DisplayState } from './helpers';
import Display from './Display';


const defaultBreakTime = 5 * 60;
const defaultSessionTime = 25 * 60;
const min = 60;
const max = 60 * 60;
const interval = 60;


function App() {
  const [breakTime, setBreakTime] = useState(defaultBreakTime);
  const [sessionTime, setSessionTime] = useState(defaultSessionTime);
  const [displayState, setDisplayState] = useState<DisplayState>({
    time: defaultSessionTime,
    timeType: 'session',
    timeRuning: false
  });
  const audioRef = useRef<HTMLAudioElement>(null);

  // Timer countdown effect
  useEffect(() => {
    let intervalId: number | undefined;
    
    if (displayState.timeRuning) {
      intervalId = window.setInterval(() => {
        setDisplayState(prev => {
          if (prev.time === 0) {
            // Play beep sound
            if (audioRef.current) {
              audioRef.current.currentTime = 0;
              audioRef.current.play();
            }
            
            // Switch between session and break
            if (prev.timeType === 'session') {
              return {
                time: breakTime,
                timeType: 'break',
                timeRuning: true
              };
            } else {
              return {
                time: sessionTime,
                timeType: 'session',
                timeRuning: true
              };
            }
          }
          
          return {
            ...prev,
            time: prev.time - 1
          };
        });
      }, 1000);
    }
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [displayState.timeRuning, breakTime, sessionTime]);

  const reset = () => {
    // Stop and rewind audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    setBreakTime(defaultBreakTime);
    setSessionTime(defaultSessionTime);
    setDisplayState({
      time: defaultSessionTime,
      timeType: 'session',
      timeRuning: false
    });
  };

  const startStop = () => {
    setDisplayState(prev => ({
      ...prev,
      timeRuning: !prev.timeRuning
    }));
  };

  const handleBreakTimeChange = (newTime: number) => {
    if (displayState.timeRuning) return;
    setBreakTime(newTime);
    if (displayState.timeType === 'break') {
      setDisplayState(prev => ({
        ...prev,
        time: newTime
      }));
    }
  };

  const handleSessionTimeChange = (newTime: number) => {
    if (displayState.timeRuning) return;
    setSessionTime(newTime);
    if (displayState.timeType === 'session') {
      setDisplayState(prev => ({
        ...prev,
        time: newTime
      }));
    }
  };

  return (
    <>
    <div className="clock">
      <div className="setters">
        <div className="break">
          <h4 id="break-label">Break Length</h4>
          <TimeSetter 
             time={breakTime}
             setTime={handleBreakTimeChange}
             min={min}
             max={max}
             interval={interval}
             type='break'
          />
        </div>
        <div className="session">
          <h4 id="session-label">Session Length</h4>
          <TimeSetter 
              time={sessionTime}
              setTime={handleSessionTimeChange}
              min={min}
              max={max}
              interval={interval}
              type='session'
          />
        </div>
      </div>
      <Display
          displayState={displayState}
          reset={reset}
          startStop={startStop}
      />
      <audio id="beep" ref={audioRef} src={AlarmSound} />
    </div>
     
    </>
  )
}

export default App
