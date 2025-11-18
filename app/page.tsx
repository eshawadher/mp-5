"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import type React from "react";


export default function HomePage() {
    const router = useRouter();

    const [alias, setAlias] = useState("");
    const [url, setUrl] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [shortAlias, setShortAlias] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const baseUrl =
        process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setShortAlias(null);
        setLoading(true);

        try {
            const res = await fetch("/api/shorten", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({alias, url}),
            });

            const data = await res.json();

            if (!res.ok || !data.ok) {
                const msg = data.error || "Something went wrong.";
                setError(msg);
                router.push("/");
            } else {
                const newAlias = data.data.alias as string;
                setShortAlias(newAlias);
                router.push(`/?short=${encodeURIComponent(newAlias)}`);
            }
        } catch (err) {
            console.error(err);
            const msg = "Network error. Try again.";
            setError(msg);
            router.push("/");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-emerald-100 flex flex-col">
            <header className="w-full px-8 py-5 text-2xl font-bold tracking-[0.3em] text-red-500">
                CS 391 URL Shortener
            </header>
            <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
                <h1 className="text-4xl font-bold text-center">URL Shortener</h1>
                <p className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded text-center">
                    Shorten your long URLs into compact, shareable links
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 w-full max-w-md bg-white shadow-lg rounded-2xl p-6 border"
                >
                    <label className="flex flex-col gap-1">
                        <span className="font-medium">Long URL</span>
                        <p></p>
                        <input
                            className="border rounded px-2 py-1"
                            placeholder="https://example.com/very/long/url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                        />
                    </label>

                    <label className="flex flex-col gap-1">
                        <p></p>
                        <span className="font-medium">Alias</span>
                        <p></p>
                        <div className="flex items-center gap-1">
                            <span className="text-gray-500 text-sm">{baseUrl}/</span>
                            <input
                                className="border rounded px-2 py-1 flex-1"
                                placeholder="my-link"
                                value={alias}
                                onChange={(e) => setAlias(e.target.value)}
                                required
                            />
                        </div>
                    </label>
                    <p></p>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 px-3 py-2 rounded bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition disabled:opacity-50"
                    >
                        {loading ? "Creating..." : "Shorten"}
                    </button>
                </form>

                {error && (
                    <p className="text-red-600 text-sm max-w-md text-center">{error}</p>
                )}

                {shortAlias && (
                    <div className="mt-4 p-4 border rounded-xl bg-gray-50 text-sm w-full max-w-md shadow">
                        <p className="font-medium mb-1">Your shortened URL:</p>
                        <a
                            href={`${baseUrl}/${shortAlias}`}
                            className="underline break-all text-blue-600"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {baseUrl}/{shortAlias}
                        </a>
                    </div>
                )}
            </main>
        </div>
    );
}
