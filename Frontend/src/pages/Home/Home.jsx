import Hero from "./Hero";
import Categories from "./Categories";
import Properties from "./Properties";
import FeaturedProperty from "./FeaturedProperty";
import Testimonials from "./Testimonials";
import Faqs from "./Faqs"
import Blog from "./Blog"
import Video from "./Video";
// import Footer from "./Footer";

export default function Home() {
    return (
        <>
            <Hero />
            <Categories />
            <Properties />
            <FeaturedProperty />
            <Testimonials />
            <Blog />
            <Video />
            <Faqs />
            {/* <Footer/> */}
            
        </>
    );
}