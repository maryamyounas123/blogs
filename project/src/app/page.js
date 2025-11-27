"use client"
import Link from 'next/link'
import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

const images = [
  "/pic1.jpg",
  "/pic2.jpg",
  "/pic3.jpg",
  "/pic4.jpg",
  "/pic5.jpg",
];

function Page() {
  return (
    <div className="bg-amber-600 text-black min-h-screen flex flex-col justify-center items-center space-y-8 p-4">
      <h1 className="text-3xl font-bold">Explore Our Blog</h1>

      <Carousel
        opts={{ align: "start" }}
        className="w-full max-w-3xl"
      >
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem key={index} className="w-full">
              <div className="w-full h-96"> {/* fixed valid Tailwind height */}
                <Card className="w-full h-full overflow-hidden">
                  <CardContent className="p-0 w-full h-full flex items-center justify-center">
                    <img
                      src={src}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-cover" // fills entire box
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <Link href="/blogs">
        <button className="flex justify-center items-center text-2xl text-amber-50 bg-black rounded-3xl px-8 py-3 hover:bg-gray-800 transition-colors">
          Explore
        </button>
      </Link>
    </div>
  )
}

export default Page
