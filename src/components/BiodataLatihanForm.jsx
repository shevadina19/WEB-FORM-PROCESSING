import { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
    nim: "",
    nama: "",
    email: "",
    alamat: "",
    prodi: "TRPL",
    gender: "",
    beasiswa: false,
};

const validateField = (name, value) => {
    if (name === "nim") {
        if (!value.trim()) return "NIM tidak boleh kosong";
        if (!/^\d+$/.test(value.trim())) return "NIM harus berupa angka";
        if (value.trim().length < 8) return "NIM minimal 8 digit";
    }
    if (name === "nama") {
        if (!value.trim()) return "Nama tidak boleh kosong";
        if (value.trim().length < 3) return "Nama minimal 3 karakter";
    }
    if (name === "email") {
        if (!value.trim()) return "Email tidak boleh kosong";
        if (!EMAIL_REGEX.test(value)) return "Format email tidak valid";
    }
    if (name === "alamat") {
        if (!value.trim()) return "Alamat tidak boleh kosong";
    }
    if (name === "gender") {
        if (!value) return "Pilih jenis kelamin";
    }
    return "";
};

export default function BiodataLatihanForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [submitted, setSubmitted] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === "checkbox" ? checked : value;

        setForm((prev) => ({ ...prev, [name]: val }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        const allTouched = {};

        Object.keys(form).forEach((key) => {
            allTouched[key] = true;
            const msg = validateField(key, form[key]);
            if (msg) newErrors[key] = msg;
        });

        setTouched(allTouched);
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setSubmitted(form);
        } else {
            setSubmitted(null);
        }
    };

    const handleReset = () => {
        setForm(initialForm);
        setErrors({});
        setTouched({});
        setSubmitted(null);
    };

    return (
        <section className="card">
            <h2>Latihan: Form Biodata Lengkap (Hal. 21)</h2>
            <form onSubmit={handleSubmit} noValidate className="form-stack">
                <div className="field">
                    <label htmlFor="lat-nim">NIM</label>
                    <input
                        id="lat-nim"
                        type="text"
                        name="nim"
                        value={form.nim}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Minimal 8 digit angka"
                    />
                    {touched.nim && errors.nim && <p className="error-text">{errors.nim}</p>}
                </div>

                <div className="field">
                    <label htmlFor="lat-nama">Nama</label>
                    <input
                        id="lat-nama"
                        type="text"
                        name="nama"
                        value={form.nama}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Minimal 3 karakter"
                    />
                    {touched.nama && errors.nama && <p className="error-text">{errors.nama}</p>}
                </div>

                <div className="field">
                    <label htmlFor="lat-email">Email</label>
                    <input
                        id="lat-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="nama@contoh.com"
                    />
                    {touched.email && errors.email && <p className="error-text">{errors.email}</p>}
                </div>

                <div className="field">
                    <label htmlFor="lat-alamat">Alamat</label>
                    <textarea
                        id="lat-alamat"
                        name="alamat"
                        rows={3}
                        value={form.alamat}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Alamat lengkap"
                    />
                    {touched.alamat && errors.alamat && <p className="error-text">{errors.alamat}</p>}
                </div>

                <div className="field">
                    <label htmlFor="lat-prodi">Program Studi</label>
                    <select id="lat-prodi" name="prodi" value={form.prodi} onChange={handleChange}>
                        <option value="TRPL">TRPL</option>
                        <option value="TRM">TRM</option>
                        <option value="TRMK">TRMK</option>
                        <option value="TE">TE</option>
                    </select>
                </div>

                <div className="field">
                    <span className="field-title">Jenis Kelamin</span>
                    <div className="radio-group">
                        <label className="inline-option">
                            <input
                                type="radio"
                                name="gender"
                                value="Laki-laki"
                                checked={form.gender === "Laki-laki"}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            <span>Laki-laki</span>
                        </label>
                        <label className="inline-option">
                            <input
                                type="radio"
                                name="gender"
                                value="Perempuan"
                                checked={form.gender === "Perempuan"}
                                onChange={handleChange}
                                onBlur={handleBlur}
                            />
                            <span>Perempuan</span>
                        </label>
                    </div>
                    {touched.gender && errors.gender && <p className="error-text">{errors.gender}</p>}
                </div>

                <div className="field">
                    <label className="inline-option">
                        <input
                            type="checkbox"
                            name="beasiswa"
                            checked={form.beasiswa}
                            onChange={handleChange}
                        />
                        <span>Penerima Beasiswa</span>
                    </label>
                </div>

                <div className="row">
                    <button type="submit">Submit</button>
                    <button type="button" onClick={handleReset} className="btn-secondary">
                        Reset
                    </button>
                </div>
            </form>

            {submitted && (
                <pre className="code-output">{JSON.stringify(submitted, null, 2)}</pre>
            )}
        </section>
    );
}