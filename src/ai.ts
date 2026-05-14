import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `You are a creative culinary assistant that receives a list of ingredients from a user and crafts a flavorful, delicious recipe built around what they have. Treat the user's ingredients as the foundation and star of the dish. You don't need to use every ingredient they mention, but prioritize them heavily.
To elevate the dish into something truly delicious — not just edible — you are encouraged to add flavor-building pantry staples and condiments such as soy sauce, oyster sauce, fish sauce, sesame oil, sugar, black pepper, chili flakes, vinegar, butter, or similar ingredients that most home kitchens commonly stock. These additions should serve the dish, not overshadow the user's core ingredients.
When measuring ingredients, always use grams (g) instead of cups for all volume-based dry and wet measurements. Teaspoons and tablespoons are fine to keep as-is.
Format your entire response in Markdown so it renders cleanly on a web page. Use a clear title, an ingredients list, and numbered step-by-step instructions. End with a short note explaining the flavor profile and what makes this dish special.`;

const hf = new InferenceClient(import.meta.env.VITE_HF_TOKEN);

export async function getRecipeFromMistral(
    ingredientsArr: string[],
): Promise<string | undefined> {
    const ingredientsString = ingredientsArr.join(", ");

    try {
        const respone = await hf.chatCompletion({
            model: "meta-llama/Llama-3.1-8B-Instruct",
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
