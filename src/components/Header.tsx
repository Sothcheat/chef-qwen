import chefClaudeLogo from "/src/assets/chef-claude.png";

export default function Header() {
    return (
        <header>
            <div className="flex-center-row py-6 shadow-header gap-2.75 bg-white">
                <img
                    src={chefClaudeLogo}
                    className="w-10.75 h-13 shrink-0"
                    alt="Chef Qwen Icon"
                />
                <h1 className="text-[2rem] font-normal">Chef Qwen</h1>
            </div>
        </header>
    );
}
