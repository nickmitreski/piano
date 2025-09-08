"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { QuickLookModal } from "./quick-look-modal"
import { Reveal } from "./reveal"

const featuredProducts = [
  {
    id: "4",
    name: "Steinway Model D Concert Grand",
    price: "€189,500",
    image: "/steinway-model-d-grand.jpg",
    badge: "New" as const,
    materials: ["Ebony Keys", "Sitka Spruce Soundboard"],
    swatches: [
      { name: "Ebony Black", color: "#1C1C1C" },
      { name: "Mahogany", color: "#C04000" },
      { name: "Walnut", color: "#5D4037" },
    ],
    quickLookImages: ["/steinway-model-d-grand.jpg", "/steinway-model-d-side.jpg", "/steinway-model-d-detail.jpg"],
    dimensions: "L: 274cm × W: 156cm × H: 102cm",
  },
  {
    id: "7",
    name: "Bösendorfer Imperial 290",
    price: "€225,000",
    image: "/bosendorfer-imperial-290.jpg",
    badge: "New" as const,
    materials: ["Austrian Spruce", "Viennese Action"],
    swatches: [
      { name: "Vienna Black", color: "#0D0D0D" },
      { name: "Natural Walnut", color: "#8B4513" },
      { name: "White Lacquer", color: "#F8F8FF" },
    ],
    quickLookImages: [
      "/bosendorfer-imperial-290.jpg",
      "/bosendorfer-imperial-side.jpg",
      "/bosendorfer-imperial-keys.jpg",
    ],
    dimensions: "L: 290cm × W: 156cm × H: 102cm",
  },
  {
    id: "8",
    name: "Fazioli F278 Concert Grand",
    price: "€198,750",
    image: "/fazioli-f278-grand.jpg",
    badge: "Limited" as const,
    materials: ["Italian Red Spruce", "Mahogany Rim"],
    swatches: [
      { name: "Ebony Black", color: "#1C1C1C" },
      { name: "Italian Walnut", color: "#654321" },
      { name: "Cherry Wood", color: "#DE3163" },
    ],
    quickLookImages: ["/fazioli-f278-grand.jpg", "/fazioli-f278-profile.jpg", "/fazioli-f278-interior.jpg"],
    dimensions: "L: 278cm × W: 156cm × H: 102cm",
  },
]

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuickLook = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <section className="py-20 lg:py-32" id="featured-products">
      <div className="container-custom">
        <Reveal>
          <div className="text-left mb-16">
            <h2 className="text-4xl text-neutral-900 mb-4 lg:text-6xl">
              Featured <span className="italic font-light">Instruments</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl">
              Discover our most exceptional pianos, each crafted with meticulous attention to detail and uncompromising
              musical excellence.
            </p>
          </div>
        </Reveal>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.3,
              },
            },
          }}
        >
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  },
                },
              }}
            >
              <Reveal delay={index * 0.1}>
                <ProductCard product={product} onQuickLook={handleQuickLook} />
              </Reveal>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}
