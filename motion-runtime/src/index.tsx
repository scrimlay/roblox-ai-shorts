import React from 'react';
import {AbsoluteFill,Audio,Composition,Sequence,registerRoot,staticFile,useCurrentFrame,useVideoConfig,spring,interpolate} from 'remotion';
import plan from './plan.json';
const palette:Record<string,string>={green:'#b9fa79',red:'#ff8073',amber:'#ffcf75',blue:'#77dbff'};
const Beater:React.FC<{b:any,index:number}> = ({b,index})=>{
 const frame=useCurrentFrame(),{fps}=useVideoConfig();
 const primary=palette[b.accent]||palette.green;
 const appear=spring({frame,fps,config:{damping:20,stiffness:175}});
 const move=interpolate(appear,[0,1],[52,0]);
 const prog=interpolate(frame,[0,b.frames],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const lastRow=b.rows.length-1;
 return <AbsoluteFill style={{background:'radial-gradient(circle at 78% 25%, #283644 0%, #11161d 45%, #0a0d12 100%)',color:'#f2f5f4',fontFamily:'Segoe UI, Arial, sans-serif'}}>
  <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(#627588 1px, transparent 1px)',backgroundSize:'36px 36px',opacity:.14}} />
  <div style={{position:'absolute',top:145,left:80,display:'flex',alignItems:'center',gap:20,fontSize:31,fontWeight:750,letterSpacing:3,color:primary}}><span style={{width:15,height:15,borderRadius:20,background:primary,boxShadow:`0 0 25px ${primary}`}}/> {plan.series}</div>
  <div style={{position:'absolute',left:80,right:120,top:260,fontSize:95,lineHeight:1.03,letterSpacing:-4,fontWeight:850,transform:`translateY(${move}px)`,opacity:appear}}>{b.headline}</div>
  <div style={{position:'absolute',left:80,right:115,top:710,height:550,border:'2px solid #445161',borderRadius:38,background:'#121820',overflow:'hidden',boxShadow:'0 30px 70px #0009',transform:`translateY(${move/2}px)`,opacity:appear}}>
    <div style={{height:90,background:'#202c38',display:'flex',alignItems:'center',padding:'0 35px',gap:13,fontSize:24,color:'#a4b0bf',letterSpacing:1}}>
     {['#ff8073','#ffca75','#b9fa79'].map(c=><div key={c} style={{height:15,width:15,borderRadius:20,background:c}}/>)}<span style={{marginLeft:20}}>verification / illustration</span>
    </div>
    <div style={{padding:30,display:'flex',flexDirection:'column',gap:20}}>
     {b.rows.map((row:string,i:number)=>{
      const t=spring({frame:frame-5-i*8,fps,config:{damping:19,stiffness:170}});
      const highlight=i===lastRow;
      return <div key={row} style={{background:highlight?`${primary}24`:'#202b36',border:`2px solid ${highlight?primary:'#344452'}`,padding:'25px 26px',borderRadius:16,display:'flex',alignItems:'center',gap:20,fontSize:37,fontWeight:highlight?800:650,opacity:t,transform:`translateX(${(1-t)*75}px)`,color:highlight?primary:'#e5edf0'}}><span style={{fontFamily:'Consolas, monospace',color:primary}}>{highlight?'›':'·'}</span>{row}</div>
     })}
    </div>
  </div>
  <div style={{position:'absolute',left:85,right:125,bottom:295,background:'#090e15e8',borderRadius:24,padding:'30px 28px',textAlign:'center',fontSize:53,fontWeight:730,lineHeight:1.2,color:'white'}}>{b.narration}</div>
  <div style={{position:'absolute',bottom:225,left:95,right:140,height:10,borderRadius:12,background:'#495868'}}><div style={{height:'100%',width:`${(index+prog)/plan.beats.length*100}%`,background:primary,borderRadius:10}}/></div>
  <Audio src={staticFile(b.audio)}/>
 </AbsoluteFill>
};
const ProofDemo:React.FC=()=> <AbsoluteFill>{plan.beats.map((b,i)=><Sequence key={i} from={b.start} durationInFrames={b.frames}><Beater b={b} index={i}/></Sequence>)}</AbsoluteFill>;
const Root:React.FC=()=> <Composition id="ProofDemo" component={ProofDemo} durationInFrames={plan.totalFrames} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
