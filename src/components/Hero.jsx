
import bg from "../assets/bg.png";
import Navbar from "../components/Navbar";
import pic from "../assets/Group.png";
import pic1 from "../assets/Vector.png";
import pic2 from "../assets/Group (1).png";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div
        className=" absolute
          -right-130
          bottom-0
          h-full
          w-[90%]
          object-contain
          z-0
          pointer-events-none
          bg-no-repeat
        "
        style={{ backgroundImage: `url(${bg})`, 
        backgroundSize: "50%"}}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10">
        <Navbar />
        <div className="container mx-auto px-40  h-[calc(100vh-80px)] flex items-center ">
          <div className="max-w-xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Find Your Perfect <br /> Roofing Company <br /> in Seconds
            </h1>
            <p className="mt-4 text-gray-200">
              Compare top-rated roofing contractors in your area. Get multiple quotes, read verified reviews, and make an informed decision all in one place.
            </p>
            <div className="mt-6 flex gap-4">
              <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-medium">
                Get Free Quotes →
              </button>
              <button className="border border-white px-6 py-3 rounded-full">
                Compare Companies
              </button>
            </div>
            <div className="relative mt-6 flex flex-col sm:flex-row gap-8">
              <Feature icon={pic} text="Fast Response" />
              <Feature icon={pic1} text="Verified Contractors" />
              <Feature icon={pic2} text="100% Free Service" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
const Feature = ({ icon, text }) => (
  <div className="flex items-left gap-2 text-sm text-gray-200">
    <img src={icon} alt="" className="w-4.5 h-5" />
    <span>{text}</span>
  </div>
);

export default Hero;
