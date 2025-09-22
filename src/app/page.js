"use client"
import React, {useState} from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from '../components/header'

// Next.js + Tailwind CSS + client components
// Framer Motion, lucide-react etc can be added if needed.
const images = [
    "/first.png",
    "/new.png",
    "/trans.png",
    "/height.png",
    "/last.png"
  ];
export default function WindflowLanding() {
  const [currentIndex, setIndex] = useState(0);
  return (
    <div className="min-h-screen text-slate-900 antialiased" style={{display:'flex',width:'100vw',flexDirection:'column',alignItems:'center'}}>
      <Header />
      <div style={{backgroundImage: "url('/home_farm.jpg')",backgroundSize: "cover",backgroundPosition: "center",width:'100%',height:'300px',display:'flex',justifyContent:'center',alignItems:'center'}}>
        <p style={{fontSize:'2em',fontWeight:'bold',margin:'0 20px'}}>We 'Synchronise the Wind' directly into the grid.</p>
      </div>
      <h1 style={{fontSize:'2em',fontWeight:'bold',textAlign:'center'}}>Windflow, modernizing wind farms</h1>
      <p style={{fontSize:'2em',fontWeight:'bold',margin:'20px 0',textAlign:'center'}}>Upgrade wind farms, recycle the old, install the new.</p>
      <p style={{margin:'0 20px'}}>Windflow specializes in end-to-end wind farm modernization: we responsibly recycle retired turbine components, reclaim materials at scale, and replace aging turbines with modern, higher-yield models — lowering lifecycle costs while boosting output and sustainability.</p>
      <div className="p-4 bg-white rounded-lg shadow-lg" style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:'20px'}}>
        <strong style={{margin:'10px 50px'}}>Average output increase</strong>
        <p style={{fontWeight: 'bold', fontSize: '1.5em',margin:'10px 50px'}}>+20–40%</p>
      </div>
      <h1 style={{fontSize:'2em',fontWeight:'bold'}}>Our Process</h1>
      <div className="p-4 bg-white rounded-lg shadow-lg" style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:'20px'}}>
        <strong>End-to-end service</strong>
        <p style={{fontWeight: 'bold', fontSize: '1.5em',margin:'10px 50px'}}>Assessment → Recycling → Install → Follow-up</p>
      </div>
      
      <section className="flex flex-col items-center">
      <div className="flex items-center relative w-[750px] h-[500px] overflow-hidden">
        <button onClick={()=>setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}>
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Slider container */}
        <div className="w-[750px] h-[500px] overflow-hidden relative">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 750}px)`,
              width: `${images.length * 200}px`,
            }}
          >
            {images.map((src, i) => (
              <div key={i} className="w-[750px] h-[500px] flex-shrink-0 relative">
                <Image src={src} alt={`slide-${i}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <button onClick={()=>setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div style={{display: 'flex',flexDirection:'column',alignItems:'center'}}>
        {currentIndex == 1 ? <p style={{padding: '0 20px',width: '100vw',textAlign:'center'}}>2. we remove and recycle the turbines with our recycling partners, <Link href="/recycling">Learn more</Link>, then we replace them with our turbines</p>
        : currentIndex == 4 ? <p style={{padding: '0 20px',width: '100vw',textAlign:'center'}}>5. we add even more turbines like the ones from <Link href="https://o-innovations.com/">owind</Link> and <Link href="https://vortexbladeless.com/">Vortex</Link> that take up less space</p>
        : <p style={{padding: '0 20px',width: '100vw',textAlign:'center'}}>{currentIndex == 0 ? '1. we inspect the turbines and wind conditions and determine if our turbines would be a good fit' : currentIndex == 2 ? '3. we remove some turbines so that were taking up less space' : '4. we add smaller turbines in the middle so that were capturing more of available wind thus producing more energy while using less space'}</p>}
      <div className="flex mt-3">
        {images.map((_, d) => (
          <div
            key={d}
            onClick={() => setIndex(d)}
            style={{
              margin: "10px",
              borderRadius: "50px",
              backgroundColor: d === currentIndex ? "lightgray" : "black",
              width: "20px",
              height: "20px",
              cursor: "pointer",
            }}
          ></div>
        ))}
      </div>
      </div>
    </section>
      <h1 style={{fontSize:'2em',fontWeight:'bold'}}>Our Turbine</h1>
      <p style={{margin:'0 20px'}}>Proven mid-size turbine design for a wide range of applications. Our wind turbines are cost-effective, because they have a world-leading ratio of energy output to turbine weight, and they eliminate the need for power electronics.</p>
      <Link href="/turbine">Learn more</Link>
      <h1 style={{fontSize:'2em',fontWeight:'bold',textAlign:'center'}}>Does your wind farm need an upgrade</h1>
      <Link href="/contact">Work with us</Link>
    </div>
  );
}
