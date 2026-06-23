import React, { useState } from "react";
import "./App.css";

function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    // 🔍 Search by keyword first, fallback to ingredient
    const handleSearch = async() => {
        if (!searchTerm) return;

        // Keyword search
        let response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
        );
        let data = await response.json();

        if (data.meals) {
            setRecipes(data.meals);
            setSelectedRecipe(null);
        } else {
            // Ingredient filter if keyword fails
            response = await fetch(
                `https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchTerm}`
            );
            data = await response.json();
            setRecipes(data.meals || []);
            setSelectedRecipe(null);
        }
    };

    // 📖 View full recipe details
    const handleViewRecipe = async(idMeal) => {
        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
        );
        const data = await response.json();
        if (data.meals) {
            setSelectedRecipe(data.meals[0]);
        }
    };

    return ( <
        div className = "App" >
        <
        h1 className = "title" > 🍴Recipe Finder < /h1>

        <
        div className = "search-bar" >
        <
        input type = "text"
        placeholder = "🔍 Search by ingredient or dish..."
        value = { searchTerm }
        onChange = {
            (e) => setSearchTerm(e.target.value)
        }
        onKeyDown = {
            (e) => {
                if (e.key === "Enter") {
                    handleSearch();
                }
            }
        }
        /> <
        button onClick = { handleSearch } > Search Recipe < /button> < /
        div >

        { /* ✅ Recipe Detail Page */ } {
            selectedRecipe ? ( <
                div className = "recipe-detail" >
                <
                h2 > { selectedRecipe.strMeal } < /h2> <
                img src = { selectedRecipe.strMealThumb }
                alt = { selectedRecipe.strMeal }
                /> <
                h3 > Ingredients < /h3> <
                ul > {
                    Array.from({ length: 20 }, (_, i) => {
                        const ingredient = selectedRecipe[`strIngredient${i + 1}`];
                        const measure = selectedRecipe[`strMeasure${i + 1}`];
                        return ingredient ? ( <
                            li key = { i } > { measure } { ingredient } <
                            /li>
                        ) : null;
                    })
                } <
                /ul> <
                h3 > Instructions < /h3> <
                div className = "instructions" > {
                    selectedRecipe.strInstructions
                    .split(".")
                    .filter((step) => step.trim() !== "")
                    .map((step, index) => ( <
                        p key = { index } >
                        <
                        strong > Step { index + 1 }: < /strong> {step.trim()}. < /
                        p >
                    ))
                } <
                /div> <
                button onClick = {
                    () => setSelectedRecipe(null)
                } > ⬅Back < /button> < /
                div >
            ) : ( <
                div className = "recipe-list" > {
                    recipes.length > 0 ? (
                        recipes.map((recipe) => ( <
                            div key = { recipe.idMeal }
                            className = "recipe-card" >
                            <
                            img src = { recipe.strMealThumb }
                            alt = { recipe.strMeal }
                            /> <
                            h3 > { recipe.strMeal } < /h3> <
                            button className = "view-btn"
                            onClick = {
                                () => handleViewRecipe(recipe.idMeal)
                            } >
                            View Recipe <
                            /button> < /
                            div >
                        ))
                    ) : ( <
                        p > No recipes found.Try another ingredient or dish. < /p>
                    )
                } <
                /div>
            )
        } <
        /div>
    );
}

export default App;