'use client';
import { useEffect, useState } from 'react';
const cols=['TODO','IN_PROGRESS','COMPLETED'];
export default function Kanban(){ const [tasks,setTasks]=useState<any[]>([]); useEffect(()=>{fetch('/api/kanban').then(r=>r.json()).then(setTasks);},[]); return <div className='p-6'><h1 className='mb-4 text-2xl font-semibold'>Kanban</h1><div className='grid md:grid-cols-3 gap-4'>{cols.map(c=><div key={c} className='rounded-xl border p-3 min-h-52'><h3 className='font-medium mb-2'>{c}</h3>{tasks.filter(t=>t.status===c).map(t=><div key={t.id} className='mb-2 rounded bg-slate-900 p-2'>{t.title}</div>)}</div>)}</div></div>; }
