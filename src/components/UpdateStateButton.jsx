import { useState } from "react";

export default function UpdateStateButton() {
  const [nama, setNama] = useState("Rudi");

  return (
    <section className="card">
      <h2>Mengubah Nilai Lewat State (Hal. 9)</h2>
      <h3 className="state-heading">{nama}</h3>
      <div className="row">
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
        <button type="button" onClick={() => setNama("Lisa")}>
          Tukar Nama
        </button>
      </div>
    </section>
  );
}
