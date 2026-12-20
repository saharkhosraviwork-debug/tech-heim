import HeroSection from "./hero";
import CategoryList from "./CategogoryList";
import SalesSection from "./sale-section/SaleSection";
import NewProducts from "./NewProducts";
import BanerSection from "./BanerSection";
import BestSellers from "./BestSellers";
import TopBrands from "./TopBrands";
import OurBlogs from "./OurBlogs";

export default function LandingPage(){
    return(
        <>
        <HeroSection/>
        <CategoryList/>
        <SalesSection/>
        <NewProducts/>
        <BanerSection/>
        <BestSellers/>
        <TopBrands/>
        <OurBlogs/>
        </>
    )
}