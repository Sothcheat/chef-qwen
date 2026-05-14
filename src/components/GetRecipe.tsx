import Button from "./Button";

type GetRecipeProps = {
    getRecipe: () => void;
    loading: boolean;
};

export default function GetRecipe({ getRecipe, loading }: GetRecipeProps) {
    console.log(loading);
    return (
        <article className="flex-center-row mt-12 w-full">
            <div className="flex items-center w-fit max-w-full p-5 sm:pl-10.5 sm:pt-7 sm:pb-7.25 sm:pr-10.25 bg-[#F0EFEB] rounded-lg">
                <div className="min-w-0 shrink w-85">
                    <h5 className="text-[1rem] sm:text-lg mb-1 sm:mb-2 text-[#141413] whitespace-nowrap">
                        Ready for a recipe?
                    </h5>
                    <p className="text-xs sm:text-sm text-[#6B7280] whitespace-nowrap overflow-hidden text-ellipsis">
                        Generate a recipe from your list of ingredients.
                    </p>
                </div>
                <div className="w-14 min-w-4" style={{ flexShrink: 999 }}></div>
                <div className="shrink-0">
                    <Button
                        type="button"
                        onClick={getRecipe}
                        disabled={loading}
                        variant="primary"
                        className="disabled:bg-gray-400 disabled:cursor-not-allowed disabled:hover:bg-gray-400"
                    >
                        Get Recipe
                    </Button>
                </div>
            </div>
        </article>
    );
}
