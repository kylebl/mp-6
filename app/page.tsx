"use client";

export default function Home() {
    async function login() {
        window.location.href = "/api/login";
    }

    return (
        <main className="flex flex-col items-center gap-4 mt-10">
            <div className="border border-black p-10 text-center bg-blue-100 rounded-md shadow-sm">
                <h1 className="text-2xl font-bold">GitHub OAuth Login</h1>
                <button onClick={login} className="px-4 py-2 bg-black text-white rounded"
                >
                    Sign in with GitHub
                </button>
            </div>
        </main>
    );
}
