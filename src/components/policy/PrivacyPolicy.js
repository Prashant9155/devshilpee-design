import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import PolicyPage from "../PolicyPage";

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar
        /* Dark logos for light page background */
        logoMobile="/blackMblLogo.png"
        logoDesktop="/blackDsktopLogo.png"
                 menuColor="#000000"
        menuColorMbl="#ffffff"
        contactBg="#444444"
        contactTxt="#ffffff"
        scrolledBg="bg-[#F3F0EB] backdrop-blur"
      />

      <PolicyPage
        title="Privacy Policy"
        sections={[
          {
            paragraphs: [
              "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
              "Lorem Ipsum has survived not only five centuries...",
            ],
          },
          {
            heading: "Sub-Heading",
            paragraphs: [
              "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
              "It has survived not only five centuries but also electronic typesetting.",
            ],
          },
        ]}
      />
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
