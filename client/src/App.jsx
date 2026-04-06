import { useState, useEffect } from "react";

const BASE = "/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", completed: false });
  const [editing, setEditing] = useState(null); // item being edited
  const [getIdInput, setGetIdInput] = useState("");
  const [fetchedItem, setFetchedItem] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { loadAll(); }, []);

  async function loadAll() {
    const res = await fetch(BASE);
    setItems(await res.json());
  }

  async function handleCreate(e) {
    e.preventDefault();
    await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", description: "", completed: false });
    loadAll();
  }

  async function handleUpdate(e) {
    e.preventDefault();
    await fetch(`${BASE}/${editing.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    loadAll();
  }

  async function handleDelete(id) {
    await fetch(`${BASE}/${id}`, { method: "DELETE" });
    loadAll();
  }

  async function handleGetById(e) {
    e.preventDefault();
    setError(null);
    setFetchedItem(null);
    const res = await fetch(`${BASE}/${getIdInput}`);
    if (res.ok) {
      setFetchedItem(await res.json());
    } else {
      setError(`No item with id ${getIdInput}`);
    }
  }

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 600, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Items</h1>

      {/* GET all */}
      <section>
        <h2>All Items <button onClick={loadAll} style={{ fontSize: "0.8rem" }}>Refresh</button></h2>
        {items.length === 0 && <p>No items.</p>}
        <ul style={{ padding: 0, listStyle: "none" }}>
          {items.map((item) => (
            <li key={item.id} style={{ borderBottom: "1px solid #ccc", padding: "0.5rem 0" }}>
              <strong>{item.name}</strong> — {item.description}{" "}
              <em>({item.completed ? "done" : "pending"})</em>
              <span style={{ marginLeft: "1rem" }}>
                <button onClick={() => setEditing({ ...item })}>Edit</button>{" "}
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* GET by ID */}
      <section>
        <h2>Get Item by ID</h2>
        <form onSubmit={handleGetById} style={{ display: "flex", gap: "0.5rem" }}>
          <input
            type="number"
            placeholder="ID"
            value={getIdInput}
            onChange={(e) => setGetIdInput(e.target.value)}
            required
            style={{ width: 80 }}
          />
          <button type="submit">Fetch</button>
        </form>
        {fetchedItem && <pre style={{ background: "#f4f4f4", padding: "0.5rem" }}>{JSON.stringify(fetchedItem, null, 2)}</pre>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </section>

      {/* POST */}
      <section>
        <h2>Create Item</h2>
        <form onSubmit={handleCreate} style={{ display: "flex", flexDirection: "column", gap: "0.4rem", maxWidth: 300 }}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <label>
            <input type="checkbox" checked={form.completed} onChange={(e) => setForm({ ...form, completed: e.target.checked })} />{" "}
            Completed
          </label>
          <button type="submit">Create</button>
        </form>
      </section>

      {/* PUT */}
      {editing && (
        <section>
          <h2>Edit Item #{editing.id}</h2>
          <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "0.4rem", maxWidth: 300 }}>
            <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            <input value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
            <label>
              <input type="checkbox" checked={editing.completed} onChange={(e) => setEditing({ ...editing, completed: e.target.checked })} />{" "}
              Completed
            </label>
            <span>
              <button type="submit">Save</button>{" "}
              <button type="button" onClick={() => setEditing(null)}>Cancel</button>
            </span>
          </form>
        </section>
      )}
    </div>
  );
}
