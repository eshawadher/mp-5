"use client";

import {useRouter, useParams} from "next/navigation";
import {useEffect, useState} from "react";

export default function AliasPage() {
    const router = useRouter();
    const params = useParams<{ alias: string }>();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const alias = params.alias;

        if (!alias) {
            router.replace("/");
            return;
        }

        async function fetcher() {
            try {
                const res = await fetch(`/api/alias/${encodeURIComponent(alias)}`);

                if (!res.ok) {
                    setError("Alias not found.");
                    router.replace("/");
                    return;
                }

                const data = await res.json();

                if (data?.url) {
                    router.replace(data.url);
                } else {
                    setError("Alias not found.");
                    router.replace("/");
                }
            } catch (err) {
                console.error(err);
                setError("Something went wrong.");
                router.replace("/");
            }
        }

        fetcher();
    }, [params, router]);

    return (
        <main className="min-h-screen flex items-center justify-center">
            <p>{error ? error : "Redirecting..."}</p>
        </main>
    );
}
