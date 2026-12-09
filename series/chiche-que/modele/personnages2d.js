const {CORAIL,NUIT,CREME,SOLEIL,LILAS,PEAU} = C;
function capNeige(){
  let d = `M -104 -120 A 104 104 0 0 1 104 -120 `;
  const xs=[]; for(let x=104;x>=-104;x-=26) xs.push(x);
  const drips={2:30,5:22};
  for(let i=0;i<xs.length-1;i++){ const x0=xs[i],x1=xs[i+1],xm=(x0+x1)/2, dp=drips[i]||12; d+=`Q ${xm+6} ${-118+dp*2} ${x1} -118 `; }
  return `<path d="${d}Z" fill="${CREME}"/>`;
}
const BARRE = `<path d="M -88 -140 Q -88 -175 -55 -175 L 55 -175 Q 88 -175 88 -140 L 88 77 A 88 88 0 0 1 -88 77 Z" fill="${NUIT}"/>`;
function visage(expr, regardX){
  let o='';
  for (const sg of [-1,1]){
    const cx=sg*40, cy=-52, rx=21, ry=27;
    if (expr==='surpris') o+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx+3}" ry="${ry+5}" fill="${CREME}"/><circle cx="${cx}" cy="${cy}" r="8" fill="${NUIT}"/>`;
    if (expr==='malice'){
      o+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${CREME}"/><circle cx="${cx+7-regardX*15}" cy="${cy+6}" r="11" fill="${NUIT}"/>`;
      o+=`<path d="M ${cx-rx-3} ${cy-ry-3} L ${cx+rx+3} ${cy-ry-3} L ${cx+rx+3} ${cy-4+sg*3} Q ${cx} ${cy+2} ${cx-rx-3} ${cy-4-sg*3} Z" fill="${NUIT}"/>`;
      o+=`<path d="M ${cx-rx} ${cy-5-sg*3} Q ${cx} ${cy+1} ${cx+rx} ${cy-5+sg*3}" stroke="${CREME}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    }
    if (expr==='joie') o+=`<path d="M ${cx-20} ${cy+6} Q ${cx} ${cy-24} ${cx+20} ${cy+6}" stroke="${CREME}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  }
  if (expr==='surpris') o+=`<ellipse cx="0" cy="22" rx="14" ry="18" fill="${CREME}"/><ellipse cx="0" cy="26" rx="8" ry="10" fill="${CORAIL}"/>`;
  if (expr==='malice') o+=`<path d="M -30 14 Q 0 40 34 4" stroke="${CREME}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  if (expr==='joie') o+=`<path d="M -36 6 L 36 6 Q 36 50 0 50 Q -36 50 -36 6 Z" fill="${CREME}"/><path d="M -18 38 Q 0 26 18 38 Q 10 49 0 49 Q -10 49 -18 38 Z" fill="${CORAIL}"/>`;
  o+=`<ellipse cx="-62" cy="-8" rx="13" ry="8" fill="${CORAIL}"/><ellipse cx="62" cy="-8" rx="13" ry="8" fill="${CORAIL}"/>`;
  return o;
}
function bras(x0,y0,x1,y1,bend,doigt,mouf=21){
  const mx=(x0+x1)/2+bend, my=(y0+y1)/2+Math.abs(bend)*0.4;
  let o=`<path d="M ${x0} ${y0} Q ${mx} ${my} ${x1} ${y1}" stroke="${NUIT}" stroke-width="15" fill="none" stroke-linecap="round"/>`;
  o+=`<circle cx="${x1}" cy="${y1}" r="${mouf}" fill="${CREME}"/>`;
  if (doigt){ const a=Math.atan2(y1-my,x1-mx); o+=`<path d="M ${x1+Math.cos(a)*14} ${y1+Math.sin(a)*14} L ${x1+Math.cos(a)*42} ${y1+Math.sin(a)*42}" stroke="${CREME}" stroke-width="13" stroke-linecap="round"/>`; }
  return o;
}
const mix=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k)];
function chiche(s){
  // positions des mains : repos, pointe à gauche (vers l'invitée), bras en l'air
  let L=[-112,96], R=[112,96];
  L = mix(L,[-200,-30],s.cPointe); L = mix(L,[-120,-175],s.cBrasHaut);
  R = mix(R,[124,-176],s.cBrasHaut); R = mix(R,[150,-10],s.cPointeToi);
  let o = bras(-84,10,L[0],L[1],-40, s.cPointe>0.5, 21);
  o += bras(84,10,R[0],R[1],40, false, 21 + s.cPointeToi*12);
  o += BARRE + visage(s.cExpr, s.cRegardGauche*(1-s.cTourne)) + capNeige();
  return o;
}

// ---------- l'invitée (repère : pieds au sol, centre)
function invitee(s){
  const r=s.gRegard; // -1..1 (tête qui regarde à gauche/droite)
  let o='';
  // bras
  const up=s.gBras;
  const handL = mix([-125,-150],[-150,-470],up), handR = mix([125,-150],[150,-470],up);
  o+=`<path d="M -78 -280 Q ${lerp(-120,-140,up)} ${lerp(-220,-380,up)} ${handL[0]} ${handL[1]}" stroke="${SOLEIL}" stroke-width="44" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="M 78 -280 Q ${lerp(120,140,up)} ${lerp(-220,-380,up)} ${handR[0]} ${handR[1]}" stroke="${SOLEIL}" stroke-width="44" fill="none" stroke-linecap="round"/>`;
  o+=`<circle cx="${handL[0]}" cy="${handL[1]}" r="24" fill="${PEAU}"/><circle cx="${handR[0]}" cy="${handR[1]}" r="24" fill="${PEAU}"/>`;
  // corps (pull soleil)
  o+=`<path d="M -95 -300 Q -95 -330 -60 -330 L 60 -330 Q 95 -330 95 -300 L 125 -30 Q 128 0 98 0 L -98 0 Q -128 0 -125 -30 Z" fill="${SOLEIL}"/>`;
  o+=`<path d="M -112 -90 L 112 -90" stroke="${CORAIL}" stroke-width="16"/><path d="M -105 -140 L 105 -140" stroke="${CREME}" stroke-width="10" opacity=".9"/>`;
  // tête
  const hx = r*14, hy=-430;
  o+=`<g transform="translate(${hx} ${hy})">`;
  o+=`<circle cx="0" cy="-58" r="48" fill="${NUIT}"/>`; // chignon
  o+=`<circle cx="0" cy="40" r="105" fill="${PEAU}"/>`;
  o+=`<path d="M -106 40 Q -110 -62 0 -66 Q 110 -62 106 40 Q 70 -6 0 -10 Q -70 -6 -106 40 Z" fill="${NUIT}"/>`;
  const ex = r*16;
  if (s.gExpr==='doute'){
    o+=`<circle cx="${-36+ex}" cy="52" r="10" fill="${NUIT}"/><circle cx="${36+ex}" cy="52" r="10" fill="${NUIT}"/>`;
    o+=`<path d="M ${-54+ex} 22 L ${-20+ex} 30 M ${20+ex} 30 L ${54+ex} 22" stroke="${NUIT}" stroke-width="7" stroke-linecap="round"/>`;
    o+=`<path d="M ${-16+ex} 96 Q ${0+ex} 90 ${16+ex} 98" stroke="${NUIT}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  } else if (s.gExpr==='surprise'){
    o+=`<circle cx="${-36+ex}" cy="50" r="14" fill="${NUIT}"/><circle cx="${36+ex}" cy="50" r="14" fill="${NUIT}"/>`;
    o+=`<path d="M ${-54+ex} 14 Q ${-36+ex} 4 ${-20+ex} 14 M ${20+ex} 14 Q ${36+ex} 4 ${54+ex} 14" stroke="${NUIT}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    o+=`<ellipse cx="${ex}" cy="98" rx="12" ry="15" fill="${NUIT}"/>`;
  } else {
    o+=`<path d="M ${-50+ex} 56 Q ${-36+ex} 36 ${-22+ex} 56 M ${22+ex} 56 Q ${36+ex} 36 ${50+ex} 56" stroke="${NUIT}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    o+=`<path d="M ${-30+ex} 84 L ${30+ex} 84 Q ${30+ex} 120 ${ex} 120 Q ${-30+ex} 120 ${-30+ex} 84 Z" fill="${NUIT}"/><path d="M ${-14+ex} 110 Q ${ex} 102 ${14+ex} 110 Q ${ex} 119 ${-14+ex} 110 Z" fill="${CORAIL}"/>`;
  }
  o+=`<ellipse cx="${-66+ex}" cy="80" rx="15" ry="9" fill="${CORAIL}" opacity=".8"/><ellipse cx="${66+ex}" cy="80" rx="15" ry="9" fill="${CORAIL}" opacity=".8"/>`;
  o+=`</g>`;
  return o;
}


window.svgChiche=chiche; window.svgInvitee=invitee; window.NUIT=NUIT;
