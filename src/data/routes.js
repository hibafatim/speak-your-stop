import { places } from './places'
// DEMO DATA ONLY: fictional routes and coordinates, not real bus services.
const s=(name,landmark,lat,lng)=>({name,landmark,lat,lng})
const gate=s('University Gate','Blue entrance arch',24.900,67.100), market=s('Main Market','Clock shop corner',24.906,67.106),
 central=s('Central Road','Pedestrian bridge',24.912,67.112), library=s('City Library','White library building',24.918,67.118),
 end=s('Final Destination','Green park entrance',24.924,67.124), lake=s('Lake View','Small fountain',24.906,67.120),
 museum=s('Museum Square','Stone pillars',24.914,67.128)
const hospital=s('Community Hospital','Red cross sign',24.930,67.110), stadium=s('Sports Stadium','Tall floodlights',24.936,67.100),
 station=s('Train Station','Old clock tower',24.894,67.090), mall=s('Shopping Mall','Glass entrance',24.900,67.130),
 school=s('Model School','Yellow boundary wall',24.918,67.094), park=s('Rose Park','Flower gate',24.890,67.112),
 bazaar=s('Old Bazaar','Arched gateway',24.888,67.100), tech=s('Tech Centre','Blue glass tower',24.930,67.132)
export const routes=[
 {id:'A1',name:'Demo Route A1',title:'University to Final Destination',stops:[gate,market,central,library,end]},
 {id:'B2',name:'Demo Route B2',title:'Market to Museum',stops:[market,lake,museum]},
 {id:'C3',name:'Demo Route C3',title:'University to Museum',stops:[gate,central,lake,museum]},
 {id:'D4',name:'Demo Route D4',title:'University to Sports Stadium',stops:[gate,school,hospital,stadium]},
 {id:'E5',name:'Demo Route E5',title:'Train Station to Shopping Mall',stops:[station,bazaar,park,lake,mall]},
 {id:'F6',name:'Demo Route F6',title:'Market to Tech Centre',stops:[market,central,museum,tech]},
 {id:'G7',name:'Demo Route G7',title:'Library to Train Station',stops:[library,school,market,station]},
 {id:'H8',name:'Demo Route H8',title:'Hospital to Rose Park',stops:[hospital,library,lake,park]}]
// Made-up routes through real areas, for demonstration only.
const loop=[places.at(-1),...places].map(p=>({...p,landmark:'Karachi area, approximate location'}))
for(let i=0,n=1;i<loop.length-1;i+=6,n++){
  const stops=loop.slice(i,i+7)
  routes.push({id:'K'+n,name:'Demo Route K'+n,title:`${stops[0].name} to ${stops.at(-1).name}`,stops})
}
export const allStops=[...new Map(routes.flatMap(r=>r.stops).map(x=>[x.name,x])).values()]
