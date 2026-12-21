const projects=[
{id:'retro',name:'复古未来 · 家电展陈',en:'RETRO FUTURE',cat:'home',genre:'家电 / 品牌主视觉',cover:'retro.webp',images:['retro.webp','retro-board.webp','future-retro.webp','retro-poster.webp'],desc:'将日常电器放入复古百货橱窗，用温暖橙色、几何舞台和印刷颗粒建立时代记忆。',idea:'通过颜色、体块和怀旧的生活方式叙事形成系列感。视觉焦点首先是家电，人物成为情绪引导。',use:'品牌活动 KV、家电新品发布、专题页与横幅视觉。',wide:true,bg:'#c55a12'},
{id:'headphones',name:'声场 · 未来数码',en:'AUDIO IN MOTION',cat:'tech',genre:'耳机 / 产品海报',cover:'headphones.webp',images:['headphones.webp','chrome.webp'],desc:'以光环、反射与悬浮构图突出耳机轮廓，将声音的空间感转化为可见形态。',idea:'冷暗背景分离金属材质与产品轮廓；在第二个方向中尝试液态铬与紫色反光，突出透明结构。',use:'数码产品主视觉、新品海报、详情页氛围图。',bg:'#141824'},
{id:'field',name:'极地现场 · 户外服装',en:'FIELD NOTES',cat:'fashion',genre:'户外 / 场景叙事',cover:'field.webp',images:['field.webp','field-board.webp'],desc:'以辽阔地貌与人物在环境中的比例建立户外探索主题，让服装进入真实感强烈的使用场景。',idea:'冷灰山脉、风雪与高反差地形；服装作为行动中的视觉锚点，避免纯棚拍的乏味。',use:'户外服饰品牌形象、季节系列主题页、TVC 前期情绪板。',bg:'#303b38'},
{id:'object',name:'物与光 · 日常设计',en:'OBJECTS & LIGHT',cat:'home',genre:'小家电 / 生活方式',cover:'object.webp',images:['object.webp','white-board.webp','secret-board.webp'],desc:'以建筑般的留白、光影与材质呈现日常物件，让产品的造型与使用情绪成为主角。',idea:'采用柔和的侧光、低饱和石材空间，以局部红色建立克制而明确的视觉重点。',use:'家居品牌专题、产品详情页场景图、生活方式内容。',wide:true,bg:'#d9d5c9'},
{id:'fashion',name:'巴黎编辑 · 时尚视觉',en:'THE STORE SERIES',cat:'fashion',genre:'时尚 / 商业编辑',cover:'fashion.webp',images:['fashion.webp','fashion-board.webp','jacket.webp'],desc:'借助时装编辑摄影的黑白街景与强烈剪裁，探索服饰如何在人物姿态和环境中建立辨识度。',idea:'一组克制黑白、另一组高饱和未来材质，以对照展示不同商品定位下的设计选择。',use:'服装新品系列、品牌主图、Lookbook 概念。',contain:true,bg:'#282826'},
{id:'beauty',name:'色彩实验 · 美妆视觉',en:'MADE TO MOVE',cat:'beauty',genre:'美妆 / 色彩主视觉',cover:'beauty.webp',images:['beauty.webp','lab-board.webp'],desc:'让包装在明亮的色彩、透明材质和几何形态中成为视觉主角。',idea:'从包装配色出发组织背景、光线与陈列结构，不添加未经验证的产品功效。',use:'美妆活动页、主图创意、社交媒体广告视觉。',bg:'#e9b6a6'},
{id:'aroma',name:'气味与时间 · 香氛',en:'A SCENT OF STILLNESS',cat:'beauty',genre:'香氛 / 生活方式',cover:'aroma.webp',images:['aroma.webp','theatre-board.webp'],desc:'通过自然光、绿植与温润材质表现香氛的生活情境，将不可见的气味转译为静谧画面。',idea:'以浅景深、光线与细腻质感组织注意力，避免过度堆积装饰元素。',use:'香氛产品详情、品牌场景视觉、短视频情绪板。',contain:true,bg:'#676653'},
{id:'archive',name:'未来档案 · 物件研究',en:'OBJECTS OF NOW',cat:'tech',genre:'数码 / 概念静物',cover:'archive.webp',images:['archive.webp','archive-board.webp','lens.webp','luxury-board.webp'],desc:'将产品放入档案式、收藏式的展陈语境，探索技术物件与时间、质感之间的关系。',idea:'从复古收藏的温暖色泽延伸至废墟温室的冷绿自然光，关注表面材质与环境叙事。',use:'数码产品概念广告、品牌故事与艺术化视觉提案。',contain:true,bg:'#655f4f'}
];
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=s=>'assets/'+s;
let scripts=[],scriptCategory='all',scriptLoadError=false;
const list=$('scriptList'), dialogs={film:$('filmDialog'),script:$('scriptDialog'),project:$('projectDialog'),resume:$('resumeDialog'),asset:$('assetDialog')};
function renderScripts(){
 const term=$('scriptSearch').value.trim().toLowerCase(),items=scripts.filter(s=>(scriptCategory==='all'||s.category===scriptCategory)&&(!term||[s.title,s.category,s.logline,s.idea,...s.beats,s.content].join(' ').toLowerCase().includes(term)));
 $('scriptCount').textContent=items.length+' / '+scripts.length+' 部剧本';$('scriptClear').hidden=scriptCategory==='all'&&!term;
 list.innerHTML=items.length?items.map(s=>`<button class="script-row" data-open-script="${s.id}"><span class="script-category">${escapeHtml(s.category)}</span><span class="script-name"><strong>${escapeHtml(s.title)}</strong><span>${escapeHtml(s.logline)}</span></span><span class="script-format">${escapeHtml(s.format)}</span><span class="read-link">阅读</span></button>`).join(''):'<p class="empty">未找到匹配的剧本，请更换关键词或清除筛选。</p>';
}
function selectScriptCategory(c){scriptCategory=c;[...$('scriptFilters').children].forEach(el=>{const v=el.dataset.scriptFilter===c;el.classList.toggle('active',v);el.setAttribute('aria-pressed',String(v))});renderScripts()}
$('scriptFilters').addEventListener('click',e=>{const b=e.target.closest('[data-script-filter]');if(b)selectScriptCategory(b.dataset.scriptFilter)});
$('scriptSearch').addEventListener('input',renderScripts);$('scriptClear').onclick=()=>{$('scriptSearch').value='';selectScriptCategory('all')};
function drawScript(id){
 const s=scripts.find(x=>x.id===id);if(!s){
  if(!scripts.length&&!scriptLoadError){$('scriptContent').innerHTML='<div class="script-body"><h2 id="scriptTitle">正在读取剧本…</h2></div>';return true}
  return false
 }
 const i=scripts.indexOf(s);
 $('scriptContent').innerHTML=`<header class="script-heading"><p class="eyebrow">${escapeHtml(s.category)} / ${escapeHtml(s.format)}</p><h2 id="scriptTitle">${escapeHtml(s.title)}</h2><p>${escapeHtml(s.logline)}</p></header><div class="reader-nav" role="group" aria-label="剧本阅读模式"><button class="active" data-reader="overview" aria-pressed="true">创作概览</button><button data-reader="text" aria-pressed="false">${escapeHtml(s.readerLabel||'完整剧本文字')}</button>${s.id==='f1'?'<button data-open-film class="text-link">观看最终成片</button>':''}</div><div class="script-body"><div id="readerOverview"><section><h3>创作思路</h3><p>${escapeHtml(s.idea)}</p></section><section><h3>叙事大纲</h3><ol class="story-beats detailed-beats">${s.beats.map((x,j)=>`<li><strong>${escapeHtml(x)}</strong>${s.beatDetails?.[j]?`<p>${escapeHtml(s.beatDetails[j])}</p>`:''}</li>`).join('')}</ol></section><button class="primary" data-reader="text">${escapeHtml(s.readerLabel?'阅读'+s.readerLabel:'阅读完整剧本')}</button></div><div id="readerText" hidden><section><div class="script-source"><h3>${escapeHtml(s.readerLabel||'剧本原文')}</h3><span>${escapeHtml(s.readerNote||'由保存文档提取，表格与排版已简化')}</span></div><p class="source-name">${escapeHtml(s.source)}</p><div class="script-manuscript">${escapeHtml(s.content)}</div></section></div></div><div class="case-nav"><button class="outline" data-open-script="${scripts[(i+scripts.length-1)%scripts.length].id}">上一篇剧本</button><button class="outline" data-open-script="${scripts[(i+1)%scripts.length].id}">下一篇剧本</button></div>`;
 return true;
}
function readerMode(mode){$('readerOverview').hidden=mode==='text';$('readerText').hidden=mode!=='text';document.querySelectorAll('.reader-nav [data-reader]').forEach(b=>{const a=b.dataset.reader===mode;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a))});dialogs.script.scrollTop=0}
const films={
 spring:{title:'未被允许的春天',genre:'韩系真人情感短剧 / FEATURED FILM',meta:'04:10 · 9:16 · 正片',file:'films/spring.mp4',poster:'films/spring.webp',portrait:true,script:'spring',desc:'以韩系写实影像表现权力、关系与无法言说的情感。作品重点呈现人物表演、情绪推进、角色连续性与镜头调度。'},
 critical:{title:'临界点',genre:'未来末世科幻 / FILM TRAILER',meta:'01:20 · 16:9 · 电影预告片',file:'films/critical.mp4',poster:'films/critical.webp',desc:'末世科幻电影预告片，以地面叙事与宇宙尺度的视觉对照，展现世界观构建、电影感镜头与预告片节奏。'},
 comeback:{title:'捡个废柴当大哥',genre:'真人搞笑逆袭 / SHORT DRAMA',meta:'03:03 · 9:16 · 正片',file:'films/comeback.mp4',poster:'films/comeback.webp',portrait:true,script:'zero',desc:'在都市冲突与科幻设定中融入荒诞喜剧、反差与逆袭。通过角色表演、节奏变化与连续镜头推进故事。'},
 showreel:{title:'影像混剪',genre:'精选作品 / SHOWREEL',meta:'01:05 · 16:9 · 作品合集',file:'films/showreel.mp4',poster:'films/showreel.webp',desc:'从太空、地貌到动作场面，集中展现多类型 AIGC 影像的构图、运镜与剪辑节奏。'},
 f1:{title:'再次出发 / F1 MV',genre:'AIGC 音乐影像 / MUSIC FILM',meta:'03:23 · 16:9 · 个人独立创作',file:'f1-mv.mp4',poster:'f1-poster.webp',script:'f1',desc:'从挫败到重新出发，以竞速镜头与音乐情绪串联车手的回归之旅。个人创作，非 F1 官方宣传片。'}
};
const mediaIndex={
  "f1": [
    {
      "time": 12.69,
      "image": "films/f1-face.webp",
      "caption": "头盔内的表情特写"
    },
    {
      "time": 38.069,
      "image": "films/f1-race.webp",
      "caption": "赛道群像与竞速空间"
    },
    {
      "time": 164.965,
      "image": "films/f1-return.webp",
      "caption": "赛后人物叙事"
    }
  ],
  "comeback": [
    {
      "time": 34.381,
      "image": "films/comeback-contrast.webp",
      "caption": "高低站位形成角色反差"
    },
    {
      "time": 103.144,
      "image": "films/comeback-expression.webp",
      "caption": "近景捕捉人物表情"
    },
    {
      "time": 148.985,
      "image": "films/comeback-action.webp",
      "caption": "动作场面推动冲突"
    }
  ],
  "critical": [
    {
      "time": 14.925,
      "image": "films/critical-people.webp",
      "caption": "人物近景建立危机感"
    },
    {
      "time": 34.825,
      "image": "films/critical-launch.webp",
      "caption": "火箭升空扩大叙事尺度"
    },
    {
      "time": 64.675,
      "image": "films/critical-space.webp",
      "caption": "太空人物与天体的尺度对照"
    }
  ],
  "showreel": [
    {
      "time": 12.119,
      "image": "films/reel-space.webp",
      "caption": "太空远景与体积光"
    },
    {
      "time": 28.277,
      "image": "films/reel-dust.webp",
      "caption": "人物与环境的尺度关系"
    },
    {
      "time": 44.435,
      "image": "films/reel-person.webp",
      "caption": "近景转入人物情绪"
    }
  ],
  "spring": [
    {
      "time": 46.906,
      "image": "films/spring-relationship.webp",
      "caption": "双人同框建立人物关系"
    },
    {
      "time": 78.177,
      "image": "films/spring-conflict.webp",
      "caption": "办公空间与人物站位表现权力差"
    },
    {
      "time": 109.448,
      "image": "films/spring-rain-proof.webp",
      "caption": "雨夜奔跑以环境光与运动强化情绪"
    },
    {
      "time": 171.99,
      "image": "films/spring-reaction.webp",
      "caption": "车内近景表现情绪反应"
    }
  ]
};
const roles={
 spring:'原创剧本、人物关系设计与韩系真人影像创作。',
 critical:'参与世界观构思、视觉风格设计、场景搭建及 AI 镜头制作。',
 comeback:'个人原创短剧项目；剧本及创作思路见档案。',
 showreel:'个人作品精选、镜头选择与混剪呈现。',
 f1:'个人独立完成创作、AI 生成与剪辑。'
};
const assetGroups=[['all','全部'],['春天','未被允许的春天'],['科幻角色','科幻角色'],['逆袭短剧','捡个废柴当大哥'],['赛车角色','赛车角色'],['战甲角色','战甲角色'],['其他角色','其他角色']];
const assetHighlights=['c019','c050','c087','c006','c027','c062','c021','c023','c055','c076','c009','c041'];
const assetOrder=[...characterAssets].sort((a,b)=>(assetHighlights.indexOf(a.id)<0?999:assetHighlights.indexOf(a.id))-(assetHighlights.indexOf(b.id)<0?999:assetHighlights.indexOf(b.id)));
let assetGroup='all',assetLimit=12,assetActiveId=null;
const assetName=a=>a.role+' · '+a.detail;
const groupLabel=g=>assetGroups.find(x=>x[0]===g)?.[1]||g;
function assetCard(a){return `<button class="asset-card" data-open-asset="${a.id}" aria-label="查看 ${escapeHtml(assetName(a))}"><span class="asset-card-image"><img src="${a.thumb}" width="${a.width}" height="${a.height}" loading="lazy" decoding="async" alt="${escapeHtml(assetName(a))}"></span><span class="asset-card-caption"><strong>${escapeHtml(a.role)}</strong><span>${escapeHtml(a.detail)}</span></span></button>`}
function filteredAssets(){const role=$('assetRole').value,kind=$('assetType').value,q=$('assetSearch').value.trim().toLowerCase();return assetOrder.filter(a=>(assetGroup==='all'||a.group===assetGroup)&&(role==='all'||a.role===role)&&(kind==='all'||a.kind===kind)&&(!q||(assetName(a)+' '+groupLabel(a.group)).toLowerCase().includes(q)))}
function renderAssetFilters(){ $('assetFilters').innerHTML=assetGroups.map(([id,label])=>`<button data-asset-group="${id}" aria-pressed="${id===assetGroup}">${label}<small>${id==='all'?characterAssets.length:characterAssets.filter(a=>a.group===id).length}</small></button>`).join('');const names=[...new Set(characterAssets.filter(a=>assetGroup==='all'||a.group===assetGroup).map(a=>a.role))];$('assetRole').innerHTML='<option value="all">全部角色</option>'+names.map(n=>`<option>${escapeHtml(n)}</option>`).join('')}
function renderAssets(){const rows=filteredAssets(),shown=rows.slice(0,assetLimit);$('assetGrid').innerHTML=shown.length?shown.map(assetCard).join(''):'<p class="asset-empty">没有匹配的资产图，请调整筛选条件。</p>';$('assetCount').textContent='显示 '+shown.length+' / '+rows.length+' 张';$('assetMore').hidden=shown.length>=rows.length;$('assetMore').textContent='加载更多（剩余 '+Math.max(0,rows.length-shown.length)+' 张）';$('assetReset').hidden=assetGroup==='all'&&$('assetRole').value==='all'&&$('assetType').value==='all'&&!$('assetSearch').value}
function changeAssetGroup(g,scroll=false){assetGroup=g;assetLimit=12;$('assetType').value='all';$('assetSearch').value='';renderAssetFilters();renderAssets();if(scroll)$('assetFilters').scrollIntoView({block:'center'})}
$('totalAssets').textContent=characterAssets.length;
$('assetCaseImages').innerHTML=['c019','c050','c087'].map(id=>assetCard(characterAssets.find(a=>a.id===id))).join('');
renderAssetFilters();renderAssets();
for(const id of ['assetRole','assetType','assetSearch'])$(id).addEventListener(id==='assetSearch'?'input':'change',()=>{assetLimit=12;renderAssets()});
$('assetMore').addEventListener('click',()=>{const previously=assetLimit;assetLimit+=12;renderAssets();$('assetGrid').children[previously]?.focus({preventScroll:true})});
$('assetReset').addEventListener('click',()=>changeAssetGroup('all'));
function drawAsset(id){const a=characterAssets.find(x=>x.id===id);if(!a)return false;assetActiveId=id;const f=filteredAssets(),sequence=f.some(x=>x.id===id)?f:assetOrder,i=sequence.findIndex(x=>x.id===id);$('assetTitle').textContent=a.role;$('assetDetailName').textContent=a.detail;$('assetDetailGroup').textContent=groupLabel(a.group);$('assetPosition').textContent=(i+1)+' / '+sequence.length;$('assetPrev').disabled=i===0;$('assetNext').disabled=i===sequence.length-1;$('assetPrev').dataset.openAsset=sequence[i-1]?.id||'';$('assetNext').dataset.openAsset=sequence[i+1]?.id||'';const img=$('assetFullImage'),status=$('assetImageStatus');status.hidden=false;status.textContent='加载高清图…';img.alt=assetName(a);img.onload=()=>{status.hidden=true};img.onerror=()=>{status.hidden=false;status.textContent='图片暂时无法加载，请刷新重试。'};img.src=a.large;if(img.complete&&img.naturalWidth)status.hidden=true;return true}
const filmOrder=['spring','critical','showreel','comeback','f1'];
const player=$('filmPlayer');
let currentRoute='',trigger=null,returnScroll=0,activeFilm=null,pendingSeek=null,loadToken=0,slowTimer,loadTimer;
const formatTime=t=>Math.floor(t/60).toString().padStart(2,'0')+':'+Math.floor(t%60).toString().padStart(2,'0');
function proofCards(id,limit=3){return (mediaIndex[id]||[]).slice(0,limit).map(x=>`<button class="proof-card" data-film="${id}" data-start="${x.time}" aria-label="定位到 ${formatTime(x.time)}：${escapeHtml(x.caption)}"><span class="proof-image"><img src="${asset(x.image)}" alt="${escapeHtml(x.caption)}" loading="lazy" width="${films[id].portrait?320:480}" height="${films[id].portrait?568:270}"><span class="proof-time">${formatTime(x.time)} ▶</span></span><span class="proof-caption">${escapeHtml(x.caption)}</span></button>`).join('')}
$('featuredProof').innerHTML=proofCards('spring');
function status(message='',retry=false,manual=false){$('playStatus').hidden=!message;$('playStatusText').textContent=message;$('retryFilm').hidden=!retry;$('manualFilm').hidden=!manual}
function clearWait(){clearTimeout(slowTimer);clearTimeout(loadTimer)}
function beginWait(){clearWait();const token=loadToken;slowTimer=setTimeout(()=>{if(token===loadToken&&activeFilm)status('视频加载中…')},1000);loadTimer=setTimeout(()=>{if(token===loadToken&&activeFilm)status('加载时间较长，可重新加载。',true)},8000)}
function playFilm(){if(!activeFilm)return;const token=loadToken;$('filmEnd').hidden=true;beginWait();player.play().catch(e=>{if(token!==loadToken||!activeFilm)return;clearWait();if(e.name==='NotAllowedError')status('请点击播放开始观看。',false,true);else if(e.name!=='AbortError')status('视频暂时无法播放，请重试。',true,true)})}
function seekFilm(t){pendingSeek=t;if(player.readyState>=1){player.currentTime=Math.min(t,player.duration||t);pendingSeek=null}playFilm();player.scrollIntoView({block:'nearest',behavior:'instant'})}
function drawFilm(id){
 const f=films[id];if(!f)return false;
 activeFilm=id;loadToken++;
 dialogs.film.classList.toggle('portrait',!!f.portrait);
 $('filmTitle').textContent=f.title;$('filmGenre').textContent=f.genre;$('filmMeta').textContent=f.meta;$('filmDesc').textContent=f.desc;
 $('filmRole').innerHTML='<strong>个人贡献</strong>'+escapeHtml(roles[id]);
 $('filmProof').innerHTML=proofCards(id,4);$('filmEnd').hidden=true;status();
 player.poster=asset(f.poster);player.src=asset(f.file);player.setAttribute('aria-label',f.title+' 视频播放器');
 $('filmScript').hidden=!f.script;$('filmScript').dataset.openScript=f.script||'';
 $('filmAssetLink').hidden=!['spring','critical','comeback','f1'].includes(id);$('filmAssetLink').dataset.filmAssetGroup={spring:'春天',critical:'科幻角色',comeback:'逆袭短剧',f1:'赛车角色'}[id]||'';
 const next=filmOrder[(filmOrder.indexOf(id)+1)%filmOrder.length];$('nextFilm').dataset.film=next;
 return true;
}
function drawProject(id){
 const p=projects.find(p=>p.id===id);if(!p)return false;
 $('projectContent').innerHTML='<p class="overline">'+escapeHtml(p.en)+' / 概念视觉</p><h2 id="projectTitle">'+escapeHtml(p.name)+'</h2><p>'+escapeHtml(p.desc)+'</p><div class="project-images">'+p.images.map(i=>'<img loading="lazy" src="'+asset(i)+'" alt="'+escapeHtml(p.name)+' 视觉探索">').join('')+'</div><h3>创作思路</h3><p>'+escapeHtml(p.idea)+'</p><p class="project-note">独立概念视觉探索，非客户委托或实际投放案例。</p>';return true;
}
$('gallery').innerHTML=projects.map(p=>'<button data-open-project="'+escapeHtml(p.id)+'"><img src="'+asset(p.cover)+'" alt="'+escapeHtml(p.name)+'" loading="lazy"><strong>'+escapeHtml(p.name)+'</strong></button>').join('');
function isRoute(h){return /^#(?:film\/[^/]+|script\/[^/]+|project\/[^/]+|asset\/[^/]+|resume)$/.test(h)}
function closeAll(){clearWait();activeFilm=null;pendingSeek=null;loadToken++;player.pause();player.removeAttribute('src');player.load();for(const d of Object.values(dialogs))if(d.open)d.close();document.body.style.overflow='';status()}
function route(play=false,start=null){
 const h=location.hash;
 if(h===currentRoute&&isRoute(h)){if(start!==null&&activeFilm)seekFilm(start);return}
 const previous=!!currentRoute;closeAll();currentRoute='';document.title='DOER. — 李文鑫 | AIGC 影视创作';
 if(!isRoute(h)){if(previous&&trigger?.isConnected){window.scrollTo({top:returnScroll,behavior:'instant'});trigger.focus({preventScroll:true});trigger=null}return}
 const [kind,id]=h.slice(1).split('/'),d=dialogs[kind];if(!d)return;
 const ok=kind==='film'?drawFilm(id):kind==='script'?drawScript(id):kind==='project'?drawProject(id):kind==='asset'?drawAsset(id):true;
 if(!ok){history.replaceState(null,'',kind==='script'?'#scripts':kind==='asset'?'#assets':'#work');return}
 currentRoute=h;d.showModal();d.scrollTop=0;document.body.style.overflow='hidden';
 if(kind==='asset')document.title=$('assetTitle').textContent+' · '+$('assetDetailName').textContent+' | 李文鑫 DOER';
 if(kind==='film'){document.title=films[id].title+' | 李文鑫 DOER';if(start!==null)seekFilm(start);else if(play)playFilm()}
}
function navigate(path,b,start=null){
 if(!isRoute(location.hash)){trigger=b||document.activeElement;returnScroll=window.scrollY;history.pushState({doerModal:true},'','#'+path)}
 else history.replaceState(history.state?.doerModal?{doerModal:true}:null,'','#'+path);
 route(path.startsWith('film/'),start);
}
function dismiss(){if(history.state?.doerModal){history.back();return}; const h=location.hash;history.replaceState(null,'',h.startsWith('#script/')?'#scripts':h==='#resume'?'#about':h.startsWith('#asset/')?'#assets':'#work');route();document.querySelector(location.hash)?.scrollIntoView()}
for(const d of Object.values(dialogs)){d.addEventListener('cancel',e=>{e.preventDefault();dismiss()});d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}})}
window.addEventListener('popstate',()=>route());window.addEventListener('hashchange',()=>route());
player.addEventListener('loadedmetadata',()=>{if(activeFilm&&pendingSeek!==null){player.currentTime=Math.min(pendingSeek,player.duration||pendingSeek);pendingSeek=null}});
player.addEventListener('playing',()=>{clearWait();status();$('filmEnd').hidden=true});
player.addEventListener('waiting',()=>{if(activeFilm&&!player.paused)beginWait()});
player.addEventListener('pause',()=>{clearWait();if(activeFilm&&!player.error)status()});
player.addEventListener('error',()=>{if(activeFilm&&player.getAttribute('src')){clearWait();status('视频暂时无法加载，请重试。',true)}});
player.addEventListener('ended',()=>{clearWait();status();$('filmEnd').hidden=false});
$('retryFilm').onclick=()=>{if(!activeFilm)return;const t=player.currentTime;player.load();pendingSeek=t;playFilm()};
$('manualFilm').onclick=playFilm;$('replayFilm').onclick=()=>{player.currentTime=0;playFilm()};
$('filmContact').onclick=()=>{trigger=null;history.replaceState(null,'','#about');route();$('about').scrollIntoView()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause()});
window.addEventListener('pagehide',()=>player.pause());
function toast(t){const el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,2400)}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('链接已复制')}catch{toast('复制失败，请手动复制地址栏链接')}}
$('copySite').onclick=()=>copy(location.origin+location.pathname);
$('printResume').onclick=()=>window.print();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-close'))dismiss();else if(b.hasAttribute('data-copy-current'))copy(activeFilm?new URL('work/'+activeFilm+'/',document.baseURI).href:location.href);else if(b.hasAttribute('data-resume'))navigate('resume',b);else if(b.dataset.film)navigate('film/'+b.dataset.film,b,b.dataset.start===undefined?null:Number(b.dataset.start));else if(b.hasAttribute('data-open-film'))navigate('film/f1',b);else if(b.dataset.openScript)navigate('script/'+b.dataset.openScript,b);else if(b.dataset.openProject)navigate('project/'+b.dataset.openProject,b);else if(b.dataset.openAsset)navigate('asset/'+b.dataset.openAsset,b);else if(b.dataset.assetGroup)changeAssetGroup(b.dataset.assetGroup,b.dataset.assetGroup!=='all'&&!b.closest('#assetFilters'));else if(b.dataset.filmAssetGroup){trigger=null;history.replaceState(null,'','#assets');route();changeAssetGroup(b.dataset.filmAssetGroup,true)}else if(b.dataset.reader)readerMode(b.dataset.reader)});
document.addEventListener('keydown',e=>{if(!dialogs.asset.open)return;if(e.key==='ArrowLeft'&&!$('assetPrev').disabled){e.preventDefault();$('assetPrev').click()}else if(e.key==='ArrowRight'&&!$('assetNext').disabled){e.preventDefault();$('assetNext').click()}});
fetch('data/scripts.json?v=9').then(r=>{if(!r.ok)throw Error('load');return r.json()}).then(data=>{scripts=data.sort((a,b)=>({spring:0,zero:1,f1:2}[a.id]??3)-({spring:0,zero:1,f1:2}[b.id]??3));renderScripts();if(location.hash.startsWith('#script/')){currentRoute='';route()}}).catch(()=>{scriptLoadError=true;list.innerHTML='<p>剧本暂时无法读取，请刷新重试。</p>'});
route();
