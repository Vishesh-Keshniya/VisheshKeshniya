import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [["About","about"],["Experience","experience"],["Skills","skills"],["Projects","projects"],["Certificates","certificates"],["Gallery","gallery"],["Contact","contact"]];
export default function Navbar() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("home");
  const go = id => { setActive(id); setOpen(false); document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); };
  return <header className="navbar"><button className="brand-mark" onClick={()=>go("home")} aria-label="Go to home">VK<span>.</span></button>
    <nav className={open ? "nav-links open" : "nav-links"}>{links.map(([label,id])=><button key={id} className={active===id?"active":""} onClick={()=>go(id)}>{label}</button>)}</nav>
    <button className="nav-cta" onClick={()=>go("contact")}>Let's talk <ArrowUpRight size={15}/></button>
    <button className="menu-toggle icon-button" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </header>;
}
