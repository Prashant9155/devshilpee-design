import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import PolicyPage from "../PolicyPage";

const CancelationPolicy = () => {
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
        title="Cancelation Policy"
        sections={[
          {
            paragraphs: [
              "Lorem Ipsum is simply dummy text of the printing and typesetting industry...",
              "When an unknown printer took a galley of type...",
            ],
          },
          {
            heading: "Sub-Heading",
            paragraphs: [
              "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
            ],
          },
        ]}
      />

      <Footer />
    </>
  );
};

export default CancelationPolicy;
