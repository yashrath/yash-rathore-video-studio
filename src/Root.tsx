import React from 'react';
import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const GOLD = '#E8B84A';
const EMERALD = '#1F9D6B';
const CHARCOAL = '#0D0F0E';

const Orb: React.FC<{size:number; x:number; y:number; color:string; delay:number}> = ({size,x,y,color,delay}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin((frame + delay) / 18) * 42;
  return <div style={{position:'absolute',width:size,height:size,left:x,top:y+drift,borderRadius:'50%',background:color,filter:'blur(70px)',opacity:0.38}}/>;
};

const CountUp: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const intro = spring({frame,fps,config:{damping:12,stiffness:155,mass:0.72}});
  const numberProgress = interpolate(frame,[25,105],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const amount = Math.round(71500 * numberProgress);
  const cardY = interpolate(frame,[8,28],[75,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const glow = 0.55 + Math.sin(frame/8)*0.18;
  const particleOpacity = interpolate(frame,[0,20,130,149],[0,0.85,0.85,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <AbsoluteFill style={{background:`radial-gradient(circle at 50% 20%, #173d31 0%, ${CHARCOAL} 55%, #050706 100%)`,fontFamily:'Arial, Helvetica, sans-serif',color:'white',overflow:'hidden'}}>
      <Orb size={470} x={-100} y={180} color={EMERALD} delay={0}/>
      <Orb size={390} x={760} y={1140} color={GOLD} delay={21}/>
      {Array.from({length:20}).map((_,i)=>{
        const px=(i*173)%1080; const py=(i*251+frame*(1.5+i%3))%2100-100;
        return <div key={i} style={{position:'absolute',left:px,top:py,width:5+i%4,height:5+i%4,borderRadius:'50%',background:i%3===0?GOLD:'#fff',opacity:particleOpacity*(0.25+(i%5)*0.12),boxShadow:`0 0 16px ${i%3===0?GOLD:'#fff'}`}}/>;
      })}
      <div style={{position:'absolute',left:90,right:90,top:300,transform:`translateY(${cardY}px)`,opacity:intro,background:'rgba(255,255,255,0.09)',border:'2px solid rgba(255,255,255,0.17)',borderRadius:52,padding:'35px 52px',textAlign:'center',boxShadow:'0 30px 90px rgba(0,0,0,.38)'}}>
        <div style={{fontSize:43,fontWeight:800,letterSpacing:1}}>01 • RECURRING DEPOSIT</div>
      </div>
      <div style={{position:'absolute',top:735,left:0,right:0,textAlign:'center',transform:`scale(${0.68+intro*0.32})`,opacity:intro}}>
        <div style={{fontSize:55,fontWeight:800,color:'#d5ddd8',marginBottom:28}}>5 SAAL BAAD</div>
        <div style={{fontSize:190,fontWeight:950,letterSpacing:-10,color:GOLD,textShadow:`0 0 ${55*glow}px rgba(232,184,74,${glow})`}}>₹{amount.toLocaleString('en-IN')}</div>
      </div>
      <div style={{position:'absolute',left:145,right:145,top:1135,padding:'30px 36px',borderRadius:42,textAlign:'center',background:'rgba(31,157,107,.16)',border:'2px solid rgba(69,220,155,.45)',opacity:interpolate(frame,[75,94],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),transform:`translateY(${interpolate(frame,[75,94],[35,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}px)`}}>
        <span style={{fontSize:48,fontWeight:850,color:'#55E6A5'}}>GUARANTEED • ~7% RETURN</span>
      </div>
      <div style={{position:'absolute',bottom:190,left:80,right:80,height:12,borderRadius:20,background:'rgba(255,255,255,.12)',overflow:'hidden'}}>
        <div style={{height:'100%',width:`${numberProgress*100}%`,background:`linear-gradient(90deg,${EMERALD},${GOLD})`,boxShadow:`0 0 28px ${GOLD}`}}/>
      </div>
      <div style={{position:'absolute',bottom:95,left:0,right:0,textAlign:'center',fontSize:30,fontWeight:700,color:'rgba(255,255,255,.5)'}}>@theyashrathore07</div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => <Composition id="CountUp" component={CountUp} durationInFrames={150} fps={30} width={1080} height={1920}/>;
