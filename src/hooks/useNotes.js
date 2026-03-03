import { useEffect, useState } from "react";

export function useCrud(baseUrl) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(baseUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(localStorage.getItem("token"));

      console.log("STATUS:", res.status);

      if (!res.ok) {
        console.log("ERROR RESPONSE:", await res.text());
        return;
      }

      const data = await res.json();
      console.log("DATA:", data);

      if (Array.isArray(data)) {
        setItems(data.reverse());
      } else {
        console.log("Bukan array:", data);
        setItems([]);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setItems([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, [baseUrl]);

  const createItem = async (payload) => {
    const res = await fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setItems((prev) => [data, ...prev]);
  };

  const updateItem = async (id, payload) => {
    const res = await fetch(`${baseUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setItems((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  const deleteItem = async (id) => {
    await fetch(`${baseUrl}/${id}`, {
      method: "DELETE",
    });
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  return {
    items,
    loading,
    createItem,
    updateItem,
    deleteItem,
  };
}
