// ContactUsSection.jsx
import ContactForm from "../ContactForm";

export default function ContactUsSection() {
  return (
    <section className="w-full bg-[#FFFFFF] rounded-[24px] mt-4 md:mt-12">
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
          Got a question, feedback, or need assistance with a service? Our team
          at Maideaze is here to support you every step of the way. Whether
          you're a customer looking to book a service or a provider seeking
          guidance, we're just a message away.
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
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M4 4h16v16H4z" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </span>
                <div>
                  <p className="text-[13px] text-[#8A8784] mb-1">Email</p>
                  <p className="text-[16px] md:text-[18px] font-semibold text-[#1F1E1D]">
                    hello@gmail.com
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4 ">
                <span className="grid h-12 w-16 place-items-center rounded-full bg-[#444444]/20 ring-1 ring-black/10 text-[#525252]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 22s8-4.5 8-12a8 8 0 1 0-16 0c0 7.5 8 12 8 12Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <strong className="text-[13px] md:text-base text-[#444444] font-medium">
                    Delhi, India
                  </strong>
                  <p className="text-[15px] md:text-[16px] my-2 font-medium leading-snug text-[#444444]/50">
                    Subathu Road, Dharampur, Teh. Kasauli, Himachal Pradesh
                    Pincode - 173209
                  </p>
                  <strong className="text-[13px] md:text-base text-[#444444] font-medium mt-1">
                    +91 9769690070
                  </strong>
                </div>
              </li>
              <li className="flex items-start gap-4 ">
                <span className="grid h-12 w-16 place-items-center rounded-full bg-[#444444]/20 ring-1 ring-black/10 text-[#525252]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 22s8-4.5 8-12a8 8 0 1 0-16 0c0 7.5 8 12 8 12Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <strong className="text-[13px] md:text-base text-[#444444] font-medium">
                    Purnia, Bihar
                  </strong>
                  <p className="text-[15px] md:text-[16px] my-2 font-medium leading-snug text-[#444444]/50">
                    Devshilpee Architects & Interiors, Kosi Colony, Pratap
                    Nagar, Purnia, Bihar 854301
                  </p>
                  <strong className="text-[13px] md:text-base text-[#444444] font-medium mt-1">
                    +91 8709761153
                  </strong>
                </div>
              </li>
            </ul>
          </div>

          <div className="md:pl-4">
            <ContactForm compact={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
