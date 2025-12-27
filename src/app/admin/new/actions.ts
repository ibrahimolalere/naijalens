"use server";

import { saveArticle, Article } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createArticle(formData: FormData) {
    const title = formData.get("title") as string;
    const body = formData.get("body") as string;
    const category = formData.get("category") as string;
    const region = formData.get("region") as string;
    const author = formData.get("author") as string;
    const image_url = formData.get("image_url") as string;

    const newArticle: Article = {
        id: Date.now().toString(),
        title,
        slug: title.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""),
        body,
        category,
        region,
        author,
        image_url: image_url || "https://images.unsplash.com/photo-1611974715853-288ee1746695?q=80&w=2070&auto=format&fit=crop",
        publish_date: new Date().toISOString(),
    };

    saveArticle(newArticle);
    revalidatePath("/");
    revalidatePath("/admin");
    redirect("/admin");
}
