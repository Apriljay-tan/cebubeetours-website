import { useEffect, useMemo, useState } from "react";
import Flatpickr from "react-flatpickr";
import { useNavigate } from "react-router-dom";
import { packageOptions } from "../../../data/travelPackagesData";

const BannerFormOne = () => {
  const navigate = useNavigate();

  const availableTypes = useMemo(
    () => [...new Set(packageOptions.map((option) => option.type))] as Array<"Joiner" | "Private">,
    [],
  );
  const fallbackPackageType: "joiner" | "private" =
    availableTypes.includes("Joiner") ? "joiner" : "private";

  const [selectedPackage, setSelectedPackage] = useState<string>(packageOptions[0]?.slug ?? "");
  const [travelDate, setTravelDate] = useState<Date | Date[]>(new Date());
  const [guests, setGuests] = useState(2);
  const [packageType, setPackageType] = useState<"joiner" | "private">(fallbackPackageType);

  const filteredPackageOptions = useMemo(
    () =>
      packageOptions.filter((option) =>
        packageType === "joiner" ? option.type === "Joiner" : option.type === "Private",
      ),
    [packageType],
  );

  useEffect(() => {
    if (!filteredPackageOptions.some((option) => option.slug === selectedPackage)) {
      setSelectedPackage(filteredPackageOptions[0]?.slug ?? "");
    }
  }, [filteredPackageOptions, selectedPackage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    navigate(
      `/travel-packages?package=${encodeURIComponent(
        selectedPackage,
      )}&type=${packageType}&guests=${guests}`,
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="tg-booking-form-input-group d-flex align-items-end justify-content-between">
        <div className="tg-booking-form-parent-inner mr-15 mb-10">
          <span className="tg-booking-form-title">Destination / Package:</span>
          <div className="tg-booking-add-input-date p-relative">
            <span>
              <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.3329 6.7071C12.3329 11.2324 6.55512 15.1111 6.55512 15.1111C6.55512 15.1111 0.777344 11.2324 0.777344 6.7071C0.777344 5.16402 1.38607 3.68414 2.46962 2.59302C3.55316 1.5019 5.02276 0.888916 6.55512 0.888916C8.08748 0.888916 9.55708 1.5019 10.6406 2.59302C11.7242 3.68414 12.3329 5.16402 12.3329 6.7071Z" stroke="currentColor" strokeWidth="1.15556" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6.55512 8.64649C7.61878 8.64649 8.48105 7.7782 8.48105 6.7071C8.48105 5.636 7.61878 4.7677 6.55512 4.7677C5.49146 4.7677 4.6292 5.636 4.6292 6.7071C4.6292 7.7782 5.49146 8.64649 6.55512 8.64649Z" stroke="currentColor" strokeWidth="1.15556" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <select
              className="input"
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
            >
              {filteredPackageOptions.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="tg-booking-form-parent-inner mr-15 mb-10">
          <span className="tg-booking-form-title">Travel Date:</span>
          <div className="tg-booking-add-input-date p-relative">
            <span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.76501 0.777771V3.26668M4.23413 0.777771V3.26668M0.777344 5.75548H13.2218M2.16006 2.02211H11.8391C12.6027 2.02211 13.2218 2.57927 13.2218 3.26656V11.9778C13.2218 12.6651 12.6027 13.2222 11.8391 13.2222H2.16006C1.39641 13.2222 0.777344 12.6651 0.777344 11.9778V3.26656C0.777344 2.57927 1.39641 2.02211 2.16006 2.02211Z" stroke="currentColor" strokeWidth="0.977778" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <Flatpickr
              value={travelDate}
              onChange={(selectedDates) => setTravelDate(selectedDates)}
              options={{
                dateFormat: "d/m/Y",
                minDate: "today",
              }}
              className="input"
              placeholder="dd/mm/yyyy"
            />
          </div>
        </div>

        <div className="tg-booking-form-parent-inner mr-15 mb-10">
          <span className="tg-booking-form-title">Number of Guests:</span>
          <div className="tg-booking-add-input-date p-relative">
            <span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 8C9.47276 8 10.6667 6.80609 10.6667 5.33333C10.6667 3.86057 9.47276 2.66666 8 2.66666C6.52724 2.66666 5.33333 3.86057 5.33333 5.33333C5.33333 6.80609 6.52724 8 8 8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12.5827 13.3333C12.0043 12.3333 10.6 11.3333 8 11.3333C5.4 11.3333 3.99574 12.3333 3.41733 13.3333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <input
              className="input"
              type="number"
              min={1}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value) || 1)}
            />
          </div>
        </div>

        <div className="tg-booking-form-parent-inner mr-15 mb-10">
          <span className="tg-booking-form-title">Package Type:</span>
          <div className="tg-booking-add-input-date p-relative">
            <span>
              <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.6665 1L6.99984 6.33333L12.3332 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <select
              className="input"
              value={packageType}
              onChange={(e) => setPackageType(e.target.value as "joiner" | "private")}
            >
              {availableTypes.includes("Joiner") && <option value="joiner">Joiner</option>}
              {availableTypes.includes("Private") && <option value="private">Private</option>}
            </select>
          </div>
        </div>

        <div className="tg-booking-form-search-btn mb-10">
          <button className="bk-search-button" type="submit">
            Search / Inquire
            <span className="ml-5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_53_103)">
                  <path d="M13.2218 13.2222L10.5188 10.5192M12.1959 6.48705C12.1959 9.6402 9.63977 12.1963 6.48662 12.1963C3.33348 12.1963 0.777344 9.6402 0.777344 6.48705C0.777344 3.3339 3.33348 0.777771 6.48662 0.777771C9.63977 0.777771 12.1959 3.3339 12.1959 6.48705Z" stroke="currentColor" strokeWidth="1.575" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_53_103">
                    <rect width="14" height="14" fill="currentColor" />
                  </clipPath>
                </defs>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </form>
  );
};

export default BannerFormOne;
