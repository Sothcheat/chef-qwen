import Button from "./Button";

interface IngredientProps {
    onAddIngredient: (newIngredient: string) => void;
}

export default function Form({ onAddIngredient }: IngredientProps) {
    const addIngredient = (formData: FormData) => {
        const newIngredient = formData.get("ingredient") as string;

        if (newIngredient.trim() === "") return;
        onAddIngredient(newIngredient);
    };

    return (
        <form
            action={addIngredient}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center pt-16.75 gap-3 w-full sm:px-0"
        >
            <input
                className="w-full min-w-0 sm:flex-1 sm:min-w-40 max-w-xl border border-[#D1D5DB]
                placeholder:text-[#6B7280] text-sm pl-3.25 py-2.25 max-h-9.5 rounded-md shadow-2xs"
                type="text"
                placeholder="e.g oregano"
                aria-label="Add ingredient"
                name="ingredient"
            />
            <Button variant="add-ingredient" type="submit">
                Add ingredient
            </Button>
        </form>
    );
}
