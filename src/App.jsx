import { useState } from 'react';
import { Heart, Sparkles, ArrowRight, ChevronLeft, ChevronRight, Menu, X, Gift, Stars } from 'lucide-react';

const pages = [
  { id: 'home', label: 'Welcome' },
  { id: 'sorry', label: 'My Apology' },
  { id: 'memories', label: 'Memories' },
  { id: 'question', label: 'One Question' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'newyear', label: 'New Year' },
  { id: 'forever', label: 'One Last Thing' },
];

const memories = [
  { src: '/photos/photo1.jpg', title: 'A moment I keep close', caption: 'Some memories never need a reason to make me smile.' },
  { src: '/photos/photo2.jpg', title: 'My favourite kind of happiness', caption: 'It is the little moments with you that mean the most.' },
  { src: '/photos/photo3.jpg', title: 'A memory, a thousand feelings', caption: 'I hope we make many more beautiful memories together.' },
];

function App() {
  const [page, setPage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ top: 50, left: 72 });
  const currentIndex = pages.findIndex(p => p.id === page);
  const go = (id) => { setPage(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const next = () => go(pages[Math.min(currentIndex + 1, pages.length - 1)].id);
  const previous = () => go(pages[Math.max(currentIndex - 1, 0)].id);
  const moveNoButton = () => {
    setNoCount(count => count + 1);
    setNoPosition({ top: 12 + Math.random() * 70, left: 8 + Math.random() * 82 });
  };

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="floating-hearts" aria-hidden="true">{Array.from({length: 13}, (_, i) => <span key={i} style={{'--i': i}}>♥</span>)}</div>
    <header className="topbar">
      <button className="brand" onClick={() => go('home')} aria-label="Go home"><span className="brand-icon"><Heart size={17} fill="currentColor"/></span> a little world <i>♡</i></button>
      <nav className="desktop-nav">{pages.map((p, i) => <button key={p.id} className={page === p.id ? 'nav-link active' : 'nav-link'} onClick={() => go(p.id)}><span className="nav-number">0{i + 1}</span>{p.label}</button>)}</nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <nav className="mobile-nav">{pages.map((p, i) => <button key={p.id} onClick={() => go(p.id)}>{`0${i+1}`}　{p.label}</button>)}</nav>}

    <main className="main-content" key={page}>
      {page === 'home' && <section className="hero page-enter">
        <div className="eyebrow"><Sparkles size={14}/> SHREYA TUCH BHARIYESSSS <Sparkles size={14}/></div>
        <div className="hero-heart"><Heart size={47} fill="currentColor" strokeWidth={1.2}/><span className="heart-glow"/></div>
        <p className="script-kicker">HE FKT MAZYA SHREYA SATHI MAZIII CUTU</p>
        <h1>I made a little<br/><em>world for you.</em></h1>
        <p className="hero-copy">Khup bolyche, khup sarya atvni ahet , ani khup jast sarya feeling Mla khush bgyche . Vel ghe,Shonyaaa.</p>
        <button className="primary-btn" onClick={() => go('sorry')}>Pudhee Bgh jrra <ArrowRight size={17}/></button>
        <div className="scroll-note"><span/> A LITTLE JOURNEY THROUGH MY HEART <span/></div>
      </section>}

      {page === 'sorry' && <section className="letter-layout page-enter">
        <div className="section-tag">01 / Manapasn naaaa</div>
        <p className="script-kicker"></p>
        <h2> Mla <em>sorry bolyche jyach tu lonch ghal hehehehe .</em></h2>
        <article className="letter-card">
          <div className="letter-top"><span>Maziiiiiii Shreyaaaaa ♡</span><Heart size={19} fill="currentColor"/></div>
          <p>Mla mhite mi tula trass dilay, tula khush nay thevl ahe sgl accepted pn prem krto na ani sorry na shreyaaa</p>
          <p>Mla mhite tu ky vichar krtes ani tuz pn valid ahe shreya mi kami padtoy, Philya six month nanter mi change zalo je mi chukich kel khup</p>
          <p>Pn mazyasathi khup matter krtes tuuuu . I miss you so much, Apn first time bhetlelo baher 30 june la apn hug kelel mla ti smell ajun atvte shreya, mi nay bghu shkt tula koanachya jvl <em></em></p>
          <p className="letter-sign">Manapasn <br/><span>Tuz bal ♡</span></p>
          <div className="letter-stamp">♡</div>
        </article>
        <p className="small-note"> ♡</p>
        <button className="primary-btn" onClick={() => go('memories')}>A few memories <ArrowRight size={17}/></button>
      </section>}

      {page === 'memories' && <section className="memories-section page-enter">
        <div className="section-tag">02 Bhari valya atvniiiii </div><p className="script-icker">Our chostushi gallery</p>
        <h2>Evddh sunder couple first time bgitlay <br/><em></em></h2>
        <p className="section-copy">Kon jast cute aheeeeeeee,Mi naa nahi g maz bal ahe sunder</p>
        <div className="memory-grid">{memories.map((m, i) => <article className={`memory-card memory-${i+1}`} key={m.src}>
          <div className="photo-frame"><img src={m.src} alt={`Your memory ${i+1}`} onError={e => {e.currentTarget.style.display='none'; e.currentTarget.nextSibling.style.display='flex';}}/><div className="photo-placeholder"><Heart size={28}/><span>Add photo {i+1}</span><small>public/photos/photo{i+1}.jpg</small></div><span className="photo-count">0{i+1}</span></div>
          <h3>{m.title}</h3><p></p>
        </article>)}</div>
        <div className="memory-footer"><span></span><button className="text-btn" onClick={() => go('question')}>One little question <ArrowRight size={16}/></button></div>
      </section>}

      {page === 'question' && <section className="question-section page-enter">
        <div className="section-tag">03 / BE HONEST… BUT BE CUTE</div><div className="question-orbit"><Heart size={42} fill="currentColor"/><span>♡</span></div>
        {!yesClicked ? <><p className="script-kicker">Ek vicharuu</p><h2>Prem krtes na mazyavrr<br/><em>?</em></h2><p className="section-copy"></p>
          <div className="answer-stage">
            <button className="yes-btn" onClick={() => setYesClicked(true)}>YES, of course! <Heart size={17} fill="currentColor"/></button>
            <button
              className="no-btn runaway-no"
              style={{ top: `${noPosition.top}%`, left: `${noPosition.left}%` }}
              onPointerEnter={moveNoButton}
              onTouchStart={(event) => { event.preventDefault(); moveNoButton(); }}
              onClick={(event) => { event.preventDefault(); moveNoButton(); }}
              aria-label="No button that playfully runs away"
            >
              {noCount === 0 ? 'No 🙈' : 'Hehe, Pkdd! 😂'}
            </button>
          </div>
          <p className="tiny-hint">{noCount === 0 ? 'Psst… try catching the No button 🙃' : 'Too slow! That button is shy. 😂'} </p>
        </> : <div className="yes-reveal"><div className="celebration-heart"><Heart size={62} fill="currentColor"/></div><p className="script-kicker">You just made my day</p><h2>My heart is<br/><em>doing cartwheels!</em></h2><div className="reveal-note">Thank you for being you. I don't expect every day to be perfect, but I hope we keep choosing kindness, honesty, and each other. You are very special to me. ♡</div><button className="primary-btn" onClick={() => go('birthday')}>More surprises <Sparkles size={17}/></button></div>}
      </section>}

      {page === 'birthday' && <section className="celebration-section birthday page-enter">
        <div className="section-tag">04 / A DAY AS SPECIAL AS YOU</div><div className="cake-emoji">🎂</div><p className="script-kicker">Chotus celebration</p><h2>Happy <em>Birthday Bal!</em></h2>
        <p className="celebration-lead">To the girl who makes ordinary days feel a little more magical.</p>
        <div className="birthday-card"><div className="confetti-line">✦　♡　✧　♡　✦</div><p>He vrsh tula nay radtana bgych mla, tabbet houdet,khush rahudet, dreams coming true, ani hya jagatl sgl prem bhetudet tulaa.</p><p>Keep shining in your own beautiful way. The world is lucky to have you — and I feel lucky to have you.</p><div className="birthday-sign">Happy Birthday, Cutu. <span>♡</span></div></div>
        <p className="tiny-hint">P.S. You deserve all the happinesss . And an extra chocolate.ani thoduss moth ho re mla mar khyla lavnaresssssss khi na khi bnd krt bstessssssssss pn cute vatt sgl 🍰</p>
        <button className="primary-btn" onClick={() => go('newyear')}> <ArrowRight size={17}/></button>
      </section>}

      {page === 'newyear' && <section className="newyear-section page-enter">
        <div className="section-tag">05 / A NEW CHAPTER</div><div className="star-burst"><Stars size={48}/></div><p className="script-kicker">A wish for the year ahead</p><h2>New year,<br/><em>same favourite you.</em></h2>
        <div className="newyear-card"><span className="year-label">A LITTLE WISH FOR US</span><p>navin yr hya vrshi kami bhandycha ani grow krycha sobttt jaam mst job lagudet plzz plzzzzzzzzzzzzzzzzzzzzzzzzzzz ani tuzyasathi khup sare kapde gheudet kambre chya khali pn smjl kaaaa lahanpan pasn avdtes ani ajun avdtesch yr change zale degreee tri same mulgiiii first pasn Lukcy ahe pn mich vait ahe </p><p>Mla pn mhite tu mla khup jast prem krshil mst mst krshil sgl</p><p className="newyear-highlight">Here's to new beginnings, little adventures, and beautiful moments — with you. ♡</p><div className="signature">With love, always.</div></div>
        <button className="primary-btn" onClick={() => go('forever')}>One last message <ArrowRight size={17}/></button>
      </section>}

      {page === 'forever' && <section className="final-section page-enter">
        <div className="section-tag">06 / UNTIL THE NEXT CHAPTER</div><div className="final-heart"><Heart size={54} fill="currentColor"/></div><p className="script-kicker">Before you go…</p><h2>You are my<br/><em>favourite feeling.</em></h2>
        <div className="final-message"><p>Whatever happens, Mla tuzyapasn dur nahi kru shkt koniiiiiiiiiiiiiii smjllll.</p><p>Thank you for being part of my story. I hope I get to be part of many more of yours.</p><strong>Always cheering for you. ♡</strong></div>
        <button className="outline-btn" onClick={() => {setYesClicked(false);setNoCount(0);go('home');}}>Read it all again <Heart size={16}/></button>
        <div className="end-note">MADE WITH LOVE, JUST FOR YOU ✦</div>
      </section>}
    </main>

    <footer className="page-footer"><button onClick={previous} disabled={currentIndex === 0}><ChevronLeft size={16}/> Previous</button><div className="progress-dots">{pages.map((p, i) => <button key={p.id} aria-label={`Go to ${p.label}`} onClick={() => go(p.id)} className={page === p.id ? 'dot current' : 'dot'}/>)}</div><button onClick={next} disabled={currentIndex === pages.length - 1}>Next <ChevronRight size={16}/></button></footer>
    <div className="footer-credit">A LITTLE WORLD MADE WITH <Heart size={11} fill="currentColor"/> LOVE</div>
  </div>;
}

export default App;
