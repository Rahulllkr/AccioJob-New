import React from "react";
import { useSelector } from "react-redux";
import Loader from "./Loader";

const Display = ({ recipeItem,showBtn,geminiResult}) => {
    // const [recipeStatus,setRecipeStatus] = useState(false)
  const recipe = useSelector((store) => store.recipe);
  const displayRecipe = recipe[recipeItem - 1];

  return (
    <div className="bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-2xl text-gray-100">
      <h2 className="text-2xl font-bold mb-4">Your Recipe</h2>

       { displayRecipe ? (
        <div className="space-y-4 text-start">
          <h1 className="text-xl font-semibold">{displayRecipe?.name}</h1>

          <div>
            <h3 className="font-bold text-lg mb-2">Ingredients</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              {displayRecipe?.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Steps</h3>
            <ul className="list-decimal list-inside space-y-1 text-gray-300">
              {displayRecipe?.process.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ):("")}

      {geminiResult.id ? (
        <div className="space-y-4 text-start">
          <h1 className="text-xl font-semibold">{geminiResult?.name}</h1>

          <div>
            <h3 className="font-bold text-lg mb-2">Ingredients</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              {geminiResult?.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Steps</h3>
            <ul className="list-decimal list-inside space-y-1 text-gray-300">
              {geminiResult?.process.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ):("")}

      {
        !showBtn && <Loader />
      }
    </div>
  );
};

export default Display;
