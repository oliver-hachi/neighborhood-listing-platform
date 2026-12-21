

import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import PropertyDetails from "./pages/PropertyDetails";
import AddProperty from "./pages/AddProperty";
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
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minPrice, setMinPrice] = useState("");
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

  const filteredProperties = properties.filter((property) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      property.city.toLowerCase().includes(search) ||
      property.address.toLowerCase().includes(search);

    const price = Number(property.price);

    const matchesMinPrice =
      minPrice === "" || price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || price <= Number(maxPrice);

    return matchesSearch && matchesMinPrice && matchesMaxPrice;
  });

  return (
    <Routes>
      <Route
        path="/"
        element={
          <main>
            <h1>Neighborhood Listings</h1>

            <h2>Available Properties</h2>
            <Link to="/add-property">Add a Property</Link>

            <input
              type="text"
              placeholder="Search by city or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="property-search"
            />

            <select
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="property-search"
            >
              <option value="">No Minimum</option>
              <option value="200000">At least $200,000</option>
              <option value="300000">At least $300,000</option>
              <option value="500000">At least $500,000</option>
              <option value="750000">At least $750,000</option>
            </select>

            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="property-search"
            >
              <option value="">Any Price</option>
              <option value="300000">Up to $300,000</option>
              <option value="500000">Up to $500,000</option>
              <option value="750000">Up to $750,000</option>
              <option value="1000000">Up to $1,000,000</option>
            </select>

            {loading && <p>Loading properties...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && filteredProperties.length === 0 && (
              <p>No matching properties found.</p>
            )}

            <div className="property-grid">
              {filteredProperties.map((property) => (
                <article key={property.id} className="property-card">
                  {property.image_url && (
                    <img
                      src={property.image_url}
                      alt={property.title}
                      className="property-image"
                    />
                  )}

                  <div className="property-info">
                    <h3>{property.title}</h3>

                    <h2>
                      ${Number(property.price).toLocaleString("en-US")}
                    </h2>

                    <p>
                      {property.address}, {property.city}, {property.state}
                    </p>

                    <p>
                      {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
                    </p>

                    <p>
                      {property.square_feet.toLocaleString()} sq. ft.
                    </p>

                    <Link to={`/properties/${property.id}`}>
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>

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
                      <a
                        href={sponsor.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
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
      <Route path="/add-property" element={<AddProperty />} />
    </Routes>
  );
}

export default App;
