import getCollection from "@/lib/db";

export type UrlAlias = {
    alias: string;
    url: string;
    createdAt: Date;
};

export async function getUrlByAlias(alias: string): Promise<string | null> {
    if (!alias) {
        return null;
    }
    const collection = await getCollection("urls");
    const doc = await collection.findOne<UrlAlias>({alias: alias});

    return doc ? doc.url : null;
}
