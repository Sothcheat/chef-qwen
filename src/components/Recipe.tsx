import ReactMarkdown from "react-markdown";

type RecipeProps = {
    recipe: string | null;
    loading: boolean;
};

export default function Recipe({ recipe, loading }: RecipeProps) {
    return (
        <section className="text-lg/[28px] prose-headings:text-[#475467] prose-strong:text-[#475467] prose-l mt-15 mb-10 prose w-full max-w-3xl mx-auto marker:font-bold marker:text-[#475467]">
            {loading && (
                <p className="text-[#6B7280] animate-pulse">
                    Consulting the AI chef... this might take a few seconds...
                </p>
            )}

            {!loading && recipe && (
                <div>
                    <h2 className="text-[#141413]">Suggested recipe:</h2>
                    <ReactMarkdown>{recipe}</ReactMarkdown>
                </div>
            )}
        </section>
    );
}
