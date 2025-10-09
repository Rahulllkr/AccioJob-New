import React, { useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({apiKey: import.meta.env.VITE_API_KEY})

const Form = ({setRecipeItem ,setGeminiResult,showBtn,setShowBtn}) => {
  const data = useSelector((store) => store.recipe);
  const [text,setText] = useState("")
  const [tempItem, setTempItem] = useState(-1);
  

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="bg-gray-800 shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4 text-gray-100"
    >
      <h2 className="text-xl font-semibold text-center">
        You can Type or Select Recipe
      </h2>

      <input
      onChange={(e) =>
        setText(e.target.value)
      }
      value={text}
        type="text"
        placeholder="Enter Dish Name."
        className="w-full px-4 py-2 border border-gray-700 rounded-xl 
        bg-gray-900 text-gray-100 placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <p className="text-center text-gray-400">-- Or --</p>

      <select
        onChange={(e) => setTempItem(e.target.value)}
        value={tempItem}
        className="w-full px-4 py-2 border border-gray-700 rounded-xl 
        bg-gray-900 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 no-scrollbar"
      >
        <option value="">Select Recipe</option>
        {data.map((item) => (
          <option value={item.id} key={item.id} className="bg-gray-900 text-gray-100">
            {item.name}
          </option>
        ))}
      </select>

{  showBtn &&  <button
      type="submit"
      onClick={() => {
        setGeminiResult({});
        setRecipeItem(-1);
        if(text.length > 0){
          async function GetDataFromGemini() {
            setShowBtn(false)
            const res = await ai.models.generateContent({
              model:"gemini-2.5-flash",
              contents:prompt + text
            })
            setShowBtn(true)
            setGeminiResult(JSON.parse(res.text.slice(8,res.text.length-4)));
            setText("")
          }
          GetDataFromGemini()
        }else if(tempItem != -1){
          setRecipeItem(tempItem)
          setTempItem(-1)
        }else{
          toast.error("Please Select or Type Valid Dish")
        }
          // setRecipeItem(tempItem)
      }
      }
      className="w-full bg-blue-600 text-white py-2 rounded-xl 
      hover:bg-blue-700 transition duration-200"
    >
      Generate Recipe
    </button>}
    </form>
  );
};

export default Form;

let prompt = `
I will give you the name of a dish. You have to generate a JSON object with the following keys:

id: a unique integer starting from 1.

name: the dish name.

ingredients: a list of the main ingredients required.

process: a step-by-step cooking process written clearly as "Step 1: ...", "Step 2: ...", etc each steps with denotes with numbering.

Make sure the output is only valid JSON (no extra text, no explanation).

Dish name:
`