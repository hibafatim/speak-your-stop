export const links=[['home','Home','⌂'],['search','Search','⌕'],['journey','Journey','◎'],['favourites','Saved','♡'],['settings','Settings','⚙']]
export function Nav({page,go}){
  return <nav>{links.map(([id,label,icon])=><button key={id} className={page===id?'on':''} aria-current={page===id?'page':undefined} onClick={()=>go(id)}><span aria-hidden="true">{icon}</span>{label}</button>)}</nav>
}
export function RouteCard({route,go,fav,toggle}){
  return <article className="card">
    <p className="tag">Demo data</p><h2>{route.name}</h2><p>{route.title}. {route.stops.length} stops.</p>
    <div className="row"><button className="primary" onClick={()=>go('route/'+route.id)}>View route</button>
    <button onClick={()=>toggle(route.id)}>{fav?'Remove favourite':'Save favourite'}</button></div>
  </article>
}
export function Timeline({stops,from=0,to=stops.length-1,current}){
  return <ol className="line">{stops.map((s,i)=><li key={s.name} className={i===current?'now':''}>
    <strong>{s.name}</strong><small>{s.landmark}</small>
    {i===from&&<em>Boarding stop</em>}{i===to&&<em>Destination</em>}{i===current&&<em>You are here</em>}
  </li>)}</ol>
}
