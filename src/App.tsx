import { useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import SavedRecipes from "./components/SavedRecipes";

export default function App() {
    const [showSavedRecipes, setShowSavedRecipes] = useState<boolean>(false);
    const [ingredients, setIngredients] = useState<string[]>(() => {
        const saved = localStorage.getItem("savedIngredients");
        return saved ? JSON.parse(saved) : [];
    });

    const [recipe, setRecipe] = useState<string | null>(() => {
        return localStorage.getItem("savedRecipe") || null;
    });

    const toggleTab = () => {
        setShowSavedRecipes((prevTab) => !prevTab);
    };

    const goHome = () => {
        setShowSavedRecipes(false);
    };

    return (
        <>
            <Header
                goHome={goHome}
                showSavedRecipes={showSavedRecipes}
                toggleTab={toggleTab}
            />
            {showSavedRecipes ? <SavedRecipes /> : <Main ingredients={ingredients} setIngredients={setIngredients} recipe={recipe} setRecipe={setRecipe}/>}
        </>
    );
}
