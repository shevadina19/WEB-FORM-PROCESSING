import { useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (name, value) => {
  if (name === "username") {
    if (!value.trim()) return "Username tidak boleh kosong";
    if (value.trim().length < 6) return "Username minimal 6 karakter";
  }

  if (name === "email") {
    if (!value.trim()) return "Email tidak boleh kosong";
    if (!EMAIL_REGEX.test(value)) return "Email tidak valid";
  }

  return "";
};

export default function RealtimeValidationForm() {
  const [form, setForm] = useState({ username: "", email: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({
      ...p,
      [name]: validateField(name, value),
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setErrors((p) => ({
      ...p,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {
      username: validateField("username", form.username),
      email: validateField("email", form.email),
    };
    setTouched({ username: true, email: true });
    setErrors(err);

    if (!err.username && !err.email) {
      console.log(form);
      setSubmitted(form);
    } else {
      setSubmitted(null);
    }
  };

  return (
    <section className="card">
      <h2>Validasi Realtime + Touched (Hal. 17–18)</h2>
      <form onSubmit={handleSubmit} noValidate className="form-stack">
        <div className="field">
          <label htmlFor="rt-username">Username</label>
          <input
            id="rt-username"
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ketik username (min. 6 karakter)"
          />
          {touched.username && errors.username && (
            <p className="error-text">{errors.username}</p>
          )}
        </div>

        <div className="field">
          <label htmlFor="rt-email">Email</label>
          <input
            id="rt-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ketik email valid"
          />
          {touched.email && errors.email && (
            <p className="error-text">{errors.email}</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <pre className="code-output">{JSON.stringify(submitted, null, 2)}</pre>
      )}
    </section>
  );
}