import Container from './UI/Container.tsx';
import { type TimerType } from '../store/timers-context.tsx';
import {useEffect, useRef, useState} from 'react';
import {useTimersContext} from "../store/timers-context.tsx";

export default function Timer({name, duration}: TimerType) {
    const intervalRef = useRef<number | null>(null);
    const [remainingDuration, setRemainingDuration] = useState(duration * 1000);
    const { isRunning } = useTimersContext();

    if (remainingDuration <= 0 && intervalRef.current) {
        clearInterval(intervalRef.current);
    }

    useEffect(() => {
        let timer: number;
        if (isRunning) {
            timer = setInterval(function () {
                setRemainingDuration(prevRemainingDuration => {
                    if (prevRemainingDuration <= 0) {
                        return 0;
                    }
                    return prevRemainingDuration - 50;
                })
            }, 50);
            intervalRef.current = timer;
        } else if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        return () => clearInterval(timer);
    }, [isRunning]);

    const formattedRemainingDuration = (remainingDuration / 1000).toFixed(2);

    return (
        <Container as="article">
            <h2>{name}</h2>
            <p>
                <progress max={duration * 1000} value={remainingDuration}/>
            </p>
            <p>{formattedRemainingDuration}</p>
        </Container>
    );
}
