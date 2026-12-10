
import { useEffect, useState } from "react";
import "./App.css";

interface Property {
  id: string;
  title: string;
  price: string;
  address: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: string;
  square_feet: number;
  image_url: string | null;
  description: string | null;
}

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProperties() {
      try {
        const response = await fetch("/api/properties");
      

        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }

        const data: Property[] = await response.json();
        setProperties(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load properties. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchProperties();
  }, []);

  return (
    <main>
      <h1>Neighborhood Listings</h1>
      <h2>Available Properties</h2>

      {loading && <p>Loading properties...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && properties.length === 0 && (
        <p>No properties available yet.</p>
      )}

      <div>
        {properties.map((property) => (
          <article key={property.id}>
            <h3>{property.title}</h3>
            <p>
              ${Number(property.price).toLocaleString("en-US")}
            </p>
            <p>
              {property.address}, {property.city}, {property.state}
            </p>
            <p>
              {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
            </p>
            <p>{property.square_feet.toLocaleString()} sq. ft.</p>
            {property.description && <p>{property.description}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}

export default App;
