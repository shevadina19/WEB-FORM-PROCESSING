import { useState } from "react";

export default function ControlledInput() {
  const [nama, setNama] = useState("");

  return (
    <section className="card">
      <h2>Controlled Component (Hal. 6–7)</h2>
      <div className="field">
        <label htmlFor="controlled-nama">Nama</label>
        <input
          id="controlled-nama"
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Ketik nama Anda..."
        />
      </div>
      <div className="preview">
        <span className="label-muted">Nama Anda:</span>
        <strong>{nama || "-"}</strong>
      </div>
    </section>
  );
}
