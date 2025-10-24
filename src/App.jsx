import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './index.css';
import useHoldVisible from './lib/useHoldVisible.js';

const YOU = "Rafif Rizqi Ramadhan";
const HER = "Audreyelle Febyari";
const PASS = "250825";
const CLUE_TEXT = "It all started on a special date only we’ll never forget 💗";

const HERO_LIST = [
  "https://i.imgur.com/5u9So6l.jpeg",
  "https://i.imgur.com/2skJspo.jpeg",
  "https://i.imgur.com/BGEfUoY.jpeg",
  "https://i.imgur.com/DsPtjTe.jpeg",
  "https://i.imgur.com/MlqrHvl.jpeg",
  "https://i.imgur.com/mpZIhZd.jpeg",
  "https://i.imgur.com/eYr9Yaj.jpeg",
  "https://i.imgur.com/xSN9ITV.jpeg",
];

const STORY = [
  { title:"Gym", img:"https://i.imgur.com/xh9pbX2.jpeg", text:"We’d worked out together before, but this time felt different. We weren’t just friends anymore—we were something more. It felt right doing the same thing with a whole new meaning." },
  { title:"Photobooth", img:"https://i.imgur.com/YBS4zFK.jpeg", text:"We were out with friends at a Harry Potter-themed café and found a photobooth. It was our first time taking photos there — we were shy but couldn’t stop smiling." },
  { title:"Date Night", img:"https://i.imgur.com/PecE2QL.jpeg", text:"After hunting fabrics at a workshop, we went to Nerd Lab. The food was great, the drinks were perfect, and the vibes felt just right. Our favorite: coto Makassar." },
  { title:"First Mall in Jakarta", img:"https://i.imgur.com/h2NDvPa.jpeg", text:"Coming back from Bandung, our travel stopped at Central Park. Since we’d be apart soon, we spent time together at OH SOME, looked at cute things, and fought the claw machine—we finally won and named the plush MOMO." },
  { title:"Last Picture Before LDR", img:"https://i.imgur.com/wjwgEN3.jpeg", text:"You took me to the airport and stayed from morning till my delayed flight. We ate at Soekarno-Hatta and tried to smile through goodbye. That photo was our last one before LDR." },
];

const GALLERY = [
  "https://imgur.com/yBSK6Rc.jpg","https://imgur.com/XOamrYs.jpg","https://imgur.com/Q7NYpLy.jpg","https://imgur.com/vsQyZns.jpg","https://imgur.com/YbpF040.jpg","https://imgur.com/9PLvvWi.jpg","https://imgur.com/wOnxeyr.jpg","https://imgur.com/oTmEJLL.jpg","https://imgur.com/BGwQxCr.jpg","https://imgur.com/fzxKjFx.jpg","https://imgur.com/YLTe86U.jpg","https://imgur.com/chk45ZS.jpg","https://imgur.com/PGZVkRU.jpg","https://imgur.com/qotKlax.jpg","https://imgur.com/PQdXkfW.jpg",
];

const SPOTIFY = "https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator";

function useInterval(cb, delay){
  const ref = useRef(cb);
  useEffect(()=>{ ref.current = cb }, [cb]);
  useEffect(()=>{
    if(delay==null) return;
    const id = setInterval(()=>ref.current && ref.current(), delay);
    return ()=>clearInterval(id);
  }, [delay]);
}

function LockScreen({ onUnlock }){
  const [digits,setDigits] = useState([]);
  const clue = useHoldVisible(1000);
  const push = (d)=>{
    if(digits.length>=PASS.length) return;
    const next=[...digits, d];
    setDigits(next);
    if(next.join('')===PASS) onUnlock();
  };
  const reset=()=>setDigits([]);
  return (
    <div className="slide center bg-gradient-to-b from-pink-100 to-pink-200">
      <div className="bg-white/85 border border-pink-100 rounded-3xl p-6 w-[min(92vw,420px)] shadow-soft">
        <div className="flex items-center justify-center mb-2 select-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200 cursor-pointer"
            onMouseDown={clue.start} onMouseUp={clue.end} onMouseLeave={clue.end}
            onTouchStart={clue.start} onTouchEnd={clue.end} onTouchCancel={clue.end}>
            <span>❤️</span><span>🔑</span>
          </div>
        </div>
        {clue.visible && <div className="text-center text-pink-700 mb-2 fade-in">{CLUE_TEXT}</div>}
        <h2 className="text-2xl font-bold text-center text-pink-900 mb-1">Private Page</h2>
        <p className="text-center text-pink-800/70 mb-3">Enter password to open this page.</p>
        <div className="flex justify-center gap-2 mb-4">
          {Array.from({length: PASS.length}).map((_,i)=>(
            <span key={i} className={`h-3 w-3 rounded-full ${i<digits.length?'bg-pink-500':'bg-pink-200'}`} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[1,2,3,4,5,6,7,8,9,'reset',0,'.'].map((k,i)=>(
            <button key={i}
              onClick={()=> (k==='reset'? reset(): (k!=='.' && push(k)))}
              className={`py-3 rounded-xl text-white font-semibold shadow-soft ${k==='reset'?'bg-pink-200 text-pink-800':'bg-pink-500 hover:bg-pink-600'}`}>
              {k==='reset'?'Reset':k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TopAloEgg(){
  const egg = useHoldVisible(1000);
  return (
    <div className="fixed left-4 top-4 z-40">
      <button
        onMouseDown={egg.start} onMouseUp={egg.end} onMouseLeave={egg.end}
        onTouchStart={egg.start} onTouchEnd={egg.end} onTouchCancel={egg.end}
        className="px-4 py-2 bg-pink-600 text-white rounded-full shadow-soft">
        alooo cantikk
      </button>
      {egg.visible && (
        <div className="mt-2 bg-white/90 text-pink-800 rounded-full px-4 py-2 shadow-soft fade-in">
          ILOVEYOUU CANTIKK
        </div>
      )}
    </div>
  );
}

function useHeroIndex(){
  const [i,setI] = useState(0);
  useEffect(()=>{ const id=setInterval(()=>setI(v=>(v+1)%HERO_LIST.length),3000); return ()=>clearInterval(id); },[]);
  return i;
}

function HeroSlide(){
  const i = useHeroIndex();
  return (
    <div className="slide grid md:grid-cols-2 items-center gap-8 px-6 md:px-14">
      <div>
        <div className="inline-flex items-center gap-2 text-sm text-pink-700/70 mb-3">
          <span>Since March 2025</span>
          <span>Officially since 25/08/2025</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-900 leading-tight">
          {YOU} &amp; {HER}
        </h1>
        <p className="mt-4 text-pink-900/80 max-w-xl">
          A small place to keep our footprints, photos, stories and all the simple things that make us choose each other day after day.
        </p>
        <p className="mt-6 text-pink-900/70 text-sm">
          Made with <span className="text-pink-600">❤️</span> by {YOU} for {HER}
        </p>
      </div>
      <div className="w-full center">
        <div className="bg-white/85 rounded-2xl shadow-soft p-2 border border-pink-100">
          <img src={HERO_LIST[i]} alt="us" className="max-h-[60vh] w-auto object-contain rounded-xl"/>
        </div>
      </div>
    </div>
  );
}

function StorySlide({ onOpen }){
  return (
    <div className="slide px-6 md:px-14 overflow-y-auto">
      <h2 className="text-3xl font-bold text-pink-900 mt-8 mb-6">Our Story</h2>
      <div className="grid md:grid-cols-2 gap-6 pb-10">
        {STORY.map((s,idx)=>(
          <button key={idx} onClick={()=>onOpen(s)} className="text-left bg-white/85 rounded-2xl p-4 shadow-soft hover:shadow-xl transition border border-pink-100">
            <div className="flex gap-4 items-start">
              <img src={s.img} alt="" className="h-28 w-28 object-cover rounded-xl"/>
              <div>
                <h3 className="text-pink-800 font-semibold text-xl">{s.title}</h3>
                <p className="text-pink-900/80 mt-1">{s.text}</p>
                <span className="text-xs text-pink-500 mt-2 inline-block">Tap to open</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StoryModal({ open, onClose, data }){
  if(!open || !data) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-3xl w-full p-4" onClick={e=>e.stopPropagation()}>
        <img src={data.img} alt="" className="w-full max-h-[70vh] object-contain rounded-xl bg-pink-50"/>
        <h4 className="mt-3 text-xl font-semibold text-pink-800">{data.title}</h4>
        <p className="text-pink-900/80 mt-1">{data.text}</p>
        <div className="text-right mt-3">
          <button className="px-4 py-2 rounded-full bg-pink-500 text-white" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function GallerySlide(){
  const LOOP = useMemo(()=>[...GALLERY, ...GALLERY], []);
  return (
    <div className="slide relative center overflow-hidden px-6">
      <div className="w-[92vw] max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-rose-600 mb-6">Gallery</h2>
        <div className="relative center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none mask-edges"></div>
          <motion.div
            className="flex gap-8"
            animate={{ x: ["0%","-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          >
            {LOOP.map((src,i)=>(
              <img key={i} src={src} alt="" className="h-[300px] md:h-[360px] w-auto object-contain bg-white/70 rounded-2xl shadow-lg shrink-0"/>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MusicSlide({ audioRef, playing, toggle }){
  return (
    <div className="slide center px-6">
      <div className="w-[92vw] max-w-3xl">
        <h2 className="text-3xl font-bold text-pink-900 mb-6">Music</h2>
        <div className="bg-white/80 rounded-2xl overflow-hidden shadow-soft border border-pink-100">
          <iframe title="Spotify" style={{borderRadius:"12px"}} src={SPOTIFY}
            width="100%" height="420" frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
        </div>
      </div>
      <button onClick={toggle} className="fixed left-4 bottom-4 z-40 bg-pink-500 text-white rounded-full px-4 py-2 shadow-soft hover:bg-pink-600">
        {playing? "Pause" : "Play"}
      </button>
      <audio ref={audioRef} src="/song.mp3" preload="auto" />
    </div>
  );
}

function PetalsOverlay({ active, count=80 }){
  if(!active) return null;
  const items = Array.from({length:count}).map((_,i)=>({
    left: Math.random()*100,
    delay: Math.random()*1.5,
    duration: 5 + Math.random()*4,
    size: 12 + Math.round(Math.random()*12),
    key: i+"-"+Math.random().toString(36).slice(2)
  }));
  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {items.map(p=>(
        <div key={p.key} className="petal" style={{
          left: p.left+"%",
          width: p.size+"px",
          height: (p.size-2)+"px",
          animationDelay: f"{p.delay}s" if False else str(p.delay)+"s",
          animationDuration: str(p.duration)+"s"
        }}/>
      ))}
    </div>
  );
}

function AnniversarySlide(){
  const ann = useHoldVisible(1000);
  return (
    <div className="slide center px-6">
      <div className="w-[92vw] max-w-3xl min-h-[60vh] bg-white/85 rounded-2xl p-8 shadow-soft text-center border border-pink-100 relative overflow-hidden">
        <h3 className="text-3xl font-semibold text-pink-800">Happy Anniversary, sayang</h3>
        <p className="text-pink-900/70 mt-2">Press & hold the hearts to reveal.</p>
        <button
          onMouseDown={ann.start} onMouseUp={ann.end} onMouseLeave={ann.end}
          onTouchStart={ann.start} onTouchEnd={ann.end} onTouchCancel={ann.end}
          className="mt-6 px-4 py-2 rounded-full bg-pink-500 text-white shadow-soft">
          {"❤️".repeat(15)}
        </button>
        {ann.visible && (
          <div className="absolute inset-0 z-40 bg-white/60 center rounded-2xl fade-in">
            <div className="max-w-2xl px-6 text-pink-900 text-lg md:text-xl font-medium">
              Happy anniversary sayang, aku mau ucapin terimakasih buat semua yang sudah kita lewati. Aku happy banget sama kamu. Semoga kita selalu bareng, makin ngerti, makin kompak, dan saling jaga kepercayaan. I LOVE YOU SO MUCH!!
            </div>
          </div>
        )}
        <PetalsOverlay active={ann.visible} />
      </div>
    </div>
  );
}

export default function App(){
  const [unlocked,setUnlocked] = useState(false);
  const [idx,setIdx] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [modal,setModal] = useState(null);
  const audioRef = useRef(null);

  const onUnlock = async ()=>{
    setUnlocked(true);
    try { await audioRef.current?.play(); setPlaying(true); } catch {}
  };
  const toggle = async ()=>{
    if(!audioRef.current) return;
    if(audioRef.current.paused){ await audioRef.current.play(); setPlaying(true); }
    else { audioRef.current.pause(); setPlaying(false); }
  };

  const [startX,setStartX] = useState(0);
  const [dx,setDx] = useState(0);
  const onTouchStart = (e)=> setStartX(e.touches[0].clientX);
  const onTouchMove  = (e)=> setDx(e.touches[0].clientX - startX);
  const onTouchEnd   = ()=>{
    if(Math.abs(dx) > 50){
      setIdx(i => (dx < 0 ? Math.min(i+1, 4) : Math.max(i-1, 0)));
    }
    setDx(0);
  };

  const [fade, setFade] = useState(false);
  useEffect(()=>{
    setFade(true);
    const t = setTimeout(()=>setFade(false), 600);
    return ()=>clearTimeout(t);
  }, [idx]);

  useEffect(()=>{
    const h = (e)=>{
      if(e.key==='ArrowRight') setIdx(i=>Math.min(i+1,4));
      if(e.key==='ArrowLeft') setIdx(i=>Math.max(i-1,0));
    };
    window.addEventListener('keydown', h);
    return ()=>window.removeEventListener('keydown', h);
  },[]);

  return (
    <div className="slider-viewport" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      {!unlocked && <LockScreen onUnlock={onUnlock} />}
      {unlocked && idx===0 && <TopAloEgg />}

      <div className="slider-track" style={{ transform:`translateX(calc(-${idx*100}vw + ${dx}px))` }}>
        <HeroSlide />
        <StorySlide onOpen={(s)=>setModal(s)} />
        <GallerySlide />
        <MusicSlide audioRef={audioRef} playing={playing} toggle={toggle} />
        <AnniversarySlide />
      </div>

      {fade && <div className="pointer-events-none absolute inset-0 bg-black/5 fade-overlay-enter"></div>}

      <StoryModal open={!!modal} data={modal} onClose={()=>setModal(null)} />

      <div className="absolute bottom-4 left-0 right-0 center gap-2">
        {Array.from({length:5}).map((_,i)=>(
          <button key={i} onClick={()=>setIdx(i)} className={`h-2.5 w-2.5 rounded-full ${i===idx?'bg-pink-500':'bg-pink-300'}`} />
        ))}
      </div>
    </div>
  );
}
