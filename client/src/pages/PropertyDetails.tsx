
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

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

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProperty() {
      try {
        const response = await fetch(`/api/properties/${id}`);

        if (!response.ok) {
          throw new Error("Property not found");
        }

        const data: Property = await response.json();
        setProperty(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load property details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProperty();
  }, [id]);

  if (loading) return <p>Loading property details...</p>;
  if (error) return <p>{error}</p>;
  if (!property) return <p>Property not found.</p>;

  return (
    <main>
      <Link to="/">← Back to Listings</Link>

      <h1>{property.title}</h1>

      <h2>${Number(property.price).toLocaleString("en-US")}</h2>

      <p>
        {property.address}, {property.city}, {property.state}
      </p>

      <p>
        {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
      </p>

      <p>{property.square_feet.toLocaleString()} sq. ft.</p>

      {property.image_url && (
        <img
          src={property.image_url}
          alt={property.title}
          style={{ maxWidth: "600px", width: "100%" }}
        />
      )}

      {property.description && <p>{property.description}</p>}
    </main>
  );
}

export default PropertyDetails;
