import Image from "next/image";

export default function Home() {
  return (
   <div className="container my-5 size-80 bg-red-300 relative ">
   <Image className="mx-auto object-cover " fill={true} src="https://i.pinimg.com/1200x/a2/56/24/a2562450e289bc1f501f071d00aa8419.jpg" alt="" />
   </div>
  );
}
