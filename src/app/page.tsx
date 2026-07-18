import DisplayGadget from "@/components/DisplayGadget"
import FeaturedProd from "@/components/FeaturedProd"
// import Footer from "@/components/Footer"
// import Navbar from "@/components/Navbar"
import Promo from "@/components/Promo"
import ShopByCategory from "@/components/ShopByCategory"
import TopFeatured from "@/components/TopFeatured"
import Review from "@/components/Review"

function HomePage() {
  return (
    <div>
      {/* <Navbar /> */}
        <DisplayGadget />
        <ShopByCategory />
        <Promo />
        <FeaturedProd />
        <TopFeatured />
        <Review />
      {/* <Footer /> */}
    </div>
  )
}

export default HomePage
