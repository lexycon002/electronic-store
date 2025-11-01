import { promoBanners } from "@/_lib/utils"
import Image from "next/image"
import CustomButton from "./CustomButton"

function Promo() {
  return (
     <section className="my-12 grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
      {promoBanners.map((promo, index) => (
        <div
          key={index}
          className="relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-lg shadow-lg group"
        >
          {/* Background Image */}
          <Image
            src={promo.src}
            alt={promo.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black opacity-30 group-hover:bg-opacity-60 transition"></div>

          {/* Text Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-2xl md:text-4xl font-bold mb-2">{promo.title}</h2>
            <CustomButton label={promo.button} className="mt-4 text-white bg-purple-400 w-60 mt-5"/>
          </div>
        </div>
      ))}
    </section>
  )
}

export default Promo