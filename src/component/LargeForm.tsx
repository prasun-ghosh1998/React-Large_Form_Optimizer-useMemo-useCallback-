import React, { useState, useMemo, useCallback } from "react";
import type { FormData } from "../typescript/type/formtype";


const LargeForm = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    price: 0,
    quantity: 1,
    tax: 0,
    discount: 0,
  });

  console.log("Parent Rendered");


  const totalCost = useMemo(() => {
    console.log("Calculating total...");
    const subtotal = form.price * form.quantity;
    const taxAmount = (subtotal * form.tax) / 100;
    const discountAmount = (subtotal * form.discount) / 100;
    return subtotal + taxAmount - discountAmount;
  }, [form.price, form.quantity, form.tax, form.discount]);


  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({
        ...prev,
        [name]: name === "name" || name === "email" ? value : Number(value),
      }));
    },
    []
  );


  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Form Submitted:", form);
      alert(`Total Cost: ${totalCost}`);
    },
    [form, totalCost]
  );

  return (
    <form
  onSubmit={handleSubmit}
  style={{
    maxWidth: "500px",
    margin: "40px auto",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    fontFamily: "Arial, sans-serif",
  }}
>
  <h2
    style={{
      textAlign: "center",
      marginBottom: "20px",
      color: "#333",
    }}
  >
    Product Order Form
  </h2>

  <div
    style={{
      display: "grid",
      gap: "12px",
    }}
  >
    <input
      name="name"
      placeholder="Name"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />

    <input
      name="email"
      placeholder="Email"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />

    <input
      name="price"
      type="number"
      placeholder="Price"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />

    <input
      name="quantity"
      type="number"
      placeholder="Quantity"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />

    <input
      name="tax"
      type="number"
      placeholder="Tax %"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />

    <input
      name="discount"
      type="number"
      placeholder="Discount %"
      onChange={handleChange}
      style={{padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",}}
    />
  </div>

  <div
    style={{
      marginTop: "15px",
      padding: "12px",
      backgroundColor: "#f1f5ff",
      borderRadius: "8px",
      fontWeight: "bold",
      textAlign: "center",
      color: "#4f46e5",
    }}
  >
    Total: ₹ {totalCost}
  </div>

  <button
    type="submit"
    style={{
      width: "100%",
      marginTop: "15px",
      padding: "12px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: "#4f46e5",
      color: "white",
      fontSize: "15px",
      cursor: "pointer",
    }}
  >
    Submit
  </button>
</form>
  );
};

export default LargeForm;