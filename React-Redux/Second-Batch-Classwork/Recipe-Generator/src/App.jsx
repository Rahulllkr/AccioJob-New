import React, { useState } from "react";
import "./App.css";
import Form from "./Components/Form";
import Display from "./Components/Display";
import {Toaster} from "react-hot-toast";

// const { VITE_API_KEY } = import.meta.env;    formate of accessing key from env file.


function App() {
  const [recipeItem, setRecipeItem] = useState(null);
  const [geminiResult,setGeminiResult] = useState({})
  const [showBtn,setShowBtn] = useState(true)
  // console.log("Name;-",geminiResult.name,"ingredients:-",geminiResult.ingredients,"process:-",geminiResult.process)


  return (
    <>
    <Toaster />
    <div className="h-screen w-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Heading top par */}
      <header className="p-4 bg-gray-800 shadow-md">
        <h1 className="text-3xl font-bold text-center text-white">
          Recipe Generator
        </h1>
      </header>

      {/* Content: Left Form | Right Display */}
      <main className="flex flex-1">
        <div className="w-[50%] flex justify-center items-start p-6">
          <Form showBtn={showBtn} setShowBtn={setShowBtn} geminiResult={geminiResult} setGeminiResult={setGeminiResult} recipeItem={recipeItem} setRecipeItem={setRecipeItem} />
        </div>
        <div className="w-[50%] flex justify-center items-start p-6">
          <Display showBtn={showBtn} setShowBtn = {setShowBtn} geminiResult={geminiResult} recipeItem={recipeItem} />
        </div>
      </main>
    </div>
    </>
  );
}

export default App;
