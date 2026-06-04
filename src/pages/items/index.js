import Link from "next/link";
import { useEffect, useState } from "react";

const emptyForm = { name: "", price: "" };

export default function ItemsPage() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function fetchItems() {
        try {
            const res = await fetch("/api/items");
            const json = await res.json();
            setItems(json.data || []);
        } catch (err) {
            console.error(err);
            setMessage("Failed to load items");
        }
    }

    useEffect(() => {
        fetchItems();
    }, []);

    function onInputChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    function startEdit(item) {
        setEditingId(item._id);
        setForm({ name: item.name, price: String(item.price ?? "") });
        setMessage("");
    }

    function cancelEdit() {
        setEditingId("");
        setForm(emptyForm);
        setMessage("");
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const payload = {
                name: form.name,
                price: form.price === "" ? 0 : Number(form.price),
            };

            let res;
            if (editingId) {
                res = await fetch(`/api/items/${editingId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
            } else {
                res = await fetch("/api/items", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
            }

            const json = await res.json();
            if (!res.ok) {
                setMessage(json.error || "Request failed");
                return;
            }

            setMessage(editingId ? "Item updated" : "Item added");
            setForm(emptyForm);
            setEditingId("");
            await fetchItems();
        } catch (err) {
            console.error(err);
            setMessage("Request failed");
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        const confirmed = window.confirm("Delete this item?");
        if (!confirmed) return;

        setLoading(true);
        setMessage("");
        try {
            const res = await fetch(`/api/items/${id}`, { method: "DELETE" });
            const json = await res.json();
            if (!res.ok) {
                setMessage(json.error || "Delete failed");
                return;
            }

            setMessage("Item deleted");
            if (editingId === id) {
                setEditingId("");
                setForm(emptyForm);
            }
            await fetchItems();
        } catch (err) {
            console.error(err);
            setMessage("Delete failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main style={{ maxWidth: 760, margin: "32px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
            <h1>Items CRUD</h1>
            <p>Manage items stored in MongoDB.</p>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10, marginBottom: 24 }}>
                <input
                    name="name"
                    value={form.name}
                    onChange={onInputChange}
                    placeholder="Item name"
                    required
                    style={{ padding: 10 }}
                />
                <input
                    name="price"
                    value={form.price}
                    onChange={onInputChange}
                    placeholder="Price"
                    type="number"
                    step="0.01"
                    style={{ padding: 10 }}
                />
                <div style={{ display: "flex", gap: 8 }}>
                    <button type="submit" disabled={loading}>
                        {editingId ? "Update Item" : "Add Item"}
                    </button>
                    {editingId && (
                        <button type="button" onClick={cancelEdit} disabled={loading}>
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {message && <p>{message}</p>}

            <div style={{ display: "grid", gap: 10 }}>
                {items.map((item) => (
                    <article
                        key={item._id}
                        style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                        <div>
                            <strong>{item.name}</strong>
                            <div>${Number(item.price || 0).toFixed(2)}</div>
                        </div>
                        <div style={{ display: "flex", gap: 8 }}>
                            <Link href={`/items/${item._id}`}>
                                <button type="button" disabled={loading}>Details</button>
                            </Link>
                            <button onClick={() => startEdit(item)} disabled={loading}>Edit</button>
                            <button onClick={() => handleDelete(item._id)} disabled={loading}>Delete</button>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}
