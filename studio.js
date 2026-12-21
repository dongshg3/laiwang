'use strict';
// A budget ceiling refers to the upper value of the activity estimate only.
plans.push(
 ['面包小店','food','去面包店挑两款刚出炉的面包','30–45 分钟','¥10–30','选有座位的小店，先了解对方忌口和过敏情况。','各自挑一个喜欢的口味。聊聊小时候放学最喜欢吃的点心。','店里太挤就换到商场公共休息区。'],
 ['城市漫步','camera','沿着老街走走，顺便拍照','60–90 分钟','¥0–30','选一条热闹、交通方便的短路线。把起点和终点定在地铁口附近。','沿途各自找一种颜色，拍三处细节，最后互相分享最喜欢的一张。','太热或下雨就换成室内市集，照片未经同意不公开。'],
 ['手作体验','pen','一起体验做手工','75–100 分钟','¥60–150','先确认双方对项目感兴趣，再查价格、时长、材料费和改期规则。','各自做一件想带走的小物。留几分钟给对方说说为什么选它。','临时满员就逛逛附近市集，别先订不能退的双人套餐。']
);
const costs=[60,25,100,90,45,35,30,30,150],minutes=[60,60,90,90,75,75,45,90,100],outdoors=[1,5,7];
function fits(i){
 return (!st.spend||costs[i]<=[Infinity,30,60,100][st.spend])&&(!st.room||outdoors.includes(i)===(st.room===2))&&(!st.brief||minutes[i]<=60);
}
function available(){return plans.map((_,i)=>i).filter(fits)}
function itinerary(){
 const [name,,act,duration,price,prep,during,backup]=plans[st.plan];
 return [name+' · '+(st.when.trim()||'周六下午'),(st.where.trim()?'碰头点选在'+st.where.trim():'碰头点待商量'),duration+'，活动人均约 '+price+'，另计交通费。','出发前　'+prep,'见面时　'+during,'备选　'+backup].join('\n')
}
function dateFilters(){
 return `<details class="filterplan" ${st.filtersOpen?'open':''}><summary>${icon('boxes',16)}预算、环境和时长 <small>${available().length} 项可选</small>${icon('down',16)}</summary>
 <p class="hint">按预计活动费用和时长的上限筛选。交通另计，实际价格以场地为准。</p>
 ${fieldChips('人均预算','spend',['不限','30 元内','60 元内','100 元内'],st.spend,'four')}
 ${fieldChips('活动环境','room',['都可以','只看室内','只看户外'],st.room,'three')}
 ${fieldChips('预计时长','brief',['不限','1 小时内'],st.brief,'two')}
 ${button('resetPlan','','清除筛选')}</details>`;
}
const photoIdeas=[
 ['散步','站在路旁的树影边，把背景换成一片干净的树叶。','请同行的人从侧前方拍一张慢慢走来的照片。','拍一片刚好落在长椅上的叶子。','今天走了哪条平时不会走的小路？'],
 ['观鸟','在步道入口，放下望远镜，朝镜头自然笑一下。','拍一张举起望远镜找鸟的侧影，别跟着鸟巢移动。','用手绘记录、望远镜或远处的鸟影收尾，隐去精确位置。','你先听见了什么声音？'],
 ['摄影','让人用自然光帮你拍一张，相机放在胸口以下。','选一张你蹲下来取景的侧面照。','用当时拍出来的成片呼应上一张。','这张照片里最想留住的是什么？'],
 ['咖啡','选窗旁的散射光，拍一张不被杯子遮脸的半身。','试拍一张倒牛奶或翻菜单的侧影。','用玻璃上的水汽或杯子里的倒影收尾。','这家店有什么地方让你想再坐一会儿？'],
 ['阅读','书架旁选背景最简单的一段，书别挡住脸。','拍一张站在书架前抽出一本书的照片。','选书签或书页上的光影，留意别把借书证拍进去。','哪一本书让你停下了脚步？'],
 ['做饭','在厨房窗边拍干净的半身，避开堆着杂物的台面。','记录切菜或装盘的瞬间，操作时专心看手里的事。','拍一张刚端上桌的成品，留住热气。','哪一步做完时最有成就感？']
];
function shooting(){
 const [name,...tips]=photoIdeas[st.bio];
 return `<details class="shoot" open><summary>${name} · 三张照片怎么拍 ${icon('down',16)}</summary>
 <div>${tips.slice(0,3).map((s,i)=>'<p><b>'+['人物','行动','细节'][i]+'</b>'+s+'</p>').join('')}</div>
 <p class="hint">想一句配文　${tips[3]}</p>${refBtn(4,'简介为什么要写具体？')}</details>`
}
function compareView(){
 if(!st.shots.length)return;
 showModal('头像对比',`<p class="hint">同一张照片在大图和聊天列表中可能很不一样。先看小图能否认出你，再看背景和裁切。选作头像不会改变九宫格顺序。</p>
 <div class="comparegrid">${st.shots.map((u,i)=>`<div><div class="samplechat"><img src="${u}" alt="第${i+1}张的小图" width="36" height="36"><span>照片 ${i+1}</span></div>
 <img class="bigavatar" src="${u}" alt="第${i+1}张头像预览">
 ${button('avatar','',u===(st.avatar||st.shots[0])?'当前预览':'选作头像','chip',idxAttr(i)+' aria-pressed="'+(u===(st.avatar||st.shots[0]))+'"')}</div>`).join('')}</div>
 <div class="modaltools">${button('followFirst','refresh','跟随首图')}${refBtn(5,'选图依据')}</div>`)
}
function studioAction(act,i){
 if(act==='compare')return compareView();
 if(act==='avatar'||act==='followFirst'){
  st.avatar=act==='avatar'?st.shots[i]:'';
  closeModal();$('#gallery').innerHTML=gallery();showNotice(st.avatar?'已单独设置模拟头像':'模拟头像跟随首图');return
 }
 if(act==='resetPlan'){
   st.brief=st.room=st.spend=0;st.filtersOpen=true;render();return
 }
 if(act==='copyPlan')copyText(itinerary(),$('[data-act=copyPlan]'))
}
