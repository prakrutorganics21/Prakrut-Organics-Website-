import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import retailPouchPhoto from "@/assets/prakrut-red-garlic-pouch.webp";
import { industries, productCatalog, sitePhotos } from "@/lib/garlic-content";
import { packagingOptions } from "@/lib/packaging-options";

const formats = productCatalog.filter(
  ({ slug }) => slug === "red-garlic-bulbs" || slug === "separated-cloves",
);

export function PackagingFinder() {
  const navigate = useNavigate();
  const [buyer, setBuyer] = useState("");
  const [format, setFormat] = useState("");
  const packaging = !buyer
    ? undefined
    : buyer === "Wholesalers" || buyer === "Food distributors"
      ? packagingOptions.bulk
      : packagingOptions.retail;

  function continueInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!packaging) return;
    const data = new FormData(event.currentTarget);
    const quantityKg = Number(data.get("quantityKg"));
    if (!Number.isSafeInteger(quantityKg) || quantityKg < 1) return;
    void navigate({
      to: "/contact",
      search: { industry: buyer, product: format, quantityKg, packaging },
    });
  }

  return (
    <section className="section-pad garlic-background" aria-labelledby="packaging-finder-title">
      <div className="wrap packaging-finder">
        <div className="packaging-finder-image">
          <img
            key={packaging ?? "retail-preview"}
            src={
              packaging === packagingOptions.bulk
                ? sitePhotos.wholesalePhoto
                : retailPouchPhoto
            }
            alt={
              packaging === packagingOptions.bulk
                ? "Illustrative garlic crates and cartons"
                : "Prakrut Organics Red Garlic pouch concept"
            }
            width={packaging === packagingOptions.bulk ? 1792 : 1440}
            height={packaging === packagingOptions.bulk ? 1024 : 810}
            loading="lazy"
          />
        </div>
        <div className="packaging-finder-content">
          <h2 id="packaging-finder-title">Find the right garlic pack for your business.</h2>
          <form className="inquiry-form packaging-finder-form" onSubmit={continueInquiry}>
            <div className="form-field">
              <label htmlFor="pack-finder-buyer">Business type</label>
              <select
                id="pack-finder-buyer"
                value={buyer}
                onChange={(event) => setBuyer(event.target.value)}
                required
              >
                <option value="" disabled>
                  Choose a business type
                </option>
                {industries.map(({ name }) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="pack-finder-format">Garlic format</label>
              <select
                id="pack-finder-format"
                value={format}
                onChange={(event) => setFormat(event.target.value)}
                required
              >
                <option value="" disabled>
                  Choose whole bulbs or cloves
                </option>
                {formats.map(({ slug, format: label }) => (
                  <option key={slug} value={slug}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="pack-finder-quantity">Required quantity (kg)</label>
              <input
                id="pack-finder-quantity"
                name="quantityKg"
                type="number"
                inputMode="numeric"
                min="1"
                max={Number.MAX_SAFE_INTEGER}
                step="1"
                required
              />
            </div>
            <div className="packaging-finder-result" aria-live="polite">
              {packaging && (
                <>
                  <strong>{packaging}</strong>
                  <p>Pack sizes and availability are confirmed with each inquiry.</p>
                </>
              )}
            </div>
            <Button type="submit" className="site-button">
              Continue to bulk inquiry
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
