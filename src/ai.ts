import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page`;

const hf = new InferenceClient(import.meta.env.VITE_HF_TOKEN);

export async function getRecipeFromMistral(
    ingredientsArr: string[],
): Promise<string | undefined> {
    const ingredientsString = ingredientsArr.join(", ");

    try {
        const respone = await hf.chatCompletion({
            model: "Qwen/Qwen2.5-7B-Instruct",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                {
                    role: "user",
                    content: `I have ${ingredientsString}. Please give me a reciple you'd recommend I make!`,
                },
            ],
            max_tokens: 1024,
            temperature: 0.7,
        });
        return respone.choices[0]?.message?.content;
    } catch (err) {
        if (err instanceof Error) {
            console.error("HF API Error: ", err.message);
        } else {
            console.error("An unknown error occurred", err);
        }
        return undefined;
    }
}
