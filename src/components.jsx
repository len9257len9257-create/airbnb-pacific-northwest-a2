import React, {useState, useEffect, useRef} from 'react'
import {siAirbnb} from 'simple-icons'
import {ArrowLeft, ArrowUp, ArrowUpDown, ChevronDown, ChevronRight, ChevronLeft, Heart, Search, Star,
  LayoutGrid, TreePine, House, Waves, Trees, MountainSnow, Shapes, X, Grid3X3,
  Wifi, CarFront, Utensils, Flame, Coffee, DoorOpen, BedDouble, Bath, UsersRound, MapPin, KeyRound} from 'lucide-react'
import {categories, sorts, photo, photoAlt} from './stays'

const categoryIcons=[LayoutGrid,TreePine,Waves,Trees,House,Shapes,MountainSnow]

export function SaveButton({saved=false,disabled=false,onToggle,overPhoto=false,name='stay',wide=false}){
  const label=saved?'Saved':'Save'
  return <button type="button" className={['save',overPhoto?'over':'',wide?'wide':'',saved?'on':''].join(' ')}
    aria-label={wide?(saved?'Remove '+name+' from wishlist':'Save '+name+' to wishlist'):(saved?'Unsave ':'Save ')+name} aria-pressed={saved} disabled={disabled} onClick={onToggle}>
    <Heart size={overPhoto?25:19} strokeWidth={overPhoto?1.8:2}/>
    {!overPhoto&&<span>{wide?(saved?'Saved to wishlist':'Save to wishlist'):label}</span>}
  </button>
}

export function Header({detail=false,back='/',query='',onSearch,savedOnly=false,onSaved,count=0}){
  const [value,setValue]=useState(query)
  useEffect(()=>setValue(query),[query])
  return <header className="header" id="top"><div className="wrap headrow">
    <a className="brand" href="/" aria-label="Airbnb home"><svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d={siAirbnb.path}/></svg><span>airbnb</span></a>
    {detail?<a className="back" href={back}><ArrowLeft size={18}/><span>Back to stays</span></a>:
      <form className="search" role="search" onSubmit={e=>{e.preventDefault();onSearch(value.trim())}}>
        <MapPin size={19}/><input aria-label="Search destinations" placeholder="Search destinations" value={value}
        onChange={e=>setValue(e.target.value)} maxLength={65}/>
        {value&&<button type="button" aria-label="Clear search" onClick={()=>{setValue('');onSearch('')}}><X size={17}/></button>}
        <button className="go" aria-label="Search" type="submit"><Search size={18} strokeWidth={2.4}/></button>
      </form>}
    <button className={'saved-filter'+(savedOnly?' active':'')} aria-pressed={savedOnly} onClick={onSaved}>
      <Heart size={19} fill={savedOnly?'currentColor':'none'}/><span>Wishlist{count?' ('+count+')':''}</span>
    </button>
  </div></header>
}

export function CategoryBar({selected=categories[0],onSelect}){
  return <nav className="cats wrap" aria-label="Stay categories">{categories.map((c,i)=>{
    const Icon=categoryIcons[i]
    return <button key={c} aria-pressed={selected===c} onClick={()=>onSelect(c)}><Icon size={26} strokeWidth={1.65}/><span>{c}</span></button>
  })}</nav>
}

export function ResultsBar({title='Stays in the Pacific Northwest',total=12,sort=sorts[0],onSort}){
  return <div className="results wrap"><h1 aria-live="polite">{title}</h1>
    <div className="order"><span className="total">{total+' '+(total===1?'stay':'stays')}</span>
    <label className={total<2?"sort inactive":"sort"}><ArrowUpDown size={16}/><span>{sort}</span><ChevronDown size={16}/>
      <select disabled={total<2} aria-label="Sort stays" value={sort} onChange={e=>onSort(e.target.value)}>{sorts.map(s=><option key={s}>{s}</option>)}</select>
    </label></div>
  </div>
}

export function EmptyState({savedOnly=false,onReset}){
  return <section className="empty wrap"><h2>{savedOnly?'No saved stays here':'No stays found'}</h2>
    <p>{savedOnly?'Select the heart on a stay to add it to your wishlist.':'Try a different city, state or type of stay.'}</p>
    <button className="outline" onClick={onReset}>Show all stays</button></section>
}

export function StayCard({stay,saved=false,onToggle,link}){
  const [index,setIndex]=useState(0)
  function flip(by){setIndex(i=>(i+by+stay.photos.length)%stay.photos.length)}
  return <article className="card">
    <div className="cover">
      <img alt={photoAlt[index]+' at '+stay.name} src={photo(stay.photos[index])}/>
      {Number(stay.rating)>=4.95&&<span className="badge">Guest favorite</span>}
      <SaveButton overPhoto name={stay.name} saved={saved} onToggle={onToggle}/>
      <button className="flip prev" aria-label="Previous photo" onClick={()=>flip(-1)}><ChevronLeft size={17}/></button>
      <button className="flip next" aria-label="Next photo" onClick={()=>flip(1)}><ChevronRight size={17}/></button>
      <div className="dots" aria-hidden="true">{stay.photos.map((id,i)=><i key={id} className={index===i?'current':''}/>)}</div>
    </div>
    <div className="cardline"><h2><a href={link||'/listing?id='+stay.id}>{stay.city+', '+stay.state}</a></h2>
      <span className="rating"><Star size={14} fill="currentColor"/><span>{stay.rating}</span></span>
    </div>
    <p className="sub">{stay.name}</p>
    <div className="rate"><strong>${stay.price}</strong><span> night</span></div>
  </article>
}

export function DetailTitle({stay,saved,onToggle}){
  return <div className="detail-title wrap"><div><h1>{stay.name}</h1><p className="location"><MapPin size={16}/><span>{stay.city+', '+stay.state+', United States'}</span></p></div>
    <SaveButton name={stay.name} saved={saved} onToggle={onToggle}/></div>
}

export function PhotoViewer({stay,start=0,onClose}){
  const [index,setIndex]=useState(start)
  const dialog=useRef(null)
  const n=stay.photos.length
  function flip(by){setIndex(i=>(i+by+n)%n)}
  useEffect(()=>{
    const el=dialog.current
    el.showModal()
    return ()=>el.close()
  },[])
  return <dialog aria-label="Photo viewer" className="viewer" ref={dialog} onCancel={onClose}
    onKeyDown={e=>{if(e.key==='ArrowLeft')flip(-1);if(e.key==='ArrowRight')flip(1)}}>
    <button className="close" onClick={onClose} aria-label="Close photos"><X/></button>
    <button className="prev" onClick={()=>flip(-1)} aria-label="Previous photo"><ChevronLeft/></button>
    <img alt={photoAlt[index]+' at '+stay.name} src={photo(stay.photos[index])}/>
    <button className="next" onClick={()=>flip(1)} aria-label="Next photo"><ChevronRight/></button>
    <p aria-live="polite">{index+1} / {n} · {photoAlt[index]}</p>
  </dialog>
}

export function PhotoGallery({stay}){
  const [index,setIndex]=useState(null)
  return <section aria-label="Stay photos" className="gallery wrap">
    {stay.photos.map((id,i)=><button className="pic" key={id} onClick={()=>setIndex(i)}>
      <img alt={photoAlt[i]+' at '+stay.name} src={photo(id)}/></button>)}
    <button className="allphotos outline" onClick={()=>setIndex(0)}><Grid3X3 size={16}/><span>Show all photos</span></button>
    {index!==null&&<PhotoViewer stay={stay} start={index} onClose={()=>setIndex(null)}/>}
  </section>
}

const amenities=[[Wifi,'Wifi'],[Utensils,'Kitchen'],[CarFront,'Free parking'],[Coffee,'Coffee maker'],[KeyRound,'Self check-in'],[Flame,'Heating']]
const kinds=['home','cabin','lake house','treehouse','tiny home','home','cabin']
export function StayInfo({stay}){
  const [open,setOpen]=useState(false)
  return <article className="info">
    <h2>{'Entire '+kinds[categories.indexOf(stay.category)]+' in '+stay.city}</h2>
    <div className="facts"><span><UsersRound/>{stay.guests} guests</span><span><BedDouble/>{stay.beds} bedroom{stay.beds>1?'s':''}</span><span><Bath/>1 bath</span></div>
    <div className="host"><div className="avatar">{stay.host[0]}</div><div><strong>Hosted by {stay.host}</strong><p className="sub">{Number(stay.rating)>=4.95?'Superhost · ':''}5 years hosting</p></div></div>
    <section className="about"><h2>About this place</h2><p>{stay.intro}</p>{open&&<p>{stay.more}</p>}
      <button className="more" aria-expanded={open} onClick={()=>setOpen(!open)}><span>{open?'Show less':'Show more'}</span><ChevronDown size={16}/></button>
    </section>
    <section className="offers"><h2>What this place offers</h2><div>{amenities.map(([Icon,name])=><span key={name}><Icon size={23} strokeWidth={1.6}/><span>{name}</span></span>)}</div></section>
  </article>
}

export function PriceCard({stay,saved=false,onToggle}){
  return <aside className="price"><div className="price-row"><div><strong>${stay.price}</strong><span> night</span></div>
    <div className="rating"><Star size={15} fill="currentColor"/><b>{stay.rating}</b><span> · {stay.reviews} reviews</span></div></div>
    <p>Nightly rate in USD, before taxes and fees.</p>
    <SaveButton wide name={stay.name} saved={saved} onToggle={onToggle}/>
  </aside>
}

export function Footer(){
  return <footer><div className="wrap"><span>Airbnb · Student design project</span><a href="#top"><span>Back to top</span><ArrowUp size={16}/></a></div></footer>
}
