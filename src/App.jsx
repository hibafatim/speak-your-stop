import { useEffect, useState } from 'react'
import { routes } from './data/routes'
import { Nav } from './components'
import * as P from './pages'
import { useStored, useOffline, speak, metres } from './utils'

const read=()=>location.hash.slice(1)
export default function App(){
  const [hash,setHash]=useState(read), [seen,setSeen]=useStored('sys-seen',false)
  const [favs,setFavs]=useStored('sys-favs',[]), [settings,setSettings]=useStored('sys-settings',{calm:true,voice:true})
  const [trip,setTrip]=useStored('sys-trip',null), [boarding,setBoarding]=useStored('sys-boarding','')
  const [dest,setDest]=useState(''), [gpsMsg,setGpsMsg]=useState('')
  const offline=useOffline()
  useEffect(()=>{const f=()=>{setHash(read());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  const go=p=>{location.hash=p}
  const [page,id]=(hash||(seen?'home':'welcome')).split('/')
  const say=t=>{if(settings.voice)speak(t,settings.calm)}
  const toggle=x=>setFavs(f=>f.includes(x)?f.filter(y=>y!==x):[...f,x])
  const card=(r,d='')=>({fav:favs.includes(r.id),toggle,go:p=>{setDest(d);go(p)}})

  function begin(rid,from,to){
    const r=routes.find(x=>x.id===rid)
    setTrip({id:rid,from,to,current:from,paused:false,useGps:false})
    say(to-from===1?'Your destination is approaching. Please prepare to get off.':`Journey started. Next stop, ${r.stops[from+1].name}.`)
    go('journey')
  }
  // Each stop is reached once, so each announcement plays once.
  function next(){
    if(!trip||trip.paused||trip.current>=trip.to)return
    const current=trip.current+1, stops=routes.find(x=>x.id===trip.id).stops, left=trip.to-current
    setTrip({...trip,current})
    say(left===0?`You have arrived at ${stops[current].name}.`:left===1?'Your destination is approaching. Please prepare to get off.':`Now at ${stops[current].name}. Next stop, ${stops[current+1].name}.`)
    if(!settings.calm&&left<=1)navigator.vibrate?.(200)
  }
  useEffect(()=>{
    if(!trip?.useGps||trip.paused||trip.current>=trip.to)return
    const target=routes.find(x=>x.id===trip.id).stops[trip.current+1]
    if(!navigator.geolocation){setGpsMsg('GPS not supported. Use manual progress.');return}
    let done=false
    const w=navigator.geolocation.watchPosition(p=>{
      const d=metres({lat:p.coords.latitude,lng:p.coords.longitude},target)
      setGpsMsg(`${Math.round(d)} m to ${target.name}.`)
      if(!done&&d<150&&p.coords.accuracy<150){done=true;next()}
    },()=>setGpsMsg('GPS unavailable. Use manual progress.'),{enableHighAccuracy:true})
    return()=>navigator.geolocation.clearWatch(w)
  },[trip,settings])

  if(page==='welcome')return <main><P.Welcome go={go} done={setSeen}/></main>
  const route=routes.find(r=>r.id===id)
  const views={
    search:<P.Search card={card}/>,
    route:route&&<P.Details key={id} route={route} dest={dest} boarding={boarding} begin={begin} fav={favs.includes(id)} toggle={toggle}/>,
    nearest:<P.Nearest boarding={boarding} setBoarding={setBoarding}/>,
    journey:<P.Journey {...{trip,setTrip,settings,setSettings,next,gpsMsg,go}}/>,
    favourites:<P.Favourites favs={favs} card={card} go={go}/>,
    guide:<P.Guide card={card}/>, help:<P.Help/>,
    settings:<P.Settings settings={settings} setSettings={setSettings}/>}
  return <div className={settings.calm?'app calm':'app'}>
    <header><button onClick={()=>go('home')}>Speak Your Stop</button><span role="status">{offline?'Offline':'Online'}</span></header>
    <main>{views[page]||<P.Home go={go} settings={settings} demo={()=>begin('A1',0,4)}/>}</main>
    <Nav page={page} go={go}/></div>
}
