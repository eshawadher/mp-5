import {NextRequest, NextResponse} from "next/server";
import {getUrlByAlias} from "@/lib/getURLbyAlias";

export async function GET(
    _req: NextRequest,
    context: { params: Promise<{ alias: string }> }
) {
    const {alias} = await context.params;

    const url = await getUrlByAlias(alias);

    if (!url) {
        return NextResponse.json(
            {error: "Alias not found"},
            {status: 404}
        );
    }

    return NextResponse.json({url});
}
