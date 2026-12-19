import {randomUUID} from 'node:crypto'
import {createDefaultLayer} from './factories.js'

// Each copy uses fresh ids and the same records as a user-created project.
export function northbank(w,add){
 w.subtitle='白石渡 · 邮路复航前夜'
 w.highConcept.stance='伊芙愿意再听一遍儿子的声音，哪怕他说的只是菜价。'
 w.highConcept.theme='一封信要等到什么时候，才算真的送达？'
 const [castle,pier]=w.regions
 castle.x=380;castle.y=320;castle.rx=150;castle.ry=115
 pier.x=1150;pier.y=650
 const [nora,eve]=w.characters
 const lower=createDefaultLayer({id:randomUUID(),name:'渡口地下室',scopeRegionId:pier.id,color:'#847058'})
 w.layers.push(lower)
 const cellar=add(w,'Region',{name:'旧邮袋库',x:976,y:554,layerId:lower.id,kind:'landmark'})
 const post=add(w,'Region',{name:'西风邮局',parentId:castle.id,x:490,y:435,kind:'landmark',rx:55,ry:42})
 const mill=add(w,'Region',{name:'苇湾磨坊',x:730,y:675})
 const bell=add(w,'Region',{name:'风铃坡',x:1080,y:340})
 const ferryman=add(w,'Character',{name:'马蒂亚斯',title:'船夫',regionId:pier.id,notes:'怕女儿知道渡船还没修好。'})
 const entries=[
 [cellar,'倒着写的地址','把信封抵在煤油灯上，透过纸背，才认出母亲旧居的门牌。','物件','家书'],
 [post,'挂号窗的小铃','铃绳穿过楼板，系在值夜人床头。有人摇铃，楼上先骂一声，楼下才听见响。','物件','邮局日常'],
 [mill,'水车停转的午后','磨坊主的小儿子头一回听见父亲吹口哨。','事件','河岸'],
 [bell,'野百里香','葬礼散后，孩子们蹲在坡上揉叶子，想把手上的教堂味儿盖过去。','植物','山坡'],
 [pier,'白石渡的末班船','船夫认得每家人的脚步声。要是听见木底鞋，他便多等一会儿。','地点','河岸'],
 [castle,'母亲的剪刀','一边的指环裹着旧绒布。诺拉握着嫌小，母亲说是她外婆的。','物件','家书'],
 [cellar,'灯芯','谁把搓好的灯芯夹进了薪水簿？翻到欠薪那页，灯油把数字洇成了花。','物件','邮局日常'],
 [post,'报失','「丢的是什么？」\n「我写信那天的好心情。」','对白','邮局日常'],
 [mill,'收件人搬走以后','窗台的花盆底下还压着钥匙。开门进去，屋里只剩一架钢琴。','地点','河岸'],
 [bell,'风里传来的琴声','诺拉在坡顶认出了哥哥练坏了的那段曲子，到老地方，照例错了。','声音','家书'],
 [pier,'冻河','冬天船夫改在冰面卖热酒。他用粉笔在杯底写渡船的名字。','事件','河岸'],
 [castle,'嫁衣的里衬','布料用的是裁缝店积年的账单。新娘非要把父亲欠下的那张缝在心口。','物件','家书'],
 [cellar,'送不出去的种子','退信袋的缝里长出了细白的芽，沿着地板一直爬到采光井。','植物','邮局日常'],
 [post,'丧假','老局长的讣告贴在窗上。他自己从里面伸手出来，仔细把贴歪的角抹平。','人物','邮局日常'],
 [mill,'面粉脚印','母亲只在后门撒了面粉。她知道儿子哪怕做了鬼，也怕踩脏客厅。','事件','家书'],
 [bell,'往北的路','鞍袋里装着空信封。每走过一个村子，诺拉就往里头装一片树叶。','地点','山坡'],
 [pier,'补船的沥青','她替船夫在脸上抹了个黑胡子。孩子笑得太响，惊走了鱼。','人物','河岸'],
 [castle,'顶针','海退得远，沙滩上亮了一点。伊芙没敢叫女儿来捡。','物件','家书'],
 [post,'短笺','妈，汤留在炉上。我去把那条河过完。','对白','家书'],
 [mill,'学写名字','小伙计趁老板打盹，在案板的面粉上签了自己的全名。','人物','河岸'],
 [bell,'石砌的小屋','屋顶塌了，壁炉还在。过路的人坐在壁炉里躲雨。','地点','山坡'],
 [pier,'摆渡钱','小孩拿乳牙付船钱，船夫郑重找给她一颗榛子。','物件','河岸'],
 [castle,'合唱团','母亲唱到高音就闭嘴，哥哥总在这时接上。这礼拜忽然听得见翻谱声了。','声音','家书'],
 [cellar,'旧信封上的霉斑','同一条街寄出的信，霉斑拼起来，正好是河道改线前的模样。','物件','河岸']
 ]
 const cards=entries.map(([r,title,text,type,group],i)=>add(w,'Inspiration',{title,text,type,groups:[group,...(i===0?['邮局日常']:[])],tags:[r.name],regionId:r.id,layerId:r.layerId,anchor:i===0,favorite:i<4,imageAssetId:i===4?w.coverAssetId:'',time:i===10?{from:49,to:50}:{from:null,to:null}}))
 const permit=add(w,'Inspiration',{title:'停航告示',text:'自四十九年霜月起，白石渡封河。两岸的船一律上架，违者没收。',regionId:pier.id,type:'规则',groups:['河岸'],status:'canon'})
 add(w,'Inspiration',{title:'船夫的存根',text:'四十九年霜月末，夜班。客人伊芙，随身携带裁缝箱。返程船钱已付。',regionId:pier.id,type:'物件',groups:['家书','河岸'],status:'canon',links:[{targetId:permit.id,kind:'conflict'}]})
 cards.forEach((c,i)=>{if(i%3===0)c.status='canon';else if(i%5===0)c.status='draft'})
 w.chapters.forEach((ch,i)=>{ch.time.label=['复航前 · 礼拜三','复航前 · 礼拜四','入冬'][i]})
 nora.linkedInspirationIds=[cards[0].id];eve.linkedInspirationIds=[cards[5].id]
 ferryman.linkedInspirationIds=[cards[4].id]
 w.chapters[2].characterIds=[ferryman.id]
 add(w,'Chapter',{title:'灯下',seriesId:w.series[0].id,order:2,worldAt:51,time:{label:'复航当天 · 黎明',from:3,to:3,reliability:'approx',note:''},layerId:lower.id,regionId:cellar.id,characterIds:[nora.id,eve.id],linkedInspirationIds:[cards[0].id,cards[6].id],content:'母亲把灯挪远了些。\n\n「纸会着的。」\n\n诺拉没松手。隔着薄薄的信封，墨迹从纸背上浮出来。那条街她记得，门口有卖糖杏的摊子。哥哥每回都说酸，每回都把她那份吃掉一半。\n\n「咱们搬走那年，他还不会写字吧？」\n\n母亲从她手里抽走了信。\n\n「他写得可难看了。」她说。'})
}
