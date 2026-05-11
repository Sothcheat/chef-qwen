import GetRecipe from "./GetRecipe";

type IngredientListProps = {
    ingredients: string[];
    getRecipe: () => void;
};

export default function IngredientList({ ingredients,  getRecipe}: IngredientListProps) {
    const ingredientsListItems = ingredients.map((ingredient) => (
        <li key={ingredient} className="text-lg mb-2 text-[#475467]">
            {ingredient}
        </li>
    ));

    return (
        <section className="mt-12 w-full max-w-3xl mx-auto sm:px-0">
            <h2 className="text-2xl sm:text-3xl mb-6 text-[#141413]">
                Ingredients on hand:
            </h2>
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
            {ingredients.length > 3 && <GetRecipe getRecipe={getRecipe} />}
        </section>
    );
}
