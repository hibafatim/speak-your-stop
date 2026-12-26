import { useEffect, useState } from 'react'
export function useStored(key, initial){
  const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??initial}catch{return initial}})
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[key,v])
  return [v,set]
}
export function useOffline(){
  const [off,set]=useState(!navigator.onLine)
  useEffect(()=>{const f=()=>set(!navigator.onLine);addEventListener('online',f);addEventListener('offline',f)
    return()=>{removeEventListener('online',f);removeEventListener('offline',f)}},[])
  return off
}
export const canSpeak='speechSynthesis' in window
export function speak(text,calm){
  if(!canSpeak)return
  speechSynthesis.cancel()
  const u=new SpeechSynthesisUtterance(text)
  u.lang='en-US';u.rate=calm?0.85:1;u.volume=calm?0.7:1
  const local=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('en'))
  if(local)u.voice=local
  speechSynthesis.speak(u)
}
export function metres(a,b){
  const r=x=>x*Math.PI/180
  const h=Math.sin(r(b.lat-a.lat)/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(r(b.lng-a.lng)/2)**2
  return 12742000*Math.asin(Math.sqrt(h))
}
