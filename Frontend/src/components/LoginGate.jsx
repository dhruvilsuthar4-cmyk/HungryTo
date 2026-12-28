import React from 'react';

export function LoginGate({go,title,text}) {
  return <section className="sec"><div className="wrap"><div className="glass" style={{padding:48,textAlign:"center",maxWidth:620,margin:"0 auto"}}>
    <div className="eyebrow">Account required</div>
    <h2 style={{fontSize:44,marginTop:14}}>{title}</h2>
    <p className="muted" style={{marginTop:12,lineHeight:1.7}}>{text}</p>
    <div className="btns"><button className="btn btn-o" onClick={()=>go("login")}>Log in</button><button className="btn btn-g" onClick={()=>go("register")}>Create account</button></div>
  </div></div></section>;
}