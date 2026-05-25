import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CURRENCIES,
  destinationFilters,
  formatInCurrency,
  getCardRateLabelInCurrency,
  travelPackages,
  type CurrencyOption,
  type PackageType,
  type TravelPackage,
} from "../../../data/travelPackagesData";

const FALLBACK_PACKAGE_IMAGE = "/assets/img/tour-packages/1.jpg";

const TravelPackagesArea = () => {
  const [searchParams] = useSearchParams();
  const availableTypes = useMemo(
    () => [...new Set(travelPackages.map((item) => item.type))] as PackageType[],
    [],
  );
  const fallbackType = availableTypes[0] ?? "Joiner";

  const [activeType, setActiveType] = useState<PackageType>(fallbackType);
  const [activeDestination, setActiveDestination] =
    useState<(typeof destinationFilters)[number] | "All">("All");
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [resolvedThumbMap, setResolvedThumbMap] = useState<Record<number, string>>({});
  const [currency, setCurrency] = useState<CurrencyOption>(CURRENCIES[0]);

  useEffect(() => {
    const requestedPackage = searchParams.get("package");
    const matchedPackage = travelPackages.find((item) => item.slug === requestedPackage);
    if (matchedPackage) {
      setActiveType(matchedPackage.type);
      setActiveDestination(matchedPackage.destination);
      return;
    }
    const requestedType = searchParams.get("type");
    if (requestedType === "joiner" && availableTypes.includes("Joiner")) {
      setActiveType("Joiner");
      return;
    }
    if (requestedType === "private" && availableTypes.includes("Private")) {
      setActiveType("Private");
      return;
    }
    if (!availableTypes.includes(activeType)) setActiveType(fallbackType);
  }, [activeType, availableTypes, fallbackType, searchParams]);

  useEffect(() => {
    if (!selectedPackage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPackage(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPackage]);

  const filteredPackages = useMemo(
    () =>
      travelPackages.filter((pkg) => {
        const matchesType = pkg.type === activeType;
        const matchesDestination =
          activeDestination === "All" || pkg.destination === activeDestination;
        return matchesType && matchesDestination;
      }),
    [activeType, activeDestination],
  );

  const getCardImageSrc = (item: TravelPackage) => resolvedThumbMap[item.id] ?? item.thumb;

  const markImageAsFallback = (item: TravelPackage) => {
    setResolvedThumbMap((prev) => {
      if (prev[item.id] === FALLBACK_PACKAGE_IMAGE) return prev;
      return { ...prev, [item.id]: FALLBACK_PACKAGE_IMAGE };
    });
  };

  return (
    <>
      <div className="pt-80 mb-85">
        <div className="container">

          {/* ── Filter bar ── */}
          <div className="bee-filterbar mb-30">

            {/* Row 1: type pills + currency selector */}
            <div className="bee-filterbar__top-row">
              {availableTypes.length > 1 && (
                <div className="bee-filterbar__types">
                  {availableTypes.includes("Joiner") && (
                    <button
                      type="button"
                      className={`bee-type-pill${activeType === "Joiner" ? " bee-type-pill--active" : ""}`}
                      onClick={() => setActiveType("Joiner")}
                    >
                      Joiner Packages
                    </button>
                  )}
                  {availableTypes.includes("Private") && (
                    <button
                      type="button"
                      className={`bee-type-pill${activeType === "Private" ? " bee-type-pill--active" : ""}`}
                      onClick={() => setActiveType("Private")}
                    >
                      Private Packages
                    </button>
                  )}
                </div>
              )}

              {/* Currency selector */}
              <div className="bee-currency-wrap">
                <span className="bee-currency-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                </span>
                <select
                  className="bee-currency-select"
                  value={currency.code}
                  onChange={(e) => {
                    const found = CURRENCIES.find((c) => c.code === e.target.value);
                    if (found) setCurrency(found);
                  }}
                  aria-label="Select display currency"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2: destination pills */}
            <div className="bee-filterbar__dests">
              <button
                type="button"
                className={`bee-dest-pill${activeDestination === "All" ? " bee-dest-pill--active" : ""}`}
                onClick={() => setActiveDestination("All")}
              >
                All
              </button>
              {destinationFilters.map((dest) => (
                <button
                  key={dest}
                  type="button"
                  className={`bee-dest-pill${activeDestination === dest ? " bee-dest-pill--active" : ""}`}
                  onClick={() => setActiveDestination(dest)}
                >
                  {dest}
                </button>
              ))}
            </div>

          </div>

          {/* ── Results count + rate disclaimer ── */}
          <div className="bee-results-row mb-25">
            <p className="bee-results-label">
              Showing <strong>{filteredPackages.length}</strong>{" "}
              {activeType.toLowerCase()} package{filteredPackages.length !== 1 ? "s" : ""}
            </p>
            {currency.code !== "PHP" && (
              <p className="bee-rate-note">
                * Prices shown in {currency.code} are approximate. Final rates are in PHP.
              </p>
            )}
          </div>

          {/* ── Cards grid ── */}
          <div className="bee-pkg-grid">
            {filteredPackages.map((item) => (
              <article
                key={item.id}
                className="bee-pkg-card"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPackage(item)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedPackage(item)}
                aria-label={`View details for ${item.title}`}
              >
                <div className="bee-pkg-thumb">
                  <img
                    src={getCardImageSrc(item)}
                    alt={item.title}
                    loading="lazy"
                    onError={() => markImageAsFallback(item)}
                  />
                  {item.bestSeller && (
                    <span className="bee-pkg-badge bee-pkg-badge--seller">Best Seller</span>
                  )}
                  {!item.bestSeller && item.featured && (
                    <span className="bee-pkg-badge">Featured</span>
                  )}
                  <div className="bee-pkg-hover-layer">View Details</div>
                </div>
                <div className="bee-pkg-body">
                  <h4 className="bee-pkg-title">{item.title}</h4>
                  <p className="bee-pkg-dest">
                    <svg width="10" height="12" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.3329 6.7071C12.3329 11.2324 6.55512 15.1111 6.55512 15.1111C6.55512 15.1111 0.777344 11.2324 0.777344 6.7071C0.777344 5.16402 1.38607 3.68414 2.46962 2.59302C3.55316 1.5019 5.02276 0.888916 6.55512 0.888916C8.08748 0.888916 9.55708 1.5019 10.6406 2.59302C11.7242 3.68414 12.3329 5.16402 12.3329 6.7071Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6.55512 8.64649C7.61878 8.64649 8.48105 7.7782 8.48105 6.7071C8.48105 5.636 7.61878 4.7677 6.55512 4.7677C5.49146 4.7677 4.6292 5.636 4.6292 6.7071C4.6292 7.7782 5.49146 8.64649 6.55512 8.64649Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item.destination}
                  </p>
                </div>
                <div className="bee-pkg-footer">
                  <div className="bee-pkg-price">
                    {getCardRateLabelInCurrency(item, currency)}
                  </div>
                  <span className="bee-pkg-duration-tag">{item.duration}</span>
                </div>
              </article>
            ))}

            {/* Coming-soon placeholders */}
            {Array.from({ length: Math.max(0, 15 - filteredPackages.length) }).map((_, i) => (
              <article key={`ph-${i}`} className="bee-pkg-card bee-pkg-card--soon" aria-hidden="true">
                <div className="bee-pkg-thumb bee-pkg-soon-thumb">
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="bee-pkg-soon-icon">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                  </svg>
                  <span className="bee-pkg-badge bee-pkg-badge--soon">Coming Soon</span>
                </div>
                <div className="bee-pkg-body">
                  <h4 className="bee-pkg-title bee-pkg-title--muted">New Tour Package</h4>
                  <p className="bee-pkg-dest bee-pkg-dest--muted">
                    <svg width="10" height="12" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.3329 6.7071C12.3329 11.2324 6.55512 15.1111 6.55512 15.1111C6.55512 15.1111 0.777344 11.2324 0.777344 6.7071C0.777344 5.16402 1.38607 3.68414 2.46962 2.59302C3.55316 1.5019 5.02276 0.888916 6.55512 0.888916C8.08748 0.888916 9.55708 1.5019 10.6406 2.59302C11.7242 3.68414 12.3329 5.16402 12.3329 6.7071Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6.55512 8.64649C7.61878 8.64649 8.48105 7.7782 8.48105 6.7071C8.48105 5.636 7.61878 4.7677 6.55512 4.7677C5.49146 4.7677 4.6292 5.636 4.6292 6.7071C4.6292 7.7782 5.49146 8.64649 6.55512 8.64649Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Cebu, Philippines
                  </p>
                </div>
                <div className="bee-pkg-footer">
                  <span className="bee-pkg-soon-price">Available Soon</span>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>

      {/* ── Detail Modal ── */}
      {selectedPackage && (
        <div className="bee-modal-backdrop" onClick={() => setSelectedPackage(null)}>
          <div
            className="bee-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bee-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="bee-modal-close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close"
            >
              &times;
            </button>

            <div className="bee-modal-layout">
              {/* Left: image */}
              <div className="bee-modal-img-col">
                <img
                  src={getCardImageSrc(selectedPackage)}
                  alt={selectedPackage.title}
                  onError={() => markImageAsFallback(selectedPackage)}
                />
                {selectedPackage.bestSeller && (
                  <span className="bee-pkg-badge bee-pkg-badge--seller bee-modal-badge">Best Seller</span>
                )}
                {!selectedPackage.bestSeller && selectedPackage.featured && (
                  <span className="bee-pkg-badge bee-modal-badge">Featured</span>
                )}
              </div>

              {/* Right: content */}
              <div className="bee-modal-content">
                <div className="bee-modal-chips">
                  <span className="bee-modal-chip">{selectedPackage.duration}</span>
                  <span className="bee-modal-chip">{selectedPackage.packageTypeLabel}</span>
                  <span className="bee-modal-chip bee-modal-chip--currency">
                    {currency.code} — {currency.symbol}
                  </span>
                </div>

                <h2 id="bee-modal-title" className="bee-modal-title">
                  {selectedPackage.title}
                </h2>
                <p className="bee-modal-dest">
                  <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.3329 6.7071C12.3329 11.2324 6.55512 15.1111 6.55512 15.1111C6.55512 15.1111 0.777344 11.2324 0.777344 6.7071C0.777344 5.16402 1.38607 3.68414 2.46962 2.59302C3.55316 1.5019 5.02276 0.888916 6.55512 0.888916C8.08748 0.888916 9.55708 1.5019 10.6406 2.59302C11.7242 3.68414 12.3329 5.16402 12.3329 6.7071Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6.55512 8.64649C7.61878 8.64649 8.48105 7.7782 8.48105 6.7071C8.48105 5.636 7.61878 4.7677 6.55512 4.7677C5.49146 4.7677 4.6292 5.636 4.6292 6.7071C4.6292 7.7782 5.49146 8.64649 6.55512 8.64649Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {selectedPackage.destination}
                </p>

                {/* Rates */}
                <div className="bee-modal-section">
                  <h5 className="bee-modal-section-heading">
                    Per Pax Rates
                    {currency.code !== "PHP" && (
                      <span className="bee-modal-rates-currency-badge">{currency.code}</span>
                    )}
                  </h5>
                  {selectedPackage.privateRatesPhp?.length ? (
                    <div className="bee-modal-rates-grid">
                      {selectedPackage.privateRatesPhp.map((rate) => (
                        <div key={rate.pax} className="bee-modal-rate-cell">
                          <span>{rate.pax}</span>
                          <strong>{formatInCurrency(rate.pricePhp, currency)}</strong>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="bee-modal-price-fallback">
                      {selectedPackage.pricePhp
                        ? formatInCurrency(selectedPackage.pricePhp, currency)
                        : "Contact for rates"}
                    </p>
                  )}
                  {currency.code !== "PHP" && (
                    <p className="bee-modal-rate-disclaimer">
                      * Rates are approximate conversions. Final billing is in Philippine Peso (PHP).
                    </p>
                  )}
                </div>

                {/* Inclusions + Exclusions */}
                <div className="bee-modal-two-col">
                  <div className="bee-modal-section">
                    <h5 className="bee-modal-section-heading bee-modal-section-heading--inc">Inclusions</h5>
                    <ul className="bee-modal-list bee-modal-list--inc">
                      {selectedPackage.inclusions.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  </div>
                  <div className="bee-modal-section">
                    <h5 className="bee-modal-section-heading bee-modal-section-heading--exc">Exclusions</h5>
                    <ul className="bee-modal-list bee-modal-list--exc">
                      {selectedPackage.exclusions.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Highlights */}
                <div className="bee-modal-section">
                  <h5 className="bee-modal-section-heading">Tour Highlights</h5>
                  <ul className="bee-modal-list bee-modal-list--highlights">
                    {selectedPackage.itinerary.map((stop) => <li key={stop}>{stop}</li>)}
                  </ul>
                </div>

                {/* CTA */}
                <div className="bee-modal-cta-wrap">
                  <Link
                    className="bee-modal-inquire-btn"
                    to={`/contact?package=${encodeURIComponent(selectedPackage.slug)}&type=${selectedPackage.type.toLowerCase()}`}
                    onClick={() => setSelectedPackage(null)}
                  >
                    Inquire This Package
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TravelPackagesArea;
