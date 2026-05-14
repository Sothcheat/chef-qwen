import React, { useState } from "react";
import Form from "./Form";
import IngredientList from "./IngredientList";
import Recipe from "./Recipe";
import { getRecipeFromMistral } from "../ai";

type MainProps = {
    ingredients: string[]
    setIngredients: React.Dispatch<React.SetStateAction<string[]>>
    recipe: string | null
    setRecipe: React.Dispatch<React.SetStateAction<string | null>>
}

export default function Main({ingredients, setIngredients, recipe, setRecipe} : MainProps) {
    const [loading, setLoading] = useState<boolean>(false);

    const handleAddIngredient = (newIngredient: string) => {
        setIngredients((prevIngredients) => [
            ...prevIngredients,
            newIngredient,
        ]);
    };

    const handleClear = () => {
        setIngredients([]);
        setRecipe(null);

        localStorage.removeItem("savedIngredients");
        localStorage.removeItem("savedRecipe");
    };

    async function getRecipe() {
        setLoading((prev) => !prev);

        const recipeMarkdown = await getRecipeFromMistral(ingredients);

        if (!recipeMarkdown) {
            console.error("Failed to get recipe!");
            setLoading((prev) => !prev);
            return;
        }
        setRecipe(recipeMarkdown);

        savedRecipeToStorage(ingredients, recipeMarkdown);

        setLoading((prev) => !prev);
    }

    return (
        <main className="px-6">
            <Form onAddIngredient={handleAddIngredient} />
            {ingredients.length > 0 && (
                <IngredientList
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                    loading={loading}
                    handleClear={handleClear}
                />
            )}
            {(loading || recipe) && (
                <Recipe recipe={recipe} loading={loading} />
            )}
        </main>
    );
}

function savedRecipeToStorage(
    ingredientsArr: string[],
    recipeMarkdown: string | undefined,
) {
    const existingRecipes = JSON.parse(
        localStorage.getItem("myCookbook") || "[]",
    );

    const newRecipe = {
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        ingredients: ingredientsArr,
        markdown: recipeMarkdown,
    };

    const updatedCookbook = [newRecipe, ...existingRecipes];
    localStorage.setItem("myCookbook", JSON.stringify(updatedCookbook));
}
