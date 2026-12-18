import { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SubmitValidationForm() {
  const [form, setForm] = useState({ username: "", email: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};

    if (!form.username.trim()) {
      err.username = "Username tidak boleh kosong";
    } else if (form.username.trim().length < 6) {
      err.username = "Username minimal 6 karakter";
    }

    if (!form.email.trim()) {
      err.email = "Email tidak boleh kosong";
    } else if (!EMAIL_REGEX.test(form.email)) {
      err.email = "Email tidak valid";
    }

    setErrors(err);
    if (Object.keys(err).length === 0) {
      console.log(form);
      setSubmitted(form);
    } else {
      setSubmitted(null);
    }
  };

  return (
    <section className="card">
      <h2>Validasi Saat Submit (Hal. 15–16)</h2>
      <form onSubmit={handleSubmit} noValidate className="form-stack">
        <div className="field">
          <label htmlFor="submit-username">Username</label>
          <input
            id="submit-username"
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Minimal 6 karakter"
          />
          {errors.username && <p className="error-text">{errors.username}</p>}
        </div>

        <div className="field">
          <label htmlFor="submit-email">Email</label>
          <input
            id="submit-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="nama@contoh.com"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <pre className="code-output">{JSON.stringify(submitted, null, 2)}</pre>
      )}
    </section>
  );
}
