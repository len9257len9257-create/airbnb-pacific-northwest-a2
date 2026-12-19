import React,{useState} from 'react'
import * as Parts from './components'
import {stays,sorts,categories,results} from './stays'
import {Home,ListingDetail} from './App'

export function Example({part,initial={}}){
  const [saved,setSaved]=useState(initial.saved?[stays[0].id]:[])
  const [filters,set]=useState({query:'',savedOnly:false,category:categories[0],sort:sorts[0],...initial.filters})
  const [viewer,setViewer]=useState(true)
  const toggle=id=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  const apply=x=>set({...filters,...x})
  const stay=stays[initial.index||0]
  const C=Parts[part]||{Home,ListingDetail}[part]
  const shared={stay,saved,toggle,filters,apply}
  if(part==='Home'||part==='ListingDetail')return <C {...shared}/>
  if(part==='PhotoViewer')return viewer?<C stay={stay} onClose={()=>setViewer(false)}/>:<button className="outline" onClick={()=>setViewer(true)}>Open photos</button>
  const width={StayCard:302,StayInfo:710,PriceCard:394,SaveButton:initial.wide?360:200}[part]
  const styles=width?{width,maxWidth:'90%',margin:'50px auto',position:'relative'}:{}
  if(initial.overPhoto)Object.assign(styles,{background:'var(--muted)',height:90,borderRadius:12})
  return <div style={styles}><C {...initial} stay={stay} saved={saved.includes(stay.id)} onToggle={()=>toggle(stay.id)}
    onSaved={()=>apply({savedOnly:!filters.savedOnly})} count={saved.length} savedOnly={filters.savedOnly}
    query={filters.query} onSearch={query=>apply({query})}
    selected={filters.category} onSelect={category=>apply({category})}
    sort={filters.sort} total={initial.total??results({...filters,saved}).length} onSort={sort=>apply({sort})}
    onReset={()=>location.assign('/')}/></div>
}
