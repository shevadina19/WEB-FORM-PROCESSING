import { useState } from "react";

export default function TextareaSelect() {
  const [alamat, setAlamat] = useState("");
  const [jurusan, setJurusan] = useState("SI");

  return (
    <section className="card">
      <h2>Textarea dan Select (Hal. 10)</h2>
      <div className="field">
        <label htmlFor="alamat-textarea">Alamat</label>
        <textarea
          id="alamat-textarea"
          value={alamat}
          onChange={(e) => setAlamat(e.target.value)}
          rows={4}
          placeholder="Masukkan alamat..."
        />
      </div>

      <div className="field">
        <label htmlFor="jurusan-select">Jurusan</label>
        <select
          id="jurusan-select"
          value={jurusan}
          onChange={(e) => setJurusan(e.target.value)}
        >
          <option value="SI">SI</option>
          <option value="TI">TI</option>
        </select>
      </div>

      <div className="preview">
        <span>Jurusan terpilih: <strong>{jurusan}</strong></span>
        <span>Alamat: <strong>{alamat || "-"}</strong></span>
      </div>
    </section>
  );
}
