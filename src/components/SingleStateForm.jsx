import { useState } from "react";

export default function SingleStateForm() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    alamat: "",
    jurusan: "",
    jenisKelamin: "",
    beasiswa: false,
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(form);
  };

  return (
    <section className="card">
      <h2>Satu State untuk Seluruh Form (Hal. 13–14)</h2>
      <form onSubmit={handleSubmit} className="form-stack">
        <div className="field">
          <label htmlFor="single-nama">Nama</label>
          <input
            id="single-nama"
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Nama lengkap"
          />
        </div>

        <div className="field">
          <label htmlFor="single-email">Email</label>
          <input
            id="single-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@contoh.com"
          />
        </div>

        <div className="field">
          <label htmlFor="single-alamat">Alamat</label>
          <textarea
            id="single-alamat"
            name="alamat"
            value={form.alamat}
            onChange={handleChange}
            rows={3}
            placeholder="Alamat lengkap"
          />
        </div>

        <div className="field">
          <label htmlFor="single-jurusan">Jurusan</label>
          <select
            id="single-jurusan"
            name="jurusan"
            value={form.jurusan}
            onChange={handleChange}
          >
            <option value="">-- Pilih Jurusan --</option>
            <option value="SI">SI</option>
            <option value="TI">TI</option>
          </select>
        </div>

        <div className="field">
          <span className="field-title">Jenis Kelamin</span>
          <div className="radio-group">
            <label className="inline-option">
              <input
                type="radio"
                name="jenisKelamin"
                value="Laki-laki"
                checked={form.jenisKelamin === "Laki-laki"}
                onChange={handleChange}
              />
              <span>Laki-laki</span>
            </label>
            <label className="inline-option">
              <input
                type="radio"
                name="jenisKelamin"
                value="Perempuan"
                checked={form.jenisKelamin === "Perempuan"}
                onChange={handleChange}
              />
              <span>Perempuan</span>
            </label>
          </div>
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

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <pre className="code-output">{JSON.stringify(submitted, null, 2)}</pre>
      )}
    </section>
  );
}
