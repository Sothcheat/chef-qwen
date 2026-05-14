import Button from "./Button";
import chefClaudeLogo from "/src/assets/chef-claude.png";

type HeaderProps = {
    showSavedRecipes: boolean;
    toggleTab: () => void;
    goHome: () => void;
};

export default function Header({
    showSavedRecipes,
    toggleTab,
    goHome,
}: HeaderProps) {
    return (
        <header className="w-full bg-white shadow-header py-6 px-6">
            <div className="flex justify-between max-w-3xl items-center gap-2.75 mx-auto">
                <button
                    onClick={goHome}
                    className="flex-center-row gap-2.75 hover:opacity-80 transition-opacity cursor-pointer border-none bg-transparent"
                    aria-label="Go to Recipe Generator"
                >
                    <img
                        src={chefClaudeLogo}
                        className="w-10 h-12 sm:w-10.75 sm:h-13 shrink-0"
                        alt="Chef Qwen Icon"
                    />
                    <h1 className="text-2xl sm:text-[2rem] font-normal text-[#141413]">
                        Chef Qwen
                    </h1>
                </button>

                <Button
                    variant={showSavedRecipes ? "primary" : "secondary"}
                    size="icon"
                    onClick={toggleTab}
                    aria-label="View Saved Recipes"
                >
                    <span className="material-symbols-outlined">
                        dine_heart
                    </span>
                </Button>
            </div>
        </header>
    );
}
