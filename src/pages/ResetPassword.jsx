import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Wrapper, Card, Title, Subtitle } from "../components/auth/AuthCard";
import AuthInput from "../components/auth/AuthInput";
import Button from "../components/auth/AuthButton";
import { resetPassword } from "../api/auth";

export default function ResetPassword() {
    const { token } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const isFormValid =
        form.newPassword.length >= 8 &&
        form.newPassword === form.confirmPassword;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        try {
            setLoading(true);
            const res = await resetPassword(token, form.newPassword);
            setMessage(res.message);
            setLoading(false);

            setTimeout(() => {
                navigate("/login");
            }, 2000);
        } catch (err) {
            setLoading(false);
            setError(err.message);
        }
    };

    return (
        <Wrapper>
            <Card>
                <Title>Password Baru</Title>
                <Subtitle>Masukkan password baru Anda</Subtitle>

                <form onSubmit={handleSubmit}>
                    <AuthInput
                        label="Password Baru"
                        name="newPassword"
                        type="password"
                        form={form}
                        setForm={setForm}
                    />

                    <AuthInput
                        label="Konfirmasi Password"
                        name="confirmPassword"
                        type="password"
                        form={form}
                        setForm={setForm}
                    />

                    <Button
                        isLoading={loading}
                        type="submit"
                        disabled={!isFormValid}
                    >
                        Update Password
                    </Button>
                </form>

                {message && <p style={{ color: "green" }}>{message}</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}
            </Card>
        </Wrapper>
    );
}