// Isolated browser-local storage for the public template showcase.
const PREFIX='dino_sample_thiep_hong_v1:',listeners=new Set();
export const getFirestore=()=>({});
const path=a=>a.filter(x=>typeof x==='string').join('/');
export const collection=(...a)=>({path:path(a)});
export const doc=(...a)=>({path:path(a),kind:'doc'});
export const query=(ref,...sort)=>({...ref,sort});
export const orderBy=(field,direction)=>({field,direction});
export const serverTimestamp=()=>({__date:new Date().toISOString()});
function revive(value){if(value&&typeof value==='object'){if(value.__date)return {...value,toDate:()=>new Date(value.__date),toMillis:()=>new Date(value.__date).getTime()};for(const k in value)value[k]=revive(value[k])}return value}
function read(p){const raw=localStorage.getItem(PREFIX+p);return raw?revive(JSON.parse(raw)):undefined}
function snapshot(p){const data=read(p);return {id:p.split('/').pop(),exists:()=>data!==undefined,data:()=>data}}
function all(ref){const prefix=PREFIX+ref.path+'/',docs=[];for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key.startsWith(prefix)&&!key.slice(prefix.length).includes('/'))docs.push(snapshot(key.slice(PREFIX.length)))}for(const sort of ref.sort||[])docs.sort((a,b)=>{const av=a.data()[sort.field],bv=b.data()[sort.field],x=av?.toMillis?.()??av??0,y=bv?.toMillis?.()??bv??0;return (x<y?-1:x>y?1:0)*(sort.direction==='desc'?-1:1)});return {docs,size:docs.length,empty:!docs.length}}
function notify(){for(const fn of listeners)fn()}
export async function getDoc(ref){return snapshot(ref.path)}
export async function getDocs(ref){return all(ref)}
export async function setDoc(ref,value,options){const old=options?.merge?read(ref.path)||{}:{};localStorage.setItem(PREFIX+ref.path,JSON.stringify({...old,...value}));notify()}
export async function addDoc(ref,value){const result={path:ref.path+'/'+crypto.randomUUID()};await setDoc(result,value);return result}
export async function updateDoc(ref,value){await setDoc(ref,value,{merge:true})}
export async function deleteDoc(ref){localStorage.removeItem(PREFIX+ref.path);notify()}
export function onSnapshot(ref,next,error){const run=()=>{try{next(ref.kind==='doc'?snapshot(ref.path):all(ref))}catch(e){error?.(e)}};listeners.add(run);queueMicrotask(run);return ()=>listeners.delete(run)}
export function writeBatch(){const ops=[];return {set:(...a)=>ops.push(()=>setDoc(...a)),delete:(...a)=>ops.push(()=>deleteDoc(...a)),update:(...a)=>ops.push(()=>updateDoc(...a)),commit:async()=>{for(const op of ops)await op()}}}
addEventListener('storage',notify);
