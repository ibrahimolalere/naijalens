'use server';

import { getArticles, updateArticle, deleteArticle } from "@/lib/db";
import { runAIScheduler } from "@/lib/ai-agent";
import { revalidatePath } from "next/cache";

export async function handleScanAction() {
    await runAIScheduler();
    revalidatePath('/admin');
}

export async function handleQuickPostAction(formData: FormData) {
    const id = formData.get('id') as string;
    const articles = getArticles();
    const article = articles.find(a => a.id === id);
    if (article) {
        updateArticle(id, {
            status: 'published',
            publish_date: new Date().toISOString()
        });
        revalidatePath('/admin');
        revalidatePath('/');
    }
}

export async function handleRejectAction(formData: FormData) {
    const id = formData.get('id') as string;
    deleteArticle(id);
    revalidatePath('/admin');
}
