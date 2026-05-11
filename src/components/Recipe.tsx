import ReactMarkdown from "react-markdown";

type RecipeProps = {
    recipe: string;
};

export default function Recipe({ recipe }: RecipeProps) {
    return (
        <section className="text-lg/[28px] prose-headings:text-[#475467] prose-strong:text-[#475467] prose-l mt-15 mb-10 prose w-full max-w-3xl mx-auto marker:font-bold marker:text-[#475467]">
            <h2 className="text-[#141413]">Suggested recipe:</h2>
            <ReactMarkdown>{recipe}</ReactMarkdown>
        </section>
    );
}
