import { nanoid } from "@reduxjs/toolkit";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addText } from "../Utils/Taskslice";
import { retry } from "@reduxjs/toolkit/query";

const Task = () => {
    const [text,setText] = useState("")
    const dispatch = useDispatch()
    const taskText = useSelector(store => store.task)
    console.log(taskText)
    return (
        <>
        <div>
            <input type="text" value={text} placeholder="Enter Your Task" onChange={(e) => setText(e.target.value)} />
            <button 
            onClick={() => {
                if(text.length === 0){
                    return;
                }
                dispatch(addText({text,id:nanoid()}))
                setText("")
            }}
            >Add Task
            </button>
        </div>
        <ul>
            {
                taskText.map((data) => {
                    return (
                        <li key={data.id}>{data.text}</li>
                    )
                })
            }
        </ul>
        </>
    )
}

export default Task;