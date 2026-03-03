import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Wrapper, Card, Title, Subtitle } from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";
import Button from "../components/auth/AuthButton";
import Divider from "../components/auth/Divider";
import { forgotPassword } from "../api/auth";

export default function ForgotPassword() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isFormValid = emailRegex.test(form.email);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        try {
            setLoading(true);
            const res = await forgotPassword(form.email);
            setMessage(res.message);
            setLoading(false);
        } catch (err) {
            setLoading(false);
            setError(err.message);
        }
    };

    return (
        <Wrapper>
            <Card>
                <Title>Reset Password</Title>
                <Subtitle>Masukkan email untuk menerima link reset</Subtitle>

                <form onSubmit={handleSubmit}>
                    <AuthInput
                        label="Email"
                        name="email"
                        form={form}
                        setForm={setForm}
                    />

                    <Button
                        isLoading={loading}
                        type="submit"
                        disabled={!isFormValid}
                    >
                        Kirim Link Reset
                    </Button>
                </form>

                {message && <p style={{ color: "green" }}>{message}</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                <Divider />
                <Link to="/login">Kembali ke Login</Link>
            </Card>
        </Wrapper>
    );
}