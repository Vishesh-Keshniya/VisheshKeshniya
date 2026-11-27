import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { ArrowDown, ArrowUpRight, ArrowRight, Download, MapPin, Mail, Github, Linkedin, Instagram, Code2, Layers3, GraduationCap, BriefcaseBusiness, Sparkles, X, CheckCircle2, AlertCircle, Send, ExternalLink } from "lucide-react";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import Lightbox from "./components/Lightbox";
import { personal } from "./data/personal";
import { projects } from "./data/projects";
import { experience, education, skills } from "./data/experience";
import { certificates, gallery } from "./data/gallery";
import { brand } from "./data/brand";

const reveal = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}} };
function App() {
  const reduceMotion = useReducedMotion();
  const [loading,setLoading] = useState(true);
  const [lightbox,setLightbox] = useState(null);
  const [project,setProject] = useState(null);
  const [form,setForm] = useState({from_name:"",reply_to:"",subject:"",message:""});
  const [sending,setSending] = useState(false);
  const [notice,setNotice] = useState(null);
  const [scroll,setScroll] = useState(0);
  const emailReady = Boolean(import.meta.env.VITE_EMAILJS_SERVICE_ID && import.meta.env.VITE_EMAILJS_TEMPLATE_ID && import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false), reduceMotion?100:900); return ()=>clearTimeout(t); },[reduceMotion]);
  useEffect(()=>{ const fn=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setScroll(max>0?window.scrollY/max:0)};window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn);},[]);
  useEffect(()=>{ if(!lightbox && !project) return; const onKey=e=>{if(e.key==="Escape"){setLightbox(null);setProject(null)} if(lightbox && e.key==="ArrowRight")setLightbox(i=>({...i,index:(i.index+1)%i.items.length})); if(lightbox && e.key==="ArrowLeft")setLightbox(i=>({...i,index:(i.index-1+i.items.length)%i.items.length}));};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey);},[lightbox,project]);
  const openGallery=(items,index)=>setLightbox({items,index});
  
const submit = async (e) => {
  e.preventDefault();
  setNotice(null);

  if (
    !form.from_name.trim() ||
    !form.reply_to.trim() ||
    !form.subject.trim() ||
    !form.message.trim()
  ) {
    setNotice({ type: "error", text: "Please complete every field." });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.reply_to)) {
    setNotice({ type: "error", text: "Please enter a valid email address." });
    return;
  }

  if (!emailReady) {
    setNotice({
      type: "error",
      text: "EmailJS configuration is missing."
    });
    return;
  }

  setSending(true);

  try {
    const response = await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.from_name,
        reply_to: form.reply_to,
        subject: form.subject,
        message: form.message
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      }
    );

    console.log("EmailJS Success:", response);

    setNotice({
      type: "success",
      text: "Your message has been sent successfully!"
    });

    setForm({
      from_name: "",
      reply_to: "",
      subject: "",
      message: ""
    });

  } catch (err) {
    console.error("EmailJS Status:", err.status);
    console.error("EmailJS Error Details:", err.text);
    console.error("Full Error:", err);

    setNotice({
      type: "error",
      text: err.text || "Message could not be sent."
    });

  } finally {
    setSending(false);
  }
};

  const mailto=`mailto:${personal.email}?subject=${encodeURIComponent(form.subject||"Portfolio enquiry")}&body=${encodeURIComponent(`Name: ${form.from_name}\nEmail: ${form.reply_to}\n\n${form.message}`)}`;
  return <>
    <AnimatePresence>{loading&&<motion.div className="loader" initial={{opacity:1}} exit={{opacity:0}}><div className="loader-mark">VK<span>.</span></div><div className="loader-line"><i/></div><small>DESIGNING THE DETAILS</small></motion.div>}</AnimatePresence>
    <div className="scroll-progress" style={{transform:`scaleX(${scroll})`}}/>
    <Navbar/>
    <main>
      <section className="hero" id="home">
        <div className="hero-grain"/>
        <div className="hero-topline"><span>PORTFOLIO — 2026</span><span><i className="status-dot"/> AVAILABLE FOR OPPORTUNITIES</span></div>
        <div className="hero-layout">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial="hidden" animate="show" variants={reveal}>HELLO, I'M VISHESH KESHNIYA</motion.p>
            <motion.h1 initial="hidden" animate="show" variants={reveal} transition={{delay:.12}}><span>Building</span><br/><em>digital</em> experiences<br/>that <span className="outline-word">matter.</span></motion.h1>
            <motion.p className="hero-description" initial="hidden" animate="show" variants={reveal} transition={{delay:.24}}>{personal.intro}</motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="show" variants={reveal} transition={{delay:.36}}>
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-outline" href={personal.resume} download>Download resume <Download size={16}/></a>
            </motion.div>
            <div className="hero-socials">{personal.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight size={12}/></a>)}</div>
          </div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.88,rotate:5}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.1,delay:.2}}>
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="art-sculpture"><div className="sculpture-core">VK<span>.</span></div><div className="sculpture-ring"/></div>
            <span className="float-label label-code"><Code2 size={15}/> MERN STACK</span><span className="float-label label-design"><Sparkles size={15}/> CREATIVE THINKING</span>
            <span className="art-caption">DEVELOPMENT / DESIGN / DETAIL</span>
          </motion.div>
        </div>
        <div className="hero-bottom"><span><MapPin size={14}/> {personal.location}</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14}/></a><span>01 — 09</span></div>
      </section>

      <section className="intro-strip"><span>THE MINDSET</span><p>Thoughtful code. <em>Meaningful design.</em> Experiences made to connect.</p><span>SCROLL / DISCOVER</span></section>

      
<section className="section about-section" id="about">
  <div className="section-index">01 / ABOUT</div>

  <div className="about-grid">

    {/* Profile Image */}
    <div className="about-visual">
      <div className="portrait-placeholder">
        <img
          src="/1.jpeg"
          alt="Vishesh Keshniya"
          className="profile-photo"
        />

        <div className="portrait-overlay">
          <span>VISHESH KESHNIYA</span>
          <span>MERN STACK DEVELOPER</span>
        </div>
      </div>

      <div className="photo-note">
        A little about the person
        <br />
        behind the pixels.
      </div>
    </div>

    {/* About Content */}
    <div className="about-copy">

      <SectionHeading
        eyebrow="A DEVELOPER WITH A CREATIVE EDGE"
        title={<>Beyond the<br /><em>code.</em></>}
      />

      <p className="lead">
        {personal.about}
      </p>

      <div className="stat-row">

        <div className="stat-item">
          <strong>06</strong>
          <span>MONTHS INTERNSHIP</span>
        </div>

        <div className="stat-item">
          <strong>MCA</strong>
          <span>POSTGRADUATE</span>
        </div>

        <div className="stat-item">
          <strong>MERN</strong>
          <span>CORE STACK</span>
        </div>

      </div>

      <div className="about-foot">
        <span>
          <MapPin size={15} />
          Based in Indore, India
        </span>

        <span>
          <i className="status-dot" />
          {personal.status}
        </span>
      </div>

    </div>
  </div>
</section>


      <section className="section experience-section" id="experience"><div className="section-index">02 / JOURNEY</div><SectionHeading eyebrow="THE PATH SO FAR" title={<>Experience & <em>education.</em></>} description="A learning-led journey shaped by hands-on practice, curiosity and continuous growth."/>
        <div className="journey-columns"><div><div className="column-label"><BriefcaseBusiness size={17}/> EXPERIENCE</div>{experience.map((item,i)=><motion.article className="journey-card" key={item.company} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><div className="journey-number">{item.number}</div><div><span className="journey-period">{item.period} · {item.type}</span><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.description}</p></div></motion.article>)}</div>
        <div><div className="column-label"><GraduationCap size={18}/> EDUCATION</div>{education.map((item,i)=><motion.article className="education-card" key={item.short} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}}><span className="education-period">{item.period}</span><div className="education-short">{item.short}</div><h3>{item.degree}</h3><p>{item.institute}</p><strong>{item.score}</strong></motion.article>)}</div></div>
      </section>

      <section className="section skills-section" id="skills"><div className="section-index">03 / CAPABILITIES</div><SectionHeading eyebrow="TOOLS OF THE TRADE" title={<>My technical <em>arsenal.</em></>} description="A practical toolkit for shaping ideas into useful digital products."/>
        <div className="skills-grid">{skills.map((group,i)=><motion.div className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="show" viewport={{once:true}} transition={{delay:i*.08}}><span className="skill-count">0{i+1}</span><h3>{group.title}</h3><div className="skill-items">{group.items.map(item=><span key={item}>{item}</span>)}</div><div className="skill-decoration"><Layers3 size={24}/></div></motion.div>)}</div>
      </section>

      <section className="section projects-section" id="projects"><div className="section-index">04 / SELECTED WORK</div><div className="projects-heading"><SectionHeading eyebrow="A FEW THINGS I'VE BUILT" title={<>Selected <em>works.</em></>} description="A selection of projects exploring utility, interaction and thoughtful frontend experiences."/><span className="project-total">04<br/>PROJECTS</span></div>
        <div className="projects-grid">{projects.map(p=><ProjectCard key={p.number} project={p} onDetails={setProject}/>)}</div>
      </section>

      <section className="section certificates-section" id="certificates"><div className="section-index">05 / CONTINUOUS LEARNING</div><SectionHeading eyebrow="PROGRESS, NOT PERFECTION" title={<>Learning never <em>stops.</em></>} description="A space for credentials and milestones. Replace the placeholders with your verified certificates."/>
        <div className="certificate-grid">{certificates.map((c,i)=><button className="certificate-card" key={i} onClick={()=>openGallery(certificates,i)}><img src={c.image} alt={c.title} loading="lazy"/><div><span>0{i+1} / CERTIFICATE</span><h3>{c.title}</h3><p>{c.issuer} · {c.date}</p></div></button>)}</div>
      </section>

      <section className="section gallery-section" id="gallery"><div className="section-index">06 / OFF THE CLOCK</div><SectionHeading eyebrow="PERSONAL FRAMES" title={<>Life beyond the <em>screen.</em></>} description="A flexible visual journal. Swap these sample photographs for moments from your own camera roll."/>
        <div className="photo-grid">{gallery.map((g,i)=><button className={`photo-tile tile-${i+1}`} key={g.title} onClick={()=>openGallery(gallery,i)}><img src={g.image} alt={g.title} loading="lazy"/><span>{g.title} <ArrowUpRight size={16}/></span></button>)}</div>
      </section>

     
<section className="brand-section" id="brand">

  <div className="brand-top">
    <span>07 / CREATIVE VENTURE</span>
    <span>ANOTHER SIDE OF CREATIVITY</span>
  </div>

  <div className="brand-heading">
    <p>MORE THAN JUST CODE.</p>

    <h2>
      {brand.name.split(" ").map((w, i) => (
        <React.Fragment key={i}>{w} </React.Fragment>
      ))}
    </h2>

    <span className="brand-logo">
      <img src="/brand.png" alt="Clanra Brand Logo" />
    </span>
  </div>

  <div className="brand-body">
    <p>{brand.story}</p>
    <span>{brand.note}</span>
  </div>

  {/* BRAND IMAGES */}
  <div className="brand-gallery">
    {brand.images.map((img, i) => (
      <button
        key={img}
        onClick={() =>
          openGallery(
            brand.images.map((image, j) => ({
              image,
              title: `Campaign frame 0${j + 1}`
            })),
            i
          )
        }
      >
        <img
          src={img}
          alt={`Clanra clothing collection ${i + 1}`}
          loading="lazy"
        />
        <span>CAMPAIGN / 0{i + 1}</span>
      </button>
    ))}
  </div>

  {/* BRAND VIDEOS */}
  
{/* CLANRA AUTO VIDEO SHOWCASE */}
{brand.videos?.length > 0 && (
  <div className="brand-video-gallery">

    <div className="brand-video-heading">
      <span>CLANRA / VISUAL STORIES</span>
      <p>STYLE THAT SPEAKS.</p>
    </div>

    <div className="brand-video-grid">
      {brand.videos.map((video, i) => (
        <div className="brand-video-card" key={video}>
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />

          <div className="brand-video-overlay">
            <span>CLANRA / 0{i + 1}</span>
            <span>EXPLORE COLLECTION ↗</span>
          </div>
        </div>
      ))}
    </div>

  </div>
)}


  <div className="brand-bottom">
    <span>CONCEPT / IMAGE / EXPRESSION</span>
    <span>YOUR BRAND STORY STARTS HERE ↗</span>
  </div>

</section>


      <section className="contact-section" id="contact"><div className="section-index">08 / SAY HELLO</div><div className="contact-grid"><div className="contact-copy"><SectionHeading light eyebrow="HAVE A PROJECT IN MIND?" title={<>Let's create<br/>something <em>meaningful.</em></>} description="Have an opportunity, an idea or just want to connect? My inbox is open."/><a className="contact-email" href={`mailto:${personal.email}`}>{personal.email} <ArrowUpRight size={19}/></a><div className="contact-location"><MapPin size={16}/> {personal.location}</div><div className="contact-socials">{personal.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight size={14}/></a>)}</div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-row"><label>YOUR NAME<input value={form.from_name} onChange={e=>setForm({...form,from_name:e.target.value})} placeholder="Jane Smith" required/></label><label>EMAIL ADDRESS<input type="email" value={form.reply_to} onChange={e=>setForm({...form,reply_to:e.target.value})} placeholder="jane@email.com" required/></label></div><label>SUBJECT<input value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Let's work together" required/></label><label>YOUR MESSAGE<textarea rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about your idea..." required/></label>
          {notice&&<div className={`form-notice ${notice.type}`}><span>{notice.type==="success"?<CheckCircle2 size={17}/>:<AlertCircle size={17}/>} {notice.text}</span>{notice.type==="fallback"&&<a href={mailto}>Open email app <ArrowUpRight size={14}/></a>}</div>}
          <button className="button button-sage submit-button" type="submit" disabled={sending}>{sending?"Sending...":"Send message"} <Send size={16}/></button>
          {!emailReady&&<small className="form-hint">EmailJS setup required to send directly. A mail app fallback will be available until configured.</small>}
        </form></div><div className="contact-bottom"><a href={personal.resume} download><Download size={15}/> DOWNLOAD RESUME</a><span>DESIGNED & BUILT WITH INTENTION · 2026</span><a href="#home">BACK TO TOP ↑</a></div>
      </section>
    </main>
    <footer className="footer"><span>VK<span className="sage-dot">.</span></span><p>Building digital experiences that make an impact.</p><small>© 2026 VISHESH KESHNIYA</small></footer>

    {lightbox&&<Lightbox items={lightbox.items} index={lightbox.index} setIndex={index=>setLightbox({...lightbox,index})} onClose={()=>setLightbox(null)}/>}
    <AnimatePresence>{project&&<motion.div className="project-modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setProject(null)}><motion.div className="project-modal" initial={{y:30,scale:.97}} animate={{y:0,scale:1}} exit={{y:20,scale:.98}} onClick={e=>e.stopPropagation()}><button className="modal-close icon-button" onClick={()=>setProject(null)} aria-label="Close project details"><X/></button><img src={project.image} alt={`${project.title} preview`}/><div className="modal-copy"><span className="eyebrow">{project.number} / {project.category}</span><h2>{project.title}</h2><p>{project.description}</p><div className="tag-list">{project.tech.map(t=><span key={t}>{t}</span>)}</div>{project.live&&<a className="button button-dark" href={project.live} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={15}/></a>}</div></motion.div></motion.div>}</AnimatePresence>
  </>;
}
export default App;
