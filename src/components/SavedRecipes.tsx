import { useState } from "react";
import ReactMarkdown from "react-markdown";
import Button from "./Button";
import ConfirmModal from "./ConfirmModal";

interface SavedRecipes {
    id: number;
    date: string;
    ingredients: string[];
    markdown: string;
}

export default function SavedRecipes() {
    const [savedList, setSavedList] = useState<SavedRecipes[]>(() => {
        if (typeof window !== "undefined") {
            const storedData = localStorage.getItem("myCookbook");
            if (storedData) {
                return JSON.parse(storedData);
            }
        }
        return [];
    });

    const [openCardId, setOpenCardId] = useState<number | null>(null);

    const [recipeToDelete, setRecipeToDelete] = useState<number | null>(null);

    const toggleCard = (id: number) => {
        setOpenCardId(openCardId === id ? null : id);
    };

    const deleteRecipe = () => {
        if (recipeToDelete === null) return;

        const updatedList = savedList.filter(
            (recipe) => recipe.id !== recipeToDelete,
        );
        setSavedList(updatedList);
        localStorage.setItem("myCookbook", JSON.stringify(updatedList));

        setRecipeToDelete(null);
    };

    if (savedList.length === 0) {
        return (
            <p className="text-[#6B7280] text-center mt-10">
                Your cookbook is empty!
            </p>
        );
    }

    return (
        <section className="px-6 mt-12">
            <div className="w-full max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#141413] mb-6">
                    My Saved Recipes
                </h2>

                {savedList.map((item) => (
                    <div
                        key={item.id}
                        className="border border-gray-200 rounded-lg overflow-hidden shadow-sm mb-4"
                    >
                        <div className="w-full flex justify-between items-center p-4 bg-[#FAFAF8] hover:bg-[#D17557]/5 transition-colors">
                            <div
                                className="grow cursor-pointer"
                                onClick={() => toggleCard(item.id)}
                            >
                                <p className="font-semibold text-[#141413]">
                                    Recipe from {item.date}
                                </p>
                                <p className="text-sm text-[#6B7280] truncate max-w-50 sm:max-w-md">
                                    Ingredients: {item.ingredients.join(", ")}
                                </p>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <Button
                                    variant="danger"
                                    size="icon"
                                    onClick={() => setRecipeToDelete(item.id)}
                                >
                                    <span className="material-symbols-outlined text-xl!">
                                        delete
                                    </span>
                                </Button>

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => toggleCard(item.id)}
                                    aria-label="Toggle recipe details"
                                >
                                    <span
                                        className={`text-[#6B7280] text-xs transform transition-transform duration-200 ${openCardId === item.id ? "rotate-180" : ""}`}
                                    >
                                        ▼
                                    </span>
                                </Button>
                            </div>
                        </div>

                        {openCardId === item.id && (
                            <div className="p-6 bg-white border-t border-gray-200">
                                <div className="prose max-w-none marker:text-[#475467] prose-headings:text-[#475467]">
                                    <ReactMarkdown>
                                        {item.markdown}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                <ConfirmModal
                    isOpen={recipeToDelete !== null}
                    onClose={() => setRecipeToDelete(null)}
                    onConfirm={deleteRecipe}
                    title="Delete Recipe?"
                    message="Are you sure you want to delete this recipe?"
                />
            </div>
        </section>
    );
}
