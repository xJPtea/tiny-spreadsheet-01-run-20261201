import f from'fs';
const M=Math,th=v=>{throw v},e=i=>({e:'#'+'DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ')[i]}),NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,P=s=>[s.charCodeAt()&31,+s.slice(1)];
const fin=x=>x-x==0?x:e(5);
const tn=v=>v===+v?v:v==null?0:v.e?th(v):v===!0||v===!1?+v:(m=>m?+m[1]/(!m[2]||100):th(e(1)))(NT.exec(v));
const tx=v=>typeof v=='string'?v:v==null?'':v.e?th(v):v===!0?'TRUE':v===!1?'FALSE':+v.toPrecision(15)+'';
const tb=v=>v===!0||v===!1?v:v==null?!1:v.e?th(v):v===+v?!!v:({TRUE:!0,FALSE:!1}[v.toUpperCase()]??th(e(1)));
const nz=(a,b)=>a??(b===+b?0:typeof b=='string'?'':!1);
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=typeof a,y=typeof b;if(x!=y)return x=='number'||y=='boolean'?-1:1;if(x=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const R=/\s*(?:(\d+(\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<[=>]|>=|[-+*/^&=<>%(),]))/y;
const rr=s=>{const p=s.replace(/\$/g,'').split(':'),a=P(p[0]),b=p[1]?P(p[1]):a;return p[1]?[3,M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]:[2,a[0],a[1]]};
const parse=s=>{R.lastIndex=0;const t=[];for(let m;(m=R.exec(s));)t.push(m[1]?[0,+m[1]]:m[3]?[1,m[3].slice(1,-1).replaceAll('""','"')]:m[4]?rr(m[4]):m[5]?[4,m[5].toUpperCase()]:[5,m[6]]);let i=0;
const is=v=>t[i]?.[0]==5&&t[i][1]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]?.[0]==5&&o.includes(t[i][1][0]))a=[6,t[i++][1],a,n()];return a};
const prim=()=>{const x=t[i++];if(!x)th(0);if(x[0]<4)return[x[0]>1?x[0]-1:0,...x.slice(1)];
if(x[0]==4){if(is('(')){i++;const a=[];for(;!is(')');i++){a.push(f());if(!is(','))break}is(')')||th(0),i++;return[4,x[1],a]}return({TRUE:[0,!0],FALSE:[0,!1]}[x[1]]||[5,x[1]])}
if(x[1]=='('){const q=f();is(')')||th(0),i++;return q}th(0)};
const pc=()=>{let a=is('-')|is('+')?[7,t[i++][1],pc()]:prim();for(;is('%');i++)a=[8,a];return a};
let f=pc;for(const o of'^ */ +- & =<>'.split(' '))f=bin(f,o);
const r=f();if(i<t.length)th(0);r.k=t;return r}
const solve=txt=>{const at={},fm=[];
for(const ln of txt.split('\n'))if(ln){const[c0,ct]=ln.split('\t'),[c,r]=P(c0),x={c,r,q:c0};at[r*32+c]=x;if(ct[0]=='='){x.a=parse(ct.slice(1));fm.push(x)}else x.v=ct[0]=="'"?ct.slice(1):({TRUE:!0,FALSE:!1}[ct]??(/^-?\d*\.?\d+$/.test(ct)?+ct:ct))}
const dp=f=>{if(f.d)return f.d;const s=[];f.a.k.forEach(x=>{if(x[0]==2){const y=at[x[2]<<5|x[1]];y?.a&&s.push(y)}else for(const y of fm)if(y.c>=x[1]&&y.c<=x[3]&&y.r>=x[2]&&y.r<=x[4])s.push(y)});return f.d=s};
const circ=new Set();
fm.forEach(f=>{const s=new Set([f]),q=[...dp(f)];let x;while((x=q.pop())&&x!=f)s.has(x)||(s.add(x),q.push(...dp(x)));if(x==f)circ.add(f)});
const cv=(c,r)=>{const x=at[r*32+c];if(!x||!x.a)return x?x.v:null;if(circ.has(x))return e(6);try{x.v??=ev(x.a)??0}catch(w){x.v=w}return x.v};
const co=([a,b,c,d])=>{const o=[];for(let r=b,i;r<=d;r++)for(i=a;i<=c;i++)o.push(cv(i,r));return o};
const rc=n=>n[0]==2?n.slice(1):n[0]==1&&[n[1],n[2],n[1],n[2]];
const ac=(a,l,u)=>{if(a.length<l||a.length>u)th(e(1))};
const wn=x=>M.trunc(tn(ev(x)));
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||x.e||typeof x!=typeof v)continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t*o<=0)f=k;else break}return f};
const it=(a,f)=>{a.forEach(q=>{const r=rc(q);r?co(r).forEach(v=>f(v)):f(q,1)})};
const ag=(a,k)=>{let s=0,m=0,n=0;it(a,(v,t)=>{let w;if(t)w=tn(ev(v));else{v&&v.e&&th(v);if(v!==+v)return;w=v}s+=w;n++;m=n==1?w:(w-m)*(2.5-k)<0?w:m});if(k<2)return k?n?fin(s/n):e(0):fin(s);return m};
const sd=(a,l)=>{ac(a,1,2);const t=tx(ev(a[0]));const n=a.length==2?wn(a[1]):1;if(n<0)th(e(1));return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{ac(a,1,1);const n=wn(a[0]);if(n<61||n>2958465)th(e(5));const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const g=(a,l,u)=>{ac(a,l,u);const v=ev(a[0]);if(v&&v.e||v==null)th(v??e(4));return[v,rc(a[1])||th(e(1))]};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;it(a,(v,s)=>{if(s){try{const w=ev(v);n+=w===+w||w===!0||w===!1||NT.test(w)}catch{}}else n+=v===+v});return n},
IF:a=>{ac(a,2,3);const c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{const[v,q]=g(a,3,4),c=wn(a[2]);const p=a.length==4?tb(ev(a[3])):!0;if(c<1)th(e(1));if(c>q[2]-q[0]+1)th(e(2));const k=lk(v,co([q[0],q[1],q[0],q[3]]),+p);if(k<0)th(e(4));return cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{ac(a,2,3);const q=rc(a[0])||th(e(1));let r=wn(a[1]),c=1;if(a.length==3)c=wn(a[2]);else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)th(e(1));if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)th(e(2));return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const[v,q]=g(a,2,3);let t=a.length==3?M.sign(wn(a[2])):1;if(q[1]!=q[3]&&q[0]!=q[2])th(e(4));const k=lk(v,co(q),t);return k<0?e(4):k+1},
CONCAT:a=>{let s='';it(a,(v,t)=>s+=tx(t?ev(v):v));return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{ac(a,1,1);return tx(ev(a[0])).length},
DATE:a=>{ac(a,3,3);const[y,m,d]=a.map(wn);if(y<1900||y>9999)th(e(5));const mo=y*12+m-1,yy=M.floor(mo/12),z=Date.UTC(yy,mo%12),s=(yy<100||z!=z?1e15:z/864e5)+d+25568;if(s<61||s>2958465)th(e(5));return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{const t=n[0];if(t<2)return t?cv(n[1],n[2]):n[1];if(t==2||t==5)th(e(t==2?1:3));
if(t==7)return n[1]=='+'?ev(n[2]):-tn(ev(n[2]));if(t==8)return tn(ev(n[1]))/100;if(t==4)return(F[n[1]]||(_=>e(3)))(n[2]);
if(n[1]=='&')return tx(ev(n[2]))+tx(ev(n[3]));
if('<=<>='.includes(n[1])){const a=ev(n[2]);a&&a.e&&th(a);const b=ev(n[3]);b&&b.e&&th(b);const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[n[1]]}
const x=tn(ev(n[2])),y=tn(ev(n[3])),z={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[n[1]];
if(z!=null)return n[1]=='/'&&y==0?e(0):fin(z);if(x==0)return y==0?e(5):y<0?e(0):0;
const p=x**y;return p!=p?e(5):fin(p)}
const fmt=v=>v&&v.e?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
return fm.map(f=>f.q+'\t'+fmt(cv(f.c,f.r))+'\n').join('')}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;f.readdirSync(I).forEach(id=>{f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',solve(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
