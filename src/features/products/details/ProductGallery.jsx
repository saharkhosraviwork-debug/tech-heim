"use client";

import { useState } from "react";
import { Heart, Bell, Download, Images, Video } from "lucide-react";
import Modal from "@/components/ui/Modal";
import useFavoritesStore from "@/stores/favorites_store";

export default function ProductGallery({ product }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState("images");
  const [activeVideo, setActiveVideo] = useState(0);
  const favorites = useFavoritesStore((state) => state.favorites);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const isFavorite = favorites.some((item) => item.id === product.id);

  const images = product.images || [];
  const modalImages = [product.image, ...images];
  const videos = product.videos || [];

  const openModal = (image) => {
    setActiveImage(image);
    setActiveTab("images");
    setIsOpen(true);
  };

  const openVideoModal = () => {
    setActiveTab("videos");
    setActiveVideo(0);
    setIsOpen(true);
  };

  const activeImageIndex = modalImages.indexOf(activeImage);

  return (
    <section>
      <div className="relative flex h-[300px] items-center justify-center lg:h-[300px]">
        <div className="ml-2 h-[228px] w-full max-w-[390px] md:w-[390px]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full scale-135 object-contain"
          />
        </div>

        <div className="absolute left-0 top-0 flex cursor-pointer flex-row gap-4 md:top-[30%] md:-translate-y-1/2 md:flex-col md:gap-5">
          <button
            type="button"
            onClick={() => toggleFavorite(product)}
            className="cursor-pointer"
            aria-label="Toggle favorite"
          >
            <Heart
              size={22}
              className={
                isFavorite ? "fill-red-600 text-red-600" : "text-black"
              }
            />
          </button>

          <button type="button" className="cursor-pointer">
            <Bell />
          </button>

          <button type="button" className="cursor-pointer">
            <Download />
          </button>
        </div>
      </div>

      <div className="hidden gap-4 md:flex">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => openModal(image)}
            className="h-[71px] w-[85px] cursor-pointer rounded-[8px] hover:border-hover"
          >
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>

      <div className="flex justify-end gap-3 md:hidden">
        <button
          type="button"
          onClick={() => openModal(product.image)}
          className="flex h-[30px] items-center gap-2 rounded-[8px] bg-blue px-1 text-white"
        >
          <Images size={16} />
          <span className="text-[13px]">
            {modalImages.length > 0 ? `1/${modalImages.length}` : "0/0"}
          </span>
        </button>

        <button
          type="button"
          onClick={openVideoModal}
          className="flex h-[30px] items-center gap-2 rounded-[8px] bg-blue px-2 text-white"
        >
          <Video size={16} />
          <span className="text-[13px]">
            {videos.length > 0 ? `1/${videos.length}` : "0/0"}
          </span>
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        width="w-screen max-w-none md:max-w-[750px]"
      >
        <div>
          <div className="mb-4 flex gap-6 border-b border-gray-300 font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab("images")}
              className={`pb-3 ${
                activeTab === "images"
                  ? "border-b-2 border-hover text-hover"
                  : "text-gray-900"
              }`}
            >
              Images
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("videos")}
              className={`pb-3 ${
                activeTab === "videos"
                  ? "border-b-2 border-hover text-hover"
                  : "text-gray-900"
              }`}
            >
              Videos
            </button>
          </div>

          {activeTab === "images" && (
            <>
              <div className="hidden md:block">
                <div className="flex h-[300px] items-center justify-center">
                  <img
                    src={activeImage}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="mt-4 flex justify-center gap-3 overflow-x-auto">
                  {modalImages.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveImage(image)}
                      className={`h-[75px] w-[100px] cursor-pointer rounded-[8px] border p-0.5 ${
                        activeImage === image
                          ? "border-hover"
                          : "border-gray-200"
                      }`}
                    >
                      <img
                        src={image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:hidden">
                <div className="flex h-[230px] items-center justify-center">
                  <img
                    src={activeImage}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="my-3 border-b border-gray-200 pb-3 text-center text-[13px] text-gray-600">
                  {activeImageIndex + 1}/{modalImages.length}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {modalImages.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveImage(image)}
                      className={`flex h-[120px] items-center justify-center rounded-[8px] border p-1 ${
                        activeImage === image
                          ? "border-hover"
                          : "border-gray-200"
                      }`}
                    >
                      <img
                        src={image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "videos" && (
            <div>
              {videos.length > 0 ? (
                <>
                  <div className="my-3 border-b border-gray-200 pb-3 text-center text-[13px] text-gray-600 md:hidden">
                    {activeVideo + 1}/{videos.length}
                  </div>

                  <div className="flex flex-wrap justify-center gap-4">
                    {videos.map((video, index) => (
                      <div
                        key={index}
                        className="w-full md:w-auto"
                        onClick={() => setActiveVideo(index)}
                      >
                        <video
                          src={video}
                          controls
                          className="max-h-[300px] w-full rounded-[8px] md:max-w-full"
                        />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex min-h-[300px] items-center justify-center">
                  <p className="text-gray-400">No videos available</p>
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </section>
  );
}
