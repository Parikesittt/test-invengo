import { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Wrapper, Card, Title, Subtitle } from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";
import Button from "../components/auth/AuthButton";
import Divider from "../components/auth/Divider";
import { Tabs } from "../components/auth/AuthTabs";
import { registerUser } from "../api/auth";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^8[0-9]{8,12}$/;

  const validate = (field, value) => {
    let message = "";

    switch (field) {
      case "name":
        if (!value.trim()) message = "Nama wajib diisi";
        break;

      case "email":
        if (!emailRegex.test(value)) message = "Email tidak valid";
        break;

      case "phone":
        if (!phoneRegex.test(value))
          message = "Nomor harus diawali 8 dan 9-13 digit";
        break;

      case "password":
        if (value.length < 8) message = "Password minimal 8 karakter";
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    validate(name, value);
  };

  const isFormValid =
    form.name &&
    emailRegex.test(form.email) &&
    phoneRegex.test(form.phone) &&
    form.password.length >= 8;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!isFormValid) return;

    try {
      const result = await registerUser(form);
      setLoading(false);
      setSuccess(result.message);
      console.log(result);
    } catch (e) {
      setLoading(false);
      setError(e.message);
    }

    // dispatch(
    //   register({
    //     ...form,
    //     phone: "+62" + form.phone,
    //   })
    // );

    navigate("/dashboard");
  };

  return (
    <Wrapper>
      <Card>
        <Title>InvenGo Register</Title>
        <Subtitle>Solusi manajemen inventaris pintar</Subtitle>
        <form onSubmit={handleSubmit}>
          <AuthInput label="Name" name="name" form={form} setForm={setForm} />

          <AuthInput label="Email" name="email" form={form} setForm={setForm} />

          <AuthInput
            label="Password"
            name="password"
            type="password"
            form={form}
            setForm={setForm}
          />

          <AuthInput
            label="Nomor Telepon"
            name="phone"
            prefix="+62"
            form={form}
            setForm={setForm}
          />

          <Button isLoading={loading} type="submit" disabled={!isFormValid}>
            Buat Akun Baru
          </Button>
        </form>
        <Link to="/login">Sudah punya akun? lanjut login</Link>

        <Divider />
      </Card>
    </Wrapper>
  );
}
