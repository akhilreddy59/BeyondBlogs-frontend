import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

export default function App() {
    const [articles, setArticles] = useState([]);
    const [selected, setSelected] = useState(null);
    const [updated, setUpdated] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        axios.get(`${API}/articles`).then((res) => setArticles(res.data));
    }, []);

    const loadArticle = async (id) => {
        const res = await axios.get(`${API}/articles/${id}`);
        setSelected(res.data);
        setUpdated(res.data.updated_content ?? res.data.content);
    };

    const saveUpdate = async () => {
        setSaving(true);
        await axios.put(`${API}/articles/${selected.id}`, {
            updated_content: updated,
        });
        alert("Article updated successfully 🎯");
        setSaving(false);
    };

    const container = {
        maxWidth: 1150,
        margin: "40px auto",
        fontFamily: "Inter, system-ui",
    };

    const card = {
        border: "1px solid #e5e7eb",
        borderRadius: 14,
        padding: 16,
        background: "#ffffff",
        boxShadow: "0 18px 30px rgba(0,0,0,.06)",
    };

    const header = {
        fontWeight: 700,
        fontSize: 24,
        marginBottom: 8,
    };

    const sub = {
        color: "#6b7280",
        marginBottom: 20,
    };

    const label = {
        fontWeight: 600,
        marginBottom: 6,
        display: "block",
    };

    const selectBox = {
        padding: 10,
        borderRadius: 10,
        border: "1px solid #d1d5db",
        minWidth: 260,
    };

    const button = {
        padding: "10px 16px",
        borderRadius: 10,
        border: "none",
        background: "#2563eb",
        color: "#fff",
        fontWeight: 600,
        cursor: "pointer",
    };

    return (
        <div style={container}>
            <h2 style={header}>📰 Beyond Blogs — Article Editor</h2>
            <p style={sub}>
                View original scraped articles and write an improved version.
            </p>

            {/* Article Selector */}
            <div style={card}>
                <label style={label}>Select Article</label>
                <select
                    onChange={(e) => loadArticle(e.target.value)}
                    defaultValue=""
                    style={selectBox}
                >
                    <option value="" disabled>
                        Choose an article…
                    </option>
                    {articles.map((a) => (
                        <option key={a.id} value={a.id}>
                            {a.title}
                        </option>
                    ))}
                </select>
            </div>

            {/* Article Editor Panel */}
            {selected && (
                <div style={{ marginTop: 30, display: "grid", gap: 20 }}>
                    <h3>{selected.title}</h3>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 20,
                        }}
                    >
                        {/* Original Content */}
                        <div style={card}>
                            <h4 style={{ marginBottom: 10 }}>
                                📄 Original Article
                            </h4>
                            <div
                                style={{ maxHeight: 400, overflowY: "auto" }}
                                dangerouslySetInnerHTML={{
                                    __html: selected.content,
                                }}
                            />
                        </div>

                        {/* Editor */}
                        <div style={card}>
                            <h4 style={{ marginBottom: 10 }}>
                                ✏️ Edit / Improve Article
                            </h4>

                            <textarea
                                value={updated}
                                onChange={(e) => setUpdated(e.target.value)}
                                style={{
                                    width: "100%",
                                    height: 300,
                                    borderRadius: 10,
                                    padding: 12,
                                    border: "1px solid #d1d5db",
                                    fontFamily: "Inter",
                                }}
                            />

                            <button
                                onClick={saveUpdate}
                                disabled={saving}
                                style={{
                                    ...button,
                                    marginTop: 12,
                                    opacity: saving ? 0.7 : 1,
                                }}
                            >
                                {saving
                                    ? "Saving..."
                                    : "💾 Save Updated Version"}
                            </button>
                        </div>
                    </div>

                    {/* Preview */}
                    <div style={card}>
                        <h4 style={{ marginBottom: 10 }}>
                            🔍 Preview Updated Article
                        </h4>
                        <div dangerouslySetInnerHTML={{ __html: updated }} />
                    </div>
                </div>
            )}
        </div>
    );
}
