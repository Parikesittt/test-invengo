export async function registerUser(data) {
  const res = await fetch(import.meta.env.VITE_API_URL + "/auth/register", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.error || "Registration failed");
  }

  return result;
}

export async function loginUser(data) {
  const res = await fetch(import.meta.env.VITE_API_URL + "/auth/login", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Login failed");
  }

  localStorage.setItem("token", result.token);

  return result;
}

export async function forgotPassword(email) {
  const res = await fetch(import.meta.env.VITE_API_URL + "/auth/reset-password", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({ email }),
  });
  const result = await res.json();
  return result;
}

export async function resetPassword(token, newPassword) {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/reset-password/${token}`,
    {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ newPassword: newPassword }),
    }
  );
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.error || "Reset password failed");
  }
  return result;
}