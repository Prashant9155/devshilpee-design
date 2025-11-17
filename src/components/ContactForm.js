// ContactForm.js - Reusable contact form used in both ContactUsSection and ContactOverlay
import { useState } from "react";
import { GOOGLE_FORM_ACTION } from "./googleFormConfig";

/* ---------- Success Modal ---------- */
const Modal = ({ message, onClose }) => (
  <div className="fixed inset-0 z-[9999] grid place-items-center bg-black/50">
    <div className="max-w-sm w-[92%] rounded-xl bg-white p-6 text-center shadow-2xl">
      <h3 className="text-green-500 text-lg font-semibold mb-2">Submitted!</h3>
      <p className="text-sm text-gray-700 mb-4">{message}</p>
      <button
        onClick={onClose}
        className="inline-flex items-center justify-center rounded-md bg-[#F3F0EB] px-4 py-2 text-[#444444] text-sm font-medium"
      >
        Close
      </button>
    </div>
  </div>
);

export default function ContactForm({ compact = false }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const clearForm = () => setForm({ name: "", phone: "", email: "", service: "" });

  const isValidPhone = (p) => /^[6-9]\d{9}$/.test(String(p).trim());
  const isValidEmail = (e) => /^\S+@\S+\.\S+$/.test(String(e).trim());

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.email || !form.service) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!isValidPhone(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!GOOGLE_FORM_ACTION) {
      setError("Submission endpoint is not configured.");
      return;
    }

    try {
      setSubmitting(true);

      // Build FormData with your entry IDs
      const fd = new FormData();
      fd.append("entry.1271145914", form.name);     // Full Name
      fd.append("entry.92720814",   form.phone);    // Phone
      fd.append("entry.494679861",  form.email);    // Email
      fd.append("entry.1694966195", form.service);  // Service

      await fetch(GOOGLE_FORM_ACTION /* must end with /formResponse */, {
        method: "POST",
        mode: "no-cors",          // <-- avoids preflight, but response is opaque
        body: fd,                 // <-- FormData, no headers set
      });

      // We cannot verify success due to opaque response:
      setShowModal(true);
      setTimeout(() => setShowModal(false), 2000);
      clearForm();
    } catch (err) {
      setError("There was an error submitting the form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (compact) {
    // Compact version for overlay
    return (
      <>
        {error && (
          <div className="mb-3 rounded-md bg-rose-50 text-rose-700 text-xs px-3 py-2">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <FormField
            label="Name"
            name="name"
            value={form.name}
            placeholder="Your Name"
            onChange={onChange}
            compact
          />
          <FormField
            label="Mobile"
            name="phone"
            value={form.phone}
            placeholder="+91 98765432..."
            onChange={onChange}
            compact
          />
          <FormField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            placeholder="abc@email.com"
            onChange={onChange}
            compact
          />
          <FormField
            label="Service"
            name="service"
            value={form.service}
            placeholder="Interior Design"
            onChange={onChange}
            compact
          />

          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex items-center justify-center rounded-full bg-[#141416] text-white h-10 px-8 text-[13px] font-medium shadow-sm transition ${
                submitting ? "opacity-60 cursor-not-allowed" : "hover:bg-black"
              }`}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>

        {showModal && (
          <Modal
            message="Thank you! Your response has been recorded."
            onClose={() => setShowModal(false)}
          />
        )}
      </>
    );
  }

  // Full version for full-page ContactUsSection
  return (
    <form onSubmit={onSubmit}>
      {error && (
        <div className="mb-4 rounded-md bg-rose-50 text-rose-700 text-sm px-3 py-2">
          ⚠️ {error}
        </div>
      )}

      <div className="space-y-6">
        <FormField label="Name" name="name" value={form.name} placeholder="abc" onChange={onChange} />
        <FormField
          label="Mobile Number"
          name="phone"
          value={form.phone}
          placeholder="+91 9876543210"
          onChange={onChange}
        />
        <FormField
          label="Email"
          type="email"
          name="email"
          value={form.email}
          placeholder="abc@email.com"
          onChange={onChange}
        />
        <FormField
          label="Service"
          name="service"
          value={form.service}
          placeholder="Interior Design"
          onChange={onChange}
        />
      </div>

      <div className="mt-8 flex justify-start md:justify-end">
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex items-center justify-center rounded-full bg-[#141416] text-white h-12 px-8 md:px-10 text-[14px] font-medium shadow-sm transition ${
            submitting ? "opacity-60 cursor-not-allowed" : "hover:bg-black"
          }`}
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </div>

      {showModal && (
        <Modal
          message="Thank you! Your response has been recorded."
          onClose={() => setShowModal(false)}
        />
      )}
    </form>
  );
}

function FormField({ label, name, value, onChange, placeholder, type = "text", compact = false }) {
  if (compact) {
    return (
      <label className="block text-start">
        <div className="mb-1 text-[12px] font-medium text-[#2F2F2F]">{label}</div>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full h-10 rounded-[8px] bg-[#F1F1F1] text-[#1F1F1F] placeholder:text-[#B5B5B5] px-3 text-sm outline-none ring-1 ring-transparent focus:ring-[#E2E2E2]"
        />
      </label>
    );
  }

  return (
    <label className="block text-start">
      <div className="mb-2 text-[14px] font-medium text-[#2F2F2F]">{label}</div>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="w-full h-12 rounded-[10px] bg-[#F1F1F1] text-[#1F1F1F] placeholder:text-[#B5B5B5] px-4 outline-none ring-1 ring-transparent focus:ring-[#E2E2E2]"
      />
    </label>
  );
}
