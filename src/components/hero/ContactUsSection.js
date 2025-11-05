// ContactUsSection.jsx
import { useState } from "react";
import { GOOGLE_FORM_ACTION } from "../googleFormConfig";

/* ---------- Success Modal ---------- */
const Modal = ({ message, onClose }) => (
  <div className="fixed inset-0 z-[9999] grid place-items-center bg-black/50">
    <div className="max-w-sm w-[92%] rounded-xl bg-white p-6 text-center shadow-2xl">
      <h3 className=" text-green-500 text-lg font-semibold mb-2">Submitted!</h3>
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

export default function ContactUsSection() {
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


  return (
    <section className="w-full bg-[#FFFFFF] rounded-[24px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-[2px] w-12 bg-[#C7A57B]" />
          <p className="text-[12px] font-semibold tracking-[0.18em] text-[#9F8563] uppercase">
            Contact Us
          </p>
        </div>

        <h1 className="text-[#222222] text-start font-medium leading-[1.05] tracking-[-0.01em] text-[40px] sm:text-[56px] md:text-[72px]">
          How can we help you?
        </h1>
        <p className="mt-4 text-start md:mt-5 max-w-3xl text-[15px] md:text-[17px] leading-7 text-[#737373]">
          Got a question, feedback, or need assistance with a service? Our team at Maideaze is here to
          support you every step of the way. Whether you're a customer looking to book a service or a
          provider seeking guidance, we’re just a message away.
        </p>

        <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
          <div className="relative rounded-[24px] bg-[#F3F0EB] p-6 sm:p-7 md:p-9 lg:p-16 ring-1 ring-black/5 shadow-[0_20px_70px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="pointer-events-none absolute -bottom-20 -right-16 h-[260px] w-[260px]">
              <div className="absolute inset-0 rounded-full border border-black/10" />
              <div className="absolute inset-[28px] rounded-full border border-black/10" />
              <div className="absolute inset-[56px] rounded-full border border-black/10" />
              <div className="absolute inset-[94px] rounded-full border border-black/10" />
            </div>

            <ul className="space-y-8 text-start">
              <li className="flex items-start gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#444444]/20 ring-1 ring-black/10 text-[#525252]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h2a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.45-1.23a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] text-[#8A8784] mb-1">Call Today</p>
                  <p className="text-[16px] md:text-[18px] font-semibold text-[#1F1E1D]">+91 9769690070</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#444444]/20 ring-1 ring-black/10 text-[#525252]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16v16H4z" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] text-[#8A8784] mb-1">Email</p>
                  <p className="text-[16px] md:text-[18px] font-semibold text-[#1F1E1D]">hello@gmail.com</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#444444]/20 ring-1 ring-black/10 text-[#525252]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4.5 8-12a8 8 0 1 0-16 0c0 7.5 8 12 8 12Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] text-[#8A8784] mb-1">Address</p>
                  <p className="text-[15px] md:text-[16px] font-medium leading-snug text-[#2B2B2B]">
                    Subathu Road, Dharampur, Teh. Kasauli, Himachal Pradesh
                    <br />
                    Pincode - 173209
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="md:pl-4">
            {error && (
              <div className="mb-4 rounded-md bg-rose-50 text-rose-700 text-sm px-3 py-2">⚠️ {error}</div>
            )}

            <div className="space-y-6">
              <FormField label="Name" name="name" value={form.name} placeholder="abc" onChange={onChange} />
              <FormField label="Mobile Number" name="phone" value={form.phone} placeholder="+91 9876543210" onChange={onChange} />
              <FormField label="Email" type="email" name="email" value={form.email} placeholder="abc@email.com" onChange={onChange} />
              <FormField label="Service" name="service" value={form.service} placeholder="Interior Design" onChange={onChange} />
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
          </form>
        </div>
      </div>

      {showModal && <Modal message="Thank you! Your response has been recorded." onClose={() => setShowModal(false)} />}
    </section>
  );
}

function FormField({ label, name, value, onChange, placeholder, type = "text" }) {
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
