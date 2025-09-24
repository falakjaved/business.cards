import Image from "next/image";

export default function Home() {
  return (
    <div className="container text-center">
      <h1 className="heading">Premium Business Cards</h1>
      <p className="subtext">
        Make a lasting impression with our elegant and modern business cards.
        <br />
        Explore our collection of custom designs that reflect professionalism
        and creativity.
      </p>

      {/* 6 Business Card Images */}
      <div className="grid">
        <Image src="/bussi.jpg" alt="Business Card 1" width={600} height={400} className="card-img" />
        <Image src="/demo.jpg" alt="Business Card 2" width={600} height={400} className="card-img" />
        <Image src="/hirastyle.jpg" alt="Business Card 3" width={600} height={400} className="card-img" />
        <Image src="/modern.jpg" alt="Business Card 4" width={600} height={400} className="card-img" />
        <Image src="/monoprogram.jpg" alt="Business Card 5" width={600} height={400} className="card-img" />
        <Image src="/reveee.jpg" alt="Business Card 6" width={600} height={400} className="card-img" />
      </div>
    </div>
  );
}
