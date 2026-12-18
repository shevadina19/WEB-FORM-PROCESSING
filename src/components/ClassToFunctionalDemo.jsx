import { useState } from "react";

// Hasil konversi dari Class Component (this.state / this.setState)
// menjadi Functional Component + useState (Latihan Poin 6)
export default function ClassToFunctionalDemo() {
    const [form, setForm] = useState({
        nama: "",
        catatan: "",
    });
    const [hasil, setHasil] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setHasil(form);
    };

    return (
        <section className="card">
            <h2>Tantangan: Konversi Class ke Functional Component (Hal. 19 & 21)</h2>
            <form onSubmit={handleSubmit} className="form-stack">
                <div className="field">
                    <label htmlFor="conv-nama">Nama Mahasiswa</label>
                    <input
                        id="conv-nama"
                        type="text"
                        name="nama"
                        value={form.nama}
                        onChange={handleChange}
                        placeholder="Masukkan nama..."
                    />
                </div>

                <div className="field">
                    <label htmlFor="conv-catatan">Catatan</label>
                    <input
                        id="conv-catatan"
                        type="text"
                        name="catatan"
                        value={form.catatan}
                        onChange={handleChange}
                        placeholder="Catatan singkat..."
                    />
                </div>

                <button type="submit">Simpan</button>
            </form>

            {hasil && (
                <pre className="code-output">{JSON.stringify(hasil, null, 2)}</pre>
            )}
        </section>
    );
}