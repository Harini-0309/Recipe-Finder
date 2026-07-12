import React from "react";
import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
    return ( <
        div style = {
            { border: "1px solid #ccc", margin: "10px", padding: "10px" }
        } >
        <
        h3 > { recipe.strMeal } < /h3> <
        Link to = { `/recipe/${recipe.idMeal}` } >
        <
        img src = { recipe.strMealThumb }
        alt = { recipe.strMeal }
        width = "200"
        loading = "lazy" /
        >
        <
        /Link>  <
        /div>
    );
}
export default RecipeCard;