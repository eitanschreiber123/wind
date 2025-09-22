"use client"
import Link from "next/link";
import Image from "next/image";
import Header from '../../components/header'

export default function Page() {
  return (
    <div className="min-h-screen text-slate-900 antialiased" style={{display:'flex',width:'100vw',flexDirection:'column',alignItems:'center'}}>
      <Header />
          <h1 style={{fontSize:'2em',fontWeight:'bold'}}>Recycling</h1>
          <p>We have a reycling plant that speciclizes in recycling wind turbine blades using the following technologies</p>
          <ul style={{margin: '20px'}}>
            <li>
              <h1>Low-toxicity, solvent-based (mild chemical) fiber-recovery</h1>
              <Link href="https://www.discovermagazine.com/low-toxic-technique-could-help-recycle-wind-turbine-blades-47353">learn more</Link>
            </li>
            <li>
              <h1>High-throughput pyrolysis/upcycling</h1>
              <Link href="https://www.energy.gov/eere/wind/articles/carbon-rivers-makes-wind-turbine-blade-recycling-and-upcycling-reality-support">learn more</Link>
            </li>
          </ul>
          <p style={{margin:'0 20px'}}>Our plant combines these 2 technologies, first we dismantle the incoming blades and cut them into segments. We then seperate the segments into 2 streams. For sections where fiber length and integrity are highest and a high-value recycled fiberglass/thermoplastic feedstock is desired. We use WSU’s zinc-acetate + hot aqueous pressurized treatment to free fibers with relatively mild conditions.</p>
    </div>
  );
}
