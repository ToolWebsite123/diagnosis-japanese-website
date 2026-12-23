const app=document.getElementById('app');
window.toggleTheme=function(){const l=document.body.classList.toggle('light');try{localStorage.setItem('diag-theme',l?'light':'dark')}catch(e){}const b=document.getElementById('theme-btn');if(b)b.textContent=l?'暗くする':'明るくする'};
window.toggleLarge=function(){const l=document.body.classList.toggle('large');try{localStorage.setItem('diag-large',l?'1':'0')}catch(e){}};
try{if(localStorage.getItem('diag-large')==='1')document.body.classList.add('large')}catch(e){}
window.speakResult=function(text){try{const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('音声読み上げに対応していません')}};
try{if(localStorage.getItem('diag-theme')==='light'){document.body.classList.add('light');const b=document.getElementById('theme-btn');if(b)b.textContent='暗くする'}}catch(e){}
const TYPES={
ENFP:{name:'好奇心の探検家',catch:'新しい可能性に目が輝く、場を明るくする人',strong:'発想力と人を巻き込む力。面白いと思ったらまず動ける。',weak:'飽きっぽさと締切直前の慌ただしさに注意。',work:'企画・広報・接客など、人とアイデアが交わる仕事'},
ENFJ:{name:'みんなの応援団長',catch:'周りの成長を自分の喜びにできる人',strong:'共感力と段取り力。人の良いところを見つけるのが上手い。',weak:'人のために頑張りすぎて自分が後回しになりがち。',work:'教育・マネジメント・カウンセリング系'},
ENTP:{name:'ひらめき討論家',catch:'常識を疑い、新しい切り口を持ち込む人',strong:'頭の回転と柔軟さ。議論の中でアイデアが育つ。',weak:'細部の詰めと継続が課題になりやすい。',work:'新規事業・マーケティング・開発'},
ENTJ:{name:'頼れる司令塔',catch:'目標を決めたら最短ルートで進む人',strong:'決断力と実行力。全体像をつかむのが早い。',weak:'効率を優先しすぎて周りがついてこられないことも。',work:'経営・プロジェクト推進・営業統括'},
ESFP:{name:'太陽みたいな盛り上げ役',catch:'今この瞬間を楽しむ天才',strong:'社交性と行動力。場の空気を一瞬で変える。',weak:'計画性と我慢が求められる場面は苦手。',work:'イベント・接客・エンタメ'},
ESFJ:{name:'気配りの世話焼きさん',catch:'みんなが心地よく過ごせる場を作る人',strong:'協調性と実務力。約束をきちんと守る。',weak:'人の評価を気にしすぎることがある。',work:'医療・教育・サービス運営'},
ESTP:{name:'行動派チャレンジャー',catch:'考えるより先に体が動く人',strong:'瞬発力と度胸。トラブル対応が得意。',weak:'長期計画と地道な作業は後回しになりがち。',work:'営業・スポーツ・現場リーダー'},
ESTJ:{name:'きっちり管理人',catch:'ルールと段取りで物事を前に進める人',strong:'責任感と整理力。任せて安心の実行力。',weak:'変化への柔軟さは意識して取り入れたい。',work:'管理部門・運営・品質管理'},
INFP:{name:'静かな理想家',catch:'自分の価値観を大切に、深く考える人',strong:'共感力と創造性。人の気持ちの機微に敏感。',weak:'批判を重く受け止めすぎることがある。',work:'創作・福祉・ライティング'},
INFJ:{name:'洞察の案内人',catch:'人の本質を見抜き、静かに支える人',strong:'洞察力と信念の強さ。長期的な視点を持てる。',weak:'完璧を求めて疲れてしまうことがある。',work:'相談業・研究・企画設計'},
INTP:{name:'知的好奇心の探究者',catch:'仕組みを理解するまで考え続ける人',strong:'分析力と独創性。複雑な問題をほどくのが得意。',weak:'締切と社交の場ではエネルギーを消耗しやすい。',work:'研究・エンジニア・データ分析'},
INTJ:{name:'戦略の設計者',catch:'静かに全体を設計し、着実に実現する人',strong:'戦略思考と自律性。無駄のない計画を立てる。',weak:'感情面の共有は意識しないと不足しがち。',work:'戦略企画・システム設計・研究'},
ISFP:{name:'感性の職人',catch:'自分のペースで美しさを追求する人',strong:'感性と柔軟さ。今を丁寧に味わえる。',weak:'競争や自己主張の場は苦手意識がある。',work:'デザイン・手仕事・ケア系'},
ISFJ:{name:'縁の下の守り手',catch:'大切な人を静かに、確実に支える人',strong:'誠実さと記憶力。細部まで気を配れる。',weak:'断ることが苦手で抱え込みやすい。',work:'医療・事務・サポート業務'},
ISTP:{name:'冷静な問題解決屋',catch:'手を動かしながら最適解を見つける人',strong:'冷静さと実践力。危機対応に強い。',weak:'長期の約束や感情表現は後回しになりがち。',work:'技術職・修理・分析業務'},
ISTJ:{name:'誠実な記録係',catch:'約束と事実を何より大切にする人',strong:'正確さと継続力。信頼の積み重ねが得意。',weak:'急な変更には戸惑いやすい。',work:'会計・法務・インフラ運用'}};
const AXES=[['E','I','外向','内向'],['S','N','現実的','直感的'],['T','F','論理','共感'],['J','P','計画','柔軟']];
// axis index, direction (+1 first letter), text — all original
const TYPE_Q=[
[0,1,'休日は友達と出かける予定があると元気が出る'],[0,-1,'一人で過ごす時間がないと、だんだん疲れてくる'],[0,1,'初対面の人とも割とすぐ打ち解けられる'],[0,-1,'大人数の集まりより、少人数でじっくり話す方が好きだ'],[0,1,'考えながら話すことが多く、話すうちに考えがまとまる'],
[1,1,'説明は具体例がある方が分かりやすい'],[1,-1,'物事の裏にある意味や可能性を考えるのが好きだ'],[1,1,'今ある事実や経験をもとに判断することが多い'],[1,-1,'将来こうなったら面白い、という想像がよく膨らむ'],[1,1,'手順がはっきりしている作業は安心して進められる'],
[2,1,'決めるときは、筋が通っているかどうかを重視する'],[2,-1,'決めるときは、関わる人の気持ちをまず考える'],[2,1,'議論では正しさを確かめることが大事だと思う'],[2,-1,'場の空気が悪くなるくらいなら、言い方を変える'],[2,1,'感情に流されず冷静に判断できる方だ'],
[3,1,'予定は事前に決めておくと安心する'],[3,-1,'予定はその場の流れで変えられる方が楽しい'],[3,1,'やることリストを作って消していくのが好きだ'],[3,-1,'締切が近づいてから一気に集中するタイプだ'],[3,1,'部屋や机はある程度整っていないと落ち着かない']];
const SCALE=[['とても当てはまる',2],['やや当てはまる',1],['あまり当てはまらない',-1],['まったく当てはまらない',-2]];
const WARU_Q=[
['グループLINEで意見が割れたら？','自分の意見をはっきり言う','様子を見て空気を読む'],
['友達が泣きながら相談してきたら？','解決策を一緒に考える','まず気持ちを受け止める'],
['みんなが同じものを褒めているとき？','本当に良いか自分で確かめる','流れに乗って一緒に楽しむ'],
['割り勘で端数が出たら？','きっちり計算したい','誰かが多めに出せばいいと思う'],
['予定が急に変わったら？','段取りを組み直して対応する','まあ何とかなると構える'],
['失敗したときの心の声は？','原因を分析して次に活かす','しばらく引きずってしまう'],
['プレゼントを選ぶとき？','相手が本当に使うものを選ぶ','驚いて喜ぶ顔を想像して選ぶ'],
['会議で沈黙が続いたら？','自分から発言して進める','誰かが話すのを待つ'],
['新しいお店を見つけたら？','口コミを調べてから行く','気になったらすぐ入ってみる'],
['締切が近づいてきたら？','計画通りに進んでいる','直前に集中力が爆発する'],
['褒められたときは？','素直に嬉しいけど少し疑う','素直に受け取って喜ぶ'],
['休日の過ごし方は？','予定を詰めて充実させたい','何も決めずにのんびりしたい']];
const WARU_TYPES={
AAAA:['目立ちたがり屋の主役','前に出るのが好きな分、たまに空回りもするけれど、その勢いが場を動かす。'],
AAAB:['自由すぎる発想家','型にはまらない発想は武器。ただし締切だけは味方につけたい。'],
AABA:['正論で刺す参謀','筋の通った指摘は鋭い。言い方を柔らかくすると無敵。'],
AABB:['気分屋のムードメーカー','場を明るくする天才。気分の波を乗りこなせば最強。'],
ABAA:['段取り上手の仕切り屋','頼りになる反面、つい全部自分で抱え込みがち。'],
ABAB:['マイペースな観察者','静かに見ているようで、実は全部お見通し。'],
ABBA:['優しさ過剰な世話焼き','人のために動ける人。自分の休息も予定に入れて。'],
ABBB:['のんびり屋の癒し系','その緩さが周りを救っている。急ぎの用事だけ注意。'],
BAAA:['静かな野心家','表に出さない分、内側の炎は誰より熱い。'],
BAAB:['夢見がちなロマンチスト','想像力は豊か。現実との橋渡しが鍵。'],
BABA:['慎重派の分析家','失敗が少ないのは強み。たまには勢いも味方に。'],
BABB:['繊細な感受性モンスター','人の気持ちを察しすぎて疲れることも。その優しさは本物。'],
BBAA:['堅実な縁の下の力持ち','地味に見えて、実は組織の要。'],
BBAB:['こだわり強めの職人','好きなことへの集中力は圧倒的。'],
BBBA:['平和主義の調整役','争いを避ける知恵がある。自分の意見も大事に。'],
BBBB:['究極のマイペース','周りに流されない軸がある。そのままでいてほしい。']};
const YOJI_Q=[
['新しいお店を見つけたら？','すぐ入ってみる','口コミを調べてから','友達を誘って行く','いつもの店で十分'],
['旅の計画を立てるとき？','行きたい場所を詰め込む','予算と時間をきっちり決める','現地で決める余白を残す','同行者の希望を優先する'],
['リーダーを頼まれたら？','まずやってみる','役割分担を決めてから','みんなの意見を聞いてから','できれば誰かに譲りたい'],
['流行りのものを見たら？','試さずにはいられない','本当に必要か考える','友達と一緒に試す','流行が落ち着いてから'],
['話し合いで意見が割れたら？','自分の考えを貫く','根拠を示して説得する','折衷案を探す','相手の気持ちを汲む'],
['試合で大逆転のチャンス？','思い切って攻める','冷静に状況を見る','仲間を鼓舞する','いつも通りにやる'],
['負けた日はどう過ごす？','すぐ次の作戦を練る','原因を振り返る','好きなもので気分転換','静かに休む'],
['雨で予定が中止になったら？','代わりの予定をすぐ作る','家でやることを決める','友達と別の楽しみを探す','のんびり過ごす'],
['仕事・勉強の進め方は？','まず手を動かす','計画表を作る','周りと相談しながら','自分のペースで着実に'],
['プレゼントを選ぶとき？','直感で決める','相手の好みを分析する','一緒に選ぶ楽しさを重視','定番の安心感を選ぶ'],
['困難にぶつかったら？','正面から突破する','情報を集めて対策する','周りに助けを求める','時間をかけて向き合う'],
['理想の休日は？','アクティブに動き回る','目標を達成する日にする','大切な人と過ごす','心を整える静かな時間']];
const YOJI={
'猪突猛進':['ちょとつもうしん','目標に向かってまっすぐ突き進むこと','勢いと決断力で道を切り開く人。'],
'単刀直入':['たんとうちょくにゅう','前置きなしに本題に入ること','無駄なく本質を突く、頼れる人。'],
'一期一会':['いちごいちえ','一生に一度の出会いを大切にすること','人との縁を何より大事にする人。'],
'臨機応変':['りんきおうへん','状況に応じて柔軟に対応すること','変化に強く、どこでもやっていける人。'],
'切磋琢磨':['せっさたくま','仲間と励まし合いながら磨き合うこと','人と一緒に成長していく人。'],
'以心伝心':['いしんでんしん','言葉がなくても気持ちが通じ合うこと','相手の心を察する力に優れた人。'],
'初志貫徹':['しょしかんてつ','最初に決めた志を最後まで貫くこと','決めたら折れない、芯の強い人。'],
'明鏡止水':['めいきょうしすい','心が澄んで落ち着いていること','冷静さと安定感で周りを安心させる人。'],
'七転八起':['しちてんはっき','何度失敗しても立ち上がること','打たれ強く、諦めない粘りを持つ人。'],
'温故知新':['おんこちしん','昔のことを学んで新しい知恵を得ること','経験を活かして進化できる人。'],
'画竜点睛':['がりょうてんせい','最後の仕上げで全体が生きること','締めくくりで力を発揮する人。'],
'和気藹々':['わきあいあい','和やかで穏やかな雰囲気のこと','場を和ませる空気作りの名人。'],
'一石二鳥':['いっせきにちょう','一つの行動で二つの成果を得ること','効率よく物事を進める工夫上手な人。'],
'泰然自若':['たいぜんじじゃく','落ち着いて物事に動じないこと','何があっても揺るがない安定感の人。'],
'電光石火':['でんこうせっか','非常に素早いこと','思い立ったら即行動、スピードの人。'],
'大器晩成':['たいきばんせい','大きな器は時間をかけて完成すること','じっくり育って大きく花開く人。']};
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.style.display='block';setTimeout(()=>t.style.display='none',2200)}
function shareBlock(text,url){
 return `<div class="share">
 <button class="btn" onclick="copyText(${JSON.stringify(text+' '+url)})">結果をコピー</button>
 <a class="btn sub" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}">Xでシェア</a>
 <a class="btn sub" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}">LINEでシェア</a>
 </div>`}
window.copyText=function(s){navigator.clipboard&&navigator.clipboard.writeText(s).then(()=>toast('コピーしました')).catch(()=>toast('コピーできませんでした'))};

function charSVG(kind,label){
 const faces={
  type:'<circle cx="50" cy="42" r="26" fill="#FFE3F3"/><circle cx="41" cy="40" r="3.5" fill="#2A1745"/><circle cx="59" cy="40" r="3.5" fill="#2A1745"/><path d="M42 52 Q50 59 58 52" stroke="#2A1745" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 40 Q28 12 50 12 Q72 12 76 40 Q64 26 50 27 Q36 26 24 40" fill="#4E2A64"/><path d="M30 92 Q50 68 70 92 L70 100 L30 100 Z" fill="#fff" opacity=".85"/>',
  waru:'<circle cx="50" cy="44" r="26" fill="#FFE8D6"/><path d="M34 36 L45 41 M66 36 L55 41" stroke="#2A1745" stroke-width="3.5" stroke-linecap="round"/><circle cx="41" cy="45" r="3.5" fill="#2A1745"/><circle cx="59" cy="45" r="3.5" fill="#2A1745"/><path d="M42 58 Q50 53 58 58" stroke="#2A1745" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M26 34 L38 16 L46 30 M74 34 L62 16 L54 30" fill="#B03A7A"/><path d="M30 94 Q50 70 70 94 L70 100 L30 100 Z" fill="#fff" opacity=".85"/>',
  yoji:'<rect x="22" y="18" width="56" height="64" rx="8" fill="#FFF7E6"/><text x="50" y="52" font-size="30" font-weight="900" text-anchor="middle" fill="#4E2A64">心</text><text x="50" y="74" font-size="12" text-anchor="middle" fill="#7A46A1">よじ</text><circle cx="78" cy="24" r="9" fill="#E879C6"/>',
  aisho:'<path d="M38 78 C14 58 22 30 38 34 C46 36 50 44 50 50 C50 44 54 36 62 34 C78 30 86 58 62 78 L50 88 Z" fill="#fff" opacity=".92"/><circle cx="41" cy="52" r="3" fill="#B03A7A"/><circle cx="59" cy="52" r="3" fill="#B03A7A"/><path d="M44 62 Q50 67 56 62" stroke="#B03A7A" stroke-width="3" fill="none" stroke-linecap="round"/>'};
 return `<svg width="92" height="92" viewBox="0 0 100 100" role="img" aria-label="${label}">${faces[kind]||faces.type}</svg>`;
}
function home(){
 app.innerHTML=`<section class="hero"><span class="badge">無料・登録不要・約2分</span><h1>無料性格タイプ診断</h1>
 <p>16タイプ診断、愛のある悪口診断、四字熟語診断で、自分の新しい一面を見つけよう。回答はブラウザ内だけで処理されます。</p>
 <div class="hero-art">
  <figure>${charSVG('type','16タイプ診断のキャラクター')}<figcaption>16タイプ診断</figcaption></figure>
  <figure>${charSVG('waru','悪口診断のキャラクター')}<figcaption>悪口診断</figcaption></figure>
  <figure>${charSVG('yoji','四字熟語診断のイラスト')}<figcaption>四字熟語診断</figcaption></figure>
 </div></section>
 <div class="steps">
  <div class="step"><div class="num">1</div><b>質問に答える</b><p>直感でタップするだけ。戻るボタンで直せます。</p></div>
  <div class="step"><div class="num">2</div><b>結果カードを見る</b><p>軸グラフと「近いもう一つのタイプ」付き。</p></div>
  <div class="step"><div class="num">3</div><b>友達と比べる</b><p>リンクを送って相性チェック、カード画像も保存できます。</p></div>
 </div>
 <div class="cards">
  <div class="card"><div class="art art-type">${charSVG('type','16タイプ診断')}</div><h2>16タイプ性格診断</h2><p>20問・約2分。ENFP・INFJなど16タイプから、軸グラフと「近いもう一つのタイプ」付きで結果を表示します。</p><a class="btn" href="#/type-test">診断をはじめる</a></div>
  <div class="card"><div class="art art-waru">${charSVG('waru','悪口診断')}</div><h2>悪口診断</h2><p>12問・約1分。愛のある毒舌で、あなたの「ちょっと面倒な一面」と、その裏返しの強みを言い当てます。</p><a class="btn" href="#/waruguchi">診断をはじめる</a></div>
  <div class="card"><div class="art art-yoji">${charSVG('yoji','四字熟語診断')}</div><h2>四字熟語診断</h2><p>12問・約2分。16の四字熟語から、あなたを表す言葉を読みと意味つきでお届けします。</p><a class="btn" href="#/yoji">診断をはじめる</a></div>
  <div class="card"><div class="art art-aisho">${charSVG('aisho','相性チェック')}</div><h2>タイプ相性チェック</h2><p>自分と相手のタイプを選ぶだけ。相性のポイントと、うまくいくコツを表示します。</p><a class="btn" href="#/aisho">相性を見る</a></div>
 </div>
 <h2 style="margin-top:36px">16タイプ一覧</h2>
 <div class="grid16">${Object.keys(TYPES).map(c=>`<a href="#/type/${c}"><b>${c}</b>${TYPES[c].name}</a>`).join('')}</div>`;
}
let quiz=null;
function startTypeTest(compareFrom){
 quiz={kind:'type',i:0,answers:[],compareFrom:compareFrom||null};renderTypeQ();
}
function renderTypeQ(){
 const q=TYPE_Q[quiz.i];
 app.innerHTML=`<h1>16タイプ性格診断</h1><p class="meta">${quiz.i+1} / ${TYPE_Q.length} 問</p>
 <div class="progress"><i style="width:${quiz.i/TYPE_Q.length*100}%"></i></div>
 <div class="qbox"><p class="qtext">${esc(q[2])}</p>
 <div class="scale">${SCALE.map((s,idx)=>`<button onclick="answerType(${s[1]})">${s[0]}</button>`).join('')}</div>
 <div class="qnav"><button class="btn sub" ${quiz.i===0?'disabled':''} onclick="backType()">戻る</button><span class="meta">直感で選んでください</span></div></div>`;
 window.scrollTo(0,0);
}
window.startTypeTest=startTypeTest;
window.answerType=function(v){quiz.answers[quiz.i]=v;quiz.i++;if(quiz.i>=TYPE_Q.length)finishType();else renderTypeQ()};
window.backType=function(){if(quiz.i>0){quiz.i--;renderTypeQ()}};
function finishType(){
 const score=[0,0,0,0],max=[0,0,0,0];
 TYPE_Q.forEach((q,idx)=>{score[q[0]]+=q[1]*quiz.answers[idx];max[q[0]]+=2});
 let code='',pcts=[];
 AXES.forEach((ax,i)=>{const pct=Math.round((score[i]/max[i]*0.5+0.5)*100);pcts.push(pct);code+=score[i]>=0?ax[0]:ax[1]});
 // second type: flip weakest axis
 let weak=0;AXES.forEach((ax,i)=>{if(Math.abs(score[i])<Math.abs(score[weak]))weak=i});
 const second=code.split('').map((c,i)=>i===weak?(c===AXES[i][0]?AXES[i][1]:AXES[i][0]):c).join('');
 if(quiz.compareFrom&&TYPES[quiz.compareFrom]){saveHistory({kind:'type',code,pcts});location.hash='#/aisho?me='+quiz.compareFrom+'&you='+code;return}
 location.hash='#/result/'+code+'?p='+pcts.join(',')+'&s='+second+'&a='+quiz.answers.join(',');
}
function resultType(code,params){
 const t=TYPES[code];if(!t){app.innerHTML='<p>タイプが見つかりません。</p>';return}
 const pcts=(params.get('p')||'50,50,50,50').split(',').map(v=>{const n=Number(v);return isFinite(n)?Math.max(0,Math.min(100,Math.round(n))):50});while(pcts.length<4)pcts.push(50);
 const second=params.get('s');
 const url=location.href;saveHistory({kind:'type',code,pcts});
 app.innerHTML=`<div class="result-card"><div>あなたのタイプは</div><div class="code">${code}</div>
 <div class="name">${t.name}</div><p class="catch">${t.catch}</p></div>
 <div class="card" style="margin-top:14px"><h2>4つの軸</h2>
 ${AXES.map((ax,i)=>`<div class="axis"><div class="labels"><span>${ax[2]}（${ax[0]}）${pcts[i]}%</span><span>${100-pcts[i]}%（${ax[1]}）${ax[3]}</span></div><div class="bar"><i style="width:${pcts[i]}%"></i></div></div>`).join('')}
 ${pcts.some(p=>p>=40&&p<=60)?'<p>※40〜60%の軸は境界線に近く、受ける日によって結果が変わることがあります。それは失敗ではなく、両方の性質を持っているという情報です。</p>':''}
 ${second&&TYPES[second]?`<p>近いもう一つのタイプ：<a href="#/type/${second}"><b>${second} ${TYPES[second].name}</b></a>（一番接戦だった軸を反転したタイプです）</p>`:''}
 <h3>強み</h3><p>${t.strong}</p><h3>気をつけたいこと</h3><p>${t.weak}</p><h3>向いている働き方</h3><p>${t.work}</p>
 ${whyBlock(params)}
 ${shareBlock(`私の性格タイプは ${code}「${t.name}」でした！`,url)}
 <div class="share"><button class="btn" onclick="downloadCard('${code}','${t.name}')">結果カード画像を保存</button><button class="btn sub" onclick="downloadCard('${code}','${t.name}',1080,1920)">ストーリー用</button><button class="btn sub" onclick="downloadCard('${code}','${t.name}',1080,1080)">正方形</button><button class="btn sub" onclick="window.print()">印刷する</button><button class="btn sub" onclick="speakResult('あなたのタイプは ${code}、${t.name}。${t.catch}')">音声で聞く</button><a class="btn sub" href="#/history">診断履歴</a><a class="btn sub" href="#/aisho?me=${code}">友達と相性チェック</a><button class="btn sub" onclick="copyText(location.origin+location.pathname+'#/compare?from=${code}')">友達に比べるリンクをコピー</button><a class="btn sub" href="#/type-test">もう一度診断する</a><a class="btn sub" href="#/type/${code}">${code}を詳しく見る</a></div>
 </div>`;
}
function whyBlock(params){
 const a=(params.get('a')||'').split(',').map(Number);
 if(a.length!==TYPE_Q.length||a.some(v=>!isFinite(v)))return '';
 const rows=AXES.map((ax,i)=>{
  const items=TYPE_Q.map((q,idx)=>({q,idx})).filter(x=>x.q[0]===i)
   .map(x=>({text:x.q[2],push:x.q[1]*a[x.idx]}))
   .sort((x,y)=>Math.abs(y.push)-Math.abs(x.push)).slice(0,2);
  return `<p><b>${ax[2]}（${ax[0]}）／${ax[3]}（${ax[1]}）</b></p><ul>${items.map(it=>`<li>「${esc(it.text)}」→ ${it.push>=0?ax[2]+'（'+ax[0]+'）':ax[3]+'（'+ax[1]+'）'}側に強く出ました</li>`).join('')}</ul>`;
 }).join('');
 return `<details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:700">この結果になった理由（回答の内訳）</summary>${rows}</details>`;
}
function typePage(code){
 const t=TYPES[code];if(!t){app.innerHTML='<p>タイプが見つかりません。</p>';return}
 app.innerHTML=`<div class="result-card"><div class="code">${code}</div><div class="name">${t.name}</div><p class="catch">${t.catch}</p></div>
 <div class="card" style="margin-top:14px"><h2>${code}の特徴</h2><h3>強み</h3><p>${t.strong}</p>
 <h3>気をつけたいこと</h3><p>${t.weak}</p><h3>向いている働き方</h3><p>${t.work}</p>
 <div class="share"><a class="btn" href="#/type-test">自分のタイプを診断する</a><a class="btn sub" href="#/aisho?me=${code}">相性チェック</a></div></div>
 <h2 style="margin-top:28px">他のタイプ</h2><div class="grid16">${Object.keys(TYPES).filter(c=>c!==code).map(c=>`<a href="#/type/${c}"><b>${c}</b>${TYPES[c].name}</a>`).join('')}</div>`;
}
function startBinary(kind){
 quiz={kind,i:0,answers:[]};renderBinary();
}
function renderBinary(){
 const isW=quiz.kind==='waru';const qs=isW?WARU_Q:YOJI_Q;const q=qs[quiz.i];
 app.innerHTML=`<h1>${isW?'悪口診断':'四字熟語診断'}</h1><p class="meta">${quiz.i+1} / ${qs.length} 問</p>
 <div class="progress"><i style="width:${quiz.i/qs.length*100}%"></i></div>
 <div class="qbox"><p class="qtext">${esc(q[0])}</p>
 <div class="scale">${q.slice(1).map((o,idx)=>`<button onclick="answerBinary(${idx})">${esc(o)}</button>`).join('')}</div>
 <div class="qnav"><button class="btn sub" ${quiz.i===0?'disabled':''} onclick="backBinary()">戻る</button><span class="meta">直感で選んでください</span></div></div>`;
 window.scrollTo(0,0);
}
window.answerBinary=function(v){const qs=quiz.kind==='waru'?WARU_Q:YOJI_Q;quiz.answers[quiz.i]=v;quiz.i++;if(quiz.i>=qs.length)finishBinary();else renderBinary()};
window.backBinary=function(){if(quiz.i>0){quiz.i--;renderBinary()}};
function finishBinary(){
 if(quiz.kind==='waru'){
  // 4 axes x 3 questions, A=first option
  let code='',margin=0,weak=0,weakAbs=99;
  for(let ax=0;ax<4;ax++){let s=0;for(let k=0;k<3;k++)s+=quiz.answers[ax*3+k]===0?1:-1;code+=s>0?'A':'B';margin+=Math.abs(s);if(Math.abs(s)<weakAbs){weakAbs=Math.abs(s);weak=ax}}
  const doku=Math.round(margin/12*100);
  const second=code.split('').map((c,i)=>i===weak?(c==='A'?'B':'A'):c).join('');
  location.hash='#/waruguchi-result/'+code+'?d='+doku+'&s='+second;
 }else{
  // score each idiom by option index pattern (original mapping)
  const keys=Object.keys(YOJI);const score={};keys.forEach(k=>score[k]=0);
  quiz.answers.forEach((a,i)=>{score[keys[(i+a*2)%keys.length]]+=2;score[keys[(i+a*2+3)%keys.length]]+=1});
  const ranked=keys.sort((x,y)=>score[y]-score[x]);
  location.hash='#/yoji-result/'+encodeURIComponent(ranked[0])+'?s='+encodeURIComponent(ranked[1]);
 }
}
function waruResult(code,params){
 const t=WARU_TYPES[code];if(!t){app.innerHTML='<p>結果が見つかりません。</p>';return}
 const doku=params?params.get('d'):null;const second=params?params.get('s'):null;saveHistory({kind:'waru',code});
 app.innerHTML=`<div class="result-card"><div>愛のある毒舌で言うと、あなたは</div><div class="name" style="font-size:30px;margin:8px 0">${t[0]}</div>
 <p class="catch">${t[1]}</p></div>
 <div class="card" style="margin-top:14px">${doku!==null&&isFinite(Number(doku))?`<h2>毒舌度 ${Math.max(0,Math.min(100,Number(doku)))}%</h2><div class="bar"><i style="width:${Math.max(0,Math.min(100,Number(doku)))}%"></i></div><p class="meta">回答の偏りの強さから計算した目安です。</p>`:''}${second&&WARU_TYPES[second]?`<p>近いもう一つの顔：<a href="#/waruguchi-result/${second}"><b>${WARU_TYPES[second][0]}</b></a></p>`:''}<p>※悪口はすべて愛情表現です。性格や能力を判定するものではありません。</p>
 ${shareBlock(`悪口診断の結果は「${t[0]}」でした！`,location.href)}
 <div class="share"><button class="btn" onclick="downloadCard('悪口診断','${t[0]}')">結果カード画像を保存</button><a class="btn sub" href="#/waruguchi">もう一度診断する</a><a class="btn sub" href="#/type-test">16タイプ診断もやってみる</a></div></div>`;
}
function yojiResult(name,params){
 const t=YOJI[name];if(!t){app.innerHTML='<p>結果が見つかりません。</p>';return}
 const second=params?params.get('s'):null;saveHistory({kind:'yoji',code:name});
 app.innerHTML=`<div class="result-card"><div>あなたを表す四字熟語は</div><div class="code" style="letter-spacing:6px"><ruby>${name}<rt>${t[0]}</rt></ruby></div>
 <div class="name">${t[0]}</div><p class="catch">${t[1]}</p></div>
 <div class="card" style="margin-top:14px"><h2>あなたの中での出方</h2><p>${t[2]}</p>${second&&YOJI[second]?`<p>近いもう一つの四字熟語：<a href="#/yoji-result/${encodeURIComponent(second)}"><b>${second}</b>（${YOJI[second][0]}）</a></p>`:''}
 ${shareBlock(`四字熟語診断の結果は「${name}」でした！`,location.href)}
 <div class="share"><button class="btn" onclick="downloadCard('${name}','${t[0]}')">結果カード画像を保存</button><a class="btn sub" href="#/yoji">もう一度診断する</a><a class="btn sub" href="#/waruguchi">悪口診断もやってみる</a></div></div>
 <h2 style="margin-top:28px">16の四字熟語</h2><div class="grid16">${Object.keys(YOJI).map(k=>`<a href="#/yoji-result/${encodeURIComponent(k)}"><b>${k}</b>${YOJI[k][0]}</a>`).join('')}</div>`;
}
function aisho(params){
 const me=TYPES[params.get('me')]?params.get('me'):'ENFP';const you0=TYPES[params.get('you')]?params.get('you'):'INFJ';
 const opts=sel=>Object.keys(TYPES).map(c=>`<option ${c===sel?'selected':''} value="${c}">${c} ${TYPES[c].name}</option>`).join('');
 app.innerHTML=`<h1>タイプ相性チェック</h1><div class="card">
 <label>あなたのタイプ</label><select id="me">${opts(me)}</select>
 <label>相手のタイプ</label><select id="you">${opts(you0)}</select>
 <button class="btn" onclick="calcAisho()">相性を見る</button><div id="aisho-out" style="margin-top:16px"></div></div>`;
 if(params.get('you'))calcAisho();
}
window.calcAisho=function(){
 const me=document.getElementById('me').value,you=document.getElementById('you').value;
 let score=35;const notes=[];const tips=[];
 const TIP=['外向／内向の違いは、遊び方と休み方の約束を決めると衝突が減ります','現実的／直感的の違いは、具体例と全体像の両方を話すと伝わります','論理／共感の違いは、結論の前に気持ちを一言添えると角が立ちません','計画／柔軟の違いは、決めることと任せることを分けておくと楽です'];
 for(let i=0;i<4;i++){
  if(me[i]===you[i]){score+=8;notes.push(`${AXES[i][2]}／${AXES[i][3]}の傾向が近く、価値観を共有しやすい`)}
  else{score+=2;notes.push(`${AXES[i][2]}／${AXES[i][3]}は正反対で、お互いにない視点を補える`);tips.push(TIP[i])}
 }
 if(me[1]===you[1])score+=10;
 document.getElementById('aisho-out').innerHTML=`<h2>${me} × ${you}：相性 ${score}%</h2>
 <ul>${notes.map(n=>`<li>${n}</li>`).join('')}</ul>
 ${tips.length?`<h3>うまくいくコツ</h3><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`:'<p>うまくいくコツ：似ている分、同じ弱点も共有しがちです。苦手なことは二人で仕組みを作りましょう。</p>'}
 <p class="meta">※スコアは軸の組み合わせからの目安で、関係の良し悪しを決めるものではありません。</p>
 ${shareBlock(`${me}と${you}の相性は${score}%でした！`,location.origin+location.pathname+'#/aisho?me='+me+'&you='+you)}`;
};

function saveHistory(entry){try{let h=JSON.parse(localStorage.getItem('diag-history')||'[]');const key=JSON.stringify(entry);if(!h.length||JSON.stringify({kind:h[0].kind,code:h[0].code,pcts:h[0].pcts})!==key){h.unshift(Object.assign({date:new Date().toISOString().slice(0,10)},entry));localStorage.setItem('diag-history',JSON.stringify(h.slice(0,30)))}}catch(e){}}
window.downloadCard=function(title,sub,W,H){
 W=W||1080;H=H||1350;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const cy=H/1350;
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2E1A3E');g.addColorStop(1,'#7A46A1');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.textAlign='center';x.font='700 54px sans-serif';x.fillText('性格タイプ診断ラボ',W/2,180*cy);
 x.font='900 '+(title.length>6?96:150)+'px sans-serif';x.fillText(title,W/2,560*cy);
 x.font='700 64px sans-serif';
 const words=sub.split('');let line='',y=720*cy;
 words.forEach(ch=>{if(x.measureText(line+ch).width>W-200){x.fillText(line,W/2,y);y+=90*cy;line=ch}else line+=ch});
 x.fillText(line,W/2,y);
 x.font='400 44px sans-serif';x.fillText('無料・登録不要',W/2,H-130*cy);
 const a=document.createElement('a');a.download='diagnosis-card.png';a.href=c.toDataURL('image/png');a.click();toast('カード画像を保存しました');
};
function historyPage(){
 let h=[];try{h=JSON.parse(localStorage.getItem('diag-history')||'[]')}catch(e){}
 const label=r=>r.kind==='waru'?('悪口診断：'+(WARU_TYPES[r.code]?WARU_TYPES[r.code][0]:r.code)):r.kind==='yoji'?('四字熟語診断：'+r.code):(r.code+' '+(TYPES[r.code]?TYPES[r.code].name:''));
 const types=h.filter(r=>(!r.kind||r.kind==='type')&&r.pcts);
 let compare='';
 if(types.length>=2){const a=types[0],b=types[1];compare=`<h2>前回との比較</h2><p class="meta">${b.date} ${b.code} → ${a.date} ${a.code}</p>`+AXES.map((ax,i)=>`<div class="axis"><div class="labels"><span>${ax[2]}（${ax[0]}）</span><span>前回 ${b.pcts[i]}% → 今回 ${a.pcts[i]}%</span></div><div class="bar"><i style="width:${a.pcts[i]}%"></i></div></div>`).join('')}
 app.innerHTML=`<h1>診断履歴</h1><div class="card">${h.length?h.map(r=>`<p><b>${label(r)}</b> <span class="meta">${r.date}</span></p>`).join(''):'<p>まだ履歴がありません。診断を受けると、ここに結果が残ります（この端末の中だけに保存されます）。</p>'}
 ${compare}
 <p class="meta">結果が前回と違う場合、境界線に近い軸があるサインです。軸グラフの％を見比べると、自分の傾向がより分かります。</p>
 <div class="share"><a class="btn" href="#/type-test">もう一度診断する</a><a class="btn sub" href="#/waruguchi">悪口診断</a><a class="btn sub" href="#/yoji">四字熟語診断</a></div></div>`;
}
function latest(kind){try{const h=JSON.parse(localStorage.getItem('diag-history')||'[]');return h.find(r=>r.kind===kind||(!r.kind&&kind==='type'))||null}catch(e){return null}}
function profilePage(){
 const ty=latest('type'),wa=latest('waru'),yo=latest('yoji');
 const done=[ty,wa,yo].filter(Boolean).length;
 const row=(label,val,link)=>`<p><b>${label}</b>：${val||'まだ診断していません'} ${val?'':`<a href="${link}">診断する</a>`}</p>`;
 app.innerHTML=`<h1>マイプロフィール</h1><div class="result-card"><div>3つの診断プロフィール（${done}/3 完了）</div>
 <div class="name" style="font-size:30px;margin:10px 0">${ty?ty.code+' '+TYPES[ty.code].name:'16タイプ未診断'}</div>
 <p class="catch">${wa&&WARU_TYPES[wa.code]?'悪口診断：'+WARU_TYPES[wa.code][0]:'悪口診断：未診断'}<br>${yo?'四字熟語：'+yo.code:'四字熟語：未診断'}</p></div>
 <div class="card" style="margin-top:14px">
 ${row('16タイプ診断',ty?ty.code+' '+TYPES[ty.code].name:'','#/type-test')}
 ${row('悪口診断',wa&&WARU_TYPES[wa.code]?WARU_TYPES[wa.code][0]:'','#/waruguchi')}
 ${row('四字熟語診断',yo?yo.code+'（'+(YOJI[yo.code]?YOJI[yo.code][0]:'')+'）':'','#/yoji')}
 <p class="meta">結果はこの端末の中だけに保存されます。3つそろうと、あなただけのプロフィールカードになります。</p>
 <div class="share"><button class="btn" onclick="downloadProfile()">プロフィールカードを保存</button><button class="btn sub" onclick="downloadProfile(1080,1920)">ストーリー用</button><button class="btn sub" onclick="window.print()">印刷する</button></div></div>`;
}
window.downloadProfile=function(W,H){
 const ty=latest('type'),wa=latest('waru'),yo=latest('yoji');
 const lines=[ty?ty.code+' '+TYPES[ty.code].name:'16タイプ未診断',wa&&WARU_TYPES[wa.code]?'悪口：'+WARU_TYPES[wa.code][0]:'悪口：未診断',yo?'四字熟語：'+yo.code:'四字熟語：未診断'];
 W=W||1080;H=H||1350;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2E1A3E');g.addColorStop(1,'#B03A7A');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#fff';x.textAlign='center';x.font='700 54px sans-serif';x.fillText('性格タイプ診断ラボ',W/2,H*0.14);
 x.font='800 72px sans-serif';lines.forEach((l,i)=>x.fillText(l,W/2,H*0.36+i*150));
 x.font='400 44px sans-serif';x.fillText('無料・登録不要',W/2,H*0.9);
 const a=document.createElement('a');a.download='diagnosis-profile.png';a.href=c.toDataURL('image/png');a.click();toast('プロフィールカードを保存しました');
};
function simple(title,body){app.innerHTML=`<div class="card"><h1>${title}</h1>${body}</div>`}
function route(){
 const raw=location.hash.replace(/^#\/?/,'');
 const [path,qs]=raw.split('?');const params=new URLSearchParams(qs||'');
 const parts=path.split('/').filter(Boolean);
 if(parts.length===0)return home();
 if(parts[0]==='type-test')return startTypeTest();
 if(parts[0]==='waruguchi')return startBinary('waru');
 if(parts[0]==='yoji')return startBinary('yoji');
 if(parts[0]==='result')return resultType(parts[1],params);
 if(parts[0]==='type')return typePage(parts[1]);
 if(parts[0]==='waruguchi-result')return waruResult(parts[1],params);
 if(parts[0]==='yoji-result')return yojiResult(decodeURIComponent(parts[1]||''),params);
 if(parts[0]==='aisho')return aisho(params);
 if(parts[0]==='compare'){const from=params.get('from');if(from&&TYPES[from]){app.innerHTML=`<div class="result-card"><div>友達のタイプは</div><div class="code">${from}</div><div class="name">${TYPES[from].name}</div><p class="catch">あなたも診断して、二人の相性を見てみよう</p></div><div class="share" style="justify-content:center"><button class="btn" onclick="startTypeTest('${from}')">診断して相性を見る</button></div>`;return}return home();}
 if(parts[0]==='history')return historyPage();
 if(parts[0]==='profile')return profilePage();
 if(parts[0]==='about')return simple('このサイトについて','<p>無料で楽しめる性格タイプ診断サイトです。診断は娯楽・自己理解のきっかけを目的としており、医学・心理検査ではありません。</p>');
 if(parts[0]==='privacy')return simple('プライバシーポリシー','<p>診断の回答はあなたのブラウザ内でのみ処理され、サーバーへ送信・保存されません。</p>');
 if(parts[0]==='terms')return simple('利用規約','<p>本サイトの診断結果は娯楽目的です。結果をもとにした判断は自己責任でお願いします。</p>');
 home();
}
window.addEventListener('hashchange',route);
route();
