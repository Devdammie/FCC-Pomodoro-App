
import React from 'react';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';

interface TimerSetterProps {
  time: number;
  setTime: (time: number) => void;
  min: number;
  max: number;
  interval: number;
  type: 'break' | 'session';
}

const TimeSetter: React.FC<TimerSetterProps> = ({ 
    time, 
    setTime,
    min,
    max,
    interval,
    type,
 }) => {
  const handleDecrement = () => {
    if (time > min) {
      setTime(time - interval);
    }
  };

  const handleIncrement = () => {
    if (time < max) {
      setTime(time + interval);
    }
  };

  return (
    <div>
        <button
        onClick={handleDecrement} id={`${type}-decrement`}
        >
        <FaArrowDown />
        </button>
    <span id={`${type}-length`}>{(time / interval)} </span>
        <button onClick={handleIncrement} id={`${type}-increment`}>
        <FaArrowUp />
      </button>
    </div>
  )
}

export default TimeSetter