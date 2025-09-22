"use client"
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import Header from '../../components/header'

const Turbine3D_R3F = dynamic(() => import("./image"), {
  ssr: false,
});

export default function Page() {
  return (
    <div className="min-h-screen text-slate-900 antialiased" style={{display:'flex',width:'100vw',flexDirection:'column',alignItems:'center'}}>
      <Header />
          <h1 style={{fontSize:'2em',fontWeight:'bold'}}>Our Turbine</h1>
          <p style={{margin:'0 20px'}}>Proven mid-size turbine design for a wide range of applications. Our wind turbines are cost-effective, because they have a world-leading ratio of energy output to turbine weight, and they eliminate the need for power electronics.</p>
      <Turbine3D_R3F />
    </div>
  );
}
