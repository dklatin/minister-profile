import Image from "next/image";

const images = ["event1.jpg", "event2.jpg", "event3.jpg"];

export default function GalleryPage() {
  return (
    <section className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-6">Photo Gallery</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((img) => (
          <div key={img} className="shadow rounded overflow-hidden">
            <Image
              src={`/gallery/${img}`}
              alt="Official Event"
              width={400}
              height={300}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
