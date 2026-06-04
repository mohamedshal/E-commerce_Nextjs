import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function ItemDetailsPage() {
    const router = useRouter();
    const { id } = router.query;

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;

        async function fetchItem() {
            setLoading(true);
            setError("");

            try {
                const res = await fetch(`/api/items/${id}`);
                const json = await res.json();

                if (!res.ok) {
                    setError(json.error || "Failed to load item");
                    setItem(null);
                    return;
                }

                setItem(json.data);
            } catch (err) {
                console.error(err);
                setError("Failed to load item");
                setItem(null);
            } finally {
                setLoading(false);
            }
        }

        fetchItem();
    }, [id]);

    return (
        <main style={{ maxWidth: 760, margin: "32px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
            <h1>Item Details</h1>
            <p>Detailed view for a single item.</p>

            <div style={{ marginBottom: 16 }}>
                <Link href="/items">Back to Items</Link>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && item && (
                <article style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}>
                    <h2 style={{ marginTop: 0 }}>{item.name}</h2>
                    <p>
                        <strong>ID:</strong> {item._id}
                    </p>
                    <p>
                        <strong>Price:</strong> ${Number(item.price || 0).toFixed(2)}
                    </p>
                    <p>
                        <strong>Created:</strong> {new Date(item.createdAt).toLocaleString()}
                    </p>
                    <p>
                        <strong>Updated:</strong> {new Date(item.updatedAt).toLocaleString()}
                    </p>
                </article>
            )}
        </main>
    );
}
