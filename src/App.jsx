import React, {useState} from 'react'
import {stays,results,sorts,categories} from './stays'
import {Header,CategoryBar,ResultsBar,StayCard,EmptyState,DetailTitle,PhotoGallery,StayInfo,PriceCard,Footer} from './components'

function readSaved(){
  try {
    const ids=JSON.parse(localStorage.getItem('a2-wishlist')||'[]')
    return stays.filter(s=>ids.includes(s.id)).map(s=>s.id)
  } catch {return []}
}
function urlFor({query,category,savedOnly,sort},id){
  const p=new URLSearchParams()
  if(id)p.set('id',id)
  if(query)p.set('q',query)
  if(category!==categories[0])p.set('category',category)
  if(savedOnly)p.set('saved','yes')
  if(sort!==sorts[0])p.set('sort',sort)
  return (id?'/listing':'/')+(p.size?'?'+p:'')
}
export function Home({filters,apply,saved,toggle}){
  const {query,category,sort,savedOnly}=filters
  const matches=results({...filters,saved})
  const title=savedOnly?'Your wishlist':query?'Stays matching “'+query+'”':category==='All stays'?'Stays in the Pacific Northwest':category+' in the Pacific Northwest'
  return <>
    <Header query={query} onSearch={q=>apply({query:q})} onSaved={()=>apply({savedOnly:!savedOnly})} savedOnly={savedOnly} count={saved.length}/>
    <main>
      <CategoryBar selected={category} onSelect={v=>apply({category:v})}/>
      <ResultsBar title={title} total={matches.length} sort={sort} onSort={s=>apply({sort:s})}/>
      {matches.length?<section className="grid wrap" aria-label="Stays">
        {matches.map(stay=><StayCard key={stay.id} stay={stay} link={urlFor(filters,stay.id)} saved={saved.includes(stay.id)} onToggle={()=>toggle(stay.id)}/>)}
      </section>:<EmptyState savedOnly={savedOnly} onReset={()=>apply({query:'',category:categories[0],savedOnly:false,sort:sorts[0]})}/>}
    </main>
    <Footer/>
  </>
}
export function ListingDetail({stay,filters,saved,toggle}){
  const shared={stay,saved:saved.includes(stay.id),onToggle:()=>toggle(stay.id)}
  return <>
    <Header detail back={urlFor(filters)} count={saved.length} onSaved={()=>location.assign('/?saved=yes')}/>
    <main>
      <DetailTitle {...shared}/>
      <PhotoGallery stay={stay}/>
      <div className="details wrap"><StayInfo stay={stay}/><PriceCard {...shared}/></div>
    </main>
    <Footer/>
  </>
}
export default function App(){
  const p=new URLSearchParams(location.search)
  const [filters,setFilters]=useState({query:p.get('q')||'',category:categories.find(c=>c===p.get('category'))||categories[0],
    savedOnly:p.has('saved'),sort:sorts.find(s=>s===p.get('sort'))||sorts[0]})
  const [saved,setSaved]=useState(readSaved)
  function toggle(id){
    const next=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id]
    setSaved(next)
    try{localStorage.setItem('a2-wishlist',JSON.stringify(next))}catch{}
  }
  function apply(changes){
    const next={...filters,...changes}
    setFilters(next)
    history.replaceState(null,'',urlFor(next))
  }
  if(location.pathname.replace(/\/$/,'')==='/listing'){
    const stay=stays.find(s=>s.id===p.get('id'))||stays[0]
    document.title=stay.name+' · Airbnb'
    return <ListingDetail {...{stay,filters,saved,toggle}}/>
  }
  return <Home {...{filters,apply,saved,toggle}}/>
}
