

import { useState, type ChangeEvent, type FormEvent } from "react";

interface PropertyForm {
  title: string;
  price: string;
  address: string;
  city: string;
  state: string;
  bedrooms: string;
  bathrooms: string;
  squareFeet: string;
  imageUrl: string;
  description: string;
}

function AddProperty() {
  const [formData, setFormData] = useState<PropertyForm>({
    title: "",
    price: "",
    address: "",
    city: "",
    state: "",
    bedrooms: "",
    bathrooms: "",
    squareFeet: "",
    imageUrl: "",
    description: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");

    // Check required text fields
    if (
      !formData.title.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.state.trim()
    ) {
      setError("Please fill in all required text fields.");
      return;
    }

    // Check required number fields are not empty
    if (
      !formData.price.trim() ||
      !formData.bedrooms.trim() ||
      !formData.bathrooms.trim() ||
      !formData.squareFeet.trim()
    ) {
      setError("Please fill in all required number fields.");
      return;
    }

    const price = Number(formData.price);
    const bedrooms = Number(formData.bedrooms);
    const bathrooms = Number(formData.bathrooms);
    const squareFeet = Number(formData.squareFeet);

    // Validate number fields
    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(bedrooms) ||
      bedrooms < 0 ||
      !Number.isFinite(bathrooms) ||
      bathrooms < 0 ||
      !Number.isInteger(squareFeet) ||
      squareFeet <= 0
    ) {
      setError(
        "Please enter a valid price, bedrooms, bathrooms, and square feet."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/properties", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          price,
          address: formData.address.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          bedrooms,
          bathrooms,
          squareFeet,
          imageUrl: formData.imageUrl || null,
          description: formData.description || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit property.");
      }

      setMessage("Property submitted successfully!");

      setFormData({
        title: "",
        price: "",
        address: "",
        city: "",
        state: "",
        bedrooms: "",
        bathrooms: "",
        squareFeet: "",
        imageUrl: "",
        description: "",
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Add a Property</h1>

      <form onSubmit={handleSubmit}>
        <label>Property Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Price ($)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <label>Street Address</label>
        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <label>City</label>
        <input
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />

        <label>State</label>
        <input
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
        />

        <label>Bedrooms</label>
        <input
          type="number"
          name="bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
          min="0"
          step="1"
          required
        />

        <label>Bathrooms</label>
        <input
          type="number"
          name="bathrooms"
          value={formData.bathrooms}
          onChange={handleChange}
          min="0"
          step="0.5"
          required
        />

        <label>Square Feet</label>
        <input
          type="number"
          name="squareFeet"
          value={formData.squareFeet}
          onChange={handleChange}
          min="1"
          step="1"
          required
        />

        <label>Image URL (optional)</label>
        <input
          type="url"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Property"}
        </button>

        {message && <p>{message}</p>}
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  );
}

export default AddProperty;