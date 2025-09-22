import Link from "next/link";
import Image from "next/image";
import Header from '../../components/header'
export default function Contact() {
return (
<main className="min-h-screen text-slate-900 antialiased" style={{display:'flex',width:'100vw',flexDirection:'column',alignItems:'center'}}>
    <Header />
    <h1 style={{fontSize:'2em',fontWeight:'bold'}}>About us</h1>
    <p style={{margin:'0 20px'}}><b><span style={{fontSize:'11pt',fontFamily:'Arial,sans-serif',color:'#00447C'}}>Sync</span><i><span style={{fontSize: '11pt',fontFamily:'Arial,sans-serif',color:'#48A942'}}>Wind</span></i></b> is owned and operated by Geoff Henderson, a wind industry veteran and founder of Windflow Technology Ltd. Learn more about Geoff Henderson and his biography <Link href="https://www.windflow.co.nz/Geoff-Henderson.htm">here.</Link></p>
    <p style={{margin:'0 20px'}}>If you have an enquiry or a comment please feel free to send us a message to the email address below. We look forward to hearing from you!</p>
<h1 className="text-4xl font-bold mb-6">Contact Us</h1>
<p className="mb-4 text-slate-700">Let’s discuss your wind farm upgrade project.</p>
<form className="space-y-4">
<input type="text" placeholder="Name" className="w-full border px-4 py-2 rounded" />
<input type="email" placeholder="Email" className="w-full border px-4 py-2 rounded" />
<textarea placeholder="Message" rows={5} className="w-full border px-4 py-2 rounded" />
<button type="submit" className="px-6 py-3 bg-sky-600 text-white rounded-lg shadow">
Send
</button>
</form>
<p style={{marginTop: 0,marginBottom: 0,marginRight:30,marginLeft:10,textIndent:-1}}>
    <b>
    <span style={{fontSize:'11.0pt',fontFamily:'Arial,sans-serif',color: '#00447C'}}>
    Sync</span><span style={{fontSize:'11.0pt',fontFamily:'Arial,sans-serif',color:'#48A942'}}><i>Wind</i>
    </span>
    <span style={{fontFamily:'Arial,sans-serif',color:'#00447C'}}>
    <font style={{fontSize:'11pt'}}>Power</font></span><span style={{fontSize:'10.0pt',fontFamily:'Arial,sans-serif',color: '#00447C'}}> </span>
    <span style={{fontSize: '9pt',fontFamily: 'Arial,sans-serif',color: '#00447C'}}>Ltd</span></b></p>
    <p style={{marginTop: 7,marginBottom: 7,marginRight:30,marginLeft:10}}>
    <font face="Calibri">Geoff Henderson, Director<br/>
    Phone:  +39 338 448 8604 (Italy)<br/>
    Email: <a href="mailto:(Geoff@windflow.co.nz">Geoff@windflow.co.nz</a></font></p>
</main>
);
}