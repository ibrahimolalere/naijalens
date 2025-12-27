'use server';

import { updateArticle, deleteArticle } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

async function getArticleData(formData: FormData) {
    return {
        id: formData.get('id') as string,
        title: formData.get('title') as string,
        body: formData.get('body') as string,
        category: formData.get('category') as string,
        region: formData.get('region') as string,
    };
}

export async function handleApproveAction(formData: FormData) {
    const { id, title, body, category, region } = await getArticleData(formData);

    updateArticle(id, {
        title,
        body,
        category,
        region,
        status: 'published',
        publish_date: new Date().toISOString()
    });

    revalidatePath('/admin');
    revalidatePath('/');
    redirect('/admin');
}

export async function handleSaveDraftAction(formData: FormData) {
    const { id, title, body, category, region } = await getArticleData(formData);

    updateArticle(id, {
        title,
        body,
        category,
        region,
        status: 'edited'
    });

    revalidatePath('/admin');
    redirect('/admin');
}

export async function handleDeleteDraftAction(formData: FormData) {
    const id = formData.get('id') as string;
    deleteArticle(id);
    revalidatePath('/admin');
    redirect('/admin');
}

// Fallback for the main form action if needed
export async function handleReviewAction(formData: FormData) {
    const action = formData.get('action');
    if (action === 'approve') return handleApproveAction(formData);
    if (action === 'edit') return handleSaveDraftAction(formData);
    if (action === 'delete') return handleDeleteDraftAction(formData);
}
