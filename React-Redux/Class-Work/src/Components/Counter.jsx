import React from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { decrement, increment, reset } from '../Store-Slice/CounterSlice';

const Counter = () => {
    const dispatch = useDispatch();
    const data = useSelector((store) => store.counter);
    return (
        <div>
            <div>{data}</div>
            <div className='flex justify-center gap-5 border-2 bg-amber-800'>
                <button onClick={() => {dispatch(increment())}}>Increment</button>
                <button onClick={() => {dispatch(reset())}}>Reset</button>
                <button onClick={() => {dispatch(decrement())}}>Decrement</button>
            </div>

        </div>
    )
}

export default Counter