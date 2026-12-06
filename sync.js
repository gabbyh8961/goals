// Sign-in, cloud sync and shared goals (Firebase). Does nothing until firebase-config.js is filled in.
(async()=>{
const cfg=window.FB_CONFIG;
if(!cfg||!cfg.apiKey||/PASTE/i.test(cfg.apiKey+cfg.projectId))return;
let api=null,user=null,SG=[],acc='in',lastSent='',pend=false,first=true,ft,un=[];
const me=()=>user&&user.email,bad=()=>toast('Couldn\u2019t save. Check your connection.');
const errs={'auth/invalid-credential':'Wrong email or password.','auth/wrong-password':'Wrong email or password.','auth/user-not-found':'No account with that email.','auth/email-already-in-use':'That email already has an account. Try signing in.','auth/weak-password':'Use a password with at least 6 characters.','auth/invalid-email':'That email doesn\u2019t look right.','auth/too-many-requests':'Too many tries. Wait a bit and try again.','auth/network-request-failed':'No connection. Try again online.'};
const em=e=>errs[e&&e.code]||'Something went wrong. Please try again.';
let Au,Fs,auth,db;
try{
 const B='https://www.gstatic.com/firebasejs/10.12.2/',[A,a,f]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
 Au=a;Fs=f;const app=A.initializeApp(cfg);auth=Au.getAuth(app);
 try{db=Fs.initializeFirestore(app,{localCache:Fs.persistentLocalCache({tabManager:Fs.persistentMultipleTabManager()})})}catch(e){db=Fs.getFirestore(app)}
}catch(e){return}
const push=()=>{const d=JSON.stringify(S);lastSent=d;pend=false;return Fs.setDoc(Fs.doc(db,'users',user.uid),{d,t:Date.now()})};
const ops={add:(g,emails)=>Fs.addDoc(Fs.collection(db,'shared'),{...g,emails,owner:user.uid,created:Date.now()}),
 upd:(gid,fn)=>Fs.runTransaction(db,async t=>{const r=Fs.doc(db,'shared',gid),s=await t.get(r);if(!s.exists())return;const g=s.data();fn(g);t.set(r,g)}),
 del:gid=>Fs.deleteDoc(Fs.doc(db,'shared',gid))};
api={signIn:(e,p)=>Au.signInWithEmailAndPassword(auth,e,p),signUp:(e,p)=>Au.createUserWithEmailAndPassword(auth,e,p),reset:e=>Au.sendPasswordResetEmail(auth,e),signOut:()=>Au.signOut(auth)};
const unsubs=()=>{un.forEach(f=>f());un=[]};
const redraw=()=>{if(!adding)render()};
const subscribe=()=>{unsubs();first=true;
 un.push(Fs.onSnapshot(Fs.doc(db,'users',user.uid),snap=>{
  if(!user||snap.metadata.hasPendingWrites)return;
  if(!snap.exists()){push().catch(()=>{});return}
  const d=snap.data().d;if(d===lastSent||pend)return;
  try{const r=JSON.parse(d);if(first){try{if(localStorage.getItem('gg'))localStorage.setItem('gg_prev',localStorage.getItem('gg'))}catch(e){}}first=false;S=Object.assign(def(),r);try{localStorage.setItem('gg',d)}catch(e){}lastSent=d;redraw()}catch(e){}
 },()=>toast('Couldn\u2019t reach your saved data.')));
 un.push(Fs.onSnapshot(Fs.query(Fs.collection(db,'shared'),Fs.where('emails','array-contains',me())),snap=>{if(!user)return;SG=snap.docs.map(d=>({id:d.id,...d.data()}));if(tab==='g'||tab==='o')redraw()},()=>toast('Couldn\u2019t load shared goals.')))};
const _save=save;save=function(){_save();if(user){pend=true;clearTimeout(ft);ft=setTimeout(()=>push().catch(()=>{}),700)}};
Au.onAuthStateChanged(auth,u=>{if(!u){user=null;unsubs();SG=[];render();return}user={uid:u.uid,email:u.email};subscribe();render()});
const accCard=()=>user?`<section class='card' style='margin-top:14px'><div class='serif'>Account</div><div class='mut' style='font-size:13px'>Signed in as ${esc(user.email)}. Your data syncs across your devices.</div><div class='acts'><button class='pill' data-act='fbout'>Sign out</button></div></section>`:`<section class='card' style='margin-top:14px'><div class='serif'>${acc==='in'?'Sign in':'Create account'}</div><div class='mut' style='font-size:13px'>Sync your data across devices and share goals.</div><div class='add col' data-act='${acc==='in'?'fbin':'fbup'}'><input id='fe' type='email' autocomplete='email' placeholder='Email'><input id='fp' type='password' autocomplete='${acc==='in'?'current-password':'new-password'}' placeholder='Password'><button>${acc==='in'?'Sign in':'Create account'}</button></div><div class='acts'><button class='pill' data-act='fbmode'>${acc==='in'?'New here? Create account':'Have an account? Sign in'}</button>${acc==='in'?`<button class='pill' data-act='fbreset'>Forgot password</button>`:''}</div></section>`;
const _o5=V.o;V.o=()=>_o5()+accCard();
const sgHtml=()=>`<div class='hd cat'><h2>Shared</h2></div>`+(SG.length?SG.map(g=>{const p=prog(g),n=(g.m||[]).length,a=`data-id='${g.id}'`,oth=(g.emails||[]).filter(x=>x!==me()).join(', ');return `<section class='card gcard'><div class='hd'><div style='flex:1'><div class='serif'>${esc(g.n)}</div><small class='mut'>${g.amt?$m(saved(g))+' of '+$m(g.amt)+' saved \u00b7 ':n?g.m.filter(s=>s.x).length+' of '+n+' steps \u00b7 ':''}shared with ${esc(oth||'no one yet')}</small></div><b>${Math.round(p*100)}%</b></div>${bar2(p)}${(g.m||[]).map(s=>`<div class='row sub0'><button class='chk sm${s.x?' on':''}' data-act='sgt' ${a} data-s='${s.id}'>${s.x?'\u2713':''}</button><span class='${s.x?'dn':''}'>${esc(s.n)}</span><button class='x' data-act='sgmd' ${a} data-s='${s.id}' aria-label='Delete mini goal'>\u00d7</button></div>`).join('')}<div class='acts'><button class='pill' data-act='sgm' ${a}>+ Mini goal</button>${g.amt?`<button class='pill' data-act='sgs' ${a}>+ Log savings</button>`:''}<button class='x' data-act='sgx' ${a} aria-label='Remove shared goal'>\u00d7</button></div></section>`}).join(''):`<p class='mut'>Add your partner\u2019s email when you create a goal to share it. You can both see and edit it.</p>`);
const _g2=V.g;V.g=()=>(user?sgHtml():'')+_g2();
const _sg3=SH.g;SH.g=()=>{if(mini&&mini.sg)return sh(mini.k==='s'?'Log savings':'Add a mini goal',`<div class='add col' data-act='${mini.k==='s'?'sgsadd':'sgmadd'}'>${mini.k==='s'?"<input type='number' inputmode='decimal' placeholder='Amount saved ($)'>":"<input placeholder='A small step toward this goal'>"}<button>Add</button></div>`);const h=_sg3();return mini||!user?h:h.replace('<select>',"<input type='email' id='shm' placeholder='Share with (their email, optional)'><select>")};
const _gs2=acts.gsheet;
Object.assign(acts,{
 gsheet(el){const e=$('#shm')&&$('#shm').value.trim().toLowerCase();if(!e)return _gs2(el);const v=val(el,0),amt=+val(el,1)||0;if(!v)return toast('Type your goal first.');if(!/^\S+@\S+\.\S+$/.test(e))return toast('That email doesn\u2019t look right.');const g={n:v,x:false,m:[],log:[]};if(amt>0)g.amt=amt;ops.add(g,[...new Set([me(),e])]).catch(()=>toast('Couldn\u2019t share that goal.'));adding=false;mini=null;render()},
 fbmode(){acc=acc==='in'?'up':'in';render()},
 async fbin(el){const e=val(el),p=el.querySelectorAll('input')[1].value;if(!e||!p)return toast('Enter your email and password.');try{await api.signIn(e,p)}catch(x){toast(em(x))}},
 async fbup(el){const e=val(el),p=el.querySelectorAll('input')[1].value;if(!e||!p)return toast('Enter your email and password.');try{await api.signUp(e,p)}catch(x){toast(em(x))}},
 async fbreset(){const e=$('#fe')&&$('#fe').value.trim();if(!e)return toast('Type your email first.');try{await api.reset(e);toast('Password reset email sent.')}catch(x){toast(em(x))}},
 async fbout(){try{clearTimeout(ft);await push();await api.signOut()}catch(x){}S=def();try{localStorage.removeItem('gg')}catch(x){}SG=[];lastSent='';tab='o';render()},
 sgt(el){ops.upd(el.dataset.id,g=>{const s=(g.m||[]).find(s=>s.id===el.dataset.s);if(s){s.x=!s.x;g.x=g.m.every(s=>s.x)}}).catch(bad)},
 sgmd(el){ops.upd(el.dataset.id,g=>{g.m=(g.m||[]).filter(s=>s.id!==el.dataset.s)}).catch(bad)},
 sgm(el){mini={sg:el.dataset.id,k:'m'};adding=true;render()},
 sgs(el){mini={sg:el.dataset.id,k:'s'};adding=true;render()},
 sgmadd(el){const v=val(el);if(!v)return toast('Type a mini goal first.');ops.upd(mini.sg,g=>{(g.m=g.m||[]).push({id:id(),n:v,x:false});g.x=false}).catch(bad);adding=false;mini=null;render()},
 sgsadd(el){const a=+val(el);if(!(a>0))return toast('Enter an amount.');ops.upd(mini.sg,g=>{(g.log=g.log||[]).push({id:id(),a,d:today(),by:me()});g.x=saved(g)>=g.amt}).catch(bad);adding=false;mini=null;render()},
 sgx(el){const g=SG.find(x=>x.id===el.dataset.id);if(!g)return;const own=g.owner===user.uid;if(!confirm(own?'Delete this shared goal for everyone?':'Leave this shared goal?'))return;(own?ops.del(g.id):ops.upd(g.id,x=>{x.emails=x.emails.filter(e=>e!==me())})).catch(bad)}
});
render();
})();
