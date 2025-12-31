import { FaUndo, FaPlay, FaPause} from 'react-icons/fa';
import type {DisplayState} from './helpers.ts';
import { formatTime } from './helpers.ts';

interface DisplayProps {
    displayState: DisplayState;
    reset: () => void;
    startStop: () => void;
}



const Display: React.FC<DisplayProps> = ({ 
    displayState,
    reset,
    startStop
 }) => {
  return (
    <div className="display">
        <h4 id="timer-label">{displayState.timeType === 'session' ? 'Session' : 'Break'}</h4>
        <span id="time-left" style={{ color: displayState.timeRuning ? 'red' : 'white' }}>
            {formatTime(displayState.time)}
            </span>
            <div>
                <button id="start_stop" onClick={startStop}>
                    {displayState.timeRuning ? <FaPause /> : <FaPlay />}
                </button>
                <button id="reset" onClick={reset}>
                    <FaUndo />
                </button>

            </div>


    </div>
  )
}

export default Display