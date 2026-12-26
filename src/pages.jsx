import { useState } from 'react'
import { routes, allStops } from './data/routes'
import { places } from './data/places'
import { RouteCard, Timeline } from './components'
import { metres, speak, canSpeak } from './utils'

export const Welcome=({go,done})=><section className="welcome">
  <img src="/icons/icon-192.png" alt="Speak Your Stop logo" width="112" height="112"/>
  <h1>Speak Your Stop</h1><p>Your Journey, Your Stop, Your Peace of Mind.</p>
  <p>Find your bus, know your landmarks, and hear when it’s time to get off.</p>
  <button className="primary" onClick={()=>{done(true);go('home')}}>Get started</button></section>

export const Home=({go,settings,demo})=><><h1>Where are you going?</h1>
  <p>{settings.calm?'Calm Mode is on.':'Calm Mode is off.'} Routes shown are demo data.</p>
  <button className="search" onClick={()=>go('search')}>Search your destination</button>
  <div className="grid">{[['nearest','Find my nearest stop'],['favourites','My favourite routes'],['journey','Start journey'],['guide','Offline route guide'],['help','How to use'],['settings','Calm Mode settings']].map(([p,t])=><button key={p} onClick={()=>go(p)}>{t}</button>)}
  <button className="primary" onClick={demo}>Start demonstration</button></div></>

export function Search({card}){
  const [q,setQ]=useState(''), [dest,setDest]=useState('')
  const hits=allStops.filter(s=>(s.name+' '+s.landmark).toLowerCase().includes(q.trim().toLowerCase()))
  const found=routes.filter(r=>r.stops.findIndex(s=>s.name===dest)>0)
  return <><h1>Search destination</h1>
    <input type="search" aria-label="Destination" placeholder="Try Final Destination" value={q} onChange={e=>{setQ(e.target.value);setDest('')}}/>
    <div className="row">{hits.map(s=><button key={s.name} className={dest===s.name?'primary':''} onClick={()=>setDest(s.name)}>{s.name}</button>)}</div>
    {!hits.length&&<p>No saved place matches. Try a shorter word.</p>}
    {dest&&!found.length&&<p>{dest} is a starting stop only. Pick another destination.</p>}
    <div className="grid">{found.map(r=><RouteCard key={r.id} route={r} {...card(r,dest)}/>)}</div></>
}

export function Details({route,dest,boarding,begin,fav,toggle}){
  const end=route.stops.findIndex(s=>s.name===dest), to0=end>0?end:route.stops.length-1
  const near=route.stops.findIndex(s=>s.name===boarding)
  const [from,setFrom]=useState(near>=0&&near<to0?near:0), [to,setTo]=useState(to0)
  const pick=(label,value,set,ok)=><label>{label}<select value={value} onChange={e=>set(+e.target.value)}>{route.stops.map((s,i)=>ok(i)&&<option key={i} value={i}>{s.name}</option>)}</select></label>
  return <><h1>{route.name}</h1><p>{route.title} (demo data). Route starts at {route.stops[0].name}.</p>
    {pick('Boarding stop',from,setFrom,i=>i<to)}{pick('Destination',to,setTo,i=>i>from)}
    <Timeline stops={route.stops} from={from} to={to}/>
    <div className="row"><button className="primary" onClick={()=>begin(route.id,from,to)}>Start journey</button>
    <button onClick={()=>toggle(route.id)}>{fav?'Remove favourite':'Save favourite'}</button></div></>
}

export function Nearest({boarding,setBoarding}){
  const [msg,setMsg]=useState(''), [list,setList]=useState(allStops)
  const rank=(here,label)=>{const l=allStops.map(s=>({...s,d:metres(here,s)})).sort((a,b)=>a.d-b.d);setList(l)
    if(l[0].d<2000){setBoarding(l[0].name);setMsg(`${label} Nearest stop: ${l[0].name}.`)}
    else setMsg(`${label} No stop is within 2 km. Choose one below.`)}
  const [area,setArea]=useState('')
  const locate=()=>{if(!navigator.geolocation)return setMsg('GPS is not supported. Choose a stop below.')
    setMsg('Finding your location…')
    navigator.geolocation.getCurrentPosition(p=>{const here={lat:p.coords.latitude,lng:p.coords.longitude}
      const n=places.map(x=>({...x,d:metres(here,x)})).sort((a,b)=>a.d-b.d)[0]
      setArea(n.d<5000?`You appear to be near ${n.name}.`:'You are not near a listed Karachi place.');rank(here,`GPS accuracy about ${Math.round(p.coords.accuracy)} m.`)},
      ()=>setMsg('Location unavailable. Choose a stop below.'),{timeout:10000})}
  return <><h1>Nearest bus stop</h1><div className="row"><button className="primary" onClick={locate}>Use my GPS</button>
    <button onClick={()=>rank({lat:24.9062,lng:67.1061},'Simulated location.')}>Simulate location</button></div>
    <p role="status">{area} {msg}</p><p>Selected boarding stop: <strong>{boarding||'none'}</strong></p>
    <div className="grid">{list.map(s=><button key={s.name} className={boarding===s.name?'primary':''} onClick={()=>setBoarding(s.name)}>{s.name}{s.d!=null&&` (${s.d<1000?Math.round(s.d)+' m':(s.d/1000).toFixed(1)+' km'})`}</button>)}</div></>
}

export function Journey({trip,setTrip,settings,setSettings,next,gpsMsg,go}){
  if(!trip)return <><h1>No active journey</h1><p>Choose a route to begin.</p><button className="primary" onClick={()=>go('search')}>Search destination</button></>
  const route=routes.find(r=>r.id===trip.id), {current:c,to,paused}=trip, left=to-c
  return <><h1>{left===0?'You have arrived':left===1?'Your destination is next':'On your way'}</h1>
    <p className="tag">{trip.useGps?'GPS progress (demo coordinates)':'Manual demonstration, not live tracking'}</p>
    <div className={'card'+(left<=1?' alert':'')} role="status">
      <p>Current stop</p><h2>{route.stops[c].name}</h2><p>Next: {left?route.stops[c+1].name:'none'}</p><p>Destination: {route.stops[to].name}</p>
      {left===1&&<p><strong>Your destination is approaching. Please prepare to get off.</strong></p>}
      <progress max={to-trip.from} value={c-trip.from} aria-label="Journey progress"/></div>
    <div className="row"><button className="primary" disabled={paused||!left} onClick={next}>Next stop</button>
      <button onClick={()=>{if(canSpeak)speechSynthesis.cancel();setTrip({...trip,paused:!paused})}}>{paused?'Resume journey':'Pause journey'}</button>
      <button onClick={()=>{if(canSpeak)speechSynthesis.cancel();setTrip(null)}}>End journey</button>
      <button onClick={()=>{if(canSpeak)speechSynthesis.cancel();setSettings({...settings,voice:!settings.voice})}}>{settings.voice?'Mute voice':'Unmute voice'}</button>
      <button disabled={!canSpeak||!settings.voice} onClick={()=>speak(`Current stop, ${route.stops[c].name}.`,settings.calm)}>Say current stop</button>
      <button onClick={()=>setTrip({...trip,useGps:!trip.useGps})}>{trip.useGps?'Use manual progress':'Use GPS progress'}</button></div>
    {trip.useGps&&<p>{gpsMsg||'Waiting for GPS…'}</p>}{!canSpeak&&<p>Voice is not supported here; watch the screen.</p>}
    <Timeline stops={route.stops} from={trip.from} to={to} current={c}/></>
}

export const Favourites=({favs,card,go})=><><h1>Favourite routes</h1>
  {!favs.length&&<><p>No routes saved yet.</p><button onClick={()=>go('guide')}>Browse routes</button></>}
  <div className="grid">{routes.filter(r=>favs.includes(r.id)).map(r=><RouteCard key={r.id} route={r} {...card(r)}/>)}</div></>

export const Guide=({card})=><><h1>Offline route guide</h1><div className="grid">{routes.map(r=><div key={r.id}><RouteCard route={r} {...card(r)}/><Timeline stops={r.stops}/></div>)}</div></>

export const Help=()=><><h1>How to use</h1><ol className="card">{['Search for your destination.','Pick a route and check your boarding stop.','Press Start journey.','Press Next stop in the demo, or turn on GPS progress.','Prepare to get off when you hear the announcement.'].map(t=><li key={t}>{t}</li>)}</ol><p>Keep the app open and the screen on. Phone browsers may stop GPS and voice in the background.</p></>

export const Settings=({settings,setSettings})=><><h1>Settings</h1>
  {[['calm','Calm Mode (gentle, slower voice, no motion)'],['voice','Voice announcements']].map(([k,t])=><label key={k} className="card check"><input type="checkbox" checked={settings[k]} onChange={()=>setSettings({...settings,[k]:!settings[k]})}/>{t}</label>)}
  <button disabled={!canSpeak||!settings.voice} onClick={()=>speak('Voice announcements are ready.',settings.calm)}>Test voice</button></>
