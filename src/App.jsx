import { useState, useEffect, useMemo } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
:root{--bg:#050912;--surf:#09111F;--surf2:#0D1828;--sb:#080E1C;--bdr:rgba(255,255,255,.055);--bdr2:rgba(255,255,255,.035);--txt:#C8D8EE;--txt2:#7A92B0;--txt3:#2E3F5C;--txt4:#1A2840;--acc:#00C49A;--acca:rgba(0,196,154,.1);--accb:rgba(0,196,154,.07);--accc:rgba(0,196,154,.2);--b2:#5C87FF;--b2a:rgba(92,135,255,.1);--amb:#F5C040;--amba:rgba(245,192,64,.1);--dng:#FF4070;--dnga:rgba(255,64,112,.1);--inp:rgba(255,255,255,.04);--inpb:rgba(255,255,255,.08);--shad:0 40px 80px rgba(0,0,0,.7)}
[data-theme=light]{--bg:#EEF2F9;--surf:#FFFFFF;--surf2:#F4F7FE;--sb:#FFFFFF;--bdr:rgba(0,0,0,.08);--bdr2:rgba(0,0,0,.05);--txt:#1E2D42;--txt2:#5A6E8C;--txt3:#94A3BC;--txt4:#B8C5D8;--acc:#009A78;--acca:rgba(0,154,120,.1);--accb:rgba(0,154,120,.07);--accc:rgba(0,154,120,.22);--b2:#3D6FE0;--b2a:rgba(61,111,224,.1);--amb:#C4820A;--amba:rgba(196,130,10,.1);--dng:#D0305A;--dnga:rgba(208,48,90,.1);--inp:rgba(0,0,0,.04);--inpb:rgba(0,0,0,.1);--shad:0 20px 60px rgba(0,0,0,.13)}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);font-family:'Outfit',sans-serif;color:var(--txt);transition:background .25s,color .25s}
.auth-wrap{min-height:100vh;width:100%;display:flex;align-items:center;justify-content:center;background:var(--bg);position:relative}
.auth-mesh{position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 15% 50%,rgba(0,196,154,.06),transparent 65%),radial-gradient(ellipse 60% 70% at 85% 40%,rgba(92,135,255,.05),transparent 65%)}
.auth-grid{position:absolute;inset:0;background-image:linear-gradient(var(--bdr) 1px,transparent 1px),linear-gradient(90deg,var(--bdr) 1px,transparent 1px);background-size:48px 48px}
.auth-card{position:relative;background:var(--surf);border:1px solid var(--bdr);border-radius:16px;padding:44px;width:420px;box-shadow:var(--shad)}
.alogo{font-size:21px;font-weight:700;color:var(--txt);letter-spacing:-.3px}.alogo span{color:var(--acc)}
.asub{font-size:12px;color:var(--txt4);margin-bottom:28px}
.atitle{font-size:24px;font-weight:600;color:var(--txt);margin-bottom:22px}
.afield{margin-bottom:14px}
.albl{display:block;font-size:11px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:var(--txt4);margin-bottom:7px}
.ainp{width:100%;background:var(--inp);border:1px solid var(--inpb);border-radius:8px;color:var(--txt);font-family:'Outfit',sans-serif;font-size:14px;padding:11px 13px;outline:none;transition:border .15s}
.ainp:focus{border-color:var(--accc)}
.abtn{width:100%;background:var(--acc);color:#fff;border:none;border-radius:8px;font-size:14px;font-weight:600;font-family:'Outfit',sans-serif;padding:13px;cursor:pointer;margin-top:6px;transition:opacity .15s}
.abtn:hover{opacity:.88}.abtn:disabled{opacity:.5;cursor:default}
.aerr{color:var(--dng);font-size:12px;margin-top:7px}
.aswitch{text-align:center;font-size:13px;color:var(--txt4);margin-top:18px}.aswitch span{color:var(--acc);cursor:pointer}
.otp-box{background:var(--accb);border:1px solid var(--accc);border-radius:10px;padding:14px 16px;margin-bottom:14px}
.otp-title{font-size:12px;font-weight:600;color:var(--txt2);margin-bottom:4px}
.otp-desc{font-size:12px;color:var(--txt3);line-height:1.55}
.otp-demo{font-family:'IBM Plex Mono',monospace;font-size:22px;font-weight:500;color:var(--acc);letter-spacing:4px;margin:8px 0 2px}
.otp-note{font-size:10px;color:var(--txt4)}
.otp-inp{width:100%;background:var(--inp);border:2px solid var(--accc);border-radius:8px;color:var(--txt);font-family:'IBM Plex Mono',monospace;font-size:22px;letter-spacing:8px;padding:12px;text-align:center;outline:none;margin-top:4px}
.otp-inp:focus{border-color:var(--acc)}
.back-link{font-size:12px;color:var(--txt4);cursor:pointer;margin-top:10px;text-align:center}.back-link span{color:var(--acc)}
.theme-toggle{background:var(--inp);border:1px solid var(--inpb);border-radius:8px;color:var(--txt2);font-size:16px;cursor:pointer;padding:6px 10px;line-height:1;transition:all .15s}
.theme-toggle:hover{color:var(--txt);border-color:var(--bdr)}
.app{display:flex;min-height:100vh}
.sb{width:210px;background:var(--sb);border-right:1px solid var(--bdr);display:flex;flex-direction:column;position:fixed;top:0;left:0;bottom:0;z-index:99;transition:background .25s}
.sblogo{padding:22px 20px;font-size:17px;font-weight:700;color:var(--txt);border-bottom:1px solid var(--bdr)}.sblogo span{color:var(--acc)}
.sbnav{flex:1;padding:14px 0}
.navlbl{font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--txt4);padding:16px 20px 7px}
.ni{display:flex;align-items:center;gap:9px;padding:10px 20px;font-size:13px;font-weight:500;color:var(--txt3);cursor:pointer;border-left:2px solid transparent;transition:all .15s}
.ni:hover{color:var(--txt);background:var(--inp)}.ni.act{color:var(--acc);background:var(--accb);border-left-color:var(--acc)}
.nic{font-size:16px;width:18px;text-align:center;flex-shrink:0}
.sbuser{padding:13px 15px;border-top:1px solid var(--bdr);display:flex;align-items:center;gap:8px}
.av{width:30px;height:30px;background:linear-gradient(135deg,var(--acc),var(--b2));border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#fff;flex-shrink:0}
.un{font-size:13px;font-weight:500;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ue{font-size:11px;color:var(--txt4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100px}
.logbtn{margin-left:auto;background:none;border:none;color:var(--txt4);cursor:pointer;font-size:15px;padding:3px;line-height:1;flex-shrink:0;transition:color .15s}.logbtn:hover{color:var(--dng)}
.mn{margin-left:210px;flex:1;display:flex;flex-direction:column;min-height:100vh}
.topbar{padding:15px 26px;border-bottom:1px solid var(--bdr);background:var(--surf);position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;transition:background .25s}
.tbt{font-size:19px;font-weight:600;color:var(--txt)}.tbs{font-size:11px;color:var(--txt4);margin-top:2px}
.datelabel{font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--txt4);background:var(--accb);border:1px solid var(--accc);border-radius:6px;padding:5px 10px}
.content{padding:22px 26px;flex:1}
.card{background:var(--surf);border:1px solid var(--bdr);border-radius:11px;overflow:hidden;margin-bottom:16px;transition:background .25s}
.card:last-child{margin-bottom:0}
.ch{padding:13px 20px;border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between}
.cht{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.9px;color:var(--txt3)}
.cbody{padding:20px}
.fg{display:grid;gap:13px}
.ff{display:flex;flex-direction:column;gap:5px}
.fl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;color:var(--txt4)}
.fi,.fsel{background:var(--inp);border:1px solid var(--inpb);border-radius:7px;color:var(--txt);font-family:'Outfit',sans-serif;font-size:13px;padding:9px 11px;outline:none;transition:border .15s;width:100%}
.fi:focus,.fsel:focus{border-color:var(--accc)}.fsel option{background:var(--surf)}
.addrow{display:flex;gap:7px;margin-top:7px}
.addinp{flex:1;background:var(--accb);border:1px solid var(--accc);border-radius:6px;color:var(--txt);font-family:'Outfit',sans-serif;font-size:12px;padding:8px 10px;outline:none;transition:border .15s}
.addinp:focus{border-color:var(--acc)}
.addbtn{background:var(--acc);color:#fff;border:none;border-radius:6px;font-size:12px;font-weight:600;font-family:'Outfit',sans-serif;padding:8px 13px;cursor:pointer}
.cc{font-size:10px;color:var(--txt4);text-align:right;margin-top:2px}
.tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.tag{display:inline-flex;align-items:center;gap:4px;background:var(--acca);border:1px solid var(--accc);border-radius:5px;padding:3px 8px;font-size:11px;color:var(--acc)}
.tagdel{background:none;border:none;color:var(--acc);cursor:pointer;font-size:11px;padding:0;line-height:1;opacity:.6;transition:opacity .15s}.tagdel:hover{opacity:1}
.amt-hint{font-size:10px;color:var(--dng);margin-top:3px}
.submitbtn{background:var(--acc);color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:600;font-family:'Outfit',sans-serif;padding:10px 20px;cursor:pointer;white-space:nowrap;align-self:flex-end;transition:opacity .15s,transform .1s}
.submitbtn:hover{opacity:.9;transform:translateY(-1px)}.submitbtn:active{transform:translateY(0)}
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:12.5px}
thead th{padding:10px 14px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;color:var(--txt3);border-bottom:1px solid var(--bdr);white-space:nowrap}
tbody tr{border-bottom:1px solid var(--bdr2);transition:background .1s}
tbody tr:hover{background:var(--inp)}
tbody td{padding:11px 14px;white-space:nowrap;color:var(--txt2)}
td.nm{font-family:'IBM Plex Mono',monospace;font-size:12px}
td.dc{font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--txt3)}
.tg{display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:500}
.tc{background:var(--acca);color:var(--acc)}.tp{background:var(--b2a);color:var(--b2)}.ti2{background:var(--amba);color:var(--amb)}
.pos{color:var(--acc)}.neg{color:var(--dng)}
.pp{color:var(--acc);font-weight:500}.pl{color:var(--dng);font-weight:500}
.delbtn{background:none;border:none;color:var(--txt4);cursor:pointer;font-size:13px;padding:3px;transition:color .15s}.delbtn:hover{color:var(--dng)}
.bdg{display:inline-flex;align-items:center;justify-content:center;background:var(--acca);color:var(--acc);font-size:11px;font-weight:600;min-width:20px;height:20px;border-radius:10px;padding:0 6px}
.empty{text-align:center;padding:44px 20px;color:var(--txt4)}.emicon{font-size:26px;margin-bottom:10px}.emtxt{font-size:13px}
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:13px;margin-bottom:16px}
.sc{background:var(--surf);border:1px solid var(--bdr);border-radius:11px;padding:17px;position:relative;overflow:hidden;transition:background .25s}
.sc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px}
.sc.g::before{background:linear-gradient(90deg,var(--acc) 0%,transparent 70%)}
.sc.b::before{background:linear-gradient(90deg,var(--b2) 0%,transparent 70%)}
.sc.a::before{background:linear-gradient(90deg,var(--amb) 0%,transparent 70%)}
.sc.r::before{background:linear-gradient(90deg,var(--dng) 0%,transparent 70%)}
.sl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:var(--txt4);margin-bottom:7px}
.sv{font-family:'IBM Plex Mono',monospace;font-size:20px;font-weight:500;line-height:1.1}
.ss{font-size:11px;color:var(--txt4);margin-top:5px}
.xrow{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
.xcard{background:var(--surf);border:1px solid var(--bdr);border-radius:11px;padding:20px;position:relative;overflow:hidden;transition:background .25s}
.xcard::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--b2) 0%,transparent 70%)}
.xirr-lbl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:var(--txt4);margin-bottom:6px}
.xirr-val{font-family:'IBM Plex Mono',monospace;font-size:38px;font-weight:500;line-height:1}
.xirr-sub{font-size:11px;color:var(--txt4);margin-top:6px;line-height:1.6}
.projcard{background:var(--surf);border:1px solid var(--bdr);border-radius:11px;padding:20px;display:flex;flex-direction:column;gap:10px;transition:background .25s;position:relative;overflow:hidden}
.projcard::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--amb) 0%,transparent 70%)}
.proj-lbl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:var(--txt4)}
.proj-inps{display:flex;gap:10px}
.proj-field{flex:1;display:flex;flex-direction:column;gap:5px}
.proj-inp{background:var(--inp);border:1px solid var(--inpb);border-radius:7px;color:var(--txt);font-family:'Outfit',sans-serif;font-size:13px;padding:9px;outline:none;transition:border .15s;width:100%;text-align:center}
.proj-inp:focus{border-color:var(--accc)}
.proj-result{font-size:12px;color:var(--txt2);line-height:1.7;margin-top:2px}
.proj-result b{font-family:'IBM Plex Mono',monospace;font-weight:500;font-style:normal;color:var(--acc)}
.proj-result .big{font-size:17px}
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
.cfw{grid-column:1/-1}
.sumbar{display:flex;border-top:1px solid var(--bdr)}
.sumitem{flex:1;padding:14px 20px;border-right:1px solid var(--bdr)}.sumitem:last-child{border-right:none}
.sumlbl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:var(--txt4);margin-bottom:4px}
.sumval{font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:500;color:var(--txt)}
`;

const db = {
  async get(k) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; }
  },
  async set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) { console.warn(e); }
  }
};
const ek=(email,t)=>`fin_${t}_${email.replace(/[^a-z0-9]/gi,'_')}`;
const td=()=>new Date().toISOString().split('T')[0];
const fmt=n=>{const s=n<0?'-':'',a=Math.abs(n);return s+'₹'+(a>=1e7?(a/1e7).toFixed(2)+'Cr':a>=1e5?(a/1e5).toFixed(2)+'L':a>=1e3?(a/1e3).toFixed(1)+'K':a.toFixed(0))};
const fmtFull=n=>{const s=n<0?'-':'',a=Math.abs(n);return s+'₹'+a.toLocaleString('en-IN')};
const MOS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function calcXIRR(flows){
  if(!flows||flows.length<2)return null;
  const s=[...flows].sort((a,b)=>new Date(a.date)-new Date(b.date));
  if(!s.some(c=>c.amount>0)||!s.some(c=>c.amount<0))return null;
  const t0=new Date(s[0].date).getTime();
  const days=s.map(c=>(new Date(c.date).getTime()-t0)/86400000);
  const f=r=>s.reduce((acc,c,i)=>acc+c.amount/Math.pow(1+r,days[i]/365),0);
  const df=r=>s.reduce((acc,c,i)=>acc-(days[i]/365)*c.amount/Math.pow(1+r,days[i]/365+1),0);
  let r=0.1;
  for(let i=0;i<300;i++){
    const fr=f(r),dfr=df(r);
    if(Math.abs(dfr)<1e-12)break;
    const nr=r-fr/dfr;
    if(Math.abs(nr-r)<1e-9)return nr;
    r=Math.max(Math.min(nr,10),-0.999);
  }
  return null;
}

function PlatSelect({allPlatforms,customPlatforms,value,onChange,onAdd,onDelete}){
  const[show,setShow]=useState(false);
  const[newV,setNewV]=useState('');
  const doAdd=()=>{const v=newV.trim().slice(0,18);if(v){onAdd(v);setNewV('');setShow(false);}};
  return(
    <div>
      <select className="fsel" value={show?'__add__':value} onChange={e=>{if(e.target.value==='__add__')setShow(true);else{setShow(false);onChange(e.target.value);}}}>
        {allPlatforms.map(p=><option key={p} value={p}>{p}</option>)}
        <option value="__add__">+ Add Platform</option>
      </select>
      {show&&(<>
        <div className="addrow">
          <input className="addinp" maxLength={18} placeholder="Platform name (max 18)" value={newV}
            onChange={e=>setNewV(e.target.value)} onKeyDown={e=>e.key==='Enter'&&doAdd()} autoFocus/>
          <button className="addbtn" onClick={doAdd}>Add</button>
        </div>
        <div className="cc">{newV.length}/18</div>
      </>)}
      {customPlatforms.length>0&&(
        <div className="tags">
          {customPlatforms.map(p=>(
            <span key={p} className="tag">{p}
              <button className="tagdel" onClick={()=>onDelete(p)}>✕</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function InvSelect({allInvestors,customInvestors,value,onChange,onAdd,onDelete}){
  const[show,setShow]=useState(false);
  const[newV,setNewV]=useState('');
  const doAdd=()=>{const v=newV.trim();if(v){onAdd(v);setNewV('');setShow(false);}};
  return(
    <div>
      <select className="fsel" value={show?'__add__':value} onChange={e=>{if(e.target.value==='__add__')setShow(true);else{setShow(false);onChange(e.target.value);}}}>
        {allInvestors.map(i=><option key={i} value={i}>{i}</option>)}
        <option value="__add__">+ Add Investor</option>
      </select>
      {show&&(
        <div className="addrow">
          <input className="addinp" placeholder="Investor name" value={newV}
            onChange={e=>setNewV(e.target.value)} onKeyDown={e=>e.key==='Enter'&&doAdd()} autoFocus/>
          <button className="addbtn" onClick={doAdd}>Add</button>
        </div>
      )}
      {customInvestors.length>0&&(
        <div className="tags">
          {customInvestors.map(i=>(
            <span key={i} className="tag">{i}
              <button className="tagdel" onClick={()=>onDelete(i)}>✕</button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function CTip({active,payload,label,dark}){
  if(!active||!payload?.length)return null;
  return(
    <div style={{background:dark?'#0D1828':'#fff',border:`1px solid ${dark?'rgba(255,255,255,.1)':'rgba(0,0,0,.1)'}`,borderRadius:8,padding:'10px 13px',fontFamily:"'IBM Plex Mono',monospace",fontSize:12,color:dark?'#C8D8EE':'#1E2D42',boxShadow:'0 8px 24px rgba(0,0,0,.15)'}}>
      <div style={{color:dark?'#2E3F5C':'#94A3BC',marginBottom:5,fontSize:11}}>{label}</div>
      {payload.map((p,i)=>(
        <div key={i} style={{color:p.color||(dark?'#00C49A':'#009A78'),marginTop:3}}>
          {p.name}: {fmtFull(Number(p.value))}
        </div>
      ))}
    </div>
  );
}

export default function App(){
  const[dark,setDark]=useState(true);
  const[view,setView]=useState('auth');
  const[authMode,setAuthMode]=useState('login');
  const[user,setUser]=useState(null);
  const[authF,setAuthF]=useState({email:'',pass:'',name:''});
  const[authErr,setAuthErr]=useState('');
  const[ready,setReady]=useState(false);
  const[otpStep,setOtpStep]=useState(0);
  const[generatedOtp,setGeneratedOtp]=useState('');
  const[enteredOtp,setEnteredOtp]=useState('');
  const[txs,setTxs]=useState([]);
  const[pnls,setPnls]=useState([]);
  const[cPlats,setCPlats]=useState([]);
  const[cInvs,setCInvs]=useState([]);
  const[txF,setTxF]=useState({date:td(),plat:'Cash',amt:'',inv:'Self',cmt:''});
  const[pnlF,setPnlF]=useState({date:td(),plat:'Cash',inst:'',profit:'',loss:'',cmt:''});
  const now=new Date();
  const[projMonth,setProjMonth]=useState(now.getMonth()+1);
  const[projYear,setProjYear]=useState(now.getFullYear()+1);

  useEffect(()=>{document.documentElement.setAttribute('data-theme',dark?'dark':'light');},[dark]);

  useEffect(()=>{
    (async()=>{
      const[cu,st]=await Promise.all([db.get('fin_cu'),db.get('fin_theme')]);
      if(st!==null)setDark(st==='dark');
      if(cu){setUser(cu);await loadData(cu.email);setView('tx');}
      setReady(true);
    })();
  },[]);

  const loadData=async email=>{
    const[t,p,pl,iv]=await Promise.all([db.get(ek(email,'tx')),db.get(ek(email,'pnl')),db.get(ek(email,'plats')),db.get(ek(email,'invs'))]);
    setTxs(t||[]);setPnls(p||[]);setCPlats(pl||[]);setCInvs(iv||[]);
  };
  const saveTxs=async d=>{setTxs(d);if(user)await db.set(ek(user.email,'tx'),d);};
  const savePnls=async d=>{setPnls(d);if(user)await db.set(ek(user.email,'pnl'),d);};
  const savePlats=async d=>{setCPlats(d);if(user)await db.set(ek(user.email,'plats'),d);};
  const saveInvs=async d=>{setCInvs(d);if(user)await db.set(ek(user.email,'invs'),d);};

  const sendOtp=async()=>{
    setAuthErr('');
    if(!authF.name||!authF.email||!authF.pass){setAuthErr('All fields are required');return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authF.email)){setAuthErr('Enter a valid email');return;}
    const users=await db.get('fin_users')||[];
    if(users.find(u=>u.email===authF.email)){setAuthErr('Email already registered');return;}
    setGeneratedOtp(String(Math.floor(100000+Math.random()*900000)));
    setOtpStep(1);
  };

  const verifyOtp=async()=>{
    if(enteredOtp.trim()!==generatedOtp){setAuthErr('Incorrect OTP');return;}
    const users=await db.get('fin_users')||[];
    const nu={email:authF.email,pass:authF.pass,name:authF.name};
    await db.set('fin_users',[...users,nu]);
    await db.set('fin_cu',nu);
    setUser(nu);setView('tx');setAuthErr('');setOtpStep(0);
  };

  const handleLogin=async()=>{
    setAuthErr('');
    const users=await db.get('fin_users')||[];
    const u=users.find(u=>u.email===authF.email&&u.pass===authF.pass);
    if(!u){setAuthErr('Invalid email or password');return;}
    await db.set('fin_cu',u);setUser(u);await loadData(u.email);setView('tx');
  };

  const logout=async()=>{
    await db.set('fin_cu',null);setUser(null);setView('auth');
    setTxs([]);setPnls([]);setCPlats([]);setCInvs([]);
    setAuthF({email:'',pass:'',name:''});setOtpStep(0);setEnteredOtp('');
  };

  const toggleTheme=async()=>{const n=!dark;setDark(n);await db.set('fin_theme',n?'dark':'light');};

  const addPlatform=async v=>{if(!v||cPlats.includes(v))return;await savePlats([...cPlats,v]);};
  const deletePlatform=async v=>{
    await savePlats(cPlats.filter(p=>p!==v));
    if(txF.plat===v)setTxF(f=>({...f,plat:'Cash'}));
    if(pnlF.plat===v)setPnlF(f=>({...f,plat:'Cash'}));
  };
  const addInvestor=async v=>{if(!v||cInvs.includes(v))return;await saveInvs([...cInvs,v]);};
  const deleteInvestor=async v=>{
    await saveInvs(cInvs.filter(i=>i!==v));
    if(txF.inv===v)setTxF(f=>({...f,inv:'Self'}));
  };

  const submitTx=async()=>{
    if(!txF.date||!txF.amt||isNaN(parseFloat(txF.amt)))return;
    const raw=parseFloat(txF.amt);
    const amt=txF.plat!=='Cash'?-Math.abs(raw):raw;
    await saveTxs([...txs,{id:Date.now(),date:txF.date,plat:txF.plat,amt,inv:txF.inv,cmt:txF.cmt}]);
    setTxF(f=>({...f,amt:'',cmt:'',date:td()}));
  };

  const submitPnl=async()=>{
    if(!pnlF.date||!pnlF.inst)return;
    await savePnls([...pnls,{id:Date.now(),date:pnlF.date,plat:pnlF.plat,inst:pnlF.inst,profit:parseFloat(pnlF.profit)||0,loss:parseFloat(pnlF.loss)||0,cmt:pnlF.cmt}]);
    setPnlF(f=>({...f,inst:'',profit:'',loss:'',cmt:'',date:td()}));
  };

  const allPlats=['Cash',...cPlats];
  const allInvs=['Self',...cInvs];

  const txBal=useMemo(()=>{
    let b=0;
    return[...txs].sort((a,z)=>new Date(a.date)-new Date(z.date)).map(t=>{b+=t.amt;return{...t,rb:b};});
  },[txs]);

  const dash=useMemo(()=>{
    const cb=txBal.length?txBal[txBal.length-1].rb:0;
    const ti=txs.filter(t=>t.plat!=='Cash').reduce((s,t)=>s+Math.abs(t.amt),0);
    const tp=pnls.reduce((s,r)=>s+r.profit,0);
    const tl=pnls.reduce((s,r)=>s+r.loss,0);
    const net=tp-tl;
    return{cb,ti,tp,tl,net,aum:cb+ti+net,pct:ti>0?(net/ti)*100:0};
  },[txs,pnls,txBal]);

  const xirrVal=useMemo(()=>{
    const flows=txs.filter(t=>t.plat==='Cash').map(t=>({amount:-t.amt,date:t.date}));
    if(!flows.length||!dash.aum)return null;
    return calcXIRR([...flows,{amount:dash.aum,date:td()}]);
  },[txs,dash.aum]);

  const balData=useMemo(()=>txBal.map(t=>({d:t.date.slice(5),v:t.rb})),[txBal]);
  const pnlData=useMemo(()=>{let c=0;return[...pnls].sort((a,z)=>new Date(a.date)-new Date(z.date)).map(r=>{c+=r.profit-r.loss;return{d:r.date.slice(5),v:c};});},[pnls]);
  const platData=useMemo(()=>{const m={};pnls.forEach(r=>{if(!m[r.plat])m[r.plat]={n:r.plat,p:0,l:0};m[r.plat].p+=r.profit;m[r.plat].l+=r.loss;});return Object.values(m);},[pnls]);

  const compoundData=useMemo(()=>{
    if(!xirrVal||!dash.aum||dash.aum<=0)return[];
    const target=new Date(projYear,projMonth-1,1);
    const ms=target.getTime()-now.getTime();
    if(ms<=0)return[];
    const totalM=Math.ceil(ms/(30.44*86400000));
    if(totalM>600)return[];
    const step=totalM<=24?1:totalM<=60?3:6;
    const pts=[];
    for(let m=0;m<=totalM;m+=step){
      const d=new Date(now.getFullYear(),now.getMonth()+m,1);
      pts.push({label:`${MOS[d.getMonth()]} '${String(d.getFullYear()).slice(2)}`,value:Math.round(dash.aum*Math.pow(1+xirrVal,m/12))});
    }
    return pts;
  },[xirrVal,dash.aum,projMonth,projYear]);

  const projFinal=compoundData.length?compoundData[compoundData.length-1].value:null;

  const acc=dark?'#00C49A':'#009A78';
  const b2=dark?'#5C87FF':'#3D6FE0';
  const dng=dark?'#FF4070':'#D0305A';
  const tickC=dark?'#1A2840':'#94A3BC';
  const gridC=dark?'rgba(255,255,255,.04)':'rgba(0,0,0,.05)';
  const TT=props=><CTip {...props} dark={dark}/>;

  if(!ready)return(<div><style>{CSS}</style><div className="auth-wrap"><div className="auth-mesh"/><div style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:'#00C49A'}}>Loading…</div></div></div>);

  if(view==='auth')return(
    <div><style>{CSS}</style>
      <div className="auth-wrap">
        <div className="auth-mesh"/><div className="auth-grid"/>
        <div className="auth-card">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
            <div className="alogo">Fin<span>Track</span></div>
            <button className="theme-toggle" onClick={toggleTheme}>{dark?'☀':'☾'}</button>
          </div>
          <div className="asub">Personal investment management</div>
          <div className="atitle">{authMode==='login'?'Welcome back':'Create account'}</div>

          {authMode==='signup'&&otpStep===0&&(<>
            <div className="afield"><label className="albl">Full Name</label><input className="ainp" placeholder="Your name" value={authF.name} onChange={e=>setAuthF(f=>({...f,name:e.target.value}))}/></div>
            <div className="afield"><label className="albl">Email</label><input className="ainp" type="email" placeholder="you@example.com" value={authF.email} onChange={e=>setAuthF(f=>({...f,email:e.target.value}))}/></div>
            <div className="afield"><label className="albl">Password</label><input className="ainp" type="password" placeholder="••••••••" value={authF.pass} onChange={e=>setAuthF(f=>({...f,pass:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&sendOtp()}/></div>
            {authErr&&<div className="aerr">{authErr}</div>}
            <button className="abtn" onClick={sendOtp}>Send OTP →</button>
          </>)}

          {authMode==='signup'&&otpStep===1&&(<>
            <div className="otp-box">
              <div className="otp-title">OTP sent to {authF.email}</div>
              <div className="otp-desc">Demo mode — no real email is sent. Your one-time code:</div>
              <div className="otp-demo">{generatedOtp}</div>
              <div className="otp-note">Valid for this session only</div>
            </div>
            <div className="afield">
              <label className="albl">Enter OTP</label>
              <input className="otp-inp" maxLength={6} placeholder="000000" value={enteredOtp}
                onChange={e=>setEnteredOtp(e.target.value.replace(/\D/g,''))} onKeyDown={e=>e.key==='Enter'&&verifyOtp()} autoFocus/>
            </div>
            {authErr&&<div className="aerr">{authErr}</div>}
            <button className="abtn" onClick={verifyOtp} disabled={enteredOtp.length<6}>Verify & Create Account</button>
            <div className="back-link" onClick={()=>{setOtpStep(0);setAuthErr('');setEnteredOtp('');}}>← <span>Back</span> to form</div>
          </>)}

          {authMode==='login'&&(<>
            <div className="afield"><label className="albl">Email</label><input className="ainp" type="email" placeholder="you@example.com" value={authF.email} onChange={e=>setAuthF(f=>({...f,email:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&handleLogin()}/></div>
            <div className="afield"><label className="albl">Password</label><input className="ainp" type="password" placeholder="••••••••" value={authF.pass} onChange={e=>setAuthF(f=>({...f,pass:e.target.value}))} onKeyDown={e=>e.key==='Enter'&&handleLogin()}/></div>
            {authErr&&<div className="aerr">{authErr}</div>}
            <button className="abtn" onClick={handleLogin}>Sign In</button>
          </>)}

          <div className="aswitch">
            {authMode==='login'?<>No account? <span onClick={()=>{setAuthMode('signup');setAuthErr('');setOtpStep(0);}}>Sign up</span></>:<>Have an account? <span onClick={()=>{setAuthMode('login');setAuthErr('');setOtpStep(0);}}>Sign in</span></>}
          </div>
        </div>
      </div>
    </div>
  );

  const PL={tx:'Transaction',pnl:'Platform P&L',xirr:'XIRR & Projection',dash:'Dashboard'};
  const PS={tx:'Record and track cash & investment flows',pnl:'Instrument-level profit & loss per platform',xirr:'Annualised return rate & compounding forecast',dash:'Live portfolio overview — auto-synced'};

  return(
    <div><style>{CSS}</style>
      <div className="app">
        <aside className="sb">
          <div className="sblogo">Fin<span>Track</span></div>
          <nav className="sbnav">
            <div className="navlbl">Pages</div>
            {[{id:'tx',icon:'⊞',label:'Transaction'},{id:'pnl',icon:'◈',label:'Platform P&L'},{id:'xirr',icon:'◎',label:'XIRR'},{id:'dash',icon:'▣',label:'Dashboard'}].map(({id,icon,label})=>(
              <div key={id} className={`ni${view===id?' act':''}`} onClick={()=>setView(id)}>
                <span className="nic">{icon}</span>{label}
              </div>
            ))}
          </nav>
          {user&&(
            <div className="sbuser">
              <div className="av">{user.name?.[0]?.toUpperCase()||'U'}</div>
              <div style={{minWidth:0}}><div className="un">{user.name}</div><div className="ue">{user.email}</div></div>
              <button className="logbtn" onClick={logout} title="Logout">⏻</button>
            </div>
          )}
        </aside>

        <main className="mn">
          <div className="topbar">
            <div><div className="tbt">{PL[view]}</div><div className="tbs">{PS[view]}</div></div>
            <div style={{display:'flex',alignItems:'center',gap:9}}>
              <div className="datelabel">{new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
              <button className="theme-toggle" onClick={toggleTheme}>{dark?'☀':'☾'}</button>
            </div>
          </div>

          <div className="content">

            {view==='tx'&&(
              <div>
                <div className="card">
                  <div className="ch"><span className="cht">Add Transaction</span><span className="bdg">{txs.length}</span></div>
                  <div className="cbody">
                    <div className="fg" style={{gridTemplateColumns:'repeat(auto-fit,minmax(148px,1fr))'}}>
                      <div className="ff"><label className="fl">Date</label><input type="date" className="fi" value={txF.date} onChange={e=>setTxF(f=>({...f,date:e.target.value}))}/></div>
                      <div className="ff"><label className="fl">Platform</label>
                        <PlatSelect allPlatforms={allPlats} customPlatforms={cPlats} value={txF.plat} onChange={v=>setTxF(f=>({...f,plat:v}))} onAdd={addPlatform} onDelete={deletePlatform}/>
                      </div>
                      <div className="ff"><label className="fl">Amount (₹)</label>
                        <input type="number" className="fi" placeholder={txF.plat!=='Cash'?'Enter amount (auto −)':'Enter amount'} value={txF.amt} onChange={e=>setTxF(f=>({...f,amt:e.target.value}))}/>
                        {txF.plat!=='Cash'&&txF.amt&&<div className="amt-hint">Stored as −{Math.abs(parseFloat(txF.amt)||0).toLocaleString('en-IN')}</div>}
                      </div>
                      <div className="ff"><label className="fl">Investor</label>
                        <InvSelect allInvestors={allInvs} customInvestors={cInvs} value={txF.inv} onChange={v=>setTxF(f=>({...f,inv:v}))} onAdd={addInvestor} onDelete={deleteInvestor}/>
                      </div>
                      <div className="ff"><label className="fl">Comments</label><input type="text" className="fi" placeholder="Optional note" value={txF.cmt} onChange={e=>setTxF(f=>({...f,cmt:e.target.value}))}/></div>
                      <div className="ff" style={{justifyContent:'flex-end'}}><label className="fl" style={{visibility:'hidden'}}>x</label><button className="submitbtn" onClick={submitTx}>+ Add Entry</button></div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="ch"><span className="cht">Transaction History</span>
                    {txBal.length>0&&<span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:13,color:acc}}>Balance: {fmt(txBal[txBal.length-1].rb)}</span>}
                  </div>
                  <div className="tw">
                    {txBal.length===0?(<div className="empty"><div className="emicon">⊞</div><div className="emtxt">No transactions yet.</div></div>):(
                      <table>
                        <thead><tr><th>Date</th><th>Platform</th><th>Amount</th><th>Investor</th><th>Running Balance</th><th>Comments</th><th></th></tr></thead>
                        <tbody>{txBal.map(t=>(
                          <tr key={t.id}>
                            <td className="dc">{t.date}</td>
                            <td><span className={`tg ${t.plat==='Cash'?'tc':'tp'}`}>{t.plat}</span></td>
                            <td className="nm" style={{color:t.amt>=0?acc:dng}}>{t.amt>=0?'+':''}{fmt(t.amt)}</td>
                            <td><span className="tg ti2">{t.inv}</span></td>
                            <td className={`nm ${t.rb>=0?'pos':'neg'}`}>{fmt(t.rb)}</td>
                            <td style={{maxWidth:160,overflow:'hidden',textOverflow:'ellipsis'}}>{t.cmt||'—'}</td>
                            <td><button className="delbtn" onClick={()=>saveTxs(txs.filter(x=>x.id!==t.id))}>✕</button></td>
                          </tr>
                        ))}</tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            )}

            {view==='pnl'&&(
              <div>
                <div className="card">
                  <div className="ch"><span className="cht">Add P&L Entry</span><span className="bdg">{pnls.length}</span></div>
                  <div className="cbody">
                    <div className="fg" style={{gridTemplateColumns:'repeat(auto-fit,minmax(145px,1fr))'}}>
                      <div className="ff"><label className="fl">Date</label><input type="date" className="fi" value={pnlF.date} onChange={e=>setPnlF(f=>({...f,date:e.target.value}))}/></div>
                      <div className="ff"><label className="fl">Platform</label>
                        <PlatSelect allPlatforms={allPlats} customPlatforms={cPlats} value={pnlF.plat} onChange={v=>setPnlF(f=>({...f,plat:v}))} onAdd={addPlatform} onDelete={deletePlatform}/>
                      </div>
                      <div className="ff"><label className="fl">Instrument</label><input type="text" className="fi" placeholder="e.g. NIFTY, BTC" value={pnlF.inst} onChange={e=>setPnlF(f=>({...f,inst:e.target.value}))}/></div>
                      <div className="ff"><label className="fl">Profit (₹)</label><input type="number" className="fi" placeholder="0" value={pnlF.profit} onChange={e=>setPnlF(f=>({...f,profit:e.target.value}))}/></div>
                      <div className="ff"><label className="fl">Loss (₹)</label><input type="number" className="fi" placeholder="0" value={pnlF.loss} onChange={e=>setPnlF(f=>({...f,loss:e.target.value}))}/></div>
                      <div className="ff"><label className="fl">Comment</label><input type="text" className="fi" placeholder="Optional" value={pnlF.cmt} onChange={e=>setPnlF(f=>({...f,cmt:e.target.value}))}/></div>
                      <div className="ff" style={{justifyContent:'flex-end'}}><label className="fl" style={{visibility:'hidden'}}>x</label><button className="submitbtn" onClick={submitPnl}>+ Add Entry</button></div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="ch"><span className="cht">P&L History</span>
                    {pnls.length>0&&<span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:13,color:dash.net>=0?acc:dng}}>Net: {fmt(dash.net)}</span>}
                  </div>
                  <div className="tw">
                    {pnls.length===0?(<div className="empty"><div className="emicon">◈</div><div className="emtxt">No P&L entries yet.</div></div>):(
                      <table>
                        <thead><tr><th>Date</th><th>Platform</th><th>Instrument</th><th>Profit</th><th>Loss</th><th>Net</th><th>Comment</th><th></th></tr></thead>
                        <tbody>{[...pnls].sort((a,z)=>new Date(z.date)-new Date(a.date)).map(r=>(
                          <tr key={r.id}>
                            <td className="dc">{r.date}</td>
                            <td><span className={`tg ${r.plat==='Cash'?'tc':'tp'}`}>{r.plat}</span></td>
                            <td style={{fontWeight:500,color:'var(--txt)'}}>{r.inst}</td>
                            <td className="nm pp">{r.profit>0?'+'+fmt(r.profit):'—'}</td>
                            <td className="nm pl">{r.loss>0?'−'+fmt(r.loss):'—'}</td>
                            <td className={`nm ${r.profit-r.loss>=0?'pos':'neg'}`}>{fmt(r.profit-r.loss)}</td>
                            <td style={{color:'var(--txt3)'}}>{r.cmt||'—'}</td>
                            <td><button className="delbtn" onClick={()=>savePnls(pnls.filter(x=>x.id!==r.id))}>✕</button></td>
                          </tr>
                        ))}</tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            )}

            {view==='xirr'&&(
              <div>
                {/* Top row: XIRR card + Month box + Year box */}
                <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr 1fr',gap:14,marginBottom:14}}>
                  <div className="xcard" style={{display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                    <div className="xirr-lbl">XIRR — Annualised Return</div>
                    {xirrVal!==null?(<>
                      <div className="xirr-val" style={{color:xirrVal>=0?acc:dng,fontSize:52}}>{xirrVal>=0?'+':''}{(xirrVal*100).toFixed(2)}%</div>
                      <div className="xirr-sub" style={{fontSize:12}}>
                        Based on <b style={{color:'var(--txt2)'}}>{txs.filter(t=>t.plat==='Cash').length}</b> cash flow(s)<br/>
                        AUM: <span style={{fontFamily:"'IBM Plex Mono',monospace",color:acc}}>{fmt(dash.aum)}</span> &nbsp;·&nbsp; Invested: <span style={{fontFamily:"'IBM Plex Mono',monospace"}}>{fmt(dash.ti)}</span><br/>
                        Net P&L: <span style={{fontFamily:"'IBM Plex Mono',monospace",color:dash.net>=0?acc:dng}}>{fmt(dash.net)}</span>
                      </div>
                    </>):(
                      <div style={{paddingTop:6}}>
                        <div className="xirr-val" style={{color:'var(--txt4)',fontSize:28}}>N/A</div>
                        <div className="xirr-sub">Add <b>Cash</b> platform transactions in the Transaction page to enable XIRR computation.</div>
                      </div>
                    )}
                  </div>

                  <div className="projcard">
                    <div className="proj-lbl">Target Month</div>
                    <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:10,marginTop:8}}>
                      <select className="proj-inp" style={{fontSize:15,padding:'13px 10px'}} value={projMonth} onChange={e=>setProjMonth(Number(e.target.value))}>
                        {MOS.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
                      </select>
                      <div style={{textAlign:'center',fontSize:22,fontFamily:"'IBM Plex Mono',monospace",fontWeight:500,color:acc}}>{MOS[projMonth-1]}</div>
                      <div style={{fontSize:10,color:'var(--txt4)',textAlign:'center',textTransform:'uppercase',letterSpacing:'.5px'}}>Selected month</div>
                    </div>
                  </div>

                  <div className="projcard">
                    <div className="proj-lbl">Target Year</div>
                    <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',gap:10,marginTop:8}}>
                      <input type="number" className="proj-inp" style={{fontSize:15,padding:'13px 10px'}} value={projYear}
                        min={now.getFullYear()} max={now.getFullYear()+50}
                        onChange={e=>setProjYear(Number(e.target.value))}/>
                      <div style={{textAlign:'center',fontSize:22,fontFamily:"'IBM Plex Mono',monospace",fontWeight:500,color:dark?'#F5C040':'#C4820A'}}>{projYear}</div>
                      <div style={{fontSize:10,color:'var(--txt4)',textAlign:'center',textTransform:'uppercase',letterSpacing:'.5px'}}>Selected year</div>
                    </div>
                  </div>
                </div>

                {/* Projection summary banner */}
                {projFinal&&xirrVal!==null&&(
                  <div style={{background:'var(--accb)',border:'1px solid var(--accc)',borderRadius:11,padding:'16px 22px',marginBottom:14,display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
                    <div style={{fontSize:12,color:'var(--txt2)',flex:1,lineHeight:1.7}}>
                      At <span style={{fontFamily:"'IBM Plex Mono',monospace",color:acc,fontSize:14}}>{(xirrVal*100).toFixed(2)}% XIRR</span>, your AUM of{' '}
                      <span style={{fontFamily:"'IBM Plex Mono',monospace",color:acc}}>{fmt(dash.aum)}</span> compounds to
                    </div>
                    <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:30,fontWeight:500,color:acc,whiteSpace:'nowrap'}}>{fmt(projFinal)}</div>
                    <div style={{fontSize:12,color:'var(--txt4)',whiteSpace:'nowrap'}}>by {MOS[projMonth-1]} {projYear}</div>
                  </div>
                )}

                {/* Compounding Chart */}
                {compoundData.length>1?(
                  <div className="card" style={{marginBottom:14}}>
                    <div className="ch">
                      <span className="cht">Compounding Growth Curve — {MOS[projMonth-1]} {projYear}</span>
                      {projFinal&&<span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:13,color:b2}}>{fmt(dash.aum)} → {fmt(projFinal)}</span>}
                    </div>
                    <div className="cbody" style={{height:300}}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={compoundData} margin={{top:8,right:10,bottom:0,left:0}}>
                          <defs>
                            <linearGradient id="gcx" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={b2} stopOpacity={0.22}/>
                              <stop offset="95%" stopColor={b2} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridC}/>
                          <XAxis dataKey="label" tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} interval="preserveStartEnd"/>
                          <YAxis tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>'₹'+v.toLocaleString('en-IN')} width={80}/>
                          <Tooltip content={TT}/>
                          <Area type="monotone" dataKey="value" stroke={b2} strokeWidth={2.5} fill="url(#gcx)" name="Portfolio Value" dot={false}/>
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="sumbar">
                      {[
                        {lbl:'Current AUM',val:fmt(dash.aum)},
                        {lbl:'Projected Value',val:projFinal?fmt(projFinal):'—'},
                        {lbl:'Expected Gain',val:projFinal?fmt(projFinal-dash.aum):'—'},
                        {lbl:'XIRR',val:xirrVal!==null?`${(xirrVal*100).toFixed(2)}%`:'N/A'},
                      ].map((item,i)=>(
                        <div key={i} className="sumitem">
                          <div className="sumlbl">{item.lbl}</div>
                          <div className="sumval" style={{color:i===2?(projFinal-dash.aum>=0?acc:dng):i===3?acc:'var(--txt)'}}>{item.val}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ):(
                  <div className="card" style={{marginBottom:14}}>
                    <div className="ch"><span className="cht">Compounding Growth Curve</span></div>
                    <div className="empty"><div className="emicon">◎</div><div className="emtxt">{!xirrVal?'Add Cash transactions to compute XIRR & see projection':'Select a future date to visualize growth'}</div></div>
                  </div>
                )}

                {/* Cash Flows Table */}
                <div className="card">
                  <div className="ch">
                    <span className="cht">Cash Flows used in XIRR</span>
                    <span className="bdg">{txs.filter(t=>t.plat==='Cash').length}</span>
                  </div>
                  <div className="tw">
                    {txs.filter(t=>t.plat==='Cash').length===0?(
                      <div className="empty"><div className="emicon">◎</div><div className="emtxt">No Cash transactions yet — add them in the Transaction page.</div></div>
                    ):(
                      <table>
                        <thead><tr><th>#</th><th>Date</th><th>Amount</th><th>Investor</th><th>Comment</th></tr></thead>
                        <tbody>
                          {[...txs].filter(t=>t.plat==='Cash').sort((a,z)=>new Date(a.date)-new Date(z.date)).map((t,i)=>(
                            <tr key={t.id}>
                              <td style={{color:'var(--txt4)',fontSize:11,fontFamily:"'IBM Plex Mono',monospace"}}>{i+1}</td>
                              <td className="dc">{t.date}</td>
                              <td className="nm" style={{color:t.amt>=0?acc:dng}}>{t.amt>=0?'+':''}{fmt(t.amt)}</td>
                              <td><span className="tg ti2">{t.inv}</span></td>
                              <td style={{color:'var(--txt3)'}}>{t.cmt||'—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            )}

            {view==='dash'&&(
              <div>
                <div className="sg">
                  {[
                    {lbl:'AUM',val:fmt(dash.aum),sub:'Total portfolio value',cl:'g',vc:acc},
                    {lbl:'Cash Balance',val:fmt(dash.cb),sub:'Running cash balance',cl:'b',vc:b2},
                    {lbl:'Total Invested',val:fmt(dash.ti),sub:'Non-cash deployments',cl:'a',vc:dark?'#F5C040':'#C4820A'},
                    {lbl:'Gross Profit',val:fmt(dash.tp),sub:'From P&L entries',cl:'g',vc:acc},
                    {lbl:'Gross Loss',val:fmt(dash.tl),sub:'From P&L entries',cl:'r',vc:dng},
                    {lbl:'Net P&L',val:fmt(dash.net),sub:`${dash.pct>=0?'+':''}${dash.pct.toFixed(2)}% return`,cl:dash.net>=0?'g':'r',vc:dash.net>=0?acc:dng},
                  ].map((s,i)=>(
                    <div key={i} className={`sc ${s.cl}`}>
                      <div className="sl">{s.lbl}</div>
                      <div className="sv" style={{color:s.vc}}>{s.val}</div>
                      <div className="ss">{s.sub}</div>
                    </div>
                  ))}
                </div>

                <div className="xrow">
                  <div className="xcard">
                    <div className="xirr-lbl">XIRR — Annualised Return</div>
                    {xirrVal!==null?(<>
                      <div className="xirr-val" style={{color:xirrVal>=0?acc:dng}}>{xirrVal>=0?'+':''}{(xirrVal*100).toFixed(2)}%</div>
                      <div className="xirr-sub">
                        Based on {txs.filter(t=>t.plat==='Cash').length} cash flow(s)<br/>
                        vs portfolio value of {fmt(dash.aum)}
                      </div>
                    </>):(
                      <div style={{paddingTop:6}}>
                        <div className="xirr-val" style={{color:'var(--txt4)',fontSize:28}}>N/A</div>
                        <div className="xirr-sub">Add Cash transactions to enable XIRR calculation</div>
                      </div>
                    )}
                  </div>

                  <div className="projcard">
                    <div className="proj-lbl">Compounding Projection</div>
                    <div className="proj-inps">
                      <div className="proj-field">
                        <span className="fl">Month</span>
                        <select className="proj-inp" value={projMonth} onChange={e=>setProjMonth(Number(e.target.value))}>
                          {MOS.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
                        </select>
                      </div>
                      <div className="proj-field">
                        <span className="fl">Year</span>
                        <input type="number" className="proj-inp" value={projYear}
                          min={now.getFullYear()} max={now.getFullYear()+50}
                          onChange={e=>setProjYear(Number(e.target.value))}/>
                      </div>
                    </div>
                    {projFinal&&xirrVal!==null?(
                      <div className="proj-result">
                        At <b>{(xirrVal*100).toFixed(2)}% XIRR</b>, your <b>{fmt(dash.aum)}</b> grows to<br/>
                        <b className="big" style={{color:acc}}>{fmt(projFinal)}</b> by {MOS[projMonth-1]} {projYear}
                      </div>
                    ):(
                      <div className="proj-result" style={{color:'var(--txt4)'}}>
                        {!xirrVal?'XIRR not yet available':'Select a future month and year'}
                      </div>
                    )}
                  </div>
                </div>

                {compoundData.length>1&&(
                  <div className="card cfw" style={{marginBottom:14}}>
                    <div className="ch"><span className="cht">Portfolio Compounding — {MOS[projMonth-1]} {projYear}</span></div>
                    <div className="cbody" style={{height:220}}>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={compoundData} margin={{top:4,right:6,bottom:0,left:0}}>
                          <defs>
                            <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={b2} stopOpacity={0.18}/>
                              <stop offset="95%" stopColor={b2} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridC}/>
                          <XAxis dataKey="label" tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} interval="preserveStartEnd"/>
                          <YAxis tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>'₹'+v.toLocaleString('en-IN')} width={72}/>
                          <Tooltip content={TT}/>
                          <Area type="monotone" dataKey="value" stroke={b2} strokeWidth={2} fill="url(#gc)" name="Portfolio Value" dot={false}/>
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                <div className="cgrid">
                  <div className="card" style={{marginBottom:0}}>
                    <div className="ch"><span className="cht">Cash Balance Timeline</span></div>
                    <div className="cbody" style={{height:200}}>
                      {balData.length===0?(<div className="empty" style={{padding:32}}><div className="emtxt">Add transactions first</div></div>):(
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={balData} margin={{top:4,right:6,bottom:0,left:0}}>
                            <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={acc} stopOpacity={0.15}/><stop offset="95%" stopColor={acc} stopOpacity={0}/></linearGradient></defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridC}/>
                            <XAxis dataKey="d" tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false}/>
                            <YAxis tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>'₹'+v.toLocaleString('en-IN')} width={62}/>
                            <Tooltip content={TT}/>
                            <Area type="monotone" dataKey="v" stroke={acc} strokeWidth={2} fill="url(#g1)" name="Balance" dot={false}/>
                          </AreaChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>

                  <div className="card" style={{marginBottom:0}}>
                    <div className="ch"><span className="cht">Cumulative P&L</span></div>
                    <div className="cbody" style={{height:200}}>
                      {pnlData.length===0?(<div className="empty" style={{padding:32}}><div className="emtxt">Add P&L entries first</div></div>):(
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={pnlData} margin={{top:4,right:6,bottom:0,left:0}}>
                            <defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={b2} stopOpacity={0.15}/><stop offset="95%" stopColor={b2} stopOpacity={0}/></linearGradient></defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridC}/>
                            <XAxis dataKey="d" tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false}/>
                            <YAxis tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>'₹'+v.toLocaleString('en-IN')} width={62}/>
                            <Tooltip content={TT}/>
                            <Area type="monotone" dataKey="v" stroke={b2} strokeWidth={2} fill="url(#g2)" name="Net P&L" dot={false}/>
                          </AreaChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>

                  {platData.length>0&&(
                    <div className="card cfw" style={{marginBottom:0}}>
                      <div className="ch"><span className="cht">Platform P&L Breakdown</span></div>
                      <div className="cbody" style={{height:200}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={platData} margin={{top:4,right:6,bottom:0,left:0}}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridC}/>
                            <XAxis dataKey="n" tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false}/>
                            <YAxis tick={{fill:tickC,fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>'₹'+v.toLocaleString('en-IN')} width={62}/>
                            <Tooltip content={TT}/>
                            <Legend wrapperStyle={{fontSize:11,color:tickC}}/>
                            <Bar dataKey="p" fill={acc} radius={[4,4,0,0]} name="Profit"/>
                            <Bar dataKey="l" fill={dng} radius={[4,4,0,0]} name="Loss"/>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}
                </div>

                <div className="card" style={{marginTop:14}}>
                  <div className="sumbar">
                    {[
                      {lbl:'Total Transactions',val:txs.length},
                      {lbl:'P&L Entries',val:pnls.length},
                      {lbl:'Platforms Tracked',val:new Set([...txs.map(t=>t.plat),...pnls.map(r=>r.plat)]).size},
                      {lbl:'Investors',val:new Set(txs.map(t=>t.inv)).size},
                    ].map((item,i)=>(
                      <div key={i} className="sumitem">
                        <div className="sumlbl">{item.lbl}</div>
                        <div className="sumval">{item.val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}