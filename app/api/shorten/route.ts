import {NextResponse} from "next/server";
import {createAliasPair} from "@/lib/createAlias";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {alias, url} = body;

        const result = await createAliasPair(alias, url);

        if (!result.ok) {
            return NextResponse.json(
                {ok: false, error: result.error},
                {status: 400}
            );
        }

        return NextResponse.json({
            ok: true,
            data: {
                alias: result.data?.alias,
                url: result.data?.url,
            },
        });
    } catch (err: any) {
        console.error("POST /api/shorten error:", err);
        const msg =
            typeof err?.message === "string"
                ? err.message
                : "Unexpected server error";
        return NextResponse.json(
            {ok: false, error: msg},
            {status: 500}
        );
    }
}
