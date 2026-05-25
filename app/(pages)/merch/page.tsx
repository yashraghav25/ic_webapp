import MerchHero from "./components/MerchHero";
import MerchProduct from "./components/MerchProduct";

export const metadata = {
  title: "Merchandise | Integral Cup",
  description: "Official merchandise of the Integral Cup competition.",
};

export default function MerchPage() {
  return (
    <div className="bg-[#151618] min-h-screen text-white">
      <MerchHero />
      <MerchProduct />
    </div>
  );
}
