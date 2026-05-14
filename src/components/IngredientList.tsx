import Button from "./Button";
import GetRecipe from "./GetRecipe";

type IngredientListProps = {
    ingredients: string[];
    getRecipe: () => void;
    loading: boolean;
    handleClear: () => void;
};

export default function IngredientList({
    ingredients,
    getRecipe,
    loading,
    handleClear,
}: IngredientListProps) {
    const ingredientsListItems = ingredients.map((ingredient) => (
        <li key={ingredient} className="text-lg mb-2 text-[#475467]">
            {ingredient}
        </li>
    ));

    return (
        <section className="mt-12 w-full max-w-3xl mx-auto">
            <div className="flex justify-between">
                <h2 className="text-2xl sm:text-3xl mb-6 text-[#141413]">
                    Ingredients on hand:
                </h2>
                <Button type="button" onClick={handleClear} variant="ghost" size="icon">
                    <span className="material-symbols-outlined">
                        restart_alt
                    </span>
                </Button>
            </div>
            <ul
                className="flex flex-col list-disc list-inside pl-2"
                aria-live="polite"
            >
                {ingredientsListItems}
            </ul>
            {!(ingredientsListItems.length > 3) ? (
                <p className="text-[#6B7280]">
                    Please add {4 - ingredientsListItems.length} more
                    ingredients to get the recipe.
                </p>
            ) : null}
            {ingredients.length > 3 && (
                <GetRecipe getRecipe={getRecipe} loading={loading} />
            )}
        </section>
    );
}
