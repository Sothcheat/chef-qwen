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
        <div className="w-full max-w-3xl flex flex-col gap-4 mx-auto">
            <h2 className="text-2xl sm:text-3xl mt-8 text-left">
                Place your ingredient
            </h2>
            <form
                action={addIngredient}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full"
            >
                <input
                    className="w-full sm:flex-1 border border-[#D1D5DB]
                placeholder:text-[#6B7280] text-sm pl-3.25 py-2.25 max-h-9.5 rounded-md shadow-2xs"
                    type="text"
                    placeholder="e.g oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <Button
                    type="submit"
                    variant="secondary"
                    className="w-full sm:w-auto sm:min-w-28 before:content-['+'] before:mr-1"
                >
                    Add ingredient
                </Button>
            </form>
        </div>
    );
}
