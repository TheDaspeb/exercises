import { useState } from "react";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [submittedUser, setSubmittedUser] = useState(null);

  const isNameValid = formData.name.trim() !== "";
  const isEmailValid = formData.email.includes("@");
  const isPasswordValid = formData.password.length >= 8;
  const doPasswordsMatch = formData.password === formData.confirmPassword;

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPasswordValid &&
    doPasswordsMatch;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isFormValid) return;

    setSubmittedUser({
      name: formData.name,
      email: formData.email,
    });
  };

  return (
    <div>
      <h1>Formulario de registro</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {!isNameValid && <p>El nombre es obligatorio</p>}
        </div>

        <div>
          <label>Correo electrónico</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {!isEmailValid && <p>El correo debe contener @</p>}
        </div>

        <div>
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {!isPasswordValid && (
            <p>La contraseña debe tener mínimo 8 caracteres</p>
          )}
        </div>

        <div>
          <label>Confirmar contraseña</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {!doPasswordsMatch && <p>Las contraseñas no coinciden</p>}
        </div>

        <button type="submit" disabled={!isFormValid}>
          Registrarse
        </button>
      </form>

      {submittedUser && (
        <div>
          <h2>Usuario registrado</h2>
          <p>Nombre: {submittedUser.name}</p>
          <p>Correo: {submittedUser.email}</p>
        </div>
      )}
    </div>
  );
}