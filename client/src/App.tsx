
import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import PropertyDetails from "./pages/PropertyDetails";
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

interface Sponsor {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  description: string | null;
}

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(true);
  const [sponsorLoading, setSponsorLoading] = useState(true);
  const [error, setError] = useState("");
  const [sponsorError, setSponsorError] = useState("");

  useEffect(() => {
    async function fetchProperties() {
      try {
        const response = await fetch("/api/properties");
        if (!response.ok) throw new Error("Failed to fetch properties");
        const data: Property[] = await response.json();
        setProperties(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load properties. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    async function fetchSponsors() {
      try {
        const response = await fetch("/api/sponsors");
        if (!response.ok) throw new Error("Failed to fetch sponsors");
        const data: Sponsor[] = await response.json();
        setSponsors(data);
      } catch (error) {
        console.error(error);
        setSponsorError("Unable to load sponsors.");
      } finally {
        setSponsorLoading(false);
      }
    }

    fetchProperties();
    fetchSponsors();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <main>
            <h1>Neighborhood Listings</h1>

            <h2>Available Properties</h2>

            {loading && <p>Loading properties...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && properties.length === 0 && (
              <p>No properties available yet.</p>
            )}

            {properties.map((property) => (
              <article key={property.id}>
                <h3>{property.title}</h3>
                <p>${Number(property.price).toLocaleString("en-US")}</p>
                <p>{property.address}, {property.city}, {property.state}</p>
                <p>{property.bedrooms} bedrooms · {property.bathrooms} bathrooms</p>
                <p>{property.square_feet.toLocaleString()} sq. ft.</p>
                {property.description && <p>{property.description}</p>}

                <Link to={`/properties/${property.id}`}>
                  View Details
                </Link>
              </article>
            ))}

            <section>
              <h2>Our Sponsors</h2>

              {sponsorLoading && <p>Loading sponsors...</p>}
              {sponsorError && <p>{sponsorError}</p>}

              {!sponsorLoading && !sponsorError && sponsors.length === 0 && (
                <p>No sponsors available yet.</p>
              )}

              {sponsors.map((sponsor) => (
                <article key={sponsor.id}>
                  <h3>{sponsor.name}</h3>
                  {sponsor.description && <p>{sponsor.description}</p>}

                  {sponsor.website_url && (
                    <p>
                      <a href={sponsor.website_url} target="_blank" rel="noopener noreferrer">
                        Visit Website
                      </a>
                    </p>
                  )}
                </article>
              ))}
            </section>
          </main>
        }
      />

      <Route path="/properties/:id" element={<PropertyDetails />} />
    </Routes>
  );
}

export default App;
