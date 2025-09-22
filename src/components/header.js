import Link from "next/link";
import Image from "next/image";
import styles from './header.module.css';
export default function Header() {
    return (
        <><section className={styles.first} style={{width:'100%',display:'flex',justifyContent:'space-between', marginBottom:'10px'}}>
                  <Image src="/top_left.png" width={168} height={74}/>
                  <Image src="/top_middle.jpg" height={100} width={400}/>
                  <Image src="/top_right.png" height={91} width={200}/>
                </section>
                <hr style={{marginBottom:'10px'}}/>
                <section className={styles.second} style={{width:'100%',display:'flex',justifyContent:'space-between'}}>
                    <Link href="/turbine" style={{margin:'10px'}}>Our Turbine</Link>
                  <p>
              <span style={{fontSize: '26pt', fontFamily: 'Arial,sans-serif', color: '#00447C'}}>Sync</span>
              <span style={{fontSize: '26pt', fontFamily: 'Arial,sans-serif', color: '#48A942'}}><i>Wind</i></span>
              </p>
                  <Link href="/contact" style={{marginRight:'20px'}}>About and Contact</Link>
                </section></>
    )
}