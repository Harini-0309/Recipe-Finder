import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RecipeDetail() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        const fetchRecipe = async() => {
            const res = await fetch(
                `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
            );
            const data = await res.json();
            setRecipe(data.meals[0]);
        };
        fetchRecipe();
    }, [id]);

    if (!recipe) return <p > Loading recipe details... < /p>;

    return ( <
        div style = {
            { textAlign: "center", padding: "20px" } } >
        <
        h2 > { recipe.strMeal } < /h2> <
        img src = { recipe.strMealThumb }
        alt = { recipe.strMeal }
        width = "300" / >
        <
        h3 > Ingredients < /h3> <
        ul > {
            Array.from({ length: 20 }, (_, i) => {
                const ingredient = recipe[`strIngredient${i + 1}`];
                const measure = recipe[`strMeasure${i + 1}`];
                return ingredient ? ( <
                    li key = { i } > { ingredient } - { measure } <
                    /li>
                ) : null;
            })
        } <
        /ul> <
        h3 > Instructions < /h3> <
        p style = {
            { maxWidth: "600px", margin: "auto" } } > { recipe.strInstructions } < /p> <
        /div>
    );
}

export default RecipeDetail;