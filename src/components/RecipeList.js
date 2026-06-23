import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
    if (recipes.length === 0) {
        return <p > No recipes found😢 < /p>;
    }
    return ( <
        div style = {
            { display: "flex", flexWrap: "wrap" }
        } > {
            recipes.map((recipe) => ( <
                RecipeCard key = { recipe.idMeal }
                recipe = { recipe }
                />
            ))
        } <
        /div>
    );
}
export default RecipeList;