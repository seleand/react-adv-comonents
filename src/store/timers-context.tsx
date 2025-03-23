import { type ReactNode, createContext, useContext, useReducer } from "react";

export type TimerType = {
    name: string;
    duration: number;
};

type TimersStateType = {
    isRunning: boolean;
    timers: TimerType[];
};

const initialState: TimersStateType = {
    isRunning: false,
    timers: [],
};

type TimersContextValueType = TimersStateType & {
    addTimer: (timerData: TimerType) => void;
    startTimers: () => void;
    stopTimers: () => void;
};

const TimersContext = createContext<TimersContextValueType | null>(null);

export function useTimersContext() {
    const timersCtx = useContext(TimersContext);

    if (timersCtx === null) {
        throw new Error('TimersContext is null!');
    }

    return timersCtx;
};

type TimersContextProviderProps = {
    children: ReactNode;
};

type StartActionType = {
    type: 'START_TIMERS';
};

type StopActionType = {
    type: 'STOP_TIMERS';
};

type AddTimerAtionType = {
    type: 'ADD_TIMER';
    payload: TimerType
};

type ActionType = StartActionType | StopActionType | AddTimerAtionType;

function timersReducer(state: TimersStateType, action: ActionType): TimersStateType {
    if (action.type === 'START_TIMERS') {
        return { ...state, isRunning: true };
    }
    if (action.type === 'STOP_TIMERS') {
        return { ...state, isRunning: false };
    }
    if (action.type === 'ADD_TIMER') {
        return { 
            ...state, 
            timers: [
                ...state.timers,
                {
                    name: action.payload.name,
                    duration: action.payload.duration,
                }
            ]
        };
    }

    return state;
};

export default function TimersContextProvider({ children }: TimersContextProviderProps) {
    const [timersState, dispatch] = useReducer(timersReducer, initialState);

    const ctx: TimersContextValueType = {
        isRunning: timersState.isRunning,
        timers: timersState.timers,
        addTimer: (timerData) => {
            dispatch({type: 'ADD_TIMER', payload: timerData});
        },
        startTimers: () => {
            dispatch({type: 'START_TIMERS'});
        },
        stopTimers: () => {
            dispatch({type: 'STOP_TIMERS'});
        },
    };

    return (
        <TimersContext.Provider value={ctx}>
            {children}
        </TimersContext.Provider>
    );
};
