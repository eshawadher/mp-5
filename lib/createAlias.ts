import getCollection from "@/lib/db";

export type UrlAlias = {
    alias: string;
    url: string;
    createdAt: Date;
}

function isValidUrl(urlString: string): boolean {
    try {
        const link = new URL(urlString);
        return link.protocol === "http:" || link.protocol === "https:";
    } catch {
        return false;
    }
}

export async function createAliasPair(alias: string, url: string): Promise<{
    ok: boolean;
    error?: string;
    data?: UrlAlias
}> {
    if (!alias || !url) {
        return {ok: false, error: "Alias and URL are required"};
    }
    if (!isValidUrl(url)) {
        return {ok: false, error: "Please enter a valid URL"}
    }
    const collection = await getCollection("urls");
    const existing = await collection.findOne<UrlAlias>({alias: alias});
    if (existing) {
        return {ok: false, error: "Alias already exists"};
    }
    const doc: UrlAlias = {
        alias,
        url,
        createdAt: new Date(),
    };
    const result = await collection.insertOne(doc);

    if (!result.acknowledged) {
        return {ok: false, error: "Could not insert. Try again"};
    }
    return {ok: true, data: doc};
}
