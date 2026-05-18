import { create } from 'zustand';
type FilterState={ status:string; setStatus:(s:string)=>void };
export const useTaskStore=create<FilterState>((set)=>({status:'ALL',setStatus:(status)=>set({status})}));
