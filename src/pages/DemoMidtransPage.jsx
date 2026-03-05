import { useState } from "react";
import styled from "styled-components";

export default function DemoMidtransPage() {
    const [amount, setAmount] = useState("");
    const [firstName, setFirstName] = useState("");
    const [email, setEmail] = useState("");
    const [orderId, setOrderId] = useState("");

    const handleProceed = async () => {
        try {
            const res = await fetch("http://localhost:3000/payment/create-transaction", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    amount,
                    firstName,
                    email,
                }),
            });

            const data = await res.json();
            console.log("Transaction created:", data);

            setOrderId(data.orderId);

            window.snap.pay(data.token, {
                onSuccess: function (result) {
                    console.log(result);

                    // popup otomatis nutup
                    // lu bisa update UI di sini
                    alert("Payment success");
                },

                onPending: function (result) {
                    console.log(result);
                    alert("Payment pending");
                },

                onError: function (result) {
                    console.log(result);
                    alert("Payment failed");
                },

                onClose: function () {
                    console.log("user closed popup");
                }
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleCheckStatus = async () => {
        console.log("Checking status for orderId:", orderId);
        if (!orderId) {
            alert("No order yet");
            return;
        }

        try {
            const res = await fetch(`http://localhost:3000/payment/status/${orderId}`);
            const data = await res.json();

            alert(`Status: ${data.status}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container>
            <Card>
                <Title>Midtrans Demo</Title>

                <Field>
                    <Label>Amount</Label>
                    <Input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </Field>

                <Field>
                    <Label>First Name</Label>
                    <Input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </Field>

                <Field>
                    <Label>Email</Label>
                    <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Field>

                <ButtonGroup>
                    <PrimaryButton onClick={handleProceed}>
                        Proceed Payment
                    </PrimaryButton>

                    <SecondaryButton onClick={handleCheckStatus}>
                        Check Status
                    </SecondaryButton>
                </ButtonGroup>
            </Card>
        </Container>
    );
}

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
`;

const Card = styled.div`
  width: 380px;
  background: #1e293b;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.3);
`;

const Title = styled.h2`
  color: white;
  margin-bottom: 24px;
  text-align: center;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
`;

const Label = styled.label`
  color: #cbd5f5;
  font-size: 14px;
  margin-bottom: 6px;
`;

const Input = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: none;
  outline: none;
  background: #334155;
  color: white;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`;

const PrimaryButton = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #22c55e;
  font-weight: 600;
  cursor: pointer;
`;

const SecondaryButton = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #64748b;
  color: white;
  cursor: pointer;
`;