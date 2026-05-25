import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import * as yup from "yup";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSearchParams } from "react-router-dom";
import { packageOptions } from "../../data/travelPackagesData";

type PackageType = "Joiner" | "Private";

type InquiryFormData = {
  fullName: string;
  email: string;
  contactNumber: string;
  travelPackage: string;
  packageType: PackageType;
  travelDate: string;
  adults: number;
  kids: number;
  pickupLocation: string;
  additionalInfo: string;
};

const schema: yup.ObjectSchema<InquiryFormData> = yup.object({
  fullName: yup.string().required("Full Name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  contactNumber: yup.string().required("Contact Number is required"),
  travelPackage: yup.string().required("Travel Package is required"),
  packageType: yup
    .mixed<PackageType>()
    .oneOf(["Joiner", "Private"], "Package Type is required")
    .required("Package Type is required"),
  travelDate: yup.string().required("Travel Date is required"),
  adults: yup
    .number()
    .typeError("Number of Adults is required")
    .min(1, "At least 1 adult is required")
    .required("Number of Adults is required"),
  kids: yup
    .number()
    .typeError("Number of Kids is required")
    .min(0, "Kids cannot be negative")
    .required("Number of Kids is required"),
  pickupLocation: yup.string().defined().default(""),
  additionalInfo: yup.string().defined().default(""),
});

const emptyDefaults: InquiryFormData = {
  fullName: "",
  email: "",
  contactNumber: "",
  travelPackage: "",
  packageType: "Joiner",
  travelDate: "",
  adults: 1,
  kids: 0,
  pickupLocation: "",
  additionalInfo: "",
};

const ContactForm = () => {
  const [searchParams] = useSearchParams();
  const [isSending, setIsSending] = useState(false);

  // Anti-spam: track when the form was loaded (in seconds)
  const formLoadTime = useRef<number>(Math.floor(Date.now() / 1000));

  // Anti-spam: honeypot field value (should always be empty for real users)
  const [honeypot, setHoneypot] = useState("");

  const availablePackageTypes = [
    ...new Set(packageOptions.map((option) => option.type)),
  ] as PackageType[];
  const defaultPackageType: PackageType = availablePackageTypes[0] ?? "Joiner";

  const packageParam = searchParams.get("package") ?? "";
  const typeParam = searchParams.get("type") ?? "";

  const matchedPackage = packageOptions.find((option) => option.slug === packageParam);

  const matchedType: PackageType =
    typeParam === "private" && availablePackageTypes.includes("Private")
      ? "Private"
      : typeParam === "joiner" && availablePackageTypes.includes("Joiner")
        ? "Joiner"
        : (matchedPackage?.type ?? defaultPackageType);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      ...emptyDefaults,
      travelPackage: matchedPackage?.slug ?? "",
      packageType: matchedType,
    },
  });

  useEffect(() => {
    if (matchedPackage) setValue("travelPackage", matchedPackage.slug, { shouldValidate: true });
    setValue("packageType", matchedType, { shouldValidate: true });
  }, [matchedPackage, matchedType, setValue]);

  const submitInquiry: SubmitHandler<InquiryFormData> = async (data) => {
    const selectedPackage = packageOptions.find((item) => item.slug === data.travelPackage);

    const payload = {
      fullName: data.fullName,
      email: data.email,
      contactNumber: data.contactNumber,
      packageName: selectedPackage?.label ?? data.travelPackage,
      packageType: data.packageType,
      travelDate: data.travelDate,
      adults: data.adults,
      kids: data.kids,
      pickupLocation: data.pickupLocation,
      additionalInfo: data.additionalInfo,
      _honey: honeypot,
      _t: formLoadTime.current,
    };

    console.log("[ContactForm] Submitting inquiry:", {
      ...payload,
      _honey: payload._honey ? "(filled — likely bot)" : "(empty — ok)",
    });

    setIsSending(true);
    try {
      const response = await fetch("/api/send-inquiry.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let result: { success: boolean; message: string };

      try {
        result = await response.json();
      } catch {
        throw new Error("Server returned an unexpected response.");
      }

      console.log("[ContactForm] Server response:", result);

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      toast.success(
        `Your inquiry was sent! ${result.message}`,
        { position: "top-center", autoClose: 7000 },
      );

      reset({
        ...emptyDefaults,
        travelPackage: matchedPackage?.slug ?? "",
        packageType: matchedType,
      });
      formLoadTime.current = Math.floor(Date.now() / 1000);
      setHoneypot("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("[ContactForm] Submission error:", message);

      toast.error(
        "Sorry, we could not send your inquiry right now. Please message us directly through our official Facebook page or contact number.",
        { position: "top-center", autoClose: 10000 },
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(submitInquiry)} id="contact-form">
      {/* Honeypot — hidden from real users, bots will fill this */}
      <div style={{ position: "absolute", left: "-9999px", top: "-9999px", visibility: "hidden" }} aria-hidden="true">
        <input
          type="text"
          name="website_url"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <div className="row">
        <div className="col-lg-6 mb-25">
          <input className="input" type="text" {...register("fullName")} placeholder="Full Name" />
          <p className="form_error">{errors.fullName?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <input className="input" type="email" {...register("email")} placeholder="Email" />
          <p className="form_error">{errors.email?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <input
            className="input"
            type="text"
            {...register("contactNumber")}
            placeholder="Contact Number"
          />
          <p className="form_error">{errors.contactNumber?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <select className="input" {...register("travelPackage")}>
            <option value="">Select Travel Package</option>
            {packageOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="form_error">{errors.travelPackage?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <select className="input" {...register("packageType")}>
            {availablePackageTypes.includes("Joiner") && (
              <option value="Joiner">Joiner</option>
            )}
            {availablePackageTypes.includes("Private") && (
              <option value="Private">Private</option>
            )}
          </select>
          <p className="form_error">{errors.packageType?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <input className="input" type="date" {...register("travelDate")} />
          <p className="form_error">{errors.travelDate?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <input
            className="input"
            type="number"
            min={1}
            {...register("adults", { valueAsNumber: true })}
            placeholder="Number of Adults"
          />
          <p className="form_error">{errors.adults?.message}</p>
        </div>

        <div className="col-lg-6 mb-25">
          <input
            className="input"
            type="number"
            min={0}
            {...register("kids", { valueAsNumber: true })}
            placeholder="Number of Kids"
          />
          <p className="form_error">{errors.kids?.message}</p>
        </div>

        <div className="col-lg-12 mb-25">
          <input
            className="input"
            type="text"
            {...register("pickupLocation")}
            placeholder="Pickup Location / Hotel / Airport (Optional)"
          />
          <p className="form_error">{errors.pickupLocation?.message}</p>
        </div>

        <div className="col-lg-12">
          <textarea
            className="textarea mb-5"
            {...register("additionalInfo")}
            placeholder="Additional Information / Special Request"
          />
          <p className="form_error">{errors.additionalInfo?.message}</p>

          <button type="submit" className="tg-btn" name="message" disabled={isSending}>
            {isSending ? "Sending…" : "Submit Inquiry"}
          </button>

          <p className="ajax-response mb-0 pt-10"></p>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
