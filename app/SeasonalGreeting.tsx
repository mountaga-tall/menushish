"use client";
import { useEffect, useState } from "react";
type Greeting={title:string;subtitle:string};
export default function SeasonalGreeting(){
 const [greeting,setGreeting]=useState<Greeting|null>(null);
 useEffect(()=>{const now=Date.now();if(now>=Date.UTC(2026,11,25)&&now<Date.UTC(2026,11,26))setGreeting({title:"🎄 Joyeux Noël !",subtitle:"Toute l’équipe de La Shish vous souhaite un merveilleux Noël."});else if(now>=Date.UTC(2026,11,31)&&now<Date.UTC(2027,0,6))setGreeting({title:"✨ Bonne année 2027 !",subtitle:"La Shish vous souhaite une année lumineuse et pleine de réussite."});},[]);
 if(!greeting)return null;
 return <aside className="seasonal-greeting" role="status"><div><strong>{greeting.title}</strong><span>{greeting.subtitle}</span></div><button type="button" aria-label="Fermer la bannière" onClick={()=>setGreeting(null)}>×</button></aside>;
}
