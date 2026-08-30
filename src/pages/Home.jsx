import Hero from "../components/ui/Hero";
import FeaturedCollections from "../components/ui/FeaturedCollections";
import Bestsellers from "../components/ui/Bestsellers";
import BrandStory from "../components/ui/BrandStory";
import WhyChooseUs from "../components/ui/WhyChooseUs";
import InstagramGallery from "../components/ui/InstagramGallery";
import Newsletter from "../components/ui/Newsletter";

const Home = () => {
  return (
    <main>
      <Hero />

      <FeaturedCollections />

      <Bestsellers />

      <BrandStory />

      <WhyChooseUs />

      <InstagramGallery />

      <Newsletter />
    </main>
  );
};

export default Home;