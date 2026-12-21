'use strict';
// A short local decision aid. Each extra scene links to a reference example by index.
const supplemental = {
  listen:["对方说了暂时不需要办法。先陪对方说完。",["嗯，我听着，你慢慢说。","好，今天就听你吐槽。","我先不出主意了，你说吧。","知道了，先不想怎么解决。","你想从哪儿讲都行，我听着。","刚才有点急着出主意了。你说，我先听。"],"别把倾诉又变成一串问题。对方开口求助后，再一起想办法。",5],
  help:["对方主动问起办法，可以一起拆开眼前的难处。",["你现在最想先解决哪件事？","咱们先挑一件最急的，看看从哪儿下手。","我可以帮你一起理一下。你现在有哪些选择？","卡得最久的是哪一步？","先说说你最担心的结果，咱们一起想。","你愿意的话，我们把可选的做法列一列。"],"只承诺能做到的帮助。两个方案就够，最后让对方自己选。",5],
  memory:["对方记住了上次聊过的事，可以直接回应这份心意。",["你还记得这件事呀，听着挺开心的。","这你都记住了，记性比我还好哈哈。","被你记得的感觉还挺好的。","没想到你还记着，谢谢你呀。","看来我说的小事你都认真听了。","你特意跟我说这个，我挺开心的。"],"如果你也记得对方说过的事，下次自然提起就好。",13],
  testlove:["对方在问你怎么看这段关系。三个版本代表不同想法，按真实意愿选。",["我对你有好感，想再多了解彼此。","我喜欢你，想和你认真交往。你呢？","谢谢你愿意聊这个。我现在更想做朋友。","我还没想清楚，不想现在给你一个随口的答案。","我想试着和你谈恋爱，也想听听你怎么想。","我没有往恋爱方向发展的打算，想跟你说清楚。"],"先说自己的部分，再问对方怎么想。别让对方承担全部表态的风险。",14],
  repeated:["你贴的几轮里，至少两次邀约都还没定下来。先不再提新日期。",["好，那这次就先不约了。","好呀，咱们先各忙各的。","等你想去、时间也方便的时候再叫我吧。","收到，先不用排时间了。","明白啦，祝你这周顺利。","行，回头你想去的话再说。"],"两次没定下来只能说明计划没落实。先做自己的安排，不用推断对方的动机。",10],
  privacy:["对方对分享或传播照片有顾虑，先把发布这件事停下。",["好，我不发这张。","知道了，这张就留着自己看。","好，以后有你的照片我都会先问。","好，没问题，不发。","收到，那我就不发啦。","明白，以后我也先听听你的意见。"],"已经发布就落实删除或撤回，别用分组可见代替同意。如果对方也要求删除原图，尊重这个要求。",20],
  touch:["先停下接触，确认听见了对方的意愿。",["好，我停下。","嗯，我听到了。","知道了，我们按你觉得舒服的方式来。","好，我会注意。","嗯，不勉强。","谢谢你告诉我。我们先不这样。"],"口头回应要和行动一致。不要再次试探，也不要求对方解释。",21],
  arrived:["先回应到家这件事。如果自己还在路上，别说已经到了。",["平安到家就好，今天谢谢你啦。","好呀，今天辛苦啦，早点休息。","今天和你见面挺开心的，好好休息。","收到，平安到家我就放心了。","好，今天的行程圆满结束啦。","今天聊得很开心，我还想再见你。"],"如果想再见，下一次从今天一起经历的一件小事聊起。",12],
  photo:["对方分享了照片。只看到文字时，别编照片里有的东西。",["这张是什么时候拍的呀？","讲讲这张照片的幕后故事？","你最喜欢这张里的哪个细节？","这是特意去拍的，还是路过碰巧遇到的？","拍这一张之前拍了多少张呀？","我有点好奇，你当时是怎么想到要拍下来的？"],"如果想要具体的看图建议，手动遮掉隐私后再把照片贴给 Codex。",2],
  apologize:["对方在道歉。根据自己的真实感受，选择接受、暂缓，或提出具体需要。",["谢谢你愿意跟我说这句。","我收到了，但我还需要点时间缓缓。","谢谢你说出来。我想聊聊下次碰到这种事怎么办。","嗯，我听到了。","我还在消化这件事，等我想好了再说。","这件事对我确实有影响，我们能一起想个改法吗？"],"接受道歉和愿意继续关系可以分别决定。",16],
  delay:["对方解释了刚才没能回消息，先回应现在的情况。",["没事，你先忙完自己的事。","收到，咱俩接上刚才那段就行。","不用急着回我，有空再聊。","好，知道啦。","辛苦了，你先歇一会儿。","谢谢你特意跟我说，等你方便我们再聊。"],"偶尔晚回不必追问。如果联系频率长期让你不舒服，可以另找时间谈。",17],
  distance:["对方在讲距离带来的思念或孤单。安排一段能认真陪伴的时间。",["异地确实有点难熬。你现在想聊一会儿吗？","想不想挑个晚上，一起在线看部电影？","我也想见你了，咱们一起看看下次什么时候能碰面？","听到了，你是想一起待一会儿，对吗？","要不要语音开一会儿，各忙各的也行。","我们一起定段彼此都不用赶时间的通话，好吗？"],"一起商量联系频率和下一次见面的可行性，别承诺无法兑现的日期。",18],
  place:["对方在确认见面细节。把提议写具体，等对方确认后再当成约定。",["我们在正门碰头，你觉得方便吗？","要不就约在地铁口附近？","我想挑个好找的地方，你从哪一片过来方便？","要不选个两边都方便的地铁站？","我们挑一眼能找到的入口碰头吧？","我看下路线，等会儿给你发个具体的碰头点。"],"地铁口要带出口编号。需要具体地点时，到「约会计划」填写双方都知道的公共碰头点。",9],
  clock:["对方问了时间。以下只是时间提议，先换成你能到的时间。",["下午三点怎么样？","要不吃完午饭碰头，两点左右？","我想挑个不太赶的时间，你几点出发方便？","咱们三点半碰头可以吗？","四点左右行吗？","我先对下时间，等会儿给你个准信。"],"前面已经有时间时，优先确认那个具体时间。",9],
  backQ:["对方把问题递回来了。先分享自己，再考虑追问。",["我也在想这件事，还没完全想好。","换我来答了哈哈，给我一点思考时间。","我想认真答你，等我理一下。","这题我还真得想一下。","好问题，我也在纠结。","给我点时间，我想把自己的想法讲清楚。"],"如果已经有答案，请直接说真实情况。这里的缓冲句只适合你暂时没想好时用。",1],
  weather:["对方在考虑天气。先一起确定活动要不要改。",["要不换到附近商场坐坐？雨大就改天。","不跟雨较劲啦，咱们改室内？","要是出门不方便，我们今天就先不赶了。","看你那边方便吗？要不改天？","下雨天正好，咱们找家好到的店坐会儿？","我可以配合你改时间，别勉强出门。"],"定了新计划再出发。别因为有人已经在路上就催另一个人。",11],
  confirm:["对方在确认之前约好的事。按真实安排回答，不方便就主动说。",["没变，按之前说好的来。","我再确认一下安排，等会儿给你准信。","抱歉，时间有变，我们能重新约一下吗？","对，还是原来的安排。","我这边还差一步确认，确定了就跟你说。","这次我确实赶不及，抱歉让你重新安排。"],"时间不变、还没定、需要改期是三种情况。别复制不符合自己实际安排的版本。",9],
  quiettime:["对方想先缓一缓。暂停争论，等双方都适合时再谈。",["好，我们先停一下。","嗯，先缓缓，等你想聊再说。","好，等我们都平静点再谈，好吗？","好，我先不往下说了。","我听到了，你先歇一会儿。","我们先停。等你觉得可以，再商量什么时候继续。"],"暂停后不要在同一轮继续发长篇解释。",19],
  letgo:["对方在表达结束关系的决定。先尊重这次表态。",["我听清楚了，我尊重你的决定。","明白，我也需要时间消化一下。","这对我有点难，但我会尊重你的选择。","收到，我明白了。","我会给彼此留些空间。","谢谢你把话说清楚，我会照顾好自己。"],"明确要求停止联系时不再发消息。失落可以找可信的人聊聊。",22],
  sleepbad:["对方说的是睡不着，可以先陪一会儿。",["还没睡着啊，今天脑袋里是不是装了好多事？","想不想聊点不费脑子的？","我可以陪你说会儿话，困了随时去睡。","听着有点难熬，你现在想聊聊吗？","要不说个今天遇到的小趣事？","想安静也没关系，不用急着回。"],"对方说要休息就别继续发消息。",6],
  reengage:["隔了一段时间重新打招呼，可以从当下说起。",["好久不见，最近过得怎么样？","好久没聊啦，最近有什么新鲜事？","看到你消息还挺开心的，这阵子还好吗？","好久不见，最近在忙什么呀？","咱俩上回聊到哪儿来着哈哈。","正好，有空可以聊一会儿。"],"有共同记忆就从具体的小事切入，无需追问这段时间去了哪里。",3]
};
Object.assign(scenes,supplemental);
Object.assign(altLabels,{
 listen:['先听一听','陪着说说','收回建议'],help:['找重点','一起拆解','提供帮助'],memory:['回应细节','轻松打趣','表达开心'],
 testlove:['还想了解','认真交往','只做朋友'],repeated:['先不再约','轻松收尾','留给对方'],
 privacy:['尊重选择','简短确认','说清以后'],touch:['停下动作','简短确认','尊重意愿'],
 arrived:['平安到家','温和收尾','表达好感'],photo:['聊当时','问幕后','聊细节'],apologize:['回应道歉','需要时间','再聊改进'],
 delay:['简单回应','轻松一点','给点时间'],distance:['陪伴一下','一起活动','商量安排'],place:['建议地点','换个地点','商量路线'],
 clock:['提个时间','轻松一点','先确认'],backQ:['我还没想好','轻松一点','再想想'],weather:['换个活动','换到室内','改天也行'],
 confirm:['按原安排','还需确认','主动改期'],quiettime:['先停一下','留点时间','约定再谈'],letgo:['接受决定','给点时间','坦诚回应'],
 sleepbad:['陪着聊聊','轻松一点','留点空间'],reengage:['自然开场','找新话题','表达开心']
});
const matchCase={weekend:8,change:9,yes:9,after:12,compliment:13,confess:14,miss:13,slow:15,anger:16,why:17,working:17,upset:5,happy:4,tired:6,short:7,laugh:7,friend:22,vague:10,refuse:10,space:19,away:22,waiting:7,hello:1,doing:1,topic:0,general:1};
const still=['away','waiting','empty'];
const unavailable=/下次吧|改天|这次不行|没空|没时间|排不开|来不了|去不了|最近.*忙|再看看|再说吧|不确定|到时候再|没法去|有事|要加班/;
const request=/要不要|约你|一起.{0,9}(去|喝|吃|玩|看|走|逛|吧|吗|？)|去不去|有空[吗没嘛？?]|见一面|见个面|出来坐|出来吗|去.*[吗？?]|来不来/;
const directStop=/(别|不要|不必|不用|停止|请勿|不想)(再|继续|你|和我|跟我|给我|来|跟你|和你|主动|给你){0,4}(联系|打扰|找我|发(消息|微信|信息|私信|邮件|短信)|纠缠|骚扰|来找|搭理|打电话)|别回了|不用回我|不需要回复|请别来|勿扰|互删|删了我|不要回了|别再来了/;
const pauseMeet=/还是.{0,5}朋友|当.{0,3}朋友吧|只是朋友|对你没感觉|不想.{0,4}(?:谈恋爱|交往|发展|在一起)|不想见你|不想再见|不约了|先别约|别再约|不再见/;
function transcript(raw){
 const m=[];let who='other',name='',quote=false;
 for(let line of raw.split(/\r?\n/)){
  line=line.trim().replace(/^\[?(?:(?:今天|昨天|前天|星期[一二三四五六日天]|周[一二三四五六日天]|(?:\d{4}[-/年])?\d{1,2}[-/月]\d{1,2}日?)\s*)?(?:上午|下午|晚上)?\d{1,2}[:：]\d\d(?::\d\d)?\]?\s*/,'');
  if(!line||/^[-—]+$|^以下是.*聊天记录|^以上是.*聊天记录|^消息已撤回$/.test(line))continue;
  if(/^「.*」$|^引用[:：]|^>/.test(line)){quote=true;continue}
  const header=line.match(/^(.{1,22}?)\s+(?:(?:\d{4}[-/年])?\d{1,2}[-/月]\d{1,2}日?\s+)?(?:上午|下午|晚上)?\d{1,2}[:：]\d\d(?::\d\d)?$/);
  const a=header||line.match(/^([^\s:：，。！？、]{1,16})\s*[:：]\s*(.*)$/);
  if(a&&!/^(https?|ftp|\d+|时间|地点|备注|图片|例如|比如|包括|说)$/i.test(a[1])){
   name=a[1];who=/^(我方|我自己|本人|自己|我|我说|me|我发的)$/i.test(name)?'me':'other';line=header?'':a[2].trim();
  }
  if(line)m.push({sender:who,line,name});
 }
 return {m,quote};
}
function study(raw,override=''){
 const {m,quote}=transcript(raw),tail=m.at(-1),x=tail?.line||'',other=m.filter(row=>row.sender==='other');
 const lastMe=m.findLastIndex(row=>row.sender==='me');
 const previous=m[lastMe]?.line||'';
 const block=m.slice(lastMe+1).slice(-4).map(row=>row.line).join('。');
 const normalized=m.map(z=>(z.sender==='me'?'我：':'对方：')+z.line).join('\n');
 const base=analyze(normalized);
 let invitations=0,ongoing=false;
 for(const {sender,line} of m){
   if(sender==='me'&&request.test(line))ongoing=true;
   else if(sender==='other'&&ongoing){
    if(unavailable.test(line)){invitations++;ongoing=false}
    else if(/可以[啊呀]|好[啊呀]|行[啊呀]|没问题|见面了/.test(line)){invitations=0;ongoing=false}
   }
 }
 const form=(key,extra={})=>({...base,key,...extra,m,quote,invitations});
 if(!tail)return form('empty');
 const safeText=s=>s.replace(/(?:不用|不要|别)(?:担心|着急|急着|急|那么快|立刻|马上)(?:回我|回|回复|回消息)?/g,'').replace(/(?:我|他|她|朋友|同事|前任)(?:让我|叫我|说)(?:不要|别)再?联系.{0,4}/g,'');
 if(other.some(({line})=>directStop.test(safeText(line))))return form('away');
 if(tail.sender==='me')return form('waiting');
 if(/^(?:不用|不要|别)(?:急|着急|立刻|马上)(?:着)?回/.test(x))return form('working');
 if(/(?:别|不想|不要|不许|别再).{0,6}(?:发.{0,5}朋友圈|发合照|分享照片|发照片|把.*照片|发这张|晒(?:照片|我))|不.{0,3}公开照片/.test(block))return form('privacy');
 if(/(?:别|不要|不想|不喜欢|还不想).{0,4}(?:牵|亲我|碰我|抱我|接吻|摸|肢体|搂)|把手拿开/.test(block))return form('touch');
 if(/分手吧|我们分开吧|我想分手|到此为止|关系到这里|我们结束吧|不想复合/.test(block))return form('letgo');
 if(/不想再?联系|别回[我了]|不要回我|不用再发|请你不要打扰|别.*(?:骚扰|纠缠)|我(?:要|会)拉黑你|拉黑你了|^滚[！!吧。 ]*$/.test(block))return form('away');
 if(/(?:时间|周末|地点|安排|时候|这家店|地方|周[一二三四五六日天]|这个点).{0,4}不(?:太)?合适/.test(x))return form('vague');
 if(/不喜欢你(?:这样|那样|跟我|这么|刚才|说话|的态度)|你这样.{0,6}不舒服/.test(x))return form('anger');
 if(/别再约|不想.{0,4}(?:出去见面|单独见面|单独出去|单独约|约会|再见面)/.test(block))return form('refuse');
 if(/(?:慢慢来|希望慢点|慢一点|节奏太快)/.test(block))return form('slow');
 if(request.test(previous)&&/我.{0,3}不喜欢(?:这|那|这个|那个)/.test(x))return form('refuse');
 if(pauseMeet.test(x)||base.key==='friend'&&!/你有.{0,3}(?:男|女)朋友吗|你有对象吗|有没有对象|还没有对象|没有[男女]朋友|不是不喜欢你|没有喜欢的人|你有喜欢的人吗/.test(x))return form('friend');
 if(/别急着给建议|就想吐槽|只想说说|只想你听|听我说完|别给我讲道理|不想.{0,3}(?:听建议|听道理|想办法|分析)|不用.{0,4}(?:想办法|分析)/.test(block))return form('listen');
 if(/想静静|先冷静|不想(?:聊|说话)|想一个人|先不聊|给我一点空间/.test(block)||base.key==='space'){
  if(!/想一个人.{0,4}去(?:旅行|看展|看电影)|不想一个人|找个安静|想去安静|想一个人也能/.test(x))return form(/先不聊|冷静|吵架|上头|先暂停|先停/.test(block)?'quiettime':'space');
 }
 if(base.key==='slow'||base.key==='refuse')return form(base.key);
 if(/要不|改到|改成|换成|能不能|有空|可以|怎么样|行吗/.test(x)&&
   (x.match(timePattern)||[]).length&&/不行|没空|加班|有事|没时间/.test(block)&&!unavailable.test(x)&&request.test(previous))return form('change',{time:x.match(timePattern).at(-1)});
 if(base.key==='change')return form('change');
 if(invitations>=2&&(unavailable.test(x)||base.key==='vague'))return form('repeated');
 if(base.key==='vague'&&!/今天.{0,6}不开心|我(?:也|就)?想你/.test(x))return form('vague');
 if(/想听.{0,2}建议|给我.{0,3}(建议|想想办法)|你觉得.{0,6}怎么办|帮我.{0,6}(想|出个主意)|你说我该/.test(x))return form('help');
 if(/咱俩算|我们算|我们.{0,5}什么关系|怎么看.{0,4}关系|你.{0,4}喜欢我[吗嘛么？?]|你对我.{0,5}感觉|你怎么看我们|你是认真的吗/.test(x)&&!/不喜欢我/.test(x))return form('testlove');
 if(/咱们|我们|约好|约的|一起|改|出门|怎么办/.test(block+previous)&&/下雨|雨.{0,4}大|暴雨|台风|下雪/.test(x))return form('weather');
 if(/还去吗|还去不去|还是原来|还算数吗|还见吗|照旧吗|还约吗|还来吗|计划不变|时间没变|安排有变/.test(x))return form('confirm');
 if(/到家[了啦咯]|到宿舍[了啦]|安全到达[啦了]|平安到家/.test(x)&&!/[?？吗没]/.test(x)&&!/开心|愉快/.test(x))return form('arrived');
 if(/(?:在哪|哪里|哪儿|哪个门|什么地方).{0,4}(?:见|碰头|等|集合)|地点定|^(?:在哪|哪里|去哪)[？?]?$/.test(x))return form('place');
 if(/几点.{0,5}(?:见|碰头|集合|开始|出发)|几点[呢呀啊？?]?$|什么时间见/.test(x))return form('clock');
 if(/(?:忙|开会|上课|工作|没注意|没看|才看到).{0,6}(?:才回|没回|消息|手机|没看到)|刚(?:刚)?看到|刚看到你的消息|刚没看手机/.test(x))return form('delay');
 if(/异地|隔着.{0,5}(屏幕|手机|距离)|见不到你.{0,4}(孤单|难过)|好久没见你了/.test(x))return form('distance');
 if(/睡不着|失眠|没睡意/.test(x))return form('sleepbad');
 if(/没(?:有)?(?:拿到|收到.{0,6}(?:offer|通知|录取)|等到.{0,5}录取|获得|得到)|(?:没有|未)(?:被)?录取|未通过|没(?:有)?考过|没(?:被)?录取|面试挂|没(?:有)?通过|又失败|考试挂|没考上|落选|没中奖/i.test(x))return form('upset');
 if(base.key==='anger'||base.key==='upset'||base.key==='unwell')return form(base.key);
 if(/对不起|我错了|向你道歉|抱歉|我不该/.test(x))return form('apologize');
 if(/好久没聊|好久不见|好久没联系/.test(x))return form('reengage');
 if(/我记得你|你之前说|上次你说|记得你最喜欢|你上次说过/.test(x)&&!/[吗?？]$/.test(x))return form('memory');
 if(/^(?:\[图片\]|【图片】|发来一张照片|图片消息)$/.test(x))return form('photo');
 if(/^(?:那|可是|不过)?你[呢呐咧][？?～~。 ]*$/.test(x)){
    const focus=topics.find(t=>t.re.test(block+previous));
    return form('backQ',{topic:focus});
 }
 if(/^好啊|^好呀|^可以呀|^可以啊|^行呀|^好哇|^好滴|^没问题|^都行|^嗯嗯/.test(x)&&!request.test(previous)&&!/去吧|想见/.test(x))return form('short');
 if(base.key==='yes'&&!request.test(previous))return form('short');
 if(base.key==='general'&&base.topic&&/(?:我也|好想|真想|有机会|想去|想看|我喜欢|听起来|很喜欢|哪家|去哪)/.test(x))return form('topic');
 if(override&&scenes[override])return form(override);
 if(base.key==='away'&&!/别回家|别回去|别回头|不要回家|(?:他|她|朋友|同事|前任)(?:让我|叫我|说)(?:不要|别)再?联系|我被拉黑/.test(x))return form('away');
 if(base.key==='away'||base.key==='friend'||base.key==='space')return form(/吗|[?？]$/.test(x)?'askback':base.topic?'topic':'general');
 if(/想问.{0,3}你|你有.{0,3}(男朋友|女朋友|对象)|你.{0,4}喜欢什么/.test(x))return form('askback');
 if(/哈哈|^嗯[嗯哦]?$|^[😂🥹😊~]+$/.test(x)&&other.length>1&&lastMe<m.length-2){
   const lastFact=other.at(-2).line;
   const earlier=analyze('对方：'+lastFact);
   if(['happy','tired','upset','topic','after','weekend','unwell','compliment'].includes(earlier.key))return form(earlier.key,{topic:earlier.topic||base.topic});
 }
 return form(base.key);
}

const locked=['friend','space','quiettime','refuse','privacy','touch','letgo','repeated','vague','slow'];
const explainNames={general:'还缺细节',topic:'兴趣话题',weekend:'周末放松',after:'上次见面',vague:'暂未敲定',refuse:'婉拒邀约',slow:'放慢节奏',repeated:'再次没约成',away:'停止联系',friend:'尊重选择',waiting:'等对方回复',change:'另提时间',yes:'回应邀约',space:'想安静一下',weekendQ:'询问时间',testlove:'聊聊关系',memory:'记得小事',apologize:'对方道歉',arrival:'平安到家',angry:'处理分歧',anger:'发生分歧',afterdate:'见面之后',confess:'表达心意',miss:'想念',happy:'好消息',upset:'倾诉烦心事',tired:'累了',sleep:'准备休息',listen:'只想倾诉',help:'一起想办法',compliment:'收到夸奖',short:'简短回应',laugh:'玩笑回应',reengage:'恢复联系',privacy:'照片边界',letgo:'结束关系',working:'还在忙'};
const canChoose=['general','topic','weekend','happy','upset','tired','compliment','after','listen','help','short','laugh','reengage','doing','backQ','askback','morning','hello','working','weekendQ','memory','photo','delay','miss'];
const selection=['','happy','upset','listen','help','tired','working','weekend','after','weekendQ','compliment','miss','memory','reengage','short'];
function counsel(raw,stage,goal,round,choice){
 const auto=study(raw), a=choice&&canChoose.includes(auto.key)&&selection.includes(choice)?{...auto,key:choice}:auto;
 const k=a.key, safeGoal=k==='general'&&goal!==3||supplemental[k]?0:goal;
 const r=replies(raw,stage,safeGoal,round,a);
 if(['testlove','confirm','apologize','backQ','clock','place','help','askback','confess','weekendQ','foodQ'].includes(k))r.best=-1;
 r.editable=canChoose.includes(auto.key);r.original=auto.key;
 r.ref=supplemental[k]?.[3]??matchCase[k]??(goal===2?8:1);
 if(k==='topic'&&a.topic)r.ref=['小狗','小猫','咖啡'].includes(a.topic.name)?2:a.topic.name==='观鸟'?0:goal===2?8:1;
 if(k==='general'&&goal!==3){
  r.names=['适合讲经历时','适合讲趣事时','适合谈感受时'];
  r.note='这段话还看不出明确情境。可以点「换个理解」，或把草稿写好再检查。';
 }
 if(k==='backQ'&&a.topic){
  r.note='对方在问你自己的偏好。先用真实答案回应，别又把同一个问题抛回去。';
  r.tip='可以在「检查草稿」里先写出你对'+a.topic.name+'的一个真实偏好。';
  r.lines=round%2?['这个我得想想，好像每次都不太一样。','我先想一个最有代表性的。','我还在摸索，有机会想多试试。']:['我好像没有固定偏好，得看当天心情。','这么一问，还真有点选择困难。','这个我懂得不多，但有点好奇。'];
  r.names=['看心情时','拿不定时','不太熟时'];
 }
 if(k==='topic'&&a.topic?.name==='观鸟'&&goal===0&&/翠鸟|白鹭|小鸟/.test(a.m.at(-1)?.line)){
   const bird=a.m.at(-1).line.match(/翠鸟|白鹭|小鸟/)[0];
   r.lines[0]=round%2?'那只'+bird+'后来飞去哪儿了？':'你是先听到声音，还是先看到那只'+bird+'的？';
 }
 if(k==='happy'&&/录用通知|offer|面试过了/i.test(a.m.at(-1)?.line))r.lines[0]=round%2?'恭喜呀，准备怎么庆祝一下？':'恭喜！看到录用消息的那一刻，你第一个想告诉谁？';
 if(k==='upset'&&/当着|当众|大家面前/.test(a.m.at(-1)?.line))r.lines[0]=round%2?'在那么多人面前，确实很难受。想说说吗？':'当着大家的面被这么说，难怪你会委屈。';
 if(k==='change'&&stage===0)r.lines=r.lines.map(s=>s.replace('想见你呀，',''));
 if(k==='after'&&goal===2)r.ref=12;
 if(goal===2&&k==='weekend')r.ref=8;
 return r;
}
function cues(r){
 const {m,key}=r;if(!m?.length)return '';
 const last=m.at(-1),person=last.sender==='me'?'我':'对方',items=m.slice(-3);
 const counts=m.filter(z=>z.sender==='me').length;
 const warning=(!counts&&m.length>1?'多条消息都被当作对方说的。':new Set(m.filter(z=>z.sender==='other'&&z.name).map(z=>z.name)).size>1?'检测到多个称呼。':'')+(r.quote?'引用行已略过。':'');
 const take=key==='repeated'?'前后有 '+r.invitations+' 次邀约未定下来。':key==='change'?'对方提到了替代时间「'+r.time+'」。':key==='waiting'?'最后一条来自你自己。':key==='away'?'有停止联系的表述，先确认原意。':key==='topic'?'提到的具体话题是「'+r.topic.name+'」。':'先核对最后一句是谁发的。';
 return `<details class="cues"><summary>${icon('box',16)}<span>${warning||('共 '+m.length+' 条 · 最后发言是'+person+' · '+(explainNames[key]||'看看上下文'))}</span>${icon('down',15)}</summary>
 <p>${esc(take)} 仅根据你贴出的内容作本地匹配。</p>
 ${items.map(z=>`<p><b>${z.sender==='me'?'我':'对方'}</b>　${esc(z.line.slice(0,100))}${z.line.length>100?'…':''}</p>`).join('')}
 ${button('roles','pen','调整说话人')}</details>`;
}
function reviewFit(r){
 if(!r.m?.length)return '';
 if(r.key==='away')return `<div class="rail bridge">${refBtn(10,'了解拒绝与边界')}</div>`;
 return `<div class="rail bridge">${caseBtn(r.ref,'查看对话示例')}${r.editable?button('changeMatch','shuffle',st.override?'手动选择 · 换回自动':'换个理解'):'<span>根据你提供的内容匹配</span>'}</div>`
}
function matchView(){
 showModal('换个理解',`<p class="hint">如果对方在说反话、讲别人的事或只回了个表情，可以自己指定情境。输入新对话会恢复自动匹配。</p>
 <div class="chips three">${selection.map((v,i)=>button('setMatch','',i?explainNames[v]:'自动匹配','chip',idxAttr(i)+' aria-pressed="'+(v===(st.override||''))+'"')).join('')}</div>`)
}
let draftRoles=[];
function roleView(){
 const {m}=transcript(st.raw);if(!m.length){showNotice('先贴一段对话，再调整双方');return}
 draftRoles=m.map(row=>({...row}));
 showModal('核对说话人',`<p class="hint">点每句话旁的称呼可以切换身份。应用后按顺序整理为「我」和「对方」，略过时间和引用行。</p>
 <div class="rail">${button('swapRoles','refresh','全部对调')}${button('alternate','shuffle','从对方开始交替')}</div>
 <div class="whoRows"></div><div class="modaltools sticky">${button('close','','取消')}${button('applyRoles','ok','应用并重新分析','primary')}</div>`);roleRows()
}
function roleRows(){
 $('.whoRows').innerHTML=draftRoles.map((z,i)=>`<div>${button('toggleWho','',z.sender==='me'?'我':'对方','who '+z.sender,idxAttr(i))}<p>${z.name?'<b>'+esc(z.name)+'</b> ':''}${esc(z.line)}</p></div>`).join('')
}
function flipRole(row){row.sender=row.sender==='me'?'other':'me'}
function coachAction(act,i){
 switch(act){
 case 'roles':roleView();break;
 case 'toggleWho':flipRole(draftRoles[i]);roleRows();break;
 case 'swapRoles':draftRoles.forEach(flipRole);roleRows();break;
 case 'alternate':draftRoles.forEach((v,j)=>v.sender=j%2?'me':'other');roleRows();break;
 case 'applyRoles':{
  const raw=draftRoles.map(x=>(x.sender==='me'?'我：':'对方：')+x.line).join('\n');
  if(raw.length>5000){$('#body .hint').textContent='标记后超过 5000 字，请缩短对话再试。';break}
  closeModal();draftRoles=[];editChat(raw);render(true);break
 }
 case 'changeMatch':matchView();break;
 case 'setMatch':st.override=selection[i];st.round=0;closeModal();chatOut();break;
 case 'compose':editDraft(st.myDraft||'','我的草稿',true);break;
 case 'applyDraft':{
   const el=$('#draft');el.value=draftFix;el.dispatchEvent(new Event('input',{bubbles:true}));el.focus();break
 }
 case 'undoDraft':{
   const el=$('#draft');el.value=originalDraft;el.dispatchEvent(new Event('input',{bubbles:true}));break
 }
 }
}

let draftFix='',originalDraft='';
function diagnose(text,r){
 const v=text.trim(),notes=[];
 const add=(msg,suggestion='')=>{if(!notes.includes(msg))notes.push(msg);if(suggestion&&!fix)fix=suggestion};
 let fix='';
 if(!v)return {notes,fix};
 if(['away','waiting'].includes(r.key))return {notes:[r.key==='away'?'对方已经要求停止联系。建议把这段话只留给自己，不再发。':'记录里上一句还是你发的。如果不用确认行程，先等等。'],fix};
 if(locked.includes(r.key)&&/见面|一起|下周|周[一二三四五六日末]|有空吗|再约|吃饭|再给.*机会|就一次/.test(v)&&!/不约|不再|先不|不用|这次不/.test(v))add('对方还没有答应继续。把新的邀约拿掉，先尊重刚说出的意愿。',r.lines?.[0]||'');
 if(/不回我|不理我|不想理我|不在乎我|回个消息很难|装没看见|故意不回|敷衍我|是不是烦我|没把我放心上|不爱我了/.test(v))add('这句替对方解释了动机。先说你知道的情况和自己的感受。','刚才一直没收到回复，我有点担心。你方便了再聊。');
 if(/你(?:从来|总是|每次都|永远|根本|就知道|只会|又这样|太敏感)/.test(v))add('把对人的概括换成最近那一次具体发生的事，再提一个小请求。',/迟到|失约|改时间/.test(v)?'上次碰头时间变了，我有点措手不及。下次能提前告诉我吗？':'');
 if(/对不起|抱歉/.test(v)&&/但是|可是|还不是|不是因为|你也|不过|你非要/.test(v))add('道歉后紧跟转折，对方可能只听见辩解。先承认自己的部分，说明能怎么改。',/迟到/.test(v)?'这次我迟到了，让你等了，对不起。下次我会早点出门。':/忘了|忘记/.test(v)?'这次是我忘了，对不起。下次我会提前设个提醒。':'');
 if(/立刻|五分钟内|马上回|不许|你必须|你得给我|不给.*就|不答应.*就|限你|给个准话|到底来不来|别再找借口/.test(v))add('把命令或最后通牒换成具体请求，给对方说不的余地。',/来不来|准话|答应/.test(v)?'你现在方便定时间吗？还没确定的话就先不安排。':'');
 if(['upset','listen','tired','unwell'].includes(r.key)&&/你应该|你就该|早就说|别想了|这有什么|至于吗|想开点|别难过|别生气|你得|你要做|换成我/.test(v))add('对方在说自己的感受，先听一句，再看看对方要不要办法。',r.lines?.[0]);
 if(r.key==='happy'&&/还行吧|才|也就|运气|多少钱|工资|别高兴/.test(v))add('在庆祝时先放下比较和打听细节，直接说你替对方开心。','好棒，真替你高兴！打算怎么庆祝？');
 if(/[?？]{2,}/.test(v))add('连续的问号容易被读成催促，可以先留一个。',v.replace(/[?？]{2,}/g,'？'));
 const qs=(v.match(/[?？]+/g)||[]).length;
 if(qs>1)add('同一条里有 '+qs+' 个问题。先发最想知道的一个，给对方留一处好接的话头。',v.split(/[?？]/)[0].trim()+'？');
 if(v.length>80||v.split(/\n/).length>=4)add('这一条有点长。先找出最想表达的一句，解释和邀约可以分开。');
 if(/(?:有空|改天|哪天|下次)(?:再|要不要|我们)?(?:一起|出来|约|见面)/.test(v)&&!timePattern.test(v.replace(/改天/g,''))&&!locked.includes(r.key))add('要是这次真想约见，可以提出一个你确实方便的时间。');
 timePattern.lastIndex=0;
 if(/1[3-9]\d{9}|(?:住址|身份证|门牌号)|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(v))add('这里可能有私人信息。复制或给 AI 前先检查是否需要保留。');
 if(!fix&&notes.length&&r.lines?.length&&r.best>=0&&!['general','topic'].includes(r.key))fix=r.lines[r.best];
 if(fix===v)fix='';
 return {notes,fix};
}
function draftReport(text,r){
 const {notes}=diagnose(text,r);
 if(!text.trim())return '';
 return `<div class="feedback ${notes.length?'think':''}">${icon(notes.length?'bulb':'ok',16)}<div>
 <b>${text.trim().length} 字 · ${notes.length?'发送前想一想':'再读一遍'}</b>
 ${(notes.length?notes:['没有匹配到常见的催促或连问。再确认它符合事实，也像你平常说的话。']).slice(0,3).map(s=>'<p>'+esc(s)+'</p>').join('')}</div></div>`
}
function editDraft(s,label,compose=false){
 originalDraft=s;draftFix='';
 showModal(compose?'检查我的草稿':'改成自己的口吻',`<p class="hint">${compose&&st.isSample?'示例不作为你的聊天背景。':''}本地检查连问、催促、道歉中的辩解等表达。星标后仅收藏这句话。</p><textarea id="draft" maxlength="800" aria-label="编辑候选句" placeholder="写下你本来想发的那句…" data-personal="${compose}">${esc(s)}</textarea>
 <div id="drafthints"></div><div class="modaltools" data-line="${esc(s)}" data-label="${esc(label)}">${mini('star','star','收藏这句话')}${button('copy','copy','复制这句话','primary')}</div>
 ${compose?'<div class="rail">'+ask(0,'在 Codex 里按原意润色')+'</div>':''}`);
 refreshDraft($('#draft'));$('#draft').focus();
}
function refreshDraft(el){
 const v=el.value,wrap=$('#body .modaltools'),personal=el.dataset.personal==='true';
 if(personal)st.myDraft=v;
 wrap.dataset.line=v.trim();
 const r=page==='chat'&&(!st.isSample||!personal)?counsel(st.raw,st.stage,st.goal,st.round,st.override):{key:'free'};
 draftFix=diagnose(v,r).fix||'';
 $('#drafthints').innerHTML=draftReport(v,r)+
  (draftFix?`<div class="revision"><small>一种改法，请先核对事实</small><p>${esc(draftFix)}</p>${button('applyDraft','pen','放入草稿再改')}</div>`:'')+
  (originalDraft&&originalDraft!==v?button('undoDraft','refresh','恢复原句'):'');
 $$('#body .modaltools button').forEach(b=>b.disabled=!v.trim()||(personal&&r.key==='away'));
 updateStars()
}
