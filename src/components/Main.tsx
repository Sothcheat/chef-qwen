import { useState } from "react";
import Form from "./Form";
import IngredientList from "./IngredientList";
import Recipe from "./Recipe";
import { getRecipeFromMistral } from "../ai";
export default function Main() {
    const [ingredients, setIngredients] = useState<string[]>([]);

    const [recipe, setRecipe] = useState<string | null>(null);

    const handleAddIngredient = (newIngredient: string) => {
        setIngredients((prevIngredients) => [
            ...prevIngredients,
            newIngredient,
        ]);
    };

    async function getRecipe() {
        const recipeMarkdown = await getRecipeFromMistral(ingredients);

        if (!recipeMarkdown) {
            console.error("Failed to get recipe!");
            return;
        }

        setRecipe(recipeMarkdown);
    }

    return (
        <main className="px-6 sm:px-12">
            <Form onAddIngredient={handleAddIngredient} />
            {ingredients.length > 0 && (
                <IngredientList
                    ingredients={ingredients}
                    getRecipe={getRecipe}
                />
            )}
            {recipe && <Recipe recipe={recipe} />}
        </main>
    );
}
