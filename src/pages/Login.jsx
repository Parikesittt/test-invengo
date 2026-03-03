import { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Wrapper, Card, Title, Subtitle } from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";
import Button from "../components/auth/AuthButton";
import Divider from "../components/auth/Divider";
import { Tabs } from "../components/auth/AuthTabs";
import { loginUser } from "../api/auth";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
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
      case "email":
        if (!emailRegex.test(value)) message = "Email tidak valid";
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

  const isFormValid = emailRegex.test(form.email) && form.password.length >= 8;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!isFormValid) return;

    try {
      const result = await loginUser(form);
      setSuccess(result.message);
      setLoading(false);
      console.log(result);
      navigate("/notes");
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
  };

  return (
    <Wrapper>
      <Card>
        <Title>InvenGo Login</Title>
        <Subtitle>Solusi manajemen inventaris pintar</Subtitle>
        <form onSubmit={handleSubmit}>
          <AuthInput label="Email" name="email" form={form} setForm={setForm} />

          <AuthInput
            label="Password"
            name="password"
            type="password"
            form={form}
            setForm={setForm}
          />

          <Button isLoading={loading} type="submit" disabled={!isFormValid}>
            Masuk
          </Button>
          <Link to="/forgot-password">Lupa password?</Link>
        </form>

        <Link to="/">Belum punya akun? silahkan register</Link>

        <Divider />
      </Card>
    </Wrapper>
  );
}
