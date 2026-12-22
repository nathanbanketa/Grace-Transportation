import Image from "next/image";
import { Brand } from "@/components/brand";
import { BookingForm } from "@/components/booking-form";
import "./chauffeur.css";

const services = [
  { name: "Airport transfers", description: "Pickups and drop-offs at DFW and Dallas Love Field." },
  { name: "Corporate travel", description: "Rides to meetings, hotels and corporate events." },
  { name: "Private events", description: "Transportation for weddings, dinners and evenings out." },
  { name: "Hourly service", description: "Reserve the Suburban for an itinerary with multiple stops." },
];

export default function Home() {
  return (
    <div className="chauffeur-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="chauffeur-header">
        <div className="shell chauffeur-header-inner">
          <Brand />
          <nav className="chauffeur-nav" aria-label="Main navigation">
            <a href="#services">Services</a>
            <a href="#vehicle">Vehicle</a>
            <a href="#about">Your driver</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="chauffeur-hero" aria-labelledby="hero-title">
          <div className="chauffeur-hero-image">
            <Image src="/grace-terminal.webp" alt="" fill preload sizes="100vw" />
          </div>
          <div className="shell chauffeur-hero-content">
            <div className="chauffeur-hero-copy">
              <h1 id="hero-title">Dallas, on your schedule.</h1>
              <p>Private rides in a black Suburban.</p>
              <a className="button button-light" href="#book">Book a ride</a>
            </div>
          </div>
        </section>
        <ul className="shell chauffeur-facts" role="list" aria-label="At a glance">
          <li>DFW and Dallas Love Field</li>
          <li>Advance reservations</li>
          <li>Price confirmed before deposit</li>
        </ul>
        <section className="chauffeur-services" id="services" aria-labelledby="services-title">
          <div className="shell chauffeur-service-layout">
            <h2 id="services-title">Private rides across DFW.</h2>
            <dl className="chauffeur-service-list">
              {services.map(({ name, description }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="chauffeur-vehicle" id="vehicle" aria-labelledby="vehicle-title">
          <div className="shell chauffeur-vehicle-layout">
            <div className="chauffeur-vehicle-copy">
              <h2 id="vehicle-title">Chevrolet Suburban.</h2>
              <p>For you, your group and your luggage.</p>
            </div>
            <div className="chauffeur-cabin">
              <Image
                src="/grace-cabin.webp"
                alt="Illustrative view of a black Suburban passenger cabin"
                fill
                sizes="(max-width: 820px) 100vw, 56vw"
              />
            </div>
          </div>
        </section>
        <section className="shell chauffeur-driver" id="about" aria-labelledby="driver-title">
          <h2 id="driver-title">Your driver.</h2>
          <p>Temesgen has over six years of experience in transportation. He reviews your request and drives the Suburban himself.</p>
        </section>
        <section className="chauffeur-reservation" id="book" aria-labelledby="book-title">
          <div className="shell chauffeur-reservation-layout">
            <div>
              <h2 id="book-title">Book a ride.</h2>
              <p>Send your trip details. Temesgen will confirm availability and pricing before requesting a deposit.</p>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>
      <footer className="chauffeur-footer">
        <div className="shell chauffeur-footer-inner">
          <Brand />
          <a className="button button-light" href="#book">Book a ride</a>
        </div>
      </footer>
    </div>
  );
}
