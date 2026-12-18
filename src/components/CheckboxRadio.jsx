import { useState } from "react";

export default function CheckboxRadio() {
  const [beasiswa, setBeasiswa] = useState(false);
  const [gender, setGender] = useState("Laki-laki");

  return (
    <section className="card">
      <h2>Checkbox dan Radio Button (Hal. 11)</h2>

      <div className="field">
        <label className="inline-option">
          <input
            type="checkbox"
            checked={beasiswa}
            onChange={(e) => setBeasiswa(e.target.checked)}
          />
          <span>Penerima Beasiswa</span>
        </label>
      </div>

      <div className="field">
        <span className="field-title">Jenis Kelamin</span>
        <div className="radio-group">
          <label className="inline-option">
            <input
              type="radio"
              name="gender-demo"
              value="Laki-laki"
              checked={gender === "Laki-laki"}
              onChange={(e) => setGender(e.target.value)}
            />
            <span>Laki-laki</span>
          </label>
          <label className="inline-option">
            <input
              type="radio"
              name="gender-demo"
              value="Perempuan"
              checked={gender === "Perempuan"}
              onChange={(e) => setGender(e.target.value)}
            />
            <span>Perempuan</span>
          </label>
        </div>
      </div>

      <div className="preview">
        <span>Beasiswa: <strong>{beasiswa ? "Ya" : "Tidak"}</strong></span>
        <span>Gender: <strong>{gender}</strong></span>
      </div>
    </section>
  );
}
