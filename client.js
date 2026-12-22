/* 织境 World Loom — browser half. Built from client-src/*.js by scripts/build-client.mjs. Do not edit client.js directly. */
window.__ModuleLoader__.load({
  id: '@local/world-loom',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useRef, useMemo, useCallback } = React;

    const WL_ICON_META = [{"id":"character","name":"人物","keywords":["人物","角色","人","人物卡","角色卡","角色设定","character","person","pc","npc"],"groups":["inspiration"],"accent":"#d1668a"},{"id":"place","name":"地点","keywords":["地点","地方","位置","场所","场景","place","location","setting","spot"],"groups":["inspiration"],"accent":"#3d9a8b"},{"id":"concept","name":"概念","keywords":["概念","想法","点子","理念","创意","设定","idea","concept","theme","notion"],"groups":["inspiration"],"accent":"#7b6bd6"},{"id":"object","name":"物件","keywords":["物件","物品","道具","器物","东西","object","item","prop","thing"],"groups":["inspiration"],"accent":"#c08a3e"},{"id":"event","name":"事件","keywords":["事件","大事","事故","战斗","战役","婚礼","葬礼","节庆","event","incident","battle","war","affair"],"groups":["inspiration"],"accent":"#d97757"},{"id":"plot","name":"情节","keywords":["情节","剧情","桥段","伏笔","反转","线索","plot","twist","storyline","hook","arc"],"groups":["inspiration"],"accent":"#c2557a"},{"id":"atmosphere","name":"氛围","keywords":["氛围","气氛","情绪","基调","感觉","atmosphere","mood","tone","vibe","ambience"],"groups":["inspiration"],"accent":"#5e93c9"},{"id":"rule","name":"规则","keywords":["规则","法则","律法","法律","定律","契约","戒律","禁忌","rule","law","codex","pact","taboo"],"groups":["inspiration","lore"],"accent":"#4c7f6b"},{"id":"organization","name":"组织","keywords":["组织","团体","协会","公会","社团","机构","学会","教团","organization","org","guild","order","society","institution"],"groups":["inspiration"],"accent":"#8b6f47"},{"id":"plant","name":"植物","keywords":["植物","草木","植被","花草","作物","草药","森林","树","花","草","藤","苔","菌","plant","flora","vegetation","leaf"],"groups":["lore","content"],"accent":"#5f9b58"},{"id":"animal","name":"动物","keywords":["动物","兽","野兽","生物","灵兽","坐骑","宠物","牲畜","animal","beast","creature","fauna"],"groups":["lore","content"],"accent":"#b7793f"},{"id":"faction","name":"势力","keywords":["势力","阵营","派系","帮派","门派","军团","旗","旗帜","faction","camp","clan","sect","party","banner"],"groups":["lore"],"accent":"#8a6fd1"},{"id":"culture","name":"文化","keywords":["文化","风俗","习俗","音乐","艺术","节日","礼仪","传统","信仰","culture","custom","tradition","music","art","festival"],"groups":["lore"],"accent":"#c56d8e"},{"id":"history","name":"历史","keywords":["历史","年代","纪年","编年","往事","史诗","考古","history","chronicle","era","age","legend"],"groups":["lore"],"accent":"#6f8299"},{"id":"geography","name":"地理","keywords":["地理","地形","地貌","气候","疆域","geography","terrain","landform","territory"],"groups":["lore"],"accent":"#3d9a8b"},{"id":"road","name":"道路","keywords":["道路","路径","路线","路","通道","商道","驿道","road","path","route","way"],"groups":["lore"],"accent":"#8b7a63"},{"id":"general","name":"总纲","keywords":["总纲","大纲","概览","总览","纲要","总则","章程","general","outline","overview","charter","principles"],"groups":["lore"],"accent":"#5e93c9"},{"id":"detail","name":"细节","keywords":["细节","条目","琐事","注释","考据","detail","details","note","trivia","minutiae"],"groups":["lore"],"accent":"#8796a8"},{"id":"other","name":"其他","keywords":["其他","其它","杂项","别的","other","misc","miscellaneous","unknown"],"groups":["lore"],"accent":"#8796a8"},{"id":"region-continent","name":"大陆/大洲","keywords":["大陆","大洲","洲","陆块","大陆板块","continent","landmass","realm"],"groups":["region"],"accent":"#3d9a8b"},{"id":"region-country","name":"国家","keywords":["国家","王国","帝国","联邦","邦国","公国","country","nation","kingdom","empire","state"],"groups":["region"],"accent":"#5b83c9"},{"id":"region-province","name":"省/州","keywords":["省","州","省份","行省","郡","领地","属地","行政区","province","state","county","prefecture","territory"],"groups":["region"],"accent":"#8a6fd1"},{"id":"region-city","name":"城市","keywords":["城市","城","城邦","都城","王都","城镇","聚落","港口城市","city","town","capital","metropolis"],"groups":["region"],"accent":"#c56d8e"},{"id":"region-district","name":"区/街区","keywords":["区","街区","城区","片区","坊","社区","辖区","district","ward","quarter","borough","block"],"groups":["region"],"accent":"#c2903f"},{"id":"region-street","name":"街道","keywords":["街道","街","街巷","巷","胡同","路","大道","地址","street","avenue","lane","alley","address"],"groups":["region"],"accent":"#6a9b55"},{"id":"region-landmark","name":"地标","keywords":["地标","纪念碑","名胜","地标建筑","景点","landmark","monument","site","attraction"],"groups":["region"],"accent":"#b96a52"},{"id":"region-floor","name":"楼层/房间","keywords":["楼层","房间","室内","地宫","楼层房间","floor","room","level","storey"],"groups":["region"],"accent":"#6f8299"},{"id":"nature-forest","name":"森林","keywords":["森林","树林","丛林","林地","密林","forest","woods","jungle","grove"],"groups":["nature"],"accent":"#6a9b55"},{"id":"nature-desert","name":"沙漠/荒原","keywords":["沙漠","荒原","荒漠","戈壁","沙丘","desert","wasteland","wilderness","dune"],"groups":["nature"],"accent":"#c2903f"},{"id":"nature-sea","name":"海洋/湖泊","keywords":["海洋","湖泊","海","湖","水域","水系","海湾","群岛","sea","ocean","lake","water","coast"],"groups":["nature"],"accent":"#5b83c9"},{"id":"nature-mountain","name":"山脉","keywords":["山脉","山","山地","高原","山峰","丘陵","mountain","range","peak","highland","hill"],"groups":["nature"],"accent":"#6f8299"},{"id":"nature-wetland","name":"沼泽","keywords":["沼泽","湿地","泥沼","泥潭","swamp","marsh","wetland","bog","mire"],"groups":["nature"],"accent":"#3d9a8b"},{"id":"nature-other","name":"其他自然","keywords":["其他自然","自然地理","风景","野外","原野","草原","平原","自然","nature","wild","plain","grassland","landscape"],"groups":["nature"],"accent":"#8796a8"},{"id":"layer-surface","name":"地表","keywords":["地表","地面","地上","陆上","表层","地面层","surface","ground","overworld","land"],"groups":["layer"],"accent":"#5b83c9"},{"id":"layer-underground","name":"地下","keywords":["地下","地底","地宫","矿洞","洞窟","地下层","underground","subterranean","underdark","depths"],"groups":["layer"],"accent":"#6b5bd6"},{"id":"layer-sky","name":"天空/浮空","keywords":["天空","浮空","天上","空中","云端","浮空岛","sky","aerial","floating","cloud"],"groups":["layer"],"accent":"#5e93c9"},{"id":"layer-interior","name":"室内/楼层","keywords":["室内","楼层","房间","屋内","内部","建筑内部","interior","indoor","room","floor","inside"],"groups":["layer"],"accent":"#c2903f"},{"id":"layer-custom","name":"自定义","keywords":["自定义","自定义层","其他层级","自定","自定义空间","custom","other layer","user-defined"],"groups":["layer"],"accent":"#8796a8"},{"id":"route-road","name":"道路","keywords":["道路","陆路","大路","小路","驿道","商道","山路","road","path","land route","highway"],"groups":["route"],"accent":"#8b7a63"},{"id":"route-water","name":"水路","keywords":["水路","航路","航线","河道","海路","运河","water route","sea route","river","canal","shipping lane"],"groups":["route"],"accent":"#3f7fb5"},{"id":"route-air","name":"航路","keywords":["航路","空中","飞行","航线","空路","飞艇","纸飞机","air route","airway","flight route","skyway","paper plane"],"groups":["route"],"accent":"#5e93c9"},{"id":"route-tunnel","name":"地道","keywords":["地道","隧道","坑道","矿道","地下通道","tunnel","underground passage","catacomb"],"groups":["route"],"accent":"#7b6bd6"},{"id":"route-secret","name":"密道","keywords":["密道","隐蔽通道","暗道","密径","秘密通道","secret","hidden passage","secret passage","smuggling route"],"groups":["route"],"accent":"#d97757"},{"id":"route-other","name":"其他路线","keywords":["其他道路","其他路线","未知路径","捷径","传送","传送门","other route","misc path","shortcut","portal"],"groups":["route"],"accent":"#8796a8"},{"id":"crown","name":"王冠","keywords":["王冠","王","国王","女王","皇帝","女皇","君主","王子","亲王","王储","加冕","皇冠","crown","king","queen","emperor","empress","monarch","prince"],"groups":["accessory","content","world"],"accent":"#e0a13a"},{"id":"tiara","name":"后冠/公主冠","keywords":["后冠","公主冠","公主","王后","王妃","王子妃","皇女","皇后","郡主","太子妃","头冠","tiara","princess","queen consort","diadem"],"groups":["accessory"],"accent":"#e8b84a"},{"id":"circlet","name":"头环/额饰","keywords":["头环","额饰","发环","头饰","领地贵族","贵族","领主","公爵","伯爵","circlet","headband","coronet"],"groups":["accessory"],"accent":"#d8a24a"},{"id":"laurel","name":"月桂冠","keywords":["月桂","月桂冠","桂冠","花环","荣誉","冠军","胜者","laurel","wreath","garland","champion"],"groups":["accessory"],"accent":"#6a9b55"},{"id":"graduation-cap","name":"学士帽/博士帽","keywords":["学士帽","博士帽","方帽","学者","博士","教授","教师","老师","导师","学生","学徒","学士","硕士","书生","史官","书记","抄录员","档案","graduation cap","mortarboard","scholar","professor","teacher","student","academic","apprentice"],"groups":["accessory","world"],"accent":"#5b83c9"},{"id":"helmet","name":"头盔","keywords":["头盔","盔","骑士","守卫","侍卫","卫兵","士兵","战士","武将","将军","佣兵","圣骑士","禁卫","卫队","盔甲","helmet","knight","guard","soldier","warrior","paladin","mercenary"],"groups":["accessory","content","world"],"accent":"#8796a8"},{"id":"mage-hat","name":"法师帽","keywords":["法师帽","尖帽","巫师帽","法师","巫师","女巫","术士","魔法师","咒术师","占星师","炼金术士","萨满","mage hat","wizard hat","wizard","witch","sorcerer","warlock","magician","alchemist","shaman"],"groups":["accessory","world"],"accent":"#7b6bd6"},{"id":"hood","name":"兜帽","keywords":["兜帽","风帽","头罩","隐士","修士","僧侣","僧人","和尚","游侠","猎人","隐者","hood","cowl","monk","hermit","friar","ranger"],"groups":["accessory","world"],"accent":"#8b6f47"},{"id":"veil","name":"面纱","keywords":["面纱","头纱","罩纱","新娘","寡妇","神秘女子","女先知","神谕","veil","bridal veil","widow","oracle"],"groups":["accessory"],"accent":"#b99ad0"},{"id":"bandana","name":"头巾/面巾","keywords":["头巾","面巾","蒙面巾","盗贼","刺客","盗匪","强盗","山贼","土匪","忍者","潜行者","密探","斥候","扒手","bandana","bandanna","assassin","thief","rogue","bandit","ninja","scout","spy"],"groups":["accessory"],"accent":"#c2554a"},{"id":"halo","name":"光环","keywords":["光环","圣环","光轮","修女","牧师","神父","教士","主教","教皇","圣人","圣女","祭司","大祭司","神官","使徒","先知","圣徒","halo","nun","priest","priestess","bishop","pope","saint","cleric","pastor"],"groups":["accessory","world"],"accent":"#ffd166"},{"id":"mask","name":"面具","keywords":["面具","假面","舞者","伶人","戏子","演员","戏剧","伪装者","千面","易容","瘟疫医生","蒙面人","mask","masquerade","actor","actress","dancer","performer","plague doctor"],"groups":["accessory","world"],"accent":"#c56d8e"},{"id":"eyepatch","name":"眼罩","keywords":["眼罩","独眼","独眼龙","海盗","船长","大副","eyepatch","eye patch","pirate","captain","one-eyed"],"groups":["accessory"],"accent":"#6f8299"},{"id":"glasses","name":"眼镜","keywords":["眼镜","会计","账房","簿记员","图书管理员","律师","法官","医生","医师","大夫","工程师","发明家","机械师","钟表匠","制图师","天文学家","银行家","glasses","spectacles","accountant","clerk","librarian","lawyer","judge","doctor","physician","engineer","inventor","mechanic","cartographer","astronomer"],"groups":["accessory","world"],"accent":"#5e93c9"},{"id":"monocle","name":"单片眼镜","keywords":["单片眼镜","单边眼镜","绅士","收藏家","鉴定师","拍卖师","资本家","上流","monocle","gentleman","collector","connoisseur","appraiser","auctioneer","aristocrat"],"groups":["accessory"],"accent":"#5e93c9"},{"id":"sunglasses","name":"墨镜","keywords":["墨镜","太阳镜","酷","黑超","sunglasses","shades"],"groups":["accessory"],"accent":"#5e93c9"},{"id":"flower","name":"花","keywords":["花","花朵","鲜花","花卉","花冠","花园","园丁","花匠","花农","德鲁伊","药师","草药师","药剂师","采药人","植物学家","花神","花仙","flower","blossom","bloom","gardener","druid","herbalist"],"groups":["accessory","content","world"],"accent":"#d1668a"},{"id":"horns","name":"犄角","keywords":["犄角","恶魔角","龙角","龙裔","恶魔","魔族","魔鬼","魔人","半魔","魔裔","龙人","蜥蜴人","牛头人","魔王","巨魔","食人魔","horns","demon","devil","fiend","dragonborn","dragonkin","tiefling","minotaur","ogre","oni"],"groups":["accessory"],"accent":"#b96a52"},{"id":"antlers","name":"鹿角","keywords":["鹿角","枝角","精灵","树精","林精","鹿灵","鹿人","木灵","森灵","自然之子","森林之子","antlers","elf","elven","dryad","treant","forest spirit","stag","faun"],"groups":["accessory"],"accent":"#8b6f47"},{"id":"wings","name":"翅膀","keywords":["翅膀","羽翼","翼","天使","翼人","翼族","鸟人","羽人","天族","鹰身女妖","哈比","女武神","瓦尔基里","wings","winged","angel","seraph","harpy","valkyrie"],"groups":["accessory","world"],"accent":"#c9d4ea"},{"id":"beard","name":"胡须","keywords":["胡须","胡子","长须","白须","大胡子","矮人","老者","老人","长老","贤者","铁匠","矿工","农夫","老农","渔夫","老渔夫","樵夫","老船夫","beard","bearded","dwarf","elder","old man","sage","smith","blacksmith","miner","farmer","fisherman"],"groups":["accessory"],"accent":"#b9a58c"},{"id":"mustache","name":"八字胡","keywords":["八字胡","小胡子","管家","市长","议员","地主","会长","董事","商人","富商","旅店老板","酒馆老板","农场主","地产商","mustache","moustache","gentleman","butler","steward","mayor","councilor","landlord","merchant","innkeeper"],"groups":["accessory"],"accent":"#8b6f47"},{"id":"plume","name":"羽饰","keywords":["羽饰","羽毛","翎羽","羽毛笔","吟游诗人","诗人","火枪手","击剑手","plume","feather","quill","bard","poet","minstrel","musketeer","duelist"],"groups":["accessory"],"accent":"#c9d4ea"},{"id":"star","name":"星","keywords":["星","星星","星辰","星徽","星冠","星使","星灵","星之子","天选","神选","star","stars","starborn","celestial","chosen"],"groups":["accessory","content","world"],"accent":"#ffd166"},{"id":"earrings","name":"耳环","keywords":["耳环","耳坠","耳饰","贵妇","名媛","夫人","小姐","太太","歌姬","歌女","舞娘","交际花","老板娘","女主人","earrings","earring","lady","noblewoman","songstress","diva"],"groups":["accessory"],"accent":"#e0a13a"},{"id":"necklace","name":"项链","keywords":["项链","颈链","吊坠","贵女","千金","珠宝","珠宝商","necklace","pendant","heiress","jeweler"],"groups":["accessory"],"accent":"#e0a13a"},{"id":"scarf","name":"围巾","keywords":["围巾","披巾","旅人","旅行者","行商","商队","探险家","冒险者","登山者","信使","邮差","飞行员","车夫","马夫","游牧民","牧民","摆渡人","船夫","scarf","traveler","traveller","explorer","adventurer","messenger","courier","pilot","nomad"],"groups":["accessory"],"accent":"#d97757"},{"id":"cape","name":"披风","keywords":["披风","斗篷","披肩","英雄","勇者","救世主","吸血鬼","血族","侠客","剑客","大侠","革命者","领袖","cape","cloak","hero","vampire","nosferatu"],"groups":["accessory","world"],"accent":"#7b4fa0"},{"id":"scar","name":"伤疤","keywords":["伤疤","疤痕","刀疤","疤","老兵","战伤","伤疤脸","scar","scars","battle scar"],"groups":["accessory"],"accent":"#d16657"},{"id":"crop","name":"作物/麦穗","keywords":["作物","农作物","庄稼","麦","麦子","小麦","麦穗","稻","稻谷","谷物","粮食","谷仓","农田","农场","crop","wheat","grain","cereal","harvest","farm"],"groups":["content","world"],"accent":"#e0a13a"},{"id":"food","name":"食物/热汤","keywords":["食物","饭菜","餐","菜肴","料理","热汤","汤","炖菜","便当","美食","food","meal","dish","soup","stew","cuisine"],"groups":["content"],"accent":"#d97757"},{"id":"fruit","name":"水果","keywords":["水果","果","果实","苹果","梨","桃","橙","橘","葡萄","樱桃","浆果","甜果","果篮","fruit","apple","pear","peach","orange","grape","berry"],"groups":["content"],"accent":"#d1668a"},{"id":"fish","name":"鱼","keywords":["鱼","鱼类","鱼干","咸鱼","鱼获","捕鱼","渔获","fish","fishes","seafood"],"groups":["content","world"],"accent":"#5e93c9"},{"id":"meat","name":"肉","keywords":["肉","肉类","肉食","火腿","肉干","烤肉","排骨","兽肉","meat","ham","roast","steak"],"groups":["content"],"accent":"#c2554a"},{"id":"herb","name":"草药","keywords":["草药","药草","药材","香草","草药学","药圃","药园","herb","herbs","medicinal plant","spice"],"groups":["content"],"accent":"#5f9b58"},{"id":"vegetable","name":"蔬菜/胡萝卜","keywords":["蔬菜","青菜","胡萝卜","萝卜","菜园","菜地","vegetable","carrot","greens","produce"],"groups":["content"],"accent":"#e08a3a"},{"id":"mushroom","name":"蘑菇","keywords":["蘑菇","菌","菌类","菌菇","真菌","灵芝","毒蘑菇","mushroom","fungus","toadstool","shroom"],"groups":["content"],"accent":"#b7793f"},{"id":"bread","name":"面包","keywords":["面包","面包房","烘焙","吐司","面团","面食","bread","loaf","bakery","bun"],"groups":["content"],"accent":"#c08a3e"},{"id":"cake","name":"蛋糕/糕点","keywords":["蛋糕","糕点","甜点","点心","甜品","布丁","派","月饼","cake","pastry","dessert","sweet","pudding","pie"],"groups":["content"],"accent":"#d1668a"},{"id":"drink","name":"饮品/酒杯","keywords":["饮品","饮料","酒馆","酒杯","啤酒","麦酒","蜜酒","drink","drinks","beverage","mug","ale","beer","tavern","cup"],"groups":["content"],"accent":"#c2903f"},{"id":"wine","name":"酒/酒瓶","keywords":["酒","酒瓶","葡萄酒","果酒","烈酒","陈酿","酒窖","wine","bottle","spirits","brew","vintage"],"groups":["content"],"accent":"#8a4b6b"},{"id":"tree","name":"树","keywords":["树","树木","大树","古树","橡树","神树","树洞","树屋","tree","oak","wood","timber"],"groups":["content"],"accent":"#5f9b58"},{"id":"pine","name":"松树/针叶树","keywords":["松树","松","针叶树","冷杉","云杉","柏树","松林","松果","pine","conifer","fir","spruce","evergreen"],"groups":["content"],"accent":"#4c7f6b"},{"id":"mineral","name":"矿石","keywords":["矿石","矿物","矿","矿脉","矿洞","煤","铁矿","铜矿","银矿","盐矿","采石","ore","mineral","mine","quarry","rock"],"groups":["content"],"accent":"#6f8299"},{"id":"gem","name":"宝石","keywords":["宝石","钻石","水晶","晶石","魔晶","玛瑙","翡翠","珠宝","gem","gems","diamond","crystal","jewel","ruby","sapphire","emerald"],"groups":["content","world"],"accent":"#5ec8e0"},{"id":"potion","name":"药水","keywords":["药水","药剂","魔药","炼金药水","灵药","丹药","药瓶","potion","elixir","brew","flask","alchemy"],"groups":["content","world"],"accent":"#7b6bd6"},{"id":"weapon","name":"武器/交叉刀剑","keywords":["武器","兵器","兵刃","军械","武装","weapon","weapons","arms","armament"],"groups":["content","world"],"accent":"#8796a8"},{"id":"sword","name":"剑","keywords":["剑","长剑","短剑","宝剑","佩剑","刀剑","剑术","sword","blade","rapier","longsword"],"groups":["content","world"],"accent":"#9aa7bd"},{"id":"axe","name":"斧","keywords":["斧","斧头","战斧","手斧","伐木斧","axe","hatchet","battle axe","cleaver"],"groups":["content","world"],"accent":"#9aa7bd"},{"id":"shield","name":"盾","keywords":["盾","盾牌","护盾","防卫","守护","shield","buckler","guard"],"groups":["content","world"],"accent":"#c08a3e"},{"id":"armor","name":"护甲/胸甲","keywords":["护甲","盔甲","甲胄","铠甲","胸甲","armor","armour","cuirass","mail","plate"],"groups":["content","world"],"accent":"#8796a8"},{"id":"book","name":"书","keywords":["书","书本","书籍","典籍","秘籍","魔法书","日记","日志","史书","book","books","tome","codex","journal"],"groups":["content","world"],"accent":"#c08a3e"},{"id":"key","name":"钥匙","keywords":["钥匙","钥","锁匙","秘钥","门钥","key","keys","keyhole"],"groups":["content","world"],"accent":"#e0a13a"},{"id":"chest","name":"宝箱","keywords":["宝箱","箱子","藏宝箱","储物箱","战利品","chest","treasure chest","trunk","loot"],"groups":["content","world"],"accent":"#c08a3e"},{"id":"coin","name":"钱币","keywords":["钱币","金币","银币","铜币","硬币","钱","货币","财富","金币堆","coin","coins","gold","money","currency","treasure"],"groups":["content","world"],"accent":"#e0a13a"},{"id":"scroll","name":"卷轴","keywords":["卷轴","书卷","羊皮纸","檄文","诏书","手稿","古籍","scroll","scrolls","parchment","decree"],"groups":["content","world"],"accent":"#d6c39a"},{"id":"map","name":"地图","keywords":["地图","图纸","海图","藏宝图","地图集","map","atlas","chart","cartography"],"groups":["content","world"],"accent":"#c9b38a"},{"id":"compass","name":"罗盘","keywords":["罗盘","指南针","司南","定向","航向","compass","navigation"],"groups":["content","world"],"accent":"#e0a13a"},{"id":"flame","name":"火焰","keywords":["火焰","火","烈火","篝火","火光","火把","燃烧","flame","fire","blaze","ember","campfire"],"groups":["content","world"],"accent":"#d97757"},{"id":"moon","name":"月亮","keywords":["月亮","月","月光","满月","新月","月夜","月神","双月","moon","lunar","crescent"],"groups":["content","world"],"accent":"#c9d4ea"},{"id":"sun","name":"太阳","keywords":["太阳","日光","烈日","黎明","日神","太阳历","sun","solar","daylight","dawn"],"groups":["content","world"],"accent":"#ffd166"},{"id":"cloud","name":"云","keywords":["云","云朵","云层","云雾","云海","cloud","clouds","sky"],"groups":["content","world"],"accent":"#9fb4cc"},{"id":"water","name":"水滴","keywords":["水","水滴","露水","水源","泉水","雨水","水元素","water","drop","droplet","spring","rain"],"groups":["content","world"],"accent":"#5e93c9"},{"id":"snow","name":"雪/雪花","keywords":["雪","雪花","冰雪","风雪","寒冬","冰","结冰","snow","snowflake","ice","frost","winter"],"groups":["content","world"],"accent":"#bfe3f5"},{"id":"wind","name":"风","keywords":["风","微风","狂风","季风","风元素","风神","wind","breeze","gust","gale"],"groups":["content","world"],"accent":"#9fb4cc"},{"id":"lightning","name":"闪电","keywords":["闪电","雷电","雷","雷击","雷暴","雷神","lightning","thunder","bolt","storm"],"groups":["content","world"],"accent":"#ffd166"},{"id":"tower","name":"塔楼","keywords":["塔","塔楼","高塔","哨塔","瞭望塔","钟楼","灯塔","tower","watchtower","spire","lighthouse","bell tower"],"groups":["content","world"],"accent":"#8796a8"},{"id":"castle","name":"城堡","keywords":["城堡","城寨","要塞","堡垒","王城","宫殿","城墙","castle","fortress","citadel","keep","palace"],"groups":["content","world"],"accent":"#8796a8"},{"id":"house","name":"房屋","keywords":["房屋","房子","屋","住宅","小屋","家","民居","农舍","house","home","cottage","hut","residence"],"groups":["content","world"],"accent":"#c08a3e"},{"id":"cave","name":"洞穴","keywords":["洞穴","洞","洞窟","山洞","岩洞","洞穴入口","石窟","cave","cavern","grotto","den"],"groups":["content","world"],"accent":"#6f8299"},{"id":"bridge","name":"桥","keywords":["桥","桥梁","石桥","木桥","吊桥","栈桥","渡桥","bridge","viaduct","crossing"],"groups":["content","world"],"accent":"#8b7a63"},{"id":"anchor","name":"锚","keywords":["锚","船锚","停泊","港口","码头","抛锚","anchor","harbor","port","mooring"],"groups":["content","world"],"accent":"#8796a8"},{"id":"ship","name":"船","keywords":["船","船只","帆船","大船","舰船","商船","船队","船帮","ship","boat","vessel","sailboat","fleet"],"groups":["content","world"],"accent":"#c08a3e"},{"id":"skull","name":"骷髅","keywords":["骷髅","头骨","骸骨","亡灵","死神","死亡","危险","剧毒","skull","skeleton","death","bone","undead"],"groups":["content","world"],"accent":"#c9d4ea"},{"id":"lantern","name":"提灯/灯笼","keywords":["提灯","灯笼","灯","油灯","灯芯","灯楼","灯火","光明","lantern","lamp","light","torch","beacon"],"groups":["content","world"],"accent":"#e0a13a"},{"id":"tent","name":"帐篷/营地","keywords":["帐篷","营地","营帐","野营","探险","驻扎","tent","camp","camping","campground"],"groups":["content","world"],"accent":"#6a9b55"},{"id":"temple","name":"神殿/神庙","keywords":["神殿","神庙","寺庙","教堂","圣殿","祠堂","祭坛","修道院","temple","shrine","church","cathedral","sanctuary","altar"],"groups":["content","world"],"accent":"#c9b38a"},{"id":"ruins","name":"遗迹/废墟","keywords":["遗迹","废墟","残垣","遗址","古迹","古墓","ruins","ruin","relics","ancient site"],"groups":["content","world"],"accent":"#8b8f98"},{"id":"ring","name":"戒指","keywords":["戒指","指环","婚戒","魔法戒指","首饰","ring","band","jewelry"],"groups":["content","world"],"accent":"#e0a13a"}];
    const WL_ICON_SVGS = {"character":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v4h-4zM3 7h18v2H3zm6 2h2v7H9zm4 0h2v7h-2zm-4 7h2v6H9zm4 0h2v6h-2zm-2-2h2v2h-2z\"/>\n</svg>\n","place":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z\"/>\n</svg>\n","concept":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M9 4h6v2H9zM7 6h2v2H7zm8 0h2v2h-2zm4-2h2v2h-2zm2-2h2v2h-2zM0 10h3v2H0zm21 0h3v2h-3zM3 4h2v2H3zM1 2h2v2H1zm6 12h2v2H7zm8 0h2v2h-2zM5 8h2v6H5zm12 0h2v6h-2zm-8 8h6v2H9zm0 4h6v2H9zm0-2h2v2H9zm4 0h2v2h-2zM11 0h2v3h-2z\"/>\n</svg>\n","object":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z\"/>\n  <path d=\"M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z\"/>\n</svg>\n","event":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M5 4h14v2H5zm0 16h14v2H5zM3 10h2v10H3zm0-4h2v2H3zm16 0h2v2h-2zm0 4h2v10h-2zM3 8h18v2H3zm12-6h2v2h-2zM7 2h2v2H7z\"/>\n</svg>\n","plot":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 14h4v2H4zm0 6h4v2H4zm-2-4h2v4H2zm6 0h2v4H8zm8-14h4v2h-4zm0 6h4v2h-4zm-2-4h2v4h-2zm6 0h2v4h-2zm-8 13h5v2h-5zm5-5h2v5h-2zM5 2h2v10H5z\"/>\n</svg>\n","atmosphere":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4zm0-12h2v6h-2z\"/>\n  <path d=\"M17 3h6v2h-6zM3 17h2v2H3zm-2 2h2v2H1zm2 2h2v2H3zm2-2h2v2H5z\"/>\n</svg>\n","rule":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M12 2h4v2h-4zM10 4h8v2h-8zM12 6h4v2h-4zM4 8h16v2h-16zM4 10h2v2h-2zM10 10h4v2h-4zM18 10h2v2h-2zM4 12h2v2h-2zM10 12h4v2h-4zM18 12h2v2h-2zM2 14h6v2h-6zM10 14h4v2h-4zM16 14h6v2h-6zM2 16h6v2h-6zM10 16h4v2h-4zM16 16h6v2h-6zM12 18h4v2h-4zM6 20h12v2h-12zM4 22h16v2h-16z\"/>\n</svg>\n","organization":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z\"/>\n</svg>\n","plant":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M1 18h2v4H1zm2-2h2v2H3zm2-2h6v2H5zm6-2h2v2h-2zm-6 6h4v2H5zm4 2h4v2H9zm4-2h4v2h-4zm4-2h2v2h-2zm2-8h2v8h-2zm0-4h2v4h-2zm-2-2h2v2h-2zm-4 2h4v2h-4zM7 6h6v2H7zM5 8h2v2H5zm-2 2h2v4H3z\"/>\n</svg>\n","animal":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M14 22H10V20H14V22ZM16 20H14V18H10V20H8V18H5V16H11V14H13V16H19V18H16V20ZM3 10H5V16H3V12H1V6H3V10ZM23 12H21V16H19V10H21V6H23V12ZM11 12H9V8H11V12ZM15 12H13V8H15V12ZM7 10H5V6H7V10ZM19 10H17V6H19V10ZM5 6H3V4H5V6ZM19 4H17V6H15V4H9V6H7V4H5V2H19V4ZM21 6H19V4H21V6Z\"/></svg>","faction":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h2v20H4z\"/>\n  <path d=\"M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z\"/>\n</svg>\n","culture":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 12h4v2H4zm-2 2h2v4H2zm2 4h4v2H4zM8 6h2v12H8zm10 0h2v12h-2zm-6 8h2v4h-2zm2-2h4v2h-4zm0 6h4v2h-4zM10 4h8v2h-8z\"/>\n</svg>\n","history":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M16 22H8v-2h8v2Zm-8-2H6v-4h2v4Zm10 0h-2v-4h2v4Zm-8-4H8v-2h2v2Zm6 0h-2v-2h2v2Zm-6-6h4v4h-4v-4Zm0 0H8V8h2v2Zm6 0h-2V8h2v2ZM8 8H6V4h2v4Zm10 0h-2V4h2v4Zm-2-4H8V2h8v2Z\"/></svg>","geography":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h12v2H6zm0 18h12v2H6zM18 4h2v2h-2zM4 18h2v2H4zM4 4h2v2H4zm14 14h2v2h-2zM2 6h2v12H2zm18 0h2v12h-2zM8 4h2v4H8zm2 4h4v2h-4zm4 2h4v2h-4zm4-2h2v2h-2zM4 12h2v2H4zm6 4h2v4h-2zm-4-2h4v2H6zm8 2h2v4h-2zm2-2h4v2h-4z\"/>\n</svg>\n","road":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h2v2H2zm2 2h2v2H4zm2-2h2v2H6zM2 6h2v2H2zm4 0h2v2H6zm11 9h3v2h-3zm-2 2h2v3h-2zm2 3h3v2h-3zm3-3h2v3h-2zM15 2h2v10h-2zm-2 2h2v2h-2z\"/>\n  <path d=\"M11 6h9v2h-9z\"/>\n  <path d=\"M19 6h2v2h-2zm-2-2h2v2h-2zM6 12h9v2H6zm-2 2h2v4H4zm0 6h2v2H4z\"/>\n</svg>\n","general":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h12v2H8zM6 4h2v16H6zm14 0h2v16h-2zM4 20h16v2H4zm-2-9h2v9H2zm2-2h2v2H4zm6-3h8v2h-8zm0 4h8v2h-8zm0-2h2v2h-2zm6 0h2v2h-2zm-6 5h8v2h-8zm0 3h4v2h-4z\"/>\n</svg>\n","detail":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M22 22h-2v-2h2v2Zm-2-2h-2v-2h2v2Zm-6-2H6v-2h8v2Zm4 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm10 0h-2v-2h2v2ZM4 14H2V6h2v8Zm14 0h-2V6h2v8ZM6 6H4V4h2v2Zm10 0h-2V4h2v2Zm-2-2H6V2h8v2Z\"/>\n</svg>\n","other":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M3 9h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM1 11h2v2H1zm8 0h2v2H9zm8 0h2v2h-2zM3 13h2v2H3zm8 0h2v2h-2zm8 0h2v2h-2zM5 11h2v2H5zm8 0h2v2h-2zm8 0h2v2h-2z\"/>\n</svg>\n","region-continent":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h12v2H6zm0 18h12v2H6zM4 4h2v2H4zm5 0h2v2H9zm0 14h2v2H9zm4 0h2v2h-2zM7 6h2v12H7zm8 0h2v12h-2zm-2-2h2v2h-2zm7 0h-2v2h2zM2 6h2v12H2zm20 0h-2v12h2zM4 18h2v2H4zm16 0h-2v2h2z\"/>\n  <path d=\"M3 11h18v2H3z\"/>\n</svg>\n","region-country":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h4v2h-4zM2 4h22v2h-22zM2 6h20v2h-20zM2 8h18v2h-18zM2 10h16v2h-16zM2 12h14v2h-14zM2 14h12v2h-12zM2 16h4v2h-4zM2 18h4v2h-4zM2 20h4v2h-4zM2 22h4v2h-4z\"/>\n</svg>\n","region-province":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M5 21H3v-2h2v2Zm4 0H7v-2h2v2Zm4 0h-2v-2h2v2Zm4 0h-2v-2h2v2Zm4 0h-2v-2h2v2ZM5 17H3v-2h2v2Zm16 0h-2v-2h2v2ZM5 13H3v-2h2v2Zm16 0h-2v-2h2v2ZM5 9H3V7h2v2Zm16 0h-2V7h2v2ZM5 5H3V3h2v2Zm4 0H7V3h2v2Zm4 0h-2V3h2v2Zm4 0h-2V3h2v2Zm4 0h-2V3h2v2Z\"/>\n</svg>\n","region-city":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 20h16v2H4zM20 4h2v16h-2zM10 2h10v2H10zM8 8h2v2H8zm0-4h2v2H8zm2 6h2v2h-2zm2 2h2v2h-2zm2 2h2v6h-2zm-8-4h2v2H6zm-2 2h2v2H4zm-2 2h2v6H2zm14-8h2v2h-2zm-4 0h2v2h-2zm4 4h2v2h-2zm-8 6h2v4H8z\"/>\n</svg>\n","region-district":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M15 1h6v2h-6zm-2 2h2v6h-2zm2 6h6v2h-6zm6-6h2v6h-2zM3 5h6v2H3zM1 7h2v14H1zm2 14h14v2H3zm14-6h2v6h-2zM3 13h14v2H3z\"/>\n  <path d=\"M9 7h2v14H9z\"/>\n</svg>\n","region-street":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h10v2H6zM4 4h2v2H4zm14 0h-2v2h2zM6 17h2v2H6zm2 2h2v2H8zm2 2h2v2h-2zm-6-7h2v3H4zM2 6h2v8H2zm18 0h-2v3h2zM9 6h4v2H9zM7 8h2v4H7zm2 4h4v2H9zm4-4h2v4h-2zm3 5h2v2h-2zm-2 2h2v6h-2zm8 0h2v6h-2zm-4-4h2v2h-2zm2 2h2v2h-2zm-4 6h6v2h-6zm2-2h2v2h-2z\"/>\n</svg>\n","region-landmark":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM10 4h14v2h-14zM10 6h14v2h-14zM10 8h12v2h-12zM8 10h8v2h-8zM8 12h8v2h-8zM6 14h12v2h-12zM4 16h16v2h-16zM0 18h24v2h-24z\"/>\n</svg>\n","region-floor":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M3 19h18v2H3zM5 5h2v14H5zm2-2h10v2H7zm10 2h2v14h-2zm-8 6h2v2H9z\"/>\n</svg>\n","nature-forest":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h4v2h-4zM16 2h4v2h-4zM4 4h8v2h-8zM14 4h8v2h-8zM2 6h10v2h-10zM14 6h10v2h-10zM2 8h10v2h-10zM14 8h10v2h-10zM4 10h6v2h-6zM16 10h6v2h-6zM6 12h2v2h-2zM18 12h2v2h-2zM6 14h2v2h-2zM18 14h2v2h-2zM6 16h2v2h-2zM18 16h2v2h-2zM4 18h6v2h-6zM16 18h6v2h-6z\"/>\n</svg>\n","nature-desert":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 0h4v2h-4zM0 2h8v2h-8zM2 4h4v2h-4zM10 4h4v2h-4zM20 4h4v2h-4zM2 6h2v2h-2zM10 6h4v2h-4zM20 6h4v2h-4zM2 8h2v2h-2zM10 8h4v2h-4zM20 8h4v2h-4zM2 10h2v2h-2zM10 10h4v2h-4zM20 10h4v2h-4zM2 12h2v2h-2zM10 12h14v2h-14zM2 14h2v2h-2zM10 14h4v2h-4zM2 16h10v2h-10zM10 18h4v2h-4zM10 20h4v2h-4zM0 22h24v2h-24z\"/>\n</svg>\n","nature-sea":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 18h4v-2H2zm0-6h4v-2H2zm0-6h4V4H2zm4 14h4v-2H6zm0-6h4v-2H6zm0-6h4V6H6zm4 10h4v-2h-4zm0-6h4v-2h-4zm0-6h4V4h-4zm4 14h4v-2h-4zm0-6h4v-2h-4zm0-6h4V6h-4zm4 10h4v-2h-4zm0-6h4v-2h-4zm0-6h4V4h-4z\"/>\n</svg>\n","nature-mountain":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h2v2h-2zM8 4h6v2h-6zM8 6h6v2h-6zM18 6h2v2h-2zM6 8h10v2h-10zM18 8h4v2h-4zM6 10h10v2h-10zM18 10h4v2h-4zM4 12h12v2h-12zM18 12h6v2h-6zM4 14h12v2h-12zM18 14h6v2h-6zM2 16h14v2h-14zM18 16h6v2h-6zM0 18h24v2h-24z\"/>\n</svg>\n","nature-wetland":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h4v2h-4zM16 2h4v2h-4zM4 4h4v2h-4zM16 4h4v2h-4zM4 6h4v2h-4zM16 6h4v2h-4zM4 8h4v2h-4zM16 8h4v2h-4zM6 10h2v2h-2zM16 10h2v2h-2zM6 12h2v2h-2zM16 12h2v2h-2zM6 14h2v2h-2zM16 14h2v2h-2zM6 16h2v2h-2zM16 16h2v2h-2zM2 18h4v2h-4zM10 18h4v2h-4zM18 18h4v2h-4zM0 20h24v2h-24zM2 22h4v2h-4zM10 22h4v2h-4zM18 22h4v2h-4z\"/>\n</svg>\n","nature-other":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M16 2h4v2h-4zM14 4h8v2h-8zM16 6h4v2h-4zM14 10h2v2h-2zM12 12h4v2h-4zM10 14h6v2h-6zM8 16h10v2h-10zM4 18h18v2h-18zM0 20h24v2h-24z\"/>\n</svg>\n","layer-surface":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 6h2v2h-2zM10 6h2v2h-2zM16 6h2v2h-2zM4 8h2v2h-2zM10 8h2v2h-2zM16 8h2v2h-2zM4 10h2v2h-2zM10 10h2v2h-2zM16 10h2v2h-2zM0 12h24v2h-24zM0 14h24v2h-24zM0 16h2v2h-2zM4 16h4v2h-4zM10 16h4v2h-4zM16 16h4v2h-4zM22 16h2v2h-2zM0 18h2v2h-2zM4 18h4v2h-4zM10 18h4v2h-4zM16 18h4v2h-4zM22 18h2v2h-2zM0 20h2v2h-2zM4 20h4v2h-4zM10 20h4v2h-4zM16 20h4v2h-4zM22 20h2v2h-2z\"/>\n</svg>\n","layer-underground":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M12 2h4v2h-4zM12 4h4v2h-4zM6 6h12v2h-12zM8 8h8v2h-8zM10 10h4v2h-4zM0 14h24v2h-24zM0 16h24v2h-24zM0 18h2v2h-2zM6 18h2v2h-2zM12 18h2v2h-2zM18 18h2v2h-2zM0 20h24v2h-24zM0 22h2v2h-2zM6 22h2v2h-2zM12 22h2v2h-2zM18 22h2v2h-2z\"/>\n</svg>\n","layer-sky":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M9 1h6v2H9zM7 3h2v2H7zm8 0h2v2h-2zm-4 2h2v2h-2zm2 2h2v2h-2zM5 5h2v8H5zm12 0h2v8h-2zM7 13h2v2H7zm2 2h2v2H9zm4 4h4v2h-4zm-2-4h4v2h-4zm4-2h2v2h-2zm2 8h2v2h-2zm-6-4h2v2h-2z\"/>\n</svg>\n","layer-interior":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M5 3h14v2H5zM3 5h2v3H3zM1 8h6v2H1zm0 2h2v7H1zm2 7h18v2H3zm18-7h2v7h-2zm-4-2h6v2h-6zm0 2h2v2h-2zM7 12h10v2H7zm-2-2h2v2H5zm6-5h2v7h-2zm8 0h2v3h-2zm0 14h2v2h-2zM3 19h2v2H3z\"/>\n</svg>\n","layer-custom":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M17 18h5v2h-5v2h-2v-6h2v2Zm-4 2H2v-2h11v2Zm-4-5H7v-2H2v-2h5V9h2v6Zm13-2H11v-2h11v2Zm-7-9h7v2h-7v2h-2V2h2v2Zm-4 2H2V4h9v2Z\"/></svg>","route-road":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 0h4v2h-4zM10 2h4v2h-4zM8 4h8v2h-8zM8 6h2v2h-2zM14 6h2v2h-2zM8 8h8v2h-8zM8 10h2v2h-2zM14 10h2v2h-2zM6 12h12v2h-12zM6 14h4v2h-4zM14 14h4v2h-4zM6 16h12v2h-12zM4 18h6v2h-6zM14 18h6v2h-6zM4 20h16v2h-16zM2 22h8v2h-8zM14 22h8v2h-8z\"/>\n</svg>\n","route-water":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h2v2h-2zM10 4h4v2h-4zM8 6h6v2h-6zM8 8h8v2h-8zM8 10h10v2h-10zM8 12h12v2h-12zM2 14h20v2h-20zM4 16h16v2h-16zM2 20h4v2h-4zM10 20h4v2h-4zM18 20h4v2h-4zM0 22h24v2h-24z\"/>\n</svg>\n","route-air":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z\"/>\n</svg>\n","route-tunnel":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 0h12v2h-12zM4 2h16v2h-16zM2 4h20v2h-20zM2 6h6v2h-6zM16 6h6v2h-6zM0 8h6v2h-6zM18 8h6v2h-6zM0 10h4v2h-4zM20 10h4v2h-4zM0 12h4v2h-4zM10 12h4v2h-4zM20 12h4v2h-4zM0 14h4v2h-4zM10 14h4v2h-4zM20 14h4v2h-4zM0 16h4v2h-4zM8 16h8v2h-8zM20 16h4v2h-4zM0 18h4v2h-4zM8 18h8v2h-8zM20 18h4v2h-4zM0 20h24v2h-24z\"/>\n</svg>\n","route-secret":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 10h2v4H0zm24 0h-2v4h2zm-8 0h-2v2h2zm-6 0H8v4h2zM2 8h2v2H2zm0 8h2v-2H2zm20-8h-2v2h2zm0 8h-2v-2h2zM4 6h4v2H4zm0 12h4v-2H4zM20 6h-4v2h4zM10 4h6v2h-6zM8 20h8v-2H8zm4-12h2v2h-2zm-2 6h4v2h-4zM8 8h2v2H8zm2 2h2v4h-2zm2 2h2v2h-2z\"/>\n  <path d=\"M6 6h2v2H6zM4 4h2v2H4zM2 2h2v2H2zm12 12h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z\"/>\n</svg>\n","route-other":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM6 4h4v2h-4zM14 4h4v2h-4zM14 6h4v2h-4zM12 8h4v2h-4zM10 10h4v2h-4zM10 12h4v2h-4zM10 16h4v2h-4zM10 18h4v2h-4zM4 20h4v2h-4zM16 20h4v2h-4z\"/>\n</svg>\n","crown":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z\"/>\n  <path d=\"M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z\"/>\n</svg>\n","tiara":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 4h2v2h-2zM14 4h2v2h-2zM6 6h2v2h-2zM16 6h2v2h-2zM4 8h2v2h-2zM10 8h4v2h-4zM18 8h2v2h-2zM4 10h2v2h-2zM10 10h4v2h-4zM18 10h2v2h-2zM2 12h2v2h-2zM8 12h2v2h-2zM14 12h2v2h-2zM20 12h2v2h-2zM2 14h2v2h-2zM6 14h2v2h-2zM10 14h4v2h-4zM16 14h2v2h-2zM20 14h2v2h-2zM2 16h20v2h-20zM2 18h2v2h-2zM8 18h8v2h-8zM20 18h2v2h-2zM4 20h16v2h-16z\"/>\n</svg>\n","circlet":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 6h4v2h-4zM8 8h8v2h-8zM10 10h4v2h-4zM4 12h16v2h-16zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM2 16h2v2h-2zM8 16h2v2h-2zM14 16h2v2h-2zM20 16h2v2h-2zM4 18h16v2h-16z\"/>\n</svg>\n","laurel":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 4h4v2h-4zM18 4h4v2h-4zM2 6h8v2h-8zM14 6h8v2h-8zM4 8h6v2h-6zM14 8h6v2h-6zM4 10h6v2h-6zM14 10h6v2h-6zM6 12h4v2h-4zM14 12h4v2h-4zM6 14h4v2h-4zM14 14h4v2h-4zM8 16h8v2h-8zM8 18h8v2h-8zM10 20h4v2h-4z\"/>\n</svg>\n","graduation-cap":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM4 4h16v2h-16zM2 6h20v2h-20zM0 8h24v2h-24zM2 10h20v2h-20zM6 12h12v2h-12zM22 12h2v2h-2zM6 14h12v2h-12zM22 14h2v2h-2zM6 16h12v2h-12zM22 16h2v2h-2zM6 18h12v2h-12zM20 18h4v2h-4zM6 20h12v2h-12z\"/>\n</svg>\n","helmet":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM4 4h16v2h-16zM2 6h20v2h-20zM2 8h20v2h-20zM0 10h24v2h-24zM0 12h24v2h-24zM2 14h6v2h-6zM10 14h4v2h-4zM16 14h6v2h-6zM2 16h6v2h-6zM10 16h4v2h-4zM16 16h6v2h-6zM2 18h20v2h-20zM4 20h16v2h-16zM4 22h4v2h-4zM16 22h4v2h-4z\"/>\n</svg>\n","mage-hat":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M14 0h2v2h-2zM12 2h4v2h-4zM12 4h4v2h-4zM10 6h6v2h-6zM10 8h6v2h-6zM8 10h8v2h-8zM8 12h8v2h-8zM6 14h12v2h-12zM4 16h16v2h-16zM0 18h24v2h-24zM2 20h20v2h-20z\"/>\n</svg>\n","hood":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM4 4h16v2h-16zM2 6h20v2h-20zM0 8h24v2h-24zM0 10h6v2h-6zM18 10h6v2h-6zM0 12h4v2h-4zM20 12h4v2h-4zM0 14h4v2h-4zM20 14h4v2h-4zM0 16h6v2h-6zM18 16h6v2h-6zM2 18h20v2h-20zM4 20h16v2h-16zM4 22h16v2h-16z\"/>\n</svg>\n","veil":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h12v2h-12zM4 4h16v2h-16zM2 6h20v2h-20zM0 8h24v2h-24zM0 10h6v2h-6zM18 10h6v2h-6zM0 12h4v2h-4zM8 12h2v2h-2zM14 12h2v2h-2zM20 12h4v2h-4zM0 14h4v2h-4zM20 14h4v2h-4zM0 16h6v2h-6zM18 16h6v2h-6zM0 18h24v2h-24zM2 20h2v2h-2zM6 20h2v2h-2zM10 20h4v2h-4zM16 20h2v2h-2zM20 20h2v2h-2zM0 22h2v2h-2zM6 22h2v2h-2zM16 22h2v2h-2zM22 22h2v2h-2z\"/>\n</svg>\n","bandana":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 4h18v2h-18zM0 6h24v2h-24zM0 8h24v2h-24zM2 10h20v2h-20zM4 12h16v2h-16zM6 14h12v2h-12zM20 14h2v2h-2zM8 16h8v2h-8zM18 16h4v2h-4zM10 18h4v2h-4zM18 18h4v2h-4zM10 20h2v2h-2zM18 20h2v2h-2zM18 22h2v2h-2z\"/>\n</svg>\n","halo":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 4h2v2h-2zM14 4h2v2h-2zM6 6h12v2h-12zM4 8h2v2h-2zM18 8h2v2h-2zM2 10h2v2h-2zM20 10h2v2h-2zM2 12h2v2h-2zM20 12h2v2h-2zM2 14h2v2h-2zM20 14h2v2h-2zM4 16h2v2h-2zM18 16h2v2h-2zM6 18h12v2h-12zM8 20h2v2h-2zM14 20h2v2h-2z\"/>\n</svg>\n","mask":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 4h12v2h-12zM4 6h16v2h-16zM2 8h20v2h-20zM0 10h24v2h-24zM0 12h4v2h-4zM8 12h8v2h-8zM20 12h4v2h-4zM0 14h4v2h-4zM8 14h8v2h-8zM20 14h4v2h-4zM0 16h24v2h-24zM2 18h8v2h-8zM14 18h8v2h-8zM4 20h16v2h-16zM6 22h12v2h-12z\"/>\n</svg>\n","eyepatch":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 4h2v2h-2zM6 6h2v2h-2zM8 8h10v2h-10zM6 10h14v2h-14zM4 12h18v2h-18zM4 14h18v2h-18zM6 16h14v2h-14zM8 18h10v2h-10zM18 20h2v2h-2zM20 22h2v2h-2z\"/>\n</svg>\n","glasses":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 10h8v2h-8zM14 10h8v2h-8zM0 12h4v2h-4zM8 12h8v2h-8zM20 12h4v2h-4zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM2 16h2v2h-2zM8 16h2v2h-2zM14 16h2v2h-2zM20 16h2v2h-2zM2 18h8v2h-8zM14 18h8v2h-8z\"/>\n</svg>\n","monocle":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM6 4h2v2h-2zM16 4h2v2h-2zM4 6h2v2h-2zM10 6h4v2h-4zM18 6h2v2h-2zM4 8h2v2h-2zM10 8h4v2h-4zM18 8h2v2h-2zM4 10h2v2h-2zM18 10h2v2h-2zM4 12h2v2h-2zM18 12h2v2h-2zM6 14h2v2h-2zM16 14h2v2h-2zM8 16h8v2h-8zM18 18h2v2h-2zM18 20h2v2h-2zM16 22h2v2h-2z\"/>\n</svg>\n","sunglasses":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z\"/>\n</svg>\n","flower":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM8 4h8v2h-8zM2 6h4v2h-4zM8 6h8v2h-8zM18 6h4v2h-4zM0 8h24v2h-24zM0 10h6v2h-6zM8 10h8v2h-8zM18 10h6v2h-6zM0 12h24v2h-24zM2 14h4v2h-4zM8 14h8v2h-8zM18 14h4v2h-4zM8 16h8v2h-8zM10 18h4v2h-4zM10 20h4v2h-4zM8 22h6v2h-6z\"/>\n</svg>\n","horns":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h4v2h-4zM18 2h4v2h-4zM2 4h6v2h-6zM16 4h6v2h-6zM4 6h6v2h-6zM14 6h6v2h-6zM4 8h6v2h-6zM14 8h6v2h-6zM6 10h4v2h-4zM14 10h4v2h-4zM6 12h4v2h-4zM14 12h4v2h-4zM6 14h4v2h-4zM14 14h4v2h-4zM4 16h6v2h-6zM14 16h6v2h-6zM4 18h6v2h-6zM14 18h6v2h-6z\"/>\n</svg>\n","antlers":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 0h2v2h-2zM22 0h2v2h-2zM0 2h4v2h-4zM20 2h4v2h-4zM2 4h4v2h-4zM18 4h4v2h-4zM2 6h6v2h-6zM16 6h6v2h-6zM4 8h4v2h-4zM10 8h4v2h-4zM16 8h4v2h-4zM4 10h4v2h-4zM10 10h4v2h-4zM16 10h4v2h-4zM6 12h4v2h-4zM14 12h4v2h-4zM6 14h4v2h-4zM14 14h4v2h-4zM6 16h4v2h-4zM14 16h4v2h-4zM6 18h4v2h-4zM14 18h4v2h-4zM6 20h4v2h-4zM14 20h4v2h-4z\"/>\n</svg>\n","wings":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 2h4v2h-4zM20 2h4v2h-4zM0 4h6v2h-6zM18 4h6v2h-6zM0 6h8v2h-8zM16 6h8v2h-8zM0 8h10v2h-10zM14 8h10v2h-10zM2 10h8v2h-8zM14 10h8v2h-8zM2 12h10v2h-10zM14 12h10v2h-10zM4 14h8v2h-8zM14 14h8v2h-8zM4 16h6v2h-6zM14 16h6v2h-6zM6 18h4v2h-4zM14 18h4v2h-4zM6 20h2v2h-2zM16 20h2v2h-2z\"/>\n</svg>\n","beard":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 4h4v2h-4zM18 4h4v2h-4zM2 6h20v2h-20zM0 8h8v2h-8zM10 8h4v2h-4zM16 8h8v2h-8zM0 10h24v2h-24zM2 12h20v2h-20zM2 14h20v2h-20zM4 16h16v2h-16zM4 18h16v2h-16zM6 20h12v2h-12zM8 22h8v2h-8z\"/>\n</svg>\n","mustache":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 8h4v2h-4zM20 8h4v2h-4zM2 10h6v2h-6zM16 10h6v2h-6zM4 12h16v2h-16zM6 14h12v2h-12zM8 16h8v2h-8zM10 18h4v2h-4z\"/>\n</svg>\n","plume":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 20h2v2H2zm6-2h6v2H8zm-2-2h2v2H6zm-2 2h2v2H4zm4-4h2v2H8zm2-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm0 8h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm2-6h2v6h-2zm-2-2h2v2h-2zM4 10h2v6H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h2v2h-2zm2-2h6v2h-6z\"/>\n</svg>\n","star":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n<path d=\"M5 20H8V22H3V16H5V20ZM21 22H16V20H19V16H21V22ZM10 20H8V18H10V20ZM16 20H14V18H16V20ZM14 18H10V16H14V18ZM7 16H5V13H7V16ZM19 16H17V13H19V16ZM5 13H3V11H5V13ZM21 13H19V11H21V13ZM9 9H3V11H1V7H9V9ZM23 11H21V9H15V7H23V11ZM11 7H9V3H11V7ZM15 7H13V3H15V7ZM13 3H11V1H13V3Z\"/>\n</svg>\n","earrings":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h4v2h-4zM18 2h4v2h-4zM2 4h2v2h-2zM20 4h2v2h-2zM2 6h2v2h-2zM20 6h2v2h-2zM2 8h4v2h-4zM18 8h4v2h-4zM4 10h2v2h-2zM18 10h2v2h-2zM4 12h4v2h-4zM16 12h4v2h-4zM2 14h8v2h-8zM14 14h8v2h-8zM4 16h4v2h-4zM16 16h4v2h-4zM4 18h4v2h-4zM16 18h4v2h-4zM6 20h2v2h-2zM16 20h2v2h-2zM6 22h2v2h-2zM16 22h2v2h-2z\"/>\n</svg>\n","necklace":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 4h4v2h-4zM18 4h4v2h-4zM4 6h4v2h-4zM16 6h4v2h-4zM6 8h4v2h-4zM14 8h4v2h-4zM8 10h8v2h-8zM10 12h4v2h-4zM8 14h8v2h-8zM6 16h12v2h-12zM4 18h16v2h-16zM6 20h12v2h-12zM8 22h8v2h-8z\"/>\n</svg>\n","scarf":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 4h16v2h-16zM2 6h20v2h-20zM2 8h20v2h-20zM4 10h16v2h-16zM6 12h4v2h-4zM14 12h4v2h-4zM6 14h4v2h-4zM14 14h4v2h-4zM6 16h4v2h-4zM14 16h4v2h-4zM6 18h4v2h-4zM14 18h4v2h-4zM4 20h6v2h-6zM14 20h6v2h-6zM4 22h2v2h-2zM8 22h2v2h-2zM14 22h2v2h-2zM18 22h2v2h-2z\"/>\n</svg>\n","cape":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h8v2h-8zM6 4h4v2h-4zM14 4h4v2h-4zM4 6h6v2h-6zM14 6h6v2h-6zM2 8h8v2h-8zM14 8h8v2h-8zM2 10h8v2h-8zM14 10h8v2h-8zM0 12h10v2h-10zM14 12h10v2h-10zM0 14h10v2h-10zM14 14h10v2h-10zM0 16h10v2h-10zM14 16h10v2h-10zM0 18h10v2h-10zM14 18h10v2h-10zM0 20h10v2h-10zM14 20h10v2h-10zM0 22h8v2h-8zM16 22h8v2h-8z\"/>\n</svg>\n","scar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M16 2h2v2h-2zM20 2h2v2h-2zM18 4h2v2h-2zM12 6h2v2h-2zM16 6h2v2h-2zM20 6h2v2h-2zM14 8h2v2h-2zM12 10h2v2h-2zM16 10h2v2h-2zM6 12h2v2h-2zM10 12h2v2h-2zM8 14h2v2h-2zM6 16h2v2h-2zM10 16h2v2h-2zM4 18h2v2h-2zM2 20h2v2h-2z\"/>\n</svg>\n","crop":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM8 4h8v2h-8zM6 6h4v2h-4zM14 6h4v2h-4zM8 8h8v2h-8zM6 10h4v2h-4zM14 10h4v2h-4zM8 12h8v2h-8zM6 14h4v2h-4zM14 14h4v2h-4zM8 16h8v2h-8zM10 18h4v2h-4zM10 20h4v2h-4zM8 22h6v2h-6z\"/>\n</svg>\n","food":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h2v2h-2zM10 2h2v2h-2zM16 2h2v2h-2zM6 4h2v2h-2zM12 4h2v2h-2zM18 4h2v2h-2zM4 6h2v2h-2zM10 6h2v2h-2zM16 6h2v2h-2zM6 8h2v2h-2zM12 8h2v2h-2zM18 8h2v2h-2zM0 12h24v2h-24zM2 14h20v2h-20zM2 16h20v2h-20zM4 18h16v2h-16zM6 20h12v2h-12zM8 22h8v2h-8z\"/>\n</svg>\n","fruit":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M11 8h3v2h-3zm3-2h4v2h-4zm4 2h2v3h-2zm-2 3h2v4h-2zm2 4h2v5h-2zm-4 5h4v2h-4zm-3-2h3v2h-3zm-4 2h4v2H7zm-2-2h2v2H5zm-2-8h2v8H3zm2-2h2v2H5zm2-2h4v2H7zm5-3h2v2h-2zm2-2h2v2h-2z\"/></svg>","fish":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M20 9h2v6h-2zm-2-2h2v2h-2zm0 8h2v2h-2zm-6 2h6v2h-6zm0-12h6v2h-6zM2 7h2v10H2zm2 2h2v2H4zm0 4h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm0 4h2v2H8zm2 2h2v2h-2zm0-8h2v2h-2zm5 3h2v2h-2z\"/>\n</svg>\n","meat":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 2h10v2h-10zM4 4h16v2h-16zM2 6h20v2h-20zM0 8h24v2h-24zM0 10h24v2h-24zM2 12h20v2h-20zM4 14h16v2h-16zM8 16h8v2h-8zM10 18h4v2h-4zM8 20h2v2h-2zM14 20h2v2h-2zM6 22h4v2h-4zM14 22h4v2h-4z\"/>\n</svg>\n","herb":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M14 2h4v2h-4zM12 4h8v2h-8zM10 6h2v2h-2zM14 6h4v2h-4zM8 8h4v2h-4zM14 8h4v2h-4zM6 10h2v2h-2zM12 10h6v2h-6zM10 12h4v2h-4zM8 14h4v2h-4zM8 16h2v2h-2zM6 18h4v2h-4zM6 20h2v2h-2z\"/>\n</svg>\n","vegetable":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h2v2h-2zM10 2h2v2h-2zM16 2h2v2h-2zM6 4h2v2h-2zM10 4h2v2h-2zM14 4h2v2h-2zM8 6h6v2h-6zM6 8h10v2h-10zM6 10h10v2h-10zM8 12h8v2h-8zM8 14h8v2h-8zM10 16h6v2h-6zM10 18h6v2h-6zM12 20h4v2h-4zM12 22h2v2h-2z\"/>\n</svg>\n","mushroom":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 4h8v2h-8zM4 6h16v2h-16zM2 8h20v2h-20zM0 10h24v2h-24zM0 12h24v2h-24zM8 14h8v2h-8zM8 16h8v2h-8zM8 18h8v2h-8zM6 20h12v2h-12z\"/>\n</svg>\n","bread":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 4h10v2h-10zM4 6h6v2h-6zM12 6h4v2h-4zM18 6h4v2h-4zM2 8h8v2h-8zM12 8h4v2h-4zM18 8h6v2h-6zM0 10h24v2h-24zM0 12h24v2h-24zM0 14h24v2h-24zM2 16h20v2h-20zM4 18h16v2h-16zM6 20h12v2h-12z\"/>\n</svg>\n","cake":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M1 20h22v2H1zm2-8h2v8H3zm2-2h14v2H5zm14 2h2v8h-2zm-8-5h2v3h-2zM7 7h2v3H7zm8 0h2v3h-2zM7 3h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zM5 14h2v2H5zm2 2h4v2H7zm4-2h6v2h-6zm6 2h2v2h-2z\"/>\n</svg>\n","drink":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M16 19H6V17H16V19ZM18 11H20V13H18V17H16V7H6V17H4V5H20V7H18V11ZM22 11H20V7H22V11Z\"/></svg>","wine":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M9 1h6v2H9zm0 2h2v4H9zm4 0h2v4h-2zM7 7h2v2H7zm8 0h2v2h-2zm2 2h2v12h-2zM5 9h2v12H5zm2 12h10v2H7z\"/>\n</svg>\n","tree":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 4h2v2H6zm2-2h8v2H8zm10 4h2v4h-2zm2 4h2v6h-2zm-2 6h2v2h-2zM4 16h2v2H4zm-2-6h2v6H2zm4 8h12v2H6zM4 6h2v4H4z\"/>\n  <path d=\"M11 18h2v4h-2zm5-14h2v2h-2z\"/>\n</svg>\n","pine":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M11 2h2v2h-2zM9 4h2v2H9zm4 0h2v2h-2zm2 2h2v2h-2zM7 6h2v2H7zm0 4h2v2H7zm-2 2h2v2H5zm2 2h2v2H7zm-2 2h2v2H5zm-2 2h18v2H3zM13 8h2v2h-2zm2 2h2v2h-2zM9 8h2v2H9zm8 4h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zm-6 4h2v2h-2z\"/>\n</svg>\n","mineral":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M12 4h4v2h-4zM10 6h8v2h-8zM8 8h4v2h-4zM14 8h4v2h-4zM6 10h4v2h-4zM16 10h4v2h-4zM4 12h6v2h-6zM12 12h2v2h-2zM18 12h4v2h-4zM2 14h8v2h-8zM12 14h4v2h-4zM18 14h6v2h-6zM0 16h24v2h-24zM0 18h24v2h-24zM2 20h20v2h-20zM4 22h16v2h-16z\"/>\n</svg>\n","gem":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M7 1h10v2H7zM5 3h2v2H5zm12 0h2v2h-2zm2 2h2v2h-2zm0 8h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-2-2h2v2H9zm-2-2h2v2H7zm-2-2h2v2H5zm-2-2h2v2H3zm0-8h2v2H3zM1 7h2v6H1zm20 0h2v6h-2zM3 9h18v2H3zm6-6h2v3H9zM7 6h2v3H7zm8 0h2v3h-2zm-8 5h2v2H7zm2 2h2v3H9zm2 3h2v3h-2zm2-3h2v3h-2zm2-2h2v2h-2zm-2-8h2v3h-2z\"/>\n</svg>\n","potion":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 6h8v2H8zm0-4h8v2H8zm0 6h2v2H8zm6 0h2v2h-2zM6 20h12v2H6zm-2-8h2v8H4zm14 0h2v8h-2zM6 10h2v2H6zm10 0h2v2h-2zM6 4h2v2H6zm10 0h2v2h-2z\"/>\n</svg>\n","weapon":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 0h4v2h-4zM20 0h4v2h-4zM2 2h4v2h-4zM18 2h4v2h-4zM4 4h4v2h-4zM16 4h4v2h-4zM6 6h4v2h-4zM14 6h4v2h-4zM8 8h8v2h-8zM6 10h12v2h-12zM4 12h2v2h-2zM8 12h8v2h-8zM18 12h2v2h-2zM2 14h4v2h-4zM10 14h4v2h-4zM18 14h4v2h-4zM0 16h4v2h-4zM10 16h4v2h-4zM20 16h4v2h-4zM8 18h2v2h-2zM14 18h2v2h-2zM6 20h2v2h-2zM16 20h2v2h-2zM4 22h2v2h-2zM18 22h2v2h-2z\"/>\n</svg>\n","sword":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M11 2h2v2h-2zM9 4h2v12H9zm4 0h2v12h-2zM7 16h10v2H7zm4 2h2v4h-2z\"/>\n</svg>\n","axe":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 0h12v2h-12zM2 2h16v2h-16zM2 4h18v2h-18zM2 6h16v2h-16zM4 8h12v2h-12zM8 10h4v2h-4zM10 12h4v2h-4zM12 14h4v2h-4zM14 16h4v2h-4zM16 18h4v2h-4zM18 20h4v2h-4zM20 22h4v2h-4z\"/>\n</svg>\n","shield":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z\"/>\n</svg>\n","armor":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h4v2h-4zM18 2h4v2h-4zM2 4h6v2h-6zM16 4h6v2h-6zM2 6h8v2h-8zM14 6h8v2h-8zM2 8h20v2h-20zM2 10h20v2h-20zM2 12h20v2h-20zM2 14h20v2h-20zM2 16h20v2h-20zM4 18h16v2h-16zM4 20h16v2h-16zM6 22h12v2h-12z\"/>\n</svg>\n","book":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z\"/>\n</svg>\n","key":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z\"/></svg>","chest":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h12v2h-12zM4 4h16v2h-16zM2 6h20v2h-20zM0 8h24v2h-24zM0 10h24v2h-24zM2 12h20v2h-20zM2 14h4v2h-4zM10 14h4v2h-4zM18 14h4v2h-4zM2 16h4v2h-4zM10 16h4v2h-4zM18 16h4v2h-4zM2 18h20v2h-20zM0 20h24v2h-24zM0 22h24v2h-24z\"/>\n</svg>\n","coin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2z\"/>\n  <path d=\"M14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2z\"/>\n  <path d=\"M12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7z\"/>\n  <path d=\"M9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z\"/>\n</svg>\n","scroll":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M8 3v2H4V3zm0 16v2H4v-2zm6-16v2h-4V3zm0 16v2h-4v-2zm6-16v2h-4V3zm0 16v2h-4v-2zM18 9v6h2V9z\"/>\n  <path d=\"M2 11v2h20v-2z\"/>\n  <path d=\"M16 7v10h2V7zM6 9v6H4V9zm2-2v10H6V7z\"/>\n</svg>\n","map":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M4 20h2v2H2V6h2v14Zm12 0h2v2h-4v-2h-2v-2h2V8h-2V6h4v14Zm-8 0H6v-2h2v2Zm12 0h-2v-2h2v2ZM10 4h2v2h-2v10h2v2H8V4H6V2h4v2Zm12 14h-2V4h-2V2h4v16ZM6 6H4V4h2v2Zm12 0h-2V4h2v2Z\"/></svg>","compass":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM10 16H12V18H10V19H8V10H10V16ZM4 18H2V6H4V18ZM22 18H20V6H22V18ZM14 16H12V14H14V16ZM16 14H14V8H12V6H14V5H16V14ZM13 13H11V11H13V13ZM12 10H10V8H12V10ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4H6V2H18V4Z\"/></svg>","flame":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M9 2h2v4H9zM7 6h2v2H7zM5 8h2v2H5zm8 2h2v2h-2zm2-2h2v2h-2zm2 2h2v2h-2zm2 2h2v6h-2zM3 10h2v8H3zm8-4h2v4h-2zm6 12h2v2h-2zM7 20h10v2H7zm-2-2h2v2H5zm4-2h6v4H9z\"/>\n  <path d=\"M11 14h2v3h-2z\"/>\n</svg>\n","moon":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z\"/>\n</svg>\n","sun":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z\"/></svg>","cloud":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6Z\"/>\n  <path d=\"M20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z\"/>\n</svg>\n","water":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M12 2h4v2h-4zM12 4h4v2h-4zM10 6h8v2h-8zM10 8h8v2h-8zM8 10h12v2h-12zM8 12h12v2h-12zM6 14h16v2h-16zM4 16h20v2h-20zM2 18h22v2h-22zM2 20h22v2h-22zM4 22h18v2h-18z\"/>\n</svg>\n","snow":"<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M13 24h-2v-2h2v2Zm-2-2H9v-2H7v2H2v-5h2v3h3v-2h2v-2h2v6Zm4-4h2v2h-2v2h-2v-6h2v2Zm7 4h-5v-2h3v-3h2v5ZM4 15H2v-2h6v2H6v2H4v-2Zm18 0h-2v2h-2v-2h-2v-2h6v2ZM2 13H0v-2h2v2Zm22 0h-2v-2h2v2ZM6 9h2v2H2V9h2V7h2v2Zm14 0h2v2h-6V9h2V7h2v2Zm-9-1H9V6H7V4h2V2h2v6Zm4-4h2V2h5v5h-2V4h-3v2h-2v2h-2V2h2v2ZM7 4H4v3H2V2h5v2Zm6-2h-2V0h2v2Z\"/></svg>","wind":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 7h10v2H2zm10-4h2v4h-2zM7 1h5v2H7zM2 11h18v2H2zm18-4h2v4h-2zm-4-2h4v2h-4zM2 17h12v-2H2zm12 2h2v-2h-2zm-5 2h5v-2H9z\"/>\n</svg>\n","lightning":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2v2Zm12 6h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2v-2h2v2Zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2v8Zm-8 2H4V9h2v2Zm2-2H6V7h2v2Zm2-2H8V5h2v2Z\"/>\n</svg>\n","tower":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 2h4v2h-4zM10 2h4v2h-4zM16 2h4v2h-4zM4 4h16v2h-16zM4 6h16v2h-16zM4 8h16v2h-16zM4 10h6v2h-6zM14 10h6v2h-6zM4 12h6v2h-6zM14 12h6v2h-6zM4 14h16v2h-16zM4 16h16v2h-16zM4 18h4v2h-4zM16 18h4v2h-4zM4 20h4v2h-4zM16 20h4v2h-4zM0 22h24v2h-24z\"/>\n</svg>\n","castle":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M1 8h2v12H1zm2 12h18v2H3zM21 8h2v12h-2zM3 10h18v2H3zm2-8h2v8H5zm12 0h2v8h-2zM7 4h10v2H7zm2-2h2v2H9zm4 0h2v2h-2zM8 16h2v4H8zm2-2h4v2h-4zm4 2h2v4h-2z\"/>\n</svg>\n","house":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z\"/>\n</svg>\n","cave":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM8 4h8v2h-8zM6 6h12v2h-12zM4 8h16v2h-16zM2 10h20v2h-20zM0 12h24v2h-24zM0 14h8v2h-8zM16 14h8v2h-8zM0 16h6v2h-6zM18 16h6v2h-6zM0 18h6v2h-6zM18 18h6v2h-6zM0 20h8v2h-8zM16 20h8v2h-8zM0 22h24v2h-24z\"/>\n</svg>\n","bridge":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M0 2h4v2h-4zM6 2h4v2h-4zM12 2h4v2h-4zM18 2h4v2h-4zM0 4h24v2h-24zM0 6h10v2h-10zM14 6h10v2h-10zM0 8h8v2h-8zM16 8h8v2h-8zM0 10h6v2h-6zM18 10h6v2h-6zM0 12h4v2h-4zM20 12h4v2h-4zM0 14h4v2h-4zM20 14h4v2h-4zM0 16h24v2h-24zM2 20h4v2h-4zM10 20h4v2h-4zM18 20h4v2h-4z\"/>\n</svg>\n","anchor":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zm0 6h4v2h-4zM8 4h2v4H8zm6 0h2v4h-2z\"/>\n  <path d=\"M11 9h2v12h-2z\"/>\n  <path d=\"M5 20h14v2H5zm-2-8h2v8H3zm16 0h2v8h-2zM5 12h2v2H5zm12 0h2v2h-2z\"/>\n</svg>\n","ship":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M14 8h2v2h-2zm4 8h2v2h-2zM8 4h2v4H8z\"/>\n  <path d=\"M6 6h8v2H6zm-4 4h20v2H2zm18 2h2v4h-2zM2 12h2v6H2zm4-4h2v2H6z\"/>\n  <path d=\"M0 16h4v2H0zm4 2h4v2H4zm4-2h4v2H8zm4 2h4v2h-4zm4-2h4v2h-4zm4 2h4v2h-4z\"/>\n</svg>\n","skull":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M7 20h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-6-4h2v4H9zm4 0h2v4h-2zm-8-2h2v6H5zm12 0h2v6h-2z\"/>\n  <path d=\"M3 14h4v2H3zM1 4h2v10H1zm20 0h2v10h-2zM3 2h18v2H3zm14 12h4v2h-4zM8 7h2v4H8zm6 0h2v4h-2z\"/>\n</svg>\n","lantern":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM8 4h2v2h-2zM14 4h2v2h-2zM10 6h4v2h-4zM6 8h12v2h-12zM4 10h16v2h-16zM4 12h4v2h-4zM10 12h4v2h-4zM16 12h4v2h-4zM4 14h4v2h-4zM10 14h4v2h-4zM16 14h4v2h-4zM4 16h4v2h-4zM10 16h4v2h-4zM16 16h4v2h-4zM4 18h16v2h-16zM6 20h12v2h-12zM8 22h8v2h-8z\"/>\n</svg>\n","tent":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M1 19h22v2H1z\"/>\n  <path d=\"M3 17h2v3H3zm2-3h2v3H5zm2-3h2v3H7zm2-3h2v3H9zm2-3h2v3h-2zM9 3h2v2H9zm4 5h2v3h-2zm2 3h2v3h-2zm2 3h2v3h-2zm2 3h2v3h-2zM9 17h2v2H9zm4 0h2v2h-2zm-2-2h2v2h-2zm2-12h2v2h-2z\"/>\n</svg>\n","temple":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M10 2h4v2h-4zM8 4h8v2h-8zM6 6h12v2h-12zM4 8h16v2h-16zM2 10h20v2h-20zM0 12h24v2h-24zM0 14h4v2h-4zM6 14h4v2h-4zM12 14h4v2h-4zM18 14h4v2h-4zM0 16h4v2h-4zM6 16h4v2h-4zM12 16h4v2h-4zM18 16h4v2h-4zM0 18h4v2h-4zM6 18h4v2h-4zM12 18h4v2h-4zM18 18h4v2h-4zM0 20h24v2h-24zM0 22h24v2h-24z\"/>\n</svg>\n","ruins":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M2 2h4v2h-4zM14 2h6v2h-6zM2 4h4v2h-4zM14 4h2v2h-2zM18 4h2v2h-2zM2 6h6v2h-6zM14 6h2v2h-2zM18 6h2v2h-2zM2 8h6v2h-6zM14 8h2v2h-2zM18 8h2v2h-2zM4 10h4v2h-4zM14 10h6v2h-6zM4 12h4v2h-4zM16 12h2v2h-2zM4 14h6v2h-6zM16 14h2v2h-2zM4 16h6v2h-6zM14 16h4v2h-4zM20 16h4v2h-4zM4 18h8v2h-8zM14 18h8v2h-8zM0 20h24v2h-24z\"/>\n</svg>\n","ring":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n  <path d=\"M12 4h4v2h-4zM10 6h8v2h-8zM12 8h4v2h-4zM8 10h8v2h-8zM6 12h4v2h-4zM14 12h4v2h-4zM4 14h4v2h-4zM16 14h4v2h-4zM4 16h4v2h-4zM16 16h4v2h-4zM4 18h4v2h-4zM16 18h4v2h-4zM6 20h4v2h-4zM14 20h4v2h-4zM8 22h8v2h-8z\"/>\n</svg>\n"};
    const WL_ICON_RULES = {"schema":"world-loom-icon-rules@1","version":"1.0.0","description":"World Loom 图标自动关联规则。categoryIcons 按数据模型中的分类字段映射图标 id；characterAccessory 按人物字段顺序 title → faction → tags → name 逐字段匹配：每个字段内规则表自上而下、不区分大小写做子串匹配，某字段命中即返回；全部未命中返回 null（保持纯「字+框」）。","iconManifest":"./manifest.json","fallbacks":{"inspirationType":"other","loreCategory":"other","regionKind":"region-landmark","natureType":"nature-other","layerKind":"layer-custom","routeKind":"route-other","accessory":null},"categoryIcons":{"inspirationType":{"人物":"character","地点":"place","概念":"concept","物件":"object","事件":"event","情节":"plot","氛围":"atmosphere","规则":"rule","组织":"organization"},"loreCategory":{"植物":"plant","动物":"animal","势力":"faction","文化":"culture","规则":"rule","历史":"history","地理":"geography","道路":"road","总纲":"general","细节":"detail","其他":"other"},"regionKind":{"continent":"region-continent","country":"region-country","province":"region-province","city":"region-city","district":"region-district","street":"region-street","landmark":"region-landmark","floor":"region-floor"},"natureType":{"forest":"nature-forest","desert":"nature-desert","sea":"nature-sea","mountain":"nature-mountain","wetland":"nature-wetland","other":"nature-other"},"layerKind":{"ground":"layer-surface","underground":"layer-underground","sky":"layer-sky","interior":"layer-interior","custom":"layer-custom"},"routeKind":{"road":"route-road","water":"route-water","air":"route-air","tunnel":"route-tunnel","secret":"route-secret","other":"route-other"}},"regionNatureRule":"region.kind === 'nature' 时用 categoryIcons.natureType[region.natureType] ?? 'nature-other'，否则用 categoryIcons.regionKind[region.kind] ?? 'region-landmark'","characterAccessory":{"match":"For each field in fields order (title, faction, tags, name): test rules in listed order with case-insensitive substring match; return the first hit; if no field yields a hit return emptyValue.","fields":["title","faction","tags","name"],"emptyValue":null,"rules":[{"accessory":"tiara","keywords":["公主","王后","王妃","王子妃","皇女","皇后","郡主","太子妃","公主冠","后冠","princess","queen consort","empress consort","diadem"],"priority":1},{"accessory":"crown","keywords":["国王","女王","王子","亲王","王储","君王","王上","皇帝","女皇","帝王","君主","大汗","沙皇","法老","苏丹","哈里发","大公","加冕","陛下","king","queen","emperor","empress","prince","monarch","pharaoh","khan","tsar","sultan","caliph","sovereign"],"priority":2},{"accessory":"wings","keywords":["天使","翼人","翼族","鸟人","羽人","天族","鹰身女妖","哈比","女武神","瓦尔基里","angel","seraph","winged","harpy","valkyrie"],"priority":3},{"accessory":"horns","keywords":["龙裔","恶魔","魔族","魔鬼","魔人","半魔","魔裔","龙人","蜥蜴人","牛头人","魔王","巨魔","食人魔","妖王","鬼王","demon","devil","fiend","dragonborn","dragonkin","tiefling","minotaur","ogre","oni","succubus","incubus"],"priority":4},{"accessory":"mage-hat","keywords":["法师","巫师","女巫","巫女","术士","魔法师","魔导师","大法师","咒术师","占星师","占星家","炼金术士","炼金师","萨满","灵媒","通灵师","秘术师","星象师","mage","wizard","witch","sorcerer","sorceress","warlock","magician","enchanter","shaman","alchemist","astrologer","necromancer"],"priority":5},{"accessory":"veil","keywords":["寡妇","面纱","神秘女子","女先知","神谕","新娘","遗孀","veiled","widow","bride","bridal","oracle"],"priority":6},{"accessory":"halo","keywords":["修女","牧师","神父","教士","主教","教皇","圣人","圣女","祭司","大祭司","神官","使徒","先知","圣徒","传教士","nun","priest","priestess","bishop","pope","saint","cleric","pastor","missionary","apostle","prophet"],"priority":7},{"accessory":"flower","keywords":["园丁","花匠","花农","花艺师","花艺","德鲁伊","药师","草药师","药剂师","采药人","药农","植物学家","花神","花仙","花精灵","花妖","花灵","gardener","druid","herbalist","florist","botanist","apothecary"],"priority":8},{"accessory":"antlers","keywords":["精灵","树精","林精","鹿灵","鹿人","木灵","森灵","自然之子","森林之子","elf","elven","dryad","treant","forest spirit","stag","faun"],"priority":9},{"accessory":"hood","keywords":["隐士","修士","僧侣","僧人","和尚","苦行僧","苦行者","独行者","流浪者","游侠","猎人","隐者","hermit","monk","friar","ascetic","ranger","hunter","wanderer"],"priority":10},{"accessory":"mask","keywords":["面具","假面","舞者","伶人","戏子","演员","戏剧","伪装者","千面","易容","瘟疫医生","蒙面人","变脸","mask","masquerade","actor","actress","dancer","performer","impersonator","plague doctor"],"priority":11},{"accessory":"graduation-cap","keywords":["学者","博士","教授","教师","老师","讲师","导师","学生","学徒","学士","硕士","书生","儒生","史官","书记","抄录员","档案","研究员","科学家","校长","院长","助教","scholar","professor","teacher","lecturer","student","apprentice","archivist","scribe","academic","dean","principal","rector","scientist","researcher","phd"],"priority":12},{"accessory":"helmet","keywords":["骑士","守卫","侍卫","卫兵","士兵","战士","武将","将军","佣兵","圣骑士","禁卫","卫队","近卫","亲卫","骑兵","步兵","弓兵","枪兵","水兵","老兵","新兵","队长","骑士团","军团","守备","巡卫","knight","guard","soldier","warrior","paladin","mercenary","cavalry","infantry","centurion","legionnaire","sergeant"],"priority":13},{"accessory":"bandana","keywords":["刺客","盗贼","窃贼","侠盗","大盗","山贼","土匪","强盗","盗匪","忍者","潜行者","密探","斥候","探子","扒手","盗墓者","飞贼","assassin","thief","rogue","bandit","ninja","scout","spy","burglar","pickpocket","brigand"],"priority":14},{"accessory":"eyepatch","keywords":["海盗","船长","大副","独眼","独眼龙","舵手","pirate","captain","one-eyed","first mate","bosun"],"priority":15},{"accessory":"glasses","keywords":["会计","账房","簿记员","图书管理员","律师","法官","医生","医师","大夫","工程师","发明家","机械师","钟表匠","制图师","天文学家","银行家","精算师","记账","测绘师","glasses","spectacles","accountant","clerk","librarian","lawyer","judge","doctor","physician","engineer","inventor","mechanic","watchmaker","cartographer","astronomer","banker","surveyor"],"priority":16},{"accessory":"monocle","keywords":["绅士","收藏家","鉴定师","拍卖师","资本家","富商","上流","鉴赏家","monocle","gentleman","collector","connoisseur","appraiser","auctioneer","aristocrat","tycoon"],"priority":17},{"accessory":"earrings","keywords":["贵妇","名媛","夫人","小姐","太太","歌姬","歌女","歌伶","舞娘","交际花","老板娘","女主人","女商人","earrings","earring","lady","noblewoman","songstress","diva","courtesan"],"priority":18},{"accessory":"necklace","keywords":["贵女","千金","珠宝","珠宝商","珠宝匠","heiress","jeweler","jewelry","socialite"],"priority":19},{"accessory":"beard","keywords":["矮人","老者","老人","长老","贤者","智者","铁匠","矿工","农夫","老农","渔夫","老渔夫","樵夫","老船夫","长须","胡须","白须","大胡子","老匠","dwarf","elder","old man","sage","smith","blacksmith","miner","farmer","fisherman","woodcutter","bearded"],"priority":20},{"accessory":"scarf","keywords":["旅人","旅行者","行商","商队","探险家","冒险者","登山者","信使","邮差","飞行员","车夫","马夫","游牧民","牧民","摆渡人","船夫","艄公","雪原","北境","冬装","traveler","traveller","explorer","adventurer","messenger","courier","pilot","driver","nomad","ferryman","boatman"],"priority":21},{"accessory":"cape","keywords":["英雄","勇者","救世主","吸血鬼","血族","侠客","剑客","大侠","革命者","领袖","暗夜贵族","hero","vampire","nosferatu","cloak","leader"],"priority":22},{"accessory":"plume","keywords":["吟游诗人","诗人","火枪手","击剑手","剑术家","羽饰","吟游","bard","poet","minstrel","musketeer","duelist","fencer","troubadour"],"priority":23},{"accessory":"mustache","keywords":["管家","市长","议员","地主","会长","董事","商人","旅店老板","酒馆老板","农场主","地产商","掌柜","老板","贩子","商贩","butler","steward","mayor","councilor","landlord","merchant","innkeeper","shopkeeper","businessman"],"priority":24},{"accessory":"circlet","keywords":["公爵","侯爵","伯爵","子爵","男爵","爵士","领主","贵族","执政官","总督","摄政","酋长","族长","duke","duchess","count","countess","earl","baron","baroness","viscount","marquis","marquess","lord","noble","governor","regent","chieftain"],"priority":25},{"accessory":"laurel","keywords":["冠军","胜者","桂冠","月桂","角斗士","运动员","竞技","凯旋","征服者","champion","victor","winner","laureate","gladiator","athlete","conqueror"],"priority":26},{"accessory":"star","keywords":["星使","星灵","星之子","天选","神选","星辰使者","启明星","starborn","celestial","chosen","star-touched","astral"],"priority":27}]},"subtypeSuggestion":{"enabledByDefault":false,"note":"分类图标是默认值。若要让「其他」「物件」等条目按名称细化，可扫描标题与标签，在 manifest.icons 里 groups 含 content 的图标中做关键词最长匹配，命中则作为可点击建议而不是直接覆盖。","eligibleGroups":["content"],"fields":["title","tags"]}};
/* ---- 00-util.js ---- */
/* Shared client metadata, API access, and small pure helpers. */

const T = {
  types: {
    '人物': { color: '#d1668a', short: '人' }, '地点': { color: '#3d9a8b', short: '地' },
    '概念': { color: '#7b6bd6', short: '概' }, '物件': { color: '#c08a3e', short: '物' },
    '事件': { color: '#d97757', short: '事' }, '情节': { color: '#c2557a', short: '情' },
    '氛围': { color: '#5e93c9', short: '氛' }, '规则': { color: '#4c7f6b', short: '规' },
    '组织': { color: '#8b6f47', short: '组' },
  },
  typeList: ['人物', '地点', '概念', '物件', '事件', '情节', '氛围', '规则', '组织'],
  statuses: {
    inbox: { label: '收件箱', color: '#5e93c9' }, canon: { label: '已入典', color: '#3d9a8b' },
    draft: { label: '草稿箱', color: '#8796a8' }, archived: { label: '已归档', color: '#8b8f98' },
  },
  statusList: ['inbox', 'canon', 'draft', 'archived'],
  tiers: {
    core: { label: '核心', color: '#e0a13a' }, pillar: { label: '支柱', color: '#7b6bd6' },
    support: { label: '支撑', color: '#3d9a8b' }, accent: { label: '点缀', color: '#8796a8' },
  },
  tierList: ['core', 'pillar', 'support', 'accent'],
  linkKinds: { support: '支撑', conflict: '冲突', echo: '呼应' },
  scopes: {
    auto: { label: '自动判断', color: '#8796a8' }, story: { label: '故事', color: '#d97757' },
    world: { label: '故事世界', color: '#3d9a8b' }, both: { label: '两者皆是', color: '#7b6bd6' },
  },
  scopeList: ['auto', 'story', 'world', 'both'],
  sources: { original: '原创', excerpt: '作品片段', image: '图片/截图', other: '其他' },
  life: { alive: '在世', dead: '已故', missing: '失踪', unknown: '未知' },
  alignments: ['守序善良', '中立善良', '混乱善良', '守序中立', '绝对中立', '混乱中立', '守序邪恶', '中立邪恶', '混乱邪恶'],
  relationKinds: {
    ally: { label: '盟友', color: '#3d9a8b' }, enemy: { label: '敌对', color: '#d16657' },
    family: { label: '亲属', color: '#c08a3e' }, love: { label: '爱慕', color: '#d1668a' },
    rival: { label: '对手', color: '#7b6bd6' }, mentor: { label: '师承', color: '#5e93c9' },
    other: { label: '其他', color: '#8796a8' },
  },
  relationList: ['ally', 'enemy', 'family', 'love', 'rival', 'mentor', 'other'],
  regionKinds: {
    continent: '大陆/大洲', country: '国家', province: '省/州', city: '城市', district: '区/街区',
    street: '街道', landmark: '地标', floor: '楼层/房间', nature: '自然地理',
  },
  regionOrder: ['continent', 'country', 'province', 'city', 'district', 'street', 'landmark', 'floor', 'nature'],
  natureTypes: { forest: '森林', desert: '沙漠/荒原', sea: '海洋/湖泊', mountain: '山脉', wetland: '沼泽', other: '其他' },
  regionPalette: ['#3d9a8b', '#5b83c9', '#8a6fd1', '#c56d8e', '#c2903f', '#6a9b55', '#b96a52', '#6f8299'],
  loreCategories: ['植物', '动物', '势力', '文化', '规则', '历史', '地理', '道路', '总纲', '细节', '其他'],
  loreCategoryMeta: {
    '植物': { short: '植', color: '#5f9b58' }, '动物': { short: '兽', color: '#b7793f' },
    '势力': { short: '势', color: '#8a6fd1' }, '文化': { short: '文', color: '#c56d8e' },
    '规则': { short: '规', color: '#4c7f6b' }, '历史': { short: '史', color: '#6f8299' },
    '地理': { short: '地', color: '#3d9a8b' }, '道路': { short: '路', color: '#8b7a63' },
    '总纲': { short: '纲', color: '#5e93c9' }, '细节': { short: '细', color: '#8796a8' }, '其他': { short: '他', color: '#8796a8' },
  },
  layerKinds: {
    ground: { label: '地表', color: '#5b83c9' }, underground: { label: '地下', color: '#6b5bd6' },
    sky: { label: '天空/浮空', color: '#5e93c9' }, interior: { label: '室内/楼层', color: '#c2903f' }, custom: { label: '自定义', color: '#8796a8' },
  },
  layerKindList: ['ground', 'underground', 'sky', 'interior', 'custom'],
  defaultLayerId: 'layer-surface',
  routeKinds: {
    road: { label: '道路', color: '#8b7a63' }, water: { label: '水路', color: '#3f7fb5' }, air: { label: '航路', color: '#5e93c9' },
    tunnel: { label: '地道', color: '#7b6bd6' }, secret: { label: '密道 / 隐蔽通道', color: '#d97757' }, other: { label: '其他', color: '#8796a8' },
  },
  routeKindList: ['road', 'water', 'air', 'tunnel', 'secret', 'other'],
  seriesKinds: {
    main: { label: '主线系列', color: '#3b6ea5' }, pov: { label: 'POV 视角系列', color: '#7b6bd6' },
    side: { label: '支线系列', color: '#3d9a8b' }, prequel: { label: '前传/外传', color: '#c2903f' }, other: { label: '其他', color: '#8796a8' },
  },
  seriesKindList: ['main', 'pov', 'side', 'prequel', 'other'],
  reliability: { exact: '精确', approx: '约略', fuzzy: '模糊', unreliable: '不可靠叙述' },
  reliabilityList: ['exact', 'approx', 'fuzzy', 'unreliable'],
  beats: [
    '扰动事件 Monkey Wrench', '进入奇异世界 Enter Bizarre World', '巨大成功 Grounded Success',
    '全力以赴 All In', '巨大失败 Vanity Fair', '重返初心 Soft Box Revisited', '最终对决 Final Showdown',
  ],
  camouflage: [
    { key: 'names', label: '替换人名', hint: '不复用原人物姓名，生成新的名字。' },
    { key: 'places', label: '替换地名', hint: '改换地点、机构、街道等专名。' },
    { key: 'concepts', label: '概念换壳', hint: '保留概念功能，换掉标志性名词与组合。' },
    { key: 'description', label: '重写描述', hint: '只迁移情绪与结构，不复用原句和段落。' },
    { key: 'transposition', label: '时代/场景移植', hint: '把素材平移到另一种时代或语境。' },
    { key: 'recombination', label: '角色重组', hint: '交换角色职能、立场或阵营。' },
  ],
  effectTypes: { move: '移动区域', life: '生死状态', relation: '建立/变更关系', relationRemove: '解除关系', region: '区域状态', tag: '增删标签' },
  lifeList: ['alive', 'dead', 'missing', 'unknown'],
  tiers_color: { core: '#e0a13a', pillar: '#7b6bd6', support: '#3d9a8b', accent: '#8796a8' },
  severities: { high: '高', medium: '中', low: '低' },
}

const AppContext = React.createContext(null)
const useApp = () => React.useContext(AppContext)

const API_BASE = (() => {
  try { return new URL('world-loom/api', document.baseURI).pathname } catch { return '/world-loom/api' }
})()
const ASSET_BASE = (() => {
  try { return new URL('world-loom/asset/', document.baseURI).pathname } catch { return '/world-loom/asset/' }
})()

function loomEngine(){
 try{return JSON.parse(localStorage.getItem('loom-active-engine'))||null}catch{return null}
}
async function api(action, payload, opts = {}) {
  if(['ai.reviewChapter','ai.reviseChapter','ai.pipelineChapter','ai.generateBrief','ai.chat','ai.finalize','style.generateGuide'].includes(action)){
    const engine=loomEngine()||{model:'default',depth:'均衡'}
    if(engine.model?.startsWith('profile:')){
      const p=(await api('model.catalog',{})).profiles.find(x=>x.id===engine.model)
      if(!p)throw Error('连接已移除，请重新选择模型')
      if(['api','codex'].includes(p.kind)&&!window.confirm('向 '+(p.url||p.label)+' 发送本次任务所需章节与资料，可能产生费用。继续？'))throw Error('取消发送')
    }
    if(engine.model==='codex'&&!window.confirm('将所需章节与资料发送到 Codex CLI 处理？'))throw Error('取消发送')
    payload={...payload,engine}
  }
  let res
  try {
    res = await fetch(API_BASE, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action, payload: payload || {} }), signal: opts.signal,
    })
  } catch (err) {
    if (err && err.name === 'AbortError') throw err
    throw new Error('连接织境本地服务失败，请确认插件已启用后刷新页面。')
  }
  let data = null
  try { data = await res.json() } catch {}
  if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || `请求失败（HTTP ${res.status}）`)
  return data
}

const assetUrl = (assetId) => `${ASSET_BASE}${encodeURIComponent(assetId)}`
const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
const cls = (...parts) => parts.flat().filter(Boolean).join(' ')
const rawText = (insp) => ((insp && insp.processedText && insp.processedText.trim()) || (insp && insp.text) || '').trim()
const cleanText = (v) => (v == null ? '' : String(v))
const excerpt = (text, n = 90) => {
  const s = cleanText(text).replace(/\s+/g, ' ').trim()
  return s.length > n ? `${s.slice(0, n)}…` : s
}
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const numOrNull = (v) => {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
const fmtTime = (t, unit = '年') => (t === null || t === undefined ? '' : `${t} ${unit}`)
const regionOf = (world, id) => (world.regions || []).find((r) => r.id === id) || null
const regionLabel = (world, id) => { const r = regionOf(world, id); return r ? r.name : '未归属' }
const charOf = (world, id) => (world.characters || []).find((c) => c.id === id) || null
const inspOf = (world, id) => (world.inspirations || []).find((i) => i.id === id) || null
const storyOf = (world, id) => (world.stories || []).find((s) => s.id === id) || null
const seriesOf = (world, id) => (world.series || []).find((s) => s.id === id) || null
const chapterOf = (world, id) => (world.chapters || []).find((c) => c.id === id) || null
const layerOf = (world, id) => (world.layers || []).find((l) => l.id === id) || null
const layerName = (world, id) => { const l = layerOf(world, id); return l ? l.name : '地表' }
const routeOf = (world, id) => (world.routes || []).find((r) => r.id === id) || null
const num = (v, fallback = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fallback }

function fuzzyScore(query, text) {
  const q = cleanText(query).toLowerCase().replace(/\s+/g, '')
  if (!q) return 1
  const t = cleanText(text).toLowerCase()
  if (!t) return 0
  const idx = t.indexOf(q)
  if (idx >= 0) return 110 - Math.min(30, Math.floor(idx / 8))
  let qi = 0; let streak = 0; let best = 0; let last = -2; let gaps = 0
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] === q[qi]) {
      qi += 1; streak += 1; best = Math.max(best, streak)
      if (last >= 0 && i - last > 3) gaps += 1
      last = i
    } else streak = 0
  }
  if (qi < q.length) return 0
  const coverage = qi / q.length
  return Math.round(coverage * 50 + best * 6 + Math.max(0, 18 - gaps * 4))
}

function parseNumField(v) {
  if (v === '' || v === null || v === undefined) return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function effectiveChapterTimes(series, chapters = []) {
  const list = (chapters || []).filter((c) => c.seriesId === series.id).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0) || String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  const tl = series.timeline || {}
  const start = numOrNull(tl.start) ?? 0
  const gapNum = numOrNull(tl.gap)
  const gap = gapNum !== null && gapNum > 0 ? gapNum : 1
  let cursor = start
  return list.map((ch, i) => {
    const tf = numOrNull(ch.time && ch.time.from); const tt = numOrNull(ch.time && ch.time.to)
    let from; let to; let source
    if (tf !== null || tt !== null) {
      from = tf !== null ? tf : tt; to = tt !== null ? tt : from
      if (to < from) { const tmp = from; from = to; to = tmp }
      source = 'set'
    } else { from = cursor + (i === 0 ? 0 : gap); to = from; source = 'fuzzy' }
    const reliability = T.reliability[ch.time && ch.time.reliability] ? ch.time.reliability : (source === 'fuzzy' ? 'fuzzy' : 'approx')
    const out = { chapterId: ch.id, order: Number(ch.order) || i, title: ch.title || '未命名章节', from, to, source, reliability, label: (ch.time && ch.time.label) || '', note: (ch.time && ch.time.note) || '', chapter: ch }
    cursor = to
    return out
  })
}

function seriesTimeline(world, seriesId) {
  const series = seriesOf(world, seriesId)
  if (!series) return null
  const chapterTimes = effectiveChapterTimes(series, world.chapters)
  const start = numOrNull(series.timeline && series.timeline.start) ?? 0
  const coords = chapterTimes.flatMap((c) => [c.from, c.to])
  const min = coords.length ? Math.min(start, ...coords) : start
  const rawMax = coords.length ? Math.max(...coords) : start
  return {
    seriesId: series.id, unit: (series.timeline && series.timeline.unit) || (world.time && world.time.unit) || '年',
    start, min, max: rawMax > min ? rawMax : min + 1, chapterTimes,
    fuzzyCount: chapterTimes.filter((c) => c.source === 'fuzzy').length, note: (series.timeline && series.timeline.note) || '',
  }
}

function timeRange(world, seriesId) {
  const unit = (world.time && world.time.unit) || '年'
  if (seriesId) {
    const tl = seriesTimeline(world, seriesId)
    if (tl) return { min: tl.min, max: tl.max, unit: tl.unit }
  }
  const min = numOrNull(world.time && world.time.min) ?? 0
  const max = numOrNull(world.time && world.time.max) ?? 100
  return { min, max: Math.max(min, max), unit }
}

function isActiveAt(insp, t) {
  const from = insp.time && insp.time.from; const to = insp.time && insp.time.to
  if (from !== null && from !== undefined && t < from) return false
  if (to !== null && to !== undefined && t > to) return false
  return true
}

function rangeStatusAt(from, to, t) {
  if (t < from) return 'future'
  if (t > (to !== null && to !== undefined ? to : from)) return 'past'
  return 'active'
}
function formatTimeNumber(n, unit = '年') {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return ''
  const v = Math.round(Number(n) * 100) / 100
  return `${v} ${unit}`
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type || '')) { reject(new Error('请选择图片文件。')); return }
    if (file.size > 20 * 1024 * 1024) { reject(new Error('图片超过 20MB，请先压缩或裁剪。')); return }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片失败。'))
    reader.onload = () => {
      const original = String(reader.result || '')
      if (file.size <= 650 * 1024) { resolve(original); return }
      const img = new Image()
      img.onload = () => {
        try {
          const maxSide = 1600
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
          const cw = Math.max(1, Math.round(img.width * scale)); const ch = Math.max(1, Math.round(img.height * scale))
          const canvas = document.createElement('canvas'); canvas.width = cw; canvas.height = ch
          const c = canvas.getContext('2d')
          c.drawImage(img, 0, 0, cw, ch)
          resolve(canvas.toDataURL('image/webp', 0.86))
        } catch { resolve(original) }
      }
      img.onerror = () => resolve(original)
      img.src = original
    }
    reader.readAsDataURL(file)
  })
}

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem('world-loom.prefs') || '{}') || {} } catch { return {} }
}
function savePrefs(patch) {
  try { localStorage.setItem('world-loom.prefs', JSON.stringify({ ...loadPrefs(), ...patch })) } catch {}
}

function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}


const ICON_PATHS = {
  plus: ['M12 5v14', 'M5 12h14'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35'],
  star: ['m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v5', 'M14 11v5'],
  edit: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  map: ['m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z', 'M9 3v15', 'M15 6v15'],
  people: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  sparkles: ['m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z', 'M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z'],
  book: ['M4 19.5A2.5 2.5 0 0 1 6.5 17H20', 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z'],
  inbox: ['M22 12h-6l-2 3h-4l-2-3H2', 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z'],
  anchor: ['M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M12 8v14', 'M5 12H2a10 10 0 0 0 20 0h-3'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  check: ['M20 6 9 17l-5-5'],
  alert: ['M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z', 'M12 9v4', 'M12 17h.01'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 16v-4', 'M12 8h.01'],
  layers: ['m12 2 10 5-10 5L2 7l10-5Z', 'm2 17 10 5 10-5', 'm2 12 10 5 10-5'],
  link: ['M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7', 'M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'],
  image: ['M3 5h18v14H3z', 'M3 16l5-5 4 4 3-3 6 6', 'M9 10h.01'],
  upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  zoomIn: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35', 'M8 11h6', 'M11 8v6'],
  zoomOut: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z', 'm21 21-4.35-4.35', 'M8 11h6'],
  fit: ['M8 3H5a2 2 0 0 0-2 2v3', 'M21 8V5a2 2 0 0 0-2-2h-3', 'M3 16v3a2 2 0 0 0 2 2h3', 'M16 21h3a2 2 0 0 0 2-2v-3'],
  play: ['m7 4 13 8-13 8V4Z'],
  pause: ['M7 4h4v16H7z', 'M13 4h4v16h-4z'],
  filter: ['M22 3H2l8 9.46V19l4 2v-8.54L22 3Z'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  compass: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'm16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z'],
  target: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z'],
  refresh: ['M21 12a9 9 0 1 1-2.64-6.36', 'M21 3v6h-6'],
  arrowRight: ['M5 12h14', 'm13 6 6 6-6 6'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  drag: ['M9 5h.01', 'M15 5h.01', 'M9 12h.01', 'M15 12h.01', 'M9 19h.01', 'M15 19h.01'],
  flag: ['M4 22V4', 'M4 4h12l-2 4 2 4H4'],
  eye: ['M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  shuffle: ['M16 3h5v5', 'M4 20 21 3', 'M21 16v5h-5', 'M15 15l6 6', 'M4 4l5 5'],
  undo: ['M9 14 4 9l5-5', 'M4 9h10a6 6 0 0 1 0 12h-3'],
  redo: ['m15 14 5-5-5-5', 'M20 9H10a6 6 0 0 0 0 12h3'],
  save: ['M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z', 'M17 21v-8H7v8', 'M7 3v5h8'],
  help: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4', 'M12 17h.01'],
  keyboard: ['M2 6h20v12H2z', 'M6 10h.01', 'M10 10h.01', 'M14 10h.01', 'M18 10h.01', 'M6 14h12'],
  route: ['M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M6 13V9a4 4 0 0 1 4-4h5'],
  panelLeft: ['M3 5h18v14H3z', 'M9 5v14'],
  chevronsUpDown: ['m7 15 5 5 5-5', 'm7 9 5-5 5 5'],
}

function Icon({ name, size = 16, fill = false, className = '' }) {
  const paths = ICON_PATHS[name] || ICON_PATHS.info
  return h('svg', {
    className: cls('wl-icon', className), width: size, height: size, viewBox: '0 0 24 24',
    fill: fill ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 1.8,
    strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
  }, paths.map((d, i) => h('path', { key: i, d })))
}

function LoomMark({ size = 22 }) {
  return h('svg', { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': true },
    h('path', { d: 'M5 20c4-7 8 7 12 0s7 3 10-3', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }),
    h('path', { d: 'M5 12c4-7 8 7 12 0s7 3 10-3', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', opacity: 0.45 }),
    h('circle', { cx: 16, cy: 7.5, r: 2, fill: 'currentColor' }),
    h('path', { d: 'M16 11v13', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', opacity: 0.75 }),
    h('path', { d: 'M11 24h10', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' })
  )
}

/* ---------- v3 chronology helpers: year buckets + event sequence ---------- */
function eventBucketOf(e) { return Math.floor(Number(e && e.at) || 0) }
function eventSeqOf(e, i = 0) { const n = Number(e && e.seq); return Number.isFinite(n) ? n : i }
function sortEventsChronologically(events) {
  return (events || []).map((e, i) => ({ e, i, bucket: eventBucketOf(e), seq: eventSeqOf(e, i) }))
    .sort((a, b) => a.bucket - b.bucket || a.seq - b.seq || (Number(a.e.at) || 0) - (Number(b.e.at) || 0) || a.i - b.i)
    .map((x) => x.e)
}
function eventBucketsOf(events) {
  const map = new Map()
  for (const e of sortEventsChronologically(events)) {
    const b = eventBucketOf(e)
    if (!map.has(b)) map.set(b, [])
    map.get(b).push(e)
  }
  return [...map.entries()].map(([bucket, evs]) => ({ bucket, events: evs, count: evs.length }))
}

/* ---------- v3 custom categories: derive selectable types/categories from data, with deterministic fallback colors ---------- */
function hashColorFor(text, fallback = '#8796a8') {
  let h = 0; const s = String(text || '')
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0
  const palette = (T && T.regionPalette) || []
  return palette.length ? palette[h % palette.length] : fallback
}
function typeMetaFor(type, world) {
  if (T.types && T.types[type]) return T.types[type]
  const name = String(type || '概念')
  return { label: name, short: name.slice(0, 1), color: hashColorFor(name) }
}
function typeListFor(world) {
  const set = new Set(T.typeList)
  for (const i of (world && world.inspirations) || []) if (i.type) set.add(i.type)
  return [...set]
}
function loreMetaFor(cat) {
  if (T.loreCategoryMeta && T.loreCategoryMeta[cat]) return T.loreCategoryMeta[cat]
  const name = String(cat || '其他')
  return { label: name, short: name.slice(0, 1), color: hashColorFor(name) }
}
function loreCategoriesFor(world) {
  const set = new Set(T.loreCategories)
  for (const l of (world && world.lore) || []) if (l.category) set.add(l.category)
  return [...set]
}


/* ---- 01-ui.js ---- */
/* Reusable controls for the plugin's pages. All colors come from theme tokens. */

function Btn({ variant = 'default', size = 'md', icon, iconRight, children, className = '', type = 'button', ...rest }) {
  return h('button', { type, className: cls('wl-btn', `wl-btn-${variant}`, `wl-btn-${size}`, !children && 'wl-btn-icononly', className), ...rest },
    icon ? h(Icon, { name: icon, size: size === 'sm' ? 14 : size === 'xs' ? 12 : 16 }) : null,
    children ? h('span', { className: 'wl-btn-label' }, children) : null,
    iconRight ? h(Icon, { name: iconRight, size: 14 }) : null)
}

function IconBtn({ icon, label, active, size = 16, className = '', ...rest }) {
  return h('button', { type: 'button', className: cls('wl-iconbtn', active && 'is-active', className), title: label, 'aria-label': label, ...rest }, h(Icon, { name: icon, size }))
}

function Chip({ color, children, active, onClick, dim, title, className = '', style }) {
  const Comp = onClick ? 'button' : 'span'
  const props = { className: cls('wl-chip', active && 'is-active', dim && 'is-dim', onClick && 'is-clickable', className), title, style: { ...(color ? { '--chip-color': color } : {}), ...(style || {}) } }
  if (onClick) props.type = 'button'; if (onClick) props.onClick = onClick; if (onClick) props['aria-pressed'] = !!active
  return h(Comp, props, color ? h('span', { className: 'wl-chip-dot' }) : null, h('span', { className: 'wl-chip-text' }, children))
}

function Toggle({ checked, onChange, label, hint, disabled, small }) {
  const flip = () => { if (!disabled) onChange(!checked) }
  return h('div', { className: cls('wl-toggle-row', disabled && 'is-disabled', small && 'is-small') },
    h('button', {
      type: 'button', role: 'switch', 'aria-checked': !!checked, disabled,
      className: cls('wl-toggle', checked && 'is-on'),
      onClick: flip,
    }, h('span', { className: 'wl-toggle-knob' })),
    (label || hint) ? h('span', { className: 'wl-toggle-copy', onClick: flip },
      label ? h('span', { className: 'wl-toggle-label' }, label) : null,
      hint ? h('span', { className: 'wl-toggle-hint' }, hint) : null) : null)
}

function Field({ label, hint, required, children, className = '', error }) {
  return h('label', { className: cls('wl-field', className) },
    label ? h('span', { className: 'wl-field-label' }, label, required ? h('span', { className: 'wl-req' }, ' *') : null) : null,
    children,
    hint ? h('span', { className: 'wl-field-hint' }, hint) : null,
    error ? h('span', { className: 'wl-field-error' }, error) : null)
}

const WL_MODAL_STACK = []

function useDirtyBaseline(value) {
  const baseline = useRef(undefined)
  if (baseline.current === undefined) baseline.current = JSON.stringify(value)
  return baseline.current !== JSON.stringify(value)
}

function Modal({ title, subtitle, icon, onClose, children, footer, size = 'md', bodyClass = '', dirty = false }) {
  const app = useApp()
  const ref = useRef(null)
  const idRef = useRef(Symbol('wl-modal'))
  const closeRef = useRef(null)
  const attemptClose = () => {
    if (dirty && app && app.confirm) {
      app.confirm({
        title: '放弃未保存的修改？', message: '这个窗口里还有没保存的内容，关闭后会丢失。', danger: true, confirmLabel: '放弃修改', cancelLabel: '继续编辑',
        onConfirm: () => { if (onClose) onClose() },
      })
    } else if (onClose) onClose()
  }
  closeRef.current = attemptClose
  useEffect(() => {
    const id = idRef.current
    WL_MODAL_STACK.push(id)
    return () => {
      const idx = WL_MODAL_STACK.lastIndexOf(id)
      if (idx >= 0) WL_MODAL_STACK.splice(idx, 1)
    }
  }, [])
  useEffect(() => {
    const prev = document.activeElement
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      // Only the topmost modal reacts, so Esc in a confirm dialog never closes
      // the editor sitting underneath it.
      if (WL_MODAL_STACK[WL_MODAL_STACK.length - 1] !== idRef.current) return
      e.stopPropagation(); e.preventDefault()
      if (closeRef.current) closeRef.current()
    }
    document.addEventListener('keydown', onKey, true)
    const t = setTimeout(() => {
      const el = ref.current
      if (!el) return
      const focusable = el.querySelector('input:not([type=hidden]), textarea, select, button:not(.wl-modal-close)')
      if (focusable) { try { focusable.focus({ preventScroll: true }) } catch {} }
    }, 30)
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey, true); if (prev && prev.focus) { try { prev.focus() } catch {} } }
  }, [])
  return h('div', { className: 'wl-modal-backdrop', onMouseDown: (e) => { if (e.target === e.currentTarget && closeRef.current) closeRef.current() } },
    h('div', { className: cls('wl-modal', `wl-modal-${size}`), role: 'dialog', 'aria-modal': 'true', ref, 'aria-label': title },
      h('div', { className: 'wl-modal-head' },
        icon ? h('span', { className: 'wl-modal-icon' }, h(Icon, { name: icon, size: 18 })) : null,
        h('div', { className: 'wl-modal-titles' },
          h('h3', { className: 'wl-modal-title' }, title),
          subtitle ? h('p', { className: 'wl-modal-sub' }, subtitle) : null),
        h('button', { type: 'button', className: 'wl-iconbtn wl-modal-close', 'aria-label': '关闭', title: '关闭 (Esc)', onClick: () => closeRef.current && closeRef.current() }, h(Icon, { name: 'close', size: 18 }))),
      h('div', { className: cls('wl-modal-body', bodyClass) }, children),
      footer ? h('div', { className: 'wl-modal-foot' }, footer) : null))
}

function ConfirmModal({ config, onClose }) {
  if (!config) return null
  return h(Modal, {
    title: config.title || '请确认', subtitle: config.message, icon: config.danger ? 'alert' : 'info', size: 'sm', onClose,
    footer: [
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose }, config.cancelLabel || '取消'),
      h(Btn, { key: 'ok', variant: config.danger ? 'danger' : 'primary', onClick: () => { onClose(); config.onConfirm && config.onConfirm() } }, config.confirmLabel || '确认'),
    ],
  })
}

function ChoiceModal({ title, message, icon, options = [], onClose }) {
  return h(Modal, {
    title: title || '请选择', subtitle: message, icon: icon || 'info', size: 'sm', onClose,
    footer: options.map((o, i) => h(Btn, { key: o.key || i, variant: o.variant || 'ghost', onClick: () => { onClose(); if (o.onClick) o.onClick() } }, o.label)),
  })
}

function Tabs({ tabs, value, onChange, className = '' }) {
  return h('div', { className: cls('wl-tabs', className), role: 'tablist' },
    tabs.map((tab) => h('button', {
      key: tab.id, type: 'button', role: 'tab', 'aria-selected': value === tab.id,
      className: cls('wl-tab', value === tab.id && 'is-active'), onClick: () => onChange(tab.id),
    }, tab.icon ? h(Icon, { name: tab.icon, size: 14 }) : null, h('span', null, tab.label), tab.count !== undefined ? h('span', { className: 'wl-tab-count' }, tab.count) : null)))
}

function Segmented({ options, value, onChange, size = 'md' }) {
  return h('div', { className: cls('wl-segmented', `wl-segmented-${size}`), role: 'group' },
    options.map((o) => h('button', {
      key: o.value, type: 'button', className: cls('wl-seg', value === o.value && 'is-active'),
      onClick: () => onChange(o.value), title: o.title || undefined, 'aria-pressed': value === o.value,
    }, o.icon ? h(Icon, { name: o.icon, size: 13 }) : null, o.label)))
}

function EmptyState({ icon = 'sparkles', title, desc, action, compact }) {
  return h('div', { className: cls('wl-empty', compact && 'is-compact') },
    h('div', { className: 'wl-empty-icon' }, h(Icon, { name: icon, size: compact ? 20 : 26 })),
    h('div', { className: 'wl-empty-title' }, title),
    desc ? h('div', { className: 'wl-empty-desc' }, desc) : null,
    action ? h('div', { className: 'wl-empty-action' }, action) : null)
}

function TagInput({ value = [], onChange, placeholder = '输入后按回车添加' }) {
  const [text, setText] = useState('')
  const add = () => {
    const t = text.trim().replace(/[,，]/g, '')
    if (!t) return
    if (!value.includes(t)) onChange([...value, t])
    setText('')
  }
  return h('div', { className: 'wl-taginput' },
    value.map((tag, i) => h('span', { key: `${tag}-${i}`, className: 'wl-tag' }, tag, h('button', { type: 'button', 'aria-label': `移除 ${tag}`, onClick: () => onChange(value.filter((x, ix) => ix !== i)) }, h(Icon, { name: 'close', size: 10 })))),
    h('input', {
      className: 'wl-taginput-input', value: text, placeholder: value.length ? '继续添加…' : placeholder,
      onChange: (e) => setText(e.target.value),
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ',' || e.key === '，') { e.preventDefault(); e.stopPropagation(); add() }
        else if (e.key === 'Backspace' && !text && value.length) { onChange(value.slice(0, -1)) }
      },
      onBlur: add,
    }))
}

function CheckList({ options, value = [], onChange, searchable = true, height = 200, emptyText = '暂无可选项', single = false }) {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return options
    return options.filter((o) => `${o.label} ${o.desc || ''} ${(o.keywords || []).join(' ')}`.toLowerCase().includes(query))
  }, [options, q])
  const toggle = (id) => {
    if (single) { onChange([id]); return }
    onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id])
  }
  return h('div', { className: 'wl-checklist' },
    searchable && options.length > 5 ? h('div', { className: 'wl-checklist-search' },
      h(Icon, { name: 'search', size: 13 }),
      h('input', { className: 'wl-input wl-input-sm', placeholder: '筛选…', value: q, onChange: (e) => setQ(e.target.value) })) : null,
    h('div', { className: 'wl-checklist-list', style: { maxHeight: height } },
      filtered.length ? filtered.map((o) => h('button', {
        key: o.id, type: 'button', className: cls('wl-checklist-item', value.includes(o.id) && 'is-checked'),
        onClick: () => toggle(o.id), 'aria-pressed': value.includes(o.id),
      },
        h('span', { className: 'wl-checkbox' }, value.includes(o.id) ? h(Icon, { name: 'check', size: 11 }) : null),
        o.color ? h('span', { className: 'wl-dot', style: { background: o.color } }) : null,
        h('span', { className: 'wl-checklist-label' }, o.label),
        o.badge ? h('span', { className: 'wl-checklist-badge' }, o.badge) : null,
      )) : h('div', { className: 'wl-checklist-empty' }, emptyText)),
  )
}

function CopyBtn({ text, label = '复制', size = 'sm', variant = 'ghost' }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text || '') } catch {
      const ta = document.createElement('textarea'); ta.value = text || ''; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy') } catch {} ta.remove()
    }
    setDone(true); setTimeout(() => setDone(false), 1600)
  }
  return h(Btn, { size, variant, icon: done ? 'check' : 'link', onClick: copy }, done ? '已复制' : label)
}

function ToastStack({ toasts, onDismiss }) {
  return h('div', { className: 'wl-toasts', 'aria-live': 'polite' },
    toasts.map((t) => h('div', { key: t.id, className: cls('wl-toast', `is-${t.kind || 'info'}`) },
      h(Icon, { name: t.kind === 'error' ? 'alert' : t.kind === 'success' ? 'check' : 'info', size: 15 }),
      h('span', { className: 'wl-toast-text' }, t.message),
      h('button', { type: 'button', className: 'wl-toast-close', 'aria-label': '关闭提示', onClick: () => onDismiss(t.id) }, h(Icon, { name: 'close', size: 13 })))))
}

function InlineEmpty({ children }) {
  return h('div', { className: 'wl-inline-empty' }, children)
}

function Stat({ label, value, color, hint }) {
  return h('div', { className: 'wl-stat' },
    h('div', { className: 'wl-stat-value', style: color ? { color } : undefined }, value),
    h('div', { className: 'wl-stat-label' }, label),
    hint ? h('div', { className: 'wl-stat-hint' }, hint) : null)
}

function SectionHead({ title, sub, actions, icon }) {
  return h('div', { className: 'wl-section-head' },
    h('div', { className: 'wl-section-titles' },
      h('h3', { className: 'wl-section-title' }, icon ? h(Icon, { name: icon, size: 15 }) : null, title),
      sub ? h('p', { className: 'wl-section-sub' }, sub) : null),
    actions ? h('div', { className: 'wl-section-actions' }, actions) : null)
}

function LoadingBlock({ label = '加载中…' }) {
  return h('div', { className: 'wl-loading' }, h('span', { className: 'wl-spinner' }), h('span', null, label))
}

/* ---- 01b-icons.js ---- */
/* Pixel icon system built on the bundled MIT-licensed icon set (assets/icons), plus world-level custom icons. */

function sanitizeIconSvgClient(svg) {
  return String(svg || '')
    .replace(/<\s*(script|foreignObject|iframe|object|embed)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
}

function customIconsOf(world) {
  return (world && Array.isArray(world.customIcons) ? world.customIcons : []).map((c, i) => ({
    id: c.id || `custom-${i}`, name: c.name || '自定义图标', keywords: Array.isArray(c.keywords) ? c.keywords : (c.keywords ? String(c.keywords).split(/[,，、\s]+/).filter(Boolean) : []),
    groups: Array.isArray(c.groups) ? c.groups : (c.group ? [c.group] : ['content']), accent: c.accent || '#8a95a8',
    svg: c.svg ? sanitizeIconSvgClient(c.svg) : '', dataUrl: c.dataUrl || '', custom: true,
  }))
}
function builtinIconCatalog() {
  return (WL_ICON_META || []).map((m) => ({ ...m, svg: WL_ICON_SVGS ? WL_ICON_SVGS[m.id] : '', custom: false }))
}
function iconCatalog(world) { return [...builtinIconCatalog(), ...customIconsOf(world)] }
function findIconEntry(world, id) {
  if (!id) return null
  if (WL_ICON_SVGS && WL_ICON_SVGS[id]) {
    const meta = (WL_ICON_META || []).find((m) => m.id === id) || { id, name: id, accent: '#8a95a8', keywords: [], groups: [] }
    return { ...meta, svg: WL_ICON_SVGS[id], custom: false }
  }
  return customIconsOf(world).find((c) => c.id === id) || null
}
function autoIconFor(world, kind, item = {}) {
  const rules = WL_ICON_RULES || {}; const cat = rules.categoryIcons || {}
  let id = null
  if (kind === 'inspiration') id = cat.inspirationType && cat.inspirationType[item.type]
  else if (kind === 'lore') id = cat.loreCategory && cat.loreCategory[item.category]
  else if (kind === 'region') id = item.kind === 'nature' ? (cat.natureType && cat.natureType[item.natureType]) : (cat.regionKind && cat.regionKind[item.kind])
  else if (kind === 'layer') id = cat.layerKind && cat.layerKind[item.kind]
  else if (kind === 'route') id = cat.routeKind && cat.routeKind[item.kind]
  else if (kind === 'event') id = 'event'
  else if (kind === 'chapter') id = 'book'
  else if (kind === 'series') id = ({ main: 'castle', pov: 'character', side: 'plot', prequel: 'history', other: 'book' })[item.kind] || 'book'
  else if (kind === 'accessory') id = 'crown'
  if (id && findIconEntry(world, id)) return id
  // Unknown category/type: scan icon names + keywords (longest match wins; custom icons included).
  const text = [item.name, item.title, item.category, item.type, item.kind, item.natureType, ...(Array.isArray(item.tags) ? item.tags : [])].filter(Boolean).join(' ').toLowerCase()
  let best = null; let bestLen = 0
  for (const icon of iconCatalog(world)) {
    for (const kw of (icon.keywords || [])) {
      const k = String(kw).toLowerCase().trim(); if (k.length < 2 || !text.includes(k)) continue
      if (k.length > bestLen) { best = icon.id; bestLen = k.length }
    }
    const name = String(icon.name || '').toLowerCase()
    if (name.length >= 2 && text.includes(name) && name.length > bestLen) { best = icon.id; bestLen = name.length }
  }
  if (best) return best
  const fb = kind === 'inspiration' ? rules.fallbacks?.inspirationType : kind === 'lore' ? rules.fallbacks?.loreCategory
    : kind === 'region' ? (item.kind === 'nature' ? rules.fallbacks?.natureType : rules.fallbacks?.regionKind)
      : kind === 'layer' ? rules.fallbacks?.layerKind : kind === 'route' ? rules.fallbacks?.routeKind : null
  if (fb && findIconEntry(world, fb)) return fb
  return { event: 'event', chapter: 'book', series: 'book' }[kind] || 'other'
}
function resolveIcon(world, kind, item) {
  if (item && item.icon && findIconEntry(world, item.icon)) return item.icon
  return autoIconFor(world, kind, item || {})
}
function resolveAccessory(world, c) {
  if (!c) return ''
  if (c.accessory === '__none') return ''
  if (c.accessory && findIconEntry(world, c.accessory)) return c.accessory
  const rules = WL_ICON_RULES?.characterAccessory?.rules || []
  const fields = [c.title, c.faction, Array.isArray(c.tags) ? c.tags.join(' ') : c.tags, c.name].map((x) => String(x || '').toLowerCase())
  for (const field of fields) {
    if (!field) continue
    for (const rule of rules) {
      for (const kw of rule.keywords || []) if (field.includes(String(kw).toLowerCase())) return rule.accessory
    }
    for (const icon of customIconsOf(world)) {
      if (!(icon.groups || []).includes('accessory')) continue
      for (const kw of icon.keywords || []) if (String(kw) && field.includes(String(kw).toLowerCase())) return icon.id
    }
  }
  return ''
}


function IconTile({ world, iconId, size = 26, accent, title, className }) {
  const entry = findIconEntry(world, iconId)
  const color = accent || (entry && entry.accent) || '#8a95a8'
  return h('span', { className: cls('wl-icon-tile', className), style: { width: size, height: size, '--tile-accent': color }, title: title || (entry && entry.name) || undefined, 'aria-hidden': true },
    entry ? (entry.dataUrl ? h('img', { src: entry.dataUrl, alt: '', draggable: false, className: 'wl-icon-tile-img' }) : h('span', { className: 'wl-px-icon', style: { width: Math.max(10, size - 8), height: Math.max(10, size - 8), color }, dangerouslySetInnerHTML: { __html: entry.svg || '' } })) : null)
}

function AccessoryBadge({ world, character, size = 15 }) {
  const id = resolveAccessory(world, character)
  if (!id) return null
  return h('span', { className: 'wl-avatar-acc', title: `配饰：${(findIconEntry(world, id) || {}).name || id}` }, h(IconTile, { world, iconId: id, size }))
}

function IconPickerField({ world, value, onChange, autoId, groups, allowAuto = true, allowNone = false, label = '图标', hint }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const wanted = groups && groups.length ? groups : null
  const catalog = iconCatalog(world).filter((ic) => !wanted || (ic.groups || []).some((g) => wanted.includes(g)) || (wanted.includes('content') && (ic.groups || []).includes('content')))
  const needle = q.trim().toLowerCase()
  const shown = needle ? catalog.filter((ic) => [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(needle)) : catalog
  const none = value === '__none'
  const currentId = none ? '' : (value && findIconEntry(world, value) ? value : autoId)
  const current = findIconEntry(world, currentId)
  return h('div', { className: 'wl-icon-field' },
    h('div', { className: 'wl-icon-field-row' },
      h(IconTile, { world, iconId: currentId, size: 36 }),
      h('div', { className: 'wl-icon-field-copy' }, h('b', null, none ? '不佩戴配饰' : (current ? current.name : '未选图标')), h('span', { className: 'wl-tiny wl-dim' }, none ? '手动关闭：即使自动规则命中也不显示配饰' : (value ? '手动图标（覆盖自动关联）' : (autoId ? `自动关联：${(findIconEntry(world, autoId) || {}).name || autoId}` : '未设置自动图标')))),
      h('div', { className: 'wl-row', style: { gap: 4, flexWrap: 'wrap' } },
        allowAuto ? h(Btn, { size: 'xs', variant: value ? 'ghost' : 'soft', onClick: () => { onChange(''); setOpen(false) } }, value === '__none' ? '恢复自动' : '跟随分类') : null,
        allowNone && value !== '__none' ? h(Btn, { size: 'xs', variant: 'ghost', onClick: () => { onChange('__none'); setOpen(false) } }, '不佩戴') : null,
        h(Btn, { size: 'xs', variant: 'soft', icon: 'image', onClick: () => setOpen(!open) }, open ? '收起' : '选图标'))),
    open ? h('div', { className: 'wl-icon-picker' },
      h('input', { className: 'wl-input wl-input-sm', value: q, placeholder: '搜索图标名称或关键词，例如：植物 / 火焰 / 学者…', 'aria-label': '搜索图标', onChange: (e) => setQ(e.target.value) }),
      h('div', { className: 'wl-icon-grid' },
        shown.length === 0 ? h('div', { className: 'wl-tiny wl-dim', style: { padding: 8 } }, '没有匹配的图标。到项目菜单 →「图标库 / 生成同风格图标」导入或生成新图标。') :
          shown.slice(0, 240).map((ic) => h('button', {
            key: ic.id, type: 'button', title: `${ic.name}${ic.custom ? '（自定义）' : ''}\n${(ic.keywords || []).slice(0, 6).join(' / ')}`,
            className: cls('wl-icon-opt', currentId === ic.id && 'is-active'),
            onClick: () => { onChange(ic.id); setOpen(false); setQ('') },
          }, h(IconTile, { world, iconId: ic.id, size: 34 }), h('span', { className: 'wl-icon-opt-name' }, ic.name)))),
      h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 4 } }, `共 ${catalog.length} 个可选图标（内置 ${builtinIconCatalog().length} + 自定义 ${customIconsOf(world).length}）。更多图标：项目菜单 →「图标库 / 生成同风格图标」。`)) : null,
    hint ? h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 4 } }, hint) : null)
}

/* Map-friendly tile rendered inside an SVG <foreignObject>; pointerEvents none so the parent SVG shape handles clicks. */
function SvgIconTile({ world, iconId, x = -11, y = -11, size = 22, accent }) {
  return h('foreignObject', { x, y, width: size, height: size, style: { pointerEvents: 'none', overflow: 'visible' } },
    h('div', { xmlns: 'http://www.w3.org/1999/xhtml', style: { width: size, height: size } }, h(IconTile, { world, iconId, size, accent })))
}

/* ---- 01c-icon-library.js ---- */
/* "Generate more same-style icons" entry: copy a generation prompt, import SVG/PNG, manage custom icons. */

const ICON_GROUP_OPTIONS = [
  { id: 'content', label: '内容小类（食物/物品/自然物…）' },
  { id: 'lore', label: '世界设定' }, { id: 'inspiration', label: '灵感' }, { id: 'region', label: '区域' },
  { id: 'layer', label: '空间层级' }, { id: 'route', label: '道路' }, { id: 'accessory', label: '人物配饰' },
  { id: 'world', label: '世界/地点' }, { id: 'event', label: '事件' },
]

const ICON_GEN_PROMPT = '像素风游戏小图标，主题：<在这里替换主题，例如 发光蘑菇 / 王冠 / 传送门>。24×24 像素网格，1:1 正方形，透明背景，2–4 种扁平高饱和色，清晰像素轮廓，主体居中，四周留 10% 边距，无文字、无渐变、无写实阴影、无外框；复古 16-bit RPG 道具图标风格，与织境内置图标统一。外框（深色圆角方块 + 渐变细边框）由织境统一添加，不要画进图标里。'

function IconLibraryModal({ onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const custom = customIconsOf(world)
  const [name, setName] = useState('')
  const [keywords, setKeywords] = useState('')
  const [group, setGroup] = useState('content')
  const [svgText, setSvgText] = useState('')
  const [dataUrl, setDataUrl] = useState('')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [query, setQuery] = useState('')
  const fileRef = useRef(null)
  const reset = () => { setName(''); setKeywords(''); setGroup('content'); setSvgText(''); setDataUrl(''); setFileName(''); setError(''); if (fileRef.current) fileRef.current.value = '' }
  const onFile = async (file) => {
    if (!file) return
    setError(''); setFileName(file.name || '')
    try {
      const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '')
      if (isSvg) {
        if (file.size > 80000) { setError('SVG 文件太大了（建议 < 80KB，像素图标通常只有几 KB）。'); return }
        const text = await file.text()
        const clean = sanitizeIconSvgClient(text).trim()
        if (!/<svg[\s>]/i.test(clean)) { setError('这个文件看起来不是 SVG（缺少 <svg> 根元素）。'); return }
        if (clean.length > 60000) { setError('SVG 内容超过 60KB，请压缩后再导入。'); return }
        setSvgText(clean); setDataUrl('')
      } else if (/^image\/(png|jpeg|webp|gif)$/i.test(file.type)) {
        if (file.size > 3 * 1024 * 1024) { setError('图片太大了（最大 3MB）；建议先缩到 64–128px。'); return }
        const data = await new Promise((resolve, reject) => {
          const reader = new FileReader(); reader.onerror = () => reject(new Error('读取图片失败')); reader.onload = () => resolve(String(reader.result || '')); reader.readAsDataURL(file)
        })
        const img = await new Promise((resolve, reject) => { const im = new Image(); im.onload = () => resolve(im); im.onerror = () => reject(new Error('无法读取这张图片')); im.src = data })
        const size = 48; const canvas = document.createElement('canvas'); canvas.width = size; canvas.height = size
        const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('浏览器不支持 canvas，无法缩放图标')
        ctx.imageSmoothingEnabled = false
        const scale = Math.min(size / img.width, size / img.height); const w = Math.max(1, Math.round(img.width * scale)); const h = Math.max(1, Math.round(img.height * scale))
        ctx.drawImage(img, Math.floor((size - w) / 2), Math.floor((size - h) / 2), w, h)
        setDataUrl(canvas.toDataURL('image/png')); setSvgText('')
      } else { setError('只支持 SVG、PNG、JPG、WebP、GIF 图片。'); setFileName('') }
    } catch (err) { setError(err.message || '读取文件失败'); setFileName('') }
  }
  const previewWorld = (svgText || dataUrl) ? { ...world, customIcons: [...(world.customIcons || []), { id: '__preview__', name: '预览', svg: svgText, dataUrl, groups: [group], keywords: [], accent: '#9bd3ff' }] } : world
  const save = async () => {
    if (saving) return
    if (!name.trim()) { setError('给图标起一个名字，方便以后搜索和自动关联。'); return }
    if (!svgText && !dataUrl) { setError('先选择一个 SVG 或 PNG/JPG 图标文件（或复制上方提示词去生成一个）。'); return }
    setSaving(true); setError('')
    try {
      const res = await api('icon.save', { worldId: world.id, item: { name: name.trim(), keywords: keywords.split(/[,，、\s]+/).map((s) => s.trim()).filter(Boolean), groups: [group], svg: svgText || undefined, dataUrl: dataUrl || undefined } })
      applyResult(res); toast(`自定义图标「${res.item.name}」已保存；现在可在各类图标选择器里搜到它`, 'success'); reset()
    } catch (err) { setError(err.message || '保存图标失败') } finally { setSaving(false) }
  }
  const remove = (ic) => confirm({
    title: `删除自定义图标「${ic.name}」？`, message: '使用这个图标的区域/设定/事件会回退到自动关联图标；内置图标不受影响。', danger: true, confirmLabel: '删除图标',
    onConfirm: async () => { try { const res = await api('icon.delete', { worldId: world.id, id: ic.id }); applyResult(res); toast('自定义图标已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const shownBuiltin = builtinIconCatalog().filter((ic) => {
    const q = query.trim().toLowerCase(); if (!q) return true
    return [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(q)
  }).slice(0, 60)
  const shownCustom = custom.filter((ic) => {
    const q = query.trim().toLowerCase(); if (!q) return true
    return [ic.name, ic.id, ...(ic.keywords || [])].join(' ').toLowerCase().includes(q)
  })
  return h(Modal, {
    title: '图标库 / 生成同风格图标', subtitle: '内置图标来自 MIT 许可的 pixelarticons，外加同一栅格风格的自绘补充；外框由织境统一绘制。你可以导入自己生成的像素图标，继续扩展这套风格。', icon: 'image', size: 'xl', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-iconlib' },
      h('div', { className: 'wl-iconlib-generate' },
        h('div', { className: 'wl-iconlib-head' }, h(Icon, { name: 'sparkles', size: 14 }), h('b', null, '入口：继续生成同风格图标'), h('span', { className: 'wl-side-count' }, `内置 ${builtinIconCatalog().length} · 自定义 ${custom.length}`)),
        h('p', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.65, margin: '4px 0 7px' } }, '用任何你常用的图像生成工具按下面提示词生成 1:1 像素图标，缩到 64–128px 并保存为 PNG（或导出 SVG），然后用下面的表单导入。外框（深色圆角方块 + 渐变细边框）由织境统一加，所以图标本体只画透明背景的像素主体。多个图标可重复导入；名字和关键词会用于搜索与「按名称/分类自动关联」。'),
        h('div', { className: 'wl-iconlib-prompt' }, h('span', null, ICON_GEN_PROMPT), h(CopyBtn, { text: ICON_GEN_PROMPT, label: '复制提示词' })),
        h('div', { className: 'wl-form-grid cols-3' },
          h(Field, { label: '图标名称', required: true }, h('input', { className: 'wl-input wl-input-sm', value: name, placeholder: '例如：发光蘑菇', onChange: (e) => setName(e.target.value) })),
          h(Field, { label: '关键词（空格/逗号分隔，用于自动关联）' }, h('input', { className: 'wl-input wl-input-sm', value: keywords, placeholder: '蘑菇 菌类 发光 森林 药草', onChange: (e) => setKeywords(e.target.value) })),
          h(Field, { label: '所属分类' }, h('select', { className: 'wl-select wl-select-sm', value: group, onChange: (e) => setGroup(e.target.value) }, ICON_GROUP_OPTIONS.map((g) => h('option', { key: g.id, value: g.id }, g.label))))),
        h('div', { className: 'wl-iconlib-import' },
          h('input', { ref: fileRef, type: 'file', accept: '.svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif', style: { display: 'none' }, onChange: (e) => onFile(e.target.files && e.target.files[0]) }),
          h(Btn, { size: 'sm', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, '选择图标文件（SVG / PNG / JPG）'),
          (svgText || dataUrl) ? h('div', { className: 'wl-iconlib-preview' }, h(IconTile, { world: previewWorld, iconId: '__preview__', size: 44 }), h('span', { className: 'wl-tiny wl-dim' }, `${fileName || '已选择'}${svgText ? ' · SVG' : ' · 已缩到 48×48 PNG'}`), h(Btn, { size: 'xs', variant: 'ghost', onClick: reset }, '移除')) : h('span', { className: 'wl-tiny wl-dim' }, 'PNG 会自动缩到 48×48；SVG 会做安全清理。'),
          h(Btn, { size: 'sm', variant: 'primary', icon: saving ? 'refresh' : 'save', onClick: save, disabled: saving || !name.trim() || (!svgText && !dataUrl) }, saving ? '保存中…' : '导入为自定义图标')),
        error ? h('div', { className: 'wl-ai-error', role: 'alert', style: { marginTop: 6 } }, h(Icon, { name: 'alert', size: 13 }), h('span', null, error)) : null),
      custom.length ? h('div', { className: 'wl-iconlib-section' },
        h('div', { className: 'wl-iconlib-head' }, h(Icon, { name: 'image', size: 14 }), h('b', null, '我的自定义图标'), h('span', { className: 'wl-side-count' }, custom.length)),
        h('div', { className: 'wl-icon-grid' }, shownCustom.map((ic) =>
          h('div', { key: ic.id, className: 'wl-iconlib-item' },
            h(IconTile, { world, iconId: ic.id, size: 38 }),
            h('span', { className: 'wl-icon-opt-name', title: ic.name }, ic.name),
            h('button', { type: 'button', className: 'wl-row-act', title: '删除图标', onClick: () => remove(ic) }, h(Icon, { name: 'trash', size: 11 })))))) : null,
      h('div', { className: 'wl-iconlib-section' },
        h('div', { className: 'wl-iconlib-head' }, h('b', null, '内置图标一览'), h('input', { className: 'wl-input wl-input-sm wl-iconlib-search', value: query, placeholder: '搜索内置 / 自定义图标…', onChange: (e) => setQuery(e.target.value) })),
        h('div', { className: 'wl-icon-grid' }, shownBuiltin.map((ic) => h('div', { key: ic.id, className: 'wl-iconlib-item', title: `${ic.name} · ${(ic.keywords || []).join(' / ')}` }, h(IconTile, { world, iconId: ic.id, size: 34 }), h('span', { className: 'wl-icon-opt-name' }, ic.name)))),
        h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, marginTop: 6 } }, '图标来源与许可见 assets/icons/CREDITS.md（MIT 的 pixelarticons + 同栅格自绘补充）。不要使用游戏官方素材或来源不明的图标。'))
  ))
}

/* ---- 02-styles.js ---- */
const WL_CSS = `
.wl-root{--wl-bg:var(--dsw-alias-bg-base,#fff);--wl-surface:var(--dsw-alias-bg-layer-1,#fff);--wl-surface2:var(--dsw-alias-bg-layer-2,#f5f6f8);--wl-overlay:var(--dsw-alias-bg-overlay,#fff);--wl-border:var(--dsw-alias-border-l1,rgba(20,24,32,.1));--wl-border2:var(--dsw-alias-border-l2,rgba(20,24,32,.2));--wl-text:var(--dsw-alias-label-primary,#1f2328);--wl-muted:var(--dsw-alias-label-secondary,#5c6570);--wl-accent:var(--dsw-alias-brand-primary,#4f6ef7);--wl-danger:var(--dsw-alias-state-error-primary,#d9534f);--wl-success:var(--dsw-alias-state-success-primary,#2f9e73);--wl-warn:var(--dsw-alias-state-warn-primary,#d99a2b);--wl-idle:var(--dsw-alias-state-idle-primary,#98a2b3);--wl-dim:color-mix(in srgb,var(--wl-text) 42%,transparent);--wl-faint:color-mix(in srgb,var(--wl-text) 62%,transparent);--wl-hover:color-mix(in srgb,var(--wl-text) 6%,transparent);--wl-hover2:color-mix(in srgb,var(--wl-text) 10%,transparent);--wl-sel:color-mix(in srgb,var(--wl-accent) 12%,transparent);--wl-sel-border:color-mix(in srgb,var(--wl-accent) 45%,transparent);--wl-shadow:0 14px 40px rgba(0,0,0,.2);height:100%;min-height:0;display:flex;flex-direction:column;background:var(--wl-bg);color:var(--wl-text);font-size:13px;line-height:1.5;position:relative;overflow:hidden;box-sizing:border-box}
.wl-root *,.wl-root *::before,.wl-root *::after{box-sizing:border-box}
.wl-root button,.wl-root input,.wl-root textarea,.wl-root select{font-family:inherit}
.wl-root ::selection{background:color-mix(in srgb,var(--wl-accent) 28%,transparent)}
.wl-panel{height:100%;min-height:0;display:flex;flex-direction:column;padding-top:calc(18px + var(--dsh-frame-top-clearance,0px));box-sizing:border-box;background:var(--wl-bg)}
.wl-panel>.wl-root{flex:1;height:auto}
.wl-root ::-webkit-scrollbar{width:8px;height:8px}
.wl-root ::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--wl-text) 18%,transparent);border-radius:8px}
.wl-root ::-webkit-scrollbar-track{background:transparent}
.wl-icon{flex:none;display:inline-block;vertical-align:middle}
.wl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* ---------- top bar ---------- */
.wl-topbar{height:58px;flex:none;display:flex;align-items:center;gap:16px;padding:0 20px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);container-type:inline-size;container-name:wl-topbar}
.wl-brand{display:flex;align-items:center;gap:9px;flex:none;min-width:0}
.wl-brand-mark{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--wl-accent) 14%,transparent);color:var(--wl-accent);flex:none}
.wl-brand-copy{display:flex;flex-direction:column;line-height:1.15;min-width:0}
.wl-brand-name{font-size:14px;font-weight:700;letter-spacing:.04em}
.wl-brand-sub{font-size:10px;color:var(--wl-muted);letter-spacing:.06em;text-transform:uppercase}
.wl-project-btn{display:flex;align-items:center;gap:7px;border:1px solid var(--wl-border);background:transparent;color:var(--wl-text);border-radius:9px;padding:6px 9px 6px 11px;cursor:pointer;max-width:210px;min-width:0;margin-left:10px;height:34px}
.wl-project-btn:hover{background:var(--wl-hover)}
.wl-project-name{font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-project-sub{font-size:10.5px;color:var(--wl-muted);white-space:nowrap}
.wl-project-btn .wl-icon{color:var(--wl-muted)}
.wl-nav{display:flex;align-items:center;gap:4px;background:var(--wl-surface2);border:1px solid var(--wl-border);padding:3px;border-radius:12px;margin:0 auto;flex:none}
.wl-nav-btn{display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-muted);height:32px;padding:0 14px;border-radius:9px;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .14s,color .14s}
.wl-nav-btn:hover{color:var(--wl-text);background:var(--wl-hover)}
.wl-nav-btn.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:650;box-shadow:0 1px 2px rgba(0,0,0,.08),0 0 0 1px var(--wl-border)}
.wl-nav-dot{width:6px;height:6px;border-radius:50%;background:var(--wl-warn);display:inline-block}
.wl-top-right{display:flex;align-items:center;gap:8px;flex:none}
.wl-top-search{display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);color:var(--wl-muted);cursor:pointer;font-size:12px;min-width:190px}
.wl-top-search:hover{border-color:var(--wl-border2);color:var(--wl-text)}
.wl-top-search kbd{margin-left:auto;font-family:inherit;font-size:10px;color:var(--wl-dim);border:1px solid var(--wl-border);padding:1px 5px;border-radius:5px;background:var(--wl-surface)}

/* ---------- buttons / inputs ---------- */
.wl-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 13px;border-radius:9px;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);font-size:12.5px;font-weight:550;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s,color .14s,opacity .14s;text-decoration:none}
.wl-btn:hover{border-color:var(--wl-border2);background:var(--wl-hover)}
.wl-btn:focus-visible,.wl-iconbtn:focus-visible,.wl-tab:focus-visible,.wl-nav-btn:focus-visible,.wl-seg:focus-visible,.wl-chip.is-clickable:focus-visible,.wl-toggle:focus-visible{outline:2px solid var(--wl-accent);outline-offset:1px}
.wl-btn:disabled{opacity:.45;cursor:not-allowed}
.wl-btn-primary{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-btn-primary:hover{background:color-mix(in srgb,var(--wl-accent) 86%,#000);border-color:color-mix(in srgb,var(--wl-accent) 86%,#000)}
.wl-btn-soft{background:var(--wl-sel);border-color:var(--wl-sel-border);color:var(--wl-accent)}
.wl-btn-soft:hover{background:color-mix(in srgb,var(--wl-accent) 18%,transparent)}
.wl-btn-ghost{background:transparent;border-color:transparent;color:var(--wl-muted)}
.wl-btn-ghost:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-btn-danger{background:transparent;border-color:color-mix(in srgb,var(--wl-danger) 40%,transparent);color:var(--wl-danger)}
.wl-btn-danger:hover{background:color-mix(in srgb,var(--wl-danger) 10%,transparent);border-color:var(--wl-danger)}
.wl-btn-filled-danger{background:var(--wl-danger);border-color:var(--wl-danger);color:#fff}
.wl-btn-sm{height:29px;padding:0 10px;font-size:12px;border-radius:8px}
.wl-btn-xs{height:25px;padding:0 8px;font-size:11.5px;border-radius:7px;gap:4px}
.wl-btn-icononly{padding:0;width:34px}
.wl-btn-icononly.wl-btn-sm{width:29px}
.wl-btn-icononly.wl-btn-xs{width:25px}
.wl-iconbtn{width:28px;height:28px;border-radius:7px;display:inline-grid;place-items:center;border:none;background:transparent;color:var(--wl-muted);cursor:pointer;flex:none;padding:0}
.wl-iconbtn:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-iconbtn.is-active{background:var(--wl-sel);color:var(--wl-accent)}
.wl-iconbtn:disabled{opacity:.35;cursor:not-allowed}
.wl-input,.wl-select,.wl-textarea{width:100%;min-width:0;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:8px;font-size:13px;padding:0 10px;height:34px;transition:border-color .14s,box-shadow .14s;outline:none}
.wl-select{appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--wl-muted) 50%),linear-gradient(135deg,var(--wl-muted) 50%,transparent 50%);background-position:calc(100% - 15px) 14px,calc(100% - 10px) 14px;background-size:5px 5px,5px 5px;background-repeat:no-repeat;padding-right:28px}
.wl-textarea{height:auto;padding:8px 10px;resize:vertical;line-height:1.6;min-height:70px}
.wl-input:focus,.wl-select:focus,.wl-textarea:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-input::placeholder,.wl-textarea::placeholder{color:var(--wl-dim)}
.wl-input-sm{height:29px;font-size:12px;border-radius:7px;padding:0 8px}
.wl-input-xs{height:26px;font-size:11.5px;border-radius:6px;padding:0 6px}
.wl-textarea-sm{font-size:12px;min-height:54px;padding:6px 8px}

/* ---------- chips / badges / tags ---------- */
.wl-chip{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:20px;font-size:11px;font-weight:550;line-height:1;white-space:nowrap;border:1px solid color-mix(in srgb,var(--chip-color,var(--wl-muted)) 30%,transparent);background:color-mix(in srgb,var(--chip-color,var(--wl-muted)) 10%,transparent);color:color-mix(in srgb,var(--chip-color,var(--wl-text)) 78%,var(--wl-text))}
.wl-chip-dot{width:6px;height:6px;border-radius:50%;background:var(--chip-color,var(--wl-muted));flex:none}
.wl-chip.is-clickable{cursor:pointer}
.wl-chip.is-clickable:hover{background:color-mix(in srgb,var(--chip-color,var(--wl-muted)) 20%,transparent)}
.wl-chip.is-active{background:var(--chip-color,var(--wl-accent));border-color:var(--chip-color,var(--wl-accent));color:#fff}
.wl-chip.is-active .wl-chip-dot{background:#fff}
.wl-chip.is-dim{opacity:.45}
.wl-tag{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 7px 0 8px;border-radius:6px;font-size:11.5px;background:var(--wl-surface2);border:1px solid var(--wl-border);color:var(--wl-faint);white-space:nowrap}
.wl-tag button{border:none;background:transparent;color:inherit;cursor:pointer;padding:0;display:inline-grid;place-items:center;opacity:.6}
.wl-tag button:hover{opacity:1;color:var(--wl-danger)}
.wl-badge{display:inline-flex;align-items:center;gap:4px;height:20px;padding:0 7px;border-radius:6px;font-size:10.5px;font-weight:600;background:var(--wl-hover);color:var(--wl-faint);white-space:nowrap}
.wl-dot{width:7px;height:7px;border-radius:50%;flex:none;display:inline-block}
.wl-type-badge{width:26px;height:26px;border-radius:9px;display:inline-grid;place-items:center;flex:none;font-size:12px;font-weight:700;color:#fff;background:var(--type-color,#8796a8);letter-spacing:0}
.wl-tier-badge{display:inline-flex;align-items:center;gap:4px;height:21px;padding:0 8px;border-radius:6px;font-size:11px;font-weight:650;color:color-mix(in srgb,var(--tier-color,#8796a8) 72%,var(--wl-text));background:color-mix(in srgb,var(--tier-color,#8796a8) 15%,transparent);border:1px solid color-mix(in srgb,var(--tier-color,#8796a8) 40%,transparent);white-space:nowrap}
.wl-sev-badge{display:inline-flex;align-items:center;gap:4px;height:21px;padding:0 8px;border-radius:6px;font-size:11px;font-weight:650;white-space:nowrap}
.wl-sev-high{background:color-mix(in srgb,var(--wl-danger) 14%,transparent);color:var(--wl-danger);border:1px solid color-mix(in srgb,var(--wl-danger) 35%,transparent)}
.wl-sev-medium{background:color-mix(in srgb,var(--wl-warn) 15%,transparent);color:color-mix(in srgb,var(--wl-warn) 78%,var(--wl-text));border:1px solid color-mix(in srgb,var(--wl-warn) 38%,transparent)}
.wl-sev-low{background:var(--wl-hover);color:var(--wl-faint);border:1px solid var(--wl-border)}

/* ---------- layout ---------- */
.wl-main{flex:1;min-height:0;overflow:auto;position:relative;container-type:inline-size;container-name:wl-main}
.wl-main.is-flush{overflow:hidden;display:flex;flex-direction:column}
.wl-page{max-width:1460px;margin:0 auto;padding:20px 24px 44px;width:100%}
.wl-page-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:16px;flex-wrap:wrap}
.wl-page-title{font-size:21px;font-weight:700;margin:0;letter-spacing:.01em}
.wl-page-desc{color:var(--wl-muted);font-size:12.5px;margin:5px 0 0;max-width:720px}
.wl-section-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px}
.wl-section-titles{min-width:0}
.wl-section-title{font-size:14px;font-weight:650;margin:0;display:flex;align-items:center;gap:6px}
.wl-section-sub{font-size:12px;color:var(--wl-muted);margin:4px 0 0;line-height:1.5}
.wl-section-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.wl-card{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:14px;padding:16px}
.wl-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.wl-onboard{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:12px;padding:11px 12px;margin-bottom:14px;font-size:12.5px;line-height:1.6;color:var(--wl-text)}
.wl-onboard>.wl-icon{color:var(--wl-accent);margin-top:2px}
.wl-toolbar-spacer{flex:1}
.wl-searchbox{display:flex;align-items:center;gap:7px;height:34px;padding:0 10px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface);min-width:220px;flex:0 1 280px;color:var(--wl-muted)}
.wl-searchbox:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-searchbox input{flex:1;min-width:0;border:none;background:transparent;outline:none;color:var(--wl-text);font-size:12.5px;height:100%}
.wl-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wl-field-label{font-size:12px;font-weight:550;color:var(--wl-faint)}
.wl-required{color:var(--wl-danger)}
.wl-field-hint{font-size:11px;color:var(--wl-dim);line-height:1.45}
.wl-field-error{font-size:11px;color:var(--wl-danger)}
.wl-req{color:var(--wl-danger)}
.wl-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 14px}
.wl-form-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.wl-form-grid.cols-1{grid-template-columns:1fr}
.wl-span-2{grid-column:span 2}
.wl-span-3{grid-column:1/-1}
.wl-form-section{margin-top:18px;padding-top:16px;border-top:1px solid var(--wl-border)}
.wl-form-section:first-child{margin-top:0;padding-top:0;border-top:none}
.wl-form-section-title{font-size:12.5px;font-weight:650;margin:0 0 10px;display:flex;align-items:center;gap:6px;color:var(--wl-text)}
.wl-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-col{display:flex;flex-direction:column;gap:8px}
.wl-muted{color:var(--wl-muted)}
.wl-dim{color:var(--wl-dim)}
.wl-small{font-size:11.5px}
.wl-tiny{font-size:10.5px}
.wl-grow{flex:1;min-width:0}
.wl-nowrap{white-space:nowrap}
.wl-clamp-2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-clamp-3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.wl-divider{height:1px;background:var(--wl-border);margin:12px 0}

/* ---------- tabs / segmented ---------- */
.wl-tabs{display:flex;align-items:center;gap:2px;border-bottom:1px solid var(--wl-border);margin-bottom:14px}
.wl-tab{display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-muted);padding:8px 12px;font-size:13px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;font-weight:500}
.wl-tab:hover{color:var(--wl-text)}
.wl-tab.is-active{color:var(--wl-text);border-bottom-color:var(--wl-accent);font-weight:650}
.wl-tab-count{font-size:10.5px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--wl-hover);display:inline-grid;place-items:center;color:var(--wl-faint)}
.wl-tab.is-active .wl-tab-count{background:var(--wl-sel);color:var(--wl-accent)}
.wl-segmented{display:inline-flex;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:10px;padding:3px;gap:2px}
.wl-seg{border:none;background:transparent;color:var(--wl-muted);height:30px;padding:0 12px;border-radius:7px;font-size:12.5px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.wl-seg:hover{color:var(--wl-text)}
.wl-seg.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08),0 0 0 1px var(--wl-border)}
.wl-segmented-sm .wl-seg{height:25px;padding:0 9px;font-size:11.5px}

/* ---------- toggle ---------- */
.wl-toggle-row{display:flex;align-items:flex-start;gap:9px;cursor:pointer;user-select:none;min-width:0}
.wl-toggle-row.is-disabled{opacity:.5;cursor:not-allowed}
.wl-toggle{width:32px;height:18px;border-radius:10px;border:none;background:color-mix(in srgb,var(--wl-text) 22%,transparent);position:relative;cursor:pointer;flex:none;padding:0;transition:background .16s;margin-top:1px}
.wl-toggle.is-on{background:var(--wl-accent)}
.wl-toggle-knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;transition:transform .16s;box-shadow:0 1px 2px rgba(0,0,0,.25)}
.wl-toggle.is-on .wl-toggle-knob{transform:translateX(14px)}
.wl-toggle-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
.wl-toggle-label{font-size:12.5px;font-weight:550;line-height:1.4}
.wl-toggle-hint{font-size:11px;color:var(--wl-muted);line-height:1.45}
.wl-toggle-row.is-small .wl-toggle{width:28px;height:16px}
.wl-toggle-row.is-small .wl-toggle-knob{width:12px;height:12px}
.wl-toggle-row.is-small .wl-toggle.is-on .wl-toggle-knob{transform:translateX(12px)}

/* ---------- modal ---------- */
.wl-modal-backdrop{position:fixed;inset:0;z-index:1000;background:rgba(8,10,16,.45);display:flex;align-items:center;justify-content:center;padding:calc(22px + var(--dsh-frame-top-clearance,0px)) 22px 22px;animation:wl-fade .14s ease}
.wl-modal{width:min(740px,100%);max-height:calc(100vh - 64px - var(--dsh-frame-top-clearance,0px));display:flex;flex-direction:column;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:16px;box-shadow:var(--wl-shadow);overflow:hidden;animation:wl-rise .16s ease}
.wl-modal-sm{width:min(440px,100%)}
.wl-modal-lg{width:min(900px,100%)}
.wl-modal-xl{width:min(1080px,100%)}
.wl-modal-head{display:flex;align-items:flex-start;gap:10px;padding:16px 16px 10px 22px;flex:none}
.wl-modal-icon{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);flex:none}
.wl-modal-titles{flex:1;min-width:0;padding-top:1px}
.wl-modal-title{font-size:16px;font-weight:680;margin:0;line-height:1.35}
.wl-modal-sub{font-size:12px;color:var(--wl-muted);margin:3px 0 0;line-height:1.5}
.wl-modal-close{margin-top:3px}
.wl-modal-body{padding:8px 22px 20px;overflow:auto;flex:1;min-height:0}
.wl-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid var(--wl-border);background:var(--wl-surface);flex:none;flex-wrap:wrap}
.wl-modal-foot .wl-foot-note{margin-right:auto;font-size:11.5px;color:var(--wl-muted);max-width:60%}
@keyframes wl-fade{from{opacity:0}to{opacity:1}}
@keyframes wl-rise{from{opacity:0;transform:translateY(8px) scale(.99)}to{opacity:1;transform:none}}

/* ---------- toasts / empty / loading ---------- */
.wl-toasts{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:1300;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none}
.wl-toast{pointer-events:auto;display:flex;align-items:center;gap:8px;background:var(--wl-overlay);color:var(--wl-text);border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px 9px 12px;box-shadow:0 10px 30px rgba(0,0,0,.2);font-size:12.5px;max-width:min(560px,82vw);animation:wl-rise .18s ease}
.wl-toast.is-success .wl-icon:first-child{color:var(--wl-success)}
.wl-toast.is-error .wl-icon:first-child{color:var(--wl-danger)}
.wl-toast.is-error{border-color:color-mix(in srgb,var(--wl-danger) 40%,var(--wl-border))}
.wl-toast-close{border:none;background:transparent;color:var(--wl-muted);cursor:pointer;padding:3px;display:inline-grid;place-items:center;border-radius:5px}
.wl-toast-close:hover{background:var(--wl-hover)}
.wl-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:44px 22px;gap:7px;border:1px dashed var(--wl-border2);border-radius:14px;background:color-mix(in srgb,var(--wl-surface) 60%,transparent)}
.wl-empty.is-compact{padding:22px 16px}
.wl-empty-icon{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);margin-bottom:4px}
.wl-empty.is-compact .wl-empty-icon{width:36px;height:36px;border-radius:10px}
.wl-empty-title{font-weight:650;font-size:14px}
.wl-empty-desc{color:var(--wl-muted);font-size:12.5px;max-width:440px;line-height:1.6}
.wl-empty-action{margin-top:8px}
.wl-inline-empty{padding:18px;text-align:center;color:var(--wl-muted);font-size:12px;border:1px dashed var(--wl-border);border-radius:10px}
.wl-loading{display:flex;align-items:center;justify-content:center;gap:9px;padding:36px;color:var(--wl-muted);font-size:12.5px}
.wl-spinner{width:15px;height:15px;border-radius:50%;border:2px solid color-mix(in srgb,var(--wl-accent) 25%,transparent);border-top-color:var(--wl-accent);animation:wl-spin .8s linear infinite;flex:none}
@keyframes wl-spin{to{transform:rotate(360deg)}}

/* ---------- checklist / taginput ---------- */
.wl-checklist{display:flex;flex-direction:column;gap:6px;min-width:0}
.wl-checklist-search{display:flex;align-items:center;gap:6px;color:var(--wl-muted)}
.wl-checklist-search .wl-input{flex:1}
.wl-checklist-list{border:1px solid var(--wl-border);border-radius:9px;overflow:auto;background:var(--wl-surface);padding:4px}
.wl-checklist-item{display:flex;align-items:center;gap:7px;width:100%;border:none;background:transparent;color:var(--wl-text);padding:6px 7px;border-radius:6px;cursor:pointer;text-align:left;font-size:12.5px}
.wl-checklist-item:hover{background:var(--wl-hover)}
.wl-checklist-item.is-checked{background:var(--wl-sel)}
.wl-checkbox{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;color:#fff;background:var(--wl-surface)}
.wl-checklist-item.is-checked .wl-checkbox{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-checklist-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-checklist-badge{font-size:10px;color:var(--wl-muted);flex:none}
.wl-checklist-empty{padding:14px;text-align:center;color:var(--wl-muted);font-size:12px}
.wl-taginput{display:flex;align-items:center;flex-wrap:wrap;gap:5px;border:1px solid var(--wl-border);background:var(--wl-surface);border-radius:8px;padding:4px 6px;min-height:34px}
.wl-taginput:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-taginput-input{flex:1;min-width:110px;border:none;background:transparent;height:24px;outline:none;color:var(--wl-text);font-size:12.5px}

/* ---------- inspiration library ---------- */
.wl-insp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(252px,1fr));gap:13px}
.wl-insp-card{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:14px;padding:12px;cursor:pointer;transition:border-color .15s,transform .15s,box-shadow .15s;display:flex;flex-direction:column;gap:9px;min-width:0;position:relative}
.wl-insp-card:hover{border-color:var(--wl-border2);transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.06)}
.wl-insp-card.is-selected{border-color:var(--wl-sel-border);box-shadow:0 0 0 2px var(--wl-sel)}
.wl-insp-card.is-draft{background:repeating-linear-gradient(135deg,transparent,transparent 10px,color-mix(in srgb,var(--wl-text) 2.5%,transparent) 10px,color-mix(in srgb,var(--wl-text) 2.5%,transparent) 20px),var(--wl-surface)}
.wl-insp-thumb{height:126px;border-radius:10px;overflow:hidden;background:var(--wl-surface2);border:1px solid var(--wl-border);position:relative}
.wl-insp-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.wl-insp-thumb-cap{position:absolute;left:8px;bottom:7px;background:rgba(0,0,0,.55);color:#fff;font-size:10.5px;padding:2px 7px;border-radius:6px}
.wl-insp-top{display:flex;align-items:flex-start;gap:8px;min-width:0}
.wl-insp-titles{flex:1;min-width:0}
.wl-insp-title{font-size:13.5px;font-weight:650;line-height:1.4;margin:0;word-break:break-word}
.wl-insp-sub{font-size:11px;color:var(--wl-muted);margin-top:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-insp-text{color:var(--wl-faint);font-size:12.5px;line-height:1.6;min-height:40px;white-space:pre-wrap;word-break:break-word}
.wl-insp-badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:auto}
.wl-insp-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:8px;border-top:1px solid var(--wl-border);color:var(--wl-muted);font-size:11px}
.wl-star-btn{border:none;background:transparent;color:var(--wl-dim);cursor:pointer;padding:3px;display:inline-grid;place-items:center;border-radius:6px;flex:none}
.wl-star-btn:hover{background:var(--wl-hover);color:var(--wl-warn)}
.wl-star-btn.is-on{color:#e0a13a}
.wl-filter-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}

/* ---------- editor pieces ---------- */
.wl-camo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}
.wl-camo-preview{margin-top:10px;border:1px dashed var(--wl-border2);border-radius:10px;padding:10px 12px;background:var(--wl-surface2);font-size:12px;line-height:1.65;white-space:pre-wrap;word-break:break-word}
.wl-camo-preview-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;font-size:11.5px;color:var(--wl-muted)}
.wl-camo-changes{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}
.wl-upload{border:1px dashed var(--wl-border2);border-radius:10px;min-height:84px;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;cursor:pointer;background:var(--wl-surface2);color:var(--wl-muted);font-size:12px;position:relative;overflow:hidden}
.wl-upload:hover{border-color:var(--wl-accent);color:var(--wl-text)}
.wl-upload img{max-height:150px;max-width:100%;border-radius:8px;display:block}
.wl-upload.has-image{padding:6px}
.wl-link-row{display:flex;align-items:center;gap:6px;margin-bottom:6px}
.wl-link-row .wl-select{flex:1}
.wl-impact-line{font-size:11.5px;color:var(--wl-muted);display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-type-pills{display:flex;flex-wrap:wrap;gap:5px}

/* ---------- analyze ---------- */
.wl-hc-card{position:relative;overflow:hidden;border-radius:16px;border:1px solid var(--wl-border);background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)) 0%,var(--wl-surface) 58%);padding:18px 20px;margin-bottom:16px}
.wl-hc-card::after{content:"";position:absolute;right:-40px;top:-60px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--wl-accent) 14%,transparent),transparent 68%);pointer-events:none}
.wl-hc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;position:relative;z-index:1}
.wl-hc-label{font-size:11px;font-weight:650;letter-spacing:.14em;text-transform:uppercase;color:var(--wl-accent);display:flex;align-items:center;gap:6px}
.wl-hc-quote{font-size:19px;line-height:1.55;font-weight:650;margin:8px 0 12px;max-width:960px;letter-spacing:.01em}
.wl-hc-quote.is-empty{color:var(--wl-dim);font-weight:500;font-size:15px}
.wl-hc-contrast{display:flex;align-items:stretch;gap:8px;flex-wrap:wrap;margin-bottom:10px}
.wl-hc-contrast-box{border:1px solid var(--wl-border);background:color-mix(in srgb,var(--wl-surface) 75%,transparent);border-radius:10px;padding:8px 11px;font-size:12px;line-height:1.55;max-width:420px;min-width:180px}
.wl-hc-contrast-box b{display:block;font-size:10.5px;color:var(--wl-muted);font-weight:600;margin-bottom:2px;letter-spacing:.04em}
.wl-hc-contrast-arrow{align-self:center;color:var(--wl-accent);font-weight:700}
.wl-hc-meta{display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:relative;z-index:1}
.wl-analyze-grid{display:grid;grid-template-columns:minmax(0,0.95fr) minmax(0,1.05fr);gap:16px;align-items:start}
.wl-stack{display:flex;flex-direction:column;gap:12px;min-width:0}
.wl-rank-row{display:flex;align-items:center;gap:9px;padding:8px 4px;border-bottom:1px solid var(--wl-border);cursor:pointer}
.wl-rank-row:last-child{border-bottom:none}
.wl-rank-row:hover{background:var(--wl-hover)}
.wl-rank-main{flex:1;min-width:0}
.wl-rank-title{font-size:12.8px;font-weight:600;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-rank-reasons{font-size:11px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-rank-score{font-size:11px;color:var(--wl-muted);font-variant-numeric:tabular-nums;flex:none}
.wl-tier-summary{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.wl-conflict-card{border:1px solid var(--wl-border);border-left:3px solid var(--wl-warn);border-radius:12px;padding:12px 13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:8px}
.wl-conflict-card.sev-high{border-left-color:var(--wl-danger)}
.wl-conflict-card.sev-low{border-left-color:var(--wl-idle)}
.wl-conflict-card.is-resolved{opacity:.72;border-left-color:var(--wl-success)}
.wl-conflict-card.is-ignored{opacity:.55;border-left-color:var(--wl-idle)}
.wl-conflict-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-conflict-vs{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:13px;font-weight:650}
.wl-conflict-vs .vs{font-size:10.5px;font-weight:600;color:var(--wl-muted);background:var(--wl-hover);padding:1px 6px;border-radius:5px}
.wl-conflict-reason{font-size:12px;color:var(--wl-faint);line-height:1.6}
.wl-conflict-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-conflict-evidence{font-size:11.5px;color:var(--wl-muted);line-height:1.55;background:var(--wl-surface2);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:4px}
.wl-conflict-evidence b{font-weight:600;color:var(--wl-faint)}
.wl-reconcile-layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:16px;min-height:360px}
.wl-plan-tabs{display:flex;flex-direction:column;gap:7px}
.wl-plan-tab{text-align:left;border:1px solid var(--wl-border);background:var(--wl-surface);border-radius:11px;padding:10px 11px;cursor:pointer;color:var(--wl-text);display:flex;flex-direction:column;gap:4px}
.wl-plan-tab:hover{border-color:var(--wl-border2)}
.wl-plan-tab.is-active{border-color:var(--wl-accent);background:var(--wl-sel);box-shadow:0 0 0 1px var(--wl-sel-border)}
.wl-plan-tab-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-plan-label{font-weight:650;font-size:12.5px}
.wl-plan-meta{font-size:11px;color:var(--wl-muted)}
.wl-plan-detail{border:1px solid var(--wl-border);border-radius:12px;padding:14px;background:var(--wl-surface);display:flex;flex-direction:column;gap:10px}
.wl-plan-detail h4{margin:0;font-size:14px;line-height:1.45}
.wl-plan-desc{font-size:12.5px;color:var(--wl-faint);line-height:1.6;margin:0}
.wl-change-row{display:flex;align-items:flex-start;gap:9px;border:1px solid var(--wl-border);border-radius:9px;padding:8px 10px;cursor:pointer;background:var(--wl-surface)}
.wl-change-row:hover{background:var(--wl-hover)}
.wl-change-check{width:16px;height:16px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;margin-top:1px;color:#fff}
.wl-change-row.is-checked .wl-change-check{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-change-main{flex:1;min-width:0}
.wl-change-title{font-size:12.5px;font-weight:600;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-change-desc{font-size:11.5px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-change-diff{font-size:11px;color:var(--wl-dim);margin-top:4px;line-height:1.5;word-break:break-word}
.wl-plan-note{display:flex;flex-direction:column;gap:5px}
.wl-plan-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin-top:4px}
.wl-ai-note{border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:9px;padding:8px 10px;font-size:12px;line-height:1.65;white-space:pre-wrap}
.wl-health-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:9px}
.wl-health-item{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px;background:var(--wl-surface)}
.wl-health-item.is-pass{border-color:color-mix(in srgb,var(--wl-success) 30%,var(--wl-border))}
.wl-health-mark{width:19px;height:19px;border-radius:50%;display:grid;place-items:center;flex:none;margin-top:1px;background:var(--wl-hover);color:var(--wl-muted)}
.wl-health-item.is-pass .wl-health-mark{background:color-mix(in srgb,var(--wl-success) 16%,transparent);color:var(--wl-success)}
.wl-health-copy{min-width:0}
.wl-health-label{font-size:12.5px;font-weight:600}
.wl-health-detail{font-size:11.5px;color:var(--wl-muted);line-height:1.5;margin-top:2px}
.wl-scorebar{height:5px;border-radius:4px;background:var(--wl-hover);overflow:hidden;margin-top:5px}
.wl-scorebar>span{display:block;height:100%;border-radius:4px;background:var(--tier-color,var(--wl-accent))}
.wl-triage-summary{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.wl-triage-row{display:flex;align-items:center;gap:9px;padding:8px 2px;border-bottom:1px solid var(--wl-border);flex-wrap:wrap}
.wl-triage-row:last-child{border-bottom:none}
.wl-triage-title{font-weight:600;font-size:12.5px;flex:1;min-width:110px}

/* ---------- stage / map ---------- */
.wl-stage-wrap{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:12px 16px 14px;box-sizing:border-box}
.wl-stage-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:none}
.wl-stage-hint{font-size:11.5px;color:var(--wl-muted);display:flex;align-items:center;gap:5px}
.wl-stage{flex:1;min-height:0;display:flex;gap:10px}
.wl-stage-side{width:238px;flex:none;border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);overflow:auto;padding:11px;display:flex;flex-direction:column;gap:12px}
.wl-side-block{display:flex;flex-direction:column;gap:7px}
.wl-side-title{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.05em;display:flex;align-items:center;justify-content:space-between;gap:6px;text-transform:uppercase}
.wl-layer-row{display:flex;align-items:center;gap:7px;font-size:12.3px;padding:3px 2px;border-radius:6px}
.wl-layer-row:hover{background:var(--wl-hover)}
.wl-layer-row .wl-chk{width:15px;height:15px;border-radius:4px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;flex:none;background:var(--wl-surface);color:#fff;cursor:pointer;padding:0}
.wl-layer-row.is-on .wl-chk{background:var(--layer-color,var(--wl-accent));border-color:var(--layer-color,var(--wl-accent))}
.wl-layer-row .wl-layer-name{flex:1;min-width:0}
.wl-layer-count{font-size:10.5px;color:var(--wl-dim);font-variant-numeric:tabular-nums}
.wl-region-tree{display:flex;flex-direction:column;gap:1px}
.wl-region-row{display:flex;align-items:center;gap:5px;padding:4px 5px;border-radius:6px;cursor:pointer;font-size:12px;border:none;background:transparent;color:var(--wl-faint);text-align:left;width:100%}
.wl-region-row:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-region-row.is-active{background:var(--wl-sel);color:var(--wl-text);font-weight:600}
.wl-region-row .wl-dot{width:8px;height:8px;border-radius:3px}
.wl-region-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-region-count{font-size:10px;color:var(--wl-dim)}
.wl-stage-canvas{flex:1;min-width:0;min-height:0;position:relative;border:1px solid var(--wl-border);border-radius:14px;overflow:hidden;background:var(--wl-surface2)}
.wl-map-bg{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 20% 0%,color-mix(in srgb,var(--wl-accent) 7%,transparent),transparent 55%),radial-gradient(100% 100% at 100% 100%,color-mix(in srgb,#3d9a8b 8%,transparent),transparent 60%)}
.wl-map-svg{position:relative;width:100%;height:100%;display:block;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.wl-map-svg.is-panning{cursor:grabbing}
.wl-map-svg.is-editing{cursor:default}
.wl-story-halo{animation:wl-story-pulse 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes wl-story-pulse{0%,100%{opacity:.2;stroke-width:1.2}50%{opacity:.75;stroke-width:2.2}}
.wl-map-svg text{user-select:none;-webkit-user-select:none;pointer-events:none}
.wl-map-controls{position:absolute;right:12px;bottom:12px;display:flex;flex-direction:column;gap:1px;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:9px;padding:3px;box-shadow:0 4px 14px rgba(0,0,0,.12);z-index:6}
.wl-map-controls .wl-iconbtn{width:30px;height:30px}
.wl-map-legend{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;max-width:calc(100% - 360px);background:color-mix(in srgb,var(--wl-overlay) 88%,transparent);border:1px solid var(--wl-border);border-radius:9px;padding:5px 9px;font-size:10.5px;color:var(--wl-muted);z-index:6;backdrop-filter:blur(6px)}
.wl-legend-item{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.wl-legend-pin{display:inline-block;width:11px;height:11px;border-radius:50%;border:1.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.wl-legend-diamond{display:inline-block;width:9px;height:9px;transform:rotate(45deg);border-radius:2px;background:#3d4352;border:1px solid #fff}
.wl-map-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;padding:30px}
.wl-map-empty>.wl-empty{pointer-events:auto;background:var(--wl-overlay);max-width:420px}
.wl-detail{position:absolute;right:12px;top:12px;width:308px;max-height:calc(100% - 76px);overflow:auto;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:13px;z-index:8;display:flex;flex-direction:column;gap:9px;animation:wl-rise .15s ease}
.wl-detail-head{display:flex;align-items:flex-start;gap:8px}
.wl-detail-titles{flex:1;min-width:0}
.wl-detail-kicker{font-size:10.5px;color:var(--wl-muted);letter-spacing:.04em;margin-bottom:2px;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-detail-title{font-size:14.5px;font-weight:680;line-height:1.4;margin:0;word-break:break-word}
.wl-detail-text{font-size:12.5px;line-height:1.65;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-detail-excerpt{max-height:180px;overflow:auto;padding-right:3px}
.wl-detail-actions{display:flex;gap:6px;flex-wrap:wrap}
.wl-detail-meta{display:flex;flex-direction:column;gap:4px;font-size:11.5px;color:var(--wl-muted)}
.wl-detail-meta b{font-weight:550;color:var(--wl-faint);margin-right:5px}
.wl-stage.is-narrow .wl-stage-side{display:none}
.wl-stage.is-narrow .wl-detail{width:min(300px,calc(100% - 24px));max-height:58%}
.wl-mobile-filters{display:none}

/* ---------- timeline ---------- */
.wl-timeline{flex:none;display:flex;align-items:center;gap:12px;border:1px solid var(--wl-border);border-radius:12px;background:var(--wl-surface);padding:9px 13px;flex-wrap:wrap}
.wl-tl-mode{display:flex;align-items:center;gap:7px;flex:none}
.wl-tl-play{width:32px;height:32px;border-radius:50%;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);display:grid;place-items:center;cursor:pointer;flex:none}
.wl-tl-play:hover{background:var(--wl-hover)}
.wl-tl-play.is-playing{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-tl-select{height:32px;width:auto;max-width:180px;font-size:12px}
.wl-tl-body{flex:1;min-width:220px;display:flex;flex-direction:column;gap:2px}
.wl-tl-slider{position:relative;height:24px;display:flex;align-items:center}
.wl-tl-slider input[type=range]{width:100%;accent-color:var(--wl-accent);cursor:pointer;height:18px;margin:0}
.wl-tl-ticks{position:relative;height:13px;margin:0 7px}
.wl-tl-tick{position:absolute;top:0;width:1px;height:5px;background:var(--wl-border2);transform:translateX(-50%)}
.wl-tl-tick.is-chapter{height:8px;width:2px;background:var(--wl-accent);opacity:.7}
.wl-tl-tick.is-active{background:var(--wl-accent);height:9px;width:2px;opacity:1}
.wl-tl-now{flex:none;min-width:74px;text-align:right;font-variant-numeric:tabular-nums;font-size:12px;font-weight:600}
.wl-tl-status{display:flex;gap:5px;flex-wrap:wrap;align-items:center;flex:none}
.wl-tl-hint{font-size:10.5px;color:var(--wl-dim);white-space:nowrap}

/* ---------- people / graph ---------- */
.wl-people-side-item{display:flex;align-items:center;gap:8px;border:1px solid transparent;background:transparent;color:var(--wl-text);padding:6px 7px;border-radius:9px;cursor:pointer;text-align:left;width:100%}
.wl-people-side-item:hover{background:var(--wl-hover)}
.wl-people-side-item.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-avatar{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:650;font-size:12px;color:#fff;flex:none;background:var(--avatar-color,#6f8299);position:relative}
.wl-avatar.is-dead{filter:grayscale(1);opacity:.65}
.wl-people-side-copy{flex:1;min-width:0}
.wl-people-side-name{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-people-side-sub{font-size:10.5px;color:var(--wl-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-graph-wrap{flex:1;min-width:0;min-height:0;position:relative;border:1px solid var(--wl-border);border-radius:14px;overflow:hidden;background:var(--wl-surface2);display:flex;flex-direction:column}
.wl-people-head{flex:none;display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);flex-wrap:wrap;position:relative;z-index:2}
.wl-people-head .wl-avatar{width:42px;height:42px;font-size:16px}
.wl-people-head-main{flex:1;min-width:190px}
.wl-people-name{font-size:16px;font-weight:700;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-people-sub{font-size:11.5px;color:var(--wl-muted);margin-top:2px;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-people-head-actions{display:flex;gap:6px;flex-wrap:wrap}
.wl-graph-svg{flex:1;width:100%;min-height:0;display:block}
.wl-graph-empty{position:absolute;inset:62px 0 0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.wl-graph-empty>.wl-empty{pointer-events:auto;max-width:380px;background:var(--wl-overlay)}
.wl-graph-legend{position:absolute;left:12px;bottom:10px;display:flex;gap:9px;flex-wrap:wrap;font-size:10.5px;color:var(--wl-muted);background:color-mix(in srgb,var(--wl-overlay) 88%,transparent);border:1px solid var(--wl-border);border-radius:9px;padding:5px 9px;max-width:calc(100% - 24px);backdrop-filter:blur(6px)}
.wl-graph-legend span{display:inline-flex;align-items:center;gap:4px}
.wl-group-title{font-size:11px;color:var(--wl-muted);font-weight:650;letter-spacing:.04em;margin:8px 2px 3px}

/* ---------- stories / lore ---------- */
.wl-story-layout{display:grid;grid-template-columns:296px minmax(0,1fr);gap:16px;align-items:start}
.wl-list-panel{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);overflow:hidden;display:flex;flex-direction:column;position:sticky;top:0;max-height:calc(100vh - 160px)}
.wl-list-head{padding:10px 11px;border-bottom:1px solid var(--wl-border);display:flex;flex-direction:column;gap:7px}
.wl-list-scroll{overflow:auto;padding:6px}
.wl-list-item{display:block;width:100%;text-align:left;border:1px solid transparent;background:transparent;color:var(--wl-text);border-radius:9px;padding:8px 9px;cursor:pointer;margin-bottom:2px}
.wl-list-item:hover{background:var(--wl-hover)}
.wl-list-item.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-list-title{font-size:12.8px;font-weight:600;line-height:1.4;display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-list-sub{font-size:11px;color:var(--wl-muted);margin-top:2px;line-height:1.45}
.wl-reader{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);padding:18px 20px;min-width:0}
.wl-reader-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.wl-reader-title{font-size:20px;font-weight:700;margin:4px 0 6px;line-height:1.35}
.wl-reader-logline{font-size:13px;color:var(--wl-faint);line-height:1.65;margin:0 0 10px}
.wl-prose{font-size:13.5px;line-height:1.85;white-space:pre-wrap;word-break:break-word;color:var(--wl-text)}
.wl-prose.is-muted{color:var(--wl-dim)}
.wl-reader-meta{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 14px}
.wl-chapter{border-left:2px solid var(--wl-border);padding:2px 0 2px 12px;margin:9px 0}
.wl-chapter-title{font-weight:600;font-size:12.5px}
.wl-chapter-sub{font-size:11.5px;color:var(--wl-muted);margin-top:2px;line-height:1.5}
.wl-story-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--wl-border)}
.wl-lore-card{border:1px solid var(--wl-border);border-radius:12px;padding:13px 14px;background:var(--wl-surface)}
.wl-lore-card.is-focused{border-color:var(--wl-accent);box-shadow:0 0 0 3px var(--wl-sel)}
.wl-lore-card h4{margin:0 0 6px;font-size:13.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-lore-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.wl-note-item{font-size:11.5px;color:var(--wl-muted);line-height:1.55;border-left:2px solid var(--wl-warn);padding:4px 8px;background:color-mix(in srgb,var(--wl-warn) 6%,transparent);border-radius:0 6px 6px 0;margin-top:6px;white-space:pre-wrap}
.wl-story-card{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);padding:14px 15px;display:flex;flex-direction:column;gap:8px}

/* ---------- global search / generate ---------- */
.wl-search-modal .wl-modal-body{padding-top:2px}
.wl-search-input-row{display:flex;align-items:center;gap:8px;border:1px solid var(--wl-border);border-radius:11px;padding:0 12px;height:44px;background:var(--wl-surface)}
.wl-search-input-row:focus-within{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-search-input-row input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--wl-text);font-size:14.5px;height:100%}
.wl-search-filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}
.wl-search-time{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--wl-muted)}
.wl-search-time .wl-input{width:84px;height:30px;font-size:12px}
.wl-search-results{display:flex;flex-direction:column;gap:3px;max-height:min(56vh,520px);overflow:auto;margin-top:6px}
.wl-search-group{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.05em;padding:9px 6px 3px}
.wl-search-result{display:flex;align-items:flex-start;gap:9px;border:none;background:transparent;color:var(--wl-text);text-align:left;padding:8px 9px;border-radius:9px;cursor:pointer;width:100%}
.wl-search-result:hover{background:var(--wl-hover)}
.wl-search-result-main{flex:1;min-width:0}
.wl-search-result-title{font-size:13px;font-weight:600;line-height:1.4;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-search-result-snippet{font-size:11.5px;color:var(--wl-muted);line-height:1.55;margin-top:2px;word-break:break-word}
.wl-search-result-snippet mark{background:color-mix(in srgb,var(--wl-warn) 35%,transparent);color:inherit;border-radius:2px;padding:0 1px}
.wl-search-result-meta{font-size:10.5px;color:var(--wl-dim);flex:none;margin-top:2px;white-space:nowrap}
.wl-search-empty{padding:30px 12px;text-align:center;color:var(--wl-muted);font-size:12.5px}
.wl-gen-preview{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:12px 14px;max-height:min(40vh,360px);overflow:auto;white-space:pre-wrap;font-size:12.8px;line-height:1.75;word-break:break-word}
.wl-gen-prompt{width:100%;min-height:120px;font-size:11.5px}
.wl-gen-progress{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--wl-sel-border);background:var(--wl-sel);border-radius:11px;font-size:12.5px;color:var(--wl-text)}
.wl-gen-meta{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-gen-structure{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface2);padding:10px 12px;display:flex;flex-direction:column;gap:9px;max-height:230px;overflow:auto}
.wl-gen-structure-title{font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.06em}
.wl-gen-block{display:flex;flex-direction:column;gap:4px}
.wl-gen-block-title{font-size:11.5px;font-weight:650;color:var(--wl-faint)}
.wl-gen-item{border-left:2px solid var(--wl-border2);padding:2px 0 2px 8px}
.wl-gen-item-head{font-size:12px;font-weight:600;line-height:1.5}
.wl-gen-item-sub{font-size:11.5px;color:var(--wl-muted);line-height:1.55;margin-top:1px}
.wl-gen-effects{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.wl-gen-effects .wl-badge{height:auto;white-space:normal;line-height:1.45;padding:2px 6px;text-align:left}
.wl-pick-list{display:flex;flex-wrap:wrap;gap:6px}

/* ---------- menus / popovers ---------- */
.wl-menu-wrap{position:relative;display:inline-flex}
.wl-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:230px;background:var(--wl-overlay);border:1px solid var(--wl-border);border-radius:11px;box-shadow:0 12px 34px rgba(0,0,0,.2);padding:6px;z-index:60;max-height:min(420px,70vh);overflow:auto;animation:wl-rise .12s ease}
.wl-menu.is-right{left:auto;right:0}
.wl-menu-item{display:flex;align-items:center;gap:8px;width:100%;border:none;background:transparent;color:var(--wl-text);padding:7px 9px;border-radius:8px;font-size:12.5px;cursor:pointer;text-align:left}
.wl-menu-item:hover{background:var(--wl-hover)}
.wl-menu-item.is-active{background:var(--wl-sel);color:var(--wl-text);font-weight:600}
.wl-menu-item.is-danger{color:var(--wl-danger)}
.wl-menu-sep{height:1px;background:var(--wl-border);margin:5px 4px}
.wl-menu-label{font-size:10.5px;color:var(--wl-muted);padding:5px 9px 3px;letter-spacing:.05em;font-weight:650}
.wl-menu-note{font-size:11px;color:var(--wl-muted);padding:2px 9px 6px;line-height:1.5}

/* ---------- drop zone, mini timeline ---------- */
.wl-drop{border:1.5px dashed var(--wl-border2);border-radius:12px;padding:18px;text-align:center;color:var(--wl-muted);font-size:12.5px;cursor:pointer;background:var(--wl-surface2)}
.wl-drop:hover,.wl-drop.is-over{border-color:var(--wl-accent);color:var(--wl-text);background:var(--wl-sel)}
.wl-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:12px;line-height:1.55}
.wl-kv dt{color:var(--wl-muted)}
.wl-kv dd{margin:0;min-width:0}

/* ---------- responsive ---------- */
@container wl-topbar (max-width:1080px){
  .wl-top-search{min-width:0;width:36px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-brand-sub{display:none}
  .wl-nav-btn{padding:0 11px}
  .wl-project-btn{max-width:170px;margin-left:4px}
}
@container wl-topbar (max-width:900px){
  .wl-brand-copy{display:none}
  .wl-project-btn{margin-left:0;max-width:140px}
  .wl-nav-btn .wl-nav-label{display:none}
  .wl-nav-btn{padding:0 10px}
  .wl-topbar{gap:10px;padding:0 12px}
}
@container wl-main (max-width:930px){
  .wl-analyze-grid{grid-template-columns:1fr}
  .wl-story-layout{grid-template-columns:236px minmax(0,1fr)}
  .wl-stage-side{width:204px}
  .wl-reconcile-layout{grid-template-columns:1fr}
  .wl-plan-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  .wl-page{padding:18px 16px 40px}
}
@container wl-main (max-width:700px){
  .wl-story-layout{grid-template-columns:1fr}
  .wl-list-panel{position:static;max-height:280px}
  .wl-form-grid,.wl-form-grid.cols-3{grid-template-columns:1fr}
  .wl-span-2,.wl-span-3{grid-column:auto}
  .wl-camo-grid{grid-template-columns:1fr}
  .wl-hc-quote{font-size:16px}
  .wl-stage-side{display:none}
  .wl-stage.is-mobile-open .wl-stage-side{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(262px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-mobile-filters{display:inline-flex}
  .wl-detail{width:min(280px,calc(100% - 20px));top:auto;bottom:10px;right:10px;max-height:52%}
  .wl-map-legend{max-width:calc(100% - 24px)}
  .wl-page{padding:14px 12px 36px}
}
@media (max-width:1180px){
  .wl-top-search{min-width:0;width:36px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-analyze-grid{grid-template-columns:1fr}
  .wl-story-layout{grid-template-columns:250px minmax(0,1fr)}
}
@media (max-width:980px){
  .wl-topbar{gap:8px;padding:0 12px}
  .wl-brand-copy{display:none}
  .wl-project-btn{margin-left:0;max-width:150px}
  .wl-nav-btn{padding:0 10px}
  .wl-stage-side{width:206px}
  .wl-stage-wrap{padding:10px}
  .wl-page{padding:16px 14px 36px}
  .wl-reconcile-layout{grid-template-columns:1fr}
  .wl-plan-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:780px){
  .wl-nav-btn span.wl-nav-label{display:none}
  .wl-nav-btn{padding:0 10px}
  .wl-stage-side{display:none}
  .wl-stage{position:relative}
  .wl-stage.is-mobile-open .wl-stage-side{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(262px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-mobile-filters{display:inline-flex}
  .wl-story-layout{grid-template-columns:1fr}
  .wl-list-panel{position:static;max-height:280px}
  .wl-form-grid,.wl-form-grid.cols-3{grid-template-columns:1fr}
  .wl-span-2,.wl-span-3{grid-column:auto}
  .wl-camo-grid{grid-template-columns:1fr}
  .wl-hc-quote{font-size:16px}
  .wl-detail{width:min(280px,calc(100% - 20px));top:auto;bottom:10px;right:10px;max-height:52%}
  .wl-map-legend{max-width:calc(100% - 24px)}
  .wl-people-head{padding:10px}
  .wl-timeline{padding:8px 10px;gap:8px}
  .wl-tl-mode{order:1}.wl-tl-body{order:3;flex-basis:100%}.wl-tl-now{order:2;margin-left:auto}.wl-tl-status{order:4}
}
@media (prefers-reduced-motion:reduce){
  .wl-root *,.wl-root *::before,.wl-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
}

/* ============================================================
   v2 · 快捷键 / 存档 / AI 共创 / 舞台信息边栏 / 章节工坊
   ============================================================ */
.wl-topbar{gap:10px;padding:0 16px}
.wl-project-btn{margin-left:0}
.wl-brand-copy{min-width:44px}
.wl-nav-btn{padding:0 11px}
.wl-top-right{gap:6px}
.wl-top-tools{display:flex;align-items:center;gap:1px;margin-right:2px}
.wl-top-tool{width:31px;height:31px;border-radius:8px;display:grid;place-items:center;border:none;background:transparent;color:var(--wl-muted);cursor:pointer;flex:none;padding:0}
.wl-top-tool:hover:not(:disabled){background:var(--wl-hover);color:var(--wl-text)}
.wl-top-tool:focus-visible{outline:2px solid var(--wl-accent);outline-offset:1px}
.wl-top-tool:disabled{opacity:.3;cursor:not-allowed}
.wl-top-help{color:var(--wl-faint)}
.wl-top-search{min-width:150px;padding:0 8px 0 10px;gap:6px}
.wl-top-search span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-page-desc{max-width:820px;line-height:1.6}
.wl-page-sub{margin:5px 0 0;max-width:920px;color:var(--wl-muted);font-size:12.5px;line-height:1.6}
.wl-page-actions{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.wl-linkbtn{border:none;background:transparent;color:var(--wl-accent);font-size:12px;font-weight:600;cursor:pointer;padding:0;text-align:left}
.wl-linkbtn:hover{text-decoration:underline}
.wl-badge.is-gold{background:color-mix(in srgb,#e0a13a 16%,transparent);color:#9a6a1a;border:1px solid color-mix(in srgb,#e0a13a 36%,transparent)}
.wl-badge.is-high{background:color-mix(in srgb,var(--wl-danger) 14%,transparent);color:var(--wl-danger)}
.wl-badge.is-medium{background:color-mix(in srgb,var(--wl-warn) 16%,transparent);color:color-mix(in srgb,var(--wl-warn) 75%,var(--wl-text))}
.wl-badge.is-low{background:var(--wl-hover);color:var(--wl-faint)}
.wl-foot-note{font-size:11.5px;color:var(--wl-muted);line-height:1.5}
.wl-row-act{border:none;background:transparent;color:var(--wl-dim);width:22px;height:22px;border-radius:6px;display:inline-grid;place-items:center;cursor:pointer;flex:none;padding:0}
.wl-row-act:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-row-act[aria-pressed="true"]{color:#c2903f}
.wl-readonly{display:flex;align-items:center;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:7px}

/* ---------- AI studio ---------- */
.wl-modal-body.wl-ai-modal-body{padding:0;overflow:hidden;display:flex;flex-direction:column;min-height:0}
.wl-ai-studio{display:flex;min-height:0;flex:1;height:min(76vh,760px)}
.wl-ai-threads{width:210px;flex:none;border-right:1px solid var(--wl-border);background:var(--wl-surface);display:flex;flex-direction:column;min-height:0}
.wl-ai-threads-head{padding:12px 10px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px}
.wl-ai-threads-title{font-size:11.5px;font-weight:650;color:var(--wl-muted);display:flex;align-items:center;gap:5px;letter-spacing:.03em}
.wl-ai-thread-list{flex:1;min-height:0;overflow:auto;padding:0 6px 10px;display:flex;flex-direction:column;gap:3px}
.wl-ai-empty-small,.wl-side-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);padding:8px 8px;background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:9px}
.wl-side-empty.small{padding:6px 8px;font-size:11px}
.wl-ai-thread{display:flex;align-items:center;gap:2px;border-radius:9px;padding:2px 3px 2px 0}
.wl-ai-thread:hover{background:var(--wl-hover)}
.wl-ai-thread.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-ai-thread-main{flex:1;min-width:0;border:none;background:transparent;text-align:left;cursor:pointer;padding:6px 7px;display:flex;flex-direction:column;gap:2px;color:var(--wl-text)}
.wl-ai-thread-title{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-ai-thread-meta{font-size:10px;color:var(--wl-muted)}
.wl-ai-main{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0;padding:12px 14px 12px;gap:8px;background:var(--wl-overlay)}
.wl-ai-mode-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;flex:none}
.wl-ai-context-summary{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--wl-faint);flex:none}
.wl-ai-context-summary>button{margin-left:auto}
.wl-ai-context{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:10px 12px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;flex:none;max-height:230px;overflow:auto}
.wl-ai-context-col{min-width:0;display:flex;flex-direction:column;gap:8px}
.wl-ai-conflict-box{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:9px 11px;display:flex;flex-direction:column;gap:7px;flex:none}
.wl-ai-conflict-head{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.wl-ai-conflict-sides{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wl-ai-side{background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:3px;min-width:0}
.wl-ai-side b{font-size:12px}
.wl-ai-side span{font-size:11.5px;color:var(--wl-muted);line-height:1.55}
.wl-ai-plan-chips{display:flex;gap:5px;flex-wrap:wrap}
.wl-ai-messages{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding:4px 2px 6px;scroll-behavior:smooth}
.wl-ai-msg{display:flex;flex-direction:column;gap:3px;max-width:88%;flex:none}
.wl-ai-msg.is-user{align-self:flex-end;align-items:flex-end}
.wl-ai-msg.is-assistant{align-self:flex-start;align-items:flex-start}
.wl-ai-msg-role{font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:0 3px}
.wl-ai-msg-body{font-size:13px;line-height:1.72;white-space:pre-wrap;word-break:break-word;border-radius:12px;padding:9px 12px;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text)}
.wl-ai-msg.is-user .wl-ai-msg-body{background:var(--wl-accent);border-color:var(--wl-accent);color:#fff}
.wl-ai-msg.is-loading .wl-ai-msg-body{display:flex;align-items:center;gap:7px;color:var(--wl-muted);background:var(--wl-surface2);font-size:12px}
.wl-ai-empty{flex:1;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:9px;padding:10px 6px;min-height:180px}
.wl-ai-empty-icon{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--wl-sel);color:var(--wl-accent);margin-bottom:4px}
.wl-ai-empty h3{margin:0;font-size:16px;font-weight:680}
.wl-ai-empty p{margin:0 0 4px;font-size:12.5px;line-height:1.65;color:var(--wl-muted);max-width:480px}
.wl-ai-starter{border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:10px;padding:7px 11px;font-size:12px;line-height:1.45;text-align:left;cursor:pointer;max-width:100%}
.wl-ai-starter:hover{border-color:var(--wl-sel-border);background:var(--wl-sel)}
.wl-ai-composer{flex:none;border-top:1px solid var(--wl-border);padding-top:9px;display:flex;flex-direction:column;gap:7px;background:var(--wl-overlay)}
.wl-ai-input{width:100%;min-height:74px;max-height:190px;resize:vertical;border:1px solid var(--wl-border);background:var(--wl-surface);color:var(--wl-text);border-radius:11px;padding:9px 11px;font-size:13px;line-height:1.6;font-family:inherit;outline:none}
.wl-ai-input:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-ai-composer-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-ai-error{display:flex;align-items:flex-start;gap:7px;border:1px solid color-mix(in srgb,var(--wl-danger) 35%,transparent);background:color-mix(in srgb,var(--wl-danger) 8%,transparent);color:var(--wl-danger);border-radius:9px;padding:7px 9px;font-size:12px;line-height:1.55;flex:none}
.wl-ai-error .wl-row-act{color:var(--wl-danger);margin-left:auto}
.wl-ai-preview{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:10px;padding-right:3px}
.wl-ai-preview-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;position:sticky;top:0;background:var(--wl-overlay);padding-bottom:6px;z-index:1}
.wl-ai-preview-head h3{margin:0 0 2px;font-size:15px}
.wl-ai-preview-head p{margin:0}
.wl-ai-result-box{background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:10px;padding:9px 11px;display:flex;flex-direction:column;gap:4px;font-size:12.5px;line-height:1.6}
.wl-ai-result-box b{font-size:11.5px;color:var(--wl-muted);font-weight:650}
.wl-ai-result-box p{margin:0;white-space:pre-wrap}
.wl-ai-extra-lore{border:1px solid var(--wl-border);border-radius:8px;padding:7px 9px;background:var(--wl-surface2);display:flex;flex-direction:column;gap:4px}
.wl-ai-extra-lore>div{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-ai-extra-lore p{margin:0;font-size:12px;line-height:1.6;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-ai-extra-list{display:flex;flex-direction:column;gap:6px;border-top:1px dashed var(--wl-border);padding-top:7px}
.wl-ai-preview-actions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap;padding:3px 0 10px}
.wl-ai-draft-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-ai-draft-head h3{margin:0 0 2px;font-size:15px}
.wl-ai-draft-badges{display:flex;gap:5px;flex-wrap:wrap}
.wl-ai-unresolved{font-size:11.5px;line-height:1.6;color:#9a6a1a;background:color-mix(in srgb,#e0a13a 10%,transparent);border:1px solid color-mix(in srgb,#e0a13a 30%,transparent);border-radius:8px;padding:7px 9px}
.wl-ai-unresolved b{display:block;font-weight:650}
.wl-ai-draft-chapters{display:flex;flex-direction:column;gap:8px}
.wl-ai-chapter-preview{border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface);overflow:hidden}
.wl-ai-chapter-preview>summary{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:8px 10px;cursor:pointer;font-size:12.5px;list-style:none}
.wl-ai-chapter-preview>summary::-webkit-details-marker{display:none}
.wl-ai-chapter-preview>summary::before{content:'▸';color:var(--wl-muted);font-size:11px;margin-right:1px}
.wl-ai-chapter-preview[open]>summary::before{content:'▾'}
.wl-ai-chapter-meta{font-size:11px;color:var(--wl-muted);padding:0 11px 5px 24px;line-height:1.6}
.wl-ai-pre{white-space:pre-wrap;word-break:break-word;margin:0}
.wl-ai-chapter-body{font-size:12.5px;line-height:1.78;padding:2px 12px 10px;max-height:260px;overflow:auto;color:var(--wl-text)}
.wl-ai-chapter-events{padding:0 12px 10px;display:flex;flex-direction:column;gap:4px}
.wl-ai-event-preview{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;background:var(--wl-surface2);border-radius:7px;padding:4px 7px}
.wl-ai-draft-block{display:flex;flex-direction:column;gap:6px}
.wl-ai-draft-block-title{font-size:11.5px;font-weight:650;color:var(--wl-muted);letter-spacing:.03em}
.wl-ai-draft-summary{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-ai-reconcile-result{display:flex;flex-direction:column;gap:9px}

/* ---------- saves & shortcuts ---------- */
.wl-saves-modal{display:flex;flex-direction:column;gap:18px;padding-bottom:4px}
.wl-save-form{display:flex;flex-direction:column;gap:10px;background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:12px;padding:12px}
.wl-save-form .wl-btn{align-self:flex-start}
.wl-save-lists{display:flex;flex-direction:column;gap:16px}
.wl-save-section{display:flex;flex-direction:column;gap:7px}
.wl-save-section-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:650;color:var(--wl-faint)}
.wl-save-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;border:1px solid var(--wl-border);border-radius:10px;padding:9px 11px;background:var(--wl-surface)}
.wl-save-copy{flex:1;min-width:180px;display:flex;flex-direction:column;gap:2px}
.wl-save-name{font-size:12.5px;font-weight:650;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-save-actions{display:flex;gap:5px;flex-wrap:wrap}
.wl-save-tip{display:flex;gap:7px;align-items:flex-start;font-size:11.5px;line-height:1.65;color:var(--wl-muted);background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:9px;padding:8px 10px}
.wl-shortcuts{display:flex;flex-direction:column;gap:16px;padding-bottom:6px}
.wl-shortcut-group{display:flex;flex-direction:column;gap:4px}
.wl-shortcut-title{font-size:12px;font-weight:680;color:var(--wl-faint);letter-spacing:.03em}
.wl-shortcut-row{display:flex;align-items:baseline;gap:10px;padding:5px 0;border-bottom:1px dashed var(--wl-border);font-size:12px;line-height:1.6}
.wl-shortcut-row kbd{flex:none;min-width:170px;font-family:inherit;font-size:11px;font-weight:600;color:var(--wl-text);background:var(--wl-surface2);border:1px solid var(--wl-border);border-bottom-width:2px;border-radius:6px;padding:2px 7px;white-space:normal}
.wl-shortcut-row span{color:var(--wl-faint)}

/* ---------- stage: info sidebar ---------- */
.wl-stage-side-rich{width:304px;padding:0;gap:0;overflow:auto;position:relative}
.wl-side-quick{display:flex;gap:5px;flex-wrap:wrap;padding:10px 9px 8px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);position:sticky;top:0;z-index:4}
.wl-side-quick .wl-btn{flex:1 1 auto;justify-content:center}
.wl-side-section{border-bottom:1px solid var(--wl-border);padding:0 9px}
.wl-side-section:last-child{border-bottom:none;padding-bottom:8px}
.wl-side-section-head{display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:37px}
.wl-side-toggle{flex:1;min-width:0;display:flex;align-items:center;gap:5px;border:none;background:transparent;color:var(--wl-text);font-size:12px;font-weight:650;cursor:pointer;padding:6px 2px;text-align:left}
.wl-side-toggle:hover{color:var(--wl-accent)}
.wl-side-sec-icon{color:var(--wl-muted);flex:none}
.wl-side-section-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-section-count{flex:none;font-size:10.5px;color:var(--wl-dim);font-weight:500;padding:1px 5px;border-radius:6px;background:var(--wl-surface2);white-space:nowrap}
.wl-side-section-actions{display:flex;align-items:center;gap:1px;flex:none}
.wl-side-section-body{padding:0 0 10px}
.wl-side-list{display:flex;flex-direction:column;gap:2px}
.wl-side-layer{display:flex;align-items:center;gap:3px;border-radius:8px;padding:1px 2px}
.wl-side-layer:hover{background:var(--wl-hover)}
.wl-side-layer.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-side-layer-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 4px;text-align:left;font-size:12px}
.wl-side-layer-dot,.wl-series-dot,.wl-lore-dot,.wl-route-dot{width:9px;height:9px;border-radius:3px;flex:none;display:inline-block}
.wl-side-layer-name,.wl-series-dot+.wl-side-row-name{font-weight:600}
.wl-side-layer-name{flex:none;max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-layer-kind{font-size:10px;color:var(--wl-dim);white-space:nowrap}
.wl-side-layer-scope{font-size:10px;color:var(--wl-muted);white-space:nowrap;max-width:70px;overflow:hidden;text-overflow:ellipsis}
.wl-side-count{font-size:10px;color:var(--wl-dim);white-space:nowrap;flex:none;margin-left:auto;padding-left:4px}
.wl-side-note{font-size:11px;line-height:1.6;color:var(--wl-muted);padding:6px 7px;background:var(--wl-surface2);border-radius:8px;margin-top:5px}
.wl-filter-group{display:flex;flex-direction:column;gap:5px}
.wl-filter-group-title{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:650;color:var(--wl-muted)}
.wl-filter-row{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--wl-faint)}
.wl-chip-row{display:flex;flex-wrap:wrap;gap:4px}
.wl-chip-row .wl-chip{height:21px;font-size:10.5px;padding:0 7px}
.wl-lore-group{display:flex;flex-direction:column;gap:2px}
.wl-lore-group-title{display:flex;align-items:center;gap:5px;font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:4px 2px 2px}
.wl-lore-badge{width:24px;height:24px;border-radius:7px;display:inline-grid;place-items:center;color:#fff;background:var(--lore-color,#8796a8);font-size:11.5px;font-weight:700;flex:none}
.wl-lore-badge.sm{width:19px;height:19px;border-radius:5px;font-size:10px}
.wl-route-badge{width:28px;height:28px;border-radius:8px;display:inline-grid;place-items:center;background:color-mix(in srgb,var(--route-color,#8b7a63) 16%,transparent);color:var(--route-color,#8b7a63);flex:none}
.wl-route-dot{width:10px;height:10px;border-radius:50%}
.wl-side-row{display:flex;align-items:center;gap:2px;border-radius:8px;min-width:0}
.wl-side-row:hover{background:var(--wl-hover)}
.wl-side-row.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-side-row-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 4px;text-align:left;font-size:12px;line-height:1.35}
.wl-side-row-name{flex:0 1 auto;min-width:0;max-width:58%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:550}
.wl-side-row-sub{flex:1 1 auto;min-width:0;font-size:10.5px;color:var(--wl-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-flag{font-size:9.5px;font-weight:700;color:#9a6a1a;background:color-mix(in srgb,#e0a13a 16%,transparent);border:1px solid color-mix(in srgb,#e0a13a 35%,transparent);border-radius:4px;padding:0 3px;line-height:15px}
.wl-side-layer-hint{font-size:10px;color:var(--wl-dim);align-self:center;margin-right:auto;padding-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-side-section-actions .wl-side-layer-hint{max-width:64px}
.wl-region-tree{display:flex;flex-direction:column;gap:1px}
.wl-tree-row{display:flex;align-items:center;gap:2px;border-radius:8px;min-width:0}
.wl-tree-row:hover{background:var(--wl-hover)}
.wl-tree-row.is-active{background:var(--wl-sel);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-tree-lead{display:flex;align-items:center;gap:1px;flex:1;min-width:0}
.wl-tree-caret{width:18px;height:22px;display:inline-grid;place-items:center;border:none;background:transparent;color:var(--wl-dim);cursor:pointer;flex:none;padding:0;border-radius:5px}
.wl-tree-caret:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-tree-caret-spacer{width:18px;flex:none}
.wl-tree-main{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:5px 3px;text-align:left;font-size:12px;line-height:1.35}
.wl-tree-name{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:550}
.wl-tree-count{font-size:10px;color:var(--wl-dim);flex:none;padding-right:2px}
.wl-layer-dot{width:8px;height:8px;flex:none;display:inline-block}
.wl-layer-mini{font-size:9px;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:5px;padding:0 3px;line-height:14px;flex:none}
.wl-series-group{display:flex;flex-direction:column;gap:2px;border:1px solid var(--wl-border);border-radius:9px;padding:4px;background:var(--wl-surface2)}
.wl-series-head{display:flex;align-items:center;gap:1px;flex-wrap:nowrap}
.wl-series-head .wl-side-row-main{padding:4px 3px;gap:4px}
.wl-series-head .wl-side-row-name{max-width:110px;font-weight:650}
.wl-series-head .wl-side-row-sub{font-size:10px;flex:1 1 40px;text-align:right}
.wl-series-head .wl-side-row-sub{display:none}
.wl-series-head .wl-side-row-name{max-width:none;flex:1}
.wl-series-head .wl-side-count{padding-left:2px}
.wl-chapter-list{display:flex;flex-direction:column;gap:1px;padding-left:8px;border-left:1px solid var(--wl-border);margin-left:8px}
.wl-chapter-row{padding:0;gap:2px}
.wl-chapter-row .wl-side-row-main{gap:5px;padding:4px 3px}
.wl-chapter-row .wl-side-row-name{max-width:120px;font-weight:550}
.wl-chapter-row .wl-side-row-sub{font-size:10px;text-align:right;flex:1 1 40px}
.wl-chapter-index{font-size:9.5px;font-weight:650;color:var(--wl-muted);background:var(--wl-surface);border:1px solid var(--wl-border);border-radius:4px;min-width:20px;height:17px;display:inline-grid;place-items:center;flex:none;font-variant-numeric:tabular-nums}
.wl-ch-status{height:17px;font-size:9px;padding:0 4px;flex:none}
.wl-ch-status.is-active{background:var(--wl-accent);color:#fff}
.wl-ch-status.is-past{background:var(--wl-hover);color:var(--wl-faint)}
.wl-ch-status.is-future{background:transparent;border:1px dashed var(--wl-border2);color:var(--wl-muted)}
.wl-ch-status.is-other{opacity:.55}
.wl-anchor-act{width:20px}
.wl-picked-index{font-size:9.5px;font-weight:700;color:#fff;background:var(--wl-accent);border-radius:50%;width:17px;height:17px;display:inline-grid;place-items:center;flex:none}
.wl-insp-side-row .wl-side-row-name{max-width:135px}
.wl-nav-empty{padding:12px 8px;display:flex;flex-direction:column;gap:8px;font-size:12px;line-height:1.65;color:var(--wl-muted)}
.wl-nav-empty p{margin:0}

/* stage overlays v2 */
.wl-layer-tabs{position:absolute;left:12px;top:12px;z-index:6;display:flex;align-items:center;gap:4px;max-width:calc(100% - 340px);overflow:auto;background:color-mix(in srgb,var(--wl-overlay) 90%,transparent);border:1px solid var(--wl-border);border-radius:11px;padding:3px;box-shadow:0 3px 12px rgba(0,0,0,.08);backdrop-filter:blur(8px)}
.wl-layer-tab{display:inline-flex;align-items:center;gap:5px;height:27px;padding:0 9px;border:none;border-radius:8px;background:transparent;color:var(--wl-muted);font-size:11.5px;font-weight:550;cursor:pointer;white-space:nowrap;flex:none}
.wl-layer-tab:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-layer-tab.is-active{background:var(--wl-surface);color:var(--wl-text);font-weight:650;box-shadow:0 0 0 1px var(--wl-border),0 1px 3px rgba(0,0,0,.08)}
.wl-layer-tab-dot{width:8px;height:8px;border-radius:3px;flex:none}
.wl-layer-tab-scope{font-size:10px;color:var(--wl-dim);max-width:82px;overflow:hidden;text-overflow:ellipsis}
.wl-map-legend-v2{top:auto;bottom:12px;left:12px;max-width:calc(100% - 70px);padding:6px 9px;font-size:10.5px;gap:7px 10px;line-height:1.4;border-radius:10px}
.wl-legend-lore{display:inline-block;width:10px;height:10px;border-radius:3px;background:#5f9b58;border:1px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}
.wl-legend-route{display:inline-block;width:16px;height:0;border-top:2px dashed #8b7a63}
.wl-detail-rich{width:330px;max-height:calc(100% - 72px);display:flex;flex-direction:column;gap:9px;z-index:7}
.wl-detail-rich .wl-detail-excerpt{max-height:150px}
.wl-detail-rich .wl-detail-meta{background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:9px;padding:8px 9px}
.wl-detail-rich .wl-detail-actions{border-top:1px dashed var(--wl-border);padding-top:8px}
.wl-route-endpoints{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-route-end{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--wl-border);background:var(--wl-surface2);color:var(--wl-text);border-radius:8px;padding:4px 8px;font-size:12px;font-weight:600;cursor:pointer}
.wl-route-end:hover{border-color:var(--wl-accent);color:var(--wl-accent)}
.wl-route-condition{border:1px solid color-mix(in srgb,#d97757 35%,transparent);background:color-mix(in srgb,#d97757 8%,transparent);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;font-size:12px;line-height:1.6}
.wl-route-condition b{font-size:10.5px;color:var(--wl-muted);font-weight:650;letter-spacing:.03em}
.wl-route-preview{display:flex;flex-direction:column;gap:6px}
.wl-route-preview-svg{width:100%;height:150px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2)}

/* timeline v2 */
.wl-tl{flex:none;display:flex;flex-direction:column;gap:6px;border:1px solid var(--wl-border);border-radius:12px;background:var(--wl-surface);padding:9px 12px 7px}
.wl-tl-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-tl-label{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:650;color:var(--wl-muted);letter-spacing:.03em;flex:none}
.wl-tl-select{height:29px;max-width:230px;width:auto;font-size:12px;flex:none}
.wl-tl-now{flex:1;min-width:180px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:var(--wl-faint)}
.wl-tl-sub{font-size:10.5px;color:var(--wl-muted)}
.wl-tl-play{display:flex;align-items:center;gap:7px;flex:none;width:auto;height:auto;border:none;background:transparent;border-radius:0}
.wl-tl-value{font-size:12.5px;font-variant-numeric:tabular-nums;min-width:58px;text-align:right}
.wl-tl-play .wl-btn{height:27px}
.wl-tl-track-wrap{padding:2px 0 0}
.wl-tl-track{position:relative;height:28px;display:flex;align-items:center;margin:0 3px}
.wl-tl-rail{position:absolute;left:0;right:0;top:15px;height:5px;border-radius:99px;background:var(--wl-border);pointer-events:none}
.wl-tl-progress{position:absolute;left:0;top:15px;height:5px;border-radius:99px;background:color-mix(in srgb,var(--wl-accent) 65%,transparent);pointer-events:none}
.wl-tl-thumb{position:absolute;top:10px;width:15px;height:15px;border-radius:50%;background:var(--wl-accent);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.28);transform:translateX(-50%);z-index:2;pointer-events:none}
.wl-tl-range{position:absolute;left:0;top:0;width:100%;height:28px;margin:0;opacity:0;cursor:pointer;z-index:3}
.wl-tl-track:hover .wl-tl-rail{background:var(--wl-border2)}
.wl-tl-tick{position:absolute;top:4px;transform:translateX(-50%);width:12px;height:20px;border:none;background:transparent;cursor:pointer;padding:0;z-index:4;display:grid;place-items:start center}
.wl-tl-tick-dot{display:block;width:2px;height:11px;border-radius:2px;background:var(--wl-border2);margin-top:2px}
.wl-tl-tick.is-event .wl-tl-tick-dot{background:#d97757;opacity:.7}
.wl-tl-tick.is-chapter .wl-tl-tick-dot{height:14px;width:3px;background:#3b6ea5}
.wl-tl-tick.is-chapter.is-fuzzy .wl-tl-tick-dot{background:repeating-linear-gradient(to bottom,#7b6bd6 0 3px,transparent 3px 6px);width:3px}
.wl-tl-tick.is-future .wl-tl-tick-dot{opacity:.35}
.wl-tl-tick.is-active .wl-tl-tick-dot{background:var(--wl-accent);opacity:1;box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 24%,transparent)}
.wl-tl-tick:hover .wl-tl-tick-dot{transform:scaleX(1.7)}
.wl-tl-bottom{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:10.5px;color:var(--wl-dim)}
.wl-tl-hint{display:flex;align-items:center;gap:4px;color:var(--wl-muted);font-size:10.5px;line-height:1.45;text-align:center;flex:1}
.wl-tl-bound{font-variant-numeric:tabular-nums;white-space:nowrap}
.wl-stage-side-rich .wl-side-section .wl-chip.is-active{color:#fff}

/* ---------- story workshop ---------- */
.wl-workshop-page{max-width:none;padding:18px 22px 30px;display:flex;flex-direction:column;gap:10px;min-height:100%}
.wl-workshop-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-workshop-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:12px;align-items:start;flex:1;min-height:0}
.wl-story-nav{border:1px solid var(--wl-border);border-radius:13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:0;max-height:calc(100vh - 235px);min-height:300px;overflow:auto;position:sticky;top:0}
.wl-story-nav-head{display:flex;align-items:center;justify-content:space-between;padding:10px 9px 8px 12px;border-bottom:1px solid var(--wl-border);position:sticky;top:0;background:var(--wl-surface);z-index:2}
.wl-story-nav-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:680;color:var(--wl-faint);letter-spacing:.03em}
.wl-story-nav-list{padding:8px 7px;display:flex;flex-direction:column;gap:8px}
.wl-nav-series{border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface2);padding:5px}
.wl-nav-series.is-active{border-color:var(--wl-sel-border);box-shadow:0 0 0 2px color-mix(in srgb,var(--wl-accent) 10%,transparent)}
.wl-nav-series-head{display:flex;align-items:center;gap:1px}
.wl-nav-series-main{flex:1;min-width:0;display:flex;align-items:center;gap:5px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;padding:4px 3px;text-align:left;font-size:12px;font-weight:650}
.wl-nav-series-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.wl-nav-series-count{font-size:10px;color:var(--wl-dim);white-space:nowrap;flex:none}
.wl-nav-series-meta{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:0 4px 4px 22px}
.wl-nav-series-meta .wl-badge{height:17px;font-size:9.5px;padding:0 5px}
.wl-nav-chapters{display:flex;flex-direction:column;gap:2px;padding:2px 0 1px 10px;border-left:1px solid var(--wl-border);margin-left:10px}
.wl-nav-chapter{display:flex;align-items:center;gap:7px;border:none;background:transparent;color:var(--wl-faint);text-align:left;cursor:pointer;padding:5px 6px;border-radius:7px;width:100%}
.wl-nav-chapter:hover{background:var(--wl-hover);color:var(--wl-text)}
.wl-nav-chapter.is-active{background:var(--wl-sel);color:var(--wl-text);box-shadow:inset 0 0 0 1px var(--wl-sel-border)}
.wl-nav-chapter-order{font-size:10px;font-weight:650;color:var(--wl-dim);flex:none;font-variant-numeric:tabular-nums}
.wl-nav-chapter-copy{min-width:0;display:flex;flex-direction:column;gap:1px}
.wl-nav-chapter-title{font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-nav-chapter-sub{font-size:10px;color:var(--wl-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-nav-chapters-empty{padding:4px 6px 4px 22px;font-size:11px;color:var(--wl-muted);display:flex;flex-direction:column;gap:3px;align-items:flex-start}
.wl-workshop-main{min-width:0;display:flex;flex-direction:column;gap:12px}
.wl-ch-editor{border:1px solid var(--wl-border);border-radius:14px;background:var(--wl-surface);display:flex;flex-direction:column;overflow:hidden;min-height:640px}
.wl-ch-editor-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--wl-border);background:var(--wl-surface);flex:none}
.wl-ch-breadcrumb{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;font-size:12px}
.wl-ch-editor-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-ch-save-state{font-size:11px;color:var(--wl-muted);white-space:nowrap}
.wl-ch-save-state.is-dirty{color:#b07a16}
.wl-ch-save-state.is-saved{color:var(--wl-success)}
.wl-ch-editor-body{display:grid;grid-template-columns:minmax(0,1fr) 302px;flex:1;min-height:0;align-items:start}
.wl-ch-main{min-width:0;padding:14px 16px 18px;display:flex;flex-direction:column;gap:8px;border-right:1px solid var(--wl-border);min-height:580px}
.wl-ch-title-input{width:100%;border:none;background:transparent;color:var(--wl-text);font-size:22px;font-weight:700;line-height:1.35;padding:2px 0;font-family:inherit;outline:none;letter-spacing:.01em}
.wl-ch-title-input::placeholder{color:var(--wl-dim)}
.wl-ch-summary-input{width:100%;resize:vertical;border:none;background:var(--wl-surface2);color:var(--wl-faint);border-radius:9px;padding:7px 9px;font-size:12.5px;line-height:1.6;font-family:inherit;min-height:48px;outline:none}
.wl-ch-summary-input:focus{box-shadow:0 0 0 2px var(--wl-sel-border)}
.wl-ch-content{width:100%;flex:1;min-height:360px;resize:vertical;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-overlay);color:var(--wl-text);padding:14px 16px;font-size:14.5px;line-height:1.95;font-family:Georgia,'Songti SC','Noto Serif SC',serif;outline:none;letter-spacing:.01em;tab-size:2}
.wl-ch-content:focus{border-color:var(--wl-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--wl-accent) 12%,transparent)}
.wl-ch-content::placeholder{color:var(--wl-dim);line-height:1.9}
.wl-ch-statusline{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11px;color:var(--wl-muted);line-height:1.5;flex-wrap:wrap}
.wl-ch-events{border-top:1px dashed var(--wl-border);padding-top:10px;display:flex;flex-direction:column;gap:7px}
.wl-ch-block-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-ch-block-title{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:680;color:var(--wl-faint);letter-spacing:.02em}
.wl-ch-block-title .wl-side-count{margin-left:2px}
.wl-ch-event-row{display:flex;align-items:center;gap:4px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:3px 4px 3px 0}
.wl-ch-event-main{flex:1;min-width:0;display:flex;align-items:flex-start;gap:8px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;text-align:left;padding:4px 7px;border-radius:7px}
.wl-ch-event-main:hover{background:var(--wl-hover)}
.wl-ch-event-at{font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--wl-muted);white-space:nowrap;flex:none;padding-top:1px}
.wl-ch-event-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;font-size:12px}
.wl-ch-event-copy b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wl-ch-meta{border-left:none;background:var(--wl-surface);display:flex;flex-direction:column;gap:0;min-width:0;padding-bottom:10px}
.wl-ch-meta-block{padding:12px 13px;border-bottom:1px solid var(--wl-border);display:flex;flex-direction:column;gap:7px}
.wl-ch-meta-block:last-child{border-bottom:none}
.wl-ch-meta-block .wl-field{gap:3px}
.wl-ch-meta-block .wl-field-label{font-size:11px;font-weight:600;color:var(--wl-muted)}
.wl-ch-meta-block .wl-field-hint{font-size:10.5px;line-height:1.5}
.wl-ch-meta-block .wl-form-grid{gap:6px}
.wl-ch-meta-block .wl-checklist-list{max-height:130px}
.wl-ch-meta-block .wl-select-sm,.wl-ch-meta-block .wl-input-sm{font-size:11.5px}
.wl-readonly{height:29px;padding:0 8px;font-size:11.5px}
.wl-ch-time-preview{display:flex;flex-direction:column;gap:3px;font-size:11.5px;line-height:1.5;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:7px 8px}
.wl-ch-time-preview b{font-weight:650;color:var(--wl-text)}
.wl-note-item{font-size:11.5px;line-height:1.6;color:var(--wl-faint);background:var(--wl-surface2);border-left:2px solid var(--wl-accent);border-radius:0 7px 7px 0;padding:6px 8px}
.wl-series-overview{border:1px solid var(--wl-border);border-radius:14px;background:var(--wl-surface);padding:16px;display:flex;flex-direction:column;gap:10px;min-height:300px}
.wl-series-overview-head{display:flex;flex-direction:column;gap:5px}
.wl-series-overview-title{margin:2px 0 0;font-size:20px;font-weight:700}
.wl-series-overview-desc{margin:0;font-size:12.5px;line-height:1.65;color:var(--wl-muted);max-width:720px}
.wl-chapter-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}
.wl-chapter-card{display:flex;flex-direction:column;gap:5px;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface2);padding:10px 11px;text-align:left;cursor:pointer;color:var(--wl-text)}
.wl-chapter-card:hover{border-color:var(--wl-sel-border);background:var(--wl-sel)}
.wl-chapter-card-top{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-chapter-card-title{font-size:13px;font-weight:650}
.wl-chapter-card-sum{font-size:11.5px;line-height:1.55;color:var(--wl-muted)}
.wl-lore-view,.wl-events-view{display:flex;flex-direction:column;gap:10px}
.wl-lore-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between}
.wl-lore-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:9px}
.wl-lore-card{border:1px solid var(--wl-border);border-radius:12px;padding:12px 13px;background:var(--wl-surface);display:flex;flex-direction:column;gap:7px}
.wl-lore-card-title{margin:0;font-size:13px;font-weight:650;display:flex;align-items:center;gap:5px;flex-wrap:wrap;flex:1}
.wl-lore-card-text{margin:0;font-size:12px;line-height:1.65;color:var(--wl-faint);white-space:pre-wrap;word-break:break-word}
.wl-lore-card-meta{display:flex;align-items:center;gap:5px 9px;flex-wrap:wrap;font-size:10.5px;color:var(--wl-muted)}
.wl-lore-card-meta span{display:inline-flex;align-items:center;gap:3px}
.wl-event-row{display:flex;align-items:stretch;gap:4px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:2px 3px 2px 0}
.wl-event-main{flex:1;min-width:0;display:flex;align-items:flex-start;gap:9px;border:none;background:transparent;color:var(--wl-text);cursor:pointer;text-align:left;padding:6px 8px;border-radius:7px}
.wl-event-main:hover{background:var(--wl-hover)}
.wl-event-time{font-size:10.5px;font-variant-numeric:tabular-nums;color:var(--wl-muted);white-space:nowrap;flex:none;padding-top:2px}
.wl-event-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:12.5px}
.wl-event-copy b{font-weight:600}

/* responsive v2 */
@media (max-width:1280px){
  .wl-top-search{min-width:0;width:34px;padding:0;justify-content:center}
  .wl-top-search span,.wl-top-search kbd{display:none}
  .wl-top-help{display:none}
  .wl-workshop-layout{grid-template-columns:220px minmax(0,1fr)}
  .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) 274px}
}
@media (max-width:1040px){
  .wl-nav-btn{padding:0 8px;font-size:12px;gap:4px}
  .wl-nav-btn .wl-nav-label{display:none}
  .wl-stage-side-rich{width:270px}
  .wl-detail-rich{width:300px}
  .wl-ch-editor-body{grid-template-columns:1fr}
  .wl-ch-main{border-right:none;border-bottom:1px solid var(--wl-border);min-height:460px}
  .wl-ch-meta{display:grid;grid-template-columns:1fr 1fr;gap:0}
  .wl-ch-meta-block{border-right:1px solid var(--wl-border)}
  .wl-ai-threads{width:170px}
}
@media (max-width:900px){
  .wl-stage-side-rich{width:238px}
  .wl-workshop-layout{grid-template-columns:1fr}
  .wl-story-nav{position:static;max-height:280px;min-height:0}
  .wl-story-nav-list{flex-direction:row;overflow:auto;align-items:flex-start}
  .wl-nav-series{min-width:190px;max-width:220px}
  .wl-ch-meta{grid-template-columns:1fr}
  .wl-ch-meta-block{border-right:none}
  .wl-ai-context{grid-template-columns:1fr;max-height:200px}
  .wl-ai-threads{width:150px}
  .wl-detail-rich{width:min(300px,calc(100% - 24px));max-height:62%}
}
@media (max-width:760px){
  .wl-stage-side-rich{display:none}
  .wl-stage.is-mobile-open .wl-stage-side-rich{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:30;width:min(300px,88%);box-shadow:0 12px 36px rgba(0,0,0,.28);background:var(--wl-overlay)}
  .wl-topbar{gap:6px;padding:0 9px}
  .wl-brand-copy{display:none}
  .wl-project-btn{max-width:116px;padding:5px 7px}
  .wl-top-right{gap:4px}
  .wl-top-tools{gap:0}
  .wl-top-tool{width:28px;height:28px}
  .wl-top-right>.wl-btn{padding:0 9px;height:31px}
  .wl-nav-btn{padding:0 7px;height:30px}
  .wl-stage-wrap{padding:8px;gap:8px}
  .wl-stage-hint{display:none}
  .wl-layer-tabs{max-width:calc(100% - 24px);top:8px;left:8px}
  .wl-map-legend-v2{bottom:8px;left:8px;max-width:calc(100% - 60px);font-size:10px}
  .wl-detail-rich{top:auto;bottom:8px;right:8px;width:min(300px,calc(100% - 16px));max-height:56%}
  .wl-tl{padding:7px 9px 5px}
  .wl-tl-select{max-width:170px;height:28px}
  .wl-tl-play{width:auto}
  .wl-tl-now{flex:1 1 100%;order:3;min-width:0}
  .wl-ai-studio{flex-direction:column;height:min(80vh,760px)}
  .wl-ai-threads{width:auto;border-right:none;border-bottom:1px solid var(--wl-border);max-height:130px;flex:none}
  .wl-ai-thread-list{flex-direction:row;overflow-x:auto;flex:none;padding-bottom:6px}
  .wl-ai-thread{min-width:140px;max-width:170px;flex:none;background:var(--wl-surface2)}
  .wl-ai-empty-small{min-width:190px;flex:none;padding:6px 8px}
  .wl-ai-context-sides,.wl-ai-conflict-sides{grid-template-columns:1fr}
  .wl-ai-messages{gap:8px}
  .wl-ai-msg{max-width:96%}
  .wl-ai-preview-head{position:static}
  .wl-workshop-page{padding:12px 10px 24px}
  .wl-ch-editor-head{padding:8px 10px}
  .wl-ch-main{padding:10px 11px 14px}
  .wl-ch-title-input{font-size:19px}
  .wl-ch-content{font-size:14px;padding:11px 12px}
  .wl-lore-grid{grid-template-columns:1fr}
  .wl-shortcut-row{flex-direction:column;gap:3px}
  .wl-shortcut-row kbd{min-width:0}
}

/* ---------- v2 · review, revision candidate, style references ---------- */
.wl-ch-style-ref{display:flex;align-items:flex-start;gap:5px;font-size:10.5px;line-height:1.55;color:var(--wl-muted);background:var(--wl-surface2);border:1px dashed var(--wl-border);border-radius:8px;padding:6px 8px}
.wl-ch-style-ref .wl-icon{color:var(--wl-accent);margin-top:1px;flex:none}
.wl-ch-meta-block .wl-textarea{font-size:11.5px}
.wl-review{display:flex;flex-direction:column;gap:10px;padding-bottom:4px}
.wl-review-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-review-kicker{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:650;color:var(--wl-muted);letter-spacing:.02em}
.wl-review-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-review-section-title{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:680;color:var(--wl-text);letter-spacing:.02em;margin-top:4px}
.wl-review-section-title .wl-side-count{margin-left:2px}
.wl-review-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);padding:8px 10px;border:1px dashed var(--wl-border);border-radius:9px;background:var(--wl-surface2)}
.wl-obs-list{display:flex;flex-direction:column;gap:7px}
.wl-obs-card{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--wl-border);border-radius:10px;padding:9px 10px;background:var(--wl-surface);transition:border-color .14s,background .14s}
.wl-obs-card.is-issue{border-left:3px solid var(--wl-danger)}
.wl-obs-card.is-note{border-left:3px solid var(--wl-border2)}
.wl-obs-card.is-checked{border-color:var(--wl-sel-border);background:color-mix(in srgb,var(--wl-accent) 4%,var(--wl-surface))}
.wl-obs-card.is-applied{opacity:.66}
.wl-obs-check{flex:none;width:24px;height:24px;border:none;background:transparent;padding:0;display:grid;place-items:center;cursor:pointer;margin-top:1px}
.wl-obs-check .wl-checkbox{width:16px;height:16px;border-radius:5px;border:1.5px solid var(--wl-border2);display:grid;place-items:center;background:var(--wl-surface);color:#fff}
.wl-obs-card.is-checked .wl-obs-check .wl-checkbox{background:var(--wl-accent);border-color:var(--wl-accent)}
.wl-obs-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.wl-obs-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-obs-summary{font-size:12.5px;line-height:1.65;color:var(--wl-text)}
.wl-obs-quote{display:flex;align-items:flex-start;gap:5px;margin:0;padding:5px 8px;border-left:2px solid var(--wl-border2);background:var(--wl-surface2);border-radius:0 7px 7px 0;font-size:11.5px;line-height:1.6;color:var(--wl-faint)}
.wl-obs-quote .wl-icon{flex:none;margin-top:2px;color:var(--wl-dim)}
.wl-obs-suggestion{font-size:11.5px;line-height:1.6;color:var(--wl-muted)}
.wl-obs-suggestion b{font-weight:650;color:var(--wl-faint);margin-right:2px}
.wl-review-revise{border-top:1px dashed var(--wl-border);padding-top:10px;display:flex;flex-direction:column;gap:7px;margin-top:2px}
.wl-revision-preview{border:1px solid var(--wl-sel-border);border-radius:12px;background:var(--wl-surface);padding:10px 11px;display:flex;flex-direction:column;gap:8px}
.wl-revision-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-revision-diffs{display:flex;flex-direction:column;gap:4px}
.wl-revision-diff{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;line-height:1.55;background:var(--wl-surface2);border-radius:7px;padding:4px 7px}
.wl-diff-del{color:var(--wl-danger);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--wl-danger) 50%,transparent)}
.wl-diff-add{color:var(--wl-success)}
.wl-revision-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.wl-revision-col{border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);min-width:0;overflow:hidden}
.wl-revision-col.is-new{border-color:var(--wl-sel-border);background:color-mix(in srgb,var(--wl-accent) 4%,var(--wl-surface2))}
.wl-revision-col>b{display:block;font-size:10.5px;font-weight:650;color:var(--wl-muted);padding:6px 9px;border-bottom:1px solid var(--wl-border)}
.wl-revision-col>pre{margin:0;padding:8px 9px;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:12px;line-height:1.75;color:var(--wl-text)}
.wl-style-modal{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.wl-style-modal .wl-save-form{gap:9px}
.wl-style-list{display:flex;flex-direction:column;gap:8px}
.wl-style-card{border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);padding:10px 12px;display:flex;flex-direction:column;gap:6px}
.wl-style-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.wl-style-head>div:first-child{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px}
.wl-style-summary{font-size:12px;line-height:1.65;color:var(--wl-faint)}
.wl-style-details{font-size:11.5px}
.wl-style-details summary{cursor:pointer;color:var(--wl-accent);font-weight:600}
.wl-style-guide{margin:6px 0 0;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:11.5px;line-height:1.7;color:var(--wl-muted);background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:8px;padding:8px 9px}
@media (max-width:760px){
  .wl-revision-cols{grid-template-columns:1fr}
  .wl-review-top{align-items:flex-start;flex-direction:column}
}

/* ---------- v3 · dual-scale timeline (year rail + event clips) ---------- */
.wl-tl-v3 .wl-tl-top{gap:7px}
.wl-tl-v3 .wl-segmented{flex:none}
.wl-tl-v3.is-events-mode{padding-bottom:8px}
.wl-tl-events{display:flex;flex-direction:column;gap:7px;margin-top:8px}
.wl-tl-event-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-tl-small{font-size:10.5px;line-height:1.5;color:var(--wl-muted);flex:1;min-width:160px}
.wl-tl-empty{display:flex;align-items:center;gap:7px;font-size:11.5px;line-height:1.6;color:var(--wl-muted);border:1px dashed var(--wl-border);border-radius:9px;padding:10px 12px;background:var(--wl-surface2)}
.wl-events-strip{display:flex;align-items:stretch;gap:7px;overflow-x:auto;padding:2px 1px 6px;scrollbar-width:thin}
.wl-event-card{flex:0 0 166px;min-width:150px;max-width:190px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface2);padding:7px 8px;display:flex;flex-direction:column;gap:4px;cursor:pointer;position:relative;transition:border-color .14s,background .14s,transform .14s,box-shadow .14s;text-align:left}
.wl-event-card:hover{border-color:var(--wl-border2);background:var(--wl-surface)}
.wl-event-card.is-past{opacity:.72}
.wl-event-card.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 9%,var(--wl-surface));box-shadow:0 0 0 2px color-mix(in srgb,var(--wl-accent) 15%,transparent)}
.wl-event-card.is-draggable{cursor:grab}
.wl-event-card.is-draggable:active{cursor:grabbing;transform:translateY(-1px)}
.wl-event-card-head{display:flex;align-items:center;gap:4px;color:var(--wl-muted)}
.wl-event-grip{display:inline-flex;align-items:center;color:var(--wl-dim)}
.wl-event-num{font-size:9.5px;font-weight:700;letter-spacing:.05em;color:var(--wl-accent);text-transform:uppercase;flex:1}
.wl-event-edit{margin-left:auto;border:none;background:transparent;color:var(--wl-dim);width:20px;height:20px;padding:0;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.wl-event-edit:hover{background:var(--wl-surface);color:var(--wl-text)}
.wl-event-title{font-size:12px;font-weight:650;line-height:1.45;color:var(--wl-text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-event-sub{font-size:10.5px;line-height:1.5;color:var(--wl-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-event-foot{display:flex;align-items:center;gap:4px;margin-top:auto}
.wl-tl-event-slider{display:flex;align-items:center;gap:9px;font-size:10.5px;color:var(--wl-dim)}
.wl-tl-event-slider .wl-event-range{position:static;opacity:1;height:18px;z-index:auto;flex:1;min-width:120px;cursor:pointer;accent-color:var(--wl-accent)}
.wl-tl-event-slider .wl-tl-bound{flex:none}
.wl-nle{display:flex;flex-direction:column;gap:12px;padding:12px 16px 20px}
.wl-nle-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-nle-note{font-size:11px;line-height:1.6;color:var(--wl-muted);max-width:760px}
.wl-nle-row{display:flex;align-items:stretch;gap:0;border:1px solid var(--wl-border);border-radius:11px;background:var(--wl-surface);overflow:hidden}
.wl-nle-year{flex:0 0 74px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px 6px;background:var(--wl-surface2);border-right:1px solid var(--wl-border);font-weight:700;font-size:12px;color:var(--wl-text)}
.wl-nle-year small{font-size:9.5px;font-weight:500;color:var(--wl-dim)}
.wl-nle-clips{display:flex;align-items:stretch;gap:6px;overflow-x:auto;padding:9px 10px;flex:1;min-height:84px;scrollbar-width:thin}
.wl-nle-clip{flex:0 0 174px;border:1px solid var(--wl-border);border-radius:8px;background:var(--wl-surface2);padding:7px 8px;display:flex;flex-direction:column;gap:3px;cursor:grab;text-align:left}
.wl-nle-clip:hover{border-color:var(--wl-border2)}
.wl-nle-clip.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 8%,var(--wl-surface))}
.wl-nle-clip.dragging{opacity:.4}
.wl-nle-clip-head{display:flex;align-items:center;gap:4px}
.wl-nle-clip-num{font-size:9.5px;font-weight:700;color:var(--wl-accent);letter-spacing:.04em;flex:1}
.wl-nle-clip-title{font-size:12px;font-weight:650;line-height:1.45;color:var(--wl-text);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-nle-clip-sub{font-size:10.5px;line-height:1.5;color:var(--wl-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wl-nle-clip-foot{display:flex;align-items:center;gap:4px;margin-top:auto}
.wl-nle-empty{font-size:11.5px;line-height:1.65;color:var(--wl-muted);border:1px dashed var(--wl-border);border-radius:10px;padding:14px;background:var(--wl-surface2)}
@media (max-width:760px){
  .wl-event-card{flex-basis:146px}
  .wl-nle-year{flex-basis:58px}
  .wl-tl-now{flex:1 1 100%}
}

/* ---------- v3 · InkOS-style auto review/revise pipeline ---------- */
.wl-review-auto{border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)),var(--wl-surface));padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.wl-review-auto-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wl-review-auto-head>div:first-child{flex:1;min-width:220px}
.wl-inline-label{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;color:var(--wl-muted);white-space:nowrap}
.wl-pipeline-progress{display:flex;align-items:center;gap:6px;font-size:11.5px;line-height:1.6;color:var(--wl-accent);background:var(--wl-surface2);border-radius:8px;padding:7px 9px}
.wl-pipeline-result{display:flex;flex-direction:column;gap:5px;border-radius:9px;background:var(--wl-surface2);border:1px solid var(--wl-border);padding:8px 9px}
.wl-pipeline-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.wl-pipeline-rounds{display:flex;flex-direction:column;gap:3px}
.wl-round{font-size:11px;line-height:1.55;color:var(--wl-faint)}
.wl-pipeline-remaining{display:flex;flex-direction:column;gap:2px;border-top:1px dashed var(--wl-border);padding-top:5px}
.wl-pipeline-remaining>b{font-size:11px;color:var(--wl-text);font-weight:650}
.wl-nle-head-copy{display:flex;flex-direction:column;gap:4px}
.wl-nle-title{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:700;color:var(--wl-text)}
.wl-nle-yearblock{display:flex;flex-direction:column}
.wl-ch-nle .wl-nle-row{border-radius:9px}
.wl-ch-nle .wl-nle-clips{padding:7px 8px;min-height:74px}
.wl-ch-nle .wl-nle-year{flex-basis:62px}
a.wl-nle-y{color:inherit}
@media (max-width:760px){
  .wl-review-auto-head{flex-direction:column}
  .wl-review-auto-head .wl-review-actions{width:100%}
}

/* ---------- v3 · pixel icon system, icon picker/library, prominent AI entry ---------- */
.wl-ai-top{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 11px;border-radius:9px;border:1px solid color-mix(in srgb,var(--wl-accent) 55%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 22%,var(--wl-surface)),color-mix(in srgb,#b35c9e 18%,var(--wl-surface)));color:var(--wl-text);font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.12);transition:transform .12s,box-shadow .12s,filter .12s}
.wl-ai-top:hover{filter:brightness(1.06);box-shadow:0 2px 9px color-mix(in srgb,var(--wl-accent) 30%,transparent);transform:translateY(-1px)}
.wl-ai-top .wl-icon{color:var(--wl-accent)}
.wl-px-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}
.wl-px-icon svg{width:100%;height:100%;display:block}
.wl-px-icon.is-img img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}
.wl-icon-tile{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;border-radius:26%;background:linear-gradient(160deg,#343a47,#1c2029 72%);box-shadow:0 2px 5px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06);overflow:hidden;vertical-align:middle}
.wl-icon-tile::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:linear-gradient(140deg,color-mix(in srgb,var(--tile-accent) 78%,#fff),color-mix(in srgb,var(--tile-accent) 45%,#d7a2c9));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.wl-icon-tile-img{width:78%;height:78%;object-fit:contain;image-rendering:pixelated;border-radius:18%}
.wl-icon-tile>.wl-px-icon{position:relative;z-index:1}
.wl-avatar-wrap{position:relative;display:inline-flex;flex:none;line-height:0}
.wl-avatar-acc{position:absolute;top:-6px;right:-8px;line-height:0;z-index:2;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
.wl-icon-field{display:flex;flex-direction:column;gap:5px;min-width:0}
.wl-icon-field-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wl-icon-field-copy{flex:1;min-width:100px;display:flex;flex-direction:column;gap:1px;line-height:1.45}
.wl-icon-field-copy b{font-size:12px;font-weight:650;color:var(--wl-text)}
.wl-icon-picker{margin-top:4px;border:1px solid var(--wl-border);border-radius:10px;background:var(--wl-surface2);padding:8px;display:flex;flex-direction:column;gap:6px}
.wl-icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;max-height:248px;overflow:auto;padding:2px}
.wl-icon-opt{border:1px solid transparent;border-radius:9px;background:transparent;padding:5px 3px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;min-width:0}
.wl-icon-opt:hover{background:var(--wl-surface);border-color:var(--wl-border)}
.wl-icon-opt.is-active{border-color:var(--wl-accent);background:color-mix(in srgb,var(--wl-accent) 10%,var(--wl-surface))}
.wl-icon-opt-name{font-size:9.5px;line-height:1.25;color:var(--wl-muted);text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-iconlib{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.wl-iconlib-generate{border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--wl-accent) 6%,var(--wl-surface)),var(--wl-surface));padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.wl-iconlib-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px}
.wl-iconlib-head b{font-weight:700;color:var(--wl-text)}
.wl-iconlib-head .wl-icon{color:var(--wl-accent)}
.wl-iconlib-prompt{display:flex;align-items:flex-start;gap:8px;background:var(--wl-surface2);border:1px solid var(--wl-border);border-radius:9px;padding:8px 9px;font-size:11px;line-height:1.65;color:var(--wl-faint)}
.wl-iconlib-prompt>span{flex:1;min-width:0}
.wl-iconlib-import{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.wl-iconlib-preview{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.wl-iconlib-section{display:flex;flex-direction:column;gap:7px}
.wl-iconlib-search{max-width:220px;margin-left:auto}
.wl-iconlib-item{display:flex;flex-direction:column;align-items:center;gap:3px;border:1px solid var(--wl-border);border-radius:9px;background:var(--wl-surface);padding:6px 3px 4px;min-width:0;position:relative}
.wl-iconlib-item .wl-row-act{position:absolute;top:2px;right:2px;background:var(--wl-surface);border-radius:5px}
@media (max-width:1040px){
  .wl-ai-top span{display:none}
  .wl-ai-top{padding:0 9px}
}
@media (max-width:760px){
  .wl-icon-grid{grid-template-columns:repeat(auto-fill,minmax(58px,1fr));max-height:200px}
  .wl-icon-field-row{align-items:flex-start}
}

/* ---------- v4 · stage search, character picker, focus panel, cross-layer gates ---------- */
.wl-stage-search-box{display:flex;gap:6px;padding:8px 11px 3px}
.wl-stage-search-box .wl-searchbox{width:100%;min-height:32px}
.wl-stage-search-results{display:flex;flex-direction:column;gap:8px;padding:6px 12px 16px}
.wl-stage-search-head{display:flex;align-items:center;gap:5px;font-size:11.5px;color:var(--wl-muted)}
.wl-stage-search-head .wl-icon{color:var(--wl-accent)}
.wl-stage-search-head b{color:var(--wl-text);font-weight:650;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-stage-search-head .wl-side-count{margin-left:auto;flex:none}
.wl-stage-search-group{display:flex;flex-direction:column;gap:2px;border-top:1px dashed var(--wl-border);padding-top:6px}
.wl-stage-search-group-title{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;font-weight:700;color:var(--wl-muted);letter-spacing:.04em}
.wl-stage-search-items{display:flex;flex-direction:column;gap:1px}
.wl-stage-search-item{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;border-radius:7px;padding:4px 5px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-stage-search-item:hover{background:var(--wl-hover)}
.wl-stage-search-name{font-size:11.5px;font-weight:600;flex:0 1 auto;max-width:48%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-stage-search-meta{font-size:10px;color:var(--wl-muted);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-wrap{display:flex;flex-direction:column;gap:6px}
.wl-char-pick-wrap .wl-searchbox{flex:0 0 32px;width:100%;min-width:0;height:32px}
.wl-char-search{min-height:32px}
.wl-char-pick-list{display:flex;flex-direction:column;gap:1px;max-height:240px;overflow:auto;scrollbar-width:thin}
.wl-char-pick{display:flex;align-items:center;gap:7px;width:100%;border:1px solid transparent;background:transparent;border-radius:8px;padding:4px 5px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-char-pick:hover{background:var(--wl-hover)}
.wl-char-pick.is-active{background:var(--wl-sel);border-color:var(--wl-sel-border)}
.wl-char-pick-copy{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.35}
.wl-char-pick-copy .wl-side-row-name{font-size:12px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-copy .wl-side-row-sub{font-size:10px;color:var(--wl-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-char-pick-tag{font-size:9.5px;color:var(--wl-dim);flex:none;max-width:34%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-panel{margin:8px 11px 4px;border:1px solid var(--wl-sel-border);border-radius:12px;background:linear-gradient(160deg,color-mix(in srgb,var(--wl-accent) 7%,var(--wl-surface)),var(--wl-surface));padding:10px;display:flex;flex-direction:column;gap:8px}
.wl-focus-head{display:flex;align-items:flex-start;gap:8px}
.wl-focus-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.wl-focus-kicker{display:flex;align-items:center;gap:4px;font-size:9.5px;font-weight:700;letter-spacing:.08em;color:var(--wl-accent);text-transform:uppercase}
.wl-focus-title>b{font-size:15px;line-height:1.35;font-weight:700;color:var(--wl-text);word-break:break-word}
.wl-focus-note{font-size:11px;line-height:1.6;color:var(--wl-muted);background:var(--wl-surface2);border-radius:7px;padding:6px 8px}
.wl-focus-summary{font-size:10.5px;line-height:1.55;color:var(--wl-faint)}
.wl-focus-group{display:flex;flex-direction:column;gap:3px;border-top:1px dashed var(--wl-border);padding-top:6px}
.wl-focus-group-head{display:flex;align-items:center;justify-content:space-between;gap:6px}
.wl-focus-group-title{font-size:11px;font-weight:700;color:var(--wl-text);letter-spacing:.02em}
.wl-focus-items{display:flex;flex-direction:column;gap:1px;max-height:146px;overflow:auto;scrollbar-width:thin}
.wl-focus-item{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;border-radius:6px;padding:3px 4px;cursor:pointer;text-align:left;color:var(--wl-text)}
.wl-focus-item:hover{background:var(--wl-hover)}
.wl-focus-item-label{font-size:11.5px;line-height:1.4;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-item-meta{font-size:10px;line-height:1.4;color:var(--wl-muted);flex:none;max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wl-focus-empty{font-size:10.5px;line-height:1.5;color:var(--wl-dim);padding:1px 0}
.wl-focus-tip{font-size:10px;line-height:1.55;color:var(--wl-dim);border-top:1px dashed var(--wl-border);padding-top:5px}
.wl-legend-gate{display:inline-block;width:9px;height:9px;border:1.5px solid var(--wl-faint);border-radius:3px;margin-right:3px;vertical-align:-1px;background:color-mix(in srgb,var(--wl-accent) 18%,transparent)}
@media (max-width:760px){
  .wl-focus-panel{margin:6px 8px 2px}
  .wl-char-pick-list{max-height:190px}
}
/* Shared workshop visual language, scoped to the World Loom app. */
.wl-root{--wl-paper:color-mix(in srgb,var(--wl-surface) 94%,#d9caaa);--wl-panel:var(--wl-paper);--wl-line:var(--wl-border);--wl-accent:color-mix(in srgb,var(--wl-text) 51%,#569c78)}
.wl-root>.wl-topbar{background:var(--wl-paper);height:55px;gap:12px}
.wl-root>.wl-topbar .wl-brand-mark{color:var(--wl-accent)}
.wl-root>.wl-topbar .wl-nav{background:none;border:0;box-shadow:none;gap:4px}
.wl-root>.wl-topbar .wl-nav-btn.is-active{background:var(--wl-sel);color:var(--wl-accent);box-shadow:none}
.wl-root>.wl-topbar .wl-top-search{min-width:0;background:transparent;gap:7px}
.wl-root>.wl-topbar .wl-top-search kbd{margin-left:5px}
.wl-root>.wl-topbar .wl-menu{max-height:min(72vh,500px);overflow-y:auto}
.wl-root .wl-menu-item:disabled{opacity:.5;cursor:default}
.wl-root .wl-page-title{font-family:'Songti SC','Noto Serif CJK SC','SimSun',serif;letter-spacing:.035em}
@container wl-topbar (max-width:760px){.wl-root>.wl-topbar .wl-top-search{width:34px}.wl-root>.wl-topbar .wl-top-search kbd,.wl-root>.wl-topbar .wl-top-search span{display:none}}
/* Paper edition */
.wl-root>.wl-topbar{background:#fffefa;color:#27342e;height:49px;border-bottom:1px solid #e3e2d9}
.wl-root>.wl-topbar .wl-brand-sub{display:none}
.wl-root>.wl-topbar .wl-brand-mark{background:transparent;color:#20594f}
.wl-root>.wl-topbar .wl-project-btn{background:#f4f3eb;border:1px solid #e4e4da;border-radius:6px;max-width:clamp(150px,20vw,290px);margin:0}
.wl-world-caption{font-size:12px;color:#20594f;font-weight:600;border-right:1px solid #ccd5cb;padding-right:7px;flex:none}
.wl-root>.wl-topbar .wl-world-menu{background:#fffefa;color:#282f2c;min-width:0;width:min(324px,calc(100vw - 36px));max-height:calc(100dvh - 90px);border:1px solid #dedfd4;border-radius:9px;box-shadow:0 10px 32px #283b3026;padding:8px}
.wl-world-menu .wl-menu-label{color:#826242;letter-spacing:.08em}
.wl-world-menu .wl-menu-item{font-size:13px;min-height:33px;padding:7px 10px;line-height:1.5;white-space:normal}
.wl-world-list{max-height:min(23vh,210px);overflow:auto}
.wl-world-list .wl-menu-item.is-active{color:#20594f;background:#e1ebe4;font-weight:600}
.wl-root>.wl-topbar .wl-world-menu .wl-menu-item.is-danger{color:#9b4137}
.wl-root>.wl-topbar .wl-nav-btn{font-size:13px;height:32px;border-radius:6px}
.wl-root>.wl-topbar .wl-top-right{gap:6px}
.wl-root .wl-lib .wl-lib-header{padding:11px 3px 14px}
.wl-root .wl-lib .wl-lib-header h2{font-size:24px;font-weight:500}
.wl-root .wl-lib .wl-lib-rail,.wl-root .wl-anchor-queue{background:#f4f3eb;border-color:#e3e2d9;padding:14px;border-radius:7px}
.wl-root .wl-lib .wl-lib-item{border-radius:7px}
.wl-root .wl-lib .wl-lib-item:hover{border-color:#7b998b}
.wl-root .wl-lib .wl-lib-snippet{-webkit-line-clamp:2;line-height:1.8}
.wl-root .wl-anchor-reading .wl-conflict-card{background:#fffefa;border:1px solid #e3e2d9;border-radius:8px}
.wl-root .ink-workshop-shell .ink-paper-scroll{padding:24px clamp(18px,4vw,66px)}
.wl-root .ink-workshop-shell .ink-paper-scroll .wl-ch-title-input{font-size:clamp(23px,2vw,30px);font-weight:500}
.wl-root .ink-workshop-shell .ink-paper-kicker{font-size:11px;letter-spacing:.08em;line-height:1.6}
.wl-root .ink-workshop-shell .ink-desk .ink-manuscript-bar{gap:4px;padding:5px 10px}
.wl-root .ink-workshop-shell .ink-editor-toolbar{gap:2px;align-items:center}
.wl-root .ink-workshop-shell .ink-editor-toolbar input{width:108px;min-width:0;border:1px solid #e3e2d9;border-radius:5px;background:#fffefa;padding:5px 7px;font:12px inherit}
.wl-root .ink-workshop-shell .ink-editor-toolbar .ink-button{font-size:12px;padding:4px 6px;min-height:26px}
.wl-root .ink-workshop-shell .ink-workshop-identity h2{font-size:20px}
.wl-root .ink-workshop-shell .ink-workshop-mainline{font-size:12px;line-height:1.65}
.wl-root .ink-workshop-shell .ink-side-heading,.wl-root .ink-workshop-shell .ink-manuscript-mode{padding:7px 12px}
.wl-root .ink-workshop-shell .ink-sidebar-co{background:#f7f8f4}
@media(max-width:950px){.wl-root>.wl-topbar .wl-project-btn{max-width:148px}.wl-root>.wl-topbar .wl-save-entry span{display:none}.wl-root>.wl-topbar{gap:5px;padding:0 8px}}
@media(max-width:650px){.wl-root>.wl-topbar .wl-world-menu{position:fixed;left:10px;top:56px}.wl-root>.wl-topbar .wl-brand{display:none}.wl-root>.wl-topbar .wl-project-btn{max-width:110px}.wl-root>.wl-topbar .wl-save-entry{display:none}}
.wl-root .wl-lib{--lib-paper:#fffefa;--lib-card:#fffefa;--lib-green:#20594f;--lib-rule:#e3e2d9}
.wl-lib .paper-detail{background:#f7f8f4;padding:16px;min-width:0;overflow-wrap:anywhere;position:sticky;top:6px;align-self:start;max-height:calc(100dvh - 95px);overflow:auto;border:1px solid var(--lib-rule);border-radius:7px}
.paper-detail h3{font:500 20px/1.5 SimSun,serif;margin:18px 0 8px}
.paper-detail p{line-height:1.85;white-space:pre-wrap}
.paper-detail small{color:#657469;font-size:12px}
.paper-detail h4{margin:18px 0 6px;padding-top:15px;border-top:1px solid #dedfd4}
.paper-detail .wl-row,.paper-ref{display:flex;justify-content:space-between;align-items:center;gap:8px}
.paper-ref{margin:12px 0}.paper-ref input{accent-color:#20594f;margin-right:7px}
.paper-ref label{line-height:1.65;cursor:pointer}.paper-ref button{flex:none}
.paper-quick{margin-bottom:12px}.paper-quick input{flex:1;min-width:0}
.paper-thumb{border:0;padding:0;background:none;cursor:zoom-in;width:100%}.paper-thumb img{width:100%;max-height:175px;object-fit:cover;border-radius:5px;margin-top:12px}
.wl-lib .wl-lib-item{cursor:pointer}
.wl-root .wl-lib .wl-lib-item.paper-selected{border-color:#80a091;box-shadow:inset 3px 0 #20594f;background:#f6f9f5}
@media(min-width:970px){.wl-root .wl-lib .wl-lib-shell{grid-template-columns:clamp(148px,14vw,228px) minmax(0,1fr) clamp(250px,23vw,390px);gap:18px}}
@media(max-width:969px){.wl-lib .paper-detail{display:none}}
.wl-root .wl-anchor-reading .wl-conflict-card{padding:15px}
.wl-root .wl-anchor-reading blockquote{background:#f5f1e8;border-left:2px solid #b78d62;padding:14px;line-height:1.8}
.wl-root .wl-anchor-reading blockquote:nth-of-type(even){background:#edf2ec;border-color:#648b80}
.wl-root .wl-stage-wrap{--wl-bg:#fffefa;--wl-surface:#fffefa;--wl-overlay:#fffefa;--wl-surface2:#f7f8f4;--wl-text:#282f2c;--wl-muted:#606f65;--wl-dim:#71796f;--wl-faint:#536459;--wl-border:#e3e2d9;--wl-border2:#cacdc3;--wl-accent:#20594f;--wl-sel:#e1ebe4;--wl-hover:#ecefe7;--wl-hover2:#e6ebe2;--wl-sel-border:#b5cbbd;--wl-shadow:0 5px 18px #313e3317;background:var(--wl-bg);color:var(--wl-text);padding:0;gap:0;font-family:"Microsoft YaHei","PingFang SC",sans-serif}
.wl-stage-wrap .wl-stage-bar{padding:8px 15px;border-bottom:1px solid var(--wl-border);gap:8px 12px}
.wl-stage-wrap .wl-stage-hint{flex:1 1 270px;line-height:1.55}
.wl-stage-wrap .wl-stage-hint svg,.wl-stage-wrap .wl-tl-label svg{color:#9c6b42;flex:none}
.wl-stage-wrap .wl-stage{gap:0}
.wl-stage-wrap .wl-stage-side{border:0;border-right:1px solid var(--wl-border);background:#f4f3eb;border-radius:0}
.wl-stage-wrap .wl-stage-canvas{border:0;border-radius:0;background:#fcfbf5}
.wl-stage-wrap .wl-map-bg{background:radial-gradient(ellipse at center,#fffefa 10%,#f3f2e8 100%)}
.wl-stage-wrap .wl-timeline{border:0;border-top:1px solid var(--wl-border);background:#f7f8f4;border-radius:0;accent-color:#20594f}
.wl-stage-wrap .wl-tree-row.is-active{background:#dce9df;color:#164e44}
.wl-stage-wrap .wl-side-title,.wl-stage-wrap .wl-tl-label{color:#20594f;font-weight:650}
.wl-stage-wrap .wl-segmented{border:1px solid #e3e2d9;background:#f7f8f4;border-radius:6px;box-shadow:none}
.wl-stage-wrap .wl-seg.is-active{color:#174e43;background:#e1ebe4;box-shadow:none;border-radius:4px}
.wl-stage-wrap .wl-btn{border-radius:5px;box-shadow:none}
.wl-stage-wrap .wl-map-legend{background:#fffefaf5;border-radius:6px;box-shadow:0 2px 6px #313e330a}
.wl-stage-wrap .wl-icon-tile{background:color-mix(in srgb,var(--tile-accent,#20594f) 12%,#fffefa);box-shadow:0 1px 3px #30372826;border-radius:5px}
.wl-stage-wrap .wl-icon-tile::after{background:color-mix(in srgb,var(--tile-accent,#20594f) 60%,#d3d8cd);padding:1px}
.wl-stage-wrap .wl-icon-tile>.wl-px-icon:not(.is-img){filter:brightness(.57) saturate(1.2)}
.paper-author-note{background:#edf2ec;color:#20594f;padding:10px 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.wl-root .wl-anchor-dispositions textarea{margin:8px 0;width:100%;min-height:62px;height:auto;resize:vertical}


.wl-root{font-size:14px;--wl-accent:#20594f;--wl-sel:#e1ebe4;--wl-surface:#fffefa;--wl-overlay:#fffefa;--wl-border:#e3e2d9;--wl-text:#282f2c;--wl-muted:#606f65;color:var(--wl-text);background:#fffefa}
.wl-root>.wl-topbar{height:52px;flex:none}
.wl-root .wl-main>.wl-page{max-width:none;width:100%;margin:0;padding:16px 20px 32px}
.wl-root .wl-main>.ink-workshop-shell{padding:0}
.wl-root .wl-hc-card{background:#f4f3eb;border:1px solid #e3e2d9;border-left:3px solid #276559;border-radius:8px;padding:14px 20px;margin-bottom:16px}
.wl-root .wl-hc-quote{font:500 20px/1.7 SimSun,serif;color:#204c44;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.wl-root .wl-modal{max-height:min(90dvh,calc(100dvh - 50px - var(--dsh-frame-top-clearance,0px)));overflow:hidden;display:flex;flex-direction:column}
.wl-root .wl-modal-head,.wl-root .wl-modal-foot{flex:none;background:#fffefa;z-index:2}
.wl-root .wl-modal-body{min-height:0;overscroll-behavior:contain}
.wl-root .wl-modal-sub{max-height:9vh;overflow:auto}
.wl-root .wl-ai-main{overflow:auto}
.wl-root .wl-ai-composer,.wl-root .wl-ai-preview-actions{position:sticky;bottom:0;background:#fffefa;z-index:3}
.v-guide{display:grid;gap:12px;font-size:14px;line-height:1.75}
.v-guide label{padding:11px 12px;cursor:pointer;border:1px solid #e3e2d9;border-radius:6px}
.v-guide label:has(:checked){background:#e1ebe4;border-color:#72968c}
.v-guide input{accent-color:#20594f;margin-right:10px}
.v-guide small{color:#657469}
.wl-root .ink-workshop-shell .v-assist{display:flex;flex-direction:column;height:100%;min-height:0;gap:7px;overflow:hidden}
.v-assist .v-head{flex:none;display:grid;gap:7px}
.v-assist .v-head select,.v-assist select{font-size:13px;min-width:0;border:1px solid #dedfd4;padding:5px;background:#fffefa;color:#283e34;border-radius:5px}
.v-assist .ink-tools{display:flex;gap:5px;flex-wrap:wrap;align-items:center}
.v-assist .ink-button{font-size:13px;min-height:29px;cursor:pointer}
.v-assist .ink-button[aria-pressed=true]{background:#e1ebe4;color:#20594f}
.v-assist .ink-side-tabs .ink-button{flex:1;white-space:nowrap}
.v-assist .ink-side-tabs .ink-button[aria-pressed=true]{box-shadow:inset 0 -2px #20594f}
.v-assist blockquote{margin:0;border-left:3px solid #b78d62;padding:9px;background:#f4efe6;white-space:pre-wrap;max-height:105px;overflow:auto;overflow-wrap:anywhere}
.v-assist pre,.v-answer{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.8;margin:0;min-width:0}
.v-answer{background:#fffefa;border:1px solid #e3e2d9;padding:11px;border-radius:8px}
.wl-root .v-assist .ink-assistant-scroll{display:block;overflow:auto;flex:1;min-height:0;scrollbar-gutter:stable}
.v-assist .ink-assistant-scroll>*{margin-bottom:9px}
.v-assist summary{cursor:pointer;color:#20594f;font-size:13px}
.v-assist .ink-compose small{max-height:49px;overflow:auto;overflow-wrap:anywhere}
.wl-root .v-assist .ink-compose textarea{min-height:44px;height:54px;max-height:96px}
.wl-root .v-assist .ink-compose-actions{display:flex;align-items:center;justify-content:space-between;gap:6px}
.v-assist .ink-compose-actions button{white-space:nowrap;flex:none}
@media(max-width:840px){.wl-root .ink-workshop-shell .v-assist{height:72dvh;min-height:440px}.wl-root .wl-main>.wl-page:not(.ink-workshop-shell){padding:12px}.wl-root .wl-top-right span{display:none}}
@media(max-height:700px){.wl-root .v-assist .ink-compose{padding:4px}.wl-root .wl-modal-sub{display:none}.v-assist .ink-button{min-height:24px;padding:3px}}

.wl-root .wl-hc-card.v-full .wl-hc-quote{display:block;white-space:pre-wrap}
.wl-root .wl-hc-quote{overflow-wrap:anywhere}
.wl-root .v-compare summary{cursor:pointer;font-weight:600;color:#20594f;padding:12px 0}
.wl-root .v-compare select{background:#fffefa;border:1px solid #dedfd4;padding:4px;margin:4px;border-radius:5px;color:#20594f}
.wl-root .ink-workshop-shell .ink-editor-toolbar input{font:inherit;font-size:12px}
.wl-root .ink-workshop-shell .v-assist .ink-button:disabled{cursor:default;opacity:.55}
.wl-root .ink-workshop-shell .v-assist .ink-compose .ink-tools{row-gap:2px}
.wl-root .ink-workshop-shell .v-assist .ink-compose{max-height:55%;overflow:auto}
.wl-root .ink-workshop-shell .v-assist .ink-compose-actions{position:sticky;bottom:0;background:#fffefa}
.wl-root .wl-lib .wl-lib-primary{color:white}
@media(max-width:1050px){.wl-root .wl-top-right .wl-top-search{min-width:30px;width:30px;padding:0}.wl-root .wl-top-right .wl-top-search span,.wl-root .wl-top-right kbd{display:none}}
.wl-root .ink-workshop-shell .ink-assistant-top,.loom-nav,.loom-nav .ink-side-tabs,.loom-line,.loom-depth,.loom-modes,.source-foot{display:flex;align-items:center;justify-content:space-between;gap:5px}
.wl-root .ink-workshop-shell .ink-assistant-top{padding:12px 13px;border-bottom:1px solid #e3e2d9;flex:none}
.wl-root .ink-workshop-shell .ink-assistant-top strong{font-size:15px;white-space:nowrap}
.wl-root .ink-assistant-top .loom-nav .ink-side-tabs{display:flex;padding:0;border:0;gap:2px}
.wl-root .loom-nav .ink-button,.wl-root .v-assist .loom-line button{font-size:12px;padding:4px;color:#20594f;border:0;background:transparent;white-space:nowrap;cursor:pointer}
.loom-pickers{display:grid;grid-template-columns:minmax(0,1fr) minmax(88px,30%);gap:8px}
.wl-root .v-assist .loom-pickers select{width:100%;height:36px;background:#fffefa;border:1px solid #dedfd4;font:inherit;font-size:13px;text-overflow:ellipsis}
.loom-depth small{margin-right:auto;color:#707b70}
.loom-modes{border-bottom:1px solid #dedfd4}
.wl-root .v-assist .loom-modes button,.wl-root .v-assist .loom-depth button{background:transparent;border:0;box-shadow:none;font-size:14px;white-space:nowrap;padding:6px 9px}
.wl-root .v-assist .loom-modes button{flex:1;border-radius:0;border-bottom:2px solid transparent}
.wl-root .v-assist .loom-modes button[aria-pressed=true]{border-bottom-color:#20594f;color:#20594f;font-weight:700}
.wl-root .v-assist .loom-depth button[aria-pressed=true]{background:#e1ebe4;font-weight:600;color:#20594f}
.loom-health{display:block;color:#855026;overflow-wrap:anywhere}
.wl-root .v-assist blockquote{font-size:14px;line-height:1.8;max-height:135px;color:#665948;padding:8px 12px}
.wl-root .v-assist .v-answer{padding:15px 12px;border-radius:12px}
.wl-root .ink-workshop-shell .v-assist .ink-compose{padding:12px;border-radius:12px}
.v-sources{padding:14px;line-height:1.7;display:flex;flex-direction:column;gap:12px}
.v-sources h3,.v-sources p{margin:0}
.v-sources small{color:#687269;display:block;overflow-wrap:anywhere}
.v-sources .source-line{padding:10px;background:#fffefa;border:1px solid #e3e2d9;border-radius:7px;cursor:pointer;font:inherit;color:inherit;text-align:left;overflow-wrap:anywhere}
.v-sources .source-line:has(:checked){background:#e1ebe4}
.v-sources input{accent-color:#20594f}
.v-sources summary{cursor:pointer;color:#20594f;border-top:1px solid #e3e2d9;padding:10px 0}
.v-sources .source-foot{position:sticky;bottom:0;background:#f7f8f4;padding:9px 0}
.v-sources textarea,.v-sources select{display:block;width:100%;margin-top:5px}
.wl-root .ink-workshop-shell .v-sources .ink-advanced-meta{padding:0}

`;

/* ---- 03-inspirations.js ---- */
/* Inspiration library: cards, filters, and the editor modal. */

function blankInspiration() {
  return {
    title: '', text: '', processedText: '', type: '概念', scope: 'auto', status: 'inbox',
    source: { kind: 'original', ref: '' }, imageAssetId: '', regionId: null, layerId: '', x: null, y: null, icon: '',
    time: { from: null, to: null }, anchor: false, weight: 50, tags: [], links: [], alignment: null,
    camouflage: { names: false, places: false, concepts: false, description: false, transposition: false, recombination: false, maskMap: '' },
  }
}

function mergedInspiration(item, preset) {
  const base = blankInspiration()
  const src = { ...base, ...(item || {}) }
  src.source = { ...base.source, ...((item && item.source) || {}), ...((preset && preset.source) || {}) }
  src.time = { ...base.time, ...((item && item.time) || {}) }
  src.camouflage = { ...base.camouflage, ...((item && item.camouflage) || {}) }
  src.tags = [...((item && item.tags) || [])]
  src.links = [...((item && item.links) || [])]
  if (preset) for (const k of ['type', 'status', 'source', 'imageAssetId', 'title', 'regionId', 'layerId']) if (preset[k] !== undefined && k !== 'source') src[k] = preset[k]
  return src
}


const LOOM_LIBRARY_STYLE = `.wl-lib{
  --lib-paper:#f5f1e8;--lib-card:#fffcf5;--lib-ink:#292f2a;--lib-muted:#5d685e;--lib-rule:#d9d7ca;--lib-green:#264b3c;--lib-tint:#e5ebe2;--lib-gold:#9a6b37;
  min-height:100%;color:var(--lib-ink);background:var(--lib-paper);
}
.wl-lib *{box-sizing:border-box}
.wl-lib .wl-lib-header{display:flex;align-items:end;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:16px 4px 22px;border-bottom:1px solid var(--lib-rule)}
.wl-lib .wl-lib-header h2{font-family:"Noto Serif SC","Songti SC",SimSun,serif;font-size:clamp(24px,3vw,36px);font-weight:700;line-height:1.15;margin:5px 0 7px;color:var(--lib-ink)}
.wl-lib .wl-lib-overline{font-size:11px;letter-spacing:.18em;color:var(--lib-green);font-weight:650}
.wl-lib .wl-lib-header p{margin:0;color:var(--lib-muted);font-size:13px}
.wl-lib .wl-lib-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.wl-lib .wl-lib-primary{background:var(--lib-green);color:#fffcf5;border:1px solid var(--lib-green);border-radius:7px;padding:8px 14px;font:inherit;font-size:13px;font-weight:650;cursor:pointer}
.wl-lib .wl-lib-command{border:1px solid var(--lib-rule);border-radius:7px;background:var(--lib-card);color:var(--lib-green);cursor:pointer;padding:8px 11px;font-size:13px;white-space:nowrap}
.wl-lib .wl-lib-menu{position:relative}
.wl-lib .wl-lib-menu .wl-lib-dropdown{position:absolute;right:0;top:calc(100% + 5px);z-index:4;background:var(--lib-card);color:var(--lib-ink);border:1px solid var(--lib-rule);border-radius:8px;box-shadow:0 8px 24px #272c201c;padding:7px;min-width:145px;display:grid;gap:4px}
.wl-lib .wl-lib-menu:not([open]) .wl-lib-dropdown{display:none}
.wl-lib .wl-lib-shell{display:grid;grid-template-columns:clamp(132px,15vw,184px) minmax(0,1fr);gap:23px;padding-top:17px}
.wl-lib .wl-lib-rail{min-width:0;border-right:1px solid var(--lib-rule);padding:3px 13px 0 0}
.wl-lib .wl-lib-rail h3{font-size:11px;color:var(--lib-muted);font-weight:650;margin:6px 5px 10px}
.wl-lib .wl-lib-shelves{display:flex;flex-direction:column;gap:3px}
.wl-lib .wl-lib-shelves button{display:block;text-align:left;border:0;white-space:normal;background:none;font:inherit;font-size:13px;border-radius:6px;padding:8px 9px;color:var(--lib-muted);cursor:pointer}
.wl-lib .wl-lib-shelves button:hover,.wl-lib .wl-lib-shelves button[aria-pressed=true]{background:var(--lib-tint);color:var(--lib-green)}
.wl-lib .wl-lib-shelves button[aria-pressed=true]{font-weight:700}
.wl-lib .wl-lib-content{min-width:0}
.wl-lib .wl-lib-tools{align-items:center;display:flex;flex-wrap:wrap;gap:8px}
.wl-lib .wl-lib-search{display:flex;flex:1 1 255px;min-width:0;align-items:center;gap:9px;padding:0 11px;background:var(--lib-card);border:1px solid var(--lib-rule);border-radius:8px;color:var(--lib-green)}
.wl-lib .wl-lib-search input{width:100%;min-width:0;font:inherit;min-height:37px;border:0;background:transparent;color:var(--lib-ink);padding:0}
.wl-lib .wl-lib-search:focus-within{border-color:var(--lib-green);outline:1px solid var(--lib-green)}
.wl-lib .wl-lib-search input:focus{outline:none}
.wl-lib .wl-lib-search button{border:0;background:none;color:var(--lib-green);cursor:pointer;font:inherit;font-size:12px}
.wl-lib .wl-lib-tools .wl-segmented{border-color:var(--lib-rule);background:transparent;color:var(--lib-green)}
.wl-lib .wl-lib-tools .wl-seg.is-active{color:var(--lib-green);background:var(--lib-tint)}
.wl-lib .wl-lib-results{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;margin:11px 1px 15px;color:var(--lib-muted);font-size:12px}
.wl-lib .wl-lib-filter .wl-lib-dropdown{min-width:240px;max-width:min(320px,85vw)}
.wl-lib .wl-lib-filter .wl-select{width:100%;color:var(--lib-ink);background:var(--lib-card);border-color:var(--lib-rule);min-height:32px}
.wl-lib .wl-lib-layout{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,252px),1fr));gap:13px}
.wl-lib .wl-lib-layout.is-list{display:grid;grid-template-columns:1fr;gap:0;border-top:1px solid var(--lib-rule)}
.wl-lib .wl-lib-layout.is-images{display:block;columns:3 205px;column-gap:13px}
.wl-lib .wl-lib-item{min-width:0;border:1px solid var(--lib-rule);border-radius:10px;overflow:hidden;background:var(--lib-card);color:var(--lib-ink)}
.wl-lib .is-list .wl-lib-item{border:0;border-bottom:1px solid var(--lib-rule);border-radius:0;background:none}
.wl-lib .is-images .wl-lib-item{display:inline-block;width:100%;break-inside:avoid;margin:0 0 13px}
.wl-lib .wl-lib-cover{display:block;width:100%;padding:0;border:0;background:var(--lib-tint);cursor:zoom-in}
.wl-lib .wl-lib-cover img{display:block;width:100%;height:auto;max-height:350px;object-fit:cover}
.wl-lib .is-cards .wl-lib-cover img{aspect-ratio:1.75}
.wl-lib .wl-lib-item-body{padding:13px 15px 14px}
.wl-lib .is-list .wl-lib-item-body{padding:7px 8px}
.wl-lib .wl-lib-item-title,.wl-lib .wl-lib-item-foot{display:flex;align-items:center;justify-content:space-between;gap:9px}
.wl-lib .wl-lib-item-foot{align-items:baseline}
.wl-lib .wl-lib-open{font:inherit;color:var(--lib-ink);font-size:16px;font-weight:680;background:none;border:0;padding:0;cursor:pointer;text-align:left;overflow-wrap:anywhere}
.wl-lib .is-list .wl-lib-open{font-size:14px}
.wl-lib .wl-lib-open:hover{text-decoration:underline;text-decoration-color:var(--lib-gold);text-underline-offset:.2em}
.wl-lib .wl-lib-meta,.wl-lib .wl-lib-source{font-size:12px;color:var(--lib-muted);min-width:0;overflow-wrap:anywhere}
.wl-lib .wl-lib-source{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.wl-lib .wl-lib-snippet{margin:5px 0 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--lib-ink);font-size:13px;line-height:1.55;white-space:pre-line;overflow-wrap:anywhere}
.wl-lib .is-list .wl-lib-snippet{-webkit-line-clamp:1;margin:2px 0 3px}
.wl-lib .wl-lib-related{font:inherit;font-size:11px;background:none;border:0;padding:2px 0;color:var(--lib-green);cursor:pointer;flex:none}
.wl-lib .wl-lib-related:hover{text-decoration:underline}
.wl-lib .wl-lib-preview{max-width:min(92vw,1050px);max-height:92vh;border:1px solid var(--lib-rule);border-radius:12px;background:var(--lib-card);color:var(--lib-ink);padding:16px}
.wl-lib .wl-lib-preview::backdrop{background:#141916a8}
.wl-lib .wl-lib-preview img{display:block;max-height:72vh;max-width:min(84vw,980px);object-fit:contain}
@media(max-width:760px){.wl-lib .wl-lib-shell{grid-template-columns:minmax(0,1fr);gap:9px}.wl-lib .wl-lib-rail{border-right:0;border-bottom:1px solid var(--lib-rule);padding:0 0 7px}.wl-lib .wl-lib-rail h3{display:none}.wl-lib .wl-lib-shelves{flex-direction:row;flex-wrap:wrap}.wl-lib .wl-lib-shelves button{padding:5px 7px;font-size:12px}}
@media(prefers-color-scheme:dark){.wl-lib{--lib-paper:#242b25;--lib-card:#2b342d;--lib-ink:#f3ead8;--lib-muted:#c4c8b9;--lib-rule:#536055;--lib-green:#cfe5d2;--lib-tint:#344a3e;--lib-gold:#d4b382}.wl-lib .wl-lib-primary{color:#21352b}}
`

const libraryMemories=new Map()
function loomLibraryState(id){
 if(!libraryMemories.has(id))libraryMemories.set(id,{})
 return libraryMemories.get(id)
}
function InspirationCard({ map,manage,multi,selected, choose, insp, onOpen, mode = 'cards', onPreview }) {
  const app = useApp()
  const { world, applyResult, toast } = app
  const title = insp.title || '未命名灵感'
  const status = T.statuses[insp.status]?.label || insp.status
  const metadata = [T.types[insp.type]?.label || insp.type, status, insp.regionId && regionLabel(world, insp.regionId)].filter(Boolean).join(' · ')
  const favorite = async () => {
    try {
      const result = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, favorite: !insp.favorite } })
      applyResult(result)
      toast(insp.favorite ? '已取消收藏' : '已收藏', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const thumb = insp.imageAssetId && mode !== 'list' ? h('button', { type: 'button', className: 'wl-lib-cover', onClick:multi?choose:onPreview, 'aria-label': '预览原图：' + title },
    h('img', { alt: title, src: assetUrl(insp.imageAssetId), loading: 'lazy', draggable: false })) : null
  return h('article', { className: cls('wl-lib-item',selected&&'paper-selected'),'data-idea':insp.id,onContextMenu:e=>{e.preventDefault();manage()},onDoubleClick:e=>{if(!multi&&!e.target.closest('button'))onOpen()},onClick:e=>{if(!e.target.closest('button'))choose(e)} },
    thumb,
    h('div', { className: 'wl-lib-item-body' },
      h('div', { className: 'wl-lib-item-title' },
        h('button', { className: 'wl-lib-open', type: 'button', onClick:choose,onDoubleClick:multi?undefined:onOpen,title:'单击查看，双击编辑 · '+title }, title),
        h('button', { type: 'button', className: cls('wl-star-btn', insp.favorite && 'is-on'), onClick: favorite, 'aria-pressed': !!insp.favorite, 'aria-label': '收藏：' + title, title: insp.favorite ? '取消收藏' : '收藏' }, h(Icon,{ name: 'star', size: 16, fill: insp.favorite }))),
      rawText(insp) ? h('p', { className: 'wl-lib-snippet' }, rawText(insp)) : null,
      h('div',{className:'wl-lib-item-foot'},
        h('div',{className:'wl-lib-meta'},metadata),
        multi?h('small',null,selected?'已选':'选择'):h(React.Fragment,null,
         h('button',{type:'button',className:'wl-lib-related',onClick:()=>map(insp)},insp.regionId?'在舞台定位':'关联地点'),
         h('button',{type:'button',className:'wl-lib-related','aria-label':'更多操作 · '+title,title:'更多操作',onClick:manage},'•••'))),
      insp.source?.ref ? h('div',{className:'wl-lib-source',title:insp.source.ref},'来源：'+insp.source.ref) : null))
}

function InspirationsPage() {
  const { world, analysis, openModal, applyResult, toast, openInWorkshop } = useApp()
  const app=useApp(),memory=loomLibraryState(world.id)
  const [multi,Multi]=useState(false),[marked,Mark]=useState([]),[fold,Fold]=useState(memory.fold??(window.innerWidth<800)),[size,Size]=useState(memory.size||'248')
  const [manage,Manage]=useState(null),[group,Group]=useState(''),[op,Op]=useState('add')
  const [count,Count]=useState(memory.count||80)
  const library=useRef()
  React.useLayoutEffect(()=>{
    const root=library.current
    let thin
    const ro=new ResizeObserver(([e])=>{
      const next=e.contentRect.width<764
      if(thin!==next){if(next)Fold(true);else if(thin)Fold(false);thin=next}
    })
    ro.observe(root);return()=>ro.disconnect()
  },[])
  const scroll=useRef(),rail=useRef(),range=useRef(),first=useRef(true)
  const groups=useMemo(()=>[...new Set(world.inspirations.flatMap(i=>i.groups||[]))].sort(),[world.inspirations])
  function organize(ids,action='add',name=''){
    Manage(ids);Op(action);Group(name)
  }
  async function saveGroup(){
    if(busy||!manage?.length||!group.trim())return
    setBusy(true)
    try{
      const r=await api('inspiration.organize',{worldId:world.id,ids:manage,value:group,action:op})
      applyResult(r);Manage(null);Multi(false);Mark([]);toast('已整理 '+r.count+' 条灵感 · 可撤回','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  async function imageFile(file){
    if(!file?.type.startsWith('image/')||busy)return
    setBusy(true)
    try{
      const dataUrl=await compressImage(file)
      const r=await api('asset.upload',{dataUrl,name:file.name})
      openModal('inspiration',{preset:{source:{kind:'image'},imageAssetId:r.assetId||r.id,title:file.name.replace(/\.[^.]+$/,'')}})
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  function map(i){
    if(!regionOf(world,i.regionId)){
      toast(i.regionId?'原地点已删除，请重新关联':'请在编辑窗口关联地点','info')
      openInsp(i);return
    }
    Object.assign(memory,{returnId:i.id,scroll:scroll.current?.scrollTop||0,rail:rail.current?.scrollTop||0})
    app.openMapRecord('inspiration',i.id)
  }
  function choose(i,e={}){
    if(multi||e.ctrlKey||e.metaKey||e.shiftKey){
      Multi(true)
      const a=list.findIndex(x=>x.id===range.current),b=list.indexOf(i)
      if(e.shiftKey&&a>=0)Mark([...new Set([...marked,...list.slice(Math.min(a,b),Math.max(a,b)+1).map(x=>x.id)])])
      else Mark(marked.includes(i.id)?marked.filter(id=>id!==i.id):[...marked,i.id])
    }else {pick(i.id);if(rail.current.closest('.wl-main').clientWidth<800)Fold(true)}
    range.current=i.id
  }


  const quickKey='loom-quick-'+world.id
  const [picked,pick]=useState(memory.picked||null),[quick,setQuick]=useState(()=>{try{return sessionStorage.getItem(quickKey)||''}catch{return ''}}),[busy,setBusy]=useState(false)
  useEffect(()=>{try{if(quick)sessionStorage.setItem(quickKey,quick);else sessionStorage.removeItem(quickKey)}catch{}},[quick,quickKey])
  async function collect(){
    const text=quick.trim()
    if(!text||busy)return
    setBusy(true)
    try{
      const r=await api('inspiration.save',{worldId:world.id,item:{title:[...text].slice(0,22).join(''),text,status:'inbox',source:{kind:'original'}}})
      applyResult(r);setQuick('');reset();scroll.current.scrollTop=0;setMode('cards');setSort('updated');pick(r.item.id);toast('已收进灵感库','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  async function linkChapter(c,x){
    if(busy)return
    const ids=new Set(c.linkedInspirationIds||[])
    if(ids.has(x.id))ids.delete(x.id);else ids.add(x.id)
    setBusy(true)
    try{
      const r=await api('chapter.save',{worldId:world.id,item:{id:c.id,expected:c.updatedAt,linkedInspirationIds:[...ids]}})
      applyResult(r);toast(ids.has(x.id)?'已关联章节':'已解除关联，原文保留','success')
    }catch(e){toast(e.message,'error')}finally{setBusy(false)}
  }
  const [query, setQuery] = useState(memory.query??'')
  const [shelf, setShelf] = useState(memory.shelf??'all')
  const [status, setStatus] = useState(memory.status??'all')
  const [type, setType] = useState(memory.type??'all')
  const [onlyAnchors, setOnlyAnchors] = useState(memory.onlyAnchors??false)
  const [sort, setSort] = useState(memory.sort??'updated')
  const [mode, setMode] = useState(() => memory.mode||( ['cards','list','images'].includes(loadPrefs().inspirationView) ? loadPrefs().inspirationView : 'cards'))
  const [preview, setPreview] = useState(null)
  const previewDialog = useRef(null)
  useEffect(() => {
    if (preview && previewDialog.current && !previewDialog.current.open) previewDialog.current.showModal()
  }, [preview])
  const shelves = [['all','全部'],['fav','收藏'],['unused','尚未引用'],['inbox','待整理'],['main','已引用 · 主线'],['short','已引用 · 短篇 / 支线'],['lore','已引用 · 世界设定'],['saved','暂存'],['people','已引用 · 人物'],...groups.map(g=>['group:'+g,g])]
  const shelfIndex = useMemo(() => {
    const seriesKinds = new Map((world.series || []).map(series => [series.id, series.kind]))
    const out = { main: new Set(), short: new Set(), lore: new Set(), people:new Set(world.characters.flatMap(c=>c.linkedInspirationIds||[])) }
    for (const ch of world.chapters || []) {
      const kind = seriesKinds.get(ch.seriesId)
      if (!kind) continue
      for (const id of ch.linkedInspirationIds || []) out[kind === 'main' ? 'main' : 'short'].add(id)
    }
    for (const record of world.lore || []) for (const id of record.linkedInspirationIds || []) out.lore.add(id)
    return out
  }, [world.series, world.chapters, world.lore,world.characters])
  const shelfCounts=useMemo(()=>{
    const counts=new Map()
    for(const i of world.inspirations)for(const group of i.groups||[])counts.set(group,1+(counts.get(group)||0))
    return counts
  },[world.inspirations])
  const inShelf = (i, key) => key === 'all' || (key==='fav'?i.favorite:key==='unused'?!shelfIndex.people.has(i.id)&&!shelfIndex.main.has(i.id)&&!shelfIndex.short.has(i.id)&&!shelfIndex.lore.has(i.id):key.startsWith('group:')?i.groups?.includes(key.slice(6)):key === 'inbox' ? i.status === 'inbox' : key === 'saved' ? i.status === 'draft' : shelfIndex[key]?.has(i.id))
  const tierOrder = { core: 0, pillar: 1, support: 2, accent: 3 }
  const list = useMemo(() => {
    const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
    const out = world.inspirations.filter((i) => {
      if (!inShelf(i, shelf)) return false
      if (status !== 'all' && i.status !== status) return false
      if (type !== 'all' && i.type !== type) return false
      if (onlyAnchors && !i.anchor) return false
      if (mode === 'images' && !i.imageAssetId) return false
      const searchable = [i.title, i.text, i.processedText, ...(i.tags || []), i.source?.ref].filter(Boolean).join(' ').toLocaleLowerCase()
      return terms.every(term => searchable.includes(term))
    })
    const byDate = key => (a,b) => String(b[key] || '').localeCompare(String(a[key] || ''))
    if (sort === 'tier') out.sort((a,b) => tierOrder[analysis?.ranking?.[a.id]?.tier || 'accent'] - tierOrder[analysis?.ranking?.[b.id]?.tier || 'accent'] || byDate('updatedAt')(a,b))
    else out.sort(byDate(sort === 'created' ? 'createdAt' : 'updatedAt'))
    return out
  }, [world.inspirations, query, shelf, shelfIndex, status, type, onlyAnchors, sort, analysis, mode])
  const chosen=list.find(x=>x.id===picked)
  React.useLayoutEffect(()=>{
    Object.assign(memory,{query,shelf,status,type,sort,onlyAnchors,mode,picked,fold,size,count})
  })
  React.useLayoutEffect(()=>{
    if(first.current){
      first.current=false
      scroll.current.scrollTop=memory.scroll||0;rail.current.scrollTop=memory.rail||0
      if(memory.returnId){
        const id=memory.returnId;delete memory.returnId
        const card=Array.from(scroll.current.querySelectorAll('[data-idea]')).find(n=>n.dataset.idea===id)
        if(card){card.classList.add('loom-back');const r=card.getBoundingClientRect(),box=scroll.current.getBoundingClientRect();if(r.bottom<box.top||r.top>box.bottom)card.scrollIntoView({block:'nearest'})}
      }
      if(memory.reveal){
        memory.reveal=false
        Count(Math.max(count,list.findIndex(i=>i.id===picked)+1))
        requestAnimationFrame(()=>scroll.current?.querySelector('.paper-selected')?.scrollIntoView({block:'nearest'}))
      }
    }else{scroll.current.scrollTop=0;Count(80);Mark([])}
  },[query,shelf,status,type,sort,onlyAnchors,mode])
  useEffect(()=>{if(!shelves.some(x=>x[0]===shelf))setShelf('all')},[groups])
  const [menu,Menu]=useState(null)

  const openInsp = (insp) => openModal('inspiration', { item: insp })
  const previewPeople = preview ? (world.characters || []).filter(person => (person.linkedInspirationIds || []).includes(preview.id)) : []
  const addImage = () => openModal('inspiration', { preset: { source: { kind: 'image' } } })
  const reset = () => { setQuery(''); setShelf('all'); setStatus('all'); setType('all'); setOnlyAnchors(false) }
  const select = (label, value, update, rows) => h('select', { className: 'wl-select', value, onChange: e => update(e.target.value), 'aria-label': label },
    rows.map(([v,l]) => h('option', { key: v, value: v }, l)))
  return h('div', { ref:library,className:cls('wl-page wl-lib loom-library',fold&&'lib-fold',chosen&&!multi&&'lib-picked'),style:{'--card-width':size+'px'},onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault();imageFile(e.dataTransfer.files[0])},onPaste:e=>{if(e.clipboardData.files.length){e.preventDefault();imageFile(e.clipboardData.files[0])}} },
    h('style',null,LOOM_LIBRARY_STYLE),
    h('header',{className:'wl-lib-header'},
      h('div',{className:'wl-row'},h(Btn,{onClick:()=>Fold(!fold)},fold?'展开分组':'收起分组'),h('h2',null,'灵感库')),
      h('div',{className:'wl-lib-actions'},
        h('button',{type:'button',className:'wl-lib-primary',onClick:()=>openModal('guide')},'使用灵感'),
        h('button',{className:'wl-lib-command','aria-label':'记录灵感',onClick:() => openModal('inspiration',{})},'＋ 记录灵感'),
        h(Btn,{onClick:()=>openModal('inspiration',{preset:{source:{kind:'excerpt'}}})},'摘录片段'))),
    h('div',{className:'wl-lib-shell'},
      h('aside',{className:'wl-lib-rail',ref:rail,onScroll:e=>memory.rail=e.currentTarget.scrollTop,'aria-label':'素材分组'},
        h('h3',null,'素材分组'),
        h('div',{className:'wl-lib-shelves',role:'group','aria-label':'素材分组'},
          shelves.flatMap(([key,label],idx)=>[idx===9?h('h3',{key:'groups'},'我的分组'):null,h('button',{key,type:'button','aria-pressed':shelf===key,onClick:()=>{setShelf(key);if(rail.current.closest('.wl-main').clientWidth<800)Fold(true)}},h('span',null,label),h('small',null,key.startsWith('group:')?shelfCounts.get(key.slice(6)):world.inspirations.filter(i=>inShelf(i,key)).length))])),
        h('small',null,'右键素材或多选后整理，可同时加入多个分组。')),
      h('section',{className:'wl-lib-content','aria-label':'素材浏览'},
        h('div',{className:'wl-row paper-quick'},
          h('input',{className:'wl-input',placeholder:'记下一句话、一个画面……',value:quick,disabled:busy,onChange:e=>setQuick(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing&&e.keyCode!==229)collect()}}),
          h(Btn,{variant:'primary',disabled:busy||!quick.trim(),onClick:collect},'收集'),
          h(Btn,{icon:'image',onClick:addImage,title:'也可拖入或粘贴图片'},'添加图片')),
        h('div',{className:'wl-lib-tools'},
          h('div',{className:'wl-lib-search'}, h(Icon,{name:'search',size:15}),
            h('input',{value:query,placeholder:'搜索标题、正文、标签或来源','aria-label':'搜索灵感',onChange:e=>setQuery(e.target.value)}),
            query ? h('button',{type:'button',onClick:()=>setQuery(''),'aria-label':'清除搜索'},'清除') : null),
          h(Segmented,{value:mode,onChange:v=>{setMode(v);savePrefs({inspirationView:v})},options:[{value:'cards',label:'卡片'},{value:'list',label:'列表'},{value:'images',label:'图片瀑布流'}]})),
        h('div',{className:'wl-lib-results'},
          h('div',{role:'status','aria-live':'polite'},list.length+' / '+world.inspirations.length+' 条 · '+shelves.find(e=>e[0]===shelf)?.[1]),
          h('div',{className:'wl-row'},multi&&h(Btn,{disabled:!marked.length,onClick:()=>organize(marked)},'整理 '+marked.length),h(Btn,{onClick:()=>{Multi(!multi);Mark([])}},multi?'取消多选':'多选'),
          mode!=='list'&&select('卡片大小',size,Size,[['198','小卡'],['248','中卡'],['316','大卡']])),
          h('details',{className:'wl-lib-menu wl-lib-filter'},
            h('summary',{className:'wl-lib-command'},'筛选与排序'+(status!=='all'||type!=='all'||onlyAnchors?'（已筛选）':'')),
            h('div',{className:'wl-lib-dropdown'},
              select('按状态筛选',status,setStatus,[['all','全部状态'],['inbox','收集箱'],['canon','正典'],['draft','草稿箱'],['archived','归档']]),
              select('按类型筛选',type,setType,[['all','全部类型'],...typeListFor(world).map(t=>[t,t])]),
              select('排序',sort,setSort,[['updated','最近修改'],['created','最近创建'],['tier','按分级']]),
              h('label',{className:'wl-row'},h('input',{type:'checkbox',checked:onlyAnchors,onChange:e=>setOnlyAnchors(e.target.checked)}),'只看主灵感'),
              h(Btn,{variant:'ghost',size:'sm',onClick:reset},'清除筛选')))),
        h('div',{className:'loom-scroll',ref:scroll,onScroll:e=>{const v=e.currentTarget;memory.scroll=v.scrollTop;if(v.scrollTop+v.clientHeight>=v.scrollHeight-260&&count<list.length)Count(count+80)}},
        !list.length
          ? h(EmptyState,{icon:mode==='images'?'image':'search',title:world.inspirations.length?(mode==='images'?'没有符合条件的图片':'没有符合条件的灵感'):'灵感库还是空的',desc:mode==='images'?'添加图片素材，或调整筛选。':'可记录新素材或清除当前筛选。',action:mode==='images'?h(Btn,{onClick:addImage},'添加图片'):world.inspirations.length?h(Btn,{onClick:reset},'清除筛选'):null})
          : h('div',{className:'wl-lib-layout is-'+mode},list.slice(0,count).map(insp=>h(InspirationCard,{key:insp.id,insp,mode,multi,map,manage:()=>Menu(insp),selected:multi?marked.includes(insp.id):chosen===insp,choose:e=>choose(insp,e),onOpen:()=>openInsp(insp),onPreview:()=>setPreview(insp)}))),
        count<list.length&&h(Btn,{onClick:()=>Count(count+80)},'显示更多'))),
      chosen&&!multi&&h('aside',{className:'paper-detail','aria-label':'灵感详情'},
        h('div',{className:'wl-row'},h('strong',null,'灵感详情'),h(Btn,{size:'sm',onClick:()=>pick(null)},'收起'),chosen?h(Btn,{size:'sm',icon:'edit',onClick:()=>openInsp(chosen)},'编辑'):null),
        chosen?h(React.Fragment,null,
          chosen.imageAssetId?h('button',{className:'paper-thumb',onClick:()=>setPreview(chosen)},h('img',{src:assetUrl(chosen.imageAssetId),alt:'查看原图'})):null,
          h('h3',null,chosen.title||'未命名灵感'),h('p',null,rawText(chosen)),
          h('div',{className:'wl-row'},h(Btn,{size:'sm',onClick:()=>organize([chosen.id])},'整理分组'),h(Btn,{size:'sm',onClick:()=>map(chosen)},chosen.regionId?'定位':'关联地点')),
          h(Btn,{size:'sm',onClick:async()=>{try{applyResult(await api('inspiration.save',{worldId:world.id,item:{id:chosen.id,anchor:!chosen.anchor}}))}catch(e){toast(e.message,'error')}}},chosen.anchor?'取消主灵感':'设为主灵感'),
          h('small',null,[...(chosen.groups||[]),...(chosen.tags||[])].join(' · ')),
          h('small',null,'来源 · '+(chosen.source?.ref||'未填写')),
          h('details',null,h('summary',null,'快捷关联章节'),h('small',null,world.chapters.length?'可多选，取消勾选保留原文。':'在故事工坊创建章节后即可关联。'),
          world.chapters.map(c=>h('div',{className:'paper-ref',key:c.id},
            h('label',null,h('input',{type:'checkbox',disabled:busy,checked:(c.linkedInspirationIds||[]).includes(chosen.id),onChange:()=>linkChapter(c,chosen)}),
              (world.series.find(s=>s.id===c.seriesId)?.title||'未分组')+' · '+c.title),
            h('button',{type:'button',className:'wl-lib-related',onClick:()=>openInWorkshop('chapter',c.id)},'打开 ↗')))))
          :h('p',null,'当前没有素材。'))),


    menu&&h(Modal,{title:menu.title||'灵感',size:'sm',onClose:()=>Menu(null)},
      h('div',{className:'wl-col'},
        h(Btn,{onClick:()=>{Menu(null);openInsp(menu)}},'编辑灵感'),
        h(Btn,{onClick:()=>{Menu(null);organize([menu.id])}},'分组与标签'),
        h(Btn,{onClick:()=>{Menu(null);const {id,...copy}=menu;openModal('inspiration',{item:{...copy,title:menu.title+'（副本）'}})}},'复制为新灵感'),
        h(Btn,{onClick:()=>{Menu(null);app.confirm({title:'删除这条灵感？',message:'将移除地图标记和所有引用，正文保留。可撤回。',danger:true,confirmLabel:'删除',onConfirm:async()=>{try{applyResult(await api('inspiration.delete',{worldId:world.id,id:menu.id}));pick(null)}catch(e){toast(e.message,'error')}}})}},'删除灵感'))),
    manage&&h(Modal,{title:'整理 '+manage.length+' 条灵感',size:'sm',onClose:()=>Manage(null),footer:h(Btn,{variant:'primary',disabled:busy||!group.trim(),onClick:saveGroup},'确认整理')},
      h('div',{className:'wl-col'},select('整理方式',op,v=>{Op(v);Group('')},[['add','加入分组（保留原有分组）'],['move','移至分组（替换原有分组）'],['remove','移出分组'],['tag','添加标签']]),
      op==='remove'?select('目标分组',group,Group,[['','请选择分组'],...groups.map(g=>[g,g])]):h('input',{className:'wl-input',maxLength:48,value:group,placeholder:op==='tag'?'输入标签':'输入新分组名或选择已有分组',onChange:e=>Group(e.target.value)}),
      op!=='tag'&&op!=='remove'&&h('div',{className:'ink-tools'},groups.map(g=>h(Btn,{key:g,onClick:()=>Group(g)},g))),
      h('small',null,'灵感可以属于多个分组。移出最后一条后，空分组自动消失。'))),
    h('dialog', { className: 'wl-lib-preview', ref: previewDialog, onClose: () => setPreview(null), 'aria-label': '图片预览' },
      preview ? h(React.Fragment, null,
        h('header', { className: 'wl-row', style: {justifyContent:'space-between',marginBottom:8} }, h('strong', null, preview.title || '灵感原图'), h(Btn,{size:'sm',onClick:() => previewDialog.current.close()},'关闭预览')),
        h('img', { src: assetUrl(preview.imageAssetId), alt: preview.title || '灵感原图' }),
        preview.source?.ref ? h('p', { className:'wl-small' }, '来源：' + preview.source.ref) : null,
        preview.text ? h('p', { className:'wl-small', style:{whiteSpace:'pre-wrap'} }, '备注：' + preview.text) : null,
        h('div',{className:'wl-row',style:{flexWrap:'wrap',margin:'6px 0'}},
          preview.regionId ? h('span',{className:'wl-small'},'地点：' + regionLabel(world,preview.regionId)) : null,
          previewPeople.map(person => h(Btn,{key:person.id,size:'xs',variant:'soft',onClick:() => { previewDialog.current.close(); openModal('character',{item:person}) }},person.name))),
        h(Btn, { size:'sm', onClick: () => { previewDialog.current.close(); openInsp(preview) } }, '编辑素材')) : null))
}


function InspirationModal({ item, preset, onClose }) {
  const app = useApp()
  const { world, analysis, applyResult, toast, confirm } = app
  const existing = item && item.id
  const [draft, setDraft] = useState(() => mergedInspiration(item, preset))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(null)
  const [previewing, setPreviewing] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [showMask, setShowMask] = useState(false)
  const fileRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const setNested = (k, k2, v) => setDraft((d) => ({ ...d, [k]: { ...(d[k] || {}), [k2]: v } }))
  const linkOptions = useMemo(() => world.inspirations.filter((i) => i.id !== (existing || draft.id)), [world.inspirations, existing, draft.id])
  const autoScope = analysis && analysis.ranking && draft.id && analysis.ranking[draft.id] ? analysis.ranking[draft.id].autoScope : null

  const handleUpload = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const dataUrl = await compressImage(file)
      const res = await api('asset.upload', { dataUrl, name: file.name })
      setDraft((d) => ({
        ...d, imageAssetId: res.assetId,
        source: { ...d.source, kind: d.source.kind === 'original' && !d.source.ref ? 'image' : d.source.kind },
      }))
      toast('图片已保存到本地素材库', 'success')
    } catch (err) { toast(err.message, 'error') } finally { setUploading(false) }
  }
  const onDrop = (e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) handleUpload(f) }
  const runPreview = async () => {
    setPreviewing(true)
    try {
      const res = await api('inspiration.camouflagePreview', {
        worldId: world.id, id: existing ? draft.id : undefined,
        draft: { title: draft.title, text: draft.text, tags: draft.tags, type: draft.type, camouflage: draft.camouflage },
      })
      setPreview(res.preview)
    } catch (err) { toast(err.message, 'error') } finally { setPreviewing(false) }
  }
  const applyPreview = () => {
    if (!preview) return
    set('processedText', preview.text)
    toast('已采用为加工文本；生成故事/设定时会优先使用它', 'success')
  }
  const addLink = () => {
    const target = linkOptions.find((i) => !(draft.links || []).some((l) => l.targetId === i.id))
    if (!target) { toast('没有更多可关联的灵感了', 'info'); return }
    set('links', [...(draft.links || []), { targetId: target.id, kind: 'support' }])
  }
  const updateLink = (idx, patch) => set('links', (draft.links || []).map((l, i) => (i === idx ? { ...l, ...patch } : l)))
  const removeLink = (idx) => set('links', (draft.links || []).filter((_, i) => i !== idx))
  const save = async () => {
    if (!draft.title.trim() && !draft.text.trim() && !draft.imageAssetId) { toast('至少写一句话、起个标题，或上传一张图片。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...draft, time: { from: parseNumField(draft.time.from), to: parseNumField(draft.time.to) }, weight: Number(draft.weight) || 50 }
      if (existing) payload.id = draft.id
      const res = await api('inspiration.save', { worldId: world.id, item: payload })
      applyResult(res)
      onClose()
      toast(existing ? '灵感已更新，分级与状态已刷新' : '已收进灵感库', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => {
    confirm({
      title: '删除这条灵感？', message: `「${draft.title || '未命名灵感'}」会从灵感库中移除，相关引用与冲突也会一并清理。`, danger: true, confirmLabel: '删除',
      onConfirm: async () => {
        try {
          const res = await api('inspiration.delete', { worldId: world.id, id: draft.id })
          applyResult(res); onClose(); toast('灵感已删除', 'success')
        } catch (err) { toast(err.message, 'error') }
      },
    })
  }

  const camoOn = T.camouflage.filter((f) => draft.camouflage[f.key]).length
  return h(Modal, {
    title: existing ? '编辑灵感' : '记录灵感', subtitle: existing ? '修改后保存，锚定、冲突和状态机会自动重算。' : '碎片不用完整，先收进来。', icon: 'sparkles', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, existing ? '原创化选项默认关闭；开启后会同时影响加工文本与 AI 生成。' : '保存后会进入收件箱；在「锚定」页可把它设为主灵感。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving || uploading }, saving ? '保存中…' : (existing ? '保存修改' : '收进灵感库')),
    ],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '标题', className: 'wl-span-2' },
          h('input', { className: 'wl-input', value: draft.title, placeholder: '给它起个你认得出的名字；留空会自动从正文截取', onChange: (e) => set('title', e.target.value) })),
        h(Field, { label: '类型', className: 'wl-span-2' },
          h('div', { className: 'wl-type-pills' }, typeListFor(world).map((t) => h(Chip, { key: t, color: typeMetaFor(t, world).color, active: draft.type === t, onClick: () => set('type', t) }, `${typeMetaFor(t, world).short} ${t}`))),
          h('input', { className: 'wl-input wl-input-sm', list: 'wl-insp-custom-types', value: T.types[draft.type] ? '' : draft.type, placeholder: '或输入新类型，例如：梦境 / 生物 / 魔法…（保存后自动出现在筛选里，并自动关联/可选图标）', 'aria-label': '自定义灵感类型', onChange: (e) => { const v = e.target.value.trim(); if (v) set('type', v) } }),
          h('datalist', { id: 'wl-insp-custom-types' }, typeListFor(world).map((t) => h('option', { key: t, value: t })))),
        h(Field, { label: '灵感图标', hint: '不选则按类型自动关联；显示在灵感库卡片、舞台边栏和地图标记上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'inspiration', { type: draft.type, title: draft.title, name: draft.title }), groups: ['inspiration', 'content', 'world'] })),
        h(Field, { label: '正文 / 描述', className: 'wl-span-2', hint: '可以是一句话、一段场景、人物小传，或从作品里摘下来的片段。' },
          h('textarea', { className: 'wl-textarea', rows: 5, value: draft.text, placeholder: '比如：海水退潮时会从每个人身上带走一件小事……', onChange: (e) => set('text', e.target.value) })),
        h(Field, { label: '图片来源 / 出处', hint: '上传截图或参考图；也可以只填作品名、链接或截图说明。' },
          h('div', { className: 'wl-col' },
            draft.imageAssetId
              ? h('div', { className: 'wl-upload has-image' },
                h('img', { src: assetUrl(draft.imageAssetId), alt: '灵感图片' }),
                h('div', { className: 'wl-row', style: { marginTop: 6, justifyContent: 'center' } },
                  h(Btn, { size: 'xs', icon: 'upload', onClick: () => fileRef.current && fileRef.current.click() }, '更换'),
                  h(Btn, { size: 'xs', variant: 'ghost', icon: 'close', onClick: () => set('imageAssetId', '') }, '移除')))
              : h('div', {
                className: cls('wl-drop', dragOver && 'is-over'), role: 'button', tabIndex: 0,
                onClick: () => fileRef.current && fileRef.current.click(),
                onKeyDown: (e) => { if (e.key === 'Enter') fileRef.current && fileRef.current.click() },
                onDragOver: (e) => { e.preventDefault(); setDragOver(true) }, onDragLeave: () => setDragOver(false), onDrop,
              }, h(Icon, { name: uploading ? 'refresh' : 'image', size: 20 }), h('span', null, uploading ? '正在保存图片…' : '点击或拖入图片 / 视频截图')),
            h('input', { ref: fileRef, type: 'file', accept: 'image/*', style: { display: 'none' }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) handleUpload(f) } }),
            h('input', { className: 'wl-input', value: draft.source.ref, placeholder: '作品名 / 链接 / 截图说明（可选）', onChange: (e) => setNested('source', 'ref', e.target.value) }))),
        h(Field, { label: '来源性质' },
          h('select', { className: 'wl-select', value: draft.source.kind, onChange: (e) => setNested('source', 'kind', e.target.value) },
            Object.entries(T.sources).map(([k, v]) => h('option', { key: k, value: k, label: v })))),
        h(Field, { label: '归属区域', hint: '灵感属于哪条街、哪个区、哪座城，或者一片森林、沙漠、海洋。' },
          h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) },
            h('option', { value: '', label: '未归属' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}（${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}）` })))),
        h(Field, { label: '标签', hint: '用标签把灵感串起来；概念换壳也会参考标签。' },
          h(TagInput, { value: draft.tags, onChange: (v) => set('tags', v) }))),
      h('div', { className: 'wl-form-grid cols-3', style: { marginTop: 12 } },
        h(Field, { label: '时间起点', hint: '留空表示不参与时间过滤' },
          h('input', { className: 'wl-input', type: 'number', value: draft.time.from === null || draft.time.from === undefined ? '' : draft.time.from, placeholder: `如 ${world.time.min}`, onChange: (e) => setNested('time', 'from', parseNumField(e.target.value)) })),
        h(Field, { label: '时间终点', hint: '留空表示一直有效' },
          h('input', { className: 'wl-input', type: 'number', value: draft.time.to === null || draft.time.to === undefined ? '' : draft.time.to, placeholder: '至今', onChange: (e) => setNested('time', 'to', parseNumField(e.target.value)) })),
        h(Field, { label: '重要性权重', hint: '0–100，参与自动分级；主灵感本身权重更高' },
          h('div', { className: 'wl-row' },
            h('input', { type: 'range', min: 0, max: 100, value: draft.weight ?? 50, style: { flex: 1, accentColor: 'var(--wl-accent)' }, onChange: (e) => set('weight', Number(e.target.value)) }),
            h('span', { className: 'wl-small wl-muted', style: { width: 28, textAlign: 'right' } }, String(draft.weight ?? 50))))))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '定位与分析'),
      h('div', { className: 'wl-form-grid cols-3' },
        h(Field, { label: '故事 / 故事世界', hint: autoScope ? `自动判断：${T.scopes[autoScope].label}` : '自动判断会随引用与类型变化' },
          h('select', { className: 'wl-select', value: draft.scope, onChange: (e) => set('scope', e.target.value) },
            T.scopeList.map((k) => h('option', { key: k, value: k, label: k === 'auto' && autoScope ? `自动判断 → ${T.scopes[autoScope].label}` : T.scopes[k].label })))),
        h(Field, { label: '状态' },
          h('select', { className: 'wl-select', value: draft.status, onChange: (e) => set('status', e.target.value) },
            T.statusList.map((k) => h('option', { key: k, value: k, label: T.statuses[k].label })))),
        h(Field, { label: '与高概念的关系', hint: '手动选支撑/中立/违背后，不再按关键词自动判定' },
          h('select', { className: 'wl-select', value: draft.alignment || '', onChange: (e) => set('alignment', e.target.value || null) },
            h('option', { value: '', label: '未判定（按关键词自动判断）' }), h('option', { value: 'support', label: '支撑 / 回指高概念' }), h('option', { value: 'neutral', label: '中立' }), h('option', { value: 'violate', label: '违背高概念' })))),
      h('div', { style: { marginTop: 10 } },
        h('div', { className: 'wl-row', style: { alignItems: 'center' } },
          h(Toggle, { checked: draft.anchor, onChange: (v) => set('anchor', v), label: '设为主灵感（锚点）', hint: '分级会把它当作世界的必留项；可同时设多个。' }))))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, h(Icon, { name: 'link', size: 13 }), '与其他灵感的关系',
        h('span', { className: 'wl-dim wl-tiny', style: { fontWeight: 400 } }, ' 显式标记「冲突」会进入冲突分析')),
      (draft.links || []).length === 0 ? h(InlineEmpty, null, '还没有关联。可以把这条灵感与支撑它、呼应它或与它冲突的灵感连起来。') :
        (draft.links || []).map((l, idx) => h('div', { key: idx, className: 'wl-link-row' },
          h('select', { className: 'wl-select', value: l.targetId, onChange: (e) => updateLink(idx, { targetId: e.target.value }) },
            linkOptions.map((o) => h('option', { key: o.id, value: o.id, label: `${T.types[o.type] ? T.types[o.type].short : '·'} ${o.title}` }))),
          h('select', { className: 'wl-select', style: { width: 96, flex: 'none' }, value: l.kind, onChange: (e) => updateLink(idx, { kind: e.target.value }) },
            Object.entries(T.linkKinds).map(([k, v]) => h('option', { key: k, value: k, label: v }))),
          h(IconBtn, { icon: 'trash', label: '移除这条关联', onClick: () => removeLink(idx) }))),
      h('div', { style: { marginTop: 8 } }, h(Btn, { size: 'sm', icon: 'plus', onClick: addLink, disabled: linkOptions.length === 0 }, '添加关联')))
    ,
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, h(Icon, { name: 'sparkles', size: 13 }), '原创化加工', h('span', { className: 'wl-badge', style: { marginLeft: 4 } }, camoOn ? `已开启 ${camoOn} 项` : '默认全部关闭')),
      h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 10px', lineHeight: 1.6 } }, '开启后，生成故事/设定时会按这些选项做实质转化；也可以先生成一段本地加工预览，作为「加工文本」优先供生成使用。'),
      h('div', { className: 'wl-camo-grid' },
        T.camouflage.map((f) => h(Toggle, {
          key: f.key, checked: !!draft.camouflage[f.key], onChange: (v) => setNested('camouflage', f.key, v),
          label: f.label, hint: f.hint, small: true,
        }))),
      h('div', { className: 'wl-row', style: { marginTop: 10 } },
        h(Btn, { size: 'sm', icon: 'sparkles', onClick: () => setShowMask(!showMask) }, showMask ? '收起替换表' : '自定义替换表'),
        h('span', { className: 'wl-tiny wl-dim' }, '格式：每行一条「原名=新名」；未填时人名/地名会自动生成新名。')),
      showMask ? h('div', { style: { marginTop: 8 } },
        h(Field, { hint: '例如：盐汐港=雾隐渡；沈潮生=沈砚' },
          h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.camouflage.maskMap || '', placeholder: '原名=新名', onChange: (e) => setNested('camouflage', 'maskMap', e.target.value) }))) : null,
      h('div', { className: 'wl-row', style: { marginTop: 10 } },
        h(Btn, { size: 'sm', icon: 'refresh', onClick: runPreview, disabled: previewing }, previewing ? '生成中…' : '生成加工预览'),
        draft.processedText ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: () => { set('processedText', ''); setPreview(null) } }, '清除加工文本') : null,
        draft.processedText ? h('span', { className: 'wl-badge' }, '已有加工文本') : null),
      draft.processedText ? h('div', { style: { marginTop: 8 } },
        h('div', { className: 'wl-camo-preview-head' }, h('span', null, '当前采用的加工文本（生成时会优先使用）')),
        h('div', { className: 'wl-camo-preview' }, draft.processedText)) : null,
      preview ? h('div', { className: 'wl-camo-preview' },
        h('div', { className: 'wl-camo-preview-head' },
          h('span', null, preview.active ? `加工预览 · 替换 ${preview.changes.length} 处` : '加工预览'),
          h('div', { className: 'wl-row', style: { gap: 5 } },
            preview.active && preview.changes.length ? h(Btn, { size: 'xs', variant: 'soft', icon: 'check', onClick: applyPreview }, '采用为加工文本') : null)),
        preview.changes.length ? h('div', { className: 'wl-camo-changes' }, preview.changes.map((c, i) => h(Chip, { key: i, color: '#7b6bd6' }, `${c.from} → ${c.to}`))) : null,
        preview.instructions.length ? h('div', { className: 'wl-row', style: { marginBottom: 8, alignItems: 'flex-start' } },
          h('span', { className: 'wl-tiny wl-muted' }, '生成时会执行：'), preview.instructions.map((x, i) => h('span', { key: i, className: 'wl-badge', style: { height: 'auto', whiteSpace: 'normal', lineHeight: 1.5, padding: '3px 7px', fontWeight: 500 } }, x))) : null,
        h('div', null, preview.text || '（没有可加工的文本，仅保留生成时的重写要求）')) : null,
      draft.reconcileNotes && draft.reconcileNotes.length ? h('div', { style: { marginTop: 10 } },
        draft.reconcileNotes.map((n, i) => h('div', { key: i, className: 'wl-note-item' }, n.text))) : null)
  )
}

/* ---- 03a-guide.js ---- */
function IdeaGuide({onClose}){
 const {world:w,openModal,applyResult,toast}=useApp()
 const [step,go]=useState(0),[ids,set]=useState([]),[kind,choose]=useState(''),[target,aim]=useState(''),[title,name]=useState(''),[goal,describe]=useState(''),[category,cat]=useState('规则'),[q,search]=useState(''),[busy,wait]=useState(false)
 const options=kind==='章节'?w.chapters:kind==='舞台'?w.regions:null
 const item=options?.find(x=>x.id===target),selected=w.inspirations.filter(i=>ids.includes(i.id))
 const valid=step===0?ids.length:step===1?kind:options?item:kind==='主线'?goal.trim():true
 const labels=['选择灵感','选择用途','补充信息','确认']
 const usages={章节:'关联已有章节',主线:'构思新主线',短篇:'创建独立短篇',人物:'创建人物',设定:'补充世界设定',舞台:'放置到舞台',讨论:'与 AI 讨论'}
 async function next(){
  if(step<3)return go(step===1&&kind==='讨论'?3:step+1)
  if(kind==='讨论')return openModal('ai',{inspirationIds:ids,mode:'story'})
  wait(true)
  try{applyResult(await api('ideas.use',{worldId:w.id,ids,kind,target,title,goal,category,expected:item?.updatedAt}));toast('已使用 '+ids.length+' 条灵感，可从世界菜单撤销','success');onClose()}catch(e){toast(e.message,'error')}finally{wait(false)}
 }
 return h(Modal,{title:'使用灵感 · '+labels[step],subtitle:labels.map((x,i)=>(step===i?'● ':'')+x).join('　›　'),onClose,dirty:!!ids.length&&!busy,footer:[
 h(Btn,{key:'back',disabled:busy,onClick:()=>step?go(step===3&&kind==='讨论'?1:step-1):onClose()},step?'上一步':'取消'),
 h(Btn,{key:'go',variant:'primary',disabled:!valid||busy,onClick:next},step===3?(kind==='讨论'?'打开共创室':'确认使用'):'下一步')]},
 step===0?h('div',{className:'v-guide'},h('input',{className:'wl-input',value:q,onChange:e=>search(e.target.value),placeholder:'查找标题、来源或内容'}),h('strong',null,'已选 '+ids.length+' 条'),
 !w.inspirations.length?h(Btn,{onClick:()=>openModal('inspiration')},'先记录第一条灵感'):null,
 w.inspirations.filter(i=>[i.title,i.text,i.source?.ref].join(' ').includes(q)).map(i=>h('label',{key:i.id},h('input',{type:'checkbox',checked:ids.includes(i.id),onChange:e=>set(e.target.checked?[...ids,i.id]:ids.filter(a=>a!==i.id))}),i.title||i.text,h('small',null,'　'+(i.source?.ref||i.text||'').slice(0,64))))):
 step===1?h('div',{className:'v-guide'},Object.entries(usages).map(([k,v])=>h('label',{key:k},h('input',{type:'radio',checked:kind===k,onChange:()=>{choose(k);aim('')}}),v))):
 step===2?h('div',{className:'v-guide'},options?h('label',null,kind+' * ',h('select',{className:'wl-select',value:target,onChange:e=>aim(e.target.value)},h('option',{value:''},options.length?'请选择':'请先创建'+kind),options.map(i=>h('option',{key:i.id,value:i.id},(w.series.find(s=>s.id===i.seriesId)?.title||'')+' '+(i.title||i.name))))):h('input',{className:'wl-input',placeholder:'名称，留空沿用首条灵感',value:title,onChange:e=>name(e.target.value)}),
 kind==='主线'?h('input',{className:'wl-input',placeholder:'主线目标 *',value:goal,onChange:e=>describe(e.target.value)}):null,
 kind==='设定'?h('select',{className:'wl-select',value:category,onChange:e=>cat(e.target.value)},'植物 动物 势力 文化 规则 历史 地理 道路 总纲 细节 其他'.split(' ').map(x=>h('option',{key:x},x))):null):
 h('div',{className:'v-guide'},h('h3',null,usages[kind]+' · '+(item?.title||item?.name||title||selected[0]?.title)),selected.map(i=>h('p',{key:i.id},i.title+'　'+i.text)),h('strong',null,kind==='讨论'?'进入共创室后由你确认发送。':kind==='舞台'?'会替换所选灵感的原有位置。':kind==='章节'?'只增加关联，保留章节原文。':kind==='主线'||kind==='短篇'?'新建系列和首章，灵感写入摘要，正文留空。':'新建记录并保留来源关联。'),h('small',null,goal|| (kind==='设定'?category:'') )))
}
function LoomGallery({onClose}){
 const {world:w,applyResult,toast}=useApp()
 const [images,list]=useState([]),[id,pick]=useState(''),[prompt,type]=useState(''),[busy,wait]=useState(false),[msg,status]=useState('')
 useEffect(()=>{api('gallery.list').then(x=>{list(x.ids);pick(x.ids[0]||'')}).catch(e=>status(e.message))},[])
 async function run(fn){wait(true);status('处理中…');try{const x=await fn();if(x.assetId){list(a=>[x.assetId,...a]);pick(x.assetId);status('已加入本地图片库')}else{applyResult(x);toast('已应用图片','success');onClose()}}catch(e){status(e.message+'　生成图片需开启本地 WebUI API。')}finally{wait(false)}}
 return h(Modal,{title:'图片库',subtitle:'本机工程共享素材 · 点击选择，双击预览',onClose,footer:[
 h('span',{key:'s',role:'status'},msg),h(Btn,{key:'gen',disabled:busy||!prompt.trim(),onClick:()=>run(()=>api('gallery.generate',{prompt}))},'本地生成'),
 h(Btn,{key:'c',disabled:busy||!id,onClick:()=>run(()=>api('world.cover.set',{worldId:w.id,assetId:id,expectedAssetId:w.coverAssetId||''}))},'设为封面'),
 h(Btn,{key:'i',disabled:busy||!id,variant:'primary',onClick:()=>run(()=>api('inspiration.save',{worldId:w.id,item:{imageAssetId:id,title:prompt.trim().slice(0,25)||'图片素材',source:{kind:'image'}}}))},'收为灵感')]},
 h('div',{className:'v-guide'},h('input',{type:'file',accept:'image/png,image/jpeg,image/gif,image/webp',disabled:busy,onChange:e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>run(()=>api('asset.upload',{dataUrl:reader.result,name:f.name}));reader.readAsDataURL(f)}}),
 h('input',{className:'wl-input',value:prompt,onChange:e=>type(e.target.value),placeholder:'画面描述 · 使用本地 Stable Diffusion WebUI'}),
 id?h('img',{src:assetUrl(id),style:{maxHeight:230,maxWidth:'100%',margin:'auto'},alt:'选中图片'}):null,
 h('div',{className:'ink-tools'},images.map(x=>h('button',{key:x,className:'ink-button','aria-pressed':x===id,onClick:()=>pick(x),onDoubleClick:()=>window.open(assetUrl(x),'_blank','noopener')},h('img',{src:assetUrl(x),width:72,height:60,style:{objectFit:'cover'},loading:'lazy',alt:x}))))))
}

/* ---- 04-analyze.js ---- */
/* Anchor desk: high concept, ranking, conflict analysis, reconciliation, triage and health check. */

function HighConceptCard() {
  const [full,setFull]=useState(false)
  const { world, analysis, openModal } = useApp()
  const hc = world.highConcept || {}
  const missing = !hc.statement || !hc.normal || !hc.twist || !hc.theme || !hc.stance || !hc.advice
  return h('div', { className: 'wl-hc-card'+(full?' v-full':'') },
    h('div', { className: 'wl-hc-top' },
      h('div', { className: 'wl-hc-label' }, h(Icon, { name: 'compass', size: 13 }), '高概念 · High Concept'),
      h(Btn, { size: 'sm', variant: 'soft', icon: 'edit', onClick: () => openModal('worldSettings', {}) }, '编辑高概念与造核')),
    h('div', { className: cls('wl-hc-quote', !hc.statement && 'is-empty') }, hc.statement || '还没有写高概念。先用一句话说清：这个世界的「常规认知 → 反差」是什么？'),
    hc.statement?.length>65?h(Btn,{size:'sm',onClick:()=>setFull(v=>!v)},full?'收起':'展开全文'):null,
    (hc.normal || hc.twist) ? h('div', { className: 'wl-hc-contrast' },
      h('div', { className: 'wl-hc-contrast-box' }, h('b', null, '常规认知'), hc.normal || '—'),
      h('span', { className: 'wl-hc-contrast-arrow' }, '→'),
      h('div', { className: 'wl-hc-contrast-box' }, h('b', null, '反差设定'), hc.twist || '—')) : null,
    h('div', { className: 'wl-hc-meta' },
      h(Chip, { color: '#8a6fd1' }, h('b', null, '主题 '), hc.theme || '未填'),
      h(Chip, { color: '#3d9a8b', title: hc.stance }, h('b', null, '观点 '), excerpt(hc.stance || '未填', 34)),
      h(Chip, { color: '#c2903f', title: hc.advice }, h('b', null, '建议 '), excerpt(hc.advice || '未填', 34)),
      hc.exceptions && hc.exceptions.length ? h(Chip, { color: '#d97757', title: hc.exceptions.join('\n') }, `已声明 ${hc.exceptions.length} 条例外/张力`) : null,
      missing && !hc.statement ? h('span', { className: 'wl-tiny wl-muted' }, '提示：填好高概念后，分级、违背检测和 AI 生成都会更准确。') : null))
}

const ANCHOR_DISPOSITIONS = {
  foreshadow: { action: '标记为伏笔', state: '保留为伏笔' },
  perspective: { action: '标记为角色认知差异', state: '保留为角色认知差异' },
  deferred: { action: '暂时搁置', state: '已暂时搁置' },
}

function ConflictCard({ conflict, analysis }) {
  const { world, openModal, applyResult, toast, openInWorkshop } = useApp()
  const [busy, setBusy] = useState(false)
  const a = world.inspirations.find(i => i.id === conflict.aId)
  const b = conflict.bId ? world.inspirations.find(i => i.id === conflict.bId) : null
  const ids = new Set([a?.id, b?.id].filter(Boolean))
  const explicitlyNamesInspiration = rec => (rec.linkedInspirationIds || []).some(id => ids.has(id))
  const chapters = (world.chapters || []).filter(explicitlyNamesInspiration)
  const characters = (world.characters || []).filter(explicitlyNamesInspiration)
  const lore = (world.lore || []).filter(explicitlyNamesInspiration)
  const disposition = ANCHOR_DISPOSITIONS[conflict.disposition]
  const handled = conflict.resolved || conflict.ignored || !!disposition
  const firstLabel = a?.title || '原灵感已移除'
  const secondLabel = b?.title || '高概念'
  const firstEvidence = conflict.evidence?.a || (a ? (a.text || rawText(a)) : '')
  const secondEvidence = conflict.evidence?.b || (b ? (b.text || rawText(b)) : world.highConcept?.statement) || ''
  const prior=(world.conflictDispositions||[]).find(x=>x.key===conflict.key)
  const [authorNote,setAuthorNote]=useState(prior?.note||'')
  const saveDisposition = async value => {
    if (busy) return
    setBusy(true)
    try {
      const result = await api('conflict.disposition', { worldId: world.id, conflictKey: conflict.key, disposition: value, note:authorNote.trim() })
      applyResult(result)
      toast(value ? '已记录作者判断，原文与设定未改动' : '已恢复为待判断', 'success')
    } catch (error) { toast(error.message, 'error') }
    finally { setBusy(false) }
  }
  const unignore = async () => {
    try { applyResult(await api('conflict.ignore', { worldId: world.id, conflictKey: conflict.key, ignored: false })); toast('已恢复为待判断', 'info') }
    catch (err) { toast(err.message, 'error') }
  }
  const openSource = rec => rec ? openModal('inspiration', { item: rec }) : openModal('worldSettings', {})
  const excerptLine = (label,text,show) => h('blockquote', { style:{margin:'0',padding:'8px 12px',borderLeft:'2px solid var(--wl-line,#dad9ce)',overflowWrap:'anywhere'} },
    h('button',{className:'wl-btn wl-btn-ghost wl-btn-xs',style:{height:'auto',padding:0,fontWeight:650,whiteSpace:'normal',textAlign:'left'},type:'button',onClick:show},label),
    h('div',{style:{marginTop:4,whiteSpace:'pre-line'}}, text ? excerpt(text, 300) : '当前没有可引用的原句。'))
  const relatedChapters = h('section',{'aria-label':'受影响章节',style:{marginTop:10}},
    h('strong',null,'受影响章节'),
    chapters.length ? h('div',{className:'wl-row',style:{flexWrap:'wrap',gap:5,marginTop:4}},
      chapters.map(ch => h(Btn,{key:ch.id,size:'xs',variant:'soft',onClick:() => openInWorkshop('chapter',ch.id)},ch.title || '未命名章节')))
      : h('p',{className:'wl-small wl-muted',style:{margin:'4px 0'}},'尚无章节直接引用这两条证据。'));
  return h('article', { className: cls('wl-conflict-card', handled && 'is-resolved') },
    h('div',{className:'wl-conflict-head'},
      h('strong',null,firstLabel + ' / ' + secondLabel),
      disposition ? h('span',{className:'wl-badge',role:'status'},disposition.state)
        : conflict.resolved ? h('span',{className:'wl-badge'},'已圆设定')
        : conflict.ignored ? h('span',{className:'wl-badge'},'旧版：已忽略') : null),
    prior?.note?h('p',{className:'paper-author-note'},(disposition?'作者备注 · ':'证据有变，上次备注 · ')+prior.note):null,
    h('p',{className:'wl-conflict-reason'},conflict.reason || '这两处内容可能互相矛盾，请按原文判断。'),
    h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',gap:10}},
      excerptLine(firstLabel,firstEvidence,() => openSource(a)),
      excerptLine(secondLabel,secondEvidence,() => openSource(b))),
    relatedChapters,
    characters.length || lore.length ? h('details',{style:{marginTop:9}},
      h('summary',null,'其他明确引用（' + (characters.length + lore.length) + '）'),
      h('div',{className:'wl-row',style:{flexWrap:'wrap',marginTop:6}},
        characters.map(rec => h(Btn,{key:rec.id,size:'xs',onClick:() => openModal('character',{item:rec})},rec.name)),
        lore.map(rec => h(Btn,{key:rec.id,size:'xs',onClick:() => openInWorkshop('lore',rec.id)},rec.title)))) : null,
    h('div',{className:'wl-conflict-actions',style:{flexWrap:'wrap',gap:6,marginTop:10}},
      !handled ? h(React.Fragment,null,
        h(Btn,{size:'sm',variant:'primary',onClick:() => openModal('reconcile',{conflictKey:conflict.key})},'修正设定'),
        h('details',{className:'wl-anchor-dispositions'},
          h('summary',null,'有意保留 / 搁置'),
          h('textarea',{className:'wl-input',rows:2,maxLength:2000,placeholder:'作者备注（随下方选择一起保存）',value:authorNote,onChange:e=>setAuthorNote(e.target.value)}),
          h('div',{className:'wl-anchor-disposition-actions'},Object.entries(ANCHOR_DISPOSITIONS).map(([value,meta]) => h(Btn,{key:value,size:'sm',disabled:busy,onClick:() => saveDisposition(value)},meta.action)))),
        h(Btn,{size:'sm',variant:'ghost',onClick:() => openModal('ai',{mode:'reconcile',conflictKey:conflict.key,inspirationIds:[...ids]})},'邀请 AI 讨论')) : null,
      disposition ? h(Btn,{size:'sm',variant:'ghost',disabled:busy,onClick:() => saveDisposition(null)},'恢复为待判断') : null,
      conflict.ignored && !disposition ? h(Btn,{size:'sm',variant:'ghost',onClick:unignore},'恢复为待判断') : null,
      conflict.resolved ? h(Btn,{size:'sm',variant:'soft',onClick:() => openSource(b || a)},'查看相关素材') : null),
    h('details',{className:'wl-small wl-muted',style:{marginTop:9}},
      h('summary',null,'判断依据与严重程度'),
      h('p',null, (conflict.source === 'explicit' ? '来自显式标记' : conflict.source === 'flag' ? '来自手动标记' : '来自本地线索匹配') + '；严重程度：' + (T.severities[conflict.severity || 'medium'] || '中等') + '。提示是线索，不代表作者写错。')))
}

const WL_ANCHOR_STYLE = [
  '.wl-anchor-workspace{display:grid;gap:12px;container:loom-anchor / inline-size;--wa-paper:var(--wl-panel,#fffdf6);--wa-soft:color-mix(in srgb,var(--wa-paper) 93%,#768c75);--wa-accent:color-mix(in srgb,var(--wa-paper) 81%,#80a387)}',
  '.wl-anchor-desk{background:var(--wa-paper);border:1px solid var(--wl-line,#dedcd2);border-radius:14px;overflow:clip}',
  '.wl-anchor-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 16px;border-bottom:1px solid var(--wl-line,#dedcd2);flex-wrap:wrap}',
  '.wl-anchor-switch{display:flex;gap:6px;align-items:center}.wl-anchor-switch [aria-pressed=true]{background:var(--wa-accent);font-weight:650;border-color:color-mix(in srgb,var(--wl-line,#dedcd2),#769a81 32%)}',
  '.wl-anchor-search{display:flex;align-items:center;gap:7px;color:var(--wl-muted);width:min(100%,314px)}.wl-anchor-search .wl-input{width:100%}',
  '.wl-anchor-grid{display:grid;grid-template-columns:minmax(190px,29%) minmax(0,1fr);min-height:340px}.wl-anchor-queue{padding:16px 11px;background:var(--wa-soft);border-inline-end:1px solid var(--wl-line,#dedcd2)}',
  '.wl-anchor-queue-head{padding:0 5px 9px;display:flex;justify-content:space-between;gap:7px;align-items:baseline}.wl-anchor-queue-head h3{font-size:13px;margin:0}.wl-anchor-queue-head small{color:var(--wl-muted)}',
  '.wl-anchor-queue ul{margin:0;padding:0;list-style:none;display:grid;gap:4px;max-height:clamp(250px,62vh,680px);overflow:auto;scrollbar-gutter:stable}',
  '.wl-anchor-queue button{border:1px solid transparent;background:transparent;color:inherit;border-radius:8px;width:100%;text-align:start;padding:9px 8px;display:grid;gap:2px;cursor:pointer;overflow-wrap:anywhere}',
  '.wl-anchor-queue button:hover,.wl-anchor-queue button[aria-pressed=true]{background:var(--wa-accent);border-color:color-mix(in srgb,var(--wl-line,#dedcd2),#769a81 25%)}.wl-anchor-queue button span,.wl-anchor-queue button small{color:var(--wl-muted);font-size:12px}',
  '.wl-anchor-reading{padding:17px clamp(12px,3vw,30px);min-width:0}.wl-anchor-reading .wl-conflict-card{margin:0;padding:0;background:transparent;border:0;opacity:1;box-shadow:none}.wl-anchor-reading .wl-conflict-head{font-size:clamp(16px,2vw,22px);margin-bottom:7px}',
  '.wl-anchor-reading blockquote{background:var(--wa-soft);border-radius:4px 8px 8px 4px;line-height:1.6}.wl-anchor-reading .wl-conflict-reason{margin-bottom:12px}',
  '.wl-anchor-dispositions{align-self:center}.wl-anchor-dispositions summary{list-style-position:inside;border:1px solid var(--wl-line,#dedcd2);padding:5px 8px;border-radius:7px;cursor:pointer}.wl-anchor-disposition-actions{display:flex;flex-wrap:wrap;gap:5px;padding:6px 0}',
  '@container loom-anchor (max-width:680px){.wl-anchor-grid{grid-template-columns:1fr}.wl-anchor-queue{border-inline-end:0;border-bottom:1px solid var(--wl-line,#dedcd2)}.wl-anchor-queue ul{max-height:155px}.wl-anchor-reading{padding:13px}.wl-anchor-toolbar{padding:10px}}'
].join('')
function AnchorTab() {
  const { world, analysis, applyResult, toast, openModal } = useApp()
  const [tierFilter, setTierFilter] = useState('all')
  const [query, setQuery] = useState('')
  const memory=loomLibraryState(world.id)
  const [conflictShelf, setConflictShelf] = useState(memory.conflictShelf||'pending')
  const [focusKey, setFocusKey] = useState(memory.focusKey||'')
  const [conflictQuery, setConflictQuery] = useState(memory.conflictQuery||'')
  useEffect(()=>{Object.assign(memory,{conflictShelf,focusKey,conflictQuery})},[conflictShelf,focusKey,conflictQuery])
  const ranking = analysis?.ranking || {}
  const tierOrder = { core: 0, pillar: 1, support: 2, accent: 3 }
  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return world.inspirations.filter(i =>
      (tierFilter === 'all' || ranking[i.id]?.tier === tierFilter) &&
      (!q || [i.title, i.text, ...(i.tags || [])].filter(Boolean).join(' ').toLowerCase().includes(q)))
      .sort((a,b) => tierOrder[ranking[a.id]?.tier || 'accent'] - tierOrder[ranking[b.id]?.tier || 'accent'] ||
        (b.anchor ? 1 : 0) - (a.anchor ? 1 : 0) || (ranking[b.id]?.score || 0) - (ranking[a.id]?.score || 0))
  }, [world.inspirations, ranking, tierFilter, query])
  const all = analysis?.conflicts || []
  const pending = all.filter(c => !c.resolved && !c.ignored && !c.disposition)
  const handled = all.filter(c => c.resolved || c.ignored || c.disposition)
  const pool = conflictShelf === 'handled' ? handled : pending
  const visible = useMemo(() => {
    const words = conflictQuery.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean)
    if (!words.length) return pool
    const inspirations = new Map(world.inspirations.map(i => [i.id,i]))
    return pool.filter(c => {
      const a=inspirations.get(c.aId), b=inspirations.get(c.bId)
      const chapters=(world.chapters || []).filter(ch => (ch.linkedInspirationIds || []).some(id => id===a?.id || id===b?.id))
      const text=[a?.title,b?.title,c.reason,c.evidence?.a,c.evidence?.b,...chapters.map(ch=>ch.title)].filter(Boolean).join(' ').toLocaleLowerCase()
      return words.every(word => text.includes(word))
    })
  }, [pool, world.inspirations, world.chapters, conflictQuery])
  const toggleAnchor = async insp => {
    try {
      applyResult(await api('inspiration.save', { worldId:world.id,item:{id:insp.id,anchor:!insp.anchor} }))
      toast(insp.anchor ? '已取消锚定' : '已设为主灵感', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const selected = visible.find(c => c.key === focusKey) || visible[0]
  const selectedState = conflictShelf === 'handled' ? '已处理记录' : '待判断的矛盾'
  const findTitle = id => id ? world.inspirations.find(i=>i.id===id)?.title || '已移除的素材' : '高概念'
  return h('div',{className:'wl-anchor-workspace'},
    h('style',null, WL_ANCHOR_STYLE),
    h('section',{className:'wl-anchor-desk','aria-label':'矛盾处理台'},
      h('header',{className:'wl-anchor-toolbar'},
        h('div',{className:'wl-anchor-switch',role:'group','aria-label':'矛盾状态'},
          h(Btn,{size:'sm','aria-pressed':conflictShelf==='pending',onClick:()=>{setFocusKey('');setConflictShelf('pending')}},'待判断 · '+pending.length),
          h(Btn,{size:'sm','aria-pressed':conflictShelf==='handled',onClick:()=>{setFocusKey('');setConflictShelf('handled')}},'已处理 · '+handled.length)),
        h('div',{className:'wl-anchor-search'},h(Icon,{name:'search',size:15}),
          h('input',{type:'search',className:'wl-input',value:conflictQuery,onChange:e=>{setFocusKey('');setConflictQuery(e.target.value)},'aria-label':'搜索矛盾与章节',placeholder:'搜证据、素材或章节'}))),
      h('div',{className:'wl-anchor-grid'},
        h('aside',{className:'wl-anchor-queue','aria-label':'矛盾列表'},
          h('div',{className:'wl-anchor-queue-head'},h('h3',null,selectedState),h('small',{role:'status'},visible.length+' 条')),
          h('ul',null,visible.map(c=>{
            const first=findTitle(c.aId), second=findTitle(c.bId)
            const state=ANCHOR_DISPOSITIONS[c.disposition]?.state || (c.resolved?'已修正':c.ignored?'旧版已忽略':'待判断')
            return h('li',{key:c.key},h('button',{type:'button','aria-pressed':selected?.key===c.key,onClick:()=>setFocusKey(c.key)},
              h('strong',null,first),h('span',null,'与 '+second),conflictShelf==='handled'?h('small',null,state):null))
          }))),
        h('div',{className:'wl-anchor-reading',role:'region','aria-label':'所选矛盾的原文与处理'},
          selected ? h(ConflictCard,{key:selected.key,conflict:selected,analysis})
            : h(EmptyState,{icon:'check',title:conflictQuery.trim()?'没有匹配的矛盾':conflictShelf==='handled'?'还没有处理记录':'没有待判断的矛盾',desc:conflictQuery.trim()?'可换一个章节名或原文关键词。':conflictShelf==='handled'?'伏笔、认知差异和已修正的记录会留在这里。':'有新的疑点时，会在这里列出原文。',compact:true})))),
    h('details',{className:'wl-card'},
      h('summary',null,'灵感分级、评分和算法说明'),
      h('p',{className:'wl-small wl-muted'},'分级使用锚点、项目中的引用与一致性等本地线索；不是对作品好坏的评分。'),
      h('div',{className:'wl-row',style:{flexWrap:'wrap',gap:6,marginBottom:8}},
        h('input',{value:query,onChange:e=>setQuery(e.target.value),placeholder:'搜索分级列表','aria-label':'搜索分级列表'}),
        h('select',{value:tierFilter,onChange:e=>setTierFilter(e.target.value),'aria-label':'按分级筛选'},
          h('option',{value:'all'},'全部分级'),T.tierList.map(t => h('option',{key:t,value:t},T.tiers[t].label)))),
      list.map(insp => {
        const rank = ranking[insp.id] || {tier:'accent',score:0,reasons:[]}
        return h('div',{key:insp.id,className:'wl-rank-row'},
          h('button',{type:'button',className:cls('wl-star-btn',insp.anchor && 'is-on'),onClick:() => toggleAnchor(insp),'aria-pressed':!!insp.anchor,'aria-label':'主灵感：' + insp.title},h(Icon,{name:'star',size:15,fill:insp.anchor})),
          h('div',{className:'wl-rank-main'},
            h(Btn,{size:'xs',variant:'ghost',onClick:() => openModal('inspiration',{item:insp})},insp.title),
            h('div',{className:'wl-small wl-muted'},(rank.reasons || []).join(' · '))),
          h('span',{className:'wl-small'},(T.tiers[rank.tier]?.label || '点缀') + ' · ' + rank.score))
      })))
}


function TriageTab() {
  const { world, analysis, applyResult, toast, openModal } = useApp()
  const ranking = analysis ? analysis.ranking : {}
  const [showStories, setShowStories] = useState(false)
  const scopes = ['story', 'world', 'both']
  const counts = { story: 0, world: 0, both: 0 }
  for (const insp of world.inspirations) {
    const sc = insp.scope && insp.scope !== 'auto' ? insp.scope : ((ranking[insp.id] && ranking[insp.id].autoScope) || 'world')
    counts[sc] = (counts[sc] || 0) + 1
  }
  const setScope = async (insp, scope) => {
    try {
      const res = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, scope } })
      applyResult(res)
    } catch (err) { toast(err.message, 'error') }
  }
  const toggleWorld = async (series, affectsWorld) => {
    try {
      const res = await api('series.save', { worldId: world.id, item: { id: series.id, affectsWorld } })
      applyResult(res); toast(affectsWorld ? `系列《${series.title}》现在同时属于故事世界，并写入世界史` : `系列《${series.title}》只作为故事存在（章节事件仍会推动角色与区域状态）`, 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  return h('div', { className: 'wl-stack', style: { gap: 16 } },
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '灵感分流：故事，还是故事世界？', sub: '故事 = 发生在某地的一个事件；故事世界 = 孕育无数故事的容器。自动判断会参考类型与引用关系，你可以逐条改。' }),
      h('div', { className: 'wl-triage-summary' },
        h(Chip, { color: T.scopes.story.color }, `故事 ${counts.story}`),
        h(Chip, { color: T.scopes.world.color }, `故事世界 ${counts.world}`),
        h(Chip, { color: T.scopes.both.color }, `两者皆是 ${counts.both}`)),
      world.inspirations.length === 0 ? h(InlineEmpty, null, '还没有灵感可以分流。') :
        h('div', null, world.inspirations.map((insp) => {
          const r = ranking[insp.id]
          const auto = (r && r.autoScope) || 'world'
          const effective = insp.scope && insp.scope !== 'auto' ? insp.scope : auto
          return h('div', { key: insp.id, className: 'wl-triage-row' },
            h('span', { className: 'wl-type-badge', style: { '--type-color': (T.types[insp.type] || T.types['概念']).color, width: 24, height: 24, fontSize: 11 } }, (T.types[insp.type] || T.types['概念']).short),
            h('button', { type: 'button', className: 'wl-triage-title wl-btn wl-btn-ghost wl-btn-xs', style: { height: 'auto', padding: 0, justifyContent: 'flex-start' }, onClick: () => openModal('inspiration', { item: insp }) }, insp.title),
            insp.scope === 'auto' || !insp.scope ? h('span', { className: 'wl-tiny wl-dim' }, `自动 → ${T.scopes[auto].label}`) : null,
            h(Segmented, { size: 'sm', value: effective, onChange: (v) => setScope(insp, v), options: scopes.map((s) => ({ value: s, label: T.scopes[s].label })) }),
            insp.scope === 'auto' || !insp.scope ? h(Btn, { size: 'xs', variant: 'ghost', title: '把自动判断固定下来', onClick: () => setScope(insp, auto) }, '采用判断') : h(Btn, { size: 'xs', variant: 'ghost', onClick: () => setScope(insp, 'auto') }, '恢复自动'))
        }))),
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '重要到影响世界的系列', sub: '所有章节事件（无论是否影响世界）都会参与本地时间轴与角色、区域状态推演；当一个系列重要到改变世界规则、版图或集体记忆时，打开「影响世界」，它才会同时属于故事世界并被写入世界史。', actions: h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列') }),
      (world.series || []).length === 0 ? h(InlineEmpty, null, '还没有系列。去「故事工坊」新建一个系列，再用灵感让 AI 起稿。') :
        h('div', { className: 'wl-stack' }, (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((s) => {
          const chs = world.chapters.filter((c) => c.seriesId === s.id)
          const linked = new Set(chs.flatMap((c) => c.linkedInspirationIds || []))
          const pov = charOf(world, s.povCharacterId)
          return h('div', { key: s.id, className: 'wl-triage-row' },
          h('div', { className: 'wl-grow' },
            h('div', { className: 'wl-triage-title' }, `系列《${s.title}》`, s.affectsWorld ? h(Chip, { color: T.scopes.both.color, style: { marginLeft: 6 } }, '故事 + 世界史') : null, h('span', { className: 'wl-badge', style: { marginLeft: 6 } }, (T.seriesKinds[s.kind] || {}).label || s.kind)),
            h('div', { className: 'wl-tiny wl-muted', style: { marginTop: 2 } }, `${chs.length} 章 · 时间轴单位 ${(s.timeline && s.timeline.unit) || '年'}${pov ? ` · 主 POV ${pov.name}` : ''} · 关联 ${linked.size} 条灵感`)),
          h(Toggle, { checked: !!s.affectsWorld, onChange: (v) => toggleWorld(s, v), label: '影响世界', small: true }),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'edit', onClick: () => openModal('series', { item: s }) }, '编辑系列'))
        })))
  )
}

function HealthTab() {
  const { world, analysis, openModal, refresh } = useApp()
  if (!analysis || !analysis.health) return h(LoadingBlock, { label: '正在做世界观体检…' })
  const health = analysis.health
  const pct = Math.round((health.passed / health.total) * 100)
  return h('div', { className: 'wl-stack', style: { gap: 16 } },
    h('div', { className: 'wl-card' },
      h(SectionHead, {
        title: '世界观体检', sub: '按 ArtPhoton《如何做一个游戏世界观》的十一歩方法逐项自检；每项都能回到具体字段或数据。体检表是选填的，不填也不影响灵感、地图与状态机。',
        actions: [h(Btn, { key: 'form', size: 'sm', icon: 'edit', onClick: () => openModal('healthForm', {}) }, '填写 / 修改体检表'), h(Btn, { key: 'hc', size: 'sm', variant: 'ghost', icon: 'compass', onClick: () => openModal('worldSettings', {}) }, '高概念与造核')],
      }),
      h('div', { className: 'wl-row', style: { margin: '4px 0 12px', gap: 12 } },
        h('div', { style: { fontSize: 28, fontWeight: 750, lineHeight: 1 } }, `${health.passed}`, ),
        h('div', { className: 'wl-grow' },
          h('div', { className: 'wl-row', style: { justifyContent: 'space-between', fontSize: 12, marginBottom: 5 } }, h('span', { className: 'wl-muted' }, `通过 ${health.passed} / ${health.total} 项`), h('span', { className: 'wl-muted' }, `${pct}%`)),
          h('div', { className: 'wl-scorebar', style: { height: 7, '--tier-color': pct >= 80 ? 'var(--wl-success)' : pct >= 50 ? 'var(--wl-warn)' : 'var(--wl-danger)' } }, h('span', { style: { width: `${Math.max(3, pct)}%` } })))),
      h('div', { className: 'wl-row', style: { gap: 6 } },
        h(Chip, { color: '#e0a13a' }, `主灵感 ${health.tips.anchors}`),
        h(Chip, { color: health.tips.activeConflicts ? '#d97757' : '#3d9a8b' }, `待处理冲突 ${health.tips.activeConflicts}`),
        h(Chip, { color: '#5e93c9' }, `未分流 ${health.tips.unclassified}`),
        h(Chip, { color: '#8796a8' }, `草稿箱 ${health.tips.drafts}`),
        h(Chip, { color: '#7b6bd6' }, `未放置区域 ${health.tips.unplaced}`))),
    h('div', { className: 'wl-health-grid' }, health.items.map((item) => h('div', { key: item.id, className: cls('wl-health-item', item.pass && 'is-pass') },
      h('span', { className: 'wl-health-mark' }, h(Icon, { name: item.pass ? 'check' : 'close', size: 13 })),
      h('div', { className: 'wl-health-copy' },
        h('div', { className: 'wl-health-label' }, item.label, h('span', { className: 'wl-tiny wl-dim', style: { fontWeight: 400, marginLeft: 6 } }, item.skill)),
        h('div', { className: 'wl-health-detail' }, item.detail)))))
  )
}

function AnalyzePage() {
  const app = useApp()
  const cache=loomLibraryState(app.world.id)
  const [tab,setTab]=useState(cache.anchorTab||'anchor')
  const unused=useMemo(()=>{
    const w=app.world,links=[...w.chapters,...w.lore,...w.characters]
    const used=new Set(links.flatMap(x=>x.linkedInspirationIds||[]))
    return w.inspirations.filter(i=>!used.has(i.id)).map(i=>{
      const related=w.chapters.filter(c=>i.regionId&&c.regionId===i.regionId)
      const term=(i.tags||[]).find(t=>w.highConcept?.statement?.includes(t))
      return {i,related,term}
    }).sort((a,b)=>Number(!!b.term)-Number(!!a.term)||b.related.length-a.related.length)
  },[app.world])
  const area=useRef()
  React.useLayoutEffect(()=>{
    const main=area.current?.closest('.wl-main')
    if(!main)return
    main.scrollTop=cache.anchorTop||0
    const remember=()=>cache.anchorTop=main.scrollTop
    main.addEventListener('scroll',remember)
    return()=>main.removeEventListener('scroll',remember)
  },[!!app.analysis])
  if (!app.analysis) return h('div', { className: 'wl-page' }, h(LoadingBlock, { label: '正在分析灵感之间的关系…' }))
  const conflicts = (app.analysis.conflicts || []).filter(c => !c.resolved && !c.ignored && !c.disposition)
  return h('div', { className: 'wl-page loom-anchor',ref:area },
    h('div', { className: 'wl-page-head' },
      h('div', null,
        h('h2', { className: 'wl-page-title' }, '锚定台'),
        h('p', { className: 'wl-page-desc' }, '对照证据和章节，判断哪些差异要修正，哪些要留给故事。'))),
    h(HighConceptCard),h(Tabs, { tabs: [
      { id:'anchor', label:'矛盾与证据', icon:'anchor', count:conflicts.length || undefined },
      { id:'triage', label:'素材归类', icon:'shuffle' },
      {id:'unused',label:'尚未引用',count:unused.length},
      { id:'health', label:'世界设定体检', icon:'check' },
    ], value:tab,onChange:v=>{cache.anchorTab=v;setTab(v)} }),
    tab==='unused'?h('div',{className:'loom-unused'},unused.length?unused.map(({i,related,term})=>h('article',{key:i.id},
      h('strong',null,i.title),h('p',null,rawText(i).slice(0,120)),h('small',null,term?'呼应高概念 · '+term:related.length?'与章节同地点 · '+regionLabel(app.world,i.regionId):'尚无直接关联'),
      h('div',{className:'wl-row'},h(Btn,{size:'sm',onClick:()=>app.openLibrary(i.id)},'查看灵感'),
       i.regionId&&h(Btn,{size:'sm',onClick:()=>app.openMapRecord('inspiration',i.id)},'查看地点'),
       related[0]&&h(Btn,{size:'sm',onClick:()=>app.openInWorkshop('chapter',related[0].id)},'读《'+related[0].title+'》')))):'现有灵感都已有引用。'):
    tab === 'anchor' ? h(AnchorTab) : tab === 'triage' ? h(TriageTab) : h(HealthTab))
}

/* ----------------------------- World settings modal ---------------------------- */

function WorldSettingsModal({ onClose }) {
  const { world, applyResult, toast } = useApp()
  const hc = world.highConcept || {}
  const [draft, setDraft] = useState({
    title: world.title || '', subtitle: world.subtitle || '',
    time: { unit: world.time.unit || '年', min: world.time.min ?? 0, max: world.time.max ?? 100, now: world.time.now ?? 0 },
    highConcept: { statement: hc.statement || '', normal: hc.normal || '', twist: hc.twist || '', theme: hc.theme || '', stance: hc.stance || '', advice: hc.advice || '', exceptions: (hc.exceptions || []).join('\n') },
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const setHc = (k, v) => setDraft((d) => ({ ...d, highConcept: { ...d.highConcept, [k]: v } }))
  const setTime = (k, v) => setDraft((d) => ({ ...d, time: { ...d.time, [k]: v } }))
  const save = async () => {
    if (!draft.title.trim()) { toast('世界需要一个标题。', 'error'); return }
    const t = draft.time; let min = Number(t.min); let max = Number(t.max); if (!Number.isFinite(min)) min = 0; if (!Number.isFinite(max) || max <= min) max = min + 1; let now = Number(t.now); if (!Number.isFinite(now)) now = min; now = clamp(now, min, max)
    setSaving(true)
    try {
      const res = await api('world.update', {
        worldId: world.id,
        patch: {
          title: draft.title.trim(), subtitle: draft.subtitle.trim(),
          time: { unit: draft.time.unit.trim() || '年', min, max, now },
          highConcept: { ...draft.highConcept, exceptions: draft.highConcept.exceptions.split(/\r?\n/).map((s) => s.trim()).filter(Boolean) },
        },
      })
      applyResult(res); onClose(); toast('高概念与世界设置已保存，分析已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: '高概念、造核与时间轴', subtitle: '高概念是这个世界的「记忆抓手」，也是唯一扩展许可；造核是你真正想说的那句话。这里也管理时间轴单位与范围。', icon: 'compass', size: 'lg', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存')],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '世界名称', required: true }, h('input', { className: 'wl-input', value: draft.title, onChange: (e) => set('title', e.target.value) })),
        h(Field, { label: '副标题 / 一句话气质' }, h('input', { className: 'wl-input', value: draft.subtitle, placeholder: '如：盐汐港纪事', onChange: (e) => set('subtitle', e.target.value) })),
        h(Field, { label: '时间轴单位' }, h('input', { className: 'wl-input', value: draft.time.unit, placeholder: '年 / 纪 / 潮历', onChange: (e) => setTime('unit', e.target.value) })),
        h('div', { className: 'wl-form-grid cols-3', style: { gridColumn: 'span 1' } },
          h(Field, { label: '起点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.min, onChange: (e) => setTime('min', e.target.value) })),
          h(Field, { label: '终点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.max, onChange: (e) => setTime('max', e.target.value) })),
          h(Field, { label: '默认时间点' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.now, onChange: (e) => setTime('now', e.target.value) }))))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '高概念 High Concept'),
      h('div', { className: 'wl-form-grid cols-1' },
        h(Field, { label: '一句话高概念', hint: '一句话说完，最好能听出「常规认知 → 反差」的落差。' },
          h('textarea', { className: 'wl-textarea', rows: 2, value: draft.highConcept.statement, placeholder: '例如：一座靠吞噬记忆维持灯火的海港城。', onChange: (e) => setHc('statement', e.target.value) })),
        h('div', { className: 'wl-form-grid' },
          h(Field, { label: '常规认知' }, h('input', { className: 'wl-input', value: draft.highConcept.normal, placeholder: '大家以为理所当然的样子', onChange: (e) => setHc('normal', e.target.value) })),
          h(Field, { label: '反差设定' }, h('input', { className: 'wl-input', value: draft.highConcept.twist, placeholder: '把这个理所当然翻过来的那一面', onChange: (e) => setHc('twist', e.target.value) }))),
        h(Field, { label: '已声明的例外 / 张力', hint: '每行一条。圆场方案里「设为局部例外 / 修订高概念」会写到这里。' },
          h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.highConcept.exceptions, placeholder: '没有可以不填', onChange: (e) => setHc('exceptions', e.target.value) })))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '造核 soap box'),
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '主题', hint: '讨论的范畴：爱、成长、记忆、权力……' }, h('input', { className: 'wl-input', value: draft.highConcept.theme, placeholder: '如：记忆与身份', onChange: (e) => setHc('theme', e.target.value) })),
        h(Field, { label: '观点', hint: '在这个主题下，你明确的立场是什么？' }, h('input', { className: 'wl-input', value: draft.highConcept.stance, onChange: (e) => setHc('stance', e.target.value) })),
        h(Field, { label: '建议', hint: '希望读者带走什么？', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.highConcept.advice, onChange: (e) => setHc('advice', e.target.value) }))))
  )
}

function HealthFormModal({ onClose }) {
  const { world, applyResult, toast } = useApp()
  const [m, setM] = useState(() => ({ ...({ beats: ['', '', '', '', '', '', ''] }), ...(world.method || {}), beats: Array.from({ length: 7 }, (_, i) => (world.method && world.method.beats && world.method.beats[i]) || '') }))
  const dirty = useDirtyBaseline(m)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setM((prev) => ({ ...prev, [k]: v }))
  const setBeat = (i, v) => setM((prev) => ({ ...prev, beats: prev.beats.map((b, ix) => (ix === i ? v : b)) }))
  const save = async () => {
    setSaving(true)
    try {
      const res = await api('world.update', { worldId: world.id, patch: { method: m } })
      applyResult(res); onClose(); toast('体检表已保存，体检结果已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const Txt = ({ k, label, hint, span, rows = 2, placeholder }) => h(Field, { label, hint, className: span ? `wl-span-${span}` : '' },
    rows > 1 ? h('textarea', { className: 'wl-textarea wl-textarea-sm', rows, value: m[k] || '', placeholder, onChange: (e) => set(k, e.target.value) }) : h('input', { className: 'wl-input', value: m[k] || '', placeholder, onChange: (e) => set(k, e.target.value) }))
  return h(Modal, {
    title: '世界观体检表', subtitle: '按照十一歩世界观方法填写；不必一次填完，体检会告诉你缺哪一项。', icon: 'check', size: 'xl', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存体检表')],
  },
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '1–4 · 定位、造核、陌生感'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'purpose', label: '用途', rows: 1, placeholder: '长篇小说 / 游戏 / 影视 / 短剧' }),
        Txt({ k: 'strangenessMethod', label: '陌生感方法', rows: 1, placeholder: '现实陌生地点 / 改时间线 / 虚构世界' }),
        Txt({ k: 'what', label: '这个世界是什么地方', rows: 2 }),
        Txt({ k: 'why', label: '为什么它有趣', rows: 2 }),
        Txt({ k: 'potential', label: '还能长出多少故事', rows: 2 }),
        Txt({ k: 'weirdness', label: '「不对劲」具体在哪', rows: 2 }),
        Txt({ k: 'whatIf', label: '「如果……会怎样」', rows: 2, span: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '5–6 · 地理与边界'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'coreLocation', label: '核心地点 Primary Location', rows: 1 }),
        Txt({ k: 'boundary', label: '边界（延伸多远、形状的象征意义）', rows: 2 }),
        Txt({ k: 'landmarks', label: '地标（服务角色）', rows: 2 }),
        Txt({ k: 'infrastructure', label: '关键基础设施（河流、桥梁、灯渠……）', rows: 2 }),
        Txt({ k: 'noExpand', label: '不再外扩的边界及理由', rows: 2, span: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '7 · 角色群组'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'factions', label: '势力构成', rows: 2, placeholder: '至少 3 股势力或组织' }),
        Txt({ k: 'mainConflict', label: '主要矛盾', rows: 2 }),
        Txt({ k: 'removeTest', label: '主角移除测试', rows: 2, span: 2, placeholder: '把主角拿走，世界还成立吗？为什么？' }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '8 · 世界细节'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'flora', label: '植物 flora', rows: 2 }), Txt({ k: 'fauna', label: '动物 fauna', rows: 2 }),
        Txt({ k: 'language', label: '语言 language', rows: 2 }), Txt({ k: 'culture', label: '文化 culture', rows: 2 }))),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '9–10 · 宏观故事与七拍'),
      h('div', { className: 'wl-form-grid' },
        Txt({ k: 'act1', label: '第一幕（高概念之前）', rows: 2 }), Txt({ k: 'act2', label: '第二幕（高概念全盛）', rows: 2 }), Txt({ k: 'act3', label: '第三幕（冲突终局）', rows: 2, span: 2 })),
      h('div', { className: 'wl-col', style: { marginTop: 10 } },
        T.beats.map((label, i) => h(Field, { key: i, label: `${i + 1}. ${label}${i === 5 ? '（须回指造核）' : ''}` },
          h('input', { className: 'wl-input', value: m.beats[i] || '', onChange: (e) => setBeat(i, e.target.value) })))))
  )
}

/* ----------------------------- Reconcile modal ---------------------------- */

function ReconcileModal({ conflictKey, initialPlanId, initialNote, extraLore, aiSummary, onClose }) {
  const { world, applyResult, toast, confirm, openModal } = useApp()
  const [bundle, setBundle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [planId, setPlanId] = useState('')
  const [checked, setChecked] = useState({})
  const [note, setNote] = useState(initialNote || '')
  const [aiExtraLore, setAiExtraLore] = useState(() => (Array.isArray(extraLore) ? extraLore : []))
  const [includeExtra, setIncludeExtra] = useState(true)
  const [aiSummaryText] = useState(aiSummary || '')
  const [pendingSwitch, setPendingSwitch] = useState(null)
  const [applying, setApplying] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [promptText, setPromptText] = useState('')
  const [promptOpen, setPromptOpen] = useState(false)
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const res = await api('reconcile.plan', { worldId: world.id, conflictKey, note: '' })
      setBundle(res)
      const rec = (initialPlanId && res.plans.find((p) => p.strategy === initialPlanId)) || res.plans.find((p) => p.recommended) || res.plans[0]
      setPlanId(rec ? rec.strategy : '')
      setChecked(rec ? Object.fromEntries(rec.changes.map((c) => [c.id, true])) : {})
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }, [world.id, conflictKey, initialPlanId])
  useEffect(() => { load() }, [load])

  const plan = bundle ? bundle.plans.find((p) => p.strategy === planId) : null
  const doPick = (p, clearNote) => {
    setPlanId(p.strategy); setChecked(Object.fromEntries(p.changes.map((c) => [c.id, true])))
    if (clearNote) setNote('')
  }
  const pickPlan = (p) => {
    if (!p || p.strategy === planId) return
    // 方案切换不"偷读"旧补充说明：有内容就询问保留 / 清空 / 取消。
    if (note.trim()) { setPendingSwitch(p); return }
    doPick(p, false)
  }
  const toggleChange = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }))
  const conflict = bundle ? bundle.conflict : null
  const a = conflict ? world.inspirations.find((i) => i.id === conflict.aId) : null
  const b = conflict && conflict.bId ? world.inspirations.find((i) => i.id === conflict.bId) : null
  const apply = async () => {
    const ids = plan ? plan.changes.filter((c) => checked[c.id]).map((c) => c.id) : []
    if (!ids.length) { toast('至少勾选一项修改。', 'error'); return }
    setApplying(true)
    try {
      const res = await api('reconcile.apply', { worldId: world.id, conflictKey, planId, changeIds: ids, note: note.trim(), extraLore: includeExtra ? aiExtraLore : [] })
      applyResult(res); onClose(); toast(`已圆场：${res.planTitle}，共修改 ${res.changeCount} 项${(res.extraLoreTitles || []).length ? `，并写入 ${res.extraLoreTitles.length} 条附加设定` : ''}`, 'success')
    } catch (err) { toast(err.message, 'error'); setApplying(false) }
  }
  const runQuickAi = async () => {
    setAiLoading(true); setPromptText('')
    try {
      // 不把当前补充说明当作 AI 的输入方向，避免"把旧缓存重新提交一遍"。
      const res = await api('generate', { worldId: world.id, mode: 'reconcile', conflictKey })
      if (res.text) { setNote(res.text.trim()); toast('AI 圆场说法已写入「补充说明」（替换了旧内容）；你可以先改再用', 'success') }
    } catch (err) {
      if (err && /取消/.test(err.message || '')) { setAiLoading(false); return }
      toast(err.message, 'error')
      try {
        const p = await api('generate.prompt', { worldId: world.id, mode: 'reconcile', conflictKey })
        setPromptText(p.prompt || ''); setPromptOpen(true)
      } catch {}
    } finally { setAiLoading(false) }
  }
  const askAi = () => {
    if (aiLoading) return
    if (note.trim()) {
      confirm({
        title: '重新生成 AI 圆场说法？', message: '重新生成会清除当前「补充说明」里的内容，并整段替换为 AI 的新建议；方案勾选不会改变。', danger: true, confirmLabel: '清除并重新生成', cancelLabel: '保留当前内容',
        onConfirm: () => { setNote(''); runQuickAi() },
      })
      return
    }
    runQuickAi()
  }
  const goChat = () => {
    const go = () => openModal('ai', { mode: 'reconcile', conflictKey })
    if (note.trim()) {
      confirm({ title: '去和 AI 多轮讨论？', message: '当前弹窗里的「补充说明」不会自动带入 AI 对话；你可以在 AI 共创室里重新说明方向，聊完再带回一个落实方案。', confirmLabel: '去多轮讨论', cancelLabel: '留在这里', onConfirm: go })
      return
    }
    go()
  }
  const applyDisabled = applying || !plan || !plan.changes.some((c) => checked[c.id])
  const skipAI = () => setPromptOpen(false)
  const switchDialog = pendingSwitch ? h(ChoiceModal, {
    title: '切换圆场方案', message: '当前「补充说明」要怎么处理？保留会带入新方案；清空会丢弃现在框里的内容；取消则留在原方案。',
    onClose: () => setPendingSwitch(null),
    options: [
      { label: '保留说明并切换', variant: 'primary', onClick: () => doPick(pendingSwitch, false) },
      { label: '清空说明并切换', variant: 'danger', onClick: () => doPick(pendingSwitch, true) },
      { label: '取消', variant: 'ghost', onClick: () => {} },
    ],
  }) : null
  return h(React.Fragment, null, h(Modal, {
    title: '圆设定', subtitle: '把冲突接住，而不是简单删掉。先选一个方案，确认前不会写入任何改动。切换方案会询问是否保留补充说明；重新生成 AI 说法前会确认清空。', icon: 'sparkles', size: 'xl', onClose, dirty: !!note.trim(),
    footer: plan ? [
      h('span', { key: 'note', className: 'wl-foot-note' }, `将执行「${plan.label}」：勾选 ${plan.changes.filter((c) => checked[c.id]).length} / ${plan.changes.length} 项修改。`),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: applying }, '先不处理'),
      h(Btn, { key: 'apply', variant: 'primary', icon: 'check', onClick: apply, disabled: applyDisabled }, applying ? '正在应用…' : '确认执行修改'),
    ] : [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '关闭')],
  },
    loading ? h(LoadingBlock, { label: '正在生成圆场方案…' }) : error ? h(EmptyState, { icon: 'alert', title: '生成方案失败', desc: error, action: h(Btn, { onClick: load, icon: 'refresh' }, '重试') }) :
      !bundle || !bundle.plans || !bundle.plans.length ? h(EmptyState, { icon: 'alert', title: '这条冲突已不存在', desc: '它可能已被处理，或相关内容已改动。请关闭后刷新分析。' }) :
        h('div', { className: 'wl-col', style: { gap: 14 } },
          h('div', { className: 'wl-conflict-card', style: { gap: 6 } },
            h('div', { className: 'wl-conflict-head' },
              h('span', { className: `wl-sev-badge wl-sev-${conflict.severity}` }, `${T.severities[conflict.severity]}冲突`),
              h('span', { className: 'wl-badge' }, conflict.kind === 'highConcept' ? '灵感 × 高概念' : '灵感 × 灵感'),
              h('span', { className: 'wl-badge' }, conflict.source === 'explicit' ? '显式标记' : conflict.source === 'flag' ? '手动标记' : '关键词触发')),
            h('div', { className: 'wl-conflict-vs' }, a ? a.title : '—', h('span', { className: 'vs' }, 'VS'), b ? b.title : '高概念'),
            h('div', { className: 'wl-conflict-reason' }, conflict.reason)),
          h('div', { className: 'wl-reconcile-layout' },
            h('div', { className: 'wl-plan-tabs' }, bundle.plans.map((p) => {
              const tiers = [conflict.tierA, conflict.tierB].filter(Boolean).map((x) => T.tiers[x] ? T.tiers[x].label : x)
              return h('button', { key: p.strategy, type: 'button', className: cls('wl-plan-tab', planId === p.strategy && 'is-active'), onClick: () => pickPlan(p) },
                h('div', { className: 'wl-plan-tab-top' },
                  h('span', { className: 'wl-plan-label' }, p.label),
                  p.recommended ? h('span', { className: 'wl-chip', style: { '--chip-color': '#3d9a8b', height: 19, fontSize: 10 } }, '推荐') : null,
                  p.risk === 'high' ? h('span', { className: 'wl-chip', style: { '--chip-color': '#d97757', height: 19, fontSize: 10 } }, '改动大') : null),
                h('div', { className: 'wl-plan-meta' }, `修改 ${p.impactCount} 项 · 涉及 ${[...new Set(tiers)].join(' / ') || '—'}`),
                h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.5 } }, excerpt(p.title, 46)))
            })),
            plan ? h('div', { className: 'wl-plan-detail' },
              h('h4', null, plan.title),
              h('p', { className: 'wl-plan-desc' }, plan.summary),
              h('div', { className: 'wl-impact-line' }, h(Icon, { name: 'layers', size: 12 }), `预计修改 ${plan.impactCount} 项；取消勾选可以少改几处。`),
              h('div', { className: 'wl-col', style: { gap: 6 } }, plan.changes.map((c) => h('div', { key: c.id, className: cls('wl-change-row', checked[c.id] && 'is-checked'), role: 'checkbox', 'aria-checked': !!checked[c.id], tabIndex: 0, onClick: () => toggleChange(c.id), onKeyDown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleChange(c.id) } } },
                h('span', { className: 'wl-change-check' }, checked[c.id] ? h(Icon, { name: 'check', size: 11 }) : null),
                h('div', { className: 'wl-change-main' },
                  h('div', { className: 'wl-change-title' }, c.title, c.targetLabel ? h('span', { className: 'wl-badge' }, c.targetLabel) : null),
                  h('div', { className: 'wl-change-desc' }, c.description),
                  (c.before || c.after) ? h('div', { className: 'wl-change-diff' }, c.before ? `改前：${c.before}` : null, c.before && c.after ? ' → ' : null, c.after ? `改后：${c.after}` : null) : null)))),
              h('div', { className: 'wl-plan-note' },
                h('div', { className: 'wl-row', style: { justifyContent: 'space-between' } },
                  h('span', { className: 'wl-field-label' }, '补充说明（可选，会写进调和注记与条款）'),
                  h('div', { className: 'wl-row', style: { gap: 5, flexWrap: 'wrap' } },
                    h(Btn, { size: 'xs', variant: 'soft', icon: 'sparkles', onClick: goChat, disabled: aiLoading || applying, title: '多轮对话，聊到满意后再生成落实方案；不会自动覆盖当前内容' }, '和 AI 多轮讨论'),
                    h(Btn, { size: 'xs', variant: 'soft', icon: aiLoading ? 'refresh' : 'sparkles', onClick: askAi, disabled: aiLoading || applying, title: note.trim() ? '会先确认清除当前补充说明' : '生成 220–360 字的圆场说法' }, aiLoading ? 'AI 正在想…' : '让 AI 给个圆场说法'))),
                aiSummaryText ? h('div', { className: 'wl-ai-result-box' }, h('b', null, 'AI 多轮讨论的一句话落实说明'), h('p', null, aiSummaryText)) : null,
                h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: note, placeholder: '比如：例外只在退潮的第七夜成立，并且每次只能有一个人记得……（也可以留空）', onChange: (e) => setNote(e.target.value) }),
                aiExtraLore.length ? h('div', { className: 'wl-ai-extra-list' },
                  h(Toggle, { checked: includeExtra, onChange: setIncludeExtra, label: `一并写入 AI 带来的 ${aiExtraLore.length} 条附加设定条款`, hint: '取消勾选则只执行当前方案的勾选项与补充说明，不写这些附加条款。', small: true }),
                  aiExtraLore.map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' }, h('div', null, h('span', { className: 'wl-badge' }, l.category || '规则'), h('b', null, l.title || 'AI 补充条款')), h('p', null, excerpt(l.content || '', 180))))) : null,
                promptOpen && promptText ? h('div', { className: 'wl-col' },
                  h('div', { className: 'wl-row' }, h('span', { className: 'wl-small wl-muted' }, '模型暂时不可用；可复制提示词到对话里让助手代写：'), h(CopyBtn, { text: promptText, label: '复制提示词' })),
                  h('textarea', { className: 'wl-textarea wl-gen-prompt', readOnly: true, value: promptText, onFocus: (e) => e.target.select() })) : null),
              promptOpen && !promptText ? h('div', { className: 'wl-row' }, h(Btn, { size: 'xs', variant: 'ghost', onClick: skipAI }, '收起')) : null) : null))
  ), switchDialog)
}


/* ---- 05-stage-map.js ---- */
/* Local state machine, vector map canvas, and timeline bar. */

function clientStateAt(world, t, options = {}) {
  const time = Number(t) || 0
  const chars = {}
  for (const c of world.characters) {
    chars[c.id] = {
      ...c, tags: [...(c.tags || [])], born: c.birth === null || c.birth === undefined || time >= Number(c.birth),
      lifeStatus: T.life[c.lifeStatus] ? c.lifeStatus : 'alive', deathAt: null,
    }
  }
  const relations = (world.relations || []).filter((r) => r.from && r.to && chars[r.from] && chars[r.to]).map((r) => ({
    id: r.id, from: r.from, to: r.to, kind: T.relationKinds[r.kind] ? r.kind : 'other',
    label: r.label || (T.relationKinds[r.kind] || {}).label || '关系', base: true, active: true,
  }))
  const regionStates = {}
  const indexed = (world.events || []).map((e, i) => ({ e, i, bucket: eventBucketOf(e), seq: eventSeqOf(e, i) }))
    .sort((a, b) => a.bucket - b.bucket || a.seq - b.seq || (Number(a.e.at) || 0) - (Number(b.e.at) || 0) || a.i - b.i)
  const cut = options && options.eventCut && Number.isFinite(Number(options.eventCut.bucket))
    ? {
      bucket: Number(options.eventCut.bucket),
      count: Math.max(0, Math.floor(Number(options.eventCut.count) || 0)),
      hasSeqLimit: Number.isFinite(Number(options.eventCut.seqLimit)),
      seqLimit: Number.isFinite(Number(options.eventCut.seqLimit)) ? Number(options.eventCut.seqLimit) : null,
    } : null
  const perBucketIndex = new Map(); const perBucketCount = new Map()
  for (const item of indexed) { const k = item.bucket; const n = perBucketCount.get(k) || 0; perBucketIndex.set(item.i, n); perBucketCount.set(k, n + 1) }
  const eventStates = []
  for (const { e, i, bucket } of indexed) {
    const at = Number(e.at) || 0
    const end = e.end === null || e.end === undefined ? null : Number(e.end)
    let status; let include
    if (cut) {
      const inBucket = perBucketIndex.get(i) || 0
      if (bucket < cut.bucket) { status = 'past'; include = true }
      else if (bucket > cut.bucket) { status = 'future'; include = false }
      else if (cut.hasSeqLimit) {
        const seq = eventSeqOf(e, i)
        if (seq < cut.seqLimit) { status = 'past'; include = true }
        else if (seq === cut.seqLimit) { status = 'active'; include = true }
        else { status = 'future'; include = false }
      }
      else if (inBucket < cut.count) { status = inBucket === cut.count - 1 ? 'active' : 'past'; include = true }
      else { status = 'future'; include = false }
    } else {
      if (time < at) status = 'future'
      else if (end !== null && end > at) status = time <= end ? 'active' : 'past'
      else status = time === at ? 'active' : 'past'
      include = at <= time
    }
    eventStates.push({ ...e, bucket, seq: eventSeqOf(e, i), status })
    if (!include) continue
    for (const ef of e.effects || []) {
      if (ef.type === 'move') { if (chars[ef.characterId]) chars[ef.characterId].regionId = ef.regionId || null }
      else if (ef.type === 'life') {
        const c = chars[ef.characterId]
        if (c && T.life[ef.status]) { c.lifeStatus = ef.status; if (ef.status === 'dead') c.deathAt = at; if (ef.status === 'alive') c.deathAt = null }
      } else if (ef.type === 'tag') {
        const c = chars[ef.characterId]
        if (c) {
          const remove = new Set(ef.remove || [])
          c.tags = c.tags.filter((x) => !remove.has(x))
          for (const x of ef.add || []) if (x && !c.tags.includes(x)) c.tags.push(x)
        }
      } else if (ef.type === 'relation') {
        if (!ef.from || !ef.to || ef.from === ef.to || !chars[ef.from] || !chars[ef.to]) continue
        const kind = T.relationKinds[ef.kind] ? ef.kind : 'other'
        const label = ef.label || T.relationKinds[kind].label
        if (!relations.some((r) => r.active && r.from === ef.from && r.to === ef.to && r.kind === kind && r.label === label)) {
          relations.push({ id: `ev:${e.id}:${relations.length + 1}`, from: ef.from, to: ef.to, kind, label, active: true, base: false, sourceEventId: e.id })
        }
      } else if (ef.type === 'relationRemove') {
        for (const r of relations) {
          if (!r.active) continue
          const pair = (r.from === ef.from && r.to === ef.to) || (r.from === ef.to && r.to === ef.from)
          if (!pair) continue
          if (ef.kind && r.kind !== ef.kind) continue
          r.active = false
        }
      } else if (ef.type === 'region') {
        if (!ef.regionId) continue
        const prev = regionStates[ef.regionId] || {}
        regionStates[ef.regionId] = { control: ef.control !== undefined ? ef.control : (prev.control || ''), note: ef.note !== undefined ? ef.note : (prev.note || ''), eventId: e.id, at }
      }
    }
  }
  for (const c of Object.values(chars)) {
    c.age = c.birth !== null && c.birth !== undefined && c.born ? Math.max(0, Math.floor(time - Number(c.birth))) : null
    c.ageAtDeath = c.deathAt !== null && c.birth !== null && c.birth !== undefined ? Math.max(0, Math.floor(c.deathAt - Number(c.birth))) : null
    if (!c.born) c.lifeStatus = 'unknown'
  }
  return {
    t: time, characters: chars, regionStates, events: eventStates,
    relations: relations.filter((r) => r.active && chars[r.from] && chars[r.to] && chars[r.from].born && chars[r.to].born),
  }
}

function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < String(s).length; i += 1) { h ^= String(s).charCodeAt(i); h = Math.imul(h, 16777619) }
  return Math.abs(h)
}
const charColor = (c) => T.regionPalette[hashStr(c.name || c.id) % T.regionPalette.length]
const regionColor = (r) => r.color || T.regionPalette[hashStr(r.name || r.id) % T.regionPalette.length]

function blobPath(r) {
  let s = hashStr(`${r.id || r.name}-${r.kind}`)
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
  const n = 10
  const wob = r.kind === 'nature' ? 0.2 : 0.08
  const pts = []
  for (let i = 0; i < n; i += 1) {
    const a = (i / n) * Math.PI * 2 + (rand() - 0.5) * 0.18
    const rr = 1 + (rand() - 0.5) * 2 * wob
    pts.push([r.x + Math.cos(a) * r.rx * rr, r.y + Math.sin(a) * r.ry * rr])
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const start = mid(pts[n - 1], pts[0])
  let d = `M ${start[0].toFixed(1)} ${start[1].toFixed(1)}`
  for (let i = 0; i < n; i += 1) {
    const p = pts[i]; const m = mid(pts[i], pts[(i + 1) % n])
    d += ` Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`
  }
  return `${d} Z`
}

function subtreeIds(regions, rootId) {
  const out = new Set([rootId]); let changed = true
  while (changed) {
    changed = false
    for (const r of regions) if (r.parentId && out.has(r.parentId) && !out.has(r.id)) { out.add(r.id); changed = true }
  }
  return out
}

function regionDepth(regions, r) {
  let d = 0; let cur = r; const seen = new Set()
  while (cur && cur.parentId && !seen.has(cur.id)) { seen.add(cur.id); cur = regions.find((x) => x.id === cur.parentId); d += 1 }
  return d
}

/* Spatial layer helpers shared with the stage page. */
function regionLayerId(r) { return (r && r.layerId) || T.defaultLayerId }
function entityLayerId(world, entity) {
  if (entity && entity.layerId) return entity.layerId
  const r = entity && entity.regionId ? regionOf(world, entity.regionId) : null
  return r ? regionLayerId(r) : T.defaultLayerId
}
function onActiveLayer(world, entity, activeLayerId) {
  if (activeLayerId === 'all') return true
  const explicit = entity && entity.layerId
  if (explicit) return explicit === activeLayerId
  const r = entity && entity.regionId ? regionOf(world, entity.regionId) : null
  if (r) return regionLayerId(r) === activeLayerId
  return activeLayerId === T.defaultLayerId
}

/* ------------------------------------------------------------------ */
/* Map canvas                                                          */
/* ------------------------------------------------------------------ */

function MapCanvas({pin,tool,chooseAt,
  view, setView, world, regionsEff, allRegions, activeLayerId, stateAt, layers, layoutEdit, selected,
  highlightInsp, focusCharIds, focusChapterIds, focusRegionIds, chapterStatusMap, time, seriesMode,
  onPick, onClearSelection, onMoveRegion, multiSelect, pickedIds = [], onTogglePick,
}) {
  const svgRef = useRef(null)
  const dragRef = useRef(null)
  const dragPosRef = useRef(null)
  const [panning, setPanning] = useState(false)
  const [dragPos, setDragPos] = useState(null)
  const allR = allRegions || regionsEff
  const toSvg = useCallback((clientX, clientY) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 }
    const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY
    const p = pt.matrixTransform(m.inverse())
    return { x: p.x, y: p.y }
  }, [])
  useEffect(() => {
    const el = svgRef.current; if (!el) return undefined
    const onWheel = (e) => {
      e.preventDefault()
      if(dragRef.current)return
      const svg = svgRef.current; const m = svg.getScreenCTM(); if (!m) return
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY
      const p = pt.matrixTransform(m.inverse())
      const factor = Math.exp(-e.deltaY * 0.0014)
      setView((v) => {
        const k = clamp(v.k * factor, 0.55, 7); const ratio = k / v.k
        return { k, x: p.x - (p.x - v.x) * ratio, y: p.y - (p.y - v.y) * ratio }
      })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setView])
  const effRegions = useMemo(() => regionsEff.map((r) => (dragPos && dragPos.id === r.id ? { ...r, x: dragPos.x, y: dragPos.y } : r)), [regionsEff, dragPos])
  const regionMap = useMemo(() => new Map(effRegions.map((r) => [r.id, r])), [effRegions])

  const suppress=useRef(false)
  const handle=layoutEdit&&tool==='select'&&selected?.kind==='region'?regionMap.get(selected.id):null
  const cancelDrag=()=>{
    dragRef.current=null;dragPosRef.current=null;setDragPos(null);setPanning(false)
  }
  useEffect(()=>{cancelDrag();chooseAt(null)},[activeLayerId,tool,layoutEdit])
  const onPointerDown=e=>{
    if(e.button!==0||dragRef.current)return
    suppress.current=false
    chooseAt(null)
    const start=toSvg(e.clientX,e.clientY)
    const d={start,pointer:e.pointerId,cx:e.clientX,cy:e.clientY,moved:false}
    if(handle&&!handle.__scope&&e.target.closest('[data-move-grip]')){
      Object.assign(d,{mode:'region',id:handle.id,orig:{x:handle.x,y:handle.y},scale:view.k})
    }else if(tool==='pan'){
      Object.assign(d,{mode:'pan',orig:{...view}})
    }else{
      if(e.target.closest('[data-wl-marker]')&&!layoutEdit)return
      const hits=document.elementsFromPoint(e.clientX,e.clientY)
        .filter(el=>svgRef.current.contains(el))
        .map(el=>el.closest('[data-wl-region-id]')?.dataset.wlRegionId)
      const items=[...new Set(hits)].map(id=>regionMap.get(id)).filter(r=>r&&!r.__scope)
      if(!items.length&&e.target.closest('[data-wl-marker]'))return
      Object.assign(d,{mode:'choose',items})
    }
    dragRef.current=d
    if(d.mode==='region'){
      try{svgRef.current.setPointerCapture(e.pointerId)}catch{}
      e.preventDefault()
    }
  }
  const onPointerMove=e=>{
    const d=dragRef.current
    if(!d||e.pointerId!==d.pointer)return
    if(!d.moved&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<5)return
    if(!d.moved){
      d.moved=true;suppress.current=true
      try{svgRef.current.setPointerCapture(e.pointerId)}catch{}
    }
    if(d.mode==='choose')return
    const p=toSvg(e.clientX,e.clientY)
    const dx=p.x-d.start.x,dy=p.y-d.start.y
    if(d.mode==='pan'){
      setPanning(true)
      setView({k:d.orig.k,x:d.orig.x+dx,y:d.orig.y+dy})
    }else{
      const next={id:d.id,x:clamp(d.orig.x+dx/d.scale,0,1600),y:clamp(d.orig.y+dy/d.scale,0,1000)}
      dragPosRef.current=next;setDragPos(next)
    }
  }
  const onPointerUp=e=>{
    const d=dragRef.current
    if(!d||e.pointerId!==d.pointer)return
    const pos=dragPosRef.current
    cancelDrag()
    if(d.mode==='pan')return
    suppress.current=true
    if(d.mode==='region'){
      if(d.moved&&pos&&handle?.id===d.id)onMoveRegion(d.id,pos.x,pos.y)
      return
    }
    if(d.moved)return
    const rect=svgRef.current.getBoundingClientRect()
    if(d.items.length>1)chooseAt({items:d.items,x:e.clientX-rect.left,y:e.clientY-rect.top})
    else if(d.items.length)onPick('region',d.items[0].id)
    else onClearSelection()
  }
  const onRegionClick=(e,r)=>{e.stopPropagation();if(!dragRef.current&&!r.__scope)onPick('region',r.id)}


  /* markers */
  const activeTypes = new Set(typeListFor(world).filter((tp) => layers.types[tp] !== false))
  const pinned=selected?.kind==='inspiration'&&selected.id===pin?.id?pin.id:null
  const visInsp=world.inspirations.filter(i=>(activeTypes.has(i.type)||i.id===pinned)&&onActiveLayer(world,i,activeLayerId))

  const buckets = new Map(); const unassignedInsp = []
  for (const i of visInsp) {
    const r = i.regionId ? regionMap.get(i.regionId) : null
    if (r && !r.__scope) { if (!buckets.has(r.id)) buckets.set(r.id, []); buckets.get(r.id).push(i) } else unassignedInsp.push(i)
  }
  const inspPos = new Map()
  for (const [rid, list] of buckets) {
    const r = regionMap.get(rid)
    const cols = Math.max(1, Math.min(6, Math.floor((r.rx * 1.55) / 25) || 1))
    const rows = Math.ceil(list.length / cols)
    list.forEach((it, idx) => {
      const row = Math.floor(idx / cols); const col = idx % cols
      const inRow = Math.min(cols, list.length - row * cols)
      const x = r.x + (col - (inRow - 1) / 2) * 24
      const y = r.y + 4 + (row - (rows - 1) / 2) * 23
      inspPos.set(it.id, { x: clamp(x, r.x - r.rx * 0.8, r.x + r.rx * 0.8), y: clamp(y, r.y - r.ry * 0.5, r.y + r.ry * 0.58) })
    })
  }
  const chapterBuckets = new Map()
  if (layers.chapters !== false) {
    for (const ch of world.chapters) {
      if (!onActiveLayer(world, ch, activeLayerId)) continue
      const r = ch.regionId ? regionMap.get(ch.regionId) : null
      if (r && !r.__scope) { if (!chapterBuckets.has(r.id)) chapterBuckets.set(r.id, []); chapterBuckets.get(r.id).push(ch) }
    }
  }
  const chapterPos = new Map()
  for (const [rid, list] of chapterBuckets) {
    const r = regionMap.get(rid)
    list.forEach((ch, idx) => {
      if (r.kind === 'nature') chapterPos.set(ch.id, { x: r.x + clamp(r.rx * 0.5, 26, 80) + (idx - (list.length - 1) / 2) * 27, y: r.y - clamp(r.ry * 0.22, 10, 22) })
      else chapterPos.set(ch.id, { x: r.x + (idx - (list.length - 1) / 2) * 27, y: r.y - clamp(r.ry * 0.3, 12, 28) })
    })
  }
  const charBuckets = new Map()
  if (layers.characters !== false) {
    for (const c of Object.values(stateAt.characters)) {
      if (!c.born) continue
      const r = c.regionId ? regionMap.get(c.regionId) : null
      if (r && !r.__scope) { if (!charBuckets.has(r.id)) charBuckets.set(r.id, []); charBuckets.get(r.id).push(c) }
    }
  }
  const charPos = new Map()
  for (const [rid, list] of charBuckets) {
    const r = regionMap.get(rid)
    list.forEach((c, idx) => charPos.set(c.id, { x: r.x + (idx - (list.length - 1) / 2) * 27, y: r.y + clamp(r.ry * 0.74, 17, 88) }))
  }
  const visLore = layers.lore !== false ? world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, activeLayerId)) : []
  const loreBuckets = new Map(); const unassignedLore = []
  for (const l of visLore) {
    const r = l.regionId ? regionMap.get(l.regionId) : null
    if (r && !r.__scope) { if (!loreBuckets.has(r.id)) loreBuckets.set(r.id, []); loreBuckets.get(r.id).push(l) } else unassignedLore.push(l)
  }
  const lorePos = new Map()
  for (const [rid, list] of loreBuckets) {
    const r = regionMap.get(rid)
    list.forEach((l, idx) => {
      const x = r.x + clamp(r.rx * 0.58, 26, 86)
      const y = r.y - 8 + idx * 25 - (list.length - 1) * 6
      lorePos.set(l.id, { x: clamp(x, r.x - r.rx * 0.72, r.x + r.rx * 0.72), y: clamp(y, r.y - r.ry * 0.55, r.y + r.ry * 0.62) })
    })
  }
  const unassignedChapters = layers.chapters !== false ? world.chapters.filter((ch) => onActiveLayer(world, ch, activeLayerId) && (!ch.regionId || !regionMap.get(ch.regionId) || regionMap.get(ch.regionId).__scope)) : []
  const unassignedChars = layers.characters !== false ? Object.values(stateAt.characters).filter((c) => c.born && (!c.regionId || !regionMap.get(c.regionId) || regionMap.get(c.regionId).__scope)) : []
  const unassignedAll = [
    ...unassignedInsp.map((i) => ({ kind: 'inspiration', item: i })),
    ...unassignedChapters.map((ch) => ({ kind: 'chapter', item: ch })),
    ...unassignedChars.map((c) => ({ kind: 'character', item: c })),
    ...unassignedLore.map((l) => ({ kind: 'lore', item: l })),
  ]
  const zonePos = (idx) => (idx < 0 ? { x: 180, y: 770 } : { x: 78 + (idx % 8) * 30, y: 754 + Math.floor(idx / 8) * 26 })
  const zoneIndex = (kind, id) => unassignedAll.findIndex((u) => u.kind === kind && u.item.id === id)

  const centered=useRef(null)
  React.useLayoutEffect(()=>{
    if(!pinned||centered.current===pin.nonce||!visInsp.some(i=>i.id===pinned))return
    const pos=inspPos.get(pinned)||zonePos(zoneIndex('inspiration',pinned))
    centered.current=pin.nonce
    const k=2.25
    setView({k,x:800-pos.x*k,y:500-pos.y*k})
  },[pin,pinned,activeLayerId])
  /* opacity logic */
  const inspOpacity = (i) => {
    if (highlightInsp) {
      if (!highlightInsp.has(i.id)) return 0.12
      if (seriesMode) return 1
      return isActiveAt(i, time) ? 1 : 0.5
    }
    let op = seriesMode ? 1 : (isActiveAt(i, time) ? 1 : 0.25)
    if (i.status === 'draft') op *= 0.55
    return op
  }
  const charOpacity = (c) => {
    let op = 1
    if (focusCharIds) op = focusCharIds.has(c.id) ? 1 : 0.15
    if (c.lifeStatus === 'dead') op *= 0.55
    return op
  }
  const chapterOpacity = (ch) => {
    if (focusChapterIds) return focusChapterIds.has(ch.id) ? 1 : 0.18
    const st = chapterStatusMap && chapterStatusMap[ch.id] ? chapterStatusMap[ch.id] : 'active'
    if (st === 'other') return 0.24
    if (st === 'normal') return 0.88
    if (st === 'future') return 0.32
    if (st === 'past') return 0.72
    return 1
  }
  const regionOpacity = (r) => {
    if (r.__scope) return 0.42
    if (focusRegionIds && !focusRegionIds.has(r.id)) return 0.38
    return 1
  }
  const loreOpacity = (l) => {
    if (highlightInsp && (l.linkedInspirationIds || []).length && !(l.linkedInspirationIds || []).some((id) => highlightInsp.has(id))) return 0.28
    if (focusRegionIds && l.regionId && !focusRegionIds.has(l.regionId)) return 0.35
    return 1
  }
  const selectedId = selected ? `${selected.kind}:${selected.id}` : ''
  const anySelect = !!selected

  const adminRegions = effRegions.filter((r) => r.kind !== 'nature' || !r.overlay).sort((a, b) => regionDepth(allR, a) - regionDepth(allR, b))
  const overlayRegions = effRegions.filter((r) => r.kind === 'nature' && r.overlay)
  const fontSizeFor = (r) => {
    if (r.kind === 'nature') return 15
    const d = regionDepth(allR, r)
    return [26, 21, 18, 16, 14, 13, 13][Math.min(d, 6)]
  }

  /* routes */
  const routeNodes = []
  if (layers.routes !== false) {
    for (const rt of world.routes || []) {
      const a = allR.find((x) => x.id === rt.fromRegionId) || regionMap.get(rt.fromRegionId)
      const b = allR.find((x) => x.id === rt.toRegionId) || regionMap.get(rt.toRegionId)
      if (!a || !b) continue
      const layerA = regionLayerId(a); const layerB = regionLayerId(b)
      const inA = activeLayerId === 'all' || layerA === activeLayerId
      const inB = activeLayerId === 'all' || layerB === activeLayerId
      if (!inA && !inB) continue
      const crossLayer = layerA !== layerB
      const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1
      const nx = -dy / len; const ny = dx / len
      const bend = (hashStr(rt.id) % 2 ? 1 : -1) * clamp(len * 0.14, 22, 58)
      const cx = (a.x + b.x) / 2 + nx * bend; const cy = (a.y + b.y) / 2 + ny * bend
      const mx = a.x * 0.25 + cx * 0.5 + b.x * 0.25; const my = a.y * 0.25 + cy * 0.5 + b.y * 0.25
      const selectedRoute = selected && selected.kind === 'route' && selected.id === rt.id
      const op = focusRegionIds && !focusRegionIds.has(a.id) && !focusRegionIds.has(b.id) ? 0.2 : 1
      routeNodes.push({ rt, a, b, cx, cy, mx, my, selectedRoute, op, color: rt.color || (T.routeKinds[rt.kind] || {}).color || '#8b7a63', crossLayer, layerA, layerB, inA, inB, layerMode: activeLayerId !== 'all' })
    }
  }

  return h('svg', {
    ref: svgRef, className: cls('wl-map-svg', panning && 'is-panning',tool==='select'&&'is-editing'),
    viewBox: '0 0 1600 1000', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': '世界地图',
    onPointerDown, onPointerMove, onPointerUp, onPointerCancel:cancelDrag,onLostPointerCapture:cancelDrag,
    onPointerLeave:e=>{if(dragRef.current&&!e.currentTarget.hasPointerCapture(e.pointerId))cancelDrag()},
    onClickCapture:e=>{if(suppress.current){suppress.current=false;e.stopPropagation();e.preventDefault()}},
    onClick: (e) => { if (e.target === e.currentTarget || e.target.getAttribute('data-wl-bg') === '1') onClearSelection() },
  },
    h('defs', null,
      h('pattern', { id: 'wl-map-dots', width: 44, height: 44, patternUnits: 'userSpaceOnUse' },
        h('circle', { cx: 2, cy: 2, r: 1.2, fill: 'var(--wl-border2)', opacity: 0.55 }))),
    h('rect', { x: 0, y: 0, width: 1600, height: 1000, fill: 'var(--wl-surface2)', 'data-wl-bg': '1' }),
    h('rect', { x: 0, y: 0, width: 1600, height: 1000, fill: 'url(#wl-map-dots)', 'data-wl-bg': '1' }),
    h('g', { transform: `translate(${view.x} ${view.y}) scale(${view.k})` },
      adminRegions.map((r) => {
        const color = regionColor(r); const isSel = selectedId === `region:${r.id}`; const op = regionOpacity(r)
        return h('g', { key: r.id, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op } },
          h('path', {
            d: blobPath(r), fill: color, fillOpacity: r.__scope ? 0.04 : (isSel ? 0.18 : 0.075),
            stroke: isSel ? 'var(--wl-accent)' : color, strokeOpacity: isSel ? 1 : (r.__scope ? 0.32 : 0.62),
            strokeWidth: isSel ? 3.2 : 1.6, strokeDasharray: r.__scope ? '7 6' : undefined, strokeLinejoin: 'round', onClick: (e) => onRegionClick(e, r),
          }))
      }),
      overlayRegions.map((r) => {
        const color = regionColor(r); const isSel = selectedId === `region:${r.id}`; const op = regionOpacity(r)
        return h('g', { key: r.id, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op } },
          h('path', {
            d: blobPath(r), fill: color, fillOpacity: isSel ? 0.2 : 0.11, stroke: isSel ? 'var(--wl-accent)' : color,
            strokeOpacity: isSel ? 1 : 0.7, strokeWidth: isSel ? 3.2 : 1.5, strokeDasharray: '9 6', strokeLinejoin: 'round',
            onClick: (e) => onRegionClick(e, r),
          }))
      }),
      effRegions.map((r) => {
        const top = r.kind === 'nature' ? r.y - clamp(r.ry * 0.35, 12, 30) : r.y - clamp(r.ry * 0.58, 20, 165)
        const fs = fontSizeFor(r); const isSel = selectedId === `region:${r.id}`; const rs = stateAt.regionStates[r.id]; const op = regionOpacity(r); const color = regionColor(r)
        const depth = regionDepth(allR, r)
        // Declutter dense maps: at low zoom show labels only for top-level regions + the selected one;
        // keep pixel-icon tiles for regional/sub-region recognition, and reveal all names by zooming in or selecting.
        // A single-layer view is already scoped, so show every visible label/icon there (地标的标题不能消失).
        const layerMode = activeLayerId !== 'all'
        const showLabel = isSel || layerMode || view.k >= 1.25 || depth === 0
        const showRegionIcon = isSel || layerMode || view.k >= 1.2 || depth <= 2
        const iconY = showLabel ? top - 33 : top - 21
        return h('g', { key: `label-${r.id}`, 'data-wl-region-id': r.id, style: { cursor: tool==='pan'?'grab':'pointer', opacity: op }, onClick: (e) => onRegionClick(e, r) },
          h('title', null, `${r.name}${showLabel ? '' : ' · 放大或点击查看名称 / 详情'}`),
          showRegionIcon ? h(SvgIconTile, { world, iconId: resolveIcon(world, 'region', r), x: r.x - 11, y: iconY, size: 22, accent: color }) : null,
          showLabel ? h('text', {
            x: r.x, y: top, textAnchor: 'middle', fontSize: fs, fontWeight: r.kind === 'nature' ? 600 : 700,
            fontStyle: r.kind === 'nature' ? 'italic' : 'normal',
            fill: isSel ? 'var(--wl-accent)' : 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)',
            strokeWidth: Math.max(3, fs * 0.32), strokeLinejoin: 'round', opacity: r.kind === 'nature' ? 0.86 : 1,
            letterSpacing: fs > 17 ? '0.08em' : '0.02em', pointerEvents: 'none',
          }, r.name) : null,
          (rs && rs.control && !r.__scope) ? (() => {
            const pw = Math.max(46, rs.control.length * 11 + 18)
            return h('g', { transform: `translate(${r.x} ${r.y + clamp(r.ry * 0.86, 22, 108)})`, pointerEvents: 'none' },
              h('rect', { x: -pw / 2, y: -10, width: pw, height: 20, rx: 10, fill: 'var(--wl-accent)', opacity: 0.92 }),
              h('text', { y: 4, textAnchor: 'middle', fontSize: 10.5, fontWeight: 650, fill: '#fff' }, rs.control))
          })() : null)
      }),
      routeNodes.map(({ rt, a, b, cx, cy, mx, my, selectedRoute, op, color, crossLayer, layerA, layerB, inA, inB, layerMode }) => {
        const dash = rt.kind === 'air' ? '7 7' : rt.kind === 'tunnel' ? '2 6' : rt.kind === 'secret' ? '9 4 2 4' : undefined
        const w = selectedRoute ? 3.4 : 2
        const label = rt.name || '道路'
        const pw = Math.max(54, label.length * 12 + 22)
        const iconId = resolveIcon(world, 'route', rt)
        const openRoute = (e) => { e.stopPropagation(); onPick('route', rt.id) }
        const layerKindOf = (lid) => ((world.layers || []).find((l) => l.id === lid) || {}).kind || 'ground'
        const layerNameOf = (lid) => ((world.layers || []).find((l) => l.id === lid) || {}).name || ''

        // Cross-layer route in a single-layer view: no line to the hidden layer. Show a clear gate/portal
        // at the endpoint on THIS layer, with a short dashed stub pointing toward the other side and a
        // label that names both the route and its destination layer. Works in 地表 as well as 地下/天空.
        if (crossLayer && layerMode) {
          const here = inA ? a : b; const there = inA ? b : a
          const hereLayer = inA ? layerA : layerB; const otherLayer = inA ? layerB : layerA
          const dx = there.x - here.x; const dy = there.y - here.y; const len = Math.hypot(dx, dy) || 1
          const ux = dx / len; const uy = dy / len
          const dist = clamp((here.rx || 40) * 0.95 + 26, 54, 140)
          const gx = clamp(here.x + ux * dist, 30, 1570); const gy = clamp(here.y + uy * dist, 30, 970)
          const sx = here.x + ux * Math.min((here.rx || 30) * 0.42, 34); const sy = here.y + uy * Math.min((here.ry || 30) * 0.42, 28)
          const targetKind = layerKindOf(otherLayer); const hereKind = layerKindOf(hereLayer)
          const arrow = targetKind === 'underground' ? '↓' : targetKind === 'sky' ? '↑' : targetKind === 'ground' && (hereKind === 'underground' || hereKind === 'sky') ? '↑' : '↔'
          const gateText = `门 · ${excerpt(rt.name || '通道', 9)} ${arrow} ${excerpt(there.name, 8)}`
          const gw = Math.max(88, gateText.length * 10.8 + 18)
          // Flip the gate label using the *currently visible* viewport, not the whole 1600×1000 canvas,
          // so it is not clipped when the map is zoomed into a small region (e.g. 潮眼之下).
          const visL = -view.x / view.k; const visR = (1600 - view.x) / view.k
          const rightRoom = visR - gx; const leftRoom = gx - visL
          const dir = rightRoom >= 16 + gw + 8 ? 1 : (leftRoom >= 16 + gw + 8 ? -1 : (rightRoom >= leftRoom ? 1 : -1))
          const lx = dir === 1 ? 16 : -16 - gw
          const tx = dir === 1 ? 16 + gw / 2 : -16 - gw / 2
          return h('g', { key: rt.id, style: { opacity: op } },
            selectedRoute ? h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 9, opacity: 0.28, strokeLinecap: 'round', pointerEvents: 'none' }) : null,
            h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: color, strokeWidth: w, strokeDasharray: dash, strokeLinecap: 'round', opacity: 0.95, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
            h('path', { d: `M ${sx} ${sy} L ${gx} ${gy}`, fill: 'none', stroke: 'transparent', strokeWidth: 15, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
            h('g', { className: 'wl-route-gate', transform: `translate(${gx} ${gy})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
              h('title', null, `${rt.name || '通道'} · 跨层门：${arrow} 通往 ${there.name}（${layerNameOf(otherLayer)}）${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
              h('rect', { x: -14, y: -14, width: 28, height: 28, fill: 'transparent' }),
              h(SvgIconTile, { world, iconId, x: -11, y: -11, size: 22, accent: color }),
              h('rect', { x: lx, y: -11, width: gw, height: 22, rx: 11, fill: 'var(--wl-surface)', stroke: selectedRoute ? 'var(--wl-accent)' : color, strokeWidth: selectedRoute ? 1.8 : 1.1, opacity: 0.97 }),
              h('text', { x: tx, y: 3.8, textAnchor: 'middle', fontSize: 10.5, fontWeight: 650, fill: 'var(--wl-text)', pointerEvents: 'none' }, gateText)))
        }

        // Full route (same layer in any view, or all-layers view). Cross-layer routes also get a gate icon
        // at BOTH endpoint regions, so each layer visibly owns an entrance/exit marker in 全部层级 view.
        let gateNodes = null
        if (crossLayer) {
          const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1
          const ux = dx / len; const uy = dy / len
          const ga = { x: clamp(a.x - ux * 24, 20, 1580), y: clamp(a.y - uy * 24, 20, 980) }
          const gb = { x: clamp(b.x + ux * 24, 20, 1580), y: clamp(b.y + uy * 24, 20, 980) }
          const gate = (key, p) => h('g', { key, className: 'wl-route-gate', transform: `translate(${p.x} ${p.y})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
            h('title', null, `${rt.name || '通道'} · 跨层门（${label}）${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
            h('rect', { x: -13, y: -13, width: 26, height: 26, fill: 'transparent' }),
            h(SvgIconTile, { world, iconId, x: -10, y: -10, size: 20, accent: color }))
          gateNodes = h(React.Fragment, null, gate('gate-a', ga), gate('gate-b', gb))
        }
        return h('g', { key: rt.id, style: { opacity: op } },
          selectedRoute ? h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 9, opacity: 0.3, strokeLinecap: 'round', pointerEvents: 'none' }) : null,
          h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: color, strokeWidth: w, strokeDasharray: dash, strokeLinecap: 'round', opacity: 0.9, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
          h('path', { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, fill: 'none', stroke: 'transparent', strokeWidth: 15, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute }),
          gateNodes,
          h('g', { transform: `translate(${mx} ${my})`, 'data-wl-marker': '1', style: { cursor: 'pointer' }, onClick: openRoute },
            h('title', null, `${label}${crossLayer ? ' · 跨层（两端都有门标记）' : ''}${rt.condition ? ` · 条件：${rt.condition}` : ''}`),
            h('rect', { x: -pw / 2, y: -11, width: pw, height: 22, rx: 11, fill: 'var(--wl-surface)', stroke: selectedRoute ? 'var(--wl-accent)' : color, strokeWidth: selectedRoute ? 1.8 : 1.1, opacity: 0.96 }),
            h('text', { y: 3.8, textAnchor: 'middle', fontSize: 11, fontWeight: 650, fill: 'var(--wl-text)', pointerEvents: 'none' }, excerpt(label, 10))))
      }),
      unassignedAll.length>0&&h('g', {'data-unassigned':true},
        h('rect', { x: 42, y: 704, width: 286, height: 48+Math.ceil(unassignedAll.length/8)*26+8, rx: 16, fill: 'none', stroke: 'var(--wl-border2)', strokeDasharray: '5 5', strokeWidth: 1.4, opacity: 0.75, 'data-wl-bg': '1' }),
        h('text', { x: 58, y: 728, fontSize: 12, fontWeight: 650, fill: 'var(--wl-muted)', letterSpacing: '0.08em', pointerEvents: 'none' }, `未归属 / 其他层级 · ${unassignedAll.length}`)),
      (layers.chapters !== false) ? world.chapters.map((ch) => {
        if (!onActiveLayer(world, ch, activeLayerId)) return null
        const pos = chapterPos.get(ch.id) || zonePos(zoneIndex('chapter', ch.id))
        if (!pos) return null
        const series = seriesOf(world, ch.seriesId) || {}
        const op = chapterOpacity(ch); const sel = selectedId === `chapter:${ch.id}`
        const status = (chapterStatusMap && chapterStatusMap[ch.id]) || 'active'
        return h('g', {
          key: ch.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('chapter', ch.id) },
        },
          h('title', null, `第 ${(Number(ch.order) || 0) + 1} 章《${ch.title}》 · 《${series.title || ''}》${series.affectsWorld ? ' · 影响世界' : ''}`),
          (status === 'active' && op > 0.5) ? h('rect', { className: 'wl-story-halo', x: -14.5, y: -14.5, width: 29, height: 29, rx: 7, transform: 'rotate(45)', fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 1.6, opacity: 0.45 }) : null,
          sel ? h('circle', { r: 21, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('rect', { x: -10.5, y: -10.5, width: 21, height: 21, rx: 5, transform: 'rotate(45)', fill: sel ? 'var(--wl-accent)' : (series.color || '#333a4a'), stroke: '#fff', strokeWidth: 1.4 }),
          series.affectsWorld ? h('circle', { r: 16.5, fill: 'none', stroke: '#e0a13a', strokeWidth: 1.8 }) : null,
          h('text', { y: 3.8, textAnchor: 'middle', fontSize: 10, fontWeight: 700, fill: '#fff' }, '章'),
          (sel || view.k >= 1.3) ? h('text', { y: -24, textAnchor: 'middle', fontSize: 12.5, fontWeight: 650, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(ch.title, 9)) : null)
      }) : null,
      (layers.lore !== false) ? visLore.map((l) => {
        const pos = lorePos.get(l.id) || zonePos(zoneIndex('lore', l.id))
        if (!pos) return null
        const meta = loreMetaFor(l.category)
        const sel = selectedId === `lore:${l.id}`; const op = loreOpacity(l)
        return h('g', {
          key: l.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('lore', l.id) },
        },
          h('title', null, `设定「${l.title}」· ${l.category}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}`),
          sel ? h('rect', { x: -14, y: -14, width: 28, height: 28, rx: 8, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('rect', { x: -12, y: -12, width: 24, height: 24, fill: 'transparent' }),
          h(SvgIconTile, { world, iconId: resolveIcon(world, 'lore', l), x: -11, y: -11, size: 23, accent: meta.color }))
      }) : null,
      (layers.characters !== false) ? Object.values(stateAt.characters).filter((c) => c.born).map((c) => {
        if (!onActiveLayer(world, c, activeLayerId)) return null
        const pos = charPos.get(c.id) || zonePos(zoneIndex('character', c.id))
        if (!pos) return null
        const op = charOpacity(c); const sel = selectedId === `character:${c.id}`; const color = charColor(c)
        return h('g', {
          key: c.id, 'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: op },
          onClick: (e) => { e.stopPropagation(); onPick('character', c.id) },
        },
          h('title', null, `${c.name} · ${T.life[c.lifeStatus]}`),
          sel ? h('circle', { r: 17, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          h('circle', { r: 12.5, fill: color, stroke: c.lifeStatus === 'dead' ? 'var(--wl-idle)' : '#fff', strokeWidth: 1.7, strokeDasharray: c.lifeStatus === 'dead' ? '3.5 2.5' : undefined }),
          h('text', { y: 4.3, textAnchor: 'middle', fontSize: 11.5, fontWeight: 700, fill: '#fff' }, (c.name || '?').slice(0, 1)),
          (() => { const acc = resolveAccessory(world, c); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 4, y: -24, size: 17 }) : null })(),
          c.lifeStatus === 'dead' ? h('path', { d: 'M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5', stroke: '#fff', strokeWidth: 1.6, strokeLinecap: 'round' }) : null,
          (sel || (focusCharIds && focusCharIds.has(c.id)) || view.k >= 1.4) ? h('text', { y: 27, textAnchor: 'middle', fontSize: 11.5, fontWeight: 600, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(c.name, 6)) : null)
      }) : null,
      (pinned?[...visInsp].sort((a,b)=>Number(a.id===pinned)-Number(b.id===pinned)):visInsp).map((i) => {
        const pos = inspPos.get(i.id) || zonePos(zoneIndex('inspiration', i.id))
        if (!pos) return null
        const meta = typeMetaFor(i.type, world); const op = inspOpacity(i); const sel = selectedId === `inspiration:${i.id}`
        const picked = pickedIds.includes(i.id); const pickedIndex = picked ? pickedIds.indexOf(i.id) : -1
        return h('g', {
          key: i.id, 'data-inspiration':i.id,'data-wl-marker': '1', transform: `translate(${pos.x} ${pos.y})`, style: { cursor: 'pointer', opacity: sel?1:op },
          onClick: (e) => { e.stopPropagation(); if (multiSelect || e.ctrlKey || e.metaKey || e.shiftKey) onTogglePick(i.id); else onPick('inspiration', i.id) },
        },
          h('title', null, `${i.title} · ${i.type}${i.anchor ? ' · 主灵感' : ''}${multiSelect ? ' · 点击加入/移出多选' : ''}`),
          (sel || picked) ? h('circle', { r: 17, fill: picked ? 'var(--wl-accent)' : 'none', fillOpacity: picked ? 0.18 : undefined, stroke: 'var(--wl-accent)', strokeWidth: 2.6 }) : null,
          i.anchor ? h('circle', { r: 13.5, fill: 'none', stroke: '#e0a13a', strokeWidth: 1.8 }) : null,
          h('circle', { r: 13, fill: 'transparent' }),
          h(SvgIconTile, { world, iconId: resolveIcon(world, 'inspiration', i), x: -11, y: -11, size: 22, accent: meta.color }),
          picked ? h('g', null,
            h('circle', { cx: 9, cy: -9, r: 7, fill: 'var(--wl-accent)', stroke: '#fff', strokeWidth: 1.4 }),
            h('text', { x: 9, y: -6.2, textAnchor: 'middle', fontSize: 8.2, fontWeight: 700, fill: '#fff' }, String(pickedIndex + 1))) : null)
      }),
      handle&&!handle.__scope&&h('g',{'data-move-grip':handle.id,transform:'translate('+handle.x+' '+handle.y+') scale('+(1/view.k)+')',style:{cursor:'move'}},
        h('title',null,'拖动 '+handle.name+' · 只移动此地点'),
        h('circle',{r:25,fill:'#20584e',stroke:'#fffdf5',strokeWidth:3}),
        h('path',{d:'M-15 0H15 M0 -15V15 M-9 -6L-15 0L-9 6 M9 -6L15 0L9 6 M-6 -9L0 -15L6 -9 M-6 9L0 15L6 9',stroke:'white',fill:'none',strokeWidth:2.6}))
    )
  )
}

/* ------------------------------------------------------------------ */
/* Timeline bar                                                        */
/* ------------------------------------------------------------------ */

function TimelineBar({ world, selectedSeriesId, t, setT, onTargetChange, onPickChapter, stateHint, events }) {
  const tl = selectedSeriesId ? seriesTimeline(world, selectedSeriesId) : null
  const wr = timeRange(world, null)
  const range = tl ? { min: tl.min, max: tl.max, unit: tl.unit } : wr
  const [playing, setPlaying] = useState(false)
  const span = Math.max(range.max - range.min, 1e-9)
  const inputStep = span <= 200 ? 0.01 : 1
  const playStep = Math.max(inputStep, span / 120)
  useEffect(() => { setPlaying(false) }, [selectedSeriesId, world.id])
  useEffect(() => {
    if (!playing) return undefined
    if (range.max <= range.min) { setPlaying(false); return undefined }
    const timer = setInterval(() => {
      setT((prev) => {
        const next = Math.min(range.max, prev + playStep)
        if (next >= range.max) setPlaying(false)
        return next
      })
    }, 150)
    return () => clearInterval(timer)
  }, [playing, range.max, range.min, playStep, setT])
  const pct = (v) => clamp(((v - range.min) / span) * 100, 0, 100)
  const fmt = (v) => formatTimeNumber(v, range.unit)
  const tickStatus = (from, to) => rangeStatusAt(from, to, t)
  const activeChapter = tl ? tl.chapterTimes.find((c) => t >= c.from && t <= c.to) : null
  const worldEvents = events || (world.events || [])
  const targetValue = selectedSeriesId ? `series:${selectedSeriesId}` : 'world'
  const title = tl ? `系列《${seriesOf(world, selectedSeriesId)?.title || ''}》 · 时间轴独立于世界纪年` : `世界时间轴 · ${(world.time && world.time.unit) || '年'}`
  return h('div', { className: 'wl-tl' },
    h('div', { className: 'wl-tl-top' },
      h('span', { className: 'wl-tl-label' }, h(Icon, { name: 'clock', size: 13 }), '时间轴'),
      h('select', { className: 'wl-input wl-input-sm wl-tl-select', value: targetValue, 'aria-label': '选择时间轴', onChange: (e) => onTargetChange(e.target.value === 'world' ? null : e.target.value.slice(7)) },
        h('option', { value: 'world' }, `世界时间轴 · ${wr.unit}`),
        (world.series || []).map((s) => h('option', { key: s.id, value: `series:${s.id}` }, `系列《${s.title}》· ${(s.timeline && s.timeline.unit) || wr.unit}`))),
      h('div', { className: 'wl-tl-now' },
        tl
          ? (activeChapter
            ? [h('span', { key: 'k', className: 'wl-badge' }, '当前章节'), h('b', { key: 't' }, `第 ${(Number(activeChapter.order) || 0) + 1} 章《${activeChapter.title}》`), activeChapter.label ? h('span', { key: 'l', className: 'wl-tl-sub' }, activeChapter.label) : null, activeChapter.source === 'fuzzy' ? h('span', { key: 'f', className: 'wl-badge' }, '模糊顺延') : null]
            : [h('span', { key: 't', className: 'wl-muted' }, '两章之间 · 可拖动或点章节刻度跳到某一章')])
          : [h('span', { key: 't' }, title)]),
      h('div', { className: 'wl-tl-play' },
        h('b', { className: 'wl-tl-value' }, fmt(t)),
        h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm', onClick: () => setPlaying(!playing), title: playing ? '暂停' : '播放', 'aria-label': playing ? '暂停时间轴' : '播放时间轴' }, h(Icon, { name: playing ? 'pause' : 'play', size: 13 }), h('span', { className: 'wl-btn-label' }, playing ? '暂停' : '播放')))),
    h('div', { className: 'wl-tl-track-wrap' },
      h('div', { className: 'wl-tl-track' },
        h('div', { className: 'wl-tl-rail' }),
        h('div', { className: 'wl-tl-progress', style: { width: `${pct(t)}%` } }),
        h('span', { className: 'wl-tl-thumb', style: { left: `${pct(t)}%` } }),
        tl ? tl.chapterTimes.map((ct) => {
          const st = tickStatus(ct.from, ct.to); const left = pct(ct.from)
          return h('button', {
            key: ct.chapterId, type: 'button', className: cls('wl-tl-tick', 'is-chapter', st === 'active' && 'is-active', st === 'future' && 'is-future', ct.source === 'fuzzy' && 'is-fuzzy'),
            style: { left: `${left}%` }, title: `第 ${(Number(ct.order) || 0) + 1} 章《${ct.title}》 · ${ct.label || (ct.source === 'fuzzy' ? '模糊顺延' : `${fmt(ct.from)}–${fmt(ct.to)}`)}`, 'aria-label': `跳到 ${ct.title}`,
            onClick: () => onPickChapter(ct.chapterId),
          }, h('span', { className: 'wl-tl-tick-dot' }))
        }) : worldEvents.map((e) => {
          const st = t < e.at ? 'future' : (e.end !== null && e.end !== undefined && e.end > e.at ? (t <= e.end ? 'active' : 'past') : (Math.abs(t - e.at) < inputStep * 1.1 ? 'active' : 'past'))
          return h('button', {
            key: e.id, type: 'button', className: cls('wl-tl-tick', 'is-event', st === 'active' && 'is-active', st === 'future' && 'is-future'),
            style: { left: `${pct(e.at)}%` }, title: `${e.at} ${wr.unit} · ${e.title}（${st === 'future' ? '尚未发生' : st === 'active' ? '正在发生' : '已发生'}）`, 'aria-label': `跳到事件 ${e.title}`,
            onClick: () => setT(clamp(e.at, range.min, range.max)),
          }, h('span', { className: 'wl-tl-tick-dot' }))
        }),
        h('input', {
          type: 'range', className: 'wl-tl-range', min: range.min, max: range.max, step: inputStep,
          value: clamp(t, range.min, range.max), 'aria-label': tl ? `系列时间轴（${range.unit}）` : '世界时间轴',
          onChange: (e) => setT(Number(e.target.value)),
        }),
      )),
    h('div', { className: 'wl-tl-bottom' },
      h('span', { className: 'wl-tl-bound' }, fmt(range.min)),
      stateHint ? h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint) : null,
      h('span', { className: 'wl-tl-bound' }, fmt(range.max))))
}

/* v3 timeline: year scale for long spans, event sequence for short spans. */
function TimelineBarV3({
  world, selectedSeriesId, t, setT, onTargetChange, onPickChapter, stateHint,
  granularity = 'years', onGranularityChange, scopeEventBuckets = [], eventBucket = null,
  onEventBucketChange, eventCursor = 0, onEventCursorChange, onEditEvent, onReorderEvents, editMode = false,
}) {
  const tl = selectedSeriesId ? seriesTimeline(world, selectedSeriesId) : null
  const wr = timeRange(world, null)
  const range = tl ? { min: tl.min, max: tl.max, unit: tl.unit } : wr
  const unit = (granularity==='events'&&wr.unit) || range.unit || (world.time && world.time.unit) || '年'
  const rMin = Math.floor(Number(range.min) || 0)
  const rMax = Math.max(rMin + 1, Math.ceil(Number(range.max) || rMin + 1))
  const span = Math.max(rMax - rMin, 1)
  const [playing, setPlaying] = useState(false)
  const [dragId, setDragId] = useState(null)
  useEffect(() => { setPlaying(false) }, [selectedSeriesId, world.id, granularity])
  useEffect(() => {
    if (!playing || granularity !== 'years') return undefined
    const timer = setInterval(() => {
      setT((prev) => {
        const cur = clamp(Math.round(prev), rMin, rMax)
        const step = Math.max(1, Math.round(span / 120))
        const next = Math.min(rMax, cur + step)
        if (next >= rMax) setPlaying(false)
        return next
      })
    }, 150)
    return () => clearInterval(timer)
  }, [playing, granularity, rMax, rMin, span, setT])
  const pct = (v) => clamp(((Number(v) - rMin) / span) * 100, 0, 100)
  const fmt = (v) => formatTimeNumber(Math.round(Number(v) || 0), unit)
  const activeChapter = tl ? tl.chapterTimes.find((c) => t >= c.from && t <= c.to) : null
  const targetValue = selectedSeriesId ? `series:${selectedSeriesId}` : 'world'
  const title = tl ? `系列《${(seriesOf(world, selectedSeriesId) || {}).title || ''}》 · 时间轴独立于世界纪年` : `世界时间轴 · ${unit}`
  const buckets = scopeEventBuckets || []
  const strip=useRef(null)
  useEffect(()=>{
    const row=strip.current,card=row?.querySelector('.is-active')
    if(card)card.scrollIntoView({block:'nearest',inline:'nearest'})
    else if(row)row.scrollLeft=0
  },[eventCursor,eventBucket,granularity,selectedSeriesId,world.id])
  const activeBucket = eventBucket==='all'&&buckets.length ? {bucket:'all',count:buckets.reduce((n,b)=>n+b.count,0),events:buckets.flatMap(b=>b.events)} : buckets.find((b) => b.bucket === eventBucket) || null
  const activeEvent = activeBucket && eventCursor > 0 ? activeBucket.events[eventCursor - 1] : null
  const dropEvent = (targetId) => {
    if (!editMode || !activeBucket || !dragId || dragId === targetId) return
    const group=buckets.find(b=>b.events.some(e=>e.id===dragId))
    if(!group)return
    const ids = group.events.map((e) => e.id)
    const from = ids.indexOf(dragId); const to = ids.indexOf(targetId)
    if (from < 0 || to < 0) return
    ids.splice(from, 1); ids.splice(to, 0, dragId)
    if (onReorderEvents) onReorderEvents(ids)
    setDragId(null)
  }
  const timelineSelect = h('select', {
    className: 'wl-input wl-input-sm wl-tl-select', value: targetValue, 'aria-label': '选择时间轴',
    onChange: (e) => onTargetChange(e.target.value === 'world' ? null : e.target.value.slice(7)),
  },
    h('option', { value: 'world' }, `世界时间轴 · ${wr.unit}`),
    (world.series || []).map((s) => h('option', { key: s.id, value: `series:${s.id}` }, `系列《${s.title}》· ${(s.timeline && s.timeline.unit) || wr.unit}`)))
  return h('div', { className: cls('wl-tl', 'wl-tl-v3', granularity === 'events' && 'is-events-mode') },
    h('div', { className: 'wl-tl-top' },
      h('span', { className: 'wl-tl-label' }, h(Icon, { name: 'clock', size: 13 }), '时间轴'),
      timelineSelect,
      h(Segmented, { value: granularity, onChange: (v) => onGranularityChange && onGranularityChange(v), options: [{ value: 'years', label: '按年' }, { value: 'events', label: '按事件' }] }),
      h('div', { className: 'wl-tl-now' },
        granularity === 'events'
          ? (activeEvent
            ? [h('span', { key: 'k', className: 'wl-badge is-gold' }, '当前事件'), h('b', { key: 't' }, `事件 ${eventCursor} · ${activeEvent.title || '未命名事件'}`), h('span', { key: 'l', className: 'wl-tl-sub' }, `${activeEvent.at} ${unit}`)]
            : [h('span', { key: 't', className: 'wl-muted' }, activeBucket ? '起点 · 首个事件尚未发生' : '这条时间轴还没有事件')])
          : (tl
            ? (activeChapter
              ? [h('span', { key: 'k', className: 'wl-badge' }, '当前章节'), h('b', { key: 't' }, `第 ${(Number(activeChapter.order) || 0) + 1} 章《${activeChapter.title}》`), activeChapter.label ? h('span', { key: 'l', className: 'wl-tl-sub' }, activeChapter.label) : null, activeChapter.source === 'fuzzy' ? h('span', { key: 'f', className: 'wl-badge' }, '模糊顺延') : null]
              : [h('span', { key: 't', className: 'wl-muted' }, '两章之间 · 可拖动或点章节刻度跳到某一章')])
            : [h('span', { key: 't' }, title)])),
      h('div', { className: 'wl-tl-play' },
        granularity === 'events'
          ? h('b', { className: 'wl-tl-value' }, activeBucket ? `${eventCursor} / ${activeBucket.count}` : '—')
          : [h('b', { key: 'v', className: 'wl-tl-value' }, fmt(t)),
            h('button', { key: 'b', type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm', onClick: () => setPlaying(!playing), title: playing ? '暂停' : '播放', 'aria-label': playing ? '暂停时间轴' : '播放时间轴' }, h(Icon, { name: playing ? 'pause' : 'play', size: 13 }), h('span', { className: 'wl-btn-label' }, playing ? '暂停' : '播放'))])),
    granularity === 'years'
      ? h('div', { className: 'wl-tl-track-wrap' },
        h('div', { className: 'wl-tl-track' },
          h('div', { className: 'wl-tl-rail' }),
          h('div', { className: 'wl-tl-progress', style: { width: `${pct(t)}%` } }),
          h('span', { className: 'wl-tl-thumb', style: { left: `${pct(t)}%` } }),
          tl
            ? tl.chapterTimes.map((ct) => {
              const st = rangeStatusAt(ct.from, ct.to, Math.round(t)); const left = pct(ct.from)
              return h('button', {
                key: ct.chapterId, type: 'button', className: cls('wl-tl-tick', 'is-chapter', st === 'active' && 'is-active', st === 'future' && 'is-future', ct.source === 'fuzzy' && 'is-fuzzy'),
                style: { left: `${left}%` }, title: `第 ${(Number(ct.order) || 0) + 1} 章《${ct.title}》 · ${ct.label || (ct.source === 'fuzzy' ? '模糊顺延' : `${fmt(ct.from)}–${fmt(ct.to)}`)}`, 'aria-label': `跳到 ${ct.title}`,
                onClick: () => onPickChapter(ct.chapterId),
              }, h('span', { className: 'wl-tl-tick-dot' }))
            })
            : buckets.map((b) => {
              const active = Math.round(t) === b.bucket
              return h('button', {
                key: b.bucket, type: 'button', className: cls('wl-tl-tick', 'is-event', active && 'is-active'),
                style: { left: `${pct(b.bucket)}%` }, title: `${fmt(b.bucket)} · ${b.count} 个事件${editMode ? '' : '（切到「按事件」可拖动排序）'}`, 'aria-label': `跳到 ${b.bucket} ${unit}`,
                onClick: () => setT(clamp(b.bucket, rMin, rMax)),
              }, h('span', { className: 'wl-tl-tick-dot' }))
            }),
          h('input', {
            type: 'range', className: 'wl-tl-range', min: rMin, max: rMax, step: 1,
            value: clamp(Math.round(Number(t) || 0), rMin, rMax), 'aria-label': tl ? `系列时间轴（${unit}）` : '世界时间轴',
            onChange: (e) => setT(Number(e.target.value)),
          })),
        h('div', { className: 'wl-tl-bottom' },
          h('span', { className: 'wl-tl-bound' }, fmt(rMin)),
          stateHint ? h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint) : null,
          h('span', { className: 'wl-tl-bound' }, fmt(rMax))))
      : h('div', { className: 'wl-tl-events' },
        !buckets.length
          ? h('div', { className: 'wl-tl-empty' }, h(Icon, { name: 'clock', size: 14 }), '这条时间轴还没有事件。先到故事工坊或舞台新增事件。')
          : [
            h('div', { key: 'top', className: 'wl-tl-event-top' },
              h('select', { className: 'wl-input wl-input-sm wl-tl-select', value: activeBucket ? String(activeBucket.bucket) : '', 'aria-label': '筛选事件年份', onChange: (e) => onEventBucketChange && onEventBucketChange(e.target.value) },
                h('option',{value:'all'},'全部事件'),
              buckets.map((b) => h('option', { key: b.bucket, value: String(b.bucket) }, `${b.bucket} ${unit} · ${b.count} 个事件`))),
              h('span',{className:'wl-tl-small'},editMode?'同年拖动排序，跨年请点铅笔修改年份。':'点卡片查看当时的舞台，点铅笔编辑。布局编辑可调整同年顺序。')),
            activeBucket ? h('div', { key: 'strip', ref:strip, className: 'wl-events-strip', role: 'list' }, activeBucket.events.map((e, idx) => {
              const isPast = idx + 1 < eventCursor; const isActive = idx + 1 === eventCursor
              return h('div', {
                key: e.id, role: 'listitem', draggable: editMode,
                className: cls('wl-event-card', isActive && 'is-active', isPast && 'is-past', editMode && 'is-draggable'),
                onDragStart: (ev) => { if (!editMode) return; setDragId(e.id); try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', e.id) } catch (_) {} },
                onDragEnd: () => setDragId(null),
                onDragOver: (ev) => { if (editMode && buckets.some(b=>b.bucket===eventBucketOf(e)&&b.events.some(x=>x.id===dragId))) { ev.preventDefault(); try { ev.dataTransfer.dropEffect = 'move' } catch (_) {} } },
                onDrop: (ev) => { ev.preventDefault(); dropEvent(e.id) },
                onClick: () => onEventCursorChange && onEventCursorChange(idx + 1),
                title: `${e.title}${e.summary ? `：${e.summary}` : ''}`,
              },
                h('div', { className: 'wl-event-card-head' },
                  h('span', { className: 'wl-event-grip' }, h(Icon, { name: editMode ? 'drag' : 'clock', size: 11 })),
                  h('span', { className: 'wl-event-num' }, `${e.at} ${unit} · #${idx+1}`),
                  h('button', { type: 'button', className: 'wl-event-edit', title: '编辑事件', 'aria-label': `编辑事件 ${e.title || ''}`, onClick: (ev) => { ev.stopPropagation(); if (onEditEvent) onEditEvent(e.id) } }, h(Icon, { name: 'edit', size: 11 }))),
                h('div', { className: 'wl-event-title' }, e.title || '未命名事件'),
                h('div', { className: 'wl-event-sub' }, excerpt(e.summary || '', 48) || `${e.at} ${unit}`),
                h('div', { className: 'wl-event-foot' },
                  isActive ? h('span', { className: 'wl-badge is-gold' }, '当前事件') : isPast ? h('span', { className: 'wl-badge' }, '已发生') : h('span', { className: 'wl-badge' }, '尚未发生'),
                  (e.participantIds || []).length ? h('span', { className: 'wl-tiny wl-dim' }, `${e.participantIds.length} 人`) : null)
              )
            })) : null,
            activeBucket ? h('div', { key: 'slider', className: 'wl-tl-event-slider' },
              h('span', { className: 'wl-tl-bound' }, '年表起点'),
              h('input', { type: 'range', className: 'wl-tl-range wl-event-range', min: 0, max: activeBucket.count, step: 1, value: clamp(eventCursor, 0, activeBucket.count), 'aria-label': '事件步骤', onChange: (e) => onEventCursorChange && onEventCursorChange(Number(e.target.value)) }),
              h('span', { className: 'wl-tl-bound' }, `事件 ${activeBucket.count}`)) : null,
            stateHint ? h('div', { key: 'hint', className: 'wl-tl-bottom' }, h('span', { className: 'wl-tl-hint' }, h(Icon, { name: 'info', size: 12 }), stateHint)) : null,
          ])
  )
}

/* ---- 06-stage.js ---- */
/* Stage page: map + people tabs, collapsible information sidebar, detail cards, spatial editors, relation editors. */

const STAGE_DEFAULT_SECTIONS = { layers: true, filters: false, characters: true, lore: true, chapters: true, regions: true, routes: false, insp: false, series: true }

function ChapterStatusBadge({ status }) {
  const label = status === 'active' ? '正在发生' : status === 'past' ? '已发生' : status === 'future' ? '尚未发生' : status === 'other' ? '其他系列' : '时间未定'
  return h('span', { className: cls('wl-badge', 'wl-ch-status', `is-${status || 'active'}`) }, label)
}

function StageDetail({ selected, stateAt, t, chapterStatusMap, onPick, onClose, focusRegion, setStageMode, openModal }) {
  const { world, analysis, applyResult, toast, confirm, openInWorkshop,openLibrary } = useApp()
  if (!selected) return null
  const close = onClose
  if (selected.kind === 'chapter') {
    const ch = chapterOf(world, selected.id); if (!ch) return null
    const s = seriesOf(world, ch.seriesId) || {}
    const st = chapterStatusMap[ch.id] || 'active'
    const tl = seriesTimeline(world, ch.seriesId)
    const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === ch.id) : null
    const pov = charOf(world, ch.povCharacterId)
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, `第 ${(Number(ch.order) || 0) + 1} 章`), s.affectsWorld ? h('span', { className: 'wl-badge is-gold' }, '影响世界') : null, h(ChapterStatusBadge, { status: st }), h('span', { className: 'wl-badge' }, s.title || '系列')),
          h('h3', { className: 'wl-detail-title' }, `《${ch.title}》`)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      ch.summary ? h('div', { className: 'wl-detail-text' }, ch.summary) : null,
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '故事时间'), ch.time && ch.time.label ? ch.time.label : (ct && ct.source === 'fuzzy' ? '模糊顺延' : (ct ? `${ct.from}–${ct.to} ${tl.unit}` : '未设定'))),
        ct && ct.source !== 'fuzzy' ? h('div', null, h('b', null, '时间坐标'), `${ct.from}–${ct.to} ${tl.unit} · ${T.reliability[ct.reliability] || ''}${ct.reliability === 'unreliable' ? ' · 记忆/叙述可能错乱' : ''}`) : null,
        ch.time && ch.time.note ? h('div', null, h('b', null, '时间备注'), ch.time.note) : null,
        h('div', null, h('b', null, '视角 / 地点'), `${pov ? pov.name : '未设置'}${ch.regionId ? ` · ${regionLabel(world, ch.regionId)}` : ''}${ch.layerId ? ` · ${layerName(world, ch.layerId)}` : ''}`),
        ch.worldAt !== null && ch.worldAt !== undefined ? h('div', null, h('b', null, '世界纪年锚点'), `${formatTimeNumber(ch.worldAt, world.time.unit)}（用于角色/区域状态跳转）`) : null,
        (ch.linkedInspirationIds || []).length ? h('div', null, h('b', null, '关联灵感'), `${ch.linkedInspirationIds.length} 条 · 选中时在地图上亮起`) : null),
      h('div', { className: 'wl-detail-text wl-detail-excerpt' }, excerpt(ch.content, 260) || '（本章还没有正文。打开编辑器写第一段吧。）'),
      (ch.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list' }, ch.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => onPick('inspiration', id), title: '在地图上选中这条灵感' }, i.title) : null })) : null,
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openInWorkshop('chapter', ch.id) }, '编辑章节'),
        h(Btn, { size: 'sm', icon: 'book', onClick: () => openInWorkshop('chapter', ch.id) }, '在工坊阅读'),
        ch.regionId ? h(Btn, { size: 'sm', icon: 'target', onClick: () => focusRegion(ch.regionId) }, '聚焦地点') : null,
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'people', onClick: () => { setStageMode('people'); if (ch.povCharacterId) onPick('character', ch.povCharacterId) } }, '看人物')))
  }
  if (selected.kind === 'character') {
    const c = stateAt.characters[selected.id] || charOf(world, selected.id); if (!c) return null
    const base = charOf(world, selected.id) || c
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '人物'), h('span', { className: 'wl-chip', style: { '--chip-color': c.lifeStatus === 'dead' ? '#8796a8' : c.lifeStatus === 'alive' ? '#3d9a8b' : '#d99a2b' } }, h('span', { className: 'wl-chip-dot' }), T.life[c.lifeStatus] || c.lifeStatus)),
          h('h3', { className: 'wl-detail-title' }, base.name, base.alias ? h('span', { className: 'wl-muted wl-small', style: { fontWeight: 400 } }, ` · ${base.alias}`) : null)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      c.lifeStatus === 'dead' && c.ageAtDeath !== null ? h('div', { className: 'wl-detail-text' }, `在 ${formatTimeNumber(t, world.time.unit)} 时已故，享年 ${c.ageAtDeath} 岁。`) : null,
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '身份'), [base.title, base.faction].filter(Boolean).join(' · ') || '—'),
        h('div', null, h('b', null, '此刻'), `${regionLabel(world, c.regionId)}${c.age !== null && c.lifeStatus !== 'dead' ? ` · ${c.age} 岁` : ''}${c.born ? '' : ' · 尚未出生'}`),
        base.tags && base.tags.length ? h('div', null, h('b', null, '标签'), base.tags.join('、')) : null,
        base.notes ? h('div', null, h('b', null, '备注'), excerpt(base.notes, 90)) : null),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'people', onClick: () => { setStageMode('people'); onPick('character', selected.id) } }, '查看人物关系网'),
        h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('character', { item: base }) }, '编辑')))
  }
  if (selected.kind === 'region') {
    const r = regionOf(world, selected.id); if (!r) return null
    const rs = stateAt.regionStates[r.id]
    const sub = subtreeIds(world.regions, r.id)
    const inspCount = world.inspirations.filter((i) => sub.has(i.regionId)).length
    const chCount = world.chapters.filter((c) => sub.has(c.regionId)).length
    const loreCount = world.lore.filter((l) => l.mapVisible && sub.has(l.regionId)).length
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('div', { className: 'wl-detail-titles' },
          h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]), h('span', { className: 'wl-badge', style: { color: (layerOf(world, r.layerId) || {}).color || undefined } }, layerName(world, r.layerId)), r.overlay && r.kind === 'nature' ? h('span', { className: 'wl-badge' }, '叠层') : null),
          h('h3', { className: 'wl-detail-title' }, r.name)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '上级'), r.parentId ? regionLabel(world, r.parentId) : '无（顶级）'),
        h('div', null, h('b', null, '包含'), `灵感 ${inspCount} 条 · 章节 ${chCount} 个 · 设定钉点 ${loreCount} 个 · 人物 ${Object.values(stateAt.characters).filter((c) => c.born && sub.has(c.regionId)).length} 位`),
        rs && rs.control ? h('div', null, h('b', null, '此刻状态'), h('span', { className: 'wl-chip', style: { '--chip-color': 'var(--wl-accent)' } }, h('span', { className: 'wl-chip-dot' }), rs.control), rs.note ? ` ${rs.note}` : '') : null,
        r.notes ? h('div', null, h('b', null, '说明'), r.notes) : null),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('region', { item: r }) }, '编辑区域'),
        h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('region', { preset: { parentId: r.id, layerId: r.layerId, x: clamp(r.x + 50, 40, 1560), y: clamp(r.y + 40, 40, 960) } }) }, '新增子区域'),
        h(Btn, { size: 'sm', icon: 'route', onClick: () => openModal('route', { preset: { fromRegionId: r.id } }) }, '修一条路'),
        h(Btn, { size: 'sm', icon: 'target', onClick: () => focusRegion(r.id) }, '聚焦')))
  }
  if (selected.kind === 'lore') {
    const l = world.lore.find((x) => x.id === selected.id); if (!l) return null
    const meta = T.loreCategoryMeta[l.category] || T.loreCategoryMeta.其他
    const linkedChapters = world.chapters.filter((c) => (c.linkedInspirationIds || []).some((id) => (l.linkedInspirationIds || []).includes(id)))
    const hide = async () => { try { const res = await api('lore.save', { worldId: world.id, item: { id: l.id, mapVisible: false } }); applyResult(res); close(); toast('已从地图隐藏；在工坊里仍可编辑这条设定', 'success') } catch (err) { toast(err.message, 'error') } }
    const remove = () => confirm({ title: `删除世界设定「${l.title}」？`, message: '这条设定会从设定列表与地图上移除，可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除设定', onConfirm: async () => { try { const res = await api('lore.delete', { worldId: world.id, id: l.id }); applyResult(res); close(); toast('设定已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('span', { className: 'wl-lore-badge', style: { '--lore-color': meta.color } }, meta.short),
        h('div', { className: 'wl-detail-titles' }, h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '世界设定'), h('span', { className: 'wl-badge', style: { color: meta.color } }, l.category), l.mapVisible ? h('span', { className: 'wl-badge is-gold' }, '地图钉点') : null), h('h3', { className: 'wl-detail-title' }, l.title)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-detail-text wl-detail-excerpt' }, excerpt(l.content, 220) || '（还没有内容）'),
      h('div', { className: 'wl-detail-meta' },
        h('div', null, h('b', null, '位于'), `${l.regionId ? regionLabel(world, l.regionId) : '未指定区域'} · ${layerName(world, l.layerId || (l.regionId ? regionOf(world, l.regionId)?.layerId : ''))}`),
        (linkedChapters.length) ? h('div', null, h('b', null, '出现章节'), linkedChapters.map((c) => c.title).join('、')) : null,
        (l.linkedInspirationIds || []).length ? h('div', null, h('b', null, '依据灵感'), `${l.linkedInspirationIds.length} 条`) : null),
      (l.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list' }, l.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => onPick('inspiration', id) }, i.title) : null })) : null,
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('lore', { item: l, preset: { regionId: l.regionId, layerId: l.layerId, mapVisible: true } }) }, '编辑设定'),
        h(Btn, { size: 'sm', icon: 'book', onClick: () => openInWorkshop('lore', l.id) }, '打开设定集'),
        l.mapVisible ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'eye', onClick: hide }, '从地图隐藏') : null,
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除')))
  }
  if (selected.kind === 'route') {
    const rt = routeOf(world, selected.id); if (!rt) return null
    const meta = T.routeKinds[rt.kind] || T.routeKinds.other
    const remove = () => confirm({ title: `删除「${rt.name}」？`, message: '这条连接会从地图与道路列表里移除，端点区域本身不受影响。', danger: true, confirmLabel: '删除道路', onConfirm: async () => { try { const res = await api('route.delete', { worldId: world.id, id: rt.id }); applyResult(res); close(); toast('道路已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
    return h('div', { className: 'wl-detail wl-detail-rich' },
      h('div', { className: 'wl-detail-head' },
        h('span', { className: 'wl-route-badge', style: { '--route-color': meta.color } }, h(Icon, { name: 'route', size: 15 })),
        h('div', { className: 'wl-detail-titles' }, h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '道路 / 连接'), h('span', { className: 'wl-badge', style: { color: meta.color } }, meta.label)), h('h3', { className: 'wl-detail-title' }, rt.name)),
        h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
      h('div', { className: 'wl-route-endpoints' },
        h('button', { type: 'button', className: 'wl-route-end', onClick: () => onPick('region', rt.fromRegionId) }, h(Icon, { name: 'map', size: 13 }), regionLabel(world, rt.fromRegionId)),
        h(Icon, { name: 'arrowRight', size: 15 }),
        h('button', { type: 'button', className: 'wl-route-end', onClick: () => onPick('region', rt.toRegionId) }, h(Icon, { name: 'map', size: 13 }), regionLabel(world, rt.toRegionId))),
      rt.condition ? h('div', { className: 'wl-route-condition' }, h('b', null, '通行条件'), h('span', null, rt.condition)) : h('div', { className: 'wl-detail-text wl-muted' }, '没有设置特殊通行条件：两端之间默认可以来往。'),
      rt.notes ? h('div', { className: 'wl-detail-text' }, rt.notes) : null,
      h('div', { className: 'wl-detail-meta' }, h('div', null, h('b', null, '层级'), `${layerName(world, regionOf(world, rt.fromRegionId)?.layerId)} ↔ ${layerName(world, regionOf(world, rt.toRegionId)?.layerId)}`)),
      h('div', { className: 'wl-detail-actions' },
        h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('route', { item: rt }) }, '编辑道路'),
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除')))
  }
  const insp = inspOf(world, selected.id); if (!insp) return null
  const meta = typeMetaFor(insp.type, world)
  const rank = analysis && analysis.ranking ? analysis.ranking[insp.id] : null
  const toggleAnchor = async () => { try { const res = await api('inspiration.save', { worldId: world.id, item: { id: insp.id, anchor: !insp.anchor } }); applyResult(res); toast(!insp.anchor ? '已设为主灵感，锚定台同步更新' : '已取消主灵感', 'success') } catch (err) { toast(err.message, 'error') } }
  const remove = () => confirm({ title: `删除灵感「${insp.title}」？`, message: '这条灵感会从灵感库、地图和所有关联里移除；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除灵感', onConfirm: async () => { try { const res = await api('inspiration.delete', { worldId: world.id, id: insp.id }); applyResult(res); close(); toast('灵感已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  const linkedChapters = world.chapters.filter((c) => (c.linkedInspirationIds || []).includes(insp.id))
  return h('div', { className: 'wl-detail wl-detail-rich' },
    h('div', { className: 'wl-detail-head' },
      h('span', { className: 'wl-type-badge', style: { '--type-color': meta.color } }, meta.short),
      h('div', { className: 'wl-detail-titles' },
        h('div', { className: 'wl-detail-kicker' }, h('span', null, insp.type), rank ? h('span', { className: 'wl-tier-badge', style: { '--tier-color': T.tiers[rank.tier].color } }, T.tiers[rank.tier].label) : null, insp.anchor ? h('span', { className: 'wl-badge is-gold' }, '★ 主灵感') : null, insp.processedText ? h('span', { className: 'wl-badge' }, '已加工') : null, insp.status === 'draft' ? h('span', { className: 'wl-badge' }, '草稿箱') : null),
        h('h3', { className: 'wl-detail-title' }, insp.title)),
      h(IconBtn, { icon: 'close', label: '关闭详情', onClick: close })),
    h('div', { className: 'wl-detail-text wl-detail-excerpt' }, rawText(insp) || '（还没有描述）'),
    h('div', { className: 'wl-detail-meta' },
      h('div', null, h('b', null, '归属'), `${insp.regionId ? regionLabel(world, insp.regionId) : '未归属'} · ${layerName(world, insp.layerId || (insp.regionId ? regionOf(world, insp.regionId)?.layerId : ''))}`),
      (insp.time && (insp.time.from !== null || insp.time.to !== null)) ? h('div', null, h('b', null, '世界时间窗'), `${insp.time.from === null ? '最早' : formatTimeNumber(insp.time.from, world.time.unit)} – ${insp.time.to === null ? '至今' : formatTimeNumber(insp.time.to, world.time.unit)}`) : null,
      insp.tags && insp.tags.length ? h('div', null, h('b', null, '标签'), insp.tags.join('、')) : null,
      linkedChapters.length ? h('div', null, h('b', null, '出现章节'), linkedChapters.map((c) => c.title).join('、')) : null,
      insp.reconcileNotes && insp.reconcileNotes.length ? h('div', null, h('b', null, '调和注记'), insp.reconcileNotes.map((n) => n.text).join(' ')) : null),
    h('div', { className: 'wl-detail-actions' },
      h(Btn,{size:'sm',onClick:()=>openLibrary(insp.id)},'查看原件'),
      h(Btn, { size: 'sm', variant: 'primary', icon: 'edit', onClick: () => openModal('inspiration', { item: insp }) }, '编辑灵感'),
      h(Btn, { size: 'sm', variant: insp.anchor ? 'ghost' : 'soft', icon: 'star', onClick: toggleAnchor }, insp.anchor ? '取消主灵感' : '设为主灵感'),
      h(Btn, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: remove }, '删除'),
      (insp.links || []).filter((l) => l.kind === 'conflict').length ? h(Btn, { size: 'sm', icon: 'alert', onClick: () => openModal('reconcile', { conflictKey: `pair:${[insp.id, insp.links.find((l) => l.kind === 'conflict').targetId].sort().join(':')}` }) }, '去圆设定') : null))
}

/* ------------------------------------------------------------------ */
/* People view (radial relationship graph)                             */
/* ------------------------------------------------------------------ */

function PeopleView({ stateAt, t, selectedCharId, onSelectChar, openModal, timeLabel }) {
  const { world, openModal: open } = useApp()
  const [query, setQuery] = useState('')
  const chars = world.characters.map((c) => stateAt.characters[c.id] || { ...c, born: true, age: null, lifeStatus: c.lifeStatus || 'alive' })
  const filtered = chars.filter((c) => !query.trim() || `${c.name} ${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${(c.tags || []).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))
  const activeId = (selectedCharId && stateAt.characters[selectedCharId]) ? selectedCharId : ((chars.find((c) => c.born) || chars[0]) || {}).id
  const active = activeId ? stateAt.characters[activeId] : null
  const base = active ? (charOf(world, activeId) || active) : null
  const related = active ? stateAt.relations.filter((r) => r.from === activeId || r.to === activeId) : []
  const neighborIds = [...new Set(related.map((r) => (r.from === activeId ? r.to : r.from)))]
  const sidebar = h('div', { className: 'wl-stage-side' },
    h('div', { className: 'wl-side-block' },
      h('div', { className: 'wl-side-title' }, h('span', null, '人物'), h('span', { className: 'wl-layer-count' }, `${chars.length} 位`)),
      h('div', { className: 'wl-searchbox', style: { minWidth: 0, flex: '1 1 100%' } }, h(Icon, { name: 'search', size: 13 }), h('input', { value: query, placeholder: '搜姓名、身份、势力…', onChange: (e) => setQuery(e.target.value), 'aria-label': '搜索人物' })),
      h('div', { className: 'wl-col', style: { gap: 2 } }, filtered.length === 0 ? h(InlineEmpty, null, '没有匹配的人物。') : filtered.map((c) => h('button', {
        key: c.id, type: 'button', className: cls('wl-people-side-item', c.id === activeId && 'is-active'), onClick: () => onSelectChar(c.id),
      },
        h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', c.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(c), width: 26, height: 26, fontSize: 11 } }, (c.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: c, size: 15 })),
        h('div', { className: 'wl-people-side-copy' },
          h('div', { className: 'wl-people-side-name' }, c.name),
          h('div', { className: 'wl-people-side-sub' }, !c.born ? '尚未出生' : `${T.life[c.lifeStatus]}${c.lifeStatus === 'dead' && c.ageAtDeath !== null ? ` · 享年${c.ageAtDeath}` : c.age !== null ? ` · ${c.age}岁` : ''} · ${regionLabel(world, c.regionId)}`))))),
      h('div', { style: { marginTop: 4 } }, h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('character', {}) }, '新建角色'))),
    h('div', { className: 'wl-side-block' },
      h('div', { className: 'wl-side-title' }, '操作提示'),
      h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6 } }, '选中人物后拖动下方时间轴：年龄、生死、所在区域、人物关系网都会随本地状态机即时变化。若时间轴切到某个系列，人物状态会按当前章节的世界纪年锚点跳转。')))
  if (!chars.length) {
    return h(React.Fragment, null, sidebar,
      h('div', { className: 'wl-graph-wrap' },
        h('div', { className: 'wl-graph-empty', style: { inset: 0 } },
          h(EmptyState, { icon: 'people', title: '还没有人物', desc: '先建一个角色，再把关系连起来；章节里的事件会改变他们的状态。', action: h(Btn, { variant: 'primary', icon: 'plus', onClick: () => openModal('character', {}) }, '新建角色') }))))
  }
  if (!active) {
    return h(React.Fragment, null, sidebar, h('div', { className: 'wl-graph-wrap' }, h('div', { className: 'wl-graph-empty', style: { inset: 0 } }, h(EmptyState, { icon: 'people', title: '没有选中的人物', desc: '从左侧选择一位人物。' }))))
  }
  const W = 920; const H = 600; const cx = W / 2; const cy = H / 2 + 10
  const M = neighborIds.length
  const rx = M <= 2 ? 250 : 330; const ry = M <= 2 ? 185 : 225
  const pos = new Map()
  neighborIds.forEach((id, i) => {
    let angle = -Math.PI / 2 + (i * Math.PI * 2) / Math.max(M, 1)
    if (M === 2) angle = i === 0 ? -Math.PI / 2 : Math.PI / 2
    pos.set(id, { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry })
  })
  const edges = related.map((r, idx) => {
    const otherId = r.from === activeId ? r.to : r.from
    const p = pos.get(otherId) || { x: cx, y: cy + 80 }
    const dx = p.x - cx; const dy = p.y - cy; const len = Math.hypot(dx, dy) || 1
    const ux = dx / len; const uy = dy / len
    const same = related.filter((x) => (x.from === activeId ? x.to : x.from) === otherId)
    const dup = same.indexOf(r); const offset = (dup - (same.length - 1) / 2) * 16
    const p1 = { x: cx + ux * 35 - uy * offset, y: cy + uy * 35 + ux * offset }
    const p2 = { x: p.x - ux * 38 - uy * offset, y: p.y - uy * 38 + ux * offset }
    const lx = p1.x + (p2.x - p1.x) * 0.52 - uy * 7; const ly = p1.y + (p2.y - p1.y) * 0.52 + ux * 7
    const kind = T.relationKinds[r.kind] || T.relationKinds.other
    return { r, otherId, p1, p2, lx, ly, color: kind.color, kind }
  })
  const nodeColor = (id) => { const c = stateAt.characters[id] || charOf(world, id) || {}; return charColor(c) }
  const ageText = (c) => !c.born ? '尚未出生' : c.lifeStatus === 'dead' && c.ageAtDeath !== null ? `已故 · 享年 ${c.ageAtDeath} 岁` : `${T.life[c.lifeStatus]}${c.age !== null ? ` · ${c.age} 岁` : ''}`
  const graph = h('div', { className: 'wl-graph-wrap' },
    h('div', { className: 'wl-people-head' },
      h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', active.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(base) } }, (active.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: base, size: 19 })),
      h('div', { className: 'wl-people-head-main' },
        h('div', { className: 'wl-people-name' }, active.name, base.alias ? h('span', { className: 'wl-muted wl-small', style: { fontWeight: 400 } }, `· ${base.alias}`) : null,
          h('span', { className: 'wl-chip', style: { '--chip-color': active.lifeStatus === 'dead' ? '#8796a8' : active.lifeStatus === 'alive' ? '#3d9a8b' : '#d99a2b' } }, h('span', { className: 'wl-chip-dot' }), ageText(active)),
          active.born && active.regionId ? h(Chip, { color: '#5e93c9' }, regionLabel(world, active.regionId)) : null),
        h('div', { className: 'wl-people-sub' },
          h('span', null, [base.title, base.faction, base.alignment].filter(Boolean).join(' · ') || '还没有身份设定'),
          base.tags && base.tags.length ? h('span', { className: 'wl-dim' }, `标签：${base.tags.join('、')}`) : null),
        (base.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list', style: { marginTop: 6 } },
          h('span', { className: 'wl-tiny wl-dim', style: { alignSelf: 'center' } }, '关联灵感：'),
          base.linkedInspirationIds.map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => openModal('inspiration', { item: i }) }, i.title) : null })) : null),
      h('div', { className: 'wl-people-head-actions' },
        h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('character', { item: base }) }, '编辑角色'),
        h(Btn, { size: 'sm', icon: 'plus', onClick: () => openModal('relation', { fromId: activeId }) }, '添加关系'),
        h(Btn, { size: 'sm', variant: 'ghost', icon: 'link', onClick: () => openModal('relations', { charId: activeId }) }, '管理关系'))),
    !active.born
      ? h('div', { className: 'wl-graph-empty' }, h(EmptyState, { icon: 'clock', title: '此刻尚未出生', desc: `把下方时间轴拉到 ${base.birth ?? '出生'} ${world.time.unit} 之后，就能看到 ${active.name} 的状态与关系网。`, compact: true }))
      : h(React.Fragment, null,
        h('svg', { className: 'wl-graph-svg', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': `${active.name} 的人物关系网` },
          h('rect', { x: 0, y: 0, width: W, height: H, fill: 'var(--wl-surface2)' }),
          edges.map((e, i) => h('line', { key: `line-${i}`, x1: e.p1.x, y1: e.p1.y, x2: e.p2.x, y2: e.p2.y, stroke: e.color, strokeWidth: 2, strokeOpacity: 0.72, strokeDasharray: e.r.kind === 'enemy' || e.r.kind === 'rival' ? '6 5' : undefined, strokeLinecap: 'round' })),
          edges.map((e, i) => h('text', { key: `label-${i}`, x: e.lx, y: e.ly, textAnchor: 'middle', fontSize: 11, fontWeight: 600, fill: e.color, paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round', pointerEvents: 'none' }, excerpt(e.r.label || e.kind.label, 12))),
          neighborIds.map((id) => {
            const c = stateAt.characters[id]; const p = pos.get(id); if (!c || !p) return null
            const isDead = c.lifeStatus === 'dead'; const color = nodeColor(id)
            return h('g', { key: id, transform: `translate(${p.x} ${p.y})`, style: { cursor: 'pointer', opacity: isDead ? 0.72 : 1 }, onClick: () => onSelectChar(id) },
              h('title', null, `点击查看 ${c.name} 的关系网`),
              h('circle', { r: 27, fill: color, stroke: '#fff', strokeWidth: 2, strokeDasharray: isDead ? '4 3' : undefined }),
              isDead ? h('path', { d: 'M-7 -7 L7 7 M7 -7 L-7 7', stroke: '#fff', strokeWidth: 2.2, strokeLinecap: 'round' }) : h('text', { y: 5.5, textAnchor: 'middle', fontSize: 18, fontWeight: 700, fill: '#fff' }, (c.name || '?').slice(0, 1)),
              (() => { const acc = resolveAccessory(world, c); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 13, y: -40, size: 20 }) : null })(),
              h('text', { y: 43, textAnchor: 'middle', fontSize: 12.5, fontWeight: 650, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, c.name),
              h('text', { y: 59, textAnchor: 'middle', fontSize: 10.5, fill: 'var(--wl-muted)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, excerpt(`${ageText(c)} · ${regionLabel(world, c.regionId)}`, 18)))
          }),
          h('g', { transform: `translate(${cx} ${cy})` },
            h('circle', { r: 36, fill: 'none', stroke: 'var(--wl-accent)', strokeWidth: 2, opacity: 0.5 }),
            h('circle', { r: 31, fill: charColor(base), stroke: 'var(--wl-accent)', strokeWidth: 3 }),
            active.lifeStatus === 'dead' ? h('path', { d: 'M-8 -8 L8 8 M8 -8 L-8 8', stroke: '#fff', strokeWidth: 2.6, strokeLinecap: 'round' }) : h('text', { y: 6.5, textAnchor: 'middle', fontSize: 21, fontWeight: 700, fill: '#fff' }, (active.name || '?').slice(0, 1)),
            (() => { const acc = resolveAccessory(world, base); return acc ? h(SvgIconTile, { key: 'acc', world, iconId: acc, x: 16, y: -48, size: 24 }) : null })(),
            h('text', { y: 52, textAnchor: 'middle', fontSize: 14.5, fontWeight: 700, fill: 'var(--wl-text)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, active.name),
            h('text', { y: 69, textAnchor: 'middle', fontSize: 11, fill: 'var(--wl-muted)', paintOrder: 'stroke', stroke: 'var(--wl-surface2)', strokeWidth: 4, strokeLinejoin: 'round' }, `${ageText(active)} · ${regionLabel(world, active.regionId)}`)),
          M === 0 ? h('text', { x: cx, y: cy + 150, textAnchor: 'middle', fontSize: 12.5, fill: 'var(--wl-muted)' }, '此刻还没有任何人际关系') : null),
        M === 0 ? h('div', { className: 'wl-graph-empty' }, h(EmptyState, { icon: 'link', title: '还没有关系', desc: '给这个人物加一条关系；关系会随事件与时间轴变化。', compact: true, action: h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('relation', { fromId: activeId }) }, '添加第一条关系') })) : null,
        h('div', { className: 'wl-graph-legend' },
          h('span', null, h(Icon, { name: 'clock', size: 11 }), timeLabel || `时间点 ${t} ${world.time.unit}`),
          Object.entries(T.relationKinds).map(([k, v]) => h('span', { key: k }, h('span', { className: 'wl-dot', style: { background: v.color } }), v.label)),
          h('span', { className: 'wl-dim' }, '虚线 = 敌对 / 对手')))
  )
  return h(React.Fragment, null, sidebar, graph)
}

/* ------------------------------------------------------------------ */
/* Stage page                                                          */
/* ------------------------------------------------------------------ */

function StagePage() {
  const app = useApp()
  const { world, analysis, applyResult, toast, openModal, stageMode, setStageMode, confirm, setStageRequest, openInWorkshop } = app
  const prefs = loadPrefs()
  const stageMemory=loomLibraryState(world.id)
  const [selected,setSelected]=useState(()=>app.stageRequest?null:stageMemory.selected||null)
  const [pin,Pin]=useState(null),[hideSide,HideSide]=useState(false)
  const [returnChapterId,setReturnChapterId]=useState(null)
  const [selectedSeriesId, setSelectedSeriesId] = useState(null)
  const [activeLayerId, setActiveLayerIdState] = useState(() => {
    const saved = prefs.stageLayer
    if (saved === 'all' || (saved && (world.layers || []).some((l) => l.id === saved))) return saved
    return 'all'
  })
  const worldRange = timeRange(world, null)
  const [t, setT] = useState(() => clamp(numOrNull(world.time && world.time.now) ?? worldRange.min, worldRange.min, worldRange.max))
  const [view,setView]=useState(()=>app.stageRequest?{k:1,x:0,y:0}:stageMemory.view||{k:1,x:0,y:0})
  useEffect(()=>{if(!pin&&!app.stageRequest)Object.assign(stageMemory,{selected,view})},[selected,view,pin,app.stageRequest])
  const [layers, setLayers] = useState(() => {
    const base = { types: Object.fromEntries(typeListFor(world).map((tp) => [tp, true])), chapters: true, characters: true, lore: true, routes: true }
    const saved = prefs.stageFilters && typeof prefs.stageFilters === 'object' ? prefs.stageFilters : null
    if (saved) {
      for (const k of ['chapters', 'characters', 'lore', 'routes']) if (typeof saved[k] === 'boolean') base[k] = saved[k]
      if (saved.types && typeof saved.types === 'object') {
        for (const tp of Object.keys(base.types)) if (typeof saved.types[tp] === 'boolean') base.types[tp] = saved.types[tp]
        for (const [tp, v] of Object.entries(saved.types)) if (!(tp in base.types) && typeof v === 'boolean') base.types[tp] = v
      }
    }
    return base
  })
  const [openSections, setOpenSections] = useState(() => ({ ...STAGE_DEFAULT_SECTIONS, ...(prefs.stageSections || {}) }))
  const [collapsedRegions, setCollapsedRegions] = useState(() => new Set(prefs.stageCollapsedRegions || []))
  const [collapsedSeries, setCollapsedSeries] = useState(() => new Set(prefs.stageCollapsedSeries || []))
  const [tool,Tool]=useState('pan'),[overlap,chooseAt]=useState(null)
  const [compass,Compass]=useState(prefs.mapCompass!==false)
  const [expanded,Expand]=useState(false),stageRef=useRef(null)
  const toggleFull=async()=>{
    const root=stageRef.current?.closest('.wl-root')
    if(!root)return
    if(expanded){
      Expand(false)
      if(document.fullscreenElement===root)await document.exitFullscreen().catch(()=>{})
      return
    }
    Expand(true)
    // Embedded hosts may disallow the native API. Keep the maximized workspace in that case.
    try{if(!document.fullscreenElement&&root.requestFullscreen)await root.requestFullscreen()}catch{}
  }
  useEffect(()=>{
    if(!expanded)return
    const root=stageRef.current.closest('.wl-root')
    root.classList.add('loom-map-expanded')
    const change=()=>{if(document.fullscreenElement!==root)Expand(false)}
    const escape=e=>{if(e.key==='Escape'&&!root.querySelector('[role="dialog"]')){
      if(root.querySelector('.loom-pick-list'))chooseAt(null)
      else Expand(false)
    }}
    document.addEventListener('fullscreenchange',change)
    document.addEventListener('keydown',escape)
    return()=>{
      root.classList.remove('loom-map-expanded')
      document.removeEventListener('fullscreenchange',change)
      document.removeEventListener('keydown',escape)
      if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
    }
  },[expanded])
  useEffect(()=>{if(stageMode!=='map'){Expand(false);chooseAt(null)}},[stageMode])


  const [layoutEdit, setLayoutEdit] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [multiSelect, setMultiSelect] = useState(false)
  const [pickedIds, setPickedIds] = useState([])
  const [granularity, setGranularity] = useState(() => (prefs.stageGranularity === 'events' ? 'events' : 'years'))
  const [eventBucket, setEventBucket] = useState('all')
  const [eventCursor, setEventCursor] = useState(0)
  const [stageQuery, setStageQuery] = useState('')
  const [charQuery, setCharQuery] = useState('')
  const [regionFocusId, setRegionFocusId] = useState(null)
  const applyStageFilters = (next) => {
    setLayers(next)
    savePrefs({ stageFilters: { types: { ...next.types }, chapters: next.chapters !== false, characters: next.characters !== false, lore: next.lore !== false, routes: next.routes !== false } })
  }

  const activeSeries = selectedSeriesId ? seriesOf(world, selectedSeriesId) : null
  const seriesTl = activeSeries ? seriesTimeline(world, activeSeries.id) : null
  const scopeEvents = useMemo(() => {
    if (!selectedSeriesId) return world.events || []
    const chSeries = new Map((world.chapters || []).map((c) => [c.id, c.seriesId]))
    return (world.events || []).filter((e) => e.seriesId === selectedSeriesId || (e.chapterId && chSeries.get(e.chapterId) === selectedSeriesId))
  }, [world.events, world.chapters, selectedSeriesId])
  const scopeEventBuckets = useMemo(() => eventBucketsOf(scopeEvents), [scopeEvents])
  const eventsMode = granularity === 'events'
  const allEvents = useMemo(() => scopeEventBuckets.flatMap(b=>b.events), [scopeEventBuckets])
  const activeBucketObj = useMemo(() => {
    if(!eventsMode || !allEvents.length)return null
    if(eventBucket==='all')return {bucket:'all',events:allEvents,count:allEvents.length}
    return scopeEventBuckets.find(b=>b.bucket===eventBucket)||null
  },[eventsMode,eventBucket,scopeEventBuckets,allEvents])
  const range = seriesTl ? { min: seriesTl.min, max: seriesTl.max, unit: seriesTl.unit } : { min: worldRange.min, max: worldRange.max, unit: worldRange.unit }
  const worldTimeUnit = (world.time && world.time.unit) || '年'
  const activeChapterPoint = seriesTl ? (seriesTl.chapterTimes.find((c) => t >= c.from && t <= c.to) || [...seriesTl.chapterTimes].reverse().find((c) => t >= c.from) || null) : null
  const stateT = (() => {
    if(activeBucketObj)return eventBucketOf(activeBucketObj.events[clamp(eventCursor-1,0,activeBucketObj.count-1)])
    if (!seriesTl) return t
    if (activeChapterPoint && activeChapterPoint.chapter && activeChapterPoint.chapter.worldAt !== null && activeChapterPoint.chapter.worldAt !== undefined) return Number(activeChapterPoint.chapter.worldAt)
    const unitMatches = (activeSeries.timeline && activeSeries.timeline.unit || worldTimeUnit) === worldTimeUnit
    return unitMatches ? t : (numOrNull(world.time && world.time.now) ?? worldRange.min)
  })()
  const eventCut = useMemo(() => {
    if (!eventsMode || !activeBucketObj) return null
    const ev = eventCursor > 0 ? activeBucketObj.events[Math.min(eventCursor, activeBucketObj.events.length) - 1] : null
    return { bucket: stateT, seqLimit: ev ? eventSeqOf(ev, world.events.indexOf(ev)) : -1 }
  }, [eventsMode, activeBucketObj, eventCursor, stateT, world])
  const stateAt = useMemo(() => clientStateAt(world, stateT, eventCut ? { eventCut } : {}), [world, stateT, eventsMode, activeBucketObj, eventCut])
  useEffect(() => {
    setT((prev) => clamp(prev, range.min, range.max))
  }, [range.min, range.max, selectedSeriesId, world.id])
  useEffect(() => {
    if (!eventsMode) return
    if(eventBucket!=='all'&&!scopeEventBuckets.some(b=>b.bucket===eventBucket))setEventBucket('all')
  }, [eventsMode, scopeEventBuckets, eventBucket])
  // Keep the same event selected through edits, sorting and history operations.
  const lastStep=useRef(null)
  useEffect(()=>{
    const old=lastStep.current
    if(!activeBucketObj){lastStep.current=null;return}
    const list=activeBucketObj.events
    let next=Math.min(eventCursor,list.length)
    if(old?.id && old.bucket===eventBucket && old.index===eventCursor && old.list!==list){
      const index=list.findIndex(e=>e.id===old.id)
      if(index>=0)next=index+1
    }
    lastStep.current={id:list[next-1]?.id,bucket:eventBucket,index:next,list}
    if(next!==eventCursor)setEventCursor(next)
  },[activeBucketObj,eventCursor,eventBucket])

  const activeLayer = activeLayerId === 'all' ? null : layerOf(world, activeLayerId)
  const scopeRegion = activeLayer && activeLayer.scopeRegionId ? regionOf(world, activeLayer.scopeRegionId) : null
  const visibleRegions = activeLayerId === 'all' ? (world.regions || []) : (world.regions || []).filter((r) => regionLayerId(r) === activeLayerId)
  const regionsEff = scopeRegion && !visibleRegions.some((r) => r.id === scopeRegion.id) ? [...visibleRegions, { ...scopeRegion, __scope: true }] : visibleRegions

  const selectedChapter = selected && selected.kind === 'chapter' ? chapterOf(world, selected.id) : null
  const selectedChar = selected && selected.kind === 'character' ? (stateAt.characters[selected.id] || charOf(world, selected.id)) : null
  const selectedRegion = selected && selected.kind === 'region' ? regionOf(world, selected.id) : null
  const selectedInsp = selected && selected.kind === 'inspiration' ? inspOf(world, selected.id) : null
  const selectedLore = selected && selected.kind === 'lore' ? world.lore.find((l) => l.id === selected.id) : null
  const selectedRoute = selected && selected.kind === 'route' ? routeOf(world, selected.id) : null
  const seriesMode = !!selectedSeriesId

  const chapterStatusMap = useMemo(() => {
    const map = {}
    for (const ch of world.chapters || []) {
      if(seriesTl && eventsMode && ch.seriesId!==selectedSeriesId){map[ch.id]='other';continue}
      if (seriesTl && !eventsMode) {
        if (ch.seriesId === selectedSeriesId) { const ct = seriesTl.chapterTimes.find((c) => c.chapterId === ch.id); map[ch.id] = ct ? rangeStatusAt(ct.from, ct.to, t) : 'other' }
        else map[ch.id] = 'other'
      } else {
        if (ch.worldAt === null || ch.worldAt === undefined) map[ch.id] = 'normal'
        else if (stateT < Number(ch.worldAt)) map[ch.id] = 'future'
        else if (stateT > Number(ch.worldAt)) map[ch.id] = 'past'
        else map[ch.id] = 'active'
      }
    }
    return map
  }, [world.chapters, world.chapters.length, seriesTl, selectedSeriesId, t, stateT, eventsMode])

  let highlightInsp = null; let focusCharIds = null; let focusChapterIds = null; let focusRegionIds = null
  if (selectedChapter) {
    highlightInsp = new Set(selectedChapter.linkedInspirationIds || [])
    focusCharIds = new Set(selectedChapter.characterIds || [])
    focusChapterIds = new Set([selectedChapter.id])
    focusRegionIds = selectedChapter.regionId ? subtreeIds(world.regions, selectedChapter.regionId) : null
  } else if (selectedChar) {
    const linked = new Set(selectedChar.linkedInspirationIds || [])
    highlightInsp = linked
    const neighborIds = stateAt.relations.filter((r) => r.from === selectedChar.id || r.to === selectedChar.id).map((r) => (r.from === selectedChar.id ? r.to : r.from))
    focusCharIds = new Set([selectedChar.id, ...neighborIds])
    focusChapterIds = new Set(world.chapters.filter((c) => (c.characterIds || []).includes(selectedChar.id) || (c.linkedInspirationIds || []).some((id) => linked.has(id))).map((c) => c.id))
    focusRegionIds = selectedChar.regionId ? subtreeIds(world.regions, selectedChar.regionId) : null
  } else if (selectedRegion) {
    const sub = subtreeIds(world.regions, selectedRegion.id)
    highlightInsp = new Set(world.inspirations.filter((i) => sub.has(i.regionId)).map((i) => i.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && sub.has(c.regionId)).map((c) => c.id))
    focusChapterIds = new Set(world.chapters.filter((c) => sub.has(c.regionId)).map((c) => c.id))
    focusRegionIds = sub
  } else if (selectedLore) {
    const linked = new Set(selectedLore.linkedInspirationIds || [])
    highlightInsp = linked
    focusRegionIds = selectedLore.regionId ? subtreeIds(world.regions, selectedLore.regionId) : null
    focusChapterIds = new Set(world.chapters.filter((c) => (c.linkedInspirationIds || []).some((id) => linked.has(id)) || (selectedLore.regionId && c.regionId === selectedLore.regionId)).map((c) => c.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && selectedLore.regionId && focusRegionIds && focusRegionIds.has(c.regionId)).map((c) => c.id))
  } else if (selectedRoute) {
    focusRegionIds = new Set([...subtreeIds(world.regions, selectedRoute.fromRegionId), ...subtreeIds(world.regions, selectedRoute.toRegionId)])
    focusChapterIds = new Set(world.chapters.filter((c) => focusRegionIds.has(c.regionId)).map((c) => c.id))
    focusCharIds = new Set(Object.values(stateAt.characters).filter((c) => c.born && focusRegionIds.has(c.regionId)).map((c) => c.id))
    highlightInsp = new Set(world.inspirations.filter((i) => focusRegionIds.has(i.regionId)).map((i) => i.id))
  } else if (selectedInsp) {
    const linked = new Set([selectedInsp.id, ...(selectedInsp.links || []).map((l) => l.targetId), ...world.inspirations.filter((i) => (i.links || []).some((l) => l.targetId === selectedInsp.id)).map((i) => i.id)])
    highlightInsp = linked
    focusChapterIds = new Set(world.chapters.filter((c) => (c.linkedInspirationIds || []).includes(selectedInsp.id)).map((c) => c.id))
    const charIds = new Set(world.characters.filter((c) => (c.linkedInspirationIds || []).includes(selectedInsp.id)).map((c) => c.id))
    for (const c of world.chapters) if ((c.linkedInspirationIds || []).includes(selectedInsp.id)) for (const id of c.characterIds || []) charIds.add(id)
    focusCharIds = charIds
    focusRegionIds = selectedInsp.regionId ? subtreeIds(world.regions, selectedInsp.regionId) : null
  } else if (seriesTl) {
    const started = new Set(seriesTl.chapterTimes.filter((c) => c.from <= t).map((c) => c.chapterId))
    highlightInsp = new Set(world.chapters.filter((c) => started.has(c.id)).flatMap((c) => c.linkedInspirationIds || []))
  }

  const setActiveLayer = (id) => {
    setActiveLayerIdState(id); savePrefs({ stageLayer: id })
    if (!selected) return
    const ent = selected.kind === 'region' ? regionOf(world, selected.id)
      : selected.kind === 'chapter' ? chapterOf(world, selected.id)
        : selected.kind === 'inspiration' ? inspOf(world, selected.id)
          : selected.kind === 'lore' ? world.lore.find((l) => l.id === selected.id)
            : selected.kind === 'character' ? stateAt.characters[selected.id]
              : selectedRoute
    if (id !== 'all' && ent && !onActiveLayer(world, ent, id)) { if (selected.kind === 'character' || selected.kind === 'inspiration' || selected.kind === 'lore' || selected.kind === 'chapter' || selected.kind === 'region') setSelected(null) }
  }

  const selectChapter = (chapterId) => {
    const ch = chapterOf(world, chapterId); if (!ch) return
    setSelected({ kind: 'chapter', id: ch.id }); setMobileOpen(false)
    setGranularity('years'); setEventBucket(null); savePrefs({ stageGranularity: 'years' })
    if (ch.seriesId) {
      const tl = seriesTimeline(world, ch.seriesId)
      setSelectedSeriesId(ch.seriesId)
      if (tl) { const ct = tl.chapterTimes.find((c) => c.chapterId === ch.id); setT(clamp(ct ? ct.from : tl.min, tl.min, tl.max)) }
    }
    const lid = entityLayerId(world, ch)
    if (activeLayerId !== 'all' && lid !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
  }
  const pick = (kind, id) => {
    if (kind === 'chapter') { selectChapter(id); return }
    if (kind === 'region') setRegionFocusId(id)
    if (kind === 'lore' || kind === 'inspiration' || kind === 'character' || kind === 'route') {
      const ent = kind === 'lore' ? world.lore.find((l) => l.id === id) : kind === 'inspiration' ? inspOf(world, id) : kind === 'character' ? (stateAt.characters[id] || charOf(world, id)) : routeOf(world, id)
      if (ent && activeLayerId !== 'all') {
        if (kind === 'route') {
          const a = regionOf(world, ent.fromRegionId); const b = regionOf(world, ent.toRegionId)
          if (a && b && regionLayerId(a) !== activeLayerId && regionLayerId(b) !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
        } else if (!onActiveLayer(world, ent, activeLayerId)) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
      }
    }
    setSelected({ kind, id }); setMobileOpen(false)
  }
  const clearSelection = () => { setSelected(null); setRegionFocusId(null); setMobileOpen(false) }
  const changeTimelineTarget = (seriesId) => {
    setSelectedSeriesId(seriesId || null)
    setGranularity('years'); setEventBucket(null); savePrefs({ stageGranularity: 'years' })
    if (!seriesId) {
      if (selected && selected.kind === 'chapter') setSelected(null)
      const wr = timeRange(world, null); setT((prev) => clamp(prev, wr.min, wr.max))
      return
    }
    const tl = seriesTimeline(world, seriesId)
    if (tl) setT((prev) => clamp(prev, tl.min, tl.max))
    if (selected && selected.kind === 'chapter') { const ch = chapterOf(world, selected.id); if (ch && ch.seriesId !== seriesId) setSelected(null) }
  }
  const zoomBy = (factor) => setView((v) => { const k = clamp(v.k * factor, 0.55, 7); const ratio = k / v.k; const px = 800; const py = 500; return { k, x: px - (px - v.x) * ratio, y: py - (py - v.y) * ratio } })
  const changeGranularity = (g) => {
    const next = g === 'events' ? 'events' : 'years'
    setGranularity(next); savePrefs({ stageGranularity: next })
    if (next === 'events') {
      setEventBucket('all')
      setEventCursor(allEvents.filter(e=>eventBucketOf(e)<=stateT).length)
    } else {
      setT((prev) => clamp(Math.round(seriesTl?prev:stateT), range.min, range.max))
    }
  }
  const changeEventBucket = (bucket) => {
    if(bucket==='all'){
      const current=activeBucketObj?.events[eventCursor-1]
      setEventBucket('all')
      setEventCursor(current?allEvents.indexOf(current)+1:allEvents.filter(e=>eventBucketOf(e)<stateT).length)
      return
    }
    const b = scopeEventBuckets.find((x) => x.bucket === Number(bucket))
    if (!b) return
    setEventBucket(b.bucket); setEventCursor(b.count); savePrefs({ stageEventBucket: b.bucket })
    setT((prev) => clamp(b.bucket, range.min, range.max))
  }
  const reorderTimelineEvents = async (ids) => {
    try {
      const res = await api('event.reorder', { worldId: world.id, ids })
      applyResult(res); toast(res.state?.worlds?.find(w=>w.id===world.id)?.chapters?.some(ch=>ch.timelineReview?.length)?'事件顺序已调整 · 请到故事工坊复核正文（Ctrl+Z 撤回）':'事件顺序已调整（Ctrl+Z 撤回）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const openEventAt = (eventId) => {
    const ev = (world.events || []).find((e) => e.id === eventId); if (!ev) return
    setSelectedSeriesId(null); setGranularity('events'); setEventBucket('all')
    setEventCursor(sortEventsChronologically(world.events).findIndex(e=>e.id===eventId)+1)
    savePrefs({stageGranularity:'events'})
    setT(clamp(eventBucketOf(ev),worldRange.min,worldRange.max));setMobileOpen(false)
  }
  const focusRegion = (id) => {
    const r = regionOf(world, id); if (!r) return
    if (regionLayerId(r) !== activeLayerId && activeLayerId !== 'all') { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) }
    const k = clamp(420 / Math.max(r.rx, 40), 1.2, 4)
    setRegionFocusId(id); setView({ k, x: 800 - r.x * k, y: 500 - r.y * k }); setSelected({ kind: 'region', id }); setMobileOpen(false)
  }
  const moveRegion = async (id, x, y) => {
    try { const res = await api('region.save', { worldId: world.id, item: { id, x: Math.round(x), y: Math.round(y) } }); applyResult(res); toast('区域位置已保存（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') }
  }
  const createChapterInSeries = async (seriesId) => {
    const s = seriesId ? seriesOf(world, seriesId) : (selectedSeriesId ? seriesOf(world, selectedSeriesId) : null)
    if (!s) { openModal('series', {}); toast('先新建一个系列，再在里面写章节。', 'info'); return }
    try {
      const chs = world.chapters.filter((c) => c.seriesId === s.id)
      const order = chs.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
      const res = await api('chapter.save', { worldId: world.id, item: { seriesId: s.id, order, title: `第 ${order + 1} 章`, content: '', summary: '', time: { label: '', from: null, to: null, reliability: 'fuzzy', note: '' } } })
      applyResult(res); toast('已新建章节，正在打开故事工坊', 'success'); openInWorkshop('chapter', res.item.id)
    } catch (err) { toast(err.message, 'error') }
  }
  const toggleSection = (id) => setOpenSections((prev) => { const next = { ...prev, [id]: !prev[id] }; savePrefs({ stageSections: next }); return next })
  const toggleRegionCollapse = (id) => setCollapsedRegions((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); savePrefs({ stageCollapsedRegions: [...next] }); return next })
  const toggleSeriesCollapse = (id) => setCollapsedSeries((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); savePrefs({ stageCollapsedSeries: [...next] }); return next })

  const stageRequest = app.stageRequest
  useEffect(() => {
    if (!stageRequest) return
    const enter = () => { if (stageRequest.characterId) setStageMode('people') }
    enter()
    if (stageRequest.returnChapter) setReturnChapterId(stageRequest.returnChapter)
    if (stageRequest.chapterId) {
      const ch=chapterOf(world,stageRequest.chapterId)
      if (stageRequest.focus && ch?.regionId) focusRegion(ch.regionId)
      selectChapter(stageRequest.chapterId)
    }
    else if (stageRequest.seriesId || stageRequest.storyId) {
      const sid = stageRequest.seriesId || stageRequest.storyId
      if (seriesOf(world, sid)) { changeTimelineTarget(sid); if (!stageRequest.chapterId) setSelected(null) }
    }
    if (stageRequest.t !== undefined && stageRequest.t !== null) setT(Number(stageRequest.t))
    if (stageRequest.characterId) setSelected({ kind: 'character', id: stageRequest.characterId })
    if (stageRequest.regionId && !stageRequest.chapterId && !stageRequest.seriesId && !stageRequest.storyId) { if (stageRequest.focus) focusRegion(stageRequest.regionId); else { const r = regionOf(world, stageRequest.regionId); if (r && activeLayerId !== 'all' && regionLayerId(r) !== activeLayerId) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) } setSelected({ kind: 'region', id: stageRequest.regionId }) } }
    if (stageRequest.loreId) { const l = world.lore.find((x) => x.id === stageRequest.loreId); if (l && activeLayerId !== 'all' && !onActiveLayer(world, l, activeLayerId)) { setActiveLayerIdState('all'); savePrefs({ stageLayer: 'all' }) } setSelected({ kind: 'lore', id: stageRequest.loreId }) }
    if (stageRequest.routeId) { setSelected({ kind: 'route', id: stageRequest.routeId }) }
    if(stageRequest.inspirationId){
      const item=inspOf(world,stageRequest.inspirationId)
      if(item&&regionOf(world,item.regionId)){
        const layer=entityLayerId(world,item)
        setActiveLayerIdState(layerOf(world,layer)?layer:'all')
        setRegionFocusId(null);setMobileOpen(false)
        Pin({id:item.id,nonce:stageRequest.nonce})
        setSelected({kind:'inspiration',id:item.id})
      }else toast('地点已失效，请重新关联','info')
    }
    if (stageRequest.layerId) setActiveLayer(stageRequest.layerId)
    if (setStageRequest) setStageRequest(null)
  }, [stageRequest && stageRequest.nonce])

  const selectedInspIds = (() => {
    if (pickedIds.length) return pickedIds
    if (selectedInsp) return [selectedInsp.id]
    if (selectedChapter) return selectedChapter.linkedInspirationIds || []
    if (selectedLore) return selectedLore.linkedInspirationIds || []
    if (selectedChar) return selectedChar.linkedInspirationIds || []
    if (selectedRegion) { const sub = subtreeIds(world.regions, selectedRegion.id); return world.inspirations.filter((i) => sub.has(i.regionId)).map((i) => i.id) }
    return []
  })()
  const togglePick = (id) => setPickedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const toggleType = (tp) => applyStageFilters({ ...layers, types: { ...layers.types, [tp]: layers.types[tp] === false } })
  const allTypesOn = typeListFor(world).every((tp) => layers.types[tp] !== false)
  const inspCounts = useMemo(() => { const m = {}; for (const i of world.inspirations) if (onActiveLayer(world, i, activeLayerId)) m[i.type] = (m[i.type] || 0) + 1; return m }, [world.inspirations, activeLayerId])
  const inspList = useMemo(() => world.inspirations.filter((i) => layers.types[i.type] !== false && onActiveLayer(world, i, activeLayerId)).slice().sort((a, b) => (Number(!!b.anchor) - Number(!!a.anchor)) || String(a.title).localeCompare(String(b.title), 'zh-CN')), [world.inspirations, layerActiveKey(activeLayerId), layers.types])
  const visibleLore = world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, activeLayerId))
  const visibleRoutes = (world.routes || []).filter((rt) => { if (activeLayerId === 'all') return true; const a = regionOf(world, rt.fromRegionId); const b = regionOf(world, rt.toRegionId); return a && b && (regionLayerId(a) === activeLayerId || regionLayerId(b) === activeLayerId) })
  const visibleChapters = world.chapters.filter((c) => onActiveLayer(world, c, activeLayerId))
  const visibleStoryChars = Object.values(stateAt.characters).filter((c) => c.born && regionOf(world, c.regionId) && onActiveLayer(world, c, activeLayerId))

  const layerCount = (lid) => ({ regions: (world.regions || []).filter((r) => regionLayerId(r) === lid).length, pins: world.lore.filter((l) => l.mapVisible && onActiveLayer(world, l, lid)).length + world.inspirations.filter((i) => onActiveLayer(world, i, lid)).length })
  const regionRows = useMemo(() => {
    const allowed = activeLayerId === 'all' ? world.regions : world.regions.filter((r) => regionLayerId(r) === activeLayerId)
    const allowedIds = new Set((activeLayerId === 'all' ? world.regions : world.regions.filter((r) => regionLayerId(r) === activeLayerId)).map((r) => r.id))
    const children = new Map()
    for (const r of allowed) { const k = r.parentId && allowedIds.has(r.parentId) ? r.parentId : '__root__'; if (!children.has(k)) children.set(k, []); children.get(k).push(r) }
    const out = []
    const walk = (pid, depth) => {
      for (const r of children.get(pid) || []) {
        const kids = children.get(r.id) || []
        const sub = subtreeIds(allowed, r.id)
        const pins = world.inspirations.filter((i) => sub.has(i.regionId)).length + world.chapters.filter((c) => sub.has(c.regionId)).length + world.lore.filter((l) => l.mapVisible && sub.has(l.regionId)).length
        out.push({ r, depth, kids: kids.length, pins, collapsed: collapsedRegions.has(r.id) })
        if (!collapsedRegions.has(r.id)) walk(r.id, depth + 1)
      }
    }
    walk('__root__', 0)
    return out
  }, [world.regions, world.inspirations, world.chapters, world.lore, activeLayerId, collapsedRegions])

  const sec = (id, title, count, body, actions, icon) => h('section', { key: id, className: cls('wl-side-section', openSections[id] ? 'is-open' : 'is-collapsed') },
    h('div', { className: 'wl-side-section-head' },
      h('button', { type: 'button', className: 'wl-side-toggle', 'aria-expanded': !!openSections[id], onClick: () => toggleSection(id), title: openSections[id] ? '折叠' : '展开' },
        h(Icon, { name: openSections[id] ? 'chevronDown' : 'chevronRight', size: 13 }),
        icon ? h(Icon, { name: icon, size: 13, className: 'wl-side-sec-icon' }) : null,
        h('span', { className: 'wl-side-section-title' }, title),
        count !== undefined && count !== null ? h('span', { className: 'wl-side-section-count' }, count) : null),
      actions ? h('div', { className: 'wl-side-section-actions' }, Array.isArray(actions) ? actions.map((a, i) => h(React.Fragment, { key: i }, a)) : actions) : null),
    openSections[id] ? h('div', { className: 'wl-side-section-body' }, body) : null)
  const plusAct = (title, onClick) => h('button', { type: 'button', className: 'wl-row-act', title, 'aria-label': title, onClick }, h(Icon, { name: 'plus', size: 13 }))
  const editAct = (title, onClick) => h('button', { type: 'button', className: 'wl-row-act', title, 'aria-label': title, onClick: (e) => { e.stopPropagation(); onClick() } }, h(Icon, { name: 'edit', size: 12 }))

  const selectedRegionId = selectedRegion ? selectedRegion.id : null
  const presetSpatial = { regionId: selectedRegionId, layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : '') }

  const sections = []
  sections.push(sec('layers', '空间层级', `${(world.layers || []).length} 层`, h('div', { className: 'wl-side-list' },
    h('div', { className: cls('wl-side-layer', activeLayerId === 'all' && 'is-active') },
      h('button', { type: 'button', className: 'wl-side-layer-main', onClick: () => setActiveLayer('all'), title: '显示全部层级的区域与钉点；单层视图也会显示本层的跨层门标记，全部层级可看到完整连线' },
        h('span', { className: 'wl-side-layer-dot', style: { background: 'conic-gradient(#5b83c9 0 50%, #6b5bd6 50% 100%)' } }),
        h('span', { className: 'wl-side-layer-name' }, '全部层级'),
        h('span', { className: 'wl-side-layer-kind' }, '总览')),
      h('span', { className: 'wl-side-count' }, `${(world.regions || []).length} 区`)),
    (world.layers || []).map((l) => {
      const c = layerCount(l.id)
      return h('div', { key: l.id, className: cls('wl-side-layer', activeLayerId === l.id && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-layer-main', onClick: () => setActiveLayer(l.id), title: l.notes || l.name },
          h('span', { className: 'wl-side-layer-dot', style: { background: l.color || '#8796a8' } }),
          h('span', { className: 'wl-side-layer-name' }, l.name),
          h('span', { className: 'wl-side-layer-kind' }, (T.layerKinds[l.kind] || {}).label || l.kind)),
        l.scopeRegionId ? h('span', { className: 'wl-side-layer-scope', title: `属于 ${regionLabel(world, l.scopeRegionId)}` }, `↳ ${regionLabel(world, l.scopeRegionId)}`) : null,
        h('span', { className: 'wl-side-count' }, `${c.regions} 区 · ${c.pins} 钉`),
        editAct('编辑层级', () => openModal('layer', { item: l })))
    }),
    activeLayer && activeLayer.notes ? h('div', { className: 'wl-side-note' }, activeLayer.notes) : null,
  ), plusAct('新增空间层级', () => openModal('layer', {})), 'layers'))

  sections.push(sec('filters', '显示筛选', null, h('div', { className: 'wl-col', style: { gap: 8 } },
    h('div', { className: 'wl-filter-group' },
      h('div', { className: 'wl-filter-group-title' }, '故事世界'),
      h('div', { className: 'wl-filter-row' }, h('span', { className: 'wl-filter-label' }, '章节 / 事件'), h('span', { className: 'wl-side-count' }, `${visibleChapters.length} 章`)),
      h('div', { className: 'wl-chip-row' },
        h(Chip, { color: '#3b6ea5', active: layers.chapters !== false, onClick: () => applyStageFilters({ ...layers, chapters: layers.chapters === false }) }, '章节'),
        h(Chip, { color: '#5b83c9', active: layers.characters !== false, onClick: () => applyStageFilters({ ...layers, characters: layers.characters === false }) }, '人物'),
        h(Chip, { color: '#8b7a63', active: layers.routes !== false, onClick: () => applyStageFilters({ ...layers, routes: layers.routes === false }) }, '道路'),
        h(Chip, { color: '#5f9b58', active: layers.lore !== false, onClick: () => applyStageFilters({ ...layers, lore: layers.lore === false }) }, '设定钉点'))),
    h('div', { className: 'wl-filter-group' },
      h('div', { className: 'wl-filter-group-title' }, h('span', null, '灵感类型'), h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => applyStageFilters({ ...layers, types: Object.fromEntries(typeListFor(world).map((tp) => [tp, !allTypesOn])) }) }, allTypesOn ? '清空' : '全选')),
      h('div', { className: 'wl-chip-row' }, typeListFor(world).map((tp) => h(Chip, { key: tp, color: typeMetaFor(tp, world).color, active: layers.types[tp] !== false, onClick: () => toggleType(tp), title: `显示或隐藏「${tp}」` }, `${tp} ${inspCounts[tp] || 0}`)))))))

  const charPickQuery = charQuery.trim().toLowerCase()
  const charPickList = Object.values(stateAt.characters).filter((c) => {
    if (!charPickQuery) return true
    return [c.name, c.alias, c.title, c.faction, ...(c.tags || []), regionLabel(world, c.regionId)].join(' ').toLowerCase().includes(charPickQuery)
  })
  const charPickBody = h('div', { className: 'wl-char-pick-wrap' },
    h('div', { className: 'wl-searchbox wl-char-search' }, h(Icon, { name: 'search', size: 12 }), h('input', { value: charQuery, placeholder: '按姓名 / 身份 / 势力 / 标签 / 所在区域筛选…', 'aria-label': '在舞台边栏筛选人物', onChange: (e) => setCharQuery(e.target.value) })),
    charPickList.length === 0
      ? h('div', { className: 'wl-side-empty small' }, charQuery.trim() ? '没有匹配的人物。' : '还没有人物。点右上角「+」创建第一个角色。')
      : h('div', { className: 'wl-char-pick-list', role: 'list' }, charPickList.map((c) => h('button', {
        key: c.id, type: 'button', role: 'listitem', className: cls('wl-char-pick', selected && selected.kind === 'character' && selected.id === c.id && 'is-active'),
        title: `在世界地图上选中 ${c.name}（不必切到人物界面）；当前状态：${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`,
        onClick: () => pick('character', c.id),
      },
        h('span', { className: 'wl-avatar-wrap' }, h('span', { className: cls('wl-avatar', c.lifeStatus === 'dead' && 'is-dead'), style: { '--avatar-color': charColor(c), width: 25, height: 25, fontSize: 10.5 } }, (c.name || '?').slice(0, 1)), h(AccessoryBadge, { world, character: c, size: 14 })),
        h('span', { className: 'wl-char-pick-copy' }, h('b', { className: 'wl-side-row-name' }, c.name), h('span', { className: 'wl-side-row-sub' }, `${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`)),
        (c.title || c.faction) ? h('span', { className: 'wl-char-pick-tag', title: [c.title, c.faction].filter(Boolean).join(' · ') }, c.title || c.faction) : null))))
  sections.push(sec('characters', '人物', Object.keys(stateAt.characters).length, charPickBody, plusAct('新建人物', () => openModal('character', {})), 'people'))

  const loreGroups = loreCategoriesFor(world).map((cat) => ({ cat, items: visibleLore.filter((l) => l.category === cat) })).filter((g) => g.items.length)
  sections.push(sec('lore', '世界设定钉点', visibleLore.length, loreGroups.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层还没有地图钉点。点「+」添加一条设定，打开「显示在地图上」；植物、动物、道路、规则都能钉在具体地点。')
    : h('div', { className: 'wl-col', style: { gap: 9 } }, loreGroups.map(({ cat, items }) => {
      const meta = loreMetaFor(cat)
      return h('div', { key: cat, className: 'wl-lore-group' },
        h('div', { className: 'wl-lore-group-title' }, h(IconTile, { world, iconId: autoIconFor(world, 'lore', { category: cat }), size: 18, accent: meta.color }), cat, h('span', { className: 'wl-side-count' }, items.length)),
        items.map((l) => h('div', { key: l.id, className: cls('wl-side-row', selected && selected.kind === 'lore' && selected.id === l.id && 'is-active') },
          h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => pick('lore', l.id), title: l.content ? excerpt(l.content, 120) : l.title },
            h(IconTile, { world, iconId: resolveIcon(world, 'lore', l), size: 22, accent: meta.color }),
            h('span', { className: 'wl-side-row-name' }, l.title),
            h('span', { className: 'wl-side-row-sub' }, regionLabel(world, l.regionId))),
          editAct('编辑设定', () => openModal('lore', { item: l, preset: { regionId: l.regionId, layerId: l.layerId, mapVisible: true } })))))
    })), plusAct('新增地图设定钉点', () => openModal('lore', { preset: { ...presetSpatial, mapVisible: true, category: '植物' } })), 'sparkles'))

  const seriesList = (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
  const seriesSideNodes = seriesList.map((s) => {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const tl = seriesTimeline(world, s.id)
    const pov = charOf(world, s.povCharacterId)
    const collapsed = collapsedSeries.has(s.id)
    const chapterNodes = chs.map((ch) => {
      const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === ch.id) : null
      const st = chapterStatusMap[ch.id] || 'active'
      const isActive = selected && selected.kind === 'chapter' && selected.id === ch.id
      return h('div', { key: ch.id, className: cls('wl-side-row', 'wl-chapter-row', isActive && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => selectChapter(ch.id), title: ch.summary || ch.title },
          h('span', { className: 'wl-chapter-index' }, String((Number(ch.order) || 0) + 1)),
          h('span', { className: 'wl-side-row-name' }, ch.title),
          h('span', { className: 'wl-side-row-sub' }, ch.time && ch.time.label ? excerpt(ch.time.label, 12) : (ct && ct.source === 'fuzzy' ? '模糊顺延' : (ct ? formatTimeNumber(ct.from, tl.unit) : '未设时间')))),
        h(ChapterStatusBadge, { status: st }),
        editAct('编辑章节', () => openInWorkshop('chapter', ch.id)))
    })
    const chapterList = !collapsed ? h('div', { className: 'wl-chapter-list' }, chs.length === 0
      ? h('div', { className: 'wl-side-empty small' }, '还没有章节。点系列右侧的「+」添加。')
      : chapterNodes) : null
    return h('div', { key: s.id, className: 'wl-series-group' },
      h('div', { className: 'wl-series-head' },
        h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开章节' : '折叠章节', 'aria-expanded': !collapsed, onClick: () => toggleSeriesCollapse(s.id) }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 12 })),
        h('button', { type: 'button', className: cls('wl-side-row-main', selectedSeriesId === s.id && 'is-active'), onClick: () => changeTimelineTarget(s.id), title: `切到这个系列的时间轴（${tl ? tl.unit : ''}）` },
          h(IconTile, { world, iconId: resolveIcon(world, 'series', s), size: 20, accent: s.color || '#3b6ea5' }),
          h('span', { className: 'wl-side-row-name' }, s.title),
          s.affectsWorld ? h('span', { className: 'wl-side-flag', title: '影响世界：同时属于故事世界' }, '世') : null),
        h('span', { className: 'wl-side-row-sub' }, pov ? pov.name : (T.seriesKinds[s.kind] || {}).label || ''),
        h('span', { className: 'wl-side-count' }, `${chs.length} 章`),
        plusAct('新建章节', () => createChapterInSeries(s.id)),
        editAct('编辑系列', () => openModal('series', { item: s }))),
      chapterList)
  })
  const chaptersSideBody = seriesList.length === 0
    ? h('div', { className: 'wl-side-empty' }, '还没有系列。点「+」新建一个系列，再给它加章节。一个系列可以只有一章，也可以有几百章；不同 POV 可以拆成不同系列。')
    : h('div', { className: 'wl-col', style: { gap: 8 } }, seriesSideNodes)
  sections.push(sec('chapters', '系列与章节', `${seriesList.length} 系列`, chaptersSideBody, [
    plusAct('新建系列', () => openModal('series', {})),
    plusAct('新建章节', () => createChapterInSeries(selectedSeriesId || seriesList[0]?.id)),
  ], 'book'))

  sections.push(sec('regions', '区域与层级', regionRows.length, regionRows.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层还没有区域。点「+」创建大陆、国家、城市、街区、地标或自然地理。')
    : h('div', { className: 'wl-region-tree' }, regionRows.map(({ r, depth, kids, pins, collapsed }) => h('div', { key: r.id, className: cls('wl-tree-row', selected && selected.kind === 'region' && selected.id === r.id && 'is-active') },
      h('div', { className: 'wl-tree-lead', style: { paddingLeft: depth * 12 } },
        kids ? h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开子区域' : '折叠子区域', 'aria-expanded': !collapsed, onClick: (e) => { e.stopPropagation(); toggleRegionCollapse(r.id) } }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 11 })) : h('span', { className: 'wl-tree-caret-spacer' }),
        h('button', { type: 'button', className: 'wl-tree-main', onClick: () => focusRegion(r.id), title: `${r.name} · ${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.notes ? ` · ${r.notes}` : ''}` },
          h(IconTile, { world, iconId: resolveIcon(world, 'region', r), size: 20, accent: regionColor(r) }),
          h('span', { className: 'wl-tree-name' }, r.name),
          activeLayerId === 'all' && regionLayerId(r) !== T.defaultLayerId ? h('span', { className: 'wl-layer-mini', title: layerName(world, regionLayerId(r)) }, layerName(world, regionLayerId(r)).slice(0, 2)) : null),
        pins ? h('span', { className: 'wl-tree-count' }, pins) : null,
        editAct('编辑区域', () => openModal('region', { item: r })))))), [
      h('span', { key: 'cn', className: 'wl-side-layer-hint' }, activeLayer ? layerName(world, activeLayer.id) : '全部'),
      plusAct('新增区域', () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : T.defaultLayerId), parentId: selectedRegionId } })),
    ], 'map'))

  sections.push(sec('routes', '道路与连接', visibleRoutes.length, visibleRoutes.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层没有道路。点「+」连接两个区域并写下通行条件，例如「只有退潮后的第七夜才能通过」。跨层连接会在本层显示「门」标记，并在「全部层级」显示完整连线。')
    : h('div', { className: 'wl-col', style: { gap: 3 } }, visibleRoutes.map((rt) => {
      const meta = T.routeKinds[rt.kind] || T.routeKinds.other
      const aR = regionOf(world, rt.fromRegionId); const bR = regionOf(world, rt.toRegionId)
      const cross = aR && bR && regionLayerId(aR) !== regionLayerId(bR)
      const hereR = cross && activeLayerId !== 'all' ? (regionLayerId(aR) === activeLayerId ? aR : bR) : null
      const otherR = hereR ? (hereR.id === (aR && aR.id) ? bR : aR) : null
      const subText = hereR && otherR
        ? `本层门：${hereR.name} · 通往 ${otherR.name}（${layerName(world, regionLayerId(otherR))}）${rt.condition ? ' · 有通行条件' : ''}`
        : `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${cross ? ' · 跨层门（两端有门图标）' : ''}${rt.condition ? ' · 有通行条件' : ''}`
      return h('div', { key: rt.id, className: cls('wl-side-row', selected && selected.kind === 'route' && selected.id === rt.id && 'is-active') },
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => pick('route', rt.id), title: rt.condition || rt.notes || rt.name },
          h(IconTile, { world, iconId: resolveIcon(world, 'route', rt), size: 20, accent: rt.color || meta.color }),
          h('span', { className: 'wl-side-row-name' }, rt.name),
          h('span', { className: 'wl-side-row-sub' }, subText)),
        editAct('编辑道路', () => openModal('route', { item: rt })))
    })), plusAct('新增道路 / 连接', () => openModal('route', { preset: { fromRegionId: selectedRegionId || '' } })), 'route'))

  sections.push(sec('insp', '本层灵感', inspList.length, inspList.length === 0
    ? h('div', { className: 'wl-side-empty' }, '当前层没有符合筛选的灵感。点「+」记录一条；它会同时出现在灵感库与锚定台。')
    : h('div', { className: 'wl-col', style: { gap: 2 } }, inspList.map((i) => {
      const meta = typeMetaFor(i.type, world)
      const picked = pickedIds.includes(i.id); const pidx = picked ? pickedIds.indexOf(i.id) : -1
      const isActive = selected && selected.kind === 'inspiration' && selected.id === i.id
      return h('div', { key: i.id, className: cls('wl-side-row', 'wl-insp-side-row', isActive && 'is-active') },
        h('button', { type: 'button', className: 'wl-row-act wl-anchor-act', title: i.anchor ? '取消主灵感' : '设为主灵感（锚定台同步）', 'aria-pressed': !!i.anchor, onClick: async (e) => { e.stopPropagation(); try { const res = await api('inspiration.save', { worldId: world.id, item: { id: i.id, anchor: !i.anchor } }); applyResult(res); toast(!i.anchor ? `「${i.title}」已设为主灵感` : `已取消「${i.title}」的主灵感`, 'success') } catch (err) { toast(err.message, 'error') } } }, h(Icon, { name: 'star', size: 12, fill: !!i.anchor })),
        h('button', { type: 'button', className: 'wl-side-row-main', onClick: () => { if (multiSelect) togglePick(i.id); else pick('inspiration', i.id) }, title: `${i.title} · ${i.type}${i.anchor ? ' · 主灵感' : ''}` },
          h(IconTile, { world, iconId: resolveIcon(world, 'inspiration', i), size: 20, accent: meta.color }),
          h('span', { className: 'wl-side-row-name' }, i.title),
          h('span', { className: 'wl-side-row-sub' }, `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}`)),
        picked ? h('span', { className: 'wl-picked-index' }, pidx + 1) : null,
        editAct('编辑灵感', () => openModal('inspiration', { item: i })))
    })), plusAct('记录灵感', () => openModal('inspiration', { preset: { regionId: selectedRegionId, layerId: activeLayerId !== 'all' ? activeLayerId : '' } })), 'inbox'))

  /* ---------- stage search (local to stage, works across all layers and kinds) ---------- */
  const sq = stageQuery.trim().toLowerCase()
  const openSearchResult = (item) => {
    setStageQuery('')
    if (item.type === 'character') pick('character', item.id)
    else if (item.type === 'region') focusRegion(item.id)
    else if (item.type === 'inspiration') pick('inspiration', item.id)
    else if (item.type === 'chapter') selectChapter(item.id)
    else if (item.type === 'event') openEventAt(item.id)
    else if (item.type === 'lore') pick('lore', item.id)
    else if (item.type === 'route') pick('route', item.id)
    else if (item.type === 'layer') setActiveLayer(item.id)
  }
  const stageSearchView = (() => {
    if (!sq) return null
    const hit = (...parts) => parts.flat(Infinity).filter(Boolean).join(' ').toLowerCase().includes(sq)
    const mk = (type, id, label, meta, iconId) => ({ type, id, label: label || '未命名', meta: meta || '', iconId })
    const groups = []
    const chars = Object.values(stateAt.characters).filter((c) => hit(c.name, c.alias, c.title, c.faction, c.tags, regionLabel(world, c.regionId))).map((c) => mk('character', c.id, c.name, `${!c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || '')}${c.regionId ? ` · ${regionLabel(world, c.regionId)}` : ''}`, resolveAccessory(world, c) || 'character'))
    if (chars.length) groups.push({ type: 'character', label: '人物', items: chars })
    const regions = (world.regions || []).filter((r) => hit(r.name, r.notes, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '') : (T.regionKinds[r.kind] || ''), regionLabel(world, r.parentId))).map((r) => mk('region', r.id, r.name, `${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : (T.regionKinds[r.kind] || '区域')} · ${layerName(world, regionLayerId(r))}${r.parentId ? ` · 属于 ${regionLabel(world, r.parentId)}` : ''}`, resolveIcon(world, 'region', r)))
    if (regions.length) groups.push({ type: 'region', label: '区域', items: regions })
    const insps = (world.inspirations || []).filter((i) => hit(i.title, i.text, i.processedText, i.type, i.tags, regionLabel(world, i.regionId))).map((i) => mk('inspiration', i.id, i.title, `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}${i.anchor ? ' · 主灵感' : ''}`, resolveIcon(world, 'inspiration', i)))
    if (insps.length) groups.push({ type: 'inspiration', label: '灵感', items: insps })
    const chs = (world.chapters || []).filter((c) => hit(c.title, c.summary, c.content, c.time && c.time.label, c.time && c.time.note, regionLabel(world, c.regionId), (world.characters || []).filter((x) => (c.characterIds || []).includes(x.id)).map((x) => x.name))).map((c) => mk('chapter', c.id, c.title, `${(seriesOf(world, c.seriesId) || {}).title || ''}${c.time && c.time.label ? ` · ${c.time.label}` : ''} · ${regionLabel(world, c.regionId)}`, resolveIcon(world, 'chapter', c)))
    if (chs.length) groups.push({ type: 'chapter', label: '章节', items: chs })
    const evs = sortEventsChronologically((world.events || []).filter((e) => hit(e.title, e.summary, e.at, regionLabel(world, e.regionId), (world.characters || []).filter((x) => (e.participantIds || []).includes(x.id)).map((x) => x.name))))
    if (evs.length) groups.push({ type: 'event', label: '事件', items: evs.map((e) => mk('event', e.id, e.title, `${e.at} ${worldTimeUnit}${e.regionId ? ` · ${regionLabel(world, e.regionId)}` : ''}`, resolveIcon(world, 'event', e))) })
    const loreItems = (world.lore || []).filter((l) => hit(l.title, l.content, l.category, regionLabel(world, l.regionId))).map((l) => mk('lore', l.id, l.title, `${l.category}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}${l.mapVisible ? ' · 地图钉点' : ''}`, resolveIcon(world, 'lore', l)))
    if (loreItems.length) groups.push({ type: 'lore', label: '世界设定', items: loreItems })
    const routeItems = (world.routes || []).filter((rt) => hit(rt.name, rt.condition, rt.notes, (T.routeKinds[rt.kind] || {}).label, regionLabel(world, rt.fromRegionId), regionLabel(world, rt.toRegionId))).map((rt) => mk('route', rt.id, rt.name, `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${rt.condition ? ' · 有通行条件' : ''}`, resolveIcon(world, 'route', rt)))
    if (routeItems.length) groups.push({ type: 'route', label: '道路 / 门', items: routeItems })
    const layerItems = (world.layers || []).filter((l) => hit(l.name, l.notes, (T.layerKinds[l.kind] || {}).label, regionLabel(world, l.scopeRegionId))).map((l) => mk('layer', l.id, l.name, `${(T.layerKinds[l.kind] || {}).label || l.kind}${l.scopeRegionId ? ` · 属于 ${regionLabel(world, l.scopeRegionId)}` : ''}`, resolveIcon(world, 'layer', l)))
    if (layerItems.length) groups.push({ type: 'layer', label: '空间层级', items: layerItems })
    const total = groups.reduce((n, g) => n + g.items.length, 0)
    return h('div', { key: 'stage-search-results', className: 'wl-stage-search-results' },
      h('div', { className: 'wl-stage-search-head' }, h(Icon, { name: 'search', size: 13 }), h('b', null, `检索「${stageQuery.trim()}」`), h('span', { className: 'wl-side-count' }, `${total} 条`)),
      total === 0 ? h('div', { className: 'wl-side-empty small' }, '没有找到匹配内容。可以换一个关键词，或检查名称/备注里有没有写这个词。') :
        groups.map((g) => h('div', { key: g.type, className: 'wl-stage-search-group' },
          h('div', { className: 'wl-stage-search-group-title' }, h('span', null, g.label), h('span', { className: 'wl-side-count' }, g.items.length)),
          h('div', { className: 'wl-stage-search-items' }, g.items.slice(0, 7).map((it) => h('button', {
            key: `${g.type}:${it.id}`, type: 'button', className: 'wl-stage-search-item', title: `${it.label}${it.meta ? ` · ${it.meta}` : ''}`,
            onClick: () => openSearchResult(it),
          }, h(IconTile, { world, iconId: it.iconId, size: 22 }), h('span', { className: 'wl-stage-search-name' }, it.label), h('span', { className: 'wl-stage-search-meta' }, it.meta))),
          g.items.length > 7 ? h('div', { className: 'wl-tiny wl-dim' }, `仅显示前 7 条，共 ${g.items.length} 条`) : null))),
      h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55 } }, '检索范围包含人物、区域、灵感、章节正文、事件、世界设定、道路和空间层级；范围不受当前层级标签限制。点击结果会自动切层并聚焦。'))
  })()

  /* ---------- focused region panel (shown first in the sidebar) ---------- */
  const focusedRegion = regionFocusId ? regionOf(world, regionFocusId) : null
  const focusPanel = focusedRegion ? (() => {
    const subtree = subtreeIds(world.regions, focusedRegion.id)
    const inSub = (id) => id && subtree.has(id)
    const focusInps = (world.inspirations || []).filter((i) => inSub(i.regionId))
    const focusChars = Object.values(stateAt.characters).filter((c) => c.born && inSub(c.regionId))
    const focusEvents = sortEventsChronologically((world.events || []).filter((e) => inSub(e.regionId)))
    const focusChapters = (world.chapters || []).filter((c) => inSub(c.regionId))
    const focusLore = (world.lore || []).filter((l) => inSub(l.regionId))
    const focusRoutes = (world.routes || []).filter((rt) => inSub(rt.fromRegionId) || inSub(rt.toRegionId))
    const focusKids = (world.regions || []).filter((r) => r.parentId === focusedRegion.id)
    const focusItem = (key, iconId, label, meta, onClick, title) => h('button', {
      key, type: 'button', className: 'wl-focus-item', title: title || `${label}${meta ? ` · ${meta}` : ''}`, onClick,
    }, h(IconTile, { world, iconId, size: 20 }), h('span', { className: 'wl-focus-item-label' }, label), meta ? h('span', { className: 'wl-focus-item-meta' }, meta) : null)
    const focusGroup = (key, title, items, emptyText) => h('div', { className: 'wl-focus-group', key },
      h('div', { className: 'wl-focus-group-head' }, h('span', { className: 'wl-focus-group-title' }, title), h('span', { className: 'wl-side-count' }, items.length)),
      items.length === 0 ? h('div', { className: 'wl-focus-empty' }, emptyText) : h('div', { className: 'wl-focus-items' }, items))
    const focusKind = focusedRegion.kind === 'nature' ? (T.natureTypes[focusedRegion.natureType] || '自然地理') : (T.regionKinds[focusedRegion.kind] || '区域')
    return h('div', { key: 'focus-panel', className: 'wl-focus-panel' },
      h('div', { className: 'wl-focus-head' },
        h(IconTile, { world, iconId: resolveIcon(world, 'region', focusedRegion), size: 36 }),
        h('div', { className: 'wl-focus-title' }, h('span', { className: 'wl-focus-kicker' }, h(Icon, { name: 'target', size: 12 }), '聚焦区域'), h('b', null, focusedRegion.name), h('span', { className: 'wl-tiny wl-dim' }, `${focusKind} · ${layerName(world, regionLayerId(focusedRegion))}${focusedRegion.parentId ? ` · 属于 ${regionLabel(world, focusedRegion.parentId)}` : ''}`)),
        h('button', { type: 'button', className: 'wl-row-act', title: '退出聚焦（保留当前选择）', 'aria-label': '退出聚焦', onClick: () => setRegionFocusId(null) }, h(Icon, { name: 'close', size: 13 }))),
      focusedRegion.notes ? h('div', { className: 'wl-focus-note' }, focusedRegion.notes) : null,
      h('div', { className: 'wl-focus-summary' }, `此区域及子区域的关联内容：${focusInps.length} 灵感 · ${focusChars.length} 人物 · ${focusEvents.length} 事件 · ${focusChapters.length} 章节 · ${focusLore.length} 设定 · ${focusRoutes.length} 道路`),
      focusGroup('inspirations', '灵感', focusInps.map((i) => focusItem(`insp-${i.id}`, resolveIcon(world, 'inspiration', i), i.title, i.type, () => pick('inspiration', i.id))), '此区域暂时没有关联灵感。'),
      focusGroup('characters', '人物', focusChars.map((c) => focusItem(`char-${c.id}`, resolveAccessory(world, c) || 'character', c.name, !c.born ? '尚未出生' : (T.life[c.lifeStatus] || c.lifeStatus || ''), () => pick('character', c.id))), '此刻没有人物在此区域。'),
      focusGroup('events', '事件', focusEvents.map((e) => focusItem(`evt-${e.id}`, resolveIcon(world, 'event', e), e.title, `${e.at} ${worldTimeUnit}`, () => openEventAt(e.id))), '此区域还没有关联事件。'),
      focusGroup('chapters', '章节', focusChapters.map((ch) => focusItem(`ch-${ch.id}`, resolveIcon(world, 'chapter', ch), ch.title, ch.time && ch.time.label ? excerpt(ch.time.label, 14) : '', () => selectChapter(ch.id))), '此区域还没有关联章节。'),
      focusGroup('lore', '世界设定', focusLore.map((l) => focusItem(`lore-${l.id}`, resolveIcon(world, 'lore', l), l.title, l.category, () => pick('lore', l.id))), '此区域还没有世界设定。'),
      focusGroup('routes', '道路 / 门', focusRoutes.map((rt) => focusItem(`rt-${rt.id}`, resolveIcon(world, 'route', rt), rt.name, `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}`, () => pick('route', rt.id), rt.condition ? `${rt.name} · ${rt.condition}` : undefined)), '此区域没有道路或跨层入口。'),
      focusKids.length ? focusGroup('kids', '子区域（可继续聚焦）', focusKids.map((r) => focusItem(`kid-${r.id}`, resolveIcon(world, 'region', r), r.name, r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : (T.regionKinds[r.kind] || ''), () => focusRegion(r.id))), '') : null,
      h('div', { className: 'wl-focus-tip' }, '以上只聚合「本区域 + 子区域」的内容；点击任一项可直接选中/跳转。聚焦只改变视图与边栏优先级，不改变章节/事件的顺序。'))
  })() : null

  const stageSearchBox = h('div', { className: 'wl-stage-search-box' },
    h('div', { className: 'wl-searchbox', style: { flex: 1, minWidth: 0 } }, h(Icon, { name: 'search', size: 13 }), h('input', { value: stageQuery, placeholder: '检索舞台：人物 / 区域 / 设定 / 章节 / 事件 / 灵感 / 道路…', 'aria-label': '检索舞台内容', onChange: (e) => setStageQuery(e.target.value) }),
      stageQuery ? h('button', { type: 'button', className: 'wl-row-act', title: '清空检索', 'aria-label': '清空舞台检索', onClick: () => setStageQuery('') }, h(Icon, { name: 'close', size: 12 })) : null))

  const sidebarBody = sq ? stageSearchView : (focusPanel ? h(React.Fragment, null, focusPanel, ...sections) : sections)
  const sidebar = h('div', { className: 'wl-stage-side wl-stage-side-rich' },
    h('div', { className: 'wl-side-quick' },
      h(Btn, { size: 'xs', variant: 'soft', icon: 'plus', onClick: () => openModal('inspiration', { preset: { ...presetSpatial } }) }, '灵感'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('lore', { preset: { ...presetSpatial, mapVisible: true, category: '植物' } }) }, '设定'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : (selectedRegion ? selectedRegion.layerId : T.defaultLayerId), parentId: selectedRegionId } }) }, '区域'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: () => openModal('route', { preset: { fromRegionId: selectedRegionId || '' } }) }, '道路')),
    stageSearchBox, sidebarBody)

  const legend = h('div', { className: 'wl-map-legend wl-map-legend-v2' },
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-diamond' }), '章节（金圈=影响世界）'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-diamond', style: { background: 'var(--wl-accent)', width: 8, height: 8 } }), '呼吸/高亮=正在发生'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-lore' }), '设定钉点'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-route' }), '道路/连接'),
    h('span', { className: 'wl-legend-item' }, h('span', { className: 'wl-legend-gate' }), '跨层门 / 入口（两端各有门图标）'),
    h('span', { className: 'wl-legend-item' }, ['人物', '地点', '概念', '规则'].map((tp) => h('span', { key: tp, title: tp, style: { display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: T.types[tp].color, marginRight: 2 } })), '灵感按类型着色'),
    h('span', { className: 'wl-legend-item wl-dim' }, '滚轮缩放 · 拖空白平移 · 放大显示名称'))

  const layerTabs = h('div', { className: 'wl-layer-tabs', role: 'tablist', 'aria-label': '空间层级切换' },
    [{ id: 'all', name: '全部层级', color: '#8796a8', hint: '跨层总览：显示所有区域、钉点与跨层道路' }, ...(world.layers || [])].map((l) => h('button', {
      key: l.id, type: 'button', role: 'tab', 'aria-selected': activeLayerId === l.id, title: l.notes || l.hint || `${l.name} · ${(T.layerKinds[l.kind] || {}).label || ''}`,
      className: cls('wl-layer-tab', activeLayerId === l.id && 'is-active'), onClick: () => setActiveLayer(l.id),
    }, h('span', { className: 'wl-layer-tab-dot', style: { background: l.color } }), l.name, activeLayerId === l.id && l.id !== 'all' && l.scopeRegionId ? h('span', { className: 'wl-layer-tab-scope' }, `· ${regionLabel(world, l.scopeRegionId)}`) : null)))

  const mapEmpty = world.regions.length === 0 && world.inspirations.length === 0 && world.lore.length === 0
  const stageHint = stageMode === 'people' ? '选中人物后拖动时间轴，查看此刻的状态与关系网。' : layoutEdit ? '布局编辑：点击选择地点，重叠时按层级挑选，再拖动绿色十字手柄；时间轴切到「按事件」时可拖动事件卡片调整编年顺序；排好后点「完成布局」退出。' : multiSelect ? '多选模式：点地图或边栏里的灵感加入/移出素材（徽标是顺序），再用「AI 共创」。' : focusedRegion ? `聚焦「${focusedRegion.name}」：边栏已优先显示此区域的关联灵感、人物、事件、章节、世界设定与道路/门；点聚焦卡右上角 × 退出聚焦。` : '点地图上的章节看关联高亮；边栏可直接按人物选择（舞台信息侧栏的「人物」分组）、检索舞台内容、折叠/展开每个分类；单层视图也会显示地标名称和跨层门。'
  const peopleTimeLabel = eventsMode ? formatTimeNumber(stateT,worldTimeUnit) : seriesTl ? `${formatTimeNumber(t, seriesTl.unit)}（系列时间；人物状态按世界时间 ${formatTimeNumber(stateT, worldTimeUnit)}）` : formatTimeNumber(t, worldTimeUnit)
  const stateHint = eventsMode
    ? (activeBucketObj
      ? ''
      : '事件时间线：这条时间轴还没有事件；新增事件后可按事件 1、2、3… 编年排序。')
    : seriesTl
    ? `系列时间轴：单位「${seriesTl.unit}」，独立于世界纪年${seriesTl.fuzzyCount ? `；${seriesTl.fuzzyCount} 章为模糊顺延` : ''}${activeChapterPoint && activeChapterPoint.chapter && activeChapterPoint.chapter.worldAt !== null && activeChapterPoint.chapter.worldAt !== undefined ? `；当前章对应世界纪年 ${formatTimeNumber(Number(activeChapterPoint.chapter.worldAt), worldTimeUnit)}，人物/区域状态据此推演` : `；当前章未设世界纪年锚点，人物/区域状态按世界时间 ${formatTimeNumber(stateT, worldTimeUnit)} 推演`}`
    : '世界时间轴：章节/事件的「已发生 / 正在发生 / 尚未发生」与人物、关系、区域状态由本地状态机实时推演。'

  return h('div', { className: 'wl-stage-wrap',ref:stageRef },
    h('div', { className: 'wl-stage-bar' },
      returnChapterId && chapterOf(world,returnChapterId) ? h(Btn,{size:'sm',icon:'arrowLeft',onClick:()=>openInWorkshop('chapter',returnChapterId)},'返回当前章节') : null,
      h(Segmented, { value: stageMode, onChange: setStageMode, options: [{ value: 'map', label: '地图', icon: 'map' }, { value: 'people', label: '人物', icon: 'people' }] }),
      pin&&h(Btn,{size:'sm',onClick:()=>app.openLibrary(pin.id,true)},'返回灵感库'),
      pin&&selectedInsp&&!isActiveAt(selectedInsp,stateT)&&h(Btn,{size:'sm',onClick:()=>{changeTimelineTarget(null);setGranularity('years');setT(selectedInsp.time.from??selectedInsp.time.to)}},'跳到登场时间'),
      stageMode==='map'&&h('button',{className:'wl-btn wl-btn-ghost wl-btn-sm loom-rail-switch',onClick:()=>HideSide(!hideSide)},hideSide?'展开边栏':'收起边栏'),
      h('button',{className:'wl-btn wl-btn-ghost wl-btn-sm',title:stageHint,'aria-label':'舞台操作说明',onClick:()=>toast(stageHint,'info')},'？'),
      h('div', { className: 'wl-toolbar-spacer' }),
      stageMode === 'people' ? h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm wl-mobile-filters', onClick: () => setMobileOpen(!mobileOpen) }, h(Icon, { name: 'people', size: 13 }), '人物列表') : null,
      stageMode === 'map' ? h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-sm wl-mobile-filters', onClick: () => setMobileOpen(!mobileOpen) }, h(Icon, { name: 'layers', size: 13 }), '信息与图层') : null,
      stageMode === 'map' ? h(Btn, { size: 'sm', icon: multiSelect ? 'check' : 'layers', variant: multiSelect ? 'soft' : 'ghost', onClick: () => setMultiSelect(!multiSelect), title: '多选灵感，作为 AI 共创素材' }, multiSelect ? '多选中' : '多选灵感') : null,
      pickedIds.length ? h(Chip, { color: '#7b6bd6' }, `已多选 ${pickedIds.length} 条`) : null,
      stageMode === 'map' ? h(Btn, { size: 'sm', icon: layoutEdit ? 'check' : 'drag', variant: layoutEdit ? 'soft' : 'ghost', onClick: () => {Tool(layoutEdit?'pan':'select');setLayoutEdit(!layoutEdit);chooseAt(null)}, title: '布局编辑：选中地点后拖动手柄；时间轴按事件时可拖动事件调整顺序' }, layoutEdit ? '完成布局' : '布局编辑') : null,
      h(Btn, { size: 'sm', variant: 'soft', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story', inspirationIds: selectedInspIds }) }, pickedIds.length ? `用所选 ${pickedIds.length} 条 AI 共创` : 'AI 共创'),
      pickedIds.length ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: () => { setPickedIds([]); setMultiSelect(false) } }, '清空多选') : null,
      selected ? h(Btn, { size: 'sm', variant: 'ghost', icon: 'close', onClick: clearSelection }, '清除选择') : null),
    h('div', { className: cls('wl-stage',hideSide&&'loom-stage-wide', mobileOpen && 'is-mobile-open') },
      !hideSide&&sidebar,
      stageMode === 'map' ? h('div', { className: 'wl-stage-canvas' },
        h('div', { className: 'wl-map-bg' }),
        h(MapCanvas, {
          tool,chooseAt,pin,view, setView, world, regionsEff, allRegions: world.regions, activeLayerId, stateAt, layers, layoutEdit, selected,
          highlightInsp, focusCharIds, focusChapterIds, focusRegionIds, chapterStatusMap, time: eventsMode ? stateT : t, seriesMode,
          onPick: pick, onClearSelection: clearSelection, onMoveRegion: moveRegion, multiSelect, pickedIds, onTogglePick: togglePick,
        }),
        layerTabs,
        compass&&h('svg',{className:'loom-north',viewBox:'-64 -80 128 146','aria-label':'指南针',role:'img'},
          h('circle',{r:46,fill:'none',stroke:'currentColor',strokeWidth:2}),
          h('circle',{r:34,fill:'none',stroke:'currentColor',strokeDasharray:'3 5'}),
          h('path',{d:'M0 -56L8 -8L56 0L8 8L0 56L-8 8L-56 0L-8 -8Z',fill:'currentColor'}),
          h('path',{d:'M0 -56L8 -8L0 0L-8 -8Z',fill:'#af7131'}),
          h('circle',{r:4,fill:'#fff'}),h('text',{y:-60,textAnchor:'middle',fontSize:21,fill:'currentColor'},'N')),
        overlap&&h('div',{className:'loom-pick-list',role:'group','aria-label':'选择重叠地点',style:{'--px':overlap.x+'px','--py':overlap.y+'px'}},
          h('div',{className:'wl-row'},h('b',null,'选择地点 · '+overlap.items.length),h(IconBtn,{icon:'close',label:'关闭地点列表',onClick:()=>chooseAt(null)})),
          overlap.items.map(r=>h('button',{key:r.id,onClick:()=>{chooseAt(null);pick('region',r.id)}},h('strong',null,r.name),h('small',null,[layerName(world,regionLayerId(r)),regionOf(world,r.parentId)?.name].filter(Boolean).join(' / '))))),

        legend,
        mapEmpty ? h('div', { className: 'wl-map-empty' }, h(EmptyState, { icon: 'map', title: '地图还是一张白纸', desc: '先添加一块大陆、一个国家或一座城市，再把灵感、设定钉点、章节放进去。所有内容都会同步到灵感库、锚定台与故事工坊。', action: [h(Btn, { key: 'a', variant: 'primary', icon: 'plus', onClick: () => openModal('region', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : T.defaultLayerId } }) }, '新增区域'), h(Btn, { key: 'b', icon: 'plus', onClick: () => openModal('inspiration', { preset: { layerId: activeLayerId !== 'all' ? activeLayerId : '' } }) }, '记录灵感')] })) : null,
        h('div',{className:'loom-map-tools'},
          h('button',{'aria-pressed':tool==='select',onClick:()=>Tool('select'),title:'点选地点，重叠时从列表选择'},'选择'),
          h('button',{'aria-pressed':tool==='pan',onClick:()=>Tool('pan'),title:'拖动地图，不改变地点坐标'},'平移'),
          layoutEdit&&tool==='select'&&h('small',null,selected?.kind==='region'?'拖动绿色十字移动所选地点':'先点选要移动的地点')),
        h('div', { className: 'wl-map-controls' },
          h(IconBtn,{icon:'compass',label:compass?'隐藏指南针':'显示指南针',active:compass,onClick:()=>{Compass(!compass);savePrefs({mapCompass:!compass})}}),
          h(IconBtn, { icon: 'zoomIn', label: '放大 (+ / =)', onClick: () => zoomBy(1.25) }),
          h(IconBtn, { icon: 'zoomOut', label: '缩小 (-)', onClick: () => zoomBy(0.8) }),
          h(IconBtn, { icon: 'refresh', label: '重置视图 (0)', onClick: () => setView({ k: 1, x: 0, y: 0 }) }),
          h(IconBtn,{icon:'fit',label:expanded?'退出全屏':'全屏地图',active:expanded,onClick:toggleFull})),
        h(StageDetail, { selected, stateAt, t: stateT, world, chapterStatusMap, onPick: pick, onClose: clearSelection, focusRegion, setStageMode, openModal })) :
        h(PeopleView, { stateAt, t: stateT, selectedCharId: selected && selected.kind === 'character' ? selected.id : null, onSelectChar: (id) => pick('character', id), openModal, timeLabel: peopleTimeLabel })),
    h(TimelineBarV3, {
      world, selectedSeriesId, t, setT, onTargetChange: changeTimelineTarget, onPickChapter: selectChapter, stateHint,
      granularity, onGranularityChange: changeGranularity, scopeEventBuckets, eventBucket: activeBucketObj ? activeBucketObj.bucket : eventBucket,
      onEventBucketChange: changeEventBucket, eventCursor, onEventCursorChange: (k) => setEventCursor(clamp(Number(k) || 0, 0, activeBucketObj ? activeBucketObj.count : 0)),
      onEditEvent: (id) => { const ev = (world.events || []).find((e) => e.id === id); if (ev) openModal('event', { item: ev }) },
      onReorderEvents: reorderTimelineEvents, editMode: layoutEdit,
    })
  )
}

function layerActiveKey(id) { return id }

/* ------------------------------------------------------------------ */
/* Spatial editors                                                     */
/* ------------------------------------------------------------------ */

const DEFAULT_REGION_SIZE = { continent: [520, 330], country: [260, 180], province: [180, 120], city: [140, 95], district: [80, 55], street: [45, 28], landmark: [36, 26], floor: [70, 46], nature: [110, 75] }

function LayerModal({ item, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => {
    const base = item || { name: '', kind: 'underground', color: (T.layerKinds.underground || {}).color, scopeRegionId: null, notes: '' }
    return { id: base.id, builtin: !!base.builtin, name: base.name || '', kind: base.kind || 'underground', color: base.color || '#8796a8', scopeRegionId: base.scopeRegionId || null, notes: base.notes || '', icon: base.icon || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const changeKind = (kind) => { setDraft((d) => ({ ...d, kind, color: !d.id || d.color === (T.layerKinds[d.kind] || {}).color ? (T.layerKinds[kind] || {}).color : d.color, name: !d.id && !d.name ? (kind === 'underground' ? '地下世界' : kind === 'sky' ? '天空 / 浮空城' : kind === 'interior' ? '室内 / 楼层' : '新层级') : d.name })) }
  const save = async () => {
    if (!draft.name.trim()) { toast('给这个空间层级起个名字，比如「潮眼之下」「浮空城」「潮汐灯塔 · 室内四层」。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim(), kind: draft.kind, color: draft.color, scopeRegionId: draft.scopeRegionId || null, notes: draft.notes, icon: draft.icon || '' }
      const res = await api('layer.save', { worldId: world.id, item: payload })
      applyResult(res); onClose(); toast(draft.id ? '空间层级已更新' : `已新增层级「${payload.name}」；顶部层级条与边栏都能切换到它`, 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: `删除空间层级「${draft.name}」？`, message: '这一层里的区域、设定钉点会移到上层（通常是地表）；区域本身不会删除。', danger: true, confirmLabel: '删除层级',
    onConfirm: async () => { try { const res = await api('layer.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('空间层级已删除，原有区域已移到上一层', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const regionOptions = world.regions.map((r) => ({ id: r.id, label: `${'　'.repeat(regionDepth(world.regions, r))}${r.name}` }))
  return h(Modal, {
    title: draft.id ? '编辑空间层级' : '新增空间层级', subtitle: '用层级表达立体世界：地下、浮空城、某栋屋子的四层（含地下室）、某片区域的地底世界。一个层级可以只属于某个区域（室内/楼层）。', icon: 'layers', size: 'md', onClose, dirty,
    footer: [
      draft.id && !draft.builtin ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除层级') : h('span', { key: 'sp', className: 'wl-foot-note' }, draft.builtin ? '默认「地表」层级不能删除，但可以改名称与说明。' : ''),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存层级' : '创建层级')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '层级名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：潮眼之下 / 浮空盐城 / 潮汐灯塔 · 四层', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '层级类型', hint: '地表/地下/天空做跨区域的世界层级；室内/楼层适合一栋屋子的分层。' },
        h('select', { className: 'wl-select', value: draft.kind, disabled: draft.builtin, onChange: (e) => changeKind(e.target.value) }, T.layerKindList.map((k) => h('option', { key: k, value: k, label: T.layerKinds[k].label })))),
      h(Field, { label: '属于哪个区域（可选）', hint: '选择后，这一层只在该区域内部显示；例如「潮汐灯塔」下的地下室与 1–3 层。' },
        h('select', { className: 'wl-select', value: draft.scopeRegionId || '', onChange: (e) => set('scopeRegionId', e.target.value || null) },
          h('option', { value: '', label: '不限定（世界级层级）' }), regionOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '层级图标', hint: '显示在边栏与地图层级条上；不选则按层级自动关联。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'layer', { kind: draft.kind, name: draft.name }), groups: ['layer', 'region', 'world', 'content'] })),
      h(Field, { label: '颜色', className: 'wl-span-2' }, h('div', { className: 'wl-row', style: { gap: 8 } },
        h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#8796a8', onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }),
        h('span', { className: 'wl-chip', style: { '--chip-color': draft.color } }, h('span', { className: 'wl-chip-dot' }), T.layerKinds[draft.kind].label))),
      h(Field, { label: '说明', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.notes, placeholder: '这一层怎么到达？和时间流速、重力、光线或记忆规则有关吗？', onChange: (e) => set('notes', e.target.value) })))
  )
}

function RouteModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => {
    const base = item || { name: '', fromRegionId: (preset && preset.fromRegionId) || '', toRegionId: (preset && preset.toRegionId) || '', kind: 'road', condition: '', notes: '', color: '' }
    return { id: base.id, name: base.name || '', fromRegionId: base.fromRegionId || '', toRegionId: base.toRegionId || '', kind: base.kind || 'road', condition: base.condition || '', notes: base.notes || '', color: base.color || '', icon: base.icon || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.fromRegionId || !draft.toRegionId) { toast('道路必须连接两个区域。', 'error'); return }
    if (draft.fromRegionId === draft.toRegionId) { toast('道路不能连接同一个区域；要表达内部结构，用空间层级或子区域。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim() || '未命名道路', fromRegionId: draft.fromRegionId, toRegionId: draft.toRegionId, kind: draft.kind, condition: draft.condition, notes: draft.notes, color: draft.color, icon: draft.icon || '' }
      const res = await api('route.save', { worldId: world.id, item: payload }); applyResult(res); onClose(); toast(draft.id ? '道路已更新' : '道路已画到地图上', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除「${draft.name || '这条道路'}」？`, message: '两端区域不会删除，只移除这条连接。', danger: true, confirmLabel: '删除道路', onConfirm: async () => { try { const res = await api('route.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('道路已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  const regionOptions = world.regions.map((r) => ({ id: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` }))
  const previewPath = (() => {
    const a = regionOf(world, draft.fromRegionId); const b = regionOf(world, draft.toRegionId); if (!a || !b) return ''
    const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1; const bend = clamp(len * 0.14, 22, 58)
    const mx = (a.x + b.x) / 2 - dy / len * bend; const my = (a.y + b.y) / 2 + dx / len * bend
    return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
  })()
  const fromR = regionOf(world, draft.fromRegionId); const toR = regionOf(world, draft.toRegionId)
  const routePreview = previewPath ? h('div', { className: 'wl-span-2 wl-route-preview' },
    h('div', { className: 'wl-form-section-title' }, '路线预览'),
    h('svg', { viewBox: '0 0 1600 1000', className: 'wl-route-preview-svg' },
      h('rect', { width: 1600, height: 1000, fill: 'var(--wl-surface2)' }),
      h('path', { d: previewPath, fill: 'none', stroke: draft.color || T.routeKinds[draft.kind].color, strokeWidth: 9, strokeLinecap: 'round', strokeDasharray: draft.kind === 'air' || draft.kind === 'tunnel' ? '18 14' : undefined }),
      fromR ? h('circle', { cx: fromR.x, cy: fromR.y, r: 16, fill: '#8b7a63' }) : null,
      toR ? h('circle', { cx: toR.x, cy: toR.y, r: 16, fill: '#3d9a8b' }) : null)) : null
  return h(Modal, {
    title: draft.id ? '编辑道路 / 连接' : '新增道路 / 连接', subtitle: '连接两个区域，并写下谁能走、什么时候才能走。跨层级的连接会在「全部层级」里显示。', icon: 'route', size: 'lg', onClose, dirty,
    footer: [
      draft.id ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'note', className: 'wl-foot-note' }, '通行条件会写进地图标签提示、设定集和 AI 上下文。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存道路' : '创建道路')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '道路 / 连接名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：灯塔地宫入口 / 退潮时的盐路 / 盐柱天梯', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '道路图标', className: 'wl-span-2' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'route', { kind: draft.kind, name: draft.name }), groups: ['route', 'content', 'world'] })),
      h(Field, { label: '从', required: true }, h('select', { className: 'wl-select', value: draft.fromRegionId, onChange: (e) => set('fromRegionId', e.target.value) }, h('option', { value: '', label: '选择起点区域' }), regionOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '到', required: true }, h('select', { className: 'wl-select', value: draft.toRegionId, onChange: (e) => set('toRegionId', e.target.value) }, h('option', { value: '', label: '选择终点区域' }), regionOptions.filter((o) => o.id !== draft.fromRegionId).map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      h(Field, { label: '类型' }, h('div', { className: 'wl-type-pills' }, T.routeKindList.map((k) => h(Chip, { key: k, color: T.routeKinds[k].color, active: draft.kind === k, onClick: () => { set('kind', k); if (!draft.color) set('color', T.routeKinds[k].color) } }, T.routeKinds[k].label)))),
      h(Field, { label: '颜色' }, h('div', { className: 'wl-row', style: { gap: 8 } }, h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : T.routeKinds[draft.kind].color, onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }), h('span', { className: 'wl-muted wl-small' }, '不选则跟随类型颜色'))),
      h(Field, { label: '通行条件 / 例外', required: false, className: 'wl-span-2', hint: '这是「只有特定道路才能联通」的关键：例如「只有退潮后的第七夜，持灯人才能推开塔基铁门」。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.condition, placeholder: '写清什么时候能走、谁能走、要付出什么代价；没有限制就留空。', onChange: (e) => set('condition', e.target.value) })),
      h(Field, { label: '备注', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.notes, placeholder: '路上的地标、危险、时间流速异常等。', onChange: (e) => set('notes', e.target.value) })),
      routePreview
  ))
}

function RegionModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const parentPreset = preset && preset.parentId ? regionOf(world, preset.parentId) : null
  const [draft, setDraft] = useState(() => {
    const kind = (item && item.kind) || (preset && preset.kind) || 'city'
    const [rx, ry] = DEFAULT_REGION_SIZE[kind] || DEFAULT_REGION_SIZE.city
    return {
      id: item && item.id ? item.id : undefined, name: (item && item.name) || '', kind,
      natureType: (item && item.natureType) || 'forest', parentId: item ? (item.parentId || null) : ((preset && preset.parentId) || null),
      layerId: (item && item.layerId) || (preset && preset.layerId) || (parentPreset && parentPreset.layerId) || T.defaultLayerId,
      overlay: item ? !!item.overlay : kind === 'nature', x: item ? item.x : ((preset && preset.x) ?? (parentPreset ? clamp(parentPreset.x + 50, 40, 1560) : 800)),
      y: item ? item.y : ((preset && preset.y) ?? (parentPreset ? clamp(parentPreset.y + 40, 40, 960) : 500)),
      rx: item ? item.rx : rx, ry: item ? item.ry : ry, color: (item && item.color) || '', notes: (item && item.notes) || '', icon: (item && item.icon) || '',
    }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const changeKind = (kind) => setDraft((d) => { const [rx, ry] = DEFAULT_REGION_SIZE[kind] || DEFAULT_REGION_SIZE.city; return { ...d, kind, overlay: kind === 'nature' ? true : false, rx: d.id ? d.rx : rx, ry: d.id ? d.ry : ry, natureType: kind === 'nature' ? (d.natureType || 'forest') : d.natureType } })
  const parentOptions = useMemo(() => {
    const exclude = draft.id ? subtreeIds(world.regions, draft.id) : new Set()
    return world.regions.filter((r) => !exclude.has(r.id)).map((r) => ({ id: r.id, label: `${'　'.repeat(regionDepth(world.regions, r))}${r.name}（${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.layerId && r.layerId !== T.defaultLayerId ? ` · ${layerName(world, r.layerId)}` : ''}）` }))
  }, [world.regions, draft.id])
  const save = async () => {
    if (!draft.name.trim()) { toast('给这片区域起个名字。', 'error'); return }
    setSaving(true)
    try {
      const payload = { ...(draft.id ? { id: draft.id } : {}), name: draft.name.trim(), kind: draft.kind, natureType: draft.natureType, parentId: draft.parentId || null, layerId: draft.layerId || T.defaultLayerId, overlay: draft.kind === 'nature' ? !!draft.overlay : false, x: Number(draft.x), y: Number(draft.y), rx: Number(draft.rx), ry: Number(draft.ry), color: draft.color.trim(), notes: draft.notes, icon: draft.icon || '' }
      const res = await api('region.save', { worldId: world.id, item: payload }); applyResult(res); onClose(); toast(draft.id ? '区域已更新' : '新区域已放到地图上', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: '删除这个区域？', message: `「${draft.name}」会被删除；它的子区域会改挂到上一级，归在它下面的灵感、章节、人物与设定会移到上一级（或变成未归属），道路连接也会被移除。`, danger: true, confirmLabel: '删除区域',
    onConfirm: async () => { try { const res = await api('region.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('区域已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  return h(Modal, {
    title: draft.id ? '编辑区域' : '新增区域', subtitle: '区域属于某个空间层级；楼层/房间可用来画一栋屋子的四层，而地下世界、浮空城可以用独立层级 + 区域表达。', icon: 'map', size: 'lg', onClose, dirty,
    footer: [
      draft.id ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'note', className: 'wl-foot-note' }, '位置、大小都是地图 1600×1000 坐标里的数值，也可以回地图用「布局编辑」拖动。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (draft.id ? '保存修改' : '创建区域')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '区域名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：盐汐港 / 回澜街 / 忘川林 / 沉灯地宫 1 层', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '类型' }, h('select', { className: 'wl-select', value: draft.kind, onChange: (e) => changeKind(e.target.value) }, T.regionOrder.map((k) => h('option', { key: k, value: k, label: T.regionKinds[k] })))),
      h(Field, { label: '所在空间层级', hint: '地下世界选「地下」层，浮空城选「天空」层；室内楼层选「室内/楼层」层或具体层级。' },
        h('select', { className: 'wl-select', value: draft.layerId, onChange: (e) => set('layerId', e.target.value) }, (world.layers || []).map((l) => h('option', { key: l.id, value: l.id, label: `${l.name}（${(T.layerKinds[l.kind] || {}).label || l.kind}）` })))),
      draft.kind === 'nature' ? h(Field, { label: '自然地理类型' }, h('select', { className: 'wl-select', value: draft.natureType, onChange: (e) => set('natureType', e.target.value) }, Object.entries(T.natureTypes).map(([k, v]) => h('option', { key: k, value: k, label: v })))) : h(Field, { label: '上级区域', hint: '例如：城市属于国家，街道属于区' }, h('select', { className: 'wl-select', value: draft.parentId || '', onChange: (e) => set('parentId', e.target.value || null) }, h('option', { value: '', label: '无（顶级）' }), parentOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))),
      draft.kind === 'nature' ? h(Field, { label: '上级区域（可选）', hint: '可以挂在某个国家/大陆下，也可以不挂' }, h('select', { className: 'wl-select', value: draft.parentId || '', onChange: (e) => set('parentId', e.target.value || null) }, h('option', { value: '', label: '无（独立自然区域）' }), parentOptions.map((o) => h('option', { key: o.id, value: o.id, label: o.label })))) : null,
      h(Field, { label: '备注' }, h('input', { className: 'wl-input', value: draft.notes, placeholder: '一句话说明它的气质或叙事作用', onChange: (e) => set('notes', e.target.value) })),
      draft.kind === 'nature' ? h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.overlay, onChange: (v) => set('overlay', v), label: '作为叠层绘制', hint: '开启后以虚线半透明叠层显示，不遮挡行政区；关闭后与普通区域一样绘制。' })) : null),
    h(Field, { label: '区域图标', className: 'wl-span-2', hint: '自动按区域类型/自然类型关联（如城市、森林、海洋）；手动选择会覆盖。显示在边栏区域树、地图标签和详情卡上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'region', { kind: draft.kind, natureType: draft.natureType, name: draft.name }), groups: ['region', 'nature', 'world', 'content'] })),
    h('div', { className: 'wl-form-section' },
      h('div', { className: 'wl-form-section-title' }, '地图布局'),
      h('div', { className: 'wl-form-grid cols-3' },
        h(Field, { label: '中心 X（0–1600）' }, h('input', { className: 'wl-input', type: 'number', value: draft.x, onChange: (e) => set('x', e.target.value) })),
        h(Field, { label: '中心 Y（0–1000）' }, h('input', { className: 'wl-input', type: 'number', value: draft.y, onChange: (e) => set('y', e.target.value) })),
        h(Field, { label: '颜色' }, h('div', { className: 'wl-row', style: { gap: 5 } },
          h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#3d9a8b', onChange: (e) => set('color', e.target.value), style: { width: 36, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }),
          h('div', { className: 'wl-row', style: { gap: 4 } }, T.regionPalette.map((c) => h('button', { key: c, type: 'button', title: c, onClick: () => set('color', c), style: { width: 18, height: 18, borderRadius: '50%', background: c, border: draft.color === c ? '2px solid var(--wl-text)' : '2px solid transparent', cursor: 'pointer', padding: 0 } }))))),
        h(Field, { label: '横向半径 rx（12–700）' }, h('input', { className: 'wl-input', type: 'number', value: draft.rx, onChange: (e) => set('rx', e.target.value) })),
        h(Field, { label: '纵向半径 ry（10–600）' }, h('input', { className: 'wl-input', type: 'number', value: draft.ry, onChange: (e) => set('ry', e.target.value) }))),
      h('p', { className: 'wl-small wl-muted', style: { margin: '10px 0 0', lineHeight: 1.6 } }, '提示：轮廓由区域名称生成；想要更精细的排布，保存后回到地图点「布局编辑」直接拖动，或在上面调整中心与半径。'))
  )
}

/* ------------------------------------------------------------------ */
/* Relationship editors                                                */
/* ------------------------------------------------------------------ */

function RelationModal({ relation, fromId, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const [draft, setDraft] = useState(() => ({ id: relation && relation.id ? relation.id : undefined, from: (relation && relation.from) || fromId || (world.characters[0] && world.characters[0].id) || '', to: (relation && relation.to) || '', kind: (relation && relation.kind) || 'ally', label: (relation && relation.label) || '', notes: (relation && relation.notes) || '' }))
  const [saving, setSaving] = useState(false)
  const dirty = useDirtyBaseline(draft)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.from || !draft.to) { toast('选择关系两端的角色。', 'error'); return }
    if (draft.from === draft.to) { toast('角色不能和自己建立关系。', 'error'); return }
    setSaving(true)
    try { const res = await api('relation.save', { worldId: world.id, item: { ...(draft.id ? { id: draft.id } : {}), from: draft.from, to: draft.to, kind: draft.kind, label: draft.label, notes: draft.notes } }); applyResult(res); onClose(); toast(draft.id ? '关系已更新' : '关系已建立', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: draft.id ? '编辑人物关系' : '添加人物关系', icon: 'link', size: 'sm', onClose, dirty,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : '保存关系')],
  },
    h('div', { className: 'wl-col', style: { gap: 12 } },
      h('div', { className: 'wl-form-grid' },
        h(Field, { label: '角色 A' }, h('select', { className: 'wl-select', value: draft.from, onChange: (e) => set('from', e.target.value) }, world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name })))),
        h(Field, { label: '角色 B' }, h('select', { className: 'wl-select', value: draft.to, onChange: (e) => set('to', e.target.value) }, h('option', { value: '', label: '选择角色' }), world.characters.filter((c) => c.id !== draft.from).map((c) => h('option', { key: c.id, value: c.id, label: c.name }))))),
      h(Field, { label: '关系类型' }, h('div', { className: 'wl-type-pills' }, T.relationList.map((k) => h(Chip, { key: k, color: T.relationKinds[k].color, active: draft.kind === k, onClick: () => { set('kind', k); if (!draft.label || Object.values(T.relationKinds).some((x) => x.label === draft.label)) set('label', T.relationKinds[k].label) } }, T.relationKinds[k].label)))),
      h(Field, { label: '关系说明', hint: '会显示在关系网的连线上，越短越清楚。' }, h('input', { className: 'wl-input', value: draft.label, placeholder: '如：旧友 / 互相责怪 / 记忆交易', onChange: (e) => set('label', e.target.value) })),
      h(Field, { label: '备注（可选）' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.notes, onChange: (e) => set('notes', e.target.value) })),
      draft.id ? h('div', null, h(Btn, { size: 'sm', variant: 'danger', icon: 'trash', onClick: () => { confirm({ title: '删除这条关系？', danger: true, confirmLabel: '删除关系', onConfirm: async () => { try { const res = await api('relation.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('关系已删除', 'success') } catch (err) { toast(err.message, 'error') } } }) } }, '删除这条关系')) : null)
  )
}

function RelationsModal({ charId, onClose }) {
  const { world, openModal, applyResult, toast, confirm } = useApp()
  const c = charOf(world, charId)
  const list = world.relations.filter((r) => r.from === charId || r.to === charId)
  const name = (id) => (charOf(world, id) || {}).name || '?'
  const remove = (r) => confirm({ title: '删除这条关系？', message: `${name(r.from)} — ${r.label || (T.relationKinds[r.kind] || {}).label} — ${name(r.to)}`, danger: true, confirmLabel: '删除', onConfirm: async () => { try { const res = await api('relation.delete', { worldId: world.id, id: r.id }); applyResult(res); toast('关系已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: `管理关系 · ${c ? c.name : ''}`, subtitle: '这里只列出基础关系；章节事件在时间轴里建立的关系不会被删除。', icon: 'link', size: 'md', onClose,
    footer: [h(Btn, { key: 'add', variant: 'primary', icon: 'plus', onClick: () => openModal('relation', { fromId: charId }) }, '添加关系'), h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    list.length === 0 ? h(EmptyState, { icon: 'link', title: '还没有基础关系', desc: '点「添加关系」把人物连起来。', compact: true }) :
      h('div', { className: 'wl-col', style: { gap: 6 } }, list.map((r) => {
        const other = r.from === charId ? r.to : r.from; const kind = T.relationKinds[r.kind] || T.relationKinds.other
        return h('div', { key: r.id, className: 'wl-row', style: { justifyContent: 'space-between', border: '1px solid var(--wl-border)', borderRadius: 9, padding: '7px 9px' } },
          h('div', { className: 'wl-row', style: { gap: 7 } },
            h('span', { className: 'wl-chip', style: { '--chip-color': kind.color } }, h('span', { className: 'wl-chip-dot' }), kind.label),
            h('span', { className: 'wl-small' }, h('b', null, name(r.from)), ' ↔ ', h('b', null, name(r.to)), r.label ? h('span', { className: 'wl-muted' }, ` · ${r.label}`) : null)),
          h('div', { className: 'wl-row', style: { gap: 2 } }, h(IconBtn, { icon: 'edit', label: '编辑关系', onClick: () => openModal('relation', { relation: r }) }), h(IconBtn, { icon: 'trash', label: '删除关系', onClick: () => remove(r) })))
      }))
  )
}

/* ---- 07-stories.js ---- */
/* Story workshop: series → chapters (full prose per chapter), lore library, world events, and their editors. */

function draftFromChapter(ch) {
  return {
    seriesId: ch.seriesId || '', order: ch.order ?? 0, title: ch.title || '', summary: ch.summary || '', content: ch.content || '',
    povCharacterId: ch.povCharacterId || '', regionId: ch.regionId || '', layerId: ch.layerId || '',
    timeLabel: (ch.time && ch.time.label) || '', timeFrom: ch.time && ch.time.from !== null && ch.time.from !== undefined ? ch.time.from : '',
    timeTo: ch.time && ch.time.to !== null && ch.time.to !== undefined ? ch.time.to : '',
    reliability: (ch.time && ch.time.reliability) || 'approx', timeNote: (ch.time && ch.time.note) || '',
    worldAt: ch.worldAt !== null && ch.worldAt !== undefined ? ch.worldAt : '',
    linked: [...(ch.linkedInspirationIds || [])], characters: [...(ch.characterIds || [])], brief: ch.brief || '',
    joinId: ch.joinId || '', threads: ch.threads || '', knowledge: ch.knowledge || '',
  }
}

function wordCount(text) { return (cleanText(text).match(/[\u4e00-\u9fff]|[A-Za-z0-9]+/g) || []).length }

function SeriesBadge({ series }) {
  if (!series) return null
  const meta = T.seriesKinds[series.kind] || T.seriesKinds.other
  return h('span', { className: 'wl-badge', style: { color: meta.color, borderColor: `color-mix(in srgb, ${meta.color} 40%, transparent)` }, title: '系列类型：可主线、POV 视角线、支线、前传等；不同 POV 可以拆成不同系列' }, meta.label)
}

function StoryWorkshopPage() {
  const app = useApp()
  const { world, analysis, applyResult, toast, openModal, confirm, openInWorkshop, workshopFocus } = app
  const prefs = loadPrefs()
  const initialTab = ['lore', 'events', 'timeline'].includes(prefs.storyTab) ? prefs.storyTab : 'chapters'
  const [subTab, setSubTabState] = useState(initialTab)
  const seriesList = useMemo(() => (world.series || []).slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)), [world.series])
  const memory=loomLibraryState(world.id)
  const lastChapter=world.chapters.find(c=>c.id===memory.lastChapter)
  const [selectedSeriesId, setSelectedSeriesId] = useState(() => lastChapter?.seriesId||seriesList[0]?.id || null)
  const [selectedChapterId, setSelectedChapterId] = useState(() => {
    if(lastChapter)return lastChapter.id
    const s = seriesList[0]; if (!s) return null
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    return chs[0]?.id || null
  })
  const selectedChapter = selectedChapterId ? chapterOf(world, selectedChapterId) : null
  const selectedSeries = selectedSeriesId ? seriesOf(world, selectedSeriesId) : null
  const [chDraft, setChDraft] = useState(() => (selectedChapter ? draftFromChapter(selectedChapter) : null))
  const chapterBaseline = useRef(selectedChapter)
  const resetChapterDraft = (ch) => { chapterBaseline.current = ch; setChDraft(ch ? draftFromChapter(ch) : null) }
  const setDraft = (patch) => setChDraft((d) => ({ ...d, ...patch }))
  const sameChapter = chapterBaseline.current && chapterBaseline.current.id === selectedChapter?.id
  const chDirty = !!(sameChapter && chDraft) && JSON.stringify(chDraft) !== JSON.stringify(draftFromChapter(chapterBaseline.current))
  const ink = useWritingDesk(app, selectedChapter, chDraft, setDraft, chapterBaseline, resetChapterDraft, chDirty)
  const editDirty = chDirty || ink.dirty
  const [choice, setChoice] = useState(null)
  const [collapsedSeries, setCollapsedSeries] = useState(() => new Set())
  const [saving, setSaving] = useState(false)
  const [nleDragId, setNleDragId] = useState(null)
  const [briefBusy, setBriefBusy] = useState(false)
  const [focusLoreId, setFocusLoreId] = useState(null)
  const [coverOpen, setCoverOpen] = useState(false)
  const writingIME = useRef(false)
  const inkLayoutRef = useRef(null)
  const [width,Width]=useState(window.innerWidth),[navOverride,Nav]=useState(null),[drawer,Drawer]=useState(false)
  const [selection,Selection]=useState(false)
  const narrow=width<900,showNav=navOverride??(width>=1200||!selectedChapter)
  const [format,Format]=useState(()=>loadPrefs().loomFormat||{line:1.95,measure:780,rail:345,nav:240})
  function tune(k,v){const next={...format,[k]:Number(v)};Format(next);savePrefs({loomFormat:next})}
  const [settings,Settings]=useState(false)
  const selectedSide=useRef(ink.side)
  const paper=useRef()
  const co=()=>{ink.openAssistant();Drawer(true);Nav(narrow?false:navOverride)}
  React.useLayoutEffect(()=>{
    if(!selectedChapterId||!paper.current)return
    memory.lastChapter=selectedChapterId
    const el=paper.current,key='scroll-'+selectedChapterId+'-'+ink.working
    const y=memory[key]||0
    const timer=requestAnimationFrame(()=>{el.scrollTop=y})
    Selection(false)
    return()=>{cancelAnimationFrame(timer);memory[key]=el.scrollTop}
  },[selectedChapterId,ink.working,subTab])
  useEffect(()=>{if(narrow&&ink.side!==selectedSide.current)Drawer(true);selectedSide.current=ink.side},[ink.side,narrow])
  useEffect(() => {
    const layout = inkLayoutRef.current
    const viewport = layout?.closest('.wl-main')
    if (!layout || !viewport || subTab !== 'chapters') return
    const bar = layout.previousElementSibling
    const update = () => {
      Width(viewport.clientWidth)
      const available = Math.max(340, Math.floor(viewport.getBoundingClientRect().bottom - layout.getBoundingClientRect().top - viewport.scrollTop))
      layout.style.setProperty('--ink-desktop-height', available + 'px')
    }
    const ro = typeof ResizeObserver==='function' ? new ResizeObserver(update) : null
    ro?.observe(viewport); if(bar)ro?.observe(bar)
    window.addEventListener('resize',update); update()
    return () => { ro?.disconnect();window.removeEventListener('resize',update) }
  }, [subTab])
  useEffect(() => {
    const f = ink.field.current
    if(!f || subTab!=='chapters')return
    const grow=()=>{f.style.height='auto';f.style.height=Math.max(335,Math.min(9000,f.scrollHeight+5))+'px'}
    const ro=typeof ResizeObserver==='function' ? new ResizeObserver(grow) : null
    if(f.parentElement)ro?.observe(f.parentElement)
    grow();return()=>ro?.disconnect()
  },[subTab,selectedChapterId,ink.text,ink.font,format,showNav])
  const [loreQuery, setLoreQuery] = useState('')
  const [loreCat, setLoreCat] = useState('all')
  const dirtyRef = useRef(false); dirtyRef.current = editDirty
  const savingRef = useRef(false)
  useEffect(() => {
    const base = chapterBaseline.current
    if (!selectedChapter) { if (base) resetChapterDraft(null); return }
    if (base?.id !== selectedChapter.id || (base.updatedAt !== selectedChapter.updatedAt && !dirtyRef.current && !savingRef.current)) resetChapterDraft(selectedChapter)
  }, [selectedChapter])
  useEffect(() => {
    if (!app.setLeaveGuard) return undefined
    app.setLeaveGuard(() => (dirtyRef.current ? { title: '离开故事工坊？', message: '当前章节还有未保存的正文、草稿或资料。离开前可以回到编辑器保存或导出。' } : null))
    return () => { if (app.setLeaveGuard) app.setLeaveGuard(null) }
  }, [app.setLeaveGuard])
  useEffect(() => {
    const onBefore = (e) => { if (dirtyRef.current) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', onBefore)
    return () => window.removeEventListener('beforeunload', onBefore)
  }, [])
  useEffect(() => {
    if (subTab !== 'lore' || !focusLoreId) return undefined
    const timer = setTimeout(() => { try { const el = document.getElementById(`wl-lore-${focusLoreId}`); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' }) } catch {} }, 80)
    return () => clearTimeout(timer)
  }, [subTab, focusLoreId, world.lore.length])
  useEffect(() => {
    if (!workshopFocus) return
    if (workshopFocus.kind === 'lore') {
      setSubTabState('lore'); setLoreCat('all'); setLoreQuery(''); setFocusLoreId(workshopFocus.id || null)
    } else if (workshopFocus.kind === 'chapter') {
      const ch = chapterOf(world, workshopFocus.id)
      if (ch) { if (ch.id === selectedChapterId) changeSubTab('chapters'); else requestChapter(ch.id) }
    } else if (workshopFocus.kind === 'series') {
      setSubTabState('chapters')
      const s = seriesOf(world, workshopFocus.id)
      if (s) requestSeries(s.id)
    }
    if (app.setWorkshopFocus) app.setWorkshopFocus(null)
  }, [workshopFocus && workshopFocus.nonce])

  const changeSubTab = (v) => {
    if (v === subTab) return
    const go = () => { setSubTabState(v); savePrefs({ storyTab: v }) }
    if (!editDirty) { go(); return }
    setChoice({ title: '当前章节有未保存的修改', message: '切换页签前要怎么处理这些修改？', options: [
      { label: '保存并切换', variant: 'primary', onClick: async () => { if (await saveCurrent()) go() } },
      { label: '放弃并切换', variant: 'danger', onClick: () => { ink.clear(); resetChapterDraft(selectedChapter); go() } },
      { label: '继续编辑', variant: 'ghost', onClick: () => {} },
    ] })
  }
  const openChapterNow = (id) => {
    if(width<1200)Nav(false)
    const ch = chapterOf(world, id)
    if (!ch) { setSelectedChapterId(null); resetChapterDraft(null); return }
    resetChapterDraft(ch); setSelectedSeriesId(ch.seriesId); setSelectedChapterId(ch.id); setSubTabState('chapters')
  }
  const openSeriesNow = (id) => { setSelectedSeriesId(id); setSelectedChapterId(null); resetChapterDraft(null); setSubTabState('chapters') }
  const guardAction = (fn) => {
    if (!editDirty) { fn(); return }
    setChoice({ title: '当前章节有未保存的修改', message: '继续操作前要怎么处理这些修改？', options: [
      { label: '保存并继续', variant: 'primary', onClick: async () => { if (await saveCurrent()) fn() } },
      { label: '放弃并继续', variant: 'danger', onClick: () => { ink.clear(); resetChapterDraft(selectedChapter); fn() } },
      { label: '继续编辑', variant: 'ghost', onClick: () => {} },
    ] })
  }
  const requestChapter = (id) => {
    if (id === selectedChapterId) return
    guardAction(() => openChapterNow(id))
  }
  const requestSeries = (id) => {
    const chs = world.chapters.filter((c) => c.seriesId === id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    guardAction(() => { if (chs[0]) openChapterNow(chs[0].id); else openSeriesNow(id) })
  }
  const saveCurrent = async (reference) => {
    if (!selectedChapter || !chDraft || savingRef.current || ink.busy) return false
    if (ink.working) return !!(await ink.savePaper())
    if (!chDraft.seriesId) { toast('章节必须属于一个系列。', 'error'); return false }
    savingRef.current = true; setSaving(true)
    try {
      const payload = {
        id: selectedChapter.id, expected: chapterBaseline.current?.updatedAt ?? selectedChapter.updatedAt, seriesId: chDraft.seriesId, order: Number(chDraft.order) || 0, title: chDraft.title.trim() || `第 ${(Number(chDraft.order) || 0) + 1} 章`,
        summary: chDraft.summary, content: chDraft.content, povCharacterId: chDraft.povCharacterId || null, regionId: chDraft.regionId || null, layerId: chDraft.layerId || '',
        linkedInspirationIds: chDraft.linked, characterIds: chDraft.characters,
        time: { label: chDraft.timeLabel, from: parseNumField(chDraft.timeFrom), to: parseNumField(chDraft.timeTo), reliability: chDraft.reliability, note: chDraft.timeNote },
        worldAt: parseNumField(chDraft.worldAt),
        brief: chDraft.brief || '', joinId: chDraft.joinId, threads: chDraft.threads, knowledge: chDraft.knowledge,
      }
      if(Array.isArray(reference?.linked)){payload.linkedInspirationIds=reference.linked;if(reference.characters)payload.characterIds=reference.characters;if(reference.regionId!==undefined){payload.regionId=reference.regionId||null;payload.layerId=world.regions.find(r=>r.id===reference.regionId)?.layerId||''}}
      const res = await api('chapter.save', { worldId: world.id, item: payload })
      if (!res?.item) throw Error('服务器未确认保存，局部输入未清除。')
      resetChapterDraft(res.item)
      applyResult(res)
      setSelectedSeriesId(res.item.seriesId); setSelectedChapterId(res.item.id)
      toast('本章已保存到本地（顶栏撤销 / Ctrl+Z 可撤回这一版）', 'success')
      return true
    } catch (err) { await ink.handleSaveError(err); return false }
    finally { savingRef.current = false; setSaving(false) }
  }
  const createChapter = async (seriesId) => {
    const s = seriesOf(world, seriesId); if (!s) { toast('先新建一个系列。', 'error'); return }
    try {
      const chs = world.chapters.filter((c) => c.seriesId === seriesId)
      const order = chs.reduce((m, c) => Math.max(m, Number(c.order) || 0), -1) + 1
      const res = await api('chapter.save', { worldId: world.id, item: { seriesId, order, title: `第 ${order + 1} 章`, content: '', summary: '', time: { label: '', from: null, to: null, reliability: 'fuzzy', note: '' } } })
      applyResult(res)
      resetChapterDraft(res.item); setSelectedSeriesId(res.item.seriesId); setSelectedChapterId(res.item.id); setSubTabState('chapters')
      setCollapsedSeries((prev) => { const n = new Set(prev); n.delete(seriesId); return n })
      toast('已新建章节，正文可以直接在这里写', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const requestCreateChapter = (seriesId) => guardAction(() => { createChapter(seriesId) })
  const addEventForChapter = () => { if (!selectedChapter) return; openModal('event', { preset: { seriesId: selectedChapter.seriesId, chapterId: selectedChapter.id, at: Number(chDraft && chDraft.worldAt !== '' ? chDraft.worldAt : (world.time.now ?? 0)), regionId: selectedChapter.regionId } }) }
  const generateBrief = async () => {
    if (briefBusy || !selectedChapterId) return
    setBriefBusy(true)
    try {
      const res = await api('ai.generateBrief', { worldId: world.id, chapterId: selectedChapterId })
      setDraft({ brief: res.brief || '' })
      toast('AI 写作指导已生成并填入「本章简报」；可以修改，记得保存本章', 'success')
    } catch (err) { toast(err.message, 'error') } finally { setBriefBusy(false) }
  }

  const chapterEvents = selectedChapter ? world.events.filter((e) => e.chapterId === selectedChapter.id).sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0)) : []
  const chapterEventBuckets = eventBucketsOf(chapterEvents)
  const allEventBuckets = eventBucketsOf(world.events || [])
  const reorderEventGroup = async (ids) => {
    try {
      const res = await api('event.reorder', { worldId: world.id, ids })
      applyResult(res); toast(res.state?.worlds?.find(w=>w.id===world.id)?.chapters?.some(ch=>ch.timelineReview?.length)?'事件顺序已调整 · 请到故事工坊复核正文（Ctrl+Z 撤回）':'事件顺序已调整（Ctrl+Z 撤回）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const dropNleEvent = (group, targetId) => {
    if (!nleDragId || nleDragId === targetId) return
    const ids = group.events.map((e) => e.id)
    const from = ids.indexOf(nleDragId); const to = ids.indexOf(targetId)
    if (from < 0 || to < 0) return
    ids.splice(from, 1); ids.splice(to, 0, nleDragId)
    setNleDragId(null); reorderEventGroup(ids)
  }
  const renderNleRow = (group, opts = {}) => h('div', { className: 'wl-nle-row', 'data-bucket': group.bucket },
    h('div', { className: 'wl-nle-year' }, h('span', null, `${group.bucket}`), h('small', null, world.time.unit || '年')),
    h('div', { className: 'wl-nle-clips' }, group.events.map((e, idx) => {
      const ch = e.chapterId ? chapterOf(world, e.chapterId) : null
      const subText = opts.showChapter
        ? [ch ? `《${ch.title}》` : '世界事件', e.summary ? excerpt(e.summary, 56) : ''].filter(Boolean).join(' · ')
        : (e.summary ? excerpt(e.summary, 64) : `${(e.effects || []).length} 项状态变化`)
      return h('div', {
        key: e.id, className: cls('wl-nle-clip', nleDragId === e.id && 'dragging'), draggable: true, 'data-event-id': e.id,
        title: `事件 ${idx + 1} · ${e.title}${e.summary ? `：${e.summary}` : ''}（拖动改变同一年内的编年顺序；点击编辑）`,
        onDragStart: (ev) => { setNleDragId(e.id); try { ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', e.id) } catch (_) {} },
        onDragEnd: () => setNleDragId(null),
        onDragOver: (ev) => { ev.preventDefault(); try { ev.dataTransfer.dropEffect = 'move' } catch (_) {} },
        onDrop: (ev) => { ev.preventDefault(); dropNleEvent(group, e.id) },
        onClick: () => openModal('event', { item: e }),
      },
        h('div', { className: 'wl-nle-clip-head' },
          h(Icon, { name: 'drag', size: 11 }), h('span', { className: 'wl-nle-clip-num' }, `事件 ${idx + 1}`),
          h(Icon, { name: 'edit', size: 11 })),
        h('div', { className: 'wl-nle-clip-title' }, e.title || '未命名事件'),
        h('div', { className: 'wl-nle-clip-sub' }, subText || `${(e.effects || []).length} 项状态变化`),
        h('div', { className: 'wl-nle-clip-foot' },
          (e.participantIds || []).length ? h('span', { className: 'wl-badge' }, `${e.participantIds.length} 人`) : null,
          (e.effects || []).length ? h('span', { className: 'wl-badge' }, `${e.effects.length} 项变化`) : null)
      )
    })))
  const seriesTimelineInfo = (selectedSeries && selectedChapter) ? seriesTimeline(world, selectedSeries.id) : null
  const fuzzPreview = (() => {
    if (!selectedSeries || !chDraft) return null
    const tl = seriesTimeline(world, selectedSeries.id)
    const prev = tl.chapterTimes.filter((c) => c.chapterId !== selectedChapter?.id && (Number(c.order) || 0) < (Number(chDraft.order) || 0)).sort((a, b) => a.order - b.order)
    const cursor = prev.length ? prev[prev.length - 1].to : tl.start
    const gap = (selectedSeries.timeline && Number(selectedSeries.timeline.gap)) || 1
    return { from: cursor + gap, unit: tl.unit }
  })()
  const draftHasCoords = chDraft && (chDraft.timeFrom !== '' || chDraft.timeTo !== '')
  const draftFromNum = chDraft ? parseNumField(chDraft.timeFrom) : null
  const draftToNum = chDraft ? parseNumField(chDraft.timeTo) : null
  const seriesStyleRef = selectedSeries ? (world.styleRefs || []).find((s) => s.id === selectedSeries.styleRefId) : null
  const chapterTimeText = selectedChapter ? (selectedChapter.time && selectedChapter.time.label) || '未设置时间标签' : ''
  const selectedStatus = (() => {
    if (!selectedChapter || !seriesTimelineInfo) return null
    const ct = seriesTimelineInfo.chapterTimes.find((c) => c.chapterId === selectedChapter.id)
    const tl = seriesTimelineInfo
    const tNow = numOrNull(world.time && world.time.now) ?? 0
    return { ct, tl, worldAt: selectedChapter.worldAt }
  })()

  /* ------------------------------ left navigator ------------------------------ */
  const navSeriesNodes = seriesList.map((s) => {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const collapsed = collapsedSeries.has(s.id)
    const activeSeries = selectedSeriesId === s.id
    const tl = seriesTimeline(world, s.id)
    const pov = charOf(world, s.povCharacterId)
    const chapterButtons = chs.map((ch) => h('button', {
      key: ch.id, type: 'button', className: cls('wl-nav-chapter', selectedChapterId === ch.id && 'is-active'), onClick: () => requestChapter(ch.id), title: ch.summary || ch.title,
    },
      h('span', { className: 'wl-nav-chapter-order' }, String((Number(ch.order) || 0) + 1).padStart(2, '0')),
      h('span', { className: 'wl-nav-chapter-copy' },
        h('span', { className: 'wl-nav-chapter-title' }, ch.timelineReview?.length?'● 待复核 · ':'', ch.title || '未命名章节'),
        h('span', { className: 'wl-nav-chapter-sub' }, `${ch.time && ch.time.label ? excerpt(ch.time.label, 14) : '时间未定'}${ch.content ? ` · ${wordCount(ch.content)} 字` : ' · 无正文'}`))))
    const chapterArea = collapsed ? null : (chs.length === 0
      ? h('div', { className: 'wl-nav-chapters-empty' }, '还没有章节。', h('button', { type: 'button', className: 'wl-linkbtn', onClick: () => requestCreateChapter(s.id) }, '写第一章'))
      : h('div', { className: 'wl-nav-chapters' }, chapterButtons))
    return h('div', { key: s.id, className: cls('wl-nav-series', activeSeries && 'is-active') },
      h('div', { className: 'wl-nav-series-head' },
        h('button', { type: 'button', className: 'wl-tree-caret', title: collapsed ? '展开章节' : '折叠章节', onClick: () => setCollapsedSeries((prev) => { const n = new Set(prev); if (n.has(s.id)) n.delete(s.id); else n.add(s.id); return n }), 'aria-expanded': !collapsed }, h(Icon, { name: collapsed ? 'chevronRight' : 'chevronDown', size: 12 })),
        h('button', { type: 'button', className: 'wl-nav-series-main', onClick: () => requestSeries(s.id) },
          h('span', { className: 'wl-series-dot', style: { background: s.color || '#3b6ea5' } }),
          h('span', { className: 'wl-nav-series-name' }, s.title),
          s.affectsWorld ? h('span', { className: 'wl-side-flag', title: '影响世界：同时属于故事世界' }, '世') : null),
        h('span', { className: 'wl-nav-series-count' }, `${chs.length} 章`),
        h('button', { type: 'button', className: 'wl-row-act', title: '编辑系列设置', onClick: () => openModal('series', { item: s }) }, h(Icon, { name: 'edit', size: 12 })),
        h('button', { type: 'button', className: 'wl-row-act', title: '在本系列新建章节', onClick: () => requestCreateChapter(s.id) }, h(Icon, { name: 'plus', size: 13 }))),
      h('div', { className: 'wl-nav-series-meta' }, h(SeriesBadge, { series: s }), pov ? h('span', { className: 'wl-tiny wl-dim' }, `主 POV · ${pov.name}`) : null, tl && tl.fuzzyCount ? h('span', { className: 'wl-tiny wl-dim' }, `${tl.fuzzyCount} 章模糊顺延`) : null),
      chapterArea)
  })
  const chapterPeople = selectedChapter ? Array.from(new Set([selectedChapter.povCharacterId,...(selectedChapter.characterIds || [])])).filter(Boolean).map(id=>charOf(world,id)).filter(Boolean) : []
  const chapterRegion = selectedChapter?.regionId ? regionOf(world, selectedChapter.regionId) : null
  const chapterInspirations = (selectedChapter?.linkedInspirationIds || []).map(id=>inspOf(world,id)).filter(Boolean)
  const nav = h('aside', { className: 'wl-story-nav', 'aria-label':'作品、主线与章节' },
    h(InkWorkshopIdentity,{world,currentSeries:selectedSeries,openAssetPicker:()=>setCoverOpen(true)}),
    h('section',{className:'ink-workshop-mainline','aria-label':'作品主线'},ink.progress),
    h('div', { className: 'wl-story-nav-head' },
      h('div', { className: 'wl-story-nav-title' }, h(Icon, { name: 'book', size: 15 }), '主线与章节'),
      h('button', { type: 'button', className: 'wl-row-act', title: '新建系列', 'aria-label': '新建系列', onClick: () => openModal('series', {}) }, h(Icon, { name: 'plus', size: 14 }))),
    seriesList.length === 0
      ? h('div', { className: 'wl-nav-empty' }, h('p', null, '还没有系列。一个系列可以只有一章，也可以有几百章；不同 POV、不同时间线的叙事可以拆成不同系列。'), h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('series', {}) }, '新建第一个系列'))
      : h('div', { className: 'wl-story-nav-list' }, navSeriesNodes),
    selectedChapter ? h('section',{className:'ink-workshop-chapter-context','aria-label':'本章资料'},
      h('strong',null,'本章资料'),
      chapterRegion ? h('button',{type:'button',className:'ink-button',onClick:()=>app.openMapRecord('chapter',selectedChapterId)},h(Icon,{name:'map',size:14}),chapterRegion.name) : h('small',null,'本章尚未关联地点'),
      ...chapterPeople.map(c=>h('button',{key:'person-'+c.id,type:'button',className:'ink-button',onClick:()=>openModal('character',{item:c})},h(Icon,{name:'people',size:14}),c.name)),
      ...chapterInspirations.map(i=>h('button',{key:'ref-'+i.id,type:'button',className:'ink-button',onClick:()=>openModal('inspiration',{item:i})},h(Icon,{name:'sparkles',size:14}),i.title || '关联灵感')),
      !chapterPeople.length && !chapterInspirations.length ? h('small',null,'可在右栏「资料」关联人物和灵感。') : null) : null)

  /* ------------------------------ chapter workspace --------------------------- */
  const changes=selectedChapter?.timelineReview||[]
  const promptTimeline=()=>{
    const pos=ink.captureSelection()
    if(!pos||pos.a===pos.b){toast('请先在正文中选中需要调整的段落','info');ink.field.current?.focus();return}
    ink.openAssistant('请根据最新事件调整选段，只改有冲突的地方，保留倒叙和人物口吻。以下是事件记录：'+changes.map(c=>'原：'+c.before+'；现：'+c.after).join('\n'))
    Drawer(true);Nav(narrow?false:navOverride)
  }
  const acknowledge=async()=>{
    try{applyResult(await api('timeline.ack',{worldId:world.id,chapterId:selectedChapter.id,revision:selectedChapter.timelineRevision}))}
    catch(e){toast(e.message,'error')}
  }
  const chapterEditor = selectedChapter && chDraft ? h('section', { className: cls('wl-ch-editor', 'ink-desk', ink.focused && 'is-focused') },
    h('div', { className: 'wl-ch-editor-body' },
      h('section', { className:'wl-ch-main', 'aria-label':'章节文稿区' },
        h('header', { className:'ink-manuscript-bar' },
          h(Icon,{name:'book',size:15}),h('b',null,selectedSeries?.title||'未命名系列'),
          h('span',{className:'ink-crumb'},'第 '+((Number(selectedChapter.order)||0)+1)+' 章'),
          h('span',{className:'ink-grow'}),ink.toolbar,h(Btn,{size:'sm',onClick:()=>Settings(true)},'排版')),
        h('div',{className:'ink-manuscript-mode','aria-label':'正文与草稿切换'},
          ink.modeTools,
          h('button',{type:'button',className:'ink-button ink-primary',onClick:saveCurrent,disabled:saving||ink.busy||!editDirty,title:'Ctrl/⌘ + Enter'},(saving||ink.busy)?'保存中…':ink.working?'保存草稿':'保存正文')),
        changes.length>0&&h('details',{className:'loom-tl-review',style:{background:'#fff4dc',color:'#684116',padding:'6px 12px',fontSize:13,maxHeight:'32%',overflow:'auto',flexShrink:0}},
          h('summary',{style:{cursor:'pointer'}},'时间线有变动 · 正文待复核（'+changes.length+'）'),
          changes.map(x=>h('div',{key:x.key,style:{overflowWrap:'anywhere',margin:'6px 0'}},h('b',null,x.scope),h('div',null,'原：'+x.before),h('div',null,'现：'+x.after))),
          h('div',null,'正文未自动修改。可手动修订，或先选中正文，再交给共创助手。'),
          h(Btn,{size:'sm',disabled:ink.working,onMouseDown:e=>e.preventDefault(),onClick:promptTimeline},'带入选段改写'),
          h(Btn,{size:'sm',disabled:editDirty||saving||ink.busy,onClick:acknowledge},'已核对')),
        h('div',{className:'ink-paper-scroll',ref:paper},
          selection&&h('button',{className:'loom-selection',onMouseDown:e=>e.preventDefault(),onClick:co},'选段共创'),
          ink.diff,
          h('div',{className:'ink-paper-kicker'},[selectedSeries?.title,chapterTimeText].filter(Boolean).join('　·　')),
          h('input',{className:'wl-ch-title-input',readOnly:ink.working,value:chDraft.title,placeholder:'章节标题','aria-label':'章节标题',onChange:e=>setDraft({title:e.target.value})}),
          h('textarea',{ref:ink.field,onSelect:e=>Selection(e.target.selectionEnd>e.target.selectionStart),style:{fontSize:ink.font,lineHeight:format.line},className:'wl-ch-content',value:ink.text,placeholder:'从第一句开始写，或保存为独立草稿。','aria-label':ink.working?'章节草稿':'章节正文',spellCheck:false,onChange:e=>ink.write(e.target.value),
            onCompositionStart:()=>{writingIME.current=true},onCompositionEnd:()=>{writingIME.current=false},
            onKeyDown:e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!e.nativeEvent.isComposing&&!writingIME.current&&e.keyCode!==229){e.preventDefault();e.stopPropagation();if(editDirty)saveCurrent()}}}),
          h('details',{className:'ink-chapter-extra'},h('summary',null,'章节概要、事件与状态变化 · '+chapterEvents.length+' 件'),
            h('textarea',{className:'wl-ch-summary-input',rows:2,readOnly:ink.working,value:chDraft.summary,placeholder:'一句话概要（会出现在时间轴、检索和共创上下文里）','aria-label':'章节概要',onChange:e=>setDraft({summary:e.target.value})}),
            h('div',{className:'wl-ch-events'},
              h('div',{className:'wl-ch-block-head'},h('div',{className:'wl-ch-block-title'},h(Icon,{name:'clock',size:14}),'本章事件与状态变化'),h(Btn,{size:'xs',icon:'plus',onClick:addEventForChapter},'添加本章事件')),
              chapterEvents.length ? h('div',{className:'wl-ch-nle'},h('p',{className:'wl-tiny wl-muted'},'拖动只改事件编年顺序，不会改变章序。'),chapterEventBuckets.map(group=>h('div',{key:group.bucket},renderNleRow(group)))) : h('div',{className:'wl-side-empty small'},'还没有事件。本章仍然可以出现在章节时间轴上。')))),
        h('footer',{className:'ink-manuscript-footer'},
          h('span',{role:'status',className:cls('wl-ch-save-state',editDirty?'is-dirty':'is-saved')},(saving||ink.busy)?'保存中…':editDirty?'● 有未保存修改':ink.working?'草稿已保存':'正文已保存'),
          h('span',{className:'ink-grow'},wordCount(ink.text)+' 字'),
          h('button',{type:'button',className:'ink-button',onClick:()=>app.openMapRecord('chapter',selectedChapterId)},'章节地图'),
          narrow&&h(Btn,{onClick:co},'共创助手'))),
      h('aside', { className:'wl-ch-meta', 'aria-label':'共创、资料与版本', hidden:ink.focused },
        h('header',{className:'ink-assistant-top'},h('strong',null,h(Icon,{name:'sparkles',size:15}),' 共创助手'),h('div',{className:'loom-nav'},narrow&&h(Btn,{size:'sm',onClick:()=>Drawer(false)},'收起'),h('button',{type:'button',className:'ink-button',onClick:()=>openModal('gallery')},'图片'),ink.paneTabs)),
        h('section', { key:ink.side, className:'ink-sidebar-document-scroll', 'aria-label':ink.side==='资料'?'本章资料与设置':'文稿版本列表', tabIndex:0, hidden:ink.side==='共创' },
          ink.side==='资料'?h(ChapterSources,{key:selectedChapter.id,w:world,d:chDraft,working:ink.working,pending:chDirty,busy:saving||ink.busy,commit:saveCurrent,more:ink.paneDetails,advanced:
        h('div', { className:'ink-advanced-meta', hidden: ink.side !== '资料' || ink.working },
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'compass', size: 14 }), '本章简报与文风'),
          h(Field, { label: '本章简报（作者意图，审稿与修订都以此为准）', hint: '可选：本章要完成什么、要兑现/暂不掀什么、章尾必须发生什么改变、不要做什么。稀疏简报是合法的，不必填满。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: chDraft.brief, placeholder: '例如：目标——让阿蘅的死与全城遗忘同时发生；章尾必须改变——失忆名录多一个被划掉的名字；不要做——不要提前揭露潮眼会归还。', onChange: (e) => setDraft({ brief: e.target.value }) })),
          h('div', { className: 'wl-row', style: { justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
            h('span', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.55, flex: 1, minWidth: 160 } }, 'AI 会读世界正典、系列、前后章摘要/结尾、关联灵感与文风参考，生成一份可执行的章节简报；不会直接改正文。'),
            h(Btn, { size: 'xs', icon: briefBusy ? 'refresh' : 'sparkles', onClick: generateBrief, disabled: briefBusy }, briefBusy ? 'AI 正在写指导…' : 'AI 生成写作指导')),
          h('div', { className: 'wl-ch-style-ref' }, h(Icon, { name: 'sparkles', size: 12 }), seriesStyleRef ? `文风参考：${seriesStyleRef.name}（只作写法指导，不是正典）` : '未启用文风参考；可在「编辑系列」中选择，或点页头「文风参考」添加。')),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'clock', size: 14 }), '故事时间（独立时间轴）'),
          h(Field, { label: '时间标签', hint: '写给人看的时间：冬天 / 第三天夜里 / 八年后 / 不明确。可以只写标签，不写坐标。' }, h('input', { className: 'wl-input wl-input-sm', value: chDraft.timeLabel, placeholder: '如：冬天 · 三天三夜', onChange: (e) => setDraft({ timeLabel: e.target.value }) })),
          h('div', { className: 'wl-form-grid cols-3' },
            h(Field, { label: '起点年份（整数）' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.timeFrom, placeholder: '留空=模糊；如 2020', onChange: (e) => setDraft({ timeFrom: e.target.value }) })),
            h(Field, { label: '终点年份（整数）' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.timeTo, placeholder: '可留空；同年内用事件序列', onChange: (e) => setDraft({ timeTo: e.target.value }) })),
            h(Field, { label: '单位' }, h('div', { className: 'wl-input wl-input-sm wl-readonly', title: '系列时间轴单位在「编辑系列」里修改' }, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年'))),
          h(Field, { label: '可靠性' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.reliability, onChange: (e) => setDraft({ reliability: e.target.value }) }, T.reliabilityList.map((k) => h('option', { key: k, value: k, label: T.reliability[k] })))),
          h(Field, { label: '时间备注（可选）', hint: '回忆？角色记忆错乱？这一带时间流速不同？写在这里，检索和审稿都会读到。' }, h('input', { className: 'wl-input wl-input-sm', value: chDraft.timeNote, placeholder: '如：主角把三天记成了三年', onChange: (e) => setDraft({ timeNote: e.target.value }) })),
          h('div', { className: 'wl-ch-time-preview' },
            draftHasCoords
              ? [h('b', { key: 'b' }, `故事坐标：${formatTimeNumber(draftFromNum ?? draftToNum, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年')}${draftFromNum !== null && draftToNum !== null && draftToNum !== draftFromNum ? ` – ${formatTimeNumber(draftToNum, (selectedSeries && selectedSeries.timeline && selectedSeries.timeline.unit) || '年')}` : ''}`), h('span', { key: 's', className: 'wl-tiny wl-dim' }, `可靠性：${T.reliability[chDraft.reliability] || chDraft.reliability}${chDraft.reliability === 'unreliable' ? ' · 不保证叙述属实' : ''}`)]
              : [h('b', { key: 'b' }, '当前未设坐标 → 模糊顺延'), fuzzPreview ? h('span', { key: 's', className: 'wl-tiny wl-dim' }, `按系列顺序与间隔顺延到约 ${formatTimeNumber(fuzzPreview.from, fuzzPreview.unit)}；直到某一章设了坐标再重新锚定。`) : null]),
          h(Field, { label: '世界纪年锚点（可选）', hint: '仅用于地图的状态机：选中本章时，人物/区域状态会跳到这个年（同一年内的细节由事件序列控制）；不填则按世界当前时间或相同单位推算。' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', step: '1', value: chDraft.worldAt, placeholder: `如：20（整数年，世界单位：${world.time.unit}）`, onChange: (e) => setDraft({ worldAt: e.target.value }) }))),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'book', size: 14 }), '所属与 POV'),
          h(Field, { label: '所属系列' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.seriesId, onChange: (e) => setDraft({ seriesId: e.target.value }) }, seriesList.map((s) => h('option', { key: s.id, value: s.id, label: s.title })))),
          h('div', { className: 'wl-form-grid cols-2' },
            h(Field, { label: '章序' }, h('input', { className: 'wl-input wl-input-sm', type: 'number', value: chDraft.order, onChange: (e) => setDraft({ order: e.target.value }) })),
            h(Field, { label: '本章 POV' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.povCharacterId, onChange: (e) => setDraft({ povCharacterId: e.target.value }) }, h('option', { value: '', label: '不指定 / 继承系列' }), world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name }))))),
          h(Field, { label: '地点' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.regionId, onChange: (e) => setDraft({ regionId: e.target.value }) }, h('option', { value: '', label: '不指定' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
          h(Field, { label: '空间层级（可选覆盖）', hint: '不选则跟随地点所在层级。' }, h('select', { className: 'wl-select wl-select-sm', value: chDraft.layerId, onChange: (e) => setDraft({ layerId: e.target.value }) }, h('option', { value: '', label: '跟随地点 / 地表' }), world.layers.map((l) => h('option', { key: l.id, value: l.id, label: l.name }))))),
        h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'link', size: 14 }), '关联素材', h('span', { className: 'wl-side-count' }, `${chDraft.linked.length} 灵感 · ${chDraft.characters.length} 人物`)),
          h(Field, { label: '登场人物' }, h(CheckList, { options: world.characters.map((c) => ({ id: c.id, label: c.name, desc: [c.title, c.faction].filter(Boolean).join(' '), badge: c.alias || '' })), value: chDraft.characters, onChange: (v) => setDraft({ characters: v }), height: 110, emptyText: '还没有人物' }))),
        (selectedChapter.continuityNotes || []).length ? h('div', { className: 'wl-ch-meta-block' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'info', size: 14 }), '连续性注记（圆设定写入）'),
          h('div', { className: 'wl-col', style: { gap: 5 } }, selectedChapter.continuityNotes.map((n, i) => h('div', { key: i, className: 'wl-note-item' }, n.text)))) : null,
        h('div', { className: 'wl-ch-meta-block wl-ch-danger-zone' },
          h('div', { className: 'wl-ch-block-title' }, h(Icon, { name: 'alert', size: 14 }), '章节操作'),
          h('div', { className: 'wl-row', style: { gap: 6, flexWrap: 'wrap' } },
            h(Btn, { size: 'xs', icon: 'sparkles', onClick: async () => { if (chDirty && !(await saveCurrent())) return; openModal('ai', { mode: 'story', targetSeriesId: selectedSeriesId, seriesId: selectedSeriesId, chapterId: selectedChapterId, inspirationIds: chDraft.linked }) } }, 'AI 续写本系列'),
            h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => confirm({ title: `删除章节《${selectedChapter.title || '未命名'}》？`, message: '这一章的正文、事件（章节专属）与连续性注记都会删除；可以先保存或导出工程备份。', danger: true, confirmLabel: '删除章节', onConfirm: async () => { try { const res = await api('chapter.delete', { worldId: world.id, id: selectedChapter.id }); applyResult(res); const next = world.chapters.filter((c) => c.seriesId === selectedChapter.seriesId && c.id !== selectedChapter.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)); if (next[0]) openChapterNow(next[0].id); else { setSelectedChapterId(null); resetChapterDraft(null) } toast('章节已删除（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') } } }) }, '删除本章'))))}):ink.paneDetails),
        ink.paneAssistant),
    )) : null

  const seriesOverview = selectedSeries ? h('section', { className: 'wl-series-overview' },
    h('div', { className: 'wl-series-overview-head' },
      h('div', { className: 'wl-detail-kicker' }, h('span', { className: 'wl-badge' }, '系列'), h(SeriesBadge, { series: selectedSeries }), selectedSeries.affectsWorld ? h('span', { className: 'wl-badge is-gold' }, '影响世界 · 同时属于故事世界') : null),
      h('h2', { className: 'wl-series-overview-title' }, selectedSeries.title),
      selectedSeries.description ? h('p', { className: 'wl-series-overview-desc' }, selectedSeries.description) : null),
    h('div', { className: 'wl-detail-meta' },
      h('div', null, h('b', null, '主 POV'), selectedSeries.povCharacterId ? regionLabel(world, selectedSeries.povCharacterId) || (charOf(world, selectedSeries.povCharacterId) || {}).name || '—' : '未指定'),
      h('div', null, h('b', null, '时间轴'), `${(selectedSeries.timeline && selectedSeries.timeline.unit) || '年'} · 起点 ${(selectedSeries.timeline && selectedSeries.timeline.start) ?? 0} · 模糊顺延间隔 ${(selectedSeries.timeline && selectedSeries.timeline.gap) ?? 1}`),
      h('div', null, h('b', null, '章节'), `${world.chapters.filter((c) => c.seriesId === selectedSeries.id).length} 章`),
      selectedSeries.timeline && selectedSeries.timeline.note ? h('div', null, h('b', null, '时间轴说明'), selectedSeries.timeline.note) : null),
    h('div', { className: 'wl-detail-actions' },
      h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => requestCreateChapter(selectedSeries.id) }, '写第一章'),
      h(Btn, { size: 'sm', icon: 'edit', onClick: () => openModal('series', { item: selectedSeries }) }, '编辑系列'),
      h(Btn, { size: 'sm', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story', targetSeriesId: selectedSeries.id, seriesId: selectedSeries.id, inspirationIds: [] }) }, 'AI 共创这个系列')),
    world.chapters.filter((c) => c.seriesId === selectedSeries.id).length === 0
      ? h(EmptyState, { icon: 'book', title: '这个系列还没有章节', desc: '点「写第一章」在工坊里直接写正文；每个章节都有独立标题、完整正文、时间坐标与 POV。', action: h(Btn, { variant: 'primary', icon: 'plus', onClick: () => requestCreateChapter(selectedSeries.id) }, '写第一章') })
      : h('div', { className: 'wl-chapter-cards' }, world.chapters.filter((c) => c.seriesId === selectedSeries.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0)).map((ch) => h('button', { key: ch.id, type: 'button', className: 'wl-chapter-card', onClick: () => requestChapter(ch.id) },
        h('div', { className: 'wl-chapter-card-top' }, h('span', { className: 'wl-badge' }, `第 ${(Number(ch.order) || 0) + 1} 章`), ch.time && ch.time.label ? h('span', { className: 'wl-badge' }, excerpt(ch.time.label, 18)) : null, ch.povCharacterId ? h('span', { className: 'wl-tiny wl-dim' }, (charOf(world, ch.povCharacterId) || {}).name || '') : null),
        h('div', { className: 'wl-chapter-card-title' }, ch.title || '未命名章节'),
        ch.summary ? h('div', { className: 'wl-chapter-card-sum' }, excerpt(ch.summary, 80)) : null,
        h('div', { className: 'wl-tiny wl-dim' }, `${wordCount(ch.content)} 字${ch.content ? '' : ' · 尚未写正文'}`))))) : null

  /* ------------------------------ lore tab ------------------------------ */
  const loreCategories = loreCategoriesFor(world).filter((c) => world.lore.some((l) => l.category === c))
  const loreItems = world.lore.filter((l) => (loreCat === 'all' || l.category === loreCat) && (!loreQuery.trim() || `${l.title} ${l.content} ${l.category} ${regionLabel(world, l.regionId)} ${(l.linkedInspirationIds || []).map((id) => (inspOf(world, id) || {}).title || '').join(' ')}`.toLowerCase().includes(loreQuery.trim().toLowerCase()))).slice().sort((a, b) => a.category.localeCompare(b.category, 'zh-CN'))
  const loreView = h('div', { className: 'wl-lore-view' },
    h('div', { className: 'wl-lore-toolbar' },
      h('div', { className: 'wl-searchbox', style: { flex: '1 1 220px', minWidth: 180 } }, h(Icon, { name: 'search', size: 14 }), h('input', { value: loreQuery, placeholder: '搜设定标题、正文、区域、灵感…', onChange: (e) => setLoreQuery(e.target.value), 'aria-label': '检索世界设定' })),
      h('div', { className: 'wl-chip-row' },
        h(Chip, { color: '#3d9a8b', active: loreCat === 'all', onClick: () => setLoreCat('all') }, `全部 ${world.lore.length}`),
        loreCategories.map((c) => h(Chip, { key: c, color: loreMetaFor(c).color, active: loreCat === c, onClick: () => setLoreCat(c) }, `${c} ${world.lore.filter((l) => l.category === c).length}`)))),
    world.lore.length === 0
      ? h(EmptyState, { icon: 'layers', title: '还没有世界设定', desc: '把灵感沉淀成可以直接引用的规则、地理、势力、文化、历史，或一株只生长在某地的植物、一条只有特定条件才能通行的道路。开启「显示在地图上」后，它会以钉点出现在舞台边栏与地图里。', action: [h(Btn, { key: 'new', variant: 'primary', icon: 'plus', onClick: () => openModal('lore', {}) }, '写第一条设定'), h(Btn, { key: 'gen', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'world' }) }, 'AI 起稿')] })
      : loreItems.length === 0
        ? h('div', { className: 'wl-inline-empty' }, '没有符合筛选的设定。试试清空搜索或切到「全部」类别。')
        : h('div', { className: 'wl-lore-grid' }, loreItems.map((l) => {
          const meta = loreMetaFor(l.category)
          return h('div', { key: l.id, id: `wl-lore-${l.id}`, className: cls('wl-lore-card', focusLoreId === l.id && 'is-focused') },
            h('div', { className: 'wl-row', style: { justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 } },
              h('h4', { className: 'wl-lore-card-title' }, l.title, h('span', { className: 'wl-lore-badge sm', style: { '--lore-color': meta.color } }, meta.short), h('span', { className: 'wl-chip', style: { '--chip-color': meta.color } }, h('span', { className: 'wl-chip-dot' }), l.category || '其他')),
              h('div', { className: 'wl-row', style: { gap: 2 } },
                l.mapVisible ? h('span', { className: 'wl-badge is-gold', title: '显示在地图上' }, '地图钉点') : null,
                h('button', { type: 'button', className: 'wl-row-act', title: '编辑设定', onClick: () => openModal('lore', { item: l }) }, h(Icon, { name: 'edit', size: 13 })))),
            h('p', { className: 'wl-lore-card-text' }, excerpt(l.content, 240)),
            h('div', { className: 'wl-lore-card-meta' },
              h('span', null, h(Icon, { name: 'map', size: 12 }), l.regionId ? regionLabel(world, l.regionId) : '未指定区域'),
              l.mapVisible ? h('span', null, h(Icon, { name: 'layers', size: 12 }), layerName(world, l.layerId || (l.regionId ? regionOf(world, l.regionId)?.layerId : ''))) : null,
              (l.linkedInspirationIds || []).length ? h('span', null, h(Icon, { name: 'link', size: 12 }), `${l.linkedInspirationIds.length} 条灵感`) : null,
              l.time && (l.time.from !== null || l.time.to !== null) ? h('span', null, h(Icon, { name: 'clock', size: 12 }), `${l.time.from ?? '—'}–${l.time.to ?? '—'} ${world.time.unit}`) : null),
            (l.linkedInspirationIds || []).length ? h('div', { className: 'wl-pick-list', style: { marginTop: 6 } }, l.linkedInspirationIds.slice(0, 6).map((id) => { const i = inspOf(world, id); return i ? h(Chip, { key: id, color: (T.types[i.type] || {}).color, onClick: () => openModal('inspiration', { item: i }) }, i.title) : null })) : null)
        })))

  /* ------------------------------ world events tab ------------------------------ */
  const worldEvents = sortEventsChronologically(world.events.filter((e) => !e.chapterId))
  const worldEventsView = h('div', { className: 'wl-events-view' },
    h('div', { className: 'wl-card' },
      h(SectionHead, { title: '世界事件', sub: '不属于任何章节的事件。它们同样会在世界时间轴上触发、由本地状态机按时间折叠，出现在地图与检索里；章节专属的事件请到那一章里编辑。', actions: h(Btn, { size: 'sm', variant: 'soft', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加世界事件') }),
      worldEvents.length === 0 ? h(InlineEmpty, null, '还没有独立于章节的世界事件。点「添加世界事件」创建一个：比如一场地震、一次政变、一条规则在某个时间点生效。') :
        h('div', { className: 'wl-col', style: { gap: 7 } }, worldEvents.map((e) => {
          const s = e.seriesId ? seriesOf(world, e.seriesId) : null
          const region = e.regionId ? regionOf(world, e.regionId) : null
          return h('div', { key: e.id, className: 'wl-event-row' },
            h('button', { type: 'button', className: 'wl-event-main', onClick: () => openModal('event', { item: e }) },
              h('span', { className: 'wl-event-time' }, `${formatTimeNumber(e.at, world.time.unit)}${e.end !== null && e.end !== undefined ? ` – ${formatTimeNumber(e.end, world.time.unit)}` : ''}`),
              h('span', { className: 'wl-event-copy' }, h('b', null, e.title), e.summary ? h('span', { className: 'wl-tiny wl-muted' }, excerpt(e.summary, 100)) : null, h('span', { className: 'wl-tiny wl-dim' }, [region ? regionLabel(world, e.regionId) : null, s ? `系列《${s.title}》` : null, (e.participantIds || []).length ? `${e.participantIds.length} 人参与` : null, (e.effects || []).length ? `${e.effects.length} 项状态变化` : null].filter(Boolean).join(' · ')))),
            h('button', { type: 'button', className: 'wl-row-act', title: '编辑事件', onClick: () => openModal('event', { item: e }) }, h(Icon, { name: 'edit', size: 13 })))
        }))),
    worldEvents.length ? h('p', { className: 'wl-tiny wl-dim', style: { margin: 0 } }, '提示：在事件编辑器里，可以把事件挂到某个系列的某章名下，或改回「世界事件」；章节事件在对应章节的编辑区里列出。') : null)

  const timelineView = h('div', { className: 'wl-nle' },
    h('div', { className: 'wl-nle-head' },
      h('div', { className: 'wl-nle-head-copy' },
        h('div', { className: 'wl-nle-title' }, h(Icon, { name: 'clock', size: 16 }), '事件时间线', h('span', { className: 'wl-badge' }, `${(world.events || []).length} 件`)),
        h('div', { className: 'wl-nle-note' }, '剪贴板式编年时间线：长跨度按年分桶（如 20 年、28 年），同一年里发生的事按「事件 1、2、3…」排列，拖拽卡片就能改变先后。事件顺序＝事件实际发生的时间先后；章节 order 是故事叙述顺序，两者完全独立——故事可以倒叙、插叙、回忆，不需要改这里的顺序。跨年份的事件不能互相拖拽（年份本身就是编年顺序）；拖动只改同一年内的编年顺序，Ctrl+Z 可撤回。')),
      h(Btn, { size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加事件')),
    (world.events || []).length === 0
      ? h('div', { className: 'wl-nle-empty' }, '还没有事件。点击「添加事件」，把同一年内发生的几件事依次建出来，然后在这里拖动排序。')
      : allEventBuckets.map((group) => h('div', { key: group.bucket, className: 'wl-nle-yearblock' }, renderNleRow(group, { showChapter: true }))),
    h('div', { className: 'wl-tiny wl-dim', style: { lineHeight: 1.6, maxWidth: 860 } }, '提示：章节编辑器下方也会显示本章的事件时间线；舞台时间轴的「按事件」模式同样支持拖动。三处都写同一份事件序号（seq），所以一处调整，处处一致。'))

  /* ------------------------------ page shell ------------------------------ */
  const headActions = subTab === 'chapters'
    ? [h(Btn,{key:'nav',size:'sm',onClick:()=>{Drawer(false);Nav(!showNav)}},showNav?'收起目录':'章节目录'),h(Btn, { key: 'sty', size: 'sm', icon: 'book', onClick: () => openModal('styles', {}) }, '文风参考'), h(Btn, { key: 'ns', size: 'sm', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列'), h(Btn, { key: 'nc', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => { if (!selectedSeries) { toast('先新建一个系列。', 'error'); openModal('series', {}); return } requestCreateChapter(selectedSeriesId) } }, '新建章节')]
    : subTab === 'lore'
      ? [h(Btn, { key: 'ai', size: 'sm', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'world' }) }, 'AI 起稿'), h(Btn, { key: 'sty', size: 'sm', icon: 'book', onClick: () => openModal('styles', {}) }, '文风参考'), h(Btn, { key: 'nl', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('lore', {}) }, '写设定')]
      : subTab === 'timeline'
        ? [h(Btn, { key: 'ne', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加事件')]
        : [h(Btn, { key: 'ne', size: 'sm', variant: 'primary', icon: 'plus', onClick: () => openModal('event', { preset: { seriesId: null, chapterId: null, at: world.time.now ?? 0 } }) }, '添加世界事件')]
  return h('div', { className: cls('wl-page','wl-workshop-page',subTab === 'chapters' && 'ink-workshop-shell',subTab === 'chapters' && ink.focused && 'ink-workshop-focus') },
    settings&&h(Modal,{title:'阅读与排版',size:'sm',onClose:()=>Settings(false)},
      h('div',{className:'wl-col'},...[[ 'line','行距',1.4,2.6,0.05],['measure','正文最大宽度',480,1120,20],['rail','助手宽度',290,490,10],['nav','目录宽度',190,370,10]].map(([key,title,min,max,step])=>h('label',{key},title+' · '+format[key],h('input',{style:{width:'100%'},type:'range',min,max,step,value:format[key],onChange:e=>tune(key,e.target.value)}))),
      h('small',null,'窄窗口自动收纳侧栏，保留正文空间。'),h(Btn,{onClick:()=>{const v={line:1.95,measure:780,rail:345,nav:240};Format(v);savePrefs({loomFormat:v})}},'恢复默认'))),
    subTab === 'chapters' ? h('style',null,LOOM_WRITING_STYLE+'\n'+LOOM_WORKSHOP_PAPER_CSS) : null,
    h('div',{className:subTab==='chapters'?'ink-workshop-top':undefined},
    h('div', { className: 'wl-page-head' },
      h('div', null,
        h('h2', { className: 'wl-page-title' }, h(Icon, { name: 'book', size: 20 }), '故事工坊'),
        subTab === 'chapters' ? null : h('p', { className: 'wl-page-sub' }, '系列是叙事线；章节是独立文稿。事件编年和读者看到的章序彼此独立。')),
      h('div', { className: 'wl-page-actions' }, headActions)),
    h('div', { className: 'wl-workshop-toolbar' },
      h(Tabs, { value: subTab, onChange: changeSubTab, tabs: [
        { id: 'chapters', label: '章节写作', icon: 'book', count: world.chapters.length },
        { id: 'timeline', label: '事件时间线', icon: 'clock', count: (world.events || []).length },
        { id: 'lore', label: '世界设定', icon: 'layers', count: world.lore.length },
        { id: 'events', label: '世界事件', icon: 'clock', count: worldEvents.length },
      ] }))),
    subTab === 'chapters'
      ? h('div', { className:cls('wl-workshop-layout','loom-desk',(!showNav||ink.focused)&&'no-nav',narrow&&'narrow',drawer&&'drawer'),style:{'--measure':format.measure+'px','--rail':format.rail+'px','--nav':format.nav+'px'},ref:inkLayoutRef }, ink.focused||!showNav ? null : nav,
        h('div', { className: 'wl-workshop-main' },
          selectedChapter && chDraft ? chapterEditor : (selectedSeries ? seriesOverview : h(EmptyState, { icon: 'book', title: '故事工坊从这里开始', desc: '新建一个系列，然后在系列里写第一章。一个系列可以只有一章，也可以有几百章；多 POV 交叉叙事可以拆成不同系列。', action: [h(Btn, { key: 's', variant: 'primary', icon: 'plus', onClick: () => openModal('series', {}) }, '新建系列'), h(Btn, { key: 'a', icon: 'sparkles', onClick: () => openModal('ai', { mode: 'story' }) }, 'AI 起稿')] }))))
      : subTab === 'lore' ? loreView : subTab === 'timeline' ? timelineView : worldEventsView,
    coverOpen ? h(InkWorkshopCoverDialog,{world,app,close:()=>setCoverOpen(false)}) : null,
    choice ? h(ChoiceModal, { title: choice.title, message: choice.message, options: choice.options, onClose: () => setChoice(null) }) : null
  )
}

/* ------------------------------ series modal ------------------------------ */

function SeriesModal({ item, onClose }) {
  const { world, applyResult, toast, confirm, openInWorkshop } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => {
    const base = item || { title: '', kind: 'main', povCharacterId: null, description: '', color: '#3b6ea5', order: world.series.length, affectsWorld: false, timeline: { unit: world.time.unit || '年', gap: 1, start: 0, note: '' } }
    return { id: base.id, title: base.title || '', kind: base.kind || 'main', povCharacterId: base.povCharacterId || '', description: base.description || '', color: base.color || '#3b6ea5', order: base.order ?? world.series.length, affectsWorld: !!base.affectsWorld, styleRefId: base.styleRefId || '', unit: (base.timeline && base.timeline.unit) || world.time.unit || '年', gap: (base.timeline && base.timeline.gap) ?? 1, start: (base.timeline && base.timeline.start) ?? 0, note: (base.timeline && base.timeline.note) || '' }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const save = async () => {
    if (!draft.title.trim()) { toast('给这个系列起个名字。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('series.save', { worldId: world.id, item: {
        ...(draft.id ? { id: draft.id } : {}), title: draft.title.trim(), kind: draft.kind, povCharacterId: draft.povCharacterId || null, description: draft.description,
        color: draft.color, order: Number(draft.order) || 0, affectsWorld: !!draft.affectsWorld,
        styleRefId: draft.styleRefId || null,
        timeline: { unit: draft.unit.trim() || world.time.unit || '年', gap: Number(draft.gap) || 1, start: Number(draft.start) || 0, note: draft.note },
      } })
      applyResult(res); onClose(); toast(existing ? '系列设置已更新' : `系列「${draft.title.trim()}」已创建；点「写第一章」或「+」开始写正文`, 'success')
      if (!existing && openInWorkshop) openInWorkshop('series', res.item.id)
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({
    title: `删除系列「${draft.title || '未命名'}」及其章节？`, message: '这个系列下的所有章节、章节专属事件都会一起删除；关联灵感、地图区域与设定不会被删除。可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除系列与章节',
    onConfirm: async () => { try { const res = await api('series.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('系列已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  return h(Modal, {
    title: existing ? '编辑系列' : '新建系列', subtitle: '系列是一条叙事线：可以只有一章，也可以有几百章；不同角色的 POV、不同时间地点跳跃的故事，可以拆成不同系列。每个系列有自己独立的故事时间轴单位。', icon: 'book', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除系列') : null,
      h('span', { key: 'n', className: 'wl-foot-note' }, existing ? '删除系列会连带删除它的章节与章节事件。' : '创建后可以直接在工坊里写第一章。'),
      h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存系列' : '创建系列')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '系列名称', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：盐潮纪 / 冰与火之歌 · 丹妮线 / 无灯之夜（单章系列）', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '叙事类型' }, h('select', { className: 'wl-select', value: draft.kind, onChange: (e) => set('kind', e.target.value) }, T.seriesKindList.map((k) => h('option', { key: k, value: k, label: T.seriesKinds[k].label })))),
      h(Field, { label: '主 POV 角色（章节可覆盖）' }, h('select', { className: 'wl-select', value: draft.povCharacterId, onChange: (e) => set('povCharacterId', e.target.value) }, h('option', { value: '', label: '不指定（多视角或群像）' }), world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name })))),
      h(Field, { label: '系列简介 / 这条叙事线的钩子', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.description, placeholder: '这一系列跟谁走、横跨多长时间、与其他系列怎么交叉？', onChange: (e) => set('description', e.target.value) })),
      h(Field, { label: '文风参考（只作写法指导，不是正典）', hint: '在页头「文风参考」里粘贴片段并提取指纹；选中后，AI 写故事、续写和审稿修订都会参考它的写法，但不会把它当世界事实，也不会照抄原句。' }, h('select', { className: 'wl-select', value: draft.styleRefId || '', onChange: (e) => set('styleRefId', e.target.value) }, h('option', { value: '', label: '不使用文风参考' }), (world.styleRefs || []).map((r) => h('option', { key: r.id, value: r.id, label: r.name })))),
      h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.affectsWorld, onChange: (v) => set('affectsWorld', v), label: '影响世界（同时属于故事世界）', hint: '开启后整个系列会进入「故事 / 故事世界」分流页的世界史列表。注意：不开这个开关，章节里的事件依然会推动角色与区域状态；这个开关只决定是否提升为世界史。' })),
      h('div', { className: 'wl-span-2 wl-form-section' },
        h('div', { className: 'wl-form-section-title' }, '独立的故事时间轴（不是世界纪年）'),
        h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 10px', lineHeight: 1.6 } }, '每个系列可自定单位（天 / 年 / 月 / 自定义）。章节坐标不填就是模糊顺延；可以写区间、回溯（回忆）或标注不可靠叙述。世界事件仍用世界时间轴；地图里可用章节的「世界纪年锚点」把两套时间对上。'),
        h('div', { className: 'wl-form-grid cols-4' },
          h(Field, { label: '时间单位' }, h('input', { className: 'wl-input', value: draft.unit, placeholder: '年 / 天 / 月 / 潮历…', onChange: (e) => set('unit', e.target.value) })),
          h(Field, { label: '模糊顺延间隔' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.gap, onChange: (e) => set('gap', e.target.value) })),
          h(Field, { label: '起始坐标' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.start, onChange: (e) => set('start', e.target.value) })),
          h(Field, { label: '主色' }, h('input', { type: 'color', value: /^#[0-9a-fA-F]{6}$/.test(draft.color) ? draft.color : '#3b6ea5', onChange: (e) => set('color', e.target.value), style: { width: 38, height: 32, padding: 0, border: '1px solid var(--wl-border)', borderRadius: 8, background: 'transparent', cursor: 'pointer' } }))),
        h(Field, { label: '时间轴说明（可选）' }, h('input', { className: 'wl-input', value: draft.note, placeholder: '例如：以盐潮历纪年；回忆章的时间坐标可以早于上一章。', onChange: (e) => set('note', e.target.value) }))),
    )
  )
}

/* ------------------------------ lore modal ------------------------------ */

function LoreModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => ({
    id: existing ? item.id : undefined, title: (item && item.title) || '', category: (item && item.category) || (preset && preset.category) || '规则', content: (item && item.content) || '',
    regionId: item ? (item.regionId || null) : ((preset && preset.regionId) || null),
    layerId: item ? (item.layerId || '') : ((preset && preset.layerId) || ''),
    mapVisible: item ? !!item.mapVisible : (preset && preset.mapVisible !== undefined ? !!preset.mapVisible : false),
    linkedInspirationIds: [...((item && item.linkedInspirationIds) || [])],
    icon: (item && item.icon) || '',
    time: { from: item && item.time ? item.time.from : null, to: item && item.time ? item.time.to : null },
  }))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const save = async () => {
    if (!draft.title.trim() && !draft.content.trim()) { toast('设定至少需要一个标题或一段正文。', 'error'); return }
    if (draft.mapVisible && !draft.regionId) { toast('要钉在地图上，请选一个归属区域（或先关掉「显示在地图上」）。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('lore.save', { worldId: world.id, item: { ...draft, mapVisible: !!draft.mapVisible, layerId: draft.layerId || '', time: { from: parseNumField(draft.time.from), to: parseNumField(draft.time.to) } } })
      applyResult(res); onClose(); toast(existing ? '设定已更新' : '新设定已入库', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除设定「${draft.title || '未命名设定'}」？`, message: '这条设定会从世界设定中移除，关联灵感不受影响；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除设定', onConfirm: async () => { try { const res = await api('lore.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('设定已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑世界设定' : '新建世界设定', subtitle: '设定是世界的常驻事实：规则、地理、势力、文化、历史，或只生长在某地的植物、只生活在某片海的动物、只在特定条件下生效的规则。开启「显示在地图上」后，它会成为舞台边栏与地图上的钉点。', icon: 'layers', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '地图钉点会同步出现在「舞台」的地图与边栏世界设定分组里。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '创建设定')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '设定标题', className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：潮汐契约 / 灯芯苔 / 守灯人 / 灯塔地宫入口', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '类别', hint: '从已有类别里选，或直接输入新类目（例如：矿物 / 宗教 / 服饰）；保存后新类目会自动出现在筛选里，并按关键词自动关联图标（也可以下面手动选图标）。' }, h('input', { className: 'wl-input', list: 'wl-lore-category-options', value: draft.category, placeholder: '选择或输入类别', onChange: (e) => set('category', e.target.value) }), h('datalist', { id: 'wl-lore-category-options' }, loreCategoriesFor(world).map((c) => h('option', { key: c, value: c })))),
      h(Field, { label: '设定图标', hint: '不选则按类别自动关联（植物/动物/势力/规则…）；钉在地图上时，图标会替代原来的单字方块。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'lore', { category: draft.category, name: draft.title }), groups: ['lore', 'content', 'world'] })),
      h(Field, { label: '归属区域', hint: '钉在地图上的设定必须指定区域；规则/总纲可以留空。' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '不限定区域' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
      h(Field, { label: '所在空间层级（可选）', hint: '不选则跟随归属区域的层级。' }, h('select', { className: 'wl-select', value: draft.layerId || '', onChange: (e) => set('layerId', e.target.value) }, h('option', { value: '', label: '跟随区域 / 地表' }), world.layers.map((l) => h('option', { key: l.id, value: l.id, label: l.name })))),
      h('div', { className: 'wl-span-2' }, h(Toggle, { checked: !!draft.mapVisible, onChange: (v) => set('mapVisible', v), label: '显示在地图上（世界设定钉点）', hint: '适合植物、动物、只在某地生效的规则、势力、文化、地理等。会在舞台边栏的「世界设定钉点」里按类别列出，点击可选中、编辑或删除。' })),
      h(Field, { label: '起始时间（可选）' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.from ?? '', placeholder: '一直存在', onChange: (e) => set('time', { ...draft.time, from: parseNumField(e.target.value) }) })),
      h(Field, { label: '结束时间（可选）' }, h('input', { className: 'wl-input', type: 'number', value: draft.time.to ?? '', placeholder: '至今', onChange: (e) => set('time', { ...draft.time, to: parseNumField(e.target.value) }) })),
      h(Field, { label: '设定正文', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea', rows: 7, value: draft.content, placeholder: '写清这条设定是什么、如何运转、代价是什么、有什么例外。例如：灯芯苔只长在灯塔背光面与地宫石壁，离开石壁三天就会枯死。', onChange: (e) => set('content', e.target.value) })),
      h(Field, { label: '支撑它的灵感', className: 'wl-span-2' }, h(CheckList, { options: inspOptions, value: draft.linkedInspirationIds, onChange: (v) => set('linkedInspirationIds', v), height: 150, emptyText: '灵感库还是空的' })))
  )
}

/* -------------------------------- event modal ------------------------------ */

function blankEffect(type = 'move') {
  return { type, characterId: '', regionId: '', status: 'dead', from: '', to: '', kind: 'ally', label: '', control: '', note: '' }
}

function EffectRow({ effect, idx, onChange, onRemove }) {
  const { world } = useApp()
  const e = effect
  const set = (k, v) => onChange({ ...e, [k]: v })
  const charOpts = world.characters.map((c) => h('option', { key: c.id, value: c.id, label: c.name }))
  const regionOpts = world.regions.map((r) => h('option', { key: r.id, value: r.id, label: r.name }))
  const charSel = (value, key, label) => h('select', { key: label, className: 'wl-select', value, 'aria-label': label, onChange: (ev) => set(key, ev.target.value) }, h('option', { value: '', label }), charOpts)
  const regionSel = (value, key, label) => h('select', { key: label, className: 'wl-select', value, 'aria-label': label, onChange: (ev) => set(key, ev.target.value) }, h('option', { value: '', label }), regionOpts)
  return h('div', { className: 'wl-row', style: { alignItems: 'flex-start', gap: 6, border: '1px solid var(--wl-border)', borderRadius: 9, padding: '7px 8px', background: 'var(--wl-surface2)' } },
    h('div', { className: 'wl-grow', style: { display: 'grid', gridTemplateColumns: '128px repeat(2, minmax(0,1fr))', gap: 6 } },
      h('select', { className: 'wl-select', value: e.type, 'aria-label': '状态变化类型', onChange: (ev) => onChange(blankEffect(ev.target.value)) }, Object.entries(T.effectTypes).map(([k, v]) => h('option', { key: k, value: k, label: v }))),
      e.type === 'move' ? [charSel(e.characterId, 'characterId', '谁移动'), regionSel(e.regionId, 'regionId', '移到哪里')] : null,
      e.type === 'life' ? [charSel(e.characterId, 'characterId', '角色'), h('select', { key: 'life-status', className: 'wl-select', value: e.status, 'aria-label': '生死状态', onChange: (ev) => set('status', ev.target.value) }, T.lifeList.map((k) => h('option', { key: k, value: k, label: T.life[k] })))] : null,
      e.type === 'relation' ? [charSel(e.from, 'from', '角色 A'), charSel(e.to, 'to', '角色 B'), h('select', { key: 'rel-kind', className: 'wl-select', value: e.kind, style: { gridColumn: 'span 1' }, 'aria-label': '关系类型', onChange: (ev) => set('kind', ev.target.value) }, T.relationList.map((k) => h('option', { key: k, value: k, label: T.relationKinds[k].label }))), h('input', { key: 'rel-label', className: 'wl-input', placeholder: '关系说明，如：互相责怪', value: e.label, style: { gridColumn: 'span 2' }, onChange: (ev) => set('label', ev.target.value) })] : null,
      e.type === 'relationRemove' ? [charSel(e.from, 'from', '角色 A'), charSel(e.to, 'to', '角色 B')] : null,
      e.type === 'region' ? [regionSel(e.regionId, 'regionId', '区域'), h('input', { key: 'region-control', className: 'wl-input', placeholder: '状态短语，如：灯火管制', value: e.control, onChange: (ev) => set('control', ev.target.value) }), h('input', { key: 'region-note', className: 'wl-input', placeholder: '补充说明（可选）', value: e.note, style: { gridColumn: '1 / -1' }, onChange: (ev) => set('note', ev.target.value) })] : null,
      e.type === 'tag' ? [charSel(e.characterId, 'characterId', '角色'), h('input', { key: 'tag-add', className: 'wl-input', placeholder: '添加标签，用逗号分隔', value: (e.add || []).join('，'), onChange: (ev) => set('add', ev.target.value.split(/[,，]/).map((x) => x.trim()).filter(Boolean)) }), h('input', { key: 'tag-remove', className: 'wl-input', placeholder: '移除标签，用逗号分隔', value: (e.remove || []).join('，'), style: { gridColumn: '1 / -1' }, onChange: (ev) => set('remove', ev.target.value.split(/[,，]/).map((x) => x.trim()).filter(Boolean)) })] : null),
    h(IconBtn, { icon: 'trash', label: '移除这项状态变化', onClick: onRemove }))
}

function EventModal({ item, preset, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => {
    const base = item || { seriesId: (preset && preset.seriesId) || null, chapterId: (preset && preset.chapterId) || null, title: '', at: (preset && preset.at) ?? world.time.now ?? 0, end: null, regionId: (preset && preset.regionId) || null, participantIds: [], summary: '', effects: [] }
    return { id: existing ? base.id : undefined, seriesId: base.seriesId || null, chapterId: base.chapterId || null, title: base.title || '', at: base.at ?? 0, end: base.end ?? null, regionId: base.regionId || null, participantIds: [...(base.participantIds || [])], summary: base.summary || '', icon: base.icon || '', effects: (base.effects || []).map((e) => ({ ...blankEffect(e.type), ...e })) }
  })
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const charOptions = world.characters.map((c) => ({ id: c.id, label: c.name, desc: `${c.title || ''} ${c.faction || ''}`, badge: c.title || '' }))
  const chapterOptions = world.chapters.filter((c) => !draft.seriesId || c.seriesId === draft.seriesId).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
  const setChapter = (chapterId) => { const ch = chapterOf(world, chapterId); setDraft((d) => ({ ...d, chapterId: chapterId || null, seriesId: ch ? ch.seriesId : (d.chapterId ? d.seriesId : d.seriesId) })) }
  const addEffect = () => setDraft((d) => ({ ...d, effects: [...d.effects, blankEffect('move')] }))
  const updateEffect = (i, ef) => setDraft((d) => ({ ...d, effects: d.effects.map((x, ix) => (ix === i ? ef : x)) }))
  const removeEffect = (i) => setDraft((d) => ({ ...d, effects: d.effects.filter((_, ix) => ix !== i) }))
  const validEffect = (e) => {
    if (e.type === 'move') return !!(e.characterId && e.regionId)
    if (e.type === 'life') return !!(e.characterId && T.life[e.status])
    if (e.type === 'relation') return !!(e.from && e.to && e.from !== e.to)
    if (e.type === 'relationRemove') return !!(e.from && e.to)
    if (e.type === 'region') return !!(e.regionId && ((e.control || '').trim() || (e.note || '').trim()))
    if (e.type === 'tag') return !!(e.characterId && ((e.add || []).length || (e.remove || []).length))
    return false
  }
  const save = async () => {
    if (!draft.title.trim()) { toast('事件需要一个标题。', 'error'); return }
    const effects = draft.effects.filter(validEffect)
    if (effects.length !== draft.effects.length) toast('有未填完的状态变化被忽略了（缺少角色/区域/内容）。', 'info')
    setSaving(true)
    try {
      const res = await api('event.save', { worldId: world.id, item: {
        ...(existing ? { id: draft.id } : {}), seriesId: draft.seriesId || null, chapterId: draft.chapterId || null, title: draft.title.trim(), at: Number(draft.at) || 0,
        end: draft.end === '' || draft.end === null || draft.end === undefined ? null : Number(draft.end), regionId: draft.regionId || null, participantIds: draft.participantIds,
        summary: draft.summary, icon: draft.icon || '', effects,
      } })
      applyResult(res); onClose(); toast(existing ? '事件已更新，状态机已重算' : '事件已添加，时间轴与角色状态已刷新', 'success')
    } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除事件「${draft.title || '未命名事件'}」？`, message: '删除后时间轴与角色状态会立即重算。', danger: true, confirmLabel: '删除事件', onConfirm: async () => { try { const res = await api('event.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('事件已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑事件' : '添加事件 / 状态变化', subtitle: '事件在「世界时间轴」的 at 触发，由本地状态机按时间顺序折叠；它可以属于某个系列/章节，也可以是世界事件。章节自己的故事时间（冬天、三天三夜…）在章节编辑器里维护。', icon: 'clock', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '本地状态机计算，不消耗 token。保存后可在时间轴上拖动查看变化。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '添加事件')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '事件标题', required: true, className: 'wl-span-2' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：沉灯事故：阿蘅坠入潮眼', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '所属系列（可选）', hint: '只决定章节下拉里出现哪些章节；不选章节时，它就是世界事件。' }, h('select', { className: 'wl-select', value: draft.seriesId || '', onChange: (e) => { const sid = e.target.value || null; setDraft((d) => ({ ...d, seriesId: sid, chapterId: d.chapterId && chapterOf(world, d.chapterId) && chapterOf(world, d.chapterId).seriesId !== sid ? null : d.chapterId })) } }, h('option', { value: '', label: '不限定' }), world.series.map((s) => h('option', { key: s.id, value: s.id, label: `《${s.title}》` })))),
      h(Field, { label: '所属章节（可选）', hint: '不选则作为世界事件（或系列级事件）；选了就只在该章的事件列表里出现。' }, h('select', { className: 'wl-select', value: draft.chapterId || '', onChange: (e) => setChapter(e.target.value || null) }, h('option', { value: '', label: '不属于任何章节（世界事件）' }), chapterOptions.map((c) => h('option', { key: c.id, value: c.id, label: `第 ${(Number(c.order) || 0) + 1} 章 · ${c.title}` })))),
      h(Field, { label: '发生地点' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '不指定地点' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: `${r.name}${r.layerId && r.layerId !== T.defaultLayerId ? `（${layerName(world, r.layerId)}）` : ''}` })))),
      h(Field, { label: '发生年份（整数）', hint: `世界时间轴：${world.time.min}–${world.time.max} ${world.time.unit}。长跨度按年记；同一年内的先后顺序由事件序列决定，不写小数年份。新增事件默认排在本年事件末尾，可在「事件时间线」拖动调整。` }, h('input', { className: 'wl-input', type: 'number', step: '1', value: draft.at, onChange: (e) => set('at', e.target.value) })),
      h(Field, { label: '结束年份（可选）', hint: '仅用于「正在发生」的跨越年份标记；事件的状态变化仍只在事件序列到达它时触发。' }, h('input', { className: 'wl-input', type: 'number', step: '1', value: draft.end ?? '', placeholder: '不填 = 瞬时事件', onChange: (e) => set('end', parseNumField(e.target.value)) })),
      h(Field, { label: '事件概要', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: draft.summary, placeholder: '发生了什么？一句话即可。', onChange: (e) => set('summary', e.target.value) })),
      h(Field, { label: '事件图标', hint: '可选；自动默认按事件使用统一的像素图标。会显示在事件卡片/时间线上。' }, h(IconPickerField, { world, value: draft.icon || '', onChange: (v) => set('icon', v), autoId: autoIconFor(world, 'event', { title: draft.title, icon: '' }), groups: ['event', 'content', 'world'] })),
      h(Field, { label: '参与者', className: 'wl-span-2' }, h(CheckList, { options: charOptions, value: draft.participantIds, onChange: (v) => set('participantIds', v), height: 130, emptyText: '还没有角色' }))),
    h('div', { className: 'wl-form-section' },
      h(SectionHead, { title: '状态变化', sub: '每一条效果都会在该事件发生时作用于角色或区域；在这里定义「谁移动、谁生死、谁和谁的关系变了、哪片区域进入什么状态」。', actions: h(Btn, { size: 'sm', icon: 'plus', onClick: addEffect }, '添加一条状态变化') }),
      draft.effects.length === 0 ? h('div', { className: 'wl-inline-empty' }, '没有状态变化的事件只会在时间轴上标记为一个节点。') :
        h('div', { className: 'wl-col', style: { gap: 7 } }, draft.effects.map((ef, i) => h(EffectRow, { key: i, effect: ef, idx: i, onChange: (x) => updateEffect(i, x), onRemove: () => removeEffect(i) }))))
  )
}

/* ------------------------------ character modal ----------------------------- */

function CharacterModal({ item, onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const existing = item && item.id
  const [draft, setDraft] = useState(() => ({
    id: existing ? item.id : undefined, name: (item && item.name) || '', alias: (item && item.alias) || '', title: (item && item.title) || '',
    faction: (item && item.faction) || '', alignment: (item && item.alignment) || '绝对中立', regionId: item ? (item.regionId || null) : null,
    birth: item && item.birth !== null && item.birth !== undefined ? item.birth : '', lifeStatus: (item && item.lifeStatus) || 'alive',
    tags: [...((item && item.tags) || [])], notes: (item && item.notes) || '', linkedInspirationIds: [...((item && item.linkedInspirationIds) || [])],
    accessory: (item && item.accessory) || '',
  }))
  const dirty = useDirtyBaseline(draft)
  const [saving, setSaving] = useState(false)
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const save = async () => {
    if (!draft.name.trim()) { toast('角色需要一个名字。', 'error'); return }
    setSaving(true)
    try { const res = await api('character.save', { worldId: world.id, item: { ...draft, birth: parseNumField(draft.birth) } }); applyResult(res); onClose(); toast(existing ? '角色已更新，时间轴状态已刷新' : '新角色已加入世界', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  const remove = () => confirm({ title: `删除角色「${draft.name || '未命名'}」？`, message: '相关的关系、章节登场、事件参与者以及指向他/她的状态变化都会被清理；可以用 Ctrl+Z 撤回。', danger: true, confirmLabel: '删除角色', onConfirm: async () => { try { const res = await api('character.delete', { worldId: world.id, id: draft.id }); applyResult(res); onClose(); toast('角色已删除', 'success') } catch (err) { toast(err.message, 'error') } } })
  return h(Modal, {
    title: existing ? '编辑角色' : '新建角色', subtitle: '这里填的是初始状态（世界第 0 帧）；之后的生死、迁移、标签变化由事件在世界时间轴上推动。章节里的 POV 只是叙事视角，不会改变角色状态。', icon: 'people', size: 'lg', onClose, dirty,
    footer: [
      existing ? h(Btn, { key: 'del', variant: 'danger', icon: 'trash', onClick: remove, disabled: saving }, '删除') : null,
      h('span', { key: 'grow', className: 'wl-foot-note' }, '想让角色在某个时间点死亡或复活？在章节或世界事件里添加一个事件，并加上生死状态变化。'),
      h(Btn, { key: 'cancel', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'),
      h(Btn, { key: 'save', variant: 'primary', icon: 'check', onClick: save, disabled: saving }, saving ? '保存中…' : (existing ? '保存修改' : '创建角色')),
    ],
  },
    h('div', { className: 'wl-form-grid' },
      h(Field, { label: '姓名', required: true }, h('input', { className: 'wl-input', value: draft.name, placeholder: '如：沈潮生', onChange: (e) => set('name', e.target.value) })),
      h(Field, { label: '别名 / 绰号' }, h('input', { className: 'wl-input', value: draft.alias, placeholder: '如：潮生', onChange: (e) => set('alias', e.target.value) })),
      h(Field, { label: '身份 / 头衔' }, h('input', { className: 'wl-input', value: draft.title, placeholder: '如：守灯人', onChange: (e) => set('title', e.target.value) })),
      h(Field, { label: '所属势力' }, h('input', { className: 'wl-input', value: draft.faction, placeholder: '如：守灯人·点灯派', onChange: (e) => set('faction', e.target.value) })),
      h(Field, { label: '九阵营' }, h('select', { className: 'wl-select', value: draft.alignment, onChange: (e) => set('alignment', e.target.value) }, T.alignments.map((a) => h('option', { key: a, value: a, label: a })))),
      h(Field, { label: '初始所在区域' }, h('select', { className: 'wl-select', value: draft.regionId || '', onChange: (e) => set('regionId', e.target.value || null) }, h('option', { value: '', label: '未归属' }), world.regions.map((r) => h('option', { key: r.id, value: r.id, label: r.name })))),
      h(Field, { label: '出生年份', hint: '世界时间轴上的数字，用来计算年龄；留空表示不计算年龄。' }, h('input', { className: 'wl-input', type: 'number', step: 'any', value: draft.birth, placeholder: '如：2', onChange: (e) => set('birth', e.target.value) })),
      h(Field, { label: '初始生死状态', hint: '在世界开始前就已是亡灵/失踪，可在这里设；后续变化用事件。' }, h('select', { className: 'wl-select', value: draft.lifeStatus, onChange: (e) => set('lifeStatus', e.target.value) }, T.lifeList.map((k) => h('option', { key: k, value: k, label: T.life[k] })))),
      h(Field, { label: '人物配饰（保留字+框，只加配饰）', className: 'wl-span-2', hint: '留空按身份/势力/标签/名字自动识别（国王→王冠，公主/王后→头冠，学者→博士帽，骑士→头盔，法师→法师帽，修女/牧师→光环等）。也可以手动选，或点「不佩戴」。' }, h(IconPickerField, { world, value: draft.accessory || '', onChange: (v) => set('accessory', v), autoId: resolveAccessory(world, { ...draft, accessory: '' }), groups: ['accessory'], allowNone: true })),
      h(Field, { label: '标签', className: 'wl-span-2' }, h(TagInput, { value: draft.tags, onChange: (v) => set('tags', v), placeholder: '如：守灯人、旧友、记得太多的人' })),
      h(Field, { label: '人物小传 / 备注', className: 'wl-span-2' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: draft.notes, onChange: (e) => set('notes', e.target.value) })),
      h(Field, { label: '关联灵感', className: 'wl-span-2', hint: '选中这个人物时，这些灵感会在地图上亮起。' }, h(CheckList, { options: inspOptions, value: draft.linkedInspirationIds, onChange: (v) => set('linkedInspirationIds', v), height: 150, emptyText: '灵感库还是空的' })))
  )
}

/* ---- 07a-budget.js ---- */
function LoomBudget({onClose}){
 const [limit,set]=useState(null),[error,warn]=useState(''),[busy,wait]=useState(false)
 useEffect(()=>{api('model.catalog',{}).then(d=>set(String(d.limit||''))).catch(e=>warn(e.message))},[])
 async function save(){
  const n=Number(limit)
  if(limit!==''&&(!Number.isInteger(n)||n<128||n>65536))return warn('请填写 128 至 65536 的整数')
  wait(true)
  try{await api('model.limit',{limit:n});window.dispatchEvent(new CustomEvent('loom-budget',{detail:n}));onClose()}
  catch(e){warn(e.message);wait(false)}
 }
 return h(Modal,{title:'Token 设置',size:'sm',onClose,footer:h(Btn,{variant:'primary',disabled:limit===null||busy,onClick:save},'保存设置')},
 h('div',{className:'v-guide',style:{display:'grid',gap:14}},
 h('b',null,'单次输出上限'),
 h('div',{className:'ink-tools'},...['','2048','4096','8192'].map(v=>h(Btn,{key:v,disabled:busy||limit===null,variant:v===limit?'primary':'default',onClick:()=>{set(v);warn('')}},v||'自动'))),
 h('input',{type:'number',min:128,max:65536,className:'wl-input','aria-label':'单次输出 Token 上限',placeholder:'自动 · 根据任务调整',value:limit??'',disabled:busy||limit===null,onChange:e=>{set(e.target.value);warn('')}}),
 error&&h('p',{role:'alert'},error),
 h('small',null,'留空自动。自定义范围 128–65536，适用于本机织境各作品的写作请求。模型自身限制仍然有效。'),
 h('p',null,'上限包含部分模型的推理消耗。调高上限可能增加费用。输入、分段和复审会另外计费。'),
 h('small',null,'试生成固定 64。GGUF 会为输入预留空间。Codex CLI 由执行端控制。')))
}
function LoomLab({world,onClose}){
 const [id,choose]=useState(''),[body,set]=useState('')
 return h(Modal,{title:'文学实验室',size:'lg',onClose},h('div',{className:'v-guide'},
 h('p',null,'选择已保存的章节或粘贴片段，对照不同改稿方法。不会写入作品。'),
 h('select',{className:'wl-select','aria-label':'实验章节',value:id,onChange:e=>{choose(e.target.value);set(world.chapters.find(c=>c.id===e.target.value)?.content||'')}},
 h('option',{value:''},'粘贴片段'),world.chapters.map(c=>h('option',{key:c.id,value:c.id},c.title))),
 h('textarea',{className:'wl-input',style:{width:'100%',minHeight:120},'aria-label':'实验原文',value:body,onChange:e=>set(e.target.value)}),
 h('small',null,body.length+' / 4000 字，建议先用短片段。'),h(LoomCompare,{body,worldId:world.id})))
}

/* ---- 07a-connections.js ---- */
function loomChoices(data){
 return Object.fromEntries(data.choices.map(p=>[p.id,p.label]))
}
function LoomConnections({onClose}){
 const [data,set]=useState({profiles:[],choices:[]}),[draft,edit]=useState(null),[msg,status]=useState(''),[busy,wait]=useState(false),[ids,options]=useState([])
 const [active,select]=useState(loomEngine()?.model||'default')
 const row={display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}
 const card={display:'grid',gap:12,padding:16,background:'var(--wl-bg, #f7f8f4)',borderRadius:12}
 const btn=(label,fn,primary=false)=>h(Btn,{onClick:fn,disabled:busy,variant:primary?"primary":"default"},label)
 const patch=o=>{edit({...draft,...o});status('');if(o.url!==undefined)options([])}
 const field=(k,label,type='text',placeholder='')=>h('label',{style:{display:'grid',gap:5}},label,h('input',{type,placeholder,className:'wl-input',autoComplete:'off',value:draft[k]??'',disabled:busy,onChange:e=>patch({[k]:e.target.value})}))
 async function run(fn){wait(true);status('处理中…');try{status(await fn()||'')}catch(e){status(e.message)}finally{wait(false)}}
 async function reload(){const d=await api('model.catalog',{});set(d);return d}
 useEffect(()=>{run(async()=>{await reload()})},[])
 function pick(id,d=data){
  const p=d.choices.find(x=>x.id===id)
  if(!p)return
  const engine={model:id,depth:loomEngine()?.depth||'均衡'}
  localStorage.setItem('loom-active-engine',JSON.stringify(engine))
  select(id);window.dispatchEvent(new CustomEvent('loom-connections',{detail:{data:d,id}}))
  status('已选用 '+p.label)
 }
 function start(p){edit({...p});options([]);status('')}
 function save(){run(async()=>{
  const r=await api(draft.kind==='gguf'?'model.gguf':'model.save',draft)
  const d=await reload();edit(null)
  const id=d.choices.some(x=>x.id===active)?active:'default'
  pick(id,d)
  return r.id?'连接已保存，请点击「试生成」验证后选用。':'已刷新目录，发现 '+d.choices.filter(x=>x.name).length+' 个写作模型。'
 })}
 function remove(p){
  if(!confirm('移除连接「'+p.label+'」？模型文件和作品都会保留。'))return
  run(async()=>{await api('model.remove',{id:p.id});const d=await reload();pick(active===p.id?'default':active,d);return '已移除连接'})
 }
 function test(p){
  if(!confirm('向 '+(p.url||p.label)+' 发送一条测试短句，不含作品，可能消耗额度。'))return
  run(async()=>{const r=await api('model.check',{model:p.id});return '已连接 · '+r.model+' · '+r.ms+' ms · '+r.reply})
 }
 const link=(url,text)=>h('a',{href:url,target:'_blank',rel:'noreferrer'},text)
 const kinds={api:'云端 API',ollama:'Ollama',local:'本地服务',gguf:'GGUF 目录',codex:'Codex CLI'}
 const footer=h('div',{style:{...row,width:'100%'}},h('span',{role:'status',style:{flex:1,overflowWrap:'anywhere'}},msg),draft&&btn('返回',()=>{edit(null);status('')}),btn(draft?'保存配置':'完成',draft?save:onClose,true))
 return h(Modal,{title:'模型与连接',size:'md',footer,onClose},
 draft?h('div',{style:card},h('b',null,kinds[draft.kind]),
 draft.kind==='gguf'?h(React.Fragment,null,
 field('dir','模型目录 · DSH 所在电脑的绝对路径'),field('layers','GPU 卸载层数 · 0 使用 CPU','number'),field('context','上下文长度','number'),
 h('small',null,'仅扫描当前目录下的 GGUF 文件。直载适用于 ChatML 兼容模型。'+(data.runner?'推理程序已找到。':'请在本机环境变量 LOOM_LLAMA_CLI 填入可信 llama-completion 程序路径，重启 DSH。其他格式建议通过 Ollama 接入。'))):
 h(React.Fragment,null,field('label','连接名称（选填）'),
 draft.kind==='codex'?h('p',null,'使用本机已安装并登录的 Codex CLI，调用时会消耗账号额度。'):
 h(React.Fragment,null,field('url','基础地址 · 不含 /chat/completions','url','https://api.deepseek.com'),
 field('key',draft.hasKey?'更换密钥（留空保留，变更地址需重填）':'API 密钥 · 仅保留到 DSH 进程退出','password'),
 h('details',null,h('summary',null,'使用本机环境变量'),field('env','密钥变量名','text','LOOM_API_KEY_WRITING'),h('small',null,'请同时设置同名加 _URL 的环境变量，值为完整基础地址。密钥栏留空，重启 DSH 生效。')),
 h('div',{style:row},btn('获取模型列表',()=>run(async()=>{const x=await api('model.list',draft);options(x.models);return x.models.length?'请选择模型或手填 ID':'未发现模型'})),
 ids.length>0&&h('select',{className:'wl-select',value:draft.model||'',onChange:e=>patch({model:e.target.value})},h('option',{value:''},'选择模型'),ids.map(id=>h('option',{key:id,value:id},id)))),
 field('model','模型 ID（必填）'),h('label',null,h('input',{type:'checkbox',checked:draft.stream!==false,onChange:e=>patch({stream:e.target.checked})}),' 流式输出 · 推理由服务端控制')))):
 h('div',{style:{display:'grid',gap:14}},
 h('div',{style:row},Object.entries(kinds).map(([kind,label])=>h(Btn,{key:kind,disabled:busy,onClick:()=>start({kind,url:kind==='ollama'?'http://127.0.0.1:11434/v1':'',dir:data.base,layers:data.layers,context:data.context})},(kind==='gguf'?'':'＋ ')+label))),
 h('details',{style:card},h('summary',null,'我没有模型，怎么开始？'),
 h('p',null,'① 已经能用 DSH 聊天？直接试生成。也可跳过设置，照常写作和保存。'),
 h('p',null,'② 云端：登录 ',link('https://platform.deepseek.com/','DeepSeek 开放平台'),'，在 API Keys 创建密钥并确认余额。添加云端 API，地址填 https://api.deepseek.com ，粘贴密钥并获取模型列表，保存后试生成。发送的片段会交给服务商。'),
 h('p',null,'③ 本机：',link('https://ollama.com/download','下载并启动 Ollama'),'，打开终端执行 ollama run qwen3:1.7b，下载完成后输入你好。保持服务运行，添加 Ollama → 获取模型列表 → 保存配置 → 试生成。')),
 data.warning&&h('small',null,data.warning),
 !data.host&&h('small',null,'暂未检测到宿主模型服务，可添加其他连接。'),
 data.choices.map(p=>h('div',{key:p.id,style:card},h('b',{style:{overflowWrap:'anywhere'}},active===p.id?'✓ 当前 · ':'',p.label),
 h('small',{style:{overflowWrap:'anywhere'}},p.url?p.url+' · '+p.model+(p.kind==='api'&&!p.hasKey?' · 请补充密钥':''):p.name?p.name+(data.runner?'':' · 缺少推理程序'):p.id==='default'?'跟随 DSH 当前选择':kinds[p.kind]),
 h('div',{style:row},btn('试生成',()=>test(p)),active!==p.id&&btn('设为默认',()=>pick(p.id),true),p.kind&&btn('编辑',()=>start(p)),p.kind&&btn('移除',()=>remove(p))))),
 h('small',null,'默认模型保存在当前浏览器。各任务可在共创助手的「模型与分工」单独指定。'),
 h(LoomHistoryTransfer,{run,btn})))
}
function LoomHistoryTransfer({run,btn}){
 const input=useRef(null)
 async function backup(){
  const rows=await historyOp('all')
  downloadText('织境共创历史.json',JSON.stringify({format:'loom-history-1',rows}),'application/json')
  return '已导出 '+rows.length+' 条共创记录，请妥善保管私人资料。'
 }
 async function restore(file){
  const {format,rows}=JSON.parse(await file.text())
  if(format!=='loom-history-1'||!Array.isArray(rows)||!rows.every(r=>r&&typeof r.id==='string'&&typeof r.chapter==='string'&&r.chapter.startsWith('loom-task-')&&typeof r.mode==='string'))throw Error('无效的共创历史文件')
  if(!confirm('合并 '+rows.length+' 条共创记录？相同 ID 将跳过。'))return ''
  const count=await historyOp('merge',null,rows)
  return '已合并 '+count+' 条，重新打开原章节查看。'
 }
 return h('details',null,h('summary',null,'换机 · 共创历史'),h('p',null,'单独备份此浏览器全部作品的共创记录。需配合相同世界、章节 ID 的作品数据使用。'),
 btn('导出历史',()=>run(backup)),btn('合并历史',()=>input.current.click()),h('input',{hidden:true,type:'file',accept:'.json',ref:input,onChange:e=>{const f=e.target.files[0];e.target.value='';if(f)run(()=>restore(f))}}))
}

/* ---- 07a-writing.js ---- */

/* Writing desk: controlled text, one chapter writer, versions, and contextual tools. */
const LOOM_WRITING_STYLE = [
 '.ink-desk{--ink-paper:#f7f4e9;--ink-main:#202b23;--ink-green:#25584b}',
 '.ink-desk .wl-ch-main{background:var(--ink-paper);color:var(--ink-main)}',
 '.ink-desk .wl-ch-content{background:#fffdf7;color:var(--ink-main);line-height:1.85;min-height:390px;padding:18px;resize:vertical}',
 '.ink-desk .wl-ch-main .wl-ch-title-input{color:var(--ink-main)}',
 '.ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) minmax(250px,305px)}',
 '.ink-tools{display:flex;gap:5px;flex-wrap:wrap;align-items:center}',
 '.ink-tools input{max-width:155px}',
 '.ink-button{background:var(--wl-surface);border:1px solid var(--wl-border);padding:5px 8px;border-radius:5px;color:var(--wl-text);cursor:pointer}',
 '.ink-button[aria-pressed=true]{background:var(--ink-green);color:white}',
 '.ink-button:disabled{opacity:.55;cursor:not-allowed}',
 '.ink-pane{display:grid;gap:8px;padding:9px 0;min-width:0}',
 '.ink-pane[hidden]{display:none}',
 '.ink-pane textarea,.ink-pane select,.ink-pane input{box-sizing:border-box;max-width:100%;font:inherit;color:var(--wl-text);background:var(--wl-surface);padding:6px;border:1px solid var(--wl-border);border-radius:4px}',
 '.ink-side-heading{padding:11px 12px;border-bottom:1px solid var(--wl-border);overflow-wrap:anywhere}',
 '.ink-progress{margin:0 0 8px;color:var(--wl-muted);line-height:1.55}',
 '.ink-progress strong{display:block;color:var(--wl-text)}',
 '.ink-entry{display:grid;gap:5px;padding:7px;border:1px solid var(--wl-border);border-radius:6px;overflow-wrap:anywhere}',
 '.ink-entry pre,.ink-compare pre,.ink-audit pre{white-space:pre-wrap;word-break:break-word;max-height:260px;overflow:auto;margin:4px 0;font:inherit}',
 '.ink-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;overflow-wrap:anywhere}',
 '.ink-compare>div{background:#fffdf7;border:1px solid var(--wl-border);border-radius:6px;padding:8px}',
 '.ink-audit,.ink-diff{min-width:0;border:1px solid var(--wl-border);padding:10px;border-radius:6px;background:#fffdf7;color:#27342c}',
 '.ink-diff p,.ink-audit p{margin:6px 0}',
 '.ink-desk.is-focused .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}',
 '.ink-desk.is-focused .wl-ch-main{border-right:0}',
 '.ink-workshop-focus .wl-workshop-layout{grid-template-columns:minmax(0,1fr)}',
 '@media(max-width:950px){.ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}.ink-desk .wl-ch-meta{display:block}}',
 '@media(max-width:575px){.ink-compare{grid-template-columns:minmax(0,1fr)}}',
].join('\n')

function useWritingDesk(app, ch, d, setDraft, baseline, resetDraft, mainDirty) {
  const [paper, setPaper] = useState(null), [compare, setCompare] = useState(null)
  const [side, setSide] = useState('共创'), [focused, focus] = useState(false)
  const [font, setFont] = useState(()=>loadPrefs().loomFont||18), [query, setQuery] = useState('')
  const [conflict, setConflict] = useState(null), [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(()=>savePrefs({loomFont:font}),[font])
  const field = useRef(null), selection = useRef(null), locked = useRef(false)
  const [selectionNonce,setSelectionNonce] = useState(0)
  const w = app.world
  const working = !!ch && paper?.chapterId === ch.id
  const text = working ? paper.text : d?.content || ''
  const dirty = working && paper.text !== paper.savedText
  const effectiveBusy = busy || locked.current
  const write = v => working ? setPaper(p => p ? { ...p, text: v } : p) : setDraft({ content: v })

  const clear = () => { setPaper(null); setCompare(null); setConflict(null); selection.current = null }
  useEffect(() => { clear(); setSide('共创'); setName('') }, [ch?.id])

  const btn = (label, onClick, disabled = false, active, ariaLabel = undefined) => h('button', {
    key: label, type: 'button', className: 'ink-button', onClick, disabled, 'aria-label': ariaLabel,
    ...((active === true || active === false) ? { 'aria-pressed': active } : {}),
  }, label)

  function captureSelection() {
    const f = field.current
    if (!f) return null
    return { chapterId: ch?.id, text, a: f.selectionStart, b: f.selectionEnd, working }
  }
  async function handleSaveError(err) {
    const message = err?.message || '保存失败，未保存的输入仍在。'
    app.toast(message, 'error')
    if (!message.includes('版本冲突') && !message.includes('最新正文') && err?.status !== 409) return
    try {
      const res = await api('state.get')
      const latest = res.state.worlds.find(x => x.id === w.id)?.chapters.find(x => x.id === ch.id)
      if (latest) setConflict({ latest, local: text })
      else app.toast('无法读取最新章节；你可以先导出当前输入。', 'error')
    } catch { app.toast('最新版本暂时无法读取；你可以先导出当前输入。', 'error') }
  }
  async function commit(patch, { expected, reset = false } = {}) {
    if (!ch || locked.current) return null
    locked.current = true; setBusy(true)
    try {
      const stamp = expected ?? baseline.current?.updatedAt ?? ch.updatedAt
      const res = await api('chapter.save', { worldId: w.id, item: { id: ch.id, expected: stamp, ...patch } })
      if (!res?.item) throw Error('服务器未确认保存，局部输入未清除。')
      baseline.current = res.item
      app.applyResult(res)
      if (reset) resetDraft(res.item)
      return res.item
    } catch (err) { await handleSaveError(err); return null }
    finally { locked.current = false; setBusy(false) }
  }
  async function store(manuscript) {
    const item = await commit({ manuscript })
    if (!item) return null
    if (!manuscript.remove && working && manuscript.content === paper.text) {
      const saved = (item.manuscripts || []).find(x => x.content === manuscript.content && x.name === manuscript.name)
      setPaper(p => p?.chapterId === ch.id ? { ...p, savedText: manuscript.content, id: saved?.id || p.id } : p)
    }
    if (manuscript.remove && paper?.id === manuscript.remove) {
      setPaper(p => p ? { ...p, savedText: null, id: null } : p)
    }
    app.toast(manuscript.remove ? '仅删除了这份草稿。' : '草稿已保存，正文未改动。', 'success')
    return item
  }
  const savePaper = () => store({ name: name.trim() || '手写稿', content: text })

  function begin(version) {
    if (!ch) return
    if (mainDirty && !working) { app.toast('请先保存或导出正文和资料改动，再打开草稿。', 'error'); return }
    if (dirty && !window.confirm('放弃当前草稿尚未保存的改动？')) return
    setPaper({ chapterId: ch.id, id: version?.id || null, text: version?.content ?? text, savedText: version?.content ?? null })
    setName(version?.name || '')
    setCompare(null); setSide('版本')
  }
  function returnToMain() {
    if (dirty && !window.confirm('返回正文会放弃此草稿未保存的改动。继续？')) return
    setPaper(null)
  }
  function promote(version) {
    if (dirty || mainDirty) { app.toast('请先处理当前未保存输入，再切换正式正文。', 'error'); return }
    app.confirm({
      title: '将这份版本设为正文？',
      message: '这份草稿或历史版本将保留，同时把被替换的正文存入版本历史。',
      confirmLabel: '确认设为正文',
      onConfirm: async () => {
        const item = await commit({ content: version.content }, { reset: true })
        if (item) { setCompare(null); setPaper(null); app.toast('已设为正文，原正文已留存。', 'success') }
      },
    })
  }

  function findText(e) {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || !query || !field.current) return
    const f = field.current
    let i = text.indexOf(query, f.selectionEnd)
    if (i < 0) i = text.indexOf(query)
    if (i < 0) { app.toast('当前文稿没有这段文字。'); return }
    f.focus(); f.setSelectionRange(i, i + query.length); selection.current = captureSelection()
  }
  function exportText() {
    if (!d) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([d.title + '\n\n' + text], { type: 'text/plain;charset=utf-8' }))
    a.download = (d.title || '章节') + (working ? ' · 草稿' : '') + '.txt'; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
  }

  const allCh = w.chapters || []
  const main = (w.series || []).find(s => s.kind === 'main')
  const line = main ? allCh.filter(c => c.seriesId === main.id).sort((a,b) => a.order - b.order) : []
  const done = line.filter(c => c.content?.trim())
  const progress = h('div', { className: 'ink-progress' }, h('strong', null, main ? ('主线 · ' + main.title) : '暂无主线系列'),
    main ? ('已写 ' + done.length + ' / ' + line.length + ' 章' + (done.at(-1) ? (' · 最近《' + done.at(-1).title + '》') : '')) : '可从左侧新建主线。',
    d?.threads ? h('div', null, '当前章未回收：' + d.threads) : null,
    main?.description ? h('div', null, main.description) : null)
  const openAssistant = (timelineNote) => { selection.current = captureSelection(); if(selection.current&&typeof timelineNote==='string')selection.current.timelineNote=timelineNote; setSelectionNonce(n=>n+1); setSide('共创'); focus(false) }
  const toolbar = ch && h('div', { className:'ink-tools ink-editor-toolbar' },
    btn('存为草稿', savePaper, effectiveBusy),
    btn('草稿箱 · ' + (ch.manuscripts || []).length, () => {setSide('版本');focus(false)}),
    btn('撤回', () => app.doUndo?.(), !app.historyMeta?.canUndo || dirty || mainDirty || effectiveBusy),
    btn('重做', () => app.doRedo?.(), !app.historyMeta?.canRedo || dirty || mainDirty || effectiveBusy),
    btn('字−', () => setFont(v => Math.max(13, v - 1))),
    btn('字＋', () => setFont(v => Math.min(32, v + 1))),
    btn(focused ? '退出专注' : '专注', () => focus(!focused)),
    h('details',{className:'loom-manuscript-more'},h('summary',null,'更多'),h('div',null,btn('导出文稿', exportText),
    h('input', { type:'search', placeholder:'在文稿中搜索', 'aria-label':'在文稿中搜索', value:query, onChange:e=>setQuery(e.target.value), onKeyDown:findText }))))
  const editingVersion = working && (ch.manuscripts || []).find(x=>x.id===paper.id)
  const modeTools = ch && [
    btn('正文', () => { if (working) returnToMain() }, effectiveBusy, !working, working ? '返回正文' : undefined),
    btn('草稿', () => { if (!working) begin(null) }, effectiveBusy, working, !working ? '写独立草稿' : undefined),
    h('span', {key:'mode-gap',className:'ink-grow'}),
    working ? btn('设为正文', () => setCompare(editingVersion), !editingVersion || dirty || effectiveBusy) : null,
  ]
  const versionPane = ch && h('div', { className: 'ink-pane' },
    h('label', null, '草稿标题', h('input', { value: name, 'aria-label': '草稿标题', onChange: e => setName(e.target.value) })),
    btn('存为独立草稿', savePaper, effectiveBusy),
    (ch.manuscripts || []).length ? null : h('small', null, '还没有草稿或历史正文。'),
    ...(ch.manuscripts || []).map(x => h('div', { key: x.id, className: 'ink-entry' },
      h('b', null, x.name || '未命名版本'),
      h('small', null, [x.at ? new Date(x.at).toLocaleString() : '', x.source, x.model].filter(Boolean).join(' · ')),
      h('div', { className: 'ink-tools' },
        btn('比较', () => setCompare(x)),
        btn('打开作草稿', () => begin(x), effectiveBusy),
        x.source !== '正文' ? btn('删除草稿', () => app.confirm({ title: '只删除这份草稿？', message: '正式正文和历史正文不受影响。', danger: true, confirmLabel: '删除草稿', onConfirm: async () => { const item = await store({ remove: x.id }); if (item && compare?.id === x.id) setCompare(null) } }), effectiveBusy) : null))))
  const referencePane = ch && d && h('div',{className:'ink-pane'},
      h('label', null, '汇入另一章节', h('select', { value: d.joinId || '', onChange: e => setDraft({ joinId: e.target.value }) },
        h('option', { value: '' }, '无'), ...allCh.filter(c => c.id !== ch.id).map(c => h('option', { key: c.id, value: c.id }, c.title)))),
      h('label', null, '未回收伏笔', h('textarea', { rows: 2, value: d.threads || '', onChange: e => setDraft({ threads: e.target.value }) })),
      h('label', null, '人物所知与证据', h('textarea', { rows: 2, value: d.knowledge || '', onChange: e => setDraft({ knowledge: e.target.value }) })))
  const diff = ch && (conflict || compare) ? h('section', { className: 'ink-diff', 'aria-label': '并排比较版本' },
    h('b', null, conflict ? '版本冲突：服务器已有更新' : '比较 · ' + (compare.name || '保存的版本')),
    conflict ? h('p', null, '尚未覆盖新版本。可把当前文字另存为草稿。未保存的章节资料不会包含在草稿里。') : null,
    h('div', { className: 'ink-compare' },
      h('div', null, h('b', null, conflict ? '我的输入' : '已保存正文'), h('pre', null, conflict ? conflict.local : ch.content)),
      h('div', null, h('b', null, conflict ? '服务器正文' : '候选版本'), h('pre', null, conflict ? conflict.latest.content : compare.content))),
    h('div', { className: 'ink-tools' },
      conflict ? btn('将我的输入另存为草稿', async () => {
        if (!window.confirm('保存当前文字为独立草稿，随后加载服务器正文？未保存的章节资料不会保留。')) return
        const item = await commit({ manuscript: { name: '冲突中保留的稿件', content: conflict.local } }, { expected: conflict.latest.updatedAt, reset: true })
        if (item) { clear(); setSide('版本'); app.toast('本地文字已保留为草稿；服务器正文未被覆盖。', 'success') }
      }, effectiveBusy) : btn('将候选设为正文', () => promote(compare), effectiveBusy),
      btn('关闭比较', () => { setCompare(null); setConflict(null) }, effectiveBusy))) : null

  return { working, text, write, dirty, field, font, side, focused, progress, toolbar, modeTools, openAssistant, diff, busy:effectiveBusy, savePaper,
    clear, handleSaveError, captureSelection,
    paneTabs: ch && d && h('div', { className: 'ink-side-tabs', 'aria-label': '写作工具侧栏' }, ...['资料','版本'].map(t => btn(side===t?'返回共创':t, () => setSide(side===t?'共创':t), false, side === t))),
    paneDetails: side === '资料' ? referencePane : side === '版本' ? versionPane : null,
    paneAssistant: ch && d && h('div', { className:'ink-sidebar-co', hidden: side !== '共创' },
      h(InkAssistant, { key:ch.id, chapter:ch, field, text, write, store, w, d, working, takeSelection: () => selection.current, selectionNonce, open:side==='共创' })),
  }
}

/* Descriptive local checks, not author attribution or criticism of intentional counts. */
function StoryLocalAudit({ current, snapshot, scope, locate, btn, checks }) {
  const source = snapshot.text || ''
  const selected = snapshot.selection?.b > snapshot.selection?.a
  const sliced = scope === '选区' && selected
  const start = sliced ? snapshot.selection.a : 0
  const body = sliced ? source.slice(start, snapshot.selection.b) : source
  const length = v => Array.from(v.replace(/\s/g,'')).length
  const sentences = body.split(/[。！？!?；;\n]+/u).map(length).filter(Boolean)
  const paragraphs = body.split(/\n+/u).map(length).filter(Boolean)
  const mean = xs => xs.length ? xs.reduce((a,b) => a+b, 0)/xs.length : 0
  const average = mean(sentences)
  const spread = Math.sqrt(mean(sentences.map(n => (n-average)**2)))
  const matches = [...body.matchAll(/(?:第)?(?:[零〇一二两三四五六七八九十百千万]+|\d+(?:\.\d+)?)(?:个|位|名|只|扇|条|封|件|次|回|年|月|天|小时|刻|步|里|米|寸|章|页|遍|声|下|点|分|秒|碗|杯|盏|份|枚|口|间|座|双|匹|面|张|笔|层|段|艘|号)/gu)]
  const hints=loomLiteraryChecks(body)
  return h('details',{className:'ink-audit'},
    h('summary',null,'本地检查 · '+(hints.length+checks.length)+' 条线索 · 免费'),
    ...checks.map(c=>h('div',{className:'ink-entry',key:c.id},h('b',null,c.dimension),h('p',null,c.summary),h('small',null,c.suggestion))),
    h('p', null, '平均句长 ' + average.toFixed(1) + ' · 句长标准差 ' + spread.toFixed(1) + ' · 平均段长 ' + mean(paragraphs).toFixed(1)),
    h('b',null,'文风线索'),
    ...hints.slice(0,24).map((m,i)=>h('div',{className:'ink-entry',key:m.kind+i},h('strong',null,m.kind+' · '+m.text),h('p',null,m.hint),btn('查看位置',()=>locate(start+m.start,start+m.start+m.text.length),source!==current))),
    h('details',null,h('summary',null,'数量表达 · '+matches.length+' 处（仅供参考）'),
    ...matches.slice(0, 30).map(m => h('div', { key:m.index, className:'ink-entry' },
      h('span', null, body.slice(Math.max(0,m.index-18),m.index), h('mark',null,m[0]), body.slice(m.index+m[0].length,m.index+m[0].length+18)),
      btn('定位原文', () => locate(start + m.index, start + m.index + m[0].length), source !== current))),
    matches.length > 30 ? h('small', null, '仅列出前 30 处，可选择更小范围。') : null))
}



/* ---- 07b-assistant.js ---- */
async function loomRequest(payload,signal,update){
 let received='',done=false,usage
   const res=await fetch(API_BASE,{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({action:'desk.stream',payload:payload}),signal})
   if(!res.ok)throw Error((await res.json()).error||'请求失败 '+res.status)
   const rd=res.body.getReader(),dec=new TextDecoder();let tail=''
   function line(s){if(!s.trim())return;const x=JSON.parse(s);if(x.error)throw Error(x.error)
    if(x.text){received+=x.text;update(x)}
    if(x.done){done=true;usage=x.usage}
   }
   for(;;){const r=await rd.read();tail+=dec.decode(r.value,{stream:!r.done});const lines=tail.split('\n');tail=lines.pop();lines.forEach(line);if(r.done){line(tail);break}}
 if(!done||!received.trim())throw Error('回复中断或为空')
 return usage
}
let loomHistoryDB
function historyOp(kind,chapterKey,value){
 if(!loomHistoryDB)loomHistoryDB=new Promise((resolve,reject)=>{
  const req=indexedDB.open('loom-writing-history',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('items',{keyPath:'id'}).createIndex('chapter','chapter')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 return loomHistoryDB.then(db=>new Promise((resolve,reject)=>{
  const tx=db.transaction('items',['list','all'].includes(kind)?'readonly':'readwrite')
  const table=tx.objectStore('items')
  if(kind==='merge'){
   let count=0
   for(const row of value){
    const insert=table.add(row)
    insert.onsuccess=()=>count++
    insert.onerror=e=>{if(insert.error.name==='ConstraintError')e.preventDefault()}
   }
   tx.oncomplete=()=>resolve(count);tx.onabort=()=>reject(tx.error);return
  }
  const req=kind==='all'?table.getAll():kind==='list'?table.index('chapter').getAll(chapterKey):table.put({...value,chapter:chapterKey})
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
 }))
}
function LoomWritingHistory({entries,mode,onClose,restore,append}){
 const [query,Q]=useState(''),[filter,F]=useState('全部'),[picked,Pick]=useState('')
 const results=entries.filter(x=>(filter==='全部'||filter===x.mode)&&[x.note,x.result,x.source,x.model,x.transfer,...(x.history||[]).flatMap(t=>[t.q,t.a])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 const item=results.find(x=>x.id===picked)||results[0]
 return h(Modal,{title:'共创历史',subtitle:'当前章节 · 打开记录不会改动正文',size:'lg',onClose,
 footer:[h(Btn,{key:'add',disabled:!item,onClick:()=>append(item)},'追加到'+mode+'要求'),h(Btn,{key:'load',variant:'primary',disabled:!item,onClick:()=>restore(item)},'打开记录')]},
 h('div',{className:'wl-row'},h('input',{className:'wl-input',placeholder:'搜索要求、原文、回复或模型',value:query,onChange:e=>Q(e.target.value)}),
 h('select',{className:'wl-select',style:{width:110},value:filter,onChange:e=>F(e.target.value)},...['全部','讨论','改写','续写','审稿'].map(x=>h('option',{key:x},x)))),
 h('div',{style:{display:'grid',gridTemplateColumns:'minmax(125px,34%) minmax(0,1fr)',gap:14,marginTop:14}},
 h('div',{style:{maxHeight:'50vh',overflow:'auto'}},!results.length?'没有匹配的记录':results.map(x=>h('button',{type:'button',key:x.id,onClick:()=>Pick(x.id),className:'wl-menu-item',style:{display:'block',width:'100%',textAlign:'left',background:item===x?'#e1ebe4':'transparent',whiteSpace:'normal',overflowWrap:'anywhere'}},h('small',{style:{display:'block',color:'#52665a'}},x.mode+' · '+(x.at?new Date(x.at).toLocaleString():'旧记录')),(x.note||x.result||x.transfer||'对话').slice(0,52)))),
 item&&h('div',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere',maxHeight:'50vh',overflow:'auto',lineHeight:1.9}},
 h('small',null,[item.mode,item.model,item.kind].filter(Boolean).join(' · ')),item.source&&h('blockquote',null,item.source),item.note&&h('b',null,item.note),
 h('p',null,item.result||item.transfer),item.history?.length?h('details',null,h('summary',null,'对话上下文'),item.history.map((t,i)=>h('p',{key:i},t.q+'\n'+t.a))):null)))
}
function InkAssistant({chapter,field,text,write,store,w,d,working,takeSelection,selectionNonce,open}){
 const app=useApp()
 const tags=['文学审美','人物行为','剧情逻辑','世界设定','机械表达']
 const titles={讨论:'发送',改写:'生成改写',续写:'开始续写',审稿:'开始 AI 审稿'}
 const key='loom-task-'+w.id+'-'+chapter.id
 function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
 const [engine]=useState(()=>loomEngine()||{})
 const [info,Info]=useState({choices:[]}),[panel,Panel]=useState(''),[health,Health]=useState(''),[testing,Test]=useState(false)
 const [preset,Preset]=useState(()=>{try{return localStorage.getItem('loom-preset')||'无限锚'}catch{return '无限锚'}})
 const styles={'无限锚':'第一行直接给出作品或结论，省略开场白。','标准模式':'按任务给出清晰的回答。','聊天模式':'用自然的对话和作者交流。','PTC 模式':'先归纳并去除重复资料，再分项核对。','极简模式':'仅输出必要的内容。','创造模式':'发掘新颖的叙事可能，尊重已有世界设定。'}
 const models=loomChoices(info)
 const [init]=useState(()=>{const v=read(key);return {...v,...v.slots?.[v.mode],model:v.model}}),[mode,M]=useState(init.mode||'讨论'),[model,L]=useState(engine.model||init.model||(window.loomDesktop?'qwen':'default')),[depth,D]=useState(engine.depth||init.depth||'均衡')
 const chosenByHand=useRef(false)
 function chooseModel(x){if(x==='configure')return app.openModal('connections');chosenByHand.current=true;L(x);Health('')}
 async function refreshModels(){
  try{const data=await api('model.catalog',{});Info(data)
   if(!chosenByHand.current&&!window.loomDesktop&&['deepseek-flash','deepseek-v4-pro'].includes(engine.model||init.model))L('default')
  }catch(e){Health('模型目录读取失败：'+e.message)}
 }
 useEffect(()=>{
  refreshModels()
  const update=({detail})=>{Info(detail.data);chooseModel(detail.id)}
  window.addEventListener('loom-connections',update)
  return ()=>window.removeEventListener('loom-connections',update)
 },[])
 useEffect(()=>{Health('');try{localStorage.setItem('loom-active-engine',JSON.stringify({model,depth}))}catch{}},[model,depth])
 const connected=info.choices.find(x=>x.id===model)
 const remote=connected?.kind==='api'||connected?.kind==='codex'
 if(!models[model])models[model]=info.choices.length?'请重新选择模型':'读取中…'
 const latest=useRef(model);latest.current=model
 async function check(){
  if(testing||busy)return
  if(!connected)return Health('请先在模型与连接中重新选择模型')
  if(!model.startsWith('gguf:')&&model!=='qwen'&&!window.confirm('只发送测试短句，不含作品。可能使用当前模型额度，继续？'))return
  Test(true);Health('')
  try{const x=await api('model.check',{model,depth})
   if(latest.current===model)Health('已收到「'+x.reply+'」 · '+(x.ms/1000).toFixed(1)+' 秒')
  }catch(e){if(latest.current===model)Health(e.message==='fetch failed'?'本地服务未启动，请选本机 GGUF 文件。':e.message)}
  finally{Test(false)}
 }

 const [origin,O]=useState(init.origin||null),[note,N]=useState(init.note||''),[result,R]=useState(init.result||''),[undo,U]=useState(null),[history,H]=useState(init.history||[])
 const [scope,S]=useState(init.scope||'当前章'),[rules,F]=useState(init.rules||tags),[refs,J]=useState(init.refs||[]),[parts,P]=useState(init.parts||[]),[state,B]=useState(init.result?'已恢复候选':'就绪'),[busy,W]=useState(false),[secs,Tm]=useState(0),[actual,A]=useState(init.actual||''),[team,G]=useState(()=>read('loom-team')),[transfer,V]=useState(init.transfer||''),[loss,Y]=useState(false)
 
 const [pending,Pending]=useState(null),[usage,Usage]=useState(''),[ignored,Ignore]=useState(init.ignored||[]),[fix,Fix]=useState(init.fix||null),[fixing,Fixing]=useState(false)
 useEffect(()=>{const update=e=>Info(v=>({...v,limit:e.detail}));window.addEventListener('loom-budget',update);return()=>window.removeEventListener('loom-budget',update)},[])
 const controller=useRef(),scroll=useRef(),last=useRef(selectionNonce)
 const mismatch=origin&&(origin.text!==text||origin.working!==working)
 const editing=mode==='改写',review=mode==='审稿',talk=mode==='讨论'
 const snap=()=>({a:field.current?.selectionStart||0,b:field.current?.selectionEnd||0,text,working})
 const current=origin||snap()
 const selected=current.text.slice(current.a,current.b)
 const book=useMemo(()=>review&&scope==='全书'?w.chapters.filter(c=>(c.id===chapter.id?text:c.content)?.trim()).map(c=>c.title+'\n'+(c.id===chapter.id?text:c.content)).filter(x=>x.trim()):[],[w,review,scope,chapter.id,text])
 const source=review&&scope==='全书'?book.join('\n\n'):review&&scope==='当前章'?text:mode==='续写'?current.text.slice(Math.max(0,current.b-1800),current.b):selected
 const material={
 人物:w.characters.filter(x=>(d.characters||chapter.characterIds||[]).includes(x.id)).map(x=>x.name+' '+x.notes).join('\n'),
 灵感:w.inspirations.filter(x=>(d.linked||chapter.linkedInspirationIds||[]).includes(x.id)).map(x=>x.title+' '+x.text).join('\n'),
 设定:[w.highConcept?.statement,d.summary,...w.lore.filter(x=>chapter.regionId&&x.regionId===chapter.regionId).map(x=>x.content)].filter(Boolean).join('\n'),
 时间:[d.timeLabel,chapter.worldAt].filter(x=>x!=null).join(' '),
 前后文:current.text.slice(Math.max(0,current.a-400),current.a)+'〔选区〕'+current.text.slice(current.b,current.b+400)}
 const invalid=mismatch?'文稿已变化，请重新取文':editing&&!selected?'请选中正文':review&&!source.trim()?'请先选择审稿内容':review&&!rules.length?'至少选择一项规则':talk&&!note.trim()?'请输入问题':mode==='续写'&&!source&&!note?'请填写开篇方向':''
 function capture(x=snap()){
  if(busy)return
  Pending(null);O(x);R('');P([]);A('');B('就绪');Ignore([]);Fix(null);Usage('')
 }
 useEffect(()=>{if(!open)return
  if(last.current!==selectionNonce && takeSelection()?.timelineNote){
    last.current=selectionNonce
    if(busy){app.toast('请等当前生成完成再核对时间线','info');return}
    const {timelineNote,...origin}=takeSelection()
    startNew('改写')
    loadSlot('改写',{origin,note:timelineNote})
    return
  }
  if(busy)return
  if(last.current!==selectionNonce){last.current=selectionNonce;capture(takeSelection()||snap());if(mode==='改写'&&!takeSelection()?.a&& !takeSelection()?.b)switchMode('讨论')}
  else if(!origin&&!result)O(snap())
 },[open,selectionNonce])
 useEffect(()=>{const f=field.current;if(!open||!f||busy||result)return
 const update=e=>{if(e.type==='select'&&document.activeElement!==f)return;O(snap());B('就绪')}
 for(const k of ['select','mouseup','keyup','blur'])f.addEventListener(k,update)
 return()=>{for(const k of ['select','mouseup','keyup','blur'])f.removeEventListener(k,update)}
 },[open,busy,result,text,working])
 useEffect(()=>{if(!result&&!busy&&(!origin||mismatch))O(snap())},[text,working])
 useEffect(()=>()=>controller.current?.abort(),[])
 useEffect(()=>{if(!busy)return;const id=setInterval(()=>Tm(x=>x+1),1000);return()=>clearInterval(id)},[busy])
 useEffect(()=>{if(busy&&!fixing&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight},[result,busy])
 const [migrated,Migrated]=useState(!init.archive?.length),slots=useRef(init.slots||{}),[entries,Entries]=useState([]),[diskError,DiskError]=useState(false)
 function addRecord(x){
  if(!(x.result||x.note?.trim()||x.transfer||x.history?.length))return
  const row={...x,id:x.id||key+'-'+Date.now()+'-'+Math.random(),at:x.at??Date.now()}
  Entries(list=>[row,...list.filter(v=>v.id!==row.id)])
  historyOp('put',key,row).catch(()=>DiskError(true))
 }
 useEffect(()=>{
  let mounted=true
  const legacy=(init.archive||[]).map((x,i)=>({...x,id:key+'-legacy-'+i+'-'+x.result.slice(0,24),at:0}))
  if(legacy.length)Promise.all(legacy.map(x=>historyOp('put',key,x))).then(()=>{if(mounted)Migrated(true)}).catch(()=>DiskError(true))
  historyOp('list',key).then(rows=>{
   if(mounted)Entries(cur=>[...cur,...rows.filter(x=>!cur.some(v=>v.id===x.id))].sort((a,b)=>b.at-a.at))
  }).catch(()=>DiskError(true))
  return()=>{mounted=false}
 },[])
 function snapshot(){
  return {mode,note,result,ignored,fix,origin:origin&&(result||note||selected)?origin:null,history,transfer,scope,refs,rules,parts,actual,model:actual||models[model],source:source.slice(0,1200),state}
 }
 useEffect(()=>{if(busy)return
  const active=snapshot()
  slots.current[mode]=active
  try{localStorage.setItem(key,JSON.stringify({mode,model,depth,slots:slots.current,archive:migrated?undefined:init.archive}));Y(false)}catch{Y(true)}
 },[busy,result,mode,model,history,transfer,note,scope,refs,rules,depth,parts,actual,origin,migrated,fix,ignored])
 function saveDraft(x){
  if(!x)return
  if(entries.some(v=>v.mode===x.mode&&v.result===x.result&&v.source===x.source&&(v.note===x.note||(!x.note&&x.mode==='讨论'&&x.result))))return
  addRecord({...x,kind:'工作记录'})
 }
 function loadSlot(x,data){
  const pos=data?.origin||snap()
  if(!data?.origin&&x==='续写'&&!pos.b&&text)pos.a=pos.b=text.length
  Pending(null);Usage("");Ignore(data?.ignored||[]);Fix(data?.fix||null);M(x);O(pos);N(data?.note||'');R(data?.result||'');P(data?.parts||[]);A(data?.actual||'')
  V(data?.transfer||'');H(data?.history||[]);J(data?.refs||[]);F(data?.rules||tags)
  S(data?.scope||(pos.a!==pos.b?'选段':'当前章'))
  B(data?.result?'已恢复候选':'就绪')
  if(team[x]&&models[team[x]])chooseModel(team[x])
  Panel('')
 }
 function switchMode(x){
  if(busy||x===mode)return
  slots.current[mode]=snapshot()
  loadSlot(x,slots.current[x])
 }
 function startNew(x=mode){
  if(busy)return
  slots.current[mode]=snapshot()
  const previous=slots.current[x]
  if(previous?.result||previous?.history?.length||previous?.note||previous?.transfer)saveDraft(previous)
  loadSlot(x,null)
 }
 function reopen(x){
  slots.current[mode]=snapshot()
  const old=slots.current[x.mode]
  saveDraft(old)
  if(x.mode==='讨论'&&x.kind==='生成结果'){
   loadSlot(x.mode,{...x,note:'',history:[...(x.history||[]),{q:x.note,a:x.result}]})
  }else loadSlot(x.mode,x.origin||!x.result||x.mode==='讨论'?x:{...x,result:'',transfer:x.result,note:x.note||'参考这份历史内容'})
 }
 const excerpts=refs.map(k=>k+'：'+material[k]).join('\n')
 const [method,Method]=useState(()=>{try{return localStorage.getItem('loom-edit-method')||''}catch{return ''}})
 useEffect(()=>{const changed=e=>Method(e.detail);window.addEventListener('loom-edit-method',changed);return()=>window.removeEventListener('loom-edit-method',changed)},[])
 const instruction=review?'按以下维度审稿：'+rules.join('、')+'。最多列出 12 个最重要的问题，逐条独立成段，每条格式为「原文短语」｜问题｜修改建议。只报有证据的问题，不要改写全文。保护有意数量、口癖、叙述者认知差异。':talk?'和作者讨论，接续已有对话。':editing?'只输出替换选段的小说正文。':'只输出光标以后的新增正文，不重复前文。'
 const prompt=[styles[preset],instruction,editing?loomEditMethods.find(([k])=>k===method)?.[1]:'','保留视角和人物口吻，避免用抽象感悟复述动作。',talk?history.slice(-3).map(x=>'作者：'+x.q+'\n编辑：'+x.a).join('\n'):'',transfer?'上位编辑交接：'+transfer:'',note?'作者要求：'+note:'',excerpts,source?'引用原文：\n'+source:''].filter(Boolean).join('\n\n')
 const checks=useMemo(()=>review&&scope==='当前章'?localChapterChecks(w,{...chapter,content:text},app.analysis):[],[review,scope,w,chapter,text,app.analysis])
 const jobs=useMemo(()=>{
  if(!review)return prompt.length<=24000?[prompt]:[]
  const head=prompt.slice(0,prompt.length-source.length)
  if(head.length>9000)return []
  const queue=[]
  for(let tail of book.length?book:[source]){
   while(tail){
    let n=Math.min(tail.length,10000)
    if(n<tail.length){const cut=tail.lastIndexOf('\n',n);if(cut>5000)n=cut+1}
    queue.push(head+tail.slice(0,n));tail=tail.slice(n)
   }
  }
  return queue
 },[review,prompt,scope,source])
 async function send(resume=false){
  const retry=resume===true&&pending&&pending.prompt===prompt
  const queue=retry?jobs.slice(pending.index):jobs
  if(retry&&pending.tail)queue[0]+='\n\n上次输出因中断停在下文末尾，请只补充余下内容，不要重复：\n'+pending.tail
  if(queue.some(p=>p.length>24000)){B('续接后输入超长，请缩小范围');return}
  if(testing||busy||invalid||controller.current||fix)return
  if(!queue.length){B('发送内容过长，请缩小选区或减少引用资料');return}
  if(!connected){B('请重新选择模型');return}
  if((retry||remote||queue.length>1)&&!window.confirm('向 '+(connected.url||connected.label)+' 发送 '+queue.reduce((n,x)=>n+x.length,0)+' 字，共 '+queue.length+' 次请求，可能消耗额度。继续？'))return
  Usage('');Ignore([]);Fix(null)
  let inputTokens=0,outputTokens=0,reported=0
  const ac=new AbortController();controller.current=ac;let used=models[model]
  O(current);W(true);Tm(0);R(retry?result:'');P([]);A('');B('正在准备')
  let all=retry?result:'',index=retry?pending.index:0,fragment=''
  try{
   B('等待响应')
   for(const [seq,piece] of queue.entries()){
   if(ac.signal.aborted)throw Error('已停止')
   const prefix=queue.length>1?'第 '+(seq+1)+' / '+queue.length+' 段 · ':''
   B(prefix+'等待响应')
   index=seq+(retry?pending.index:0);fragment=seq===0&&retry?pending.tail:''
   if(seq)all+='\n\n'
   const totals=await loomRequest({model,prompt:piece,depth,task:mode},ac.signal,x=>{
    fragment+=x.text;all+=x.text;R(all);A(used=x.model||models[model]);B(prefix+'生成中')
   })
   const a=totals?.input??totals?.inputTokens,b=totals?.output??totals?.outputTokens
   if(Number.isFinite(a)&&Number.isFinite(b)){inputTokens+=a;outputTokens+=b;reported++}

   }
   Pending(null)
   Usage(reported===queue.length?'输入 '+inputTokens+' · 输出 '+outputTokens+' Token':'约 '+Math.ceil(queue.reduce((n,x)=>n+x.length,0)*1.2)+' 输入 / '+Math.ceil((all.length-(retry?result.length:0))*1.2)+' 输出 Token（按字数估算，不含推理）')
   if(talk){H(h=>[...h,{q:note,a:all}].slice(-10));N('')}
   addRecord({...snapshot(),origin:current,actual:used,model:used,result:all,parts:[],kind:'生成结果'});B('已完成')
  }catch(e){if(all.trim())Pending({index,tail:fragment.slice(-800),prompt});if(all.trim())addRecord({...snapshot(),origin:current,actual:used,model:used,result:all,parts:[],kind:'未完成'});else {R(result);P(parts);A(actual)}B(ac.signal.aborted?'已停止，保留已有内容':/context length|context.window|上下文长度|输入太长/i.test(e.message)?'输入超出上下文，请缩小原文或减少引用':/quota|429|余额不足/i.test(e.message)?'额度不足或限流，请检查余额或稍后重试':e.message==='fetch failed'?'服务未连接，请检查本地模型或换端':e.message)}
  finally{W(false);controller.current=null}
 }
 const button=(label,fn,disabled=false,primary=false,pressed)=>h('button',{key:label,type:'button',className:'ink-button'+(primary?' ink-primary':''),disabled,onClick:fn,'aria-pressed':pressed},label)
 const row=(...children)=>h('div',{className:'ink-tools'},...children)
 const select=(value,set,labels,title)=>h('select',{value,onChange:e=>set(e.target.value),disabled:busy,'aria-label':title},Object.entries(labels).map(([k,v])=>h('option',{key:k,value:k},v)))
 const paras=result.split(/\n+/).filter(v=>v.trim())
 const chosen=parts.length?paras.filter((_,i)=>!parts.includes(i)).join('\n\n'):result
 const next=current.text.slice(0,editing?current.a:current.b)+chosen+current.text.slice(current.b)
 function apply(){if(mismatch||!chosen||busy)return;U({before:text,next,working});write(next);R('');B('已应用到编辑区，待保存')}
 async function locate(s,revise=false,index){
  if(busy)return
  const quote=s.match(/[「“](.*?)[」”]/)?.[1]||s.split(/[｜|]/)[0].trim()
  const at=scope==='选段'&&selected.includes(quote)?current.a+selected.indexOf(quote):text.indexOf(quote)
  if(revise&&at>=0&&(scope==='选段'?selected.indexOf(quote,selected.indexOf(quote)+1)>=0:text.indexOf(quote,at+1)>=0)){B('原文有多处匹配，请手动选中后改写');return}
  if(at<0||!quote){const other=w.chapters.find(c=>c.id!==chapter.id&&quote&&c.content.includes(quote));if(other&&window.confirm('原文在《'+other.title+'》，打开此章？'))app.openInWorkshop('chapter',other.id);else B('当前章未匹配，请核对原文');return}
  field.current.focus();field.current.setSelectionRange(at,at+quote.length)
  if(!revise||!connected)return
  if(remote&&!confirm('发送此条审稿意见及所引原文至 '+(connected.url||connected.label)+'？'))return
  const ac=new AbortController()
  controller.current=ac
  const base={index,at,quote,replacement:'',partial:true}
  let answer=''
  Fix(base);W(true);Fixing(true);B('正在修订');Tm(0)
  try{
   await loomRequest({model,depth,task:'改写',prompt:'根据审稿意见修改引文。只返回替换引文的文字，不加说明或额外引号。\n'+s+'\n原文：'+quote},ac.signal,x=>{answer+=x.text;Fix({...base,replacement:answer})})
   Fix({...base,replacement:answer,partial:false});B('请核对候选稿')
  }catch(e){B(ac.signal.aborted?'已停止，保留未完成稿':e.message)}
  finally{W(false);Fixing(false);controller.current=null}
 }
 function acceptFix(){
  if(!fix||busy||mismatch||fix.partial||text.slice(fix.at,fix.at+fix.quote.length)!==fix.quote)return
  const next=text.slice(0,fix.at)+fix.replacement+text.slice(fix.at+fix.quote.length)
  U({before:text,next,working,index:fix.index})
  O({...current,text:next,a:fix.at,b:fix.at+fix.replacement.length})
  write(next);Ignore([...ignored,fix.index]);Fix(null);B('已应用到编辑区，待保存')
 }
 function issue(s,i){
  if(ignored.includes(i))return button('恢复第 '+(i+1)+' 条',()=>Ignore(ignored.filter(v=>v!==i)),busy)
  const here=fix?.index===i
  return h(React.Fragment,null,h('p',null,s),
   here?h('div',{className:'v-guide'},h('small',null,'原文'),h('blockquote',null,fix.quote),
    h('small',null,fix.partial?'候选稿 · 未完成':'候选稿 · 可编辑'),
    h('textarea',{className:'wl-textarea',rows:4,'aria-label':'修订候选稿',disabled:busy,value:fix.replacement,onChange:e=>Fix({...fix,replacement:e.target.value})}),
    row(button('采纳',acceptFix,busy||mismatch||fix.partial||!fix.replacement.trim(),true),button('换一版',()=>locate(s,true,i),busy||mismatch),button('放弃修改',()=>Fix(null),busy))):
   /[｜|]/.test(s)&&row(button('定位',()=>locate(s),busy),button('生成修改',()=>locate(s,true,i),busy||mismatch||!!fix),button('忽略',()=>Ignore([...ignored,i]),busy)))
 }
 const actions=review?null:talk?row(...['灵感','人物','设定'].map((label,i)=>button('转为'+label,()=>app.openModal(['inspiration','character','lore'][i],{item:{text:result,notes:result,content:result,title:'共创记录'}}),busy)),button('转为草稿',()=>store({name:'讨论摘录',content:result}),busy)):row(button(editing?'替换选段':'插入续写',apply,busy||mismatch||!chosen,true),button('存为草稿',()=>store({name:mode+'候选',model:actual,content:next}),busy||!chosen))
 return h('section',{className:'ink-pane ink-live-assistant v-assist','aria-label':'章节选段共创'},
 h('div',{className:'v-head'},
 h('div',{className:'loom-pickers'},select(model,chooseModel,{...models,configure:'＋ 模型与连接'},'执行模型'),select(preset,v=>{Preset(v);localStorage.setItem('loom-preset',v)},Object.fromEntries(Object.keys(styles).map(x=>[x,x])),'写作模式')),
 connected?.url?h('small',null,'推理强度由服务端控制'):h('div',{className:'loom-depth'},h('small',null,'推理强度'),...['快速','均衡','深度'].map(x=>button(x,()=>D(x),busy,false,x===depth))),
 h('div',{className:'loom-modes'},Object.keys(titles).map(x=>button(x,()=>switchMode(x),busy,false,mode===x)))),
 h('div',{className:'loom-line'},button('＋ 新建'+mode,()=>startNew(),busy),button('历史记录',()=>Panel('历史记录'),busy)),
 panel==='历史记录'&&h(LoomWritingHistory,{mode,entries,onClose:()=>Panel(''),restore:reopen,append:x=>{N(v=>[v,x.result||x.note||x.transfer].filter(Boolean).join('\n'));Panel('')}}),
 h('div',{className:'ink-assistant-scroll',ref:scroll},
 h('div',{className:'loom-line'},h('button',{className:'loom-check',onClick:check,disabled:busy||testing,title:health||'发送一条固定短句，不带作品'},testing?'检查中…':health?.startsWith('已收到')?'● 已连接 · 复测':health?'连接失败 · 重试':'检查连接'),button('模型与分工',()=>Panel('模型与分工'),busy)),
 health&&h('small',{className:'loom-health',role:'status'},health),
 panel==='模型与分工'&&h(Modal,{title:'模型与分工',size:'sm',onClose:()=>Panel('')},
 h('div',{className:'v-guide'},h('b',null,models[model]),h('small',null,model.startsWith('gguf:')?info.base+' / '+model.slice(5)+(info.runner?' · 按需加载':' · 缺少推理程序'):connected?.url?connected.url+' · '+connected.model: model==='qwen'?'本地 OpenAI 兼容服务，模型由环境变量指定。':connected?.kind==='codex'?'Codex CLI · low / medium / high':'DSH 直接调用 · off / low / high'),
 h('p',null,'写作模式使用织境本地指令。不会切换宿主 Agent、工具权限或审核设置。'),h('p',null,styles[preset]),
 h('small',null,'GGUF 深度模式开启思考。兼容服务的推理由服务端控制。'),
 button('刷新本地模型',refreshModels),
 h('details',null,h('summary',null,'分工与交接'),transfer&&h('blockquote',null,transfer),h('small',null,'按任务自动选端，手动发送。交接内容可在发送预览中核对。'),
 Object.keys(titles).map(x=>h('div',{key:x,className:'ink-tools'},x,select(team[x]||'',v=>{const next={...team,[x]:v};G(next);localStorage.setItem('loom-team',JSON.stringify(next));if(mode===x&&v)L(v)},{'':'跟随当前',...models},x+'分工'))),
 button('清除交接',()=>V(''),!transfer||busy)))),
  editing&&method&&row(h('small',null,'默认改写 · '+method),button('恢复默认',()=>{Method('');localStorage.removeItem('loom-edit-method')},busy)),
  review&&h('div',null,row(...['选段','当前章','全书'].map(x=>button(x,()=>{if(x===scope)return;saveDraft(snapshot());S(x);capture()},busy||!!fix,false,x===scope))),h('details',null,h('summary',null,'审稿规则 · '+rules.length+' 项'),tags.map(x=>h('label',{key:x,style:{display:'block'}},h('input',{type:'checkbox',checked:rules.includes(x),onChange:e=>F(e.target.checked?[...rules,x]:rules.filter(v=>v!==x))}),x)))),
 review&&scope!=='全书'&&source&&h(StoryLocalAudit,{current:text,snapshot:{text:current.text,selection:current},scope:scope==='选段'?'选区':'正文',btn:button,checks,locate:(a,b)=>{field.current.focus();field.current.setSelectionRange(a,b)}}),
 review&&scope==='当前章'&&h('details',null,h('summary',null,'高级 · 整章校核与批量修订'),h('small',null,working||text!==chapter.content?'请先保存正文并返回正文模式。':'对照时间线、人物与世界设定。默认不写回正文。'),button('打开批量修订',()=>app.openModal('review',{chapterId:chapter.id}),busy||working||text!==chapter.content)),
 h('div',{className:'loom-line'},h('small',null,(review?scope:mode==='续写'?'光标前文':'已选正文')+' · '+source.length+' 字'),button('引用资料'+(refs.length?' · '+refs.length:''),()=>Panel('引用资料'))),
 source?h('blockquote',null,source.length>800?source.slice(0,800)+'…':source):null,
 panel==='引用资料'&&h(Modal,{title:'引用资料与发送预览',onClose:()=>Panel(''),footer:h(Btn,{onClick:()=>Panel('')},'完成')},
 h('div',{className:'v-guide'},row(button('重新取文',()=>capture(),busy),!review&&mode!=='续写'&&source?button('移除选段',()=>capture({...current,a:current.b}),busy):null),
 ...Object.keys(material).map(k=>h('label',{key:k},h('input',{type:'checkbox',checked:refs.includes(k),disabled:busy||!material[k],onChange:e=>J(e.target.checked?[...refs,k]:refs.filter(x=>x!==k))}),k+'　'+(material[k]?.length||0)+' 字')),
 h('pre',{style:{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}},prompt))),
 !busy&&!result&&!history.length&&h('div',{className:'v-answer'},h('b',null,{讨论:'想聊聊哪一段？',改写:selected?'输入要求，试试改写':'在正文中选一段，试试改写',续写:'从光标处继续故事',审稿:'可直接审稿，补充要求选填'}[mode])),

 talk&&history.map((x,i)=>h('div',{key:i},h('strong',null,x.q),i===history.length-1&&x.a===result?null:h('pre',null,x.a))),
 result&&h('article',{className:'v-answer'},h('small',null,actual+' · '+result.length+' 字'),
 review&&(!busy||fixing)?h(React.Fragment,null,h('small',null,'待看 '+(paras.length-ignored.length)+' · 已处理 '+ignored.length),paras.map((s,i)=>h('div',{key:i},issue(s,i)))):h('pre',null,result),
 !busy&&!review&&!talk&&paras.length>1&&h('details',null,h('summary',null,'逐段选择'),paras.map((s,i)=>h('label',{key:i,style:{display:'block'}},h('input',{type:'checkbox',checked:!parts.includes(i),onChange:e=>P(e.target.checked?parts.filter(j=>j!==i):[...parts,i])}),s.slice(0,36)))))),
 h('div',{className:'ink-compose'},
 result&&!busy&&!fix&&h('div',null,actions,row(pending?.prompt===prompt&&button('继续生成',()=>send(true),!!invalid),button('交给下一位',()=>{const t=result;startNew('讨论');V(t);N('接着上份结果提出修改建议');B('请选择接手模型并确认发送')}),button('放弃',()=>capture()))),
 undo&&button('撤回此次应用',()=>{write(undo.before);if(review&&undo.index!=null){O({...current,text:undo.before});Ignore(ignored.filter(i=>i!==undo.index))}U(null);B('已撤回')},busy||text!==undo.next||working!==undo.working),
 h('div',{className:'loom-line'},h('small',null,busy?result.length+' 字':usage||('预计 '+jobs.length+' 次 · '+jobs.reduce((n,x)=>n+x.length,0)+' 字')),connected?.kind==='codex'?h('small',null,'CLI 控制'):button('Token · '+(info.limit||'自动'),()=>app.openModal('budget'),busy)),
 h('textarea',{'aria-label':'创作要求',rows:2,disabled:busy,placeholder:{讨论:'想讨论什么？',改写:'改写要求（可选）',续写:'接下来发生什么？（可选）',审稿:'补充审稿要求（可选）'}[mode],value:note,onChange:e=>N(e.target.value),onKeyDown:e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing&&e.keyCode!==229){e.preventDefault();send()}}}),
 h('div',{className:'ink-compose-actions'},h('small',{role:'status'},diskError?'历史写入失败，请保存草稿':loss?'任务未能缓存':busy?state+' · '+secs+' 秒':mismatch?invalid:state==='就绪'&&invalid?invalid:state),busy?button('停止生成',()=>controller.current?.abort()):button(result&&!talk?(review?'重新审稿':'换一版'):titles[mode],()=>send(),testing||!!invalid||!!fix,true))))
}






/* ---- 07c-workshop-layout.js ---- */

/* Story Workshop: prototype paper-and-ink layout bound to the actual project. */
const LOOM_WORKSHOP_PAPER_CSS = [
  '.ink-workshop-shell{--ink-paper:#fffefa;--ink-rail:#f4f3eb;--ink-panel:#f7f8f4;--ink-rule:#e3e2d9;--ink-text:#282f2c;--ink-muted:#687269;--ink-green:#20594f;--ink-active:#e1ebe4;--ink-gold:#9c6b42;--wl-text:var(--ink-text);--wl-muted:var(--ink-muted);--wl-accent:var(--ink-green);--wl-surface:var(--ink-paper);--wl-surface2:var(--ink-panel);--wl-overlay:var(--ink-paper);--wl-border:var(--ink-rule);--wl-border2:#cacdc3;--wl-dim:#647168;--wl-faint:#41584c;--wl-sel:var(--ink-active);--wl-sel-border:#b5cbbd;background:#faf9f5;padding:0;gap:0;min-height:100%;color:var(--ink-text);font-family:"Microsoft YaHei","PingFang SC",system-ui,sans-serif;font-size:14px}',
  '.ink-workshop-shell,.ink-workshop-shell *{box-sizing:border-box}',
  '.ink-workshop-top{display:flex;flex:none;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .ink-workshop-top .wl-page-head{order:2;border:0;min-height:35px;padding:3px 12px}',
  '.ink-workshop-shell .ink-workshop-top .wl-page-head>div:first-child{display:none}',
  '.ink-workshop-shell .ink-workshop-top .wl-workshop-toolbar{order:1;border:0}',
  '.ink-workshop-shell .wl-page-head{position:static;padding:8px 16px;margin:0;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule);min-height:43px;gap:8px}',
  '.ink-workshop-shell .wl-page-title{color:var(--ink-green);font:700 17px/1.2 "Songti SC",SimSun,Georgia,serif;margin:0;gap:7px}',
  '.ink-workshop-shell .wl-workshop-toolbar{padding:2px 14px;background:var(--ink-paper);border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .wl-workshop-layout{display:grid;grid-template-columns:clamp(205px,18vw,284px) minmax(0,1fr);gap:0;align-items:stretch;min-height:0;flex:none;height:var(--ink-desktop-height,calc(100dvh - 124px));background:var(--ink-paper)}',
  '.ink-workshop-shell .wl-workshop-main{gap:0;height:100%;min-height:0}',
  '.ink-workshop-shell .wl-story-nav{position:static;max-height:none;min-height:0;min-width:0;overflow:auto;display:flex;gap:0;padding:16px;background:var(--ink-rail);border:0;border-right:1px solid var(--ink-rule);border-radius:0}',
  '.ink-workshop-shell .wl-story-nav-head{position:static;background:transparent;padding:8px 2px;margin-top:7px;color:var(--ink-green)}',
  '.ink-workshop-shell .wl-story-nav-list{padding:5px 0}',
  '.ink-workshop-shell .wl-nav-series{background:transparent;border-color:transparent}',
  '.ink-workshop-shell .wl-nav-chapter{background:transparent;border:0;min-height:43px;text-align:left;padding:6px 8px}',
  '.ink-workshop-shell .wl-nav-chapter.is-active{background:var(--ink-active);color:var(--ink-green);border-radius:7px}',
  '.ink-workshop-shell .wl-nav-chapter-title{font-weight:650}',
  '.ink-workshop-shell .wl-nav-chapter-order{font-family:Georgia,serif;color:var(--ink-green)}',
  '.ink-workshop-identity{display:grid;gap:6px;margin-bottom:9px}',
  '.ink-workshop-cover{display:block;width:100%;aspect-ratio:300/204;object-fit:cover;border-radius:10px;border:1px solid var(--ink-rule);background:#e7e6d9;overflow:hidden}',
  '.ink-workshop-cover-placeholder{display:grid;place-items:center;color:#50766a;background:radial-gradient(circle at 70% 25%,#f8ebcd 0 15%,transparent 16%),linear-gradient(145deg,#c6dbc9,#efe7d2 66%,#d6dabe);font:500 12px/1.4 "Microsoft YaHei",sans-serif;letter-spacing:2px}',
  '.ink-workshop-identity h3{margin:6px 0 0;font:700 22px/1.35 "Songti SC",SimSun,Georgia,serif;color:var(--ink-text);overflow-wrap:anywhere}',
  '.ink-workshop-identity small,.ink-publications small{font-size:12px;color:var(--ink-muted)}',
  '.ink-workshop-identity-actions{display:flex;gap:4px;align-items:center;flex-wrap:wrap}',
  '.ink-workshop-mainline{padding:10px 11px;margin:6px 0 2px;line-height:1.64;border-radius:8px;background:var(--ink-active);color:var(--ink-green);overflow-wrap:anywhere}',
  '.ink-workshop-mainline strong{display:block;color:var(--ink-green)}',
  '.ink-workshop-mainline p{white-space:pre-wrap;margin:4px 0}',
  '.ink-workshop-mainline a{color:var(--ink-green)}',
  '.ink-workshop-chapter-context{padding:10px 1px 0;border-top:1px solid var(--ink-rule);margin-top:13px;display:grid;gap:4px}',
  '.ink-workshop-chapter-context .ink-button{justify-content:flex-start;text-align:left;width:100%;background:transparent;border-color:transparent;white-space:normal}',
  '.ink-workshop-chapter-context .ink-button:hover{background:var(--ink-active)}',
  '.ink-workshop-shell .ink-desk{display:block;min-height:0;height:100%;border:0;border-radius:0;box-shadow:none;overflow:visible;background:var(--ink-paper);color:var(--ink-text);--ink-main:var(--ink-text);--ink-paper:#fffefa}',
  '.ink-workshop-shell .ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) clamp(295px,26vw,420px);gap:0;height:100%;align-items:stretch}',
  '.ink-workshop-shell .ink-desk .wl-ch-main{display:flex;min-height:0;height:100%;padding:0;gap:0;border:0;background:var(--ink-paper);color:var(--ink-text);min-width:0}',
  '.ink-workshop-shell .ink-desk .wl-ch-meta{display:flex;flex-direction:column;min-height:0;height:100%;min-width:0;overflow:hidden;padding:0;border-left:1px solid var(--ink-rule);background:var(--ink-panel)}',
  '.ink-manuscript-bar{display:flex;gap:7px;align-items:center;flex-wrap:wrap;min-height:44px;padding:7px 13px;border-bottom:1px solid var(--ink-rule);background:var(--ink-paper)}',
  '.ink-manuscript-bar .ink-grow,.ink-manuscript-footer .ink-grow{flex:1;min-width:8px}',
  '.ink-manuscript-bar .ink-crumb{color:var(--ink-muted);min-width:88px;font-size:12px}',
  '.ink-manuscript-bar .ink-button{white-space:nowrap}',
  '.ink-manuscript-mode{display:flex;gap:6px;align-items:center;flex-wrap:wrap;min-height:39px;padding:5px 13px;border-bottom:1px solid var(--ink-rule)}',
  '.ink-manuscript-mode .ink-grow{flex:1}',
  '.ink-manuscript-mode .ink-button[aria-pressed=true],.ink-side-heading .ink-button[aria-pressed=true],.ink-editor-toolbar .ink-button[aria-pressed=true]{background:var(--ink-active);color:var(--ink-green);font-weight:700}',
  '.ink-workshop-shell .ink-button{display:inline-flex;gap:5px;align-items:center;border:1px solid transparent;background:transparent;color:var(--ink-text);font-size:12px;padding:6px 7px;border-radius:7px}',
  '.ink-workshop-shell .ink-button:hover{background:var(--ink-active)}',
  '.ink-workshop-shell .ink-button:focus-visible,.ink-workshop-shell textarea:focus-visible,.ink-workshop-shell select:focus-visible{outline:2px solid #80a99b;outline-offset:1px}',
  '.ink-workshop-shell .ink-primary{background:var(--ink-green);color:white;border:1px solid var(--ink-green)}',
  '.ink-workshop-shell .ink-primary:hover{background:#327467}',
  '.ink-workshop-shell .ink-primary:disabled{background:#879f93;border-color:transparent;opacity:.7}',
  '.ink-paper-scroll{flex:1;min-height:0;overflow:auto;padding:clamp(20px,2.3vw,38px) clamp(18px,6vw,80px);color:var(--ink-text);scrollbar-gutter:stable}',
  '.ink-paper-kicker{font:13px/1.5 Georgia,serif;letter-spacing:2px;color:var(--ink-gold);margin-bottom:10px}',
  '.ink-desk .ink-paper-scroll .wl-ch-title-input{width:100%;padding:0;margin:0 0 19px;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--ink-text);font:700 clamp(24px,2.4vw,34px)/1.38 "Songti SC",SimSun,Georgia,serif;letter-spacing:.02em}',
  '.ink-workshop-shell .ink-desk .ink-paper-scroll .wl-ch-content{display:block;width:100%;height:auto;min-height:330px;padding:0;border:0;border-radius:0;resize:vertical;box-shadow:none;background:transparent;color:var(--ink-text);line-height:1.95;font-family:"Songti SC","Noto Serif CJK SC",SimSun,Georgia,serif;letter-spacing:.04em}',
  '.ink-workshop-shell .ink-desk .ink-paper-scroll .wl-ch-content:focus{box-shadow:none}',
  '.ink-paper-scroll .wl-ch-content::selection{background:#cde3d7}',
  '.ink-paper-scroll .ink-chapter-extra{margin:11px 0 0;border-top:1px solid var(--ink-rule);padding:5px 0;color:var(--ink-muted)}',
  '.ink-paper-scroll .ink-chapter-extra summary{cursor:pointer}',
  '.ink-manuscript-footer{min-height:41px;border-top:1px solid var(--ink-rule);background:var(--ink-paper);display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 13px;color:var(--ink-muted);font-size:12px}',
  '.ink-manuscript-footer .ink-button{background:var(--ink-active);color:var(--ink-green);font-weight:650}',
  '.ink-assistant-top{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;min-height:46px;border-bottom:1px solid var(--ink-rule);flex:0 0 auto}',
  '.ink-assistant-top strong{font-size:15px;color:var(--ink-green)}',
  '.ink-workshop-shell .ink-side-heading{padding:8px 13px 0;border:0;min-height:0;flex:0 0 auto}',
  '.ink-workshop-shell .ink-side-heading .ink-side-tabs{display:flex;gap:3px;border-bottom:1px solid var(--ink-rule)}',
  '.ink-workshop-shell .ink-side-heading .ink-side-tabs .ink-button{flex:1;justify-content:center}',
  '.ink-workshop-shell .ink-desk .ink-pane{padding:5px 0;gap:7px}',
  '.ink-workshop-shell .wl-ch-meta[hidden],.ink-workshop-shell .ink-sidebar-co[hidden],.ink-workshop-shell .ink-sidebar-document-scroll[hidden],.ink-workshop-shell .ink-advanced-meta[hidden]{display:none!important}',
  '.ink-workshop-shell .ink-sidebar-document-scroll{display:block;flex:1;min-height:0;min-width:0;overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable;overscroll-behavior-y:contain;overflow-wrap:anywhere}',
  '.ink-workshop-shell .ink-sidebar-document-scroll:focus-visible{outline:2px solid #80a99b;outline-offset:-2px}',
  '.ink-workshop-shell .ink-sidebar-document-intro{display:block;padding:8px 12px}',
  '.ink-workshop-shell .ink-sidebar-document-intro .ink-button,.ink-workshop-shell .ink-advanced-meta .wl-checklist-label{white-space:normal;overflow-wrap:anywhere;text-align:left;word-break:break-word}',
  '.ink-workshop-shell .ink-sidebar-document-intro label,.ink-workshop-shell .ink-sidebar-document-intro :is(input,textarea,select){min-width:0;max-width:100%}',
  '.ink-workshop-shell .ink-advanced-meta :is(.wl-form-grid,.wl-field,input,textarea,select){min-width:0;max-width:100%}',
  '.ink-workshop-shell .ink-advanced-meta .wl-form-grid.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}',
  '.ink-workshop-shell .ink-advanced-meta .wl-form-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}',
  '.ink-workshop-shell .ink-advanced-meta .wl-checklist-list{max-height:none!important;overflow:visible}',
  '.ink-workshop-shell .ink-sidebar-co{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0;overflow:hidden;padding:7px 13px 8px}',
  '.ink-workshop-shell .ink-sidebar-co .ink-live-assistant{display:flex;flex-direction:column;flex:1;min-height:0}',
  '.ink-workshop-shell .ink-assistant-scroll{display:grid;gap:7px;align-content:start;flex:1;min-height:0;overflow:auto}',
  '.ink-workshop-shell .ink-select-row{display:flex;gap:7px;align-items:flex-end;flex-wrap:wrap}',
  '.ink-select-row label{flex:1;min-width:122px;font-size:11.5px;color:var(--ink-muted)}',
  '.ink-select-row select{display:block;width:100%;margin-top:3px}',
  '.ink-workshop-shell .ink-assistant-context{border-left:3px solid #b48a5c;border-top:1px solid var(--ink-rule);background:#f3efe6;padding:8px!important;width:100%;min-height:64px;margin-top:3px}',
  '.ink-workshop-shell .ink-compose{border:1px solid var(--ink-rule);background:var(--ink-paper);box-shadow:0 3px 10px #2341;border-radius:10px;padding:9px;margin-top:3px;display:grid;gap:5px;flex:none}',
  '.ink-workshop-shell .ink-compose textarea{width:100%;border:0;padding:4px;resize:vertical}',
  '.ink-workshop-shell .ink-compose-actions{display:flex;gap:5px;justify-content:space-between;align-items:center}',
  '.ink-workshop-shell .ink-candidate{background:var(--ink-paper);border-radius:10px;padding:10px;line-height:1.6}',
  '.ink-workshop-shell .ink-candidate pre{color:var(--ink-green);font:15px/1.85 "Songti SC",SimSun,Georgia,serif}',
  '.ink-workshop-shell .ink-review-audit{background:#fffefa;color:#25362e}',
  '.ink-workshop-shell .ink-advanced-meta .wl-ch-meta-block{padding:9px 11px}',
  '.ink-workshop-shell.ink-workshop-focus .wl-workshop-layout{grid-template-columns:minmax(0,1fr)}',
  '.ink-workshop-shell .ink-desk.is-focused .wl-ch-editor-body{grid-template-columns:minmax(0,1fr)}',
  '.ink-workshop-shell .ink-desk.is-focused .ink-paper-scroll{width:min(100%,940px);align-self:center}',
  '@media(max-width:1050px){.ink-workshop-shell .wl-workshop-layout{grid-template-columns:minmax(173px,21vw) minmax(0,1fr)}.ink-workshop-shell .ink-desk .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) minmax(235px,29vw)}.ink-workshop-shell .wl-story-nav{padding:10px}}',
  '@media(max-width:840px){.ink-workshop-shell .wl-workshop-layout{height:auto;min-height:0;grid-template-columns:minmax(0,1fr)}.ink-workshop-shell .wl-story-nav{max-height:270px;border-right:none;border-bottom:1px solid var(--ink-rule)}.ink-workshop-shell .ink-workshop-identity{grid-template-columns:minmax(0,105px) minmax(0,1fr)}.ink-workshop-shell .ink-workshop-cover{grid-row:1/5}.ink-workshop-shell .ink-desk .wl-ch-editor-body{display:block}.ink-workshop-shell .ink-desk .wl-ch-meta{height:auto;overflow:visible;border-left:none;border-top:1px solid var(--ink-rule)}.ink-workshop-shell .ink-sidebar-document-scroll,.ink-workshop-shell .ink-sidebar-co,.ink-workshop-shell .ink-assistant-scroll{overflow:visible;flex:none;scrollbar-gutter:auto;overscroll-behavior-y:auto}.ink-workshop-shell .ink-paper-scroll{overflow:visible}.ink-workshop-shell .ink-desk .wl-ch-main{height:auto}}',
].join('\n');

function InkWorkshopIdentity({ world, currentSeries, openAssetPicker, ink, app }) {
  const id = world.coverAssetId || ''
  const [broken,setBroken] = useState(false)
  useEffect(() => { setBroken(false) }, [id])
  return h('div', { className:'ink-workshop-identity' },
    id && !broken
      ? h('img', { src:assetUrl(id), alt:'作品封面', className:'ink-workshop-cover', onError:()=>setBroken(true) })
      : h('div', { className:'ink-workshop-cover ink-workshop-cover-placeholder', role:'img', 'aria-label':broken ? '封面文件缺失' : '未设置作品封面' },
          h('span', null, broken ? '封面文件缺失' : '未设置封面')),
    h('div', { className:'ink-workshop-identity-actions' },
      h('button', { type:'button', className:'ink-button', onClick:openAssetPicker }, h(Icon,{name:'plus',size:13}), id ? '更换封面' : '添加封面')),
    h('h3', null, world.title || '未命名作品'),
    h('small', null, currentSeries?.title || world.subtitle || '未选择章节'));
}

function InkWorkshopCoverDialog({ world, close, app }) {
  const [busy,setBusy]=useState(false),[error,setError]=useState('')
  const locked=useRef(false), cover=world.coverAssetId || ''
  const assetOptions=(world.inspirations || []).filter(x=>x.imageAssetId && /^asset-[a-z0-9-]{3,100}$/.test(x.imageAssetId))
    .filter((x,i,list)=>list.findIndex(y=>y.imageAssetId===x.imageAssetId)===i)
  async function save(makeAsset) {
    if(locked.current)return
    locked.current=true;setBusy(true);setError('')
    try {
      const assetId=await makeAsset()
      const res=await api('world.cover.set',{worldId:world.id,assetId,expectedAssetId:cover})
      if(res?.coverAssetId!==assetId)throw Error('保存结果未确认。')
      app.applyResult(res)
      app.toast(assetId?'本地作品封面已保存。':'封面关联已移除，图片原件保留。','success')
      close()
    } catch(e){setError(e.message || '封面未保存。')}
    finally{locked.current=false;setBusy(false)}
  }
  function upload(e) {
    const file=e.target.files?.[0]
    e.target.value=''
    if(!file || busy)return
    if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {setError('请选择 PNG、JPEG、WebP 或 GIF。');return}
    if(file.size>6*1024*1024) {setError('图片须小于 6 MB。');return}
    save(async()=>{
      const bmp=await createImageBitmap(file);bmp.close()
      const dataUrl=await new Promise((ok,fail)=>{
        const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>fail(Error('无法读取图片。'));reader.readAsDataURL(file)
      })
      const res=await api('asset.upload',{name:file.name,dataUrl})
      if(!res?.assetId)throw Error('未保存图片。')
      return res.assetId
    })
  }
  return h(Modal,{title:'作品封面',subtitle:'使用本机文件或这个作品已有的图片；不会调用模型。',icon:'book',size:'md',onClose:()=>{if(!locked.current)close()}},
    h('div',{className:'ink-pane'},
      h('label',null,'从本机选图片',h('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/gif','aria-label':'从本机选封面',onChange:upload,disabled:busy})),
      assetOptions.length?h('details',null,h('summary',null,'使用已有灵感图片'),
        ...assetOptions.map(i=>h('button',{key:i.imageAssetId,type:'button',className:'ink-button',onClick:()=>save(()=>i.imageAssetId),disabled:busy},i.title || '未命名图片'))):null,
      cover?h('button',{type:'button',className:'ink-button',disabled:busy,onClick:()=>save(()=>'' )},'移除封面关联'):null,
      busy ? h('small',{role:'status'},'保存中…') : null,
      error ? h('p',{role:'alert'},error) : null))
}

/* ---- 07d-literature.js ---- */
function loomLiteraryChecks(body){
 const rules=[
 ['抽象情绪',/心中涌起.{0,8}(?:情绪|悲伤|愤怒)|内心深处|难以言喻的.{1,5}/gu,'上下文若已有动作，试删情绪解释。'],
 ['总结句',/这一刻[，,]?[^。！？\n]{0,14}(?:明白|懂得|意识到)|这让.{1,4}明白了|这就是.{0,8}的意义/gu,'章末是否可以停在具体动作上？'],
 ['套用转折',/不是[^。！？\n]{1,22}[，,]而是|并非[^。！？\n]{1,22}[，,]而是/gu,'保留人物真正的反驳，检查叙述里的重复句式。'],
 ['动作堆叠',/(?:缓缓地?|慢慢地?|轻轻地?|微微地?)[^。！？\n]{1,20}(?:缓缓地?|慢慢地?|轻轻地?|微微地?)/gu,'尝试删去一个副词，核对动作是否仍清楚。'],
 ['对白解释',/[“「][^”」\n]{0,30}(?:众所周知|正如你所知道的|我们都知道)[^”」\n]*[”」]/gu,'听话的人是否早已知道？留意故意挖苦。'],
 ['密集数量',/(?:(?:一|两|三|四|五|六|七|八|九|十|\d+)(?:个|位|名|只|扇|条|封|件|间|座|枚|张)[^。！？\n]{0,12}){3,}/gu,'先判断是否为线索或刻意列举。']]
 return rules.flatMap(([kind,re,hint])=>Array.from(body.matchAll(re),m=>({kind,hint,start:m.index,text:m[0]}))).sort((a,b)=>a.start-b.start)
}

/* ---- 07e-compare.js ---- */
const loomEditMethods=[
 ['连续性','检查事实顺序、 POV、人物知识、时间和世界规则。只改有证据的问题。'],
 ['逐场证据','保留数字、人物知道的事情、前后因果。逐场看作者意图和阅读负担，修复人物为读者解释剧情的对白。'],
 ['文句精修','检查转译腔、命名情绪、总结句和过度解释。动作若已传达情绪，就保留动作。'],
 ['人物口吻','保留私人记忆、具体习惯、说话时的迟疑与弦外音。避免给所有人换上同一种流利文风。'],
 ['综合','先核实事实、视角与时间，再处理节奏、解释性对白和情绪复述。保护刻意的计数和人物口癖。']]
function LoomCompare({body,worldId}){
 const variants=loomEditMethods
 const key='loom-lab-'+worldId
 const [local,Local]=useState([]),[picked,Pick]=useState(variants.map(x=>x[0])),[depth,D]=useState(loomEngine()?.depth||'均衡')
 const methods=variants.filter(x=>picked.includes(x[0]))
 useEffect(()=>{api('model.catalog',{}).then(r=>Local(r.choices)).catch(()=>{})},[])
 const [model,M]=useState(loomEngine()?.model||(window.loomDesktop?'qwen':'default')),[state,S]=useState(''),[rows,R]=useState([]),[show,V]=useState(false),[running,B]=useState(false)
 const ctrl=useRef()
 function restore(){
  try{
   const saved=JSON.parse(localStorage.getItem(key))
   if(!saved?.rows?.length)return S('还没有保存的评分')
   R(saved.rows);V(true);S('已载入上次保存的评分 · '+saved.model)
  }catch{S('评分读取失败')}
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify({model,rows}));S('已保存为本世界最近一次评分，包含原稿与改稿')}
  catch{S('本地空间不足，请导出结果')}
 }
 function useMethod(name){
  localStorage.setItem('loom-edit-method',name)
  window.dispatchEvent(new CustomEvent('loom-edit-method',{detail:name}))
  S(name?'改写默认采用「'+name+'」':'已恢复默认改写')
 }
 useEffect(()=>()=>ctrl.current?.abort(),[])
 async function run(){
  if(!body.trim()||body.length>4000)return S('请选取 1 至 4000 字做对照。')
  const target=local.find(x=>x.id===model);if(!target)return S('请选择可用的模型');if(!window.confirm('会向 '+(target.url||target.label)+' 发送同一段 '+body.length+' 字原文，共 '+methods.length+' 次，可能产生费用。是否继续？'))return
  const ac=ctrl.current=new AbortController()
  B(true);R([]);V(false)
  const out=[{name:'原稿',text:body,ms:0}]
  try{
   for(const [name,policy] of methods){
    const t=Date.now()
    S('生成第 '+out.length+' / '+methods.length+' 份改稿')
    const prompt=policy+'\n输出精修后的原文，不加说明。没有必要改动时保留原句。\n\n'+body
    let text=''
    try{await loomRequest({model,prompt,depth,task:'盲评'},ac.signal,x=>{text+=x.text})}
    catch(e){if(text)out.push({name:name+'（未完成）',text,ms:Date.now()-t});throw e}
    out.push({name,text,ms:Date.now()-t})
   }
   S('请先盲读打分，再揭晓方法。')
  }catch(e){S('已中止 · '+e.message)}
  finally{
   for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
   R(out.length>1?out:[]);B(false)
  }
 }
 return h('section',{className:'v-compare'},
 h('div',{className:'ink-tools'},variants.map(([k])=>h('label',{key:k},h('input',{type:'checkbox',disabled:running,checked:picked.includes(k),onChange:e=>Pick(e.target.checked?[...picked,k]:picked.filter(x=>x!==k))}),k))),
 local.find(p=>p.id===model)?.url?h('small',null,'推理由服务端控制'):h('select',{className:'wl-select','aria-label':'实验推理强度',value:depth,disabled:running,onChange:e=>D(e.target.value)},['快速','均衡','深度'].map(x=>h('option',{key:x},x))),
 h('div',{className:'ink-tools'},h('select',{className:'wl-select',value:model,disabled:running,onChange:e=>M(e.target.value)},Object.entries(loomChoices({choices:local})).map(([k,v])=>h('option',{key:k,value:k},v))),
 h(Btn,{disabled:!running&&(!methods.length||!body.trim()||body.length>4000),onClick:running?()=>ctrl.current.abort():run},running?'停止盲评':'生成 '+methods.length+' 份改稿'),
 h(Btn,{disabled:running,onClick:restore},'上次评分'),show&&h(Btn,{onClick:save},'保存评分'),!show&&rows.length>1?h(Btn,{onClick:()=>V(true)},'揭晓方法'):null,
 show?h(Btn,{onClick:()=>downloadText('盲评结果.json',JSON.stringify({model,rows},null,2),'application/json')},'导出结果'):null),
 h('p',{role:'status'},state),rows.map((x,i)=>h('div',{className:'ink-entry',key:i},
 show&&variants.some(([name])=>name===x.name)&&h(Btn,{onClick:()=>useMethod(x.name)},'设为默认改写'),
 h('b',null,'文本 '+(i+1)+(show?' · '+x.name+' · '+x.ms+' ms':'')),h('p',{style:{whiteSpace:'pre-wrap'}},x.text),
 ['口吻','情感','节奏','事实保留','采纳意愿'].map(k=>h('label',{key:k},k,h('select',{value:x[k]||'',onChange:e=>R(rows.map((v,j)=>i===j?{...v,[k]:e.target.value}:v))},['',1,2,3,4,5].map(n=>h('option',{key:n,value:n},n||'—'))))))))
}


/* ---- 07f-reference.js ---- */
function ChapterSources({w,d,working,commit,pending,busy,advanced,more}){
 const {openModal}=useApp()
 const [step,S]=useState(0),[ids,I]=useState([]),[q,Q]=useState(''),[extras,E]=useState({}),[saving,B]=useState(false)
 const picked=w.inspirations.filter(x=>ids.includes(x.id)),used=w.inspirations.filter(x=>d.linked.includes(x.id))
 const pick=(x,on)=>I(on?[...ids,x.id]:ids.filter(i=>i!==x.id))
 const btn=(label,fn,disabled=false,primary=false)=>h('button',{className:'ink-button'+(primary?' ink-primary':''),onClick:fn,disabled},label)
 const row=(...c)=>h('div',{className:'ink-tools'},...c)
 async function save(){
  B(true)
  try{if(await commit({linked:ids,...extras})){S(0);Q('')}}finally{B(false)}
 }
 if(working)return h('p',null,'回到正文可调整本章引用。')
 return h('div',{className:'v-sources'},
 !step?h(React.Fragment,null,
 h('h3',null,'本章灵感 · '+used.length),
 used.map(x=>h('button',{key:x.id,className:'source-line',onClick:()=>openModal('inspiration',{item:x})},x.title||x.text)),
 !used.length?h('p',null,'从灵感库挑选本章要用的素材。'):null,
 row(btn(used.length?'调整引用':'选择灵感',()=>{I(d.linked);E({});S(1)},busy,true),btn('新建灵感',()=>openModal('inspiration'))),
 h('small',null,'与灵感库共用记录。编辑原文会同步到所有引用。'),
 h('details',null,h('summary',null,'伏笔与人物所知'),more),
 h('details',null,h('summary',null,'简报、时间与章节设置'),advanced)):
 h(React.Fragment,null,h('small',null,'第 '+step+' / 3 步'),h('h3',null,['','选择灵感','补充关联（可跳过）','确认本章引用'][step]),
 step===1?h(React.Fragment,null,h('input',{className:'wl-input',placeholder:'查找灵感、来源',value:q,onChange:e=>Q(e.target.value)}),
 w.inspirations.filter(x=>[x.title,x.text,x.source?.ref].join(' ').includes(q)).map(x=>h('label',{key:x.id,className:'source-line'},h('input',{type:'checkbox',checked:ids.includes(x.id),onChange:e=>pick(x,e.target.checked)}),x.title||x.text,h('small',null,x.source?.ref||x.text?.slice(0,50))))):
 step===2?h(React.Fragment,null,h('label',null,'发生地点',h('select',{className:'wl-select',value:extras.regionId??d.regionId??'',onChange:e=>E({...extras,regionId:e.target.value})},h('option',{value:''},'未指定'),w.regions.map(r=>h('option',{key:r.id,value:r.id},r.name)))),
 h('p',null,'登场人物'),w.characters.map(c=>{const a=extras.characters||d.characters;return h('label',{className:'source-line',key:c.id},h('input',{type:'checkbox',checked:a.includes(c.id),onChange:e=>E({...extras,characters:e.target.checked?[...a,c.id]:a.filter(i=>i!==c.id)})}),c.name)})):
 h(React.Fragment,null,h('p',null,d.title+' · '+ids.length+' 条灵感'),picked.map(x=>h('div',{key:x.id,className:'source-line'},x.title)),h('p',null,'解除 '+d.linked.filter(i=>!ids.includes(i)).length+' 处引用，保留灵感原文。'),
 h('p',null,'地点 · '+(w.regions.find(r=>r.id===(extras.regionId??d.regionId))?.name||'未指定')),h('p',null,'人物 · '+(w.characters.filter(c=>(extras.characters||d.characters).includes(c.id)).map(c=>c.name).join('、')||'未指定')),
 pending?h('strong',null,'确认会同时保存本章尚未保存的正文和资料。'):null),
 h('div',{className:'source-foot'},btn(step===1?'取消':'上一步',()=>S(step-1),saving),btn(step===3?'确认并保存':step===2?'继续 / 跳过':'下一步 · '+ids.length,step===3?save:()=>S(step+1),saving||busy||(!ids.length&&!d.linked.length),true))))
}

/* ---- 07y-review.js ---- */
/* Local deterministic chapter checks + evidence-based review/revision modal + reference style manager. */

function localChapterChecks(world, chapter, analysis) {
  const checks = []
  const push = (severity, code, dimension, summary, suggestion, quote = '') => checks.push({
    id: `local:${code}:${checks.length}`, code, dimension, severity, summary, suggestion, quote,
    quoteVerified: !!quote && strContains((chapter && chapter.content) || '', quote), repairScope: 'local', status: 'open', source: 'local',
  })
  const strContains = (text, q) => !!q && text.includes(q)
  if (!chapter) return checks
  const content = cleanText(chapter.content)
  const series = seriesOf(world, chapter.seriesId)
  if (!series) push('issue', 'series', '归属', '章节不属于任何系列，时间轴无法锚定。', '在章节右侧「所属系列」选择一个系列。')
  if (!cleanText(chapter.title).trim()) push('issue', 'title', '标题', '章节还没有标题。', '给章节起一个标题；标题会出现在时间轴、检索与导出中。')
  if (!content.trim()) push('issue', 'empty', '正文', '本章还没有正文。', '先写正文或让 AI 续写；审稿不能代替正文。')
  else if (content.trim().length < 120) push('note', 'short', '正文', `本章正文较短（${content.trim().length} 字）。`, '如果是有意的微型章节/片段，可以忽略；否则可以补足场景或改变。')
  const otherSameTitle = (world.chapters || []).filter((c) => c.id !== chapter.id && c.seriesId === chapter.seriesId && (c.title || '').trim() === (chapter.title || '').trim())
  if (otherSameTitle.length) push('note', 'dup-title', '标题', `同一系列里还有同名章节「${chapter.title}」。`, '考虑改成可区分的标题，方便时间轴与检索。')
  const tf = chapter.time ? parseNumField(chapter.time.from) : null
  const tt = chapter.time ? parseNumField(chapter.time.to) : null
  const anchorT = chapter.worldAt !== null && chapter.worldAt !== undefined ? Number(chapter.worldAt) : null
  const hasTime = tf !== null || tt !== null
  if (!chapter.time || (!chapter.time.label && !hasTime)) push('note', 'time-fuzzy', '时间线与因果', '本章没有时间标签或坐标，默认按系列顺序模糊顺延。', '可以只写「冬天」「多年以后」这样的标签；不确定具体年数时不要编造精确年份。')
  if (chapter.time && chapter.time.reliability === 'unreliable') push('note', 'time-unreliable', '时间线与因果', '本章标注为「不可靠叙述」：读者不能完全相信其中的时间与记忆。', '确认这正是你想要的叙述效果；可在时间备注里说明哪部分不可靠。')
  if (series) {
    const tl = seriesTimeline(world, series.id)
    const prev = tl.chapterTimes.filter((c) => c.chapterId !== chapter.id && (Number(c.order) || 0) < (Number(chapter.order) || 0)).sort((a, b) => a.order - b.order).pop()
    if (prev && (tf !== null || tt !== null)) {
      const start = tf !== null ? tf : tt
      if (start < prev.to) push('note', 'flashback', '时间线与因果', `本章起始坐标 ${formatTimeNumber(start, tl.unit)} 早于上一章《${prev.title}》的结束（${formatTimeNumber(prev.to, tl.unit)}），属于回溯/倒叙。`, '如果是回忆或时间回溯，建议在「时间备注」里说明；否则把坐标调回上一章之后。')
    }
    if (chapter.regionId && !regionOf(world, chapter.regionId)) push('issue', 'region-missing', '物品 / 位置', '章节指向的地点已不存在。', '重新选择地点或清空地点。')
  }
  if (anchorT !== null) {
    const min = numOrNull(world.time && world.time.min) ?? 0; const max = numOrNull(world.time && world.time.max) ?? 100
    if (anchorT < min || anchorT > max) push('issue', 'anchor-range', '时间线与因果', `世界纪年锚点 ${anchorT} 超出世界时间轴范围 ${min}–${max} ${world.time.unit}。`, '改成世界时间轴内的数值，或留空让状态机按当前世界时间推演。')
  }
  const cast = new Set(chapter.characterIds || [])
  const pov = charOf(world, chapter.povCharacterId)
  if (!chapter.povCharacterId) push('note', 'pov', '视角与叙述', '本章没有设置 POV（视角人物）。', '在右侧「本章 POV」里指定；若是有意群像/全知视角，可以忽略。')
  else if (pov) {
    if (!cast.has(pov.id)) push('note', 'pov-cast', '视角与叙述', `POV「${pov.name}」不在本章的登场人物列表里。`, '把 POV 加入登场人物，地图高亮与角色状态会更准确。', pov.name)
    if (anchorT !== null) {
      const st = clientStateAt(world, anchorT).characters[pov.id]
      if (st && !st.born) push('issue', 'pov-unborn', '时间线与因果', `按世界纪年锚点 ${formatTimeNumber(anchorT, world.time.unit)}，POV「${pov.name}」尚未出生。`, '确认是否为回忆/未来线；否则调整世界纪年锚点或更换 POV。', pov.name)
      if (st && st.lifeStatus === 'dead' && chapter.time && chapter.time.reliability !== 'unreliable') push('issue', 'pov-dead', '时间线与因果', `按世界纪年锚点 ${formatTimeNumber(anchorT, world.time.unit)}，POV「${pov.name}」已故。`, '如果这是回忆、亡灵视角或不可靠叙述，请在「可靠性/时间备注」里写明；否则调整锚点或 POV。', pov.name)
    }
  }
  if (!chapter.regionId) push('note', 'region', '物品 / 位置', '本章没有指定地点。', '如果故事发生在具体地点，建议选一个；地图高亮与地点检索会用到。')
  if (content.trim()) {
    let mentionCount = 0
    for (const c of world.characters || []) {
      if (mentionCount >= 4) break
      if (cast.has(c.id) || cleanText(c.name).length < 2) continue
      if (content.includes(c.name)) { mentionCount += 1; push('note', 'cast-mention', '角色', `正文提到了「${c.name}」，但 TA 不在本章登场人物列表里。`, '如果只是被提及/回忆，可以忽略；如果实际登场，把它加入登场人物。', c.name) }
    }
  }
  if (analysis && Array.isArray(analysis.conflicts)) {
    const linked = new Set(chapter.linkedInspirationIds || [])
    const open = analysis.conflicts.filter((c) => !c.resolved && !c.ignored && (linked.has(c.aId) || linked.has(c.bId)))
    for (const c of open.slice(0, 3)) {
      const a = (world.inspirations.find((i) => i.id === c.aId) || {}).title || c.aId
      const b = c.bId ? ((world.inspirations.find((i) => i.id === c.bId) || {}).title || c.bId) : '高概念'
      push('note', 'premise-conflict', '正典 / 世界规则', `本章关联的灵感存在未处理冲突：「${a}」×「${b}」。`, '先到锚定台圆设定或忽略；这不一定影响本章，但需要作者确认采用哪一边。')
    }
  }
  const events = (world.events || []).filter((e) => e.chapterId === chapter.id)
  for (const e of events.slice(0, 5)) {
    const missing = (e.participantIds || []).filter((id) => !cast.has(id))
    if (missing.length) {
      const names = missing.map((id) => (charOf(world, id) || {}).name || id).join('、')
      push('note', 'event-participants', '事件与人物', `本章事件「${e.title}」的参与者 ${names} 不在登场人物列表里。`, '把这些角色加入登场人物，或确认他们只是事件背景。')
    }
    const min = numOrNull(world.time && world.time.min) ?? 0; const max = numOrNull(world.time && world.time.max) ?? 100
    if (Number(e.at) < min || Number(e.at) > max) push('issue', 'event-range', '时间线与因果', `本章事件「${e.title}」的世界时间 ${e.at} 超出世界时间轴 ${min}–${max}。`, '修正事件时间；时间轴外的状态变化不会在正常拖动中到达。')
  }
  /* InkOS 规则维度 20–23 + 10：AI 结构痕迹本地检查（threshold 取自 v1.8.0 ai-tells.ts / continuity.ts） */
  const paras = content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  if (paras.length >= 3) {
    const lens = paras.map((p) => p.length); const mean = lens.reduce((a, b) => a + b, 0) / lens.length
    if (mean > 0) {
      const variance = lens.reduce((s, l) => s + (l - mean) ** 2, 0) / lens.length
      const cv = Math.sqrt(variance) / mean
      if (cv < 0.15) push('issue', 'ai-tell-20', '#20 · 段落等长', `段落长度变异系数仅 ${cv.toFixed(3)}（阈值 < 0.15），段落长度过于均匀，呈现 AI 生成痕迹。`, '增加段落长度差异：短段落用于冲击/加速，长段落用于沉浸描写；不要每段都差不多长。')
    }
  }
  if (content.length > 0) {
    const hedges = ['似乎', '可能', '或许', '大概', '某种程度上', '一定程度上', '在某种意义上']
    let hedgeCount = 0
    for (const w of hedges) hedgeCount += (content.match(new RegExp(w, 'g')) || []).length
    const density = hedgeCount / (content.length / 1000)
    if (density > 3) push('issue', 'ai-tell-21', '#21 · 套话密度', `模糊/套话词（似乎/可能/或许等）密度 ${density.toFixed(1)} 次/千字（阈值 > 3），语气过于犹豫。`, '用确定性叙述替代模糊表达：去掉「似乎」直接描述状态，用具体细节替代「可能」。')
    const transitions = ['然而', '不过', '与此同时', '另一方面', '尽管如此', '话虽如此', '但值得注意的是']
    const repeated = transitions.map((w) => [w, (content.match(new RegExp(w, 'g')) || []).length]).filter(([, n]) => n >= 3)
    if (repeated.length) push('issue', 'ai-tell-22', '#22 · 公式化转折', `转折词重复使用：${repeated.map(([w, n]) => `「${w}」×${n}`).join('、')}。同一转折模式 ≥3 次显得公式化。`, '用动作、时间跳跃、视角切换等自然转折替代重复的转折词。')
    const sentences = content.split(/[。！？!?\n]/).map((s) => s.trim()).filter((s) => s.length > 2)
    if (sentences.length >= 3) {
      let run = 1; let maxRun = 1
      for (let i = 1; i < sentences.length; i += 1) {
        if (sentences[i - 1].slice(0, 2) === sentences[i].slice(0, 2)) { run += 1; maxRun = Math.max(maxRun, run) } else run = 1
      }
      if (maxRun >= 3) push('note', 'ai-tell-23', '#23 · 列表式结构', `检测到连续 ${maxRun} 句以相同两字开头，呈现列表式 AI 生成节奏。`, '变换主语、时间词或动作词开头，打破排比式列表感。')
    }
    const markers = ['仿佛', '不禁', '宛如', '竟然', '忽然', '猛地']
    const threshold = Math.max(1, Math.floor(content.length / 3000))
    const hot = markers.map((w) => [w, (content.match(new RegExp(w, 'g')) || []).length]).filter(([, n]) => n > threshold)
    if (hot.length) push('note', 'ai-tell-10', '#10 · 词汇疲劳', `AI 标记词密度偏高：${hot.map(([w, n]) => `「${w}」×${n}`).join('、')}（每 3000 字超过 ${threshold} 次）。`, '替换为具体动作、感官细节或直接陈述；不要只做同义词替换。')
  }
  return checks
}

function ObservationCard({ obs, selectable, checked, onToggle, local }) {
  const isIssue = obs.severity === 'issue'
  return h('div', { className: cls('wl-obs-card', isIssue ? 'is-issue' : 'is-note', obs.status === 'applied' && 'is-applied', checked && 'is-checked') },
    selectable ? h('button', { type: 'button', className: 'wl-obs-check', role: 'checkbox', 'aria-checked': !!checked, 'aria-label': '选择这条观察用于修订', onClick: onToggle }, h('span', { className: 'wl-checkbox' }, checked ? h(Icon, { name: 'check', size: 11 }) : null)) : null,
    h('div', { className: 'wl-obs-main' },
      h('div', { className: 'wl-obs-head' },
        h('span', { className: `wl-sev-badge ${isIssue ? 'wl-sev-high' : 'wl-sev-low'}` }, isIssue ? '问题' : '备注'),
        h('span', { className: 'wl-badge' }, obs.dimensionId ? `#${obs.dimensionId} · ${obs.dimension || '审稿'}` : (obs.dimension || '审稿')),
        local ? h('span', { className: 'wl-badge' }, '本地规则') : h('span', { className: 'wl-badge' }, 'AI 审稿'),
        obs.level === 'critical' ? h('span', { className: 'wl-badge', style: { color: '#b91c1c' } }, '严重') : obs.level === 'warning' ? h('span', { className: 'wl-badge' }, '警告') : null,
        obs.repairScope === 'structural' ? h('span', { className: 'wl-badge' }, '结构性') : obs.repairScope === 'unknown' ? h('span', { className: 'wl-badge' }, '范围待定') : null,
        obs.status === 'applied' ? h('span', { className: 'wl-badge is-gold' }, '已应用修订') : null,
        obs.quote && !obs.quoteVerified && !local ? h('span', { className: 'wl-badge', style: { color: '#b45309' } }, '引用未匹配正文') : null),
      h('div', { className: 'wl-obs-summary' }, obs.summary),
      obs.quote ? h('blockquote', { className: 'wl-obs-quote' }, h(Icon, { name: 'link', size: 12 }), h('span', null, `「${excerpt(obs.quote, 160)}」`)) : null,
      obs.suggestion ? h('div', { className: 'wl-obs-suggestion' }, h('b', null, '修复方向：'), obs.suggestion) : null))
}


function resolveClientStyleRef(world, series) {
  if (!series || !series.styleRefId) return null
  return (world.styleRefs || []).find((s) => s.id === series.styleRefId) || null
}

function StyleRefsModal({ onClose }) {
  const { world, applyResult, toast, confirm } = useApp()
  const refs = world.styleRefs || []
  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [sourceText, setSourceText] = useState('')
  const [saving, setSaving] = useState(false)
  const [guideBusyId, setGuideBusyId] = useState(null)
  const editing = editingId ? refs.find((r) => r.id === editingId) : null
  const load = (r) => { setEditingId(r.id); setName(r.name || ''); setSourceText(r.sourceText || '') }
  const reset = () => { setEditingId(null); setName(''); setSourceText('') }
  const save = async () => {
    if (saving) return
    if (!sourceText.trim()) { toast('先粘贴一段参考文本，才能提取文风指纹。', 'error'); return }
    setSaving(true)
    try {
      const res = await api('style.save', { worldId: world.id, item: { ...(editingId ? { id: editingId } : {}), name: name.trim(), sourceText } })
      applyResult(res); toast(editingId ? '文风参考已更新，指纹已重新提取' : '已在本机提取文风指纹，保存为写作参考（不是正典）', 'success'); reset()
    } catch (err) { toast(err.message, 'error') } finally { setSaving(false) }
  }
  const remove = (r) => confirm({
    title: `删除文风参考「${r.name}」？`, message: '使用它的系列会自动取消绑定；当前草稿与世界内容不受影响。', danger: true, confirmLabel: '删除参考',
    onConfirm: async () => { try { const res = await api('style.delete', { worldId: world.id, id: r.id }); applyResult(res); if (editingId === r.id) reset(); toast('文风参考已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const genGuide = async (r) => {
    if (guideBusyId) return
    setGuideBusyId(r.id)
    try {
      const res = await api('style.generateGuide', { worldId: world.id, styleRefId: r.id })
      applyResult(res); toast(`AI 8 段文风指南已生成（${(res.sections || []).length} 段）；写故事、续写、审稿与修订时都会注入`, 'success')
    } catch (err) { toast(err.message, 'error') } finally { setGuideBusyId(null) }
  }
  const renderCard = (r) => {
    const usedBy = (world.series || []).filter((s) => s.styleRefId === r.id).map((s) => s.title)
    return h('div', { key: r.id, className: 'wl-style-card' },
      h('div', { className: 'wl-style-head' },
        h('div', null, h('b', null, r.name), usedBy.length ? h('span', { className: 'wl-badge is-gold' }, `用于：${usedBy.join('、')}`) : h('span', { className: 'wl-badge' }, '未绑定系列')),
        h('div', { className: 'wl-row', style: { gap: 3 } },
          h(Btn, { size: 'xs', variant: 'soft', icon: guideBusyId === r.id ? 'refresh' : 'sparkles', onClick: () => genGuide(r), disabled: !!guideBusyId }, guideBusyId === r.id ? 'AI 指南生成中…' : (r.guideSource === 'ai' ? '重新生成 AI 8 段指南' : 'AI 提炼 8 段指南')),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'edit', onClick: () => load(r) }, '编辑'),
          h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => remove(r) }, '删除'))),
      h('div', { className: 'wl-style-summary' }, r.guideSource === 'ai' ? h('span', { className: 'wl-badge is-gold' }, 'AI 8 段指南') : h('span', { className: 'wl-badge' }, '本机指纹指南'), r.aiSummary || r.summary || '（未提取到稳定特征）'),
      r.excerpt ? h('blockquote', { className: 'wl-obs-quote' }, h(Icon, { name: 'link', size: 12 }), h('span', null, `「${excerpt(r.excerpt, 140)}」`)) : null,
      h('details', { className: 'wl-style-details' },
        h('summary', null, r.guideSource === 'ai' ? '查看 8 段 AI 文风指南' : '查看这份参考的写法提示'),
        h('pre', { className: 'wl-style-guide' }, r.guide || r.summary || '（无）'),
        (r.guideCautions || []).length ? h('div', { className: 'wl-tiny wl-dim', style: { marginTop: 6, lineHeight: 1.6 } }, `使用边界：${r.guideCautions.join('；')}`) : null))
  }
  return h(Modal, {
    title: '文风参考（只是写法指导）', subtitle: '粘贴你喜欢的写法片段，在本机提取指纹（平均句长、对白比例、段落节奏、常用句首等），然后在系列设置里选择「文风参考」，AI 写故事时就会参考它。它不是正典：不会成为灵感、设定或世界事实；不要照抄原句、专名与情节组合；不要粘贴整本受版权保护的作品。', icon: 'book', size: 'xl', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-style-modal' },
      h('div', { className: 'wl-save-form' },
        h(Field, { label: '参考名称', hint: '例如：冷潮短句 / 海明威对白 / 某篇你喜欢的短篇（只写风格标签）' }, h('input', { className: 'wl-input', value: name, placeholder: '给这份文风参考起个名字', onChange: (e) => setName(e.target.value) })),
        h(Field, { label: '参考片段', required: true, hint: '建议 300–2000 字；只粘贴最能代表写法的片段。提取完全在本机完成，不调用模型。' }, h('textarea', { className: 'wl-textarea', rows: 6, value: sourceText, placeholder: '粘贴一段参考文字…', onChange: (e) => setSourceText(e.target.value) })),
        h('div', { className: 'wl-row', style: { gap: 6, flexWrap: 'wrap' } },
          h(Btn, { variant: 'primary', icon: 'sparkles', onClick: save, disabled: saving }, saving ? '正在提取…' : (editingId ? '更新并重新提取指纹' : '保存并提取文风指纹')),
          editing ? h(Btn, { variant: 'ghost', onClick: reset, disabled: saving }, '取消编辑') : null)),
      refs.length === 0 ? h('div', { className: 'wl-review-empty' }, '还没有文风参考。保存一份之后，可以在「编辑系列」里选择它；AI 写新章节、续写与审稿修订都会参考它的写法。') :
        h('div', { className: 'wl-style-list' }, refs.map(renderCard)))
  )
}

function ReviewModal({ chapterId, onClose }) {
  const { world, analysis, applyResult, toast, confirm, openInWorkshop } = useApp()
  const ch = chapterOf(world, chapterId)
  const series = ch ? seriesOf(world, ch.seriesId) : null
  const localChecks = useMemo(() => (ch ? localChapterChecks(world, ch, analysis) : []), [world, ch, analysis])
  const observations = ch ? (ch.observations || []) : []
  const [selected, setSelected] = useState([])
  const [reviewing, setReviewing] = useState(false)
  const [revising, setRevising] = useState(false)
  const [pipelineBusy, setPipelineBusy] = useState(false)
  const [rounds, setRounds] = useState(2)
  const [pipeline, setPipeline] = useState(null)
  const [error, setError] = useState('')
  const [instruction, setInstruction] = useState('')
  const [revision, setRevision] = useState(null)
  const [adopting, setAdopting] = useState(false)
  const busy = reviewing || revising || pipelineBusy
  const reviewingCall=useRef(null)
  const [elapsed,tick]=useState(0)
  useEffect(()=>{if(!busy)return;tick(0);const id=setInterval(()=>tick(v=>v+1),1000);return ()=>clearInterval(id)},[busy])
  useEffect(()=>()=>reviewingCall.current?.abort(),[])
  const runWithSignal=async(action,data)=>{
    const ctrl=new AbortController();reviewingCall.current=ctrl
    try{return await api(action,data,{signal:ctrl.signal})}
    catch(e){if(ctrl.signal.aborted)throw Error('已停止本次调用。');throw e}
    finally{reviewingCall.current=null}
  }
  const obsKey = observations.map((o) => `${o.id}:${o.status || 'open'}`).join('|')
  useEffect(() => { setSelected(observations.filter((o) => o.status !== 'applied' && o.severity === 'issue').map((o) => o.id)) }, [chapterId, obsKey])
  if (!ch) return h(Modal, { title: '整章校核与批量修订', icon: 'check', size: 'lg', onClose }, h(EmptyState, { icon: 'alert', title: '章节已不存在', desc: '它可能已被删除或撤回。' }))
  const issueCount = observations.filter((o) => o.severity === 'issue' && o.status !== 'applied').length
  const localIssueCount = localChecks.filter((c) => c.severity === 'issue').length
  const toggle = (id) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const lastReview = ch.lastReview
  const styleRef = resolveClientStyleRef(world, series)
  const initialIssues = pipeline ? pipeline.initialReview.observations.filter((o) => o.severity === 'issue' && !o.unavailable) : []
  const remainingIssues = pipeline ? (pipeline.finalObservations || []).filter((o) => o.severity === 'issue' && !o.unavailable) : []
  const pipelineCandidate = pipeline && pipeline.changed ? {
    revisedContent: pipeline.finalContent, baseline: pipeline.baselineContent,
    changeSummary: (pipeline.rounds.filter((r) => r.revision).slice(-1)[0]?.revision?.changeSummary) || '自动流水线修订稿',
    changedRegions: pipeline.rounds.flatMap((r) => (r.revision && r.revision.changedRegions) || []),
    resolvedObservationIds: pipeline.baselineIssueIds || [], remainingObservations: remainingIssues,
    source: 'pipeline', pipeline,
  } : null
  const candidate = pipelineCandidate || (revision ? { ...revision, baseline: ch.content, source: 'manual' } : null)
  const runReview = async () => {
    if (busy) return
    setReviewing(true); setError(''); setRevision(null); setPipeline(null)
    try {
      const res = await runWithSignal('ai.reviewChapter', { worldId: world.id, chapterId })
      applyResult(res); toast(`审稿完成：${res.observations.length} 条带引用的观察${res.score !== null && res.score !== undefined ? `，评分 ${res.score}` : ''}。审稿没有改动正文。`, 'success')
    } catch (err) { setError(err.message || '审稿失败') } finally { setReviewing(false) }
  }
  const runPipeline = async () => {
    if (busy) return
    if(!window.confirm('整章校核与修订最多需要 '+(1+2*rounds)+' 次模型调用，可能产生费用。继续？'))return
    setPipelineBusy(true); setError(''); setRevision(null); setPipeline(null)
    try {
      const res = await runWithSignal('ai.pipelineChapter', { worldId: world.id, chapterId, rounds: Number(rounds) || 2, instruction: instruction.trim() })
      applyResult(res); setPipeline(res)
      const msg = res.error ? `自动流水线在第 ${res.rounds.length} 轮中断：${res.error}` : res.changed
        ? `自动流水线完成：初始 ${res.initialReview.score ?? '—'} 分 → 候选稿 ${res.finalScore ?? '—'} 分；还剩 ${res.unresolvedIssueCount} 个问题。候选稿尚未写入正文。`
        : (initialIssueCount(res) ? '自动流水线没有产生可用的修订稿，正文未改动。' : '自动审稿完成：没有发现需要修订的问题。')
      toast(msg, res.error ? 'error' : 'success')
    } catch (err) { setError(err.message || '批量修订失败') } finally { setPipelineBusy(false) }
  }
  const runRevise = async () => {
    if (busy) return
    if (!selected.length) { toast('先勾选至少一条审稿观察（问题或备注），再让 AI 按所选问题修订。也可以直接点「审稿并修订」，不用手填任何东西。', 'error'); return }
    setRevising(true); setError(''); setPipeline(null)
    try {
      const res = await runWithSignal('ai.reviseChapter', { worldId: world.id, chapterId, observationIds: selected, instruction: instruction.trim() })
      setRevision(res)
    } catch (err) { setError(err.message || '修订失败') } finally { setRevising(false) }
  }
  const adopt = () => {
    if (!candidate || adopting) return
    const srcText = candidate.source === 'pipeline' ? `自动流水线（${candidate.pipeline.rounds.length} 轮修订 + 复审）` : '手动勾选观察修订'
    confirm({
      title: '采用这份修订稿？', message: `会用修订稿替换本章当前正文（${wordCount(candidate.revisedContent)} 字），并把本次处理的观察标为「已应用」。来源：${srcText}；审稿与修订分离，替换前不会自动改稿；替换后仍可用顶栏撤销。\n\n改动说明：${candidate.changeSummary || '（未提供）'}`, danger: false, confirmLabel: '采用修订稿',
      onConfirm: async () => {
        setAdopting(true)
        try {
          const res = await api('chapter.applyRevision', {
            worldId: world.id, chapterId, revisedContent: candidate.revisedContent,
            resolvedObservationIds: candidate.resolvedObservationIds || selected, remainingObservations: candidate.remainingObservations || [],
            changeSummary: candidate.changeSummary || '',
          })
          applyResult(res); setRevision(null); setPipeline(null); toast('修订稿已应用到章节正文；顶栏撤销 / Ctrl+Z 可以撤回', 'success'); onClose()
        } catch (err) { setError(err.message || '应用修订失败'); setAdopting(false) }
      },
    })
  }
  const requestClose = () => {
    if (candidate || pipeline || instruction.trim()) {
      confirm({ title: '关闭审稿窗口？', message: '当前有未采用的流水线结果/修订候选或未提交的修订要求，关闭会丢失它们；正文不会被改动。', danger: true, confirmLabel: '放弃并关闭', cancelLabel: '继续查看', onConfirm: onClose })
      return
    }
    onClose()
  }
  return h(Modal, {
    title:'整章校核与批量修订 · '+ch.title, subtitle:'使用已保存正文与关联设定。修订稿经确认才会写入正文。',icon: 'check', size: 'xl', onClose: requestClose,
    footer: [busy?h('span',{key:'time',role:'status'},'正在处理 · '+elapsed+' 秒'):null,busy?h(Btn,{key:'stop',onClick:()=>reviewingCall.current?.abort()},'停止调用'):h(Btn,{key:'review',onClick:runReview},'仅审稿'),h(Btn,{key:'auto',variant:'primary',disabled:busy,onClick:runPipeline},'审稿并修订'),h(Btn,{key:'close',variant:'ghost',onClick:requestClose},'关闭')],
  },
    h('div', { className: 'wl-review' },
      h('div', { className: 'wl-review-auto' },
        h('div', { className: 'wl-review-auto-head' },
          h('div', null,
            h('div', { className: 'wl-review-kicker' }, h(Icon, { name: 'sparkles', size: 13 }), '自动审稿修订流水线', h('span', { className: 'wl-badge is-gold' }, '37 维审稿 · 自动修订 · 复审')),
            h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6, marginTop: 3 } }, '先校核，再按问题修订并复审。仅生成候选稿，保留原文。')),
          h('div', { className: 'wl-review-actions' },
            h('label', { className: 'wl-inline-label' }, '最多',
              h('select', { className: 'wl-select wl-select-sm', value: rounds, onChange: (e) => setRounds(Number(e.target.value)), 'aria-label': '自动修订最多轮数' }, [1, 2, 3].map((n) => h('option', { key: n, value: n }, `${n} 轮`)))),
            null)),
        pipelineBusy ? h('div', { className: 'wl-pipeline-progress' }, h(Icon, { name: 'refresh', size: 13 }), 'AI 正在跑审稿与修订；长章节可能需要 1–3 分钟，期间可以取消（关闭窗口不会保存候选稿）。') : null,
        pipeline ? h('div', { className: 'wl-pipeline-result' },
          h('div', { className: 'wl-pipeline-head' },
            h('span', { className: 'wl-badge is-gold' }, '流水线结果'),
            h('span', { className: 'wl-badge' }, `初始：${pipeline.initialReview.score ?? '未评分'} 分 · ${initialIssues.length} 个问题`),
            pipeline.changed ? h('span', { className: 'wl-badge is-gold' }, `候选：${pipeline.finalScore ?? '未评分'} 分 · 还剩 ${pipeline.unresolvedIssueCount} 个问题`) : h('span', { className: 'wl-badge' }, '没有产生修订稿'),
            pipeline.error ? h('span', { className: 'wl-badge' }, '中途出错') : null),
          pipeline.error ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, pipeline.error)) : null,
          (pipeline.rounds || []).length ? h('div', { className: 'wl-pipeline-rounds' }, pipeline.rounds.map((r) => h('div', { key: r.round, className: 'wl-round' },
            r.error ? `第 ${r.round} 轮：出错 — ${r.error}` : `第 ${r.round} 轮：${r.changed ? '已修订' : '没有有效改动'}；复审 ${r.review?.score ?? '未评分'} 分 · ${r.review?.passed === false ? '未通过' : r.review?.passed === true ? '通过' : '无判定'} · 还剩 ${r.remainingIssues} 个问题${r.revision?.changeSummary ? ` · ${excerpt(r.revision.changeSummary, 70)}` : ''}`))) : h('div', { className: 'wl-round' }, initialIssues.length ? '初始有 issue，但没有进入修订轮次。' : '初始审稿没有 issue，未进入修订。'),
          remainingIssues.length ? h('div', { className: 'wl-pipeline-remaining' }, h('b', null, `候选稿复审仍有 ${remainingIssues.length} 个问题：`), remainingIssues.slice(0, 4).map((o, i) => h('div', { key: o.id || i, className: 'wl-tiny wl-muted' }, `· ${o.dimensionId ? `#${o.dimensionId} ` : ''}${o.dimension || ''}：${excerpt(o.summary, 90)}${o.quoteVerified === false ? '（引用未匹配）' : ''}`))) : null,
          h('div', { className: 'wl-tiny wl-dim', style: { marginTop: 4 } }, pipeline.changed ? '下方「修订候选」是最终稿；点「采用修订到正文」并再次确认才会替换正文。' : (pipeline.initialReview.observations.some((o) => o.severity === 'issue') ? '模型没有返回可用的修订稿或修订后无变化；可以查看下面的观察，手动补要求后再试。' : '审稿没有发现需要修订的 issue。'))) : null),
      h('div', { className: 'wl-review-top' },
        h('div', { className: 'wl-review-kicker' }, h(Icon, { name: 'info', size: 13 }), '本地规则检查（零 token）', h('span', { className: 'wl-side-count' }, `${localIssueCount} 问题 · ${localChecks.length - localIssueCount} 备注`)),
        null),
      h('p', { className: 'wl-small wl-muted', style: { margin: '0 0 8px', lineHeight: 1.6 } }, '本地规则检查时间、锚点、POV 生死/出生、角色与地点、事件参与者、未处理冲突，以及段落等长/套话密度/公式化转折/列表式结构等 AI 生成痕迹；AI 审稿负责 37 维语义层（设定、时间线、视角、信息边界、节奏、简报偏离等）。文笔偏好只作备注，不计入问题。'),
      error ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, error), h('button', { type: 'button', className: 'wl-row-act', onClick: () => setError(''), title: '关闭' }, h(Icon, { name: 'close', size: 12 }))) : null,
      h('div', { className: 'wl-review-section-title' }, '本地规则检查', h('span', { className: 'wl-side-count' }, localChecks.length)),
      localChecks.length === 0 ? h('div', { className: 'wl-review-empty' }, '本地规则没有发现需要标注的问题。') :
        h('div', { className: 'wl-obs-list' }, localChecks.map((c) => h(ObservationCard, { key: c.id, obs: c, local: true }))),
      h('div', { className: 'wl-review-section-title' }, 'AI 审稿观察（37 维 · 证据引用）',
        lastReview ? h('span', { className: 'wl-tiny wl-dim' }, `上次审稿：${new Date(lastReview.at).toLocaleString('zh-CN', { hour12: false })}${lastReview.score !== null && lastReview.score !== undefined ? ` · ${lastReview.score} 分` : ''}${lastReview.passed === false ? ' · 未通过' : lastReview.passed === true ? ' · 通过' : ''}${lastReview.parsed === false ? ' · 不可用' : ''}`) : null),
      observations.length === 0
        ? h('div', { className: 'wl-review-empty' }, '还没有 AI 审稿意见。点上方「一键审稿并修订」或「只让 AI 审稿」；每条观察都带 37 维编号与原文引用，没有通过原文校验的引用会标出来。')
        : h('div', { className: 'wl-obs-list' }, observations.map((o) => h(ObservationCard, { key: o.id, obs: o, selectable: o.status !== 'applied', checked: selected.includes(o.id), onToggle: () => toggle(o.id) }))),
      h('div', { className: 'wl-review-revise' },
        h('div', { className: 'wl-review-section-title' }, '手动修订（可选）', h('span', { className: 'wl-side-count' }, selected.length ? `已勾选 ${selected.length} 条` : '尚未勾选')),
        h('div', { className: 'wl-tiny wl-muted', style: { lineHeight: 1.6 } }, '只修订勾选的问题，额外要求可留空。'),
        h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 2, value: instruction, placeholder: '可选：额外修订要求（自动流水线也可以用它；留空也能跑）…', onChange: (e) => setInstruction(e.target.value) }),
        h('div', { className: 'wl-row', style: { justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
          h('span', { className: 'wl-tiny wl-dim' }, styleRef ? `文风参考：${styleRef.name}（只作写法指导，已注入修订）` : '未启用文风参考'),
          h(Btn, { size: 'sm', variant: 'soft', icon: revising ? 'refresh' : 'edit', onClick: runRevise, disabled: busy || selected.length === 0 }, revising ? 'AI 正在修订…' : '按所选问题修订（AI）'))),
      candidate ? h('div', { className: 'wl-revision-preview' },
        h('div', { className: 'wl-revision-head' },
          h('div', null, h('div', { className: 'wl-review-section-title', style: { margin: 0 } }, h(Icon, { name: 'edit', size: 13 }), candidate.source === 'pipeline' ? '流水线修订候选（尚未写入正文）' : '手动修订候选（尚未写入正文）'),
            h('div', { className: 'wl-tiny wl-muted' }, candidate.changeSummary || '（没有改动说明）')),
          h('div', { className: 'wl-row', style: { gap: 6 } },
            h(Btn, { size: 'sm', variant: 'ghost', onClick: () => { setRevision(null); setPipeline(null) }, disabled: adopting }, '放弃候选'),
            h(Btn, { size: 'sm', variant: 'primary', icon: 'check', onClick: adopt, disabled: adopting }, adopting ? '应用中…' : '采用修订到正文'))),
        (candidate.changedRegions || []).length ? h('div', { className: 'wl-revision-diffs' }, candidate.changedRegions.slice(0, 8).map((r, i) => h('div', { key: i, className: 'wl-revision-diff' }, h('span', { className: 'wl-diff-del' }, r.before || '（无）'), h(Icon, { name: 'arrowRight', size: 12 }), h('span', { className: 'wl-diff-add' }, r.after || '（无）')))) : null,
        h('div', { className: 'wl-revision-cols' },
          h('div', { className: 'wl-revision-col' }, h('b', null, `当前正文 · ${wordCount(candidate.baseline ?? ch.content)} 字`), h('pre', null, candidate.baseline ?? ch.content ?? '（空）')),
          h('div', { className: 'wl-revision-col is-new' }, h('b', null, `修订候选 · ${wordCount(candidate.revisedContent)} 字${candidate.source === 'pipeline' ? ` · 复审 ${pipeline?.finalScore ?? '—'} 分` : ''}`), h('pre', null, candidate.revisedContent || '（空）')))) : null)
  )
}

function initialIssueCount(pipeline) {
  return pipeline && pipeline.initialReview ? pipeline.initialReview.observations.filter((o) => o.severity === 'issue' && !o.unavailable).length : 0
}


/* ---- 07z-ai-studio.js ---- */
/* AI Co-Creation Studio: multi-turn chat, persisted threads, format finalization, preview and adoption. */

const AI_STARTERS = {
  story: ['先给我三个方向，并比较它们各自的时间线', '把主线收紧到三天内，只让两个角色正面对抗', '帮我指出这个方向最大的逻辑漏洞和补法'],
  world: ['先看看现在这个世界最薄弱的部分是什么', '围绕选中的灵感，补三条只属于这个世界的规则', '给我一个更具体的地理或生态细节，能直接钉在地图上'],
  reconcile: ['先帮我比较现有方案，不要急着定稿', '我想保留两边的设定，但加一个明确的代价或边界', '这个圆场会不会削弱高概念？请直接说风险'],
}

function AiStudioModal({ mode: initialMode, inspirationIds, conflictKey, targetSeriesId, seriesId, chapterId, onClose }) {
  const app = useApp()
  const { world, toast, applyResult, openModal, openInWorkshop, confirm } = app
  const [mode, setMode] = useState(initialMode === 'world' ? 'world' : initialMode === 'reconcile' ? 'reconcile' : 'story')
  const [threads, setThreads] = useState([])
  const [currentThread, setCurrentThread] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [finalizing, setFinalizing] = useState(false)
  const [adopting, setAdopting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [finalResult, setFinalResult] = useState(null)
  const [selInsp, setSelInsp] = useState(() => (inspirationIds || []).filter((id) => inspOf(world, id)))
  const [affectsWorld, setAffectsWorld] = useState(false)
  const [direction, setDirection] = useState('')
  const [targetSeries, setTargetSeries] = useState(() => (targetSeriesId && seriesOf(world, targetSeriesId) ? targetSeriesId : (seriesId && seriesOf(world, seriesId) ? seriesId : null)))
  const [ctxOpen, setCtxOpen] = useState(() => !(inspirationIds && inspirationIds.length) && initialMode !== 'reconcile')
  const [planBundle, setPlanBundle] = useState(null)
  const abortRef = useRef(null)
  const chatEndRef = useRef(null)
  const inputRef = useRef(null)
  const imeRef = useRef({ active: false, endedAt: -Infinity })

  useEffect(() => () => { if (abortRef.current) abortRef.current.abort() }, [])
  useEffect(() => {
    let cancelled = false
    api('ai.threads.list', { worldId: world.id, mode }).then((res) => {
      if (cancelled) return
      let list = res.threads || []
      if (mode === 'reconcile') list = list.filter((t) => t.conflictKey === conflictKey)
      setThreads(list)
    }).catch(() => {})
    return () => { cancelled = true }
  }, [world.id, mode, conflictKey])
  useEffect(() => { if (chatEndRef.current && chatEndRef.current.scrollIntoView) { try { chatEndRef.current.scrollIntoView({ block: 'end' }) } catch {} } }, [messages.length, loading])

  useEffect(() => {
    if (mode !== 'reconcile' || !conflictKey) { setPlanBundle(null); return undefined }
    let cancelled = false
    api('reconcile.plan', { worldId: world.id, conflictKey, note: '' }).then((res) => { if (!cancelled) setPlanBundle(res) }).catch(() => { if (!cancelled) setPlanBundle(null) })
    return () => { cancelled = true }
  }, [mode, conflictKey, world.id, world.updatedAt])
  const conflictInfo = planBundle ? planBundle.conflict : null
  const aInsp = conflictInfo ? inspOf(world, conflictInfo.aId) : null
  const bInsp = conflictInfo && conflictInfo.bId ? inspOf(world, conflictInfo.bId) : null

  const refreshThreads = async (m = mode) => {
    try {
      const res = await api('ai.threads.list', { worldId: world.id, mode: m })
      let list = res.threads || []
      if (m === 'reconcile') list = list.filter((t) => t.conflictKey === conflictKey)
      setThreads(list)
    } catch {}
  }
  const resetConversation = () => {
    if (loading || finalizing) return
    setCurrentThread(null); setMessages([]); setFinalResult(null); setErrorMsg(''); setInput('')
    if (mode === 'reconcile') { setSelInsp([]); setAffectsWorld(false); setTargetSeries(null) }
    setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 50)
  }
  const changeMode = (m) => {
    if (m === mode || loading || finalizing) return
    if (m === 'reconcile' && !conflictKey) { toast('「圆设定」需要从锚定台的冲突卡片进入。', 'info'); return }
    setMode(m); setThreads([]); setCurrentThread(null); setMessages([]); setFinalResult(null); setErrorMsg('')
    if (m !== 'story') setTargetSeries(null)
    if (m === 'reconcile') { setSelInsp([]); setDirection('') }
  }
  const openThread = async (id) => {
    if (loading || finalizing) return
    try {
      const res = await api('ai.thread.get', { threadId: id })
      const t = res.thread
      setCurrentThread(t); setMessages(t.messages || []); setFinalResult(null); setErrorMsg(''); setInput('')
      setSelInsp((t.inspirationIds || []).filter((x) => inspOf(world, x)))
      setAffectsWorld(!!t.affectsWorld); setDirection(t.direction || '')
      setTargetSeries(t.targetSeriesId && seriesOf(world, t.targetSeriesId) ? t.targetSeriesId : null)
    } catch (err) { toast(err.message, 'error') }
  }
  const deleteThread = (t) => {
    confirm({
      title: `删除对话「${t.title}」？`, message: '这段对话会从本机删除，不影响世界数据与已采纳的草案。', danger: true, confirmLabel: '删除对话',
      onConfirm: async () => {
        try {
          await api('ai.thread.delete', { threadId: t.id })
          if (currentThread && currentThread.id === t.id) { setCurrentThread(null); setMessages([]); setFinalResult(null) }
          refreshThreads()
        } catch (err) { toast(err.message, 'error') }
      },
    })
  }
  const basePayload = () => ({
    worldId: world.id, mode, inspirationIds: selInsp, affectsWorld, direction,
    conflictKey: mode === 'reconcile' ? conflictKey : undefined,
    targetSeriesId: mode === 'story' ? targetSeries : null,
    chapterId: mode === 'story' ? chapterId || null : null,
  })
  const send = async () => {
    const text = input.trim()
    if (!text || loading || finalizing || abortRef.current) return
    if (mode === 'reconcile' && !conflictKey) { toast('请从锚定台的冲突卡片进入多轮圆场。', 'info'); return }
    setLoading(true); setErrorMsg(''); setFinalResult(null)
    const ctrl = new AbortController(); abortRef.current = ctrl
    try {
      const res = await api('ai.chat', { ...basePayload(), threadId: currentThread ? currentThread.id : undefined, message: text }, { signal: ctrl.signal })
      setCurrentThread(res.thread); setMessages(res.thread.messages || []); setInput('')
      if (res.threads) setThreads(res.threads.filter((t) => mode !== 'reconcile' || t.conflictKey === conflictKey))
      if (res.thread.targetSeriesId && seriesOf(world, res.thread.targetSeriesId)) setTargetSeries(res.thread.targetSeriesId)
    } catch (err) {
      if (err && (err.name === 'AbortError' || /中断|取消/.test(err.message || ''))) { /* user cancelled */ }
      else setErrorMsg(err.message || '发送失败')
    } finally { setLoading(false); abortRef.current = null }
  }
  const finalize = async () => {
    if (loading || finalizing) return
    if (mode === 'reconcile' && !conflictKey) { toast('请从锚定台的冲突卡片进入多轮圆场。', 'info'); return }
    setFinalizing(true); setErrorMsg('')
    const ctrl = new AbortController(); abortRef.current = ctrl
    try {
      const res = await api('ai.finalize', { ...basePayload(), threadId: currentThread ? currentThread.id : undefined }, { signal: ctrl.signal })
      setFinalResult(res)
    } catch (err) {
      if (err && (err.name === 'AbortError' || /中断|取消/.test(err.message || ''))) { /* user cancelled */ }
      else setErrorMsg(err.message || '定稿失败')
    } finally { setFinalizing(false); abortRef.current = null }
  }
  const adopt = async () => {
    if (!finalResult || adopting) return
    setAdopting(true); setErrorMsg('')
    try {
      const res = await api('generation.adopt', {
        worldId: world.id, mode, draft: finalResult.draft, affectsWorld, inspirationIds: selInsp,
        targetSeriesId: mode === 'story' ? targetSeries : null, direction,
      })
      applyResult(res)
      toast(mode === 'story' ? (targetSeries ? 'AI 草案已追加为系列新章节' : 'AI 故事草案已采纳为新的系列') : 'AI 世界观草案已采纳入库', 'success')
      onClose()
      if (mode === 'story' && res.seriesId) {
        if (res.chapterIds && res.chapterIds[0]) openInWorkshop('chapter', res.chapterIds[0])
        else openInWorkshop('series', res.seriesId)
      }
    } catch (err) { setErrorMsg(err.message || '采纳失败'); setAdopting(false) }
  }
  const sendOffToReconcile = () => {
    if (!finalResult || mode !== 'reconcile') return
    onClose()
    openModal('reconcile', {
      conflictKey, initialPlanId: finalResult.planId, initialNote: finalResult.note || '',
      extraLore: finalResult.extraLore || [], aiSummary: finalResult.summary || '',
    })
  }
  const isDirty = !!input.trim() || !!finalResult
  const modeOptions = [{ value: 'story', label: '写故事 / 章节' }, { value: 'world', label: '写世界观' }]
  if (conflictKey) modeOptions.push({ value: 'reconcile', label: '圆设定' })
  const inspOptions = world.inspirations.map((i) => ({ id: i.id, label: i.title, color: (T.types[i.type] || {}).color, badge: i.type, keywords: [i.type, i.text, ...(i.tags || [])] }))
  const selectedThreads = threads
  const titleSubtitle = mode === 'reconcile' ? '多轮讨论怎么圆这个冲突；定稿后会生成可执行方案，并带入圆设定弹窗由你最终确认。' : mode === 'story' ? '像聊天一样多轮讨论，随时人工干预方向；满意后点「按格式定稿」，预览后再决定是否入库。' : '把灵感聊成能落地的设定；定稿后仍然只写入你确认采纳的部分。'

  const threadPane = h('aside', { className: 'wl-ai-threads' },
    h('div', { className: 'wl-ai-threads-head' },
      h('span', { className: 'wl-ai-threads-title' }, h(Icon, { name: 'clock', size: 13 }), '本机对话'),
      h(Btn, { size: 'xs', icon: 'plus', onClick: resetConversation, disabled: loading || finalizing }, '新对话')),
    h('div', { className: 'wl-ai-thread-list' },
      selectedThreads.length === 0
        ? h('div', { className: 'wl-ai-empty-small' }, '还没有保存的对话。发送第一条消息后会自动保存到本机，之后可以随时回来接着聊。')
        : selectedThreads.map((t) => h('div', { key: t.id, className: cls('wl-ai-thread', currentThread && currentThread.id === t.id && 'is-active') },
          h('button', { type: 'button', className: 'wl-ai-thread-main', onClick: () => openThread(t.id), title: `${t.title} · ${t.messageCount} 条消息` },
            h('span', { className: 'wl-ai-thread-title' }, t.title),
            h('span', { className: 'wl-ai-thread-meta' }, `${t.messageCount} 条 · ${typeof t.updatedAt === 'string' ? t.updatedAt.slice(5, 16).replace('T', ' ') : ''}`)),
          h('button', { type: 'button', className: 'wl-row-act', title: '删除对话', 'aria-label': '删除对话', onClick: () => deleteThread(t) }, h(Icon, { name: 'trash', size: 12 }))))))

  const ctxSummary = mode === 'reconcile'
    ? h('div', { className: 'wl-ai-context-summary' },
      h('span', { className: 'wl-badge' }, '冲突'), aInsp ? h('b', null, `${aInsp.title} × ${bInsp ? bInsp.title : '高概念'}`) : conflictKey,
      h('span', { className: 'wl-tiny wl-dim' }, '讨论与定稿只针对这条冲突；最终改动仍需你确认'))
    : h('div', { className: 'wl-ai-context-summary' },
      h('span', { className: 'wl-badge' }, `已选 ${selInsp.length} 条灵感`),
      mode === 'story' && targetSeries ? h('span', { className: 'wl-badge is-gold' }, `追加到系列《${(seriesOf(world, targetSeries) || {}).title || ''}》`) : null,
      mode === 'story' && chapterId && chapterOf(world, chapterId) ? h('span', { className: 'wl-badge' }, `续写当前章《${excerpt(chapterOf(world, chapterId).title || '', 14)}》`) : null,
      mode === 'story' && !targetSeries ? h('span', { className: 'wl-badge' }, '将新建系列') : null,
      mode === 'story' && affectsWorld ? h('span', { className: 'wl-badge' }, '影响世界') : null,
      h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => setCtxOpen(!ctxOpen) }, h(Icon, { name: ctxOpen ? 'chevronDown' : 'chevronRight', size: 12 }), h('span', { className: 'wl-btn-label' }, '素材与方向')))
  const ctxEditor = ctxOpen && mode !== 'reconcile' ? h('div', { className: 'wl-ai-context' },
    h('div', { className: 'wl-ai-context-col' },
      h('div', { className: 'wl-field-label' }, '参与灵感（不选则用主灵感；也可只靠对话里的方向）'),
      h(CheckList, { options: inspOptions, value: selInsp, onChange: setSelInsp, height: 120, emptyText: '灵感库还是空的' })),
    h('div', { className: 'wl-ai-context-col' },
      mode === 'story' ? h(Field, { label: '续写到哪个系列？' }, h('select', { className: 'wl-select wl-select-sm', value: targetSeries || '', onChange: (e) => setTargetSeries(e.target.value || null) },
        h('option', { value: '', label: '新建一个系列' }), (world.series || []).map((s) => h('option', { key: s.id, value: s.id, label: `追加到《${s.title}》` })))) : null,
      mode === 'story' ? h('div', { style: { marginTop: 8 } }, h(Toggle, { checked: affectsWorld, onChange: setAffectsWorld, label: '重要到影响世界', hint: '只对「新建系列」生效；追加到已有系列时沿用那个系列的设置。', small: true })) : null,
      h(Field, { label: '最初的方向 / 你想讨论的问题（可选）', hint: '这不等于补充说明；它只用于给 AI 一个起点，随时可以在对话里改方向。' }, h('textarea', { className: 'wl-textarea wl-textarea-sm', rows: 3, value: direction, placeholder: '例如：我想写一个关于「归还」的故事，时间跨度八年，但大部分场景发生在三个晚上。', onChange: (e) => setDirection(e.target.value) })))) : null
  const conflictBox = mode === 'reconcile' ? h('div', { className: 'wl-ai-conflict-box' },
    conflictInfo ? h(React.Fragment, null,
      h('div', { className: 'wl-ai-conflict-head' }, h('span', { className: `wl-badge is-${conflictInfo.severity}` }, `严重度 · ${T.severities[conflictInfo.severity] || conflictInfo.severity}`), h('span', { className: 'wl-tiny wl-dim' }, conflictInfo.reason)),
      h('div', { className: 'wl-ai-conflict-sides' },
        aInsp ? h('div', { className: 'wl-ai-side' }, h('b', null, aInsp.title), h('span', null, excerpt(rawText(aInsp), 130))) : null,
        h('div', { className: 'wl-ai-side' }, h('b', null, bInsp ? bInsp.title : '高概念'), h('span', null, bInsp ? excerpt(rawText(bInsp), 130) : excerpt((world.highConcept && world.highConcept.statement) || '', 130)))),
      planBundle && planBundle.plans ? h('div', { className: 'wl-ai-plan-chips' }, planBundle.plans.map((p) => h('span', { key: p.strategy, className: cls('wl-chip', p.recommended && 'is-active'), style: { '--chip-color': '#5b83c9' } }, h('span', { className: 'wl-chip-dot' }), `${p.label} · ${p.strategy}`))) : null)
      : h('div', { className: 'wl-small wl-muted' }, '正在读取这条冲突…（如果它已被处理或内容已修改，请关闭后回到锚定台重新选择。）'))
    : null

  const chatEmpty = h('div', { className: 'wl-ai-empty' },
    h('div', { className: 'wl-ai-empty-icon' }, h(Icon, { name: 'sparkles', size: 28 })),
    h('h3', null, mode === 'reconcile' ? '先聊聊，再决定怎么圆' : '像聊天一样把想法聊出来'),
    h('p', null, mode === 'reconcile'
      ? '这里没有预设的固定问答。你可以比较方案、问设定知识、提出新的边界与代价；聊到满意后，再按格式定稿。'
      : '你可以只讨论、问问题、让我比较方向，甚至来回几十轮；聊天记录会保存在本机。定稿前不会写入世界，草案也要你点采纳才入库。'),
    (AI_STARTERS[mode] || []).map((s, i) => h('button', { key: i, type: 'button', className: 'wl-ai-starter', onClick: () => { setInput(s); setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 30) } }, s)))
  const messageList = h('div', { className: 'wl-ai-messages', role: 'log', 'aria-live': 'polite' },
    messages.length === 0 ? chatEmpty : messages.map((m, i) => h('div', { key: i, className: cls('wl-ai-msg', m.role === 'user' ? 'is-user' : 'is-assistant') },
      h('div', { className: 'wl-ai-msg-role' }, m.role === 'user' ? '你' : '织境助手'),
      h('div', { className: 'wl-ai-msg-body' }, m.content))),
    loading ? h('div', { className: 'wl-ai-msg is-assistant is-loading' }, h('div', { className: 'wl-ai-msg-role' }, '织境助手'), h('div', { className: 'wl-ai-msg-body' }, h('span', { className: 'wl-spinner' }), '正在思考…'), ) : null,
    h('div', { ref: chatEndRef }))
  const composer = h('div', { className: 'wl-ai-composer' },
    errorMsg ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, errorMsg), h('button', { type: 'button', className: 'wl-row-act', onClick: () => setErrorMsg(''), title: '关闭' }, h(Icon, { name: 'close', size: 12 }))) : null,
    h('textarea', {
      ref: inputRef, className: 'wl-ai-input', rows: 3, value: input, disabled: loading || finalizing,
      placeholder: mode === 'reconcile' ? '说说你想怎么处理这条冲突；可以问问题，也可以否定我的建议…（Enter 发送，Shift+Enter 换行）' : '说说你的想法、修改方向，或者问我一个关于这个世界的问题…（Enter 发送，Shift+Enter 换行）',
      onChange: (e) => setInput(e.target.value),
      onCompositionStart: () => { imeRef.current.active = true },
      onCompositionEnd: () => { imeRef.current.active = false; imeRef.current.endedAt = performance.now() },
      onBlur: () => { imeRef.current.active = false },
      onKeyDown: (e) => {
        if (e.key !== 'Enter' || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.defaultPrevented) return
        if (imeRef.current.active || e.nativeEvent?.isComposing || e.nativeEvent?.keyCode === 229) return
        if (performance.now() - imeRef.current.endedAt < 60) { e.preventDefault(); return }
        e.preventDefault(); send()
      },
    }),
    h('div', { className: 'wl-ai-composer-actions' },
      h('span', { className: 'wl-tiny wl-dim' }, finalizing ? '正在按格式整理…' : loading ? 'AI 正在回复…' : (currentThread ? `对话已保存 · ${currentThread.title}` : '新对话 · 发送后自动保存')),
      h('div', { className: 'wl-row', style: { gap: 6 } },
        loading || finalizing ? h(Btn, { size: 'sm', variant: 'ghost', onClick: () => { if (abortRef.current) abortRef.current.abort() } }, '取消') : null,
        h(Btn, { size: 'sm', variant: 'primary', icon: 'arrowRight', onClick: send, disabled: loading || finalizing || !input.trim() }, '发送'),
        h(Btn, { size: 'sm', icon: 'check', onClick: finalize, disabled: loading || finalizing, title: '把上面讨论的共识按固定格式整理成可入库草案；不会自动写入' }, finalizing ? '整理中…' : (mode === 'reconcile' ? '生成圆场落实包' : '按格式定稿')))))

  const chapterPreviewNodes = finalResult && finalResult.draft && mode === 'story'
    ? (finalResult.draft.chapters || []).map((ch, i) => {
      const metaLine = [ch.povCharacterId ? `POV：${(charOf(world, ch.povCharacterId) || {}).name || ch.povCharacterId}` : null, ch.regionId ? `地点：${regionLabel(world, ch.regionId)}` : null, ch.time && ch.time.reliability ? `可靠性：${T.reliability[ch.time.reliability] || ch.time.reliability}` : null, ch.worldAt !== null && ch.worldAt !== undefined ? `世界纪年：${ch.worldAt}` : null].filter(Boolean).join(' · ')
      const timeText = ch.time && ch.time.label ? ` · ${ch.time.label}` : (ch.time && ch.time.from !== null && ch.time.from !== undefined ? ` · ${formatTimeNumber(ch.time.from, finalResult.draft.timeline && finalResult.draft.timeline.unit || '年')}` : ' · 模糊顺延')
      const eventNodes = (ch.events || []).map((e, k) => h('div', { key: k, className: 'wl-ai-event-preview' }, h('span', { className: 'wl-badge' }, `${e.at}`), h('b', null, e.title), h('span', { className: 'wl-tiny wl-muted' }, excerpt(e.summary || '', 80))))
      return h('details', { key: i, className: 'wl-ai-chapter-preview', open: i === 0 },
        h('summary', null, h('span', { className: 'wl-badge' }, `第 ${i + 1} 章`), h('b', null, ch.title || '未命名章节'), h('span', { className: 'wl-tiny wl-dim' }, `${wordCount(ch.content)} 字${timeText}`), (ch.events || []).length ? h('span', { className: 'wl-badge' }, `${ch.events.length} 事件`) : null),
        h('div', { className: 'wl-ai-chapter-meta' }, metaLine),
        h('div', { className: 'wl-ai-pre wl-ai-chapter-body' }, ch.content || '（正文为空）'),
        eventNodes.length ? h('div', { className: 'wl-ai-chapter-events' }, eventNodes) : null)
    }) : []
  const chapterPreview = finalResult && finalResult.draft ? (mode === 'story'
    ? h('div', { className: 'wl-ai-draft-chapters' }, chapterPreviewNodes.length ? chapterPreviewNodes : h('div', { className: 'wl-inline-empty' }, '草案里没有章节。'))
    : h('div', { className: 'wl-ai-draft-chapters' }, h('div', { className: 'wl-ai-pre wl-ai-chapter-body' }, finalResult.draft.content || '（正文为空）'))) : null
  const draftLoreNodes = finalResult && finalResult.draft ? (finalResult.draft.loreEntries || []).map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' },
    h('div', null, h('span', { className: 'wl-badge' }, l.category), h('b', null, l.title), l.mapVisible ? h('span', { className: 'wl-badge is-gold' }, '地图钉点') : null, l.regionId ? h('span', { className: 'wl-tiny wl-dim' }, regionLabel(world, l.regionId)) : null),
    h('p', null, excerpt(l.content, 220)))) : []
  const draftCharNodes = finalResult && finalResult.draft ? (finalResult.draft.characters || []).map((c, i) => h('div', { key: i, className: 'wl-ai-extra-lore' },
    h('div', null, h('b', null, c.name), h('span', { className: 'wl-tiny wl-dim' }, [c.title, c.faction, c.regionId ? regionLabel(world, c.regionId) : null].filter(Boolean).join(' · '))),
    c.notes ? h('p', null, c.notes) : null)) : []
  const extraLoreResultNodes = finalResult && finalResult.extraLore ? finalResult.extraLore.map((l, i) => h('div', { key: i, className: 'wl-ai-extra-lore' }, h('div', null, h('span', { className: 'wl-badge' }, l.category || '规则'), h('b', null, l.title || 'AI 补充条款')), h('p', null, l.content))) : []
  const reconcilePane = finalResult ? h('div', { className: 'wl-ai-reconcile-result' },
    h('div', { className: 'wl-row', style: { gap: 8, flexWrap: 'wrap' } }, h('span', { className: 'wl-badge' }, '选定方案'), h('b', null, `${finalResult.planLabel || ''} · ${finalResult.planTitle || ''}`), h('span', { className: 'wl-tiny wl-dim' }, `strategy = ${finalResult.planId}`)),
    finalResult.summary ? h('div', { className: 'wl-ai-result-box' }, h('b', null, '一句话落实说明'), h('p', null, finalResult.summary)) : null,
    h('div', { className: 'wl-ai-result-box' }, h('b', null, '补充说明（会写进圆场注记与条款）'), h('p', { className: 'wl-ai-pre' }, finalResult.note || '（没有补充说明）')),
    extraLoreResultNodes.length ? h('div', { className: 'wl-ai-result-box' }, h('b', null, `额外写入的世界设定条款（${extraLoreResultNodes.length}）`), extraLoreResultNodes) : null,
    h('div', { className: 'wl-ai-preview-actions' }, h(Btn, { variant: 'primary', icon: 'check', onClick: sendOffToReconcile }, '带入圆设定确认'))) : null
  const draftPane = finalResult && finalResult.draft ? h('div', { className: 'wl-ai-draft' },
    h('div', { className: 'wl-ai-draft-head' },
      h('div', null, h('h3', null, finalResult.draft.title || '未命名草案'), h('p', { className: 'wl-small wl-muted' }, finalResult.draft.description || finalResult.draft.logline || '')),
      h('div', { className: 'wl-ai-draft-badges' },
        h('span', { className: 'wl-badge' }, finalResult.parsed ? '已按结构解析' : '模型返回纯文本，按单章存入'),
        finalResult.provider ? h('span', { className: 'wl-badge' }, `${finalResult.provider} · ${finalResult.model}`) : null,
        (finalResult.unresolved || []).length ? h('span', { className: 'wl-badge', style: { color: '#b45309' } }, `${finalResult.unresolved.length} 个未匹配名称`) : null)),
    (finalResult.unresolved || []).length ? h('div', { className: 'wl-ai-unresolved' }, h('b', null, '这些名称没有匹配到已有角色/区域，入库时会被忽略：'), h('span', null, finalResult.unresolved.join('、'))) : null,
    chapterPreview,
    draftLoreNodes.length ? h('div', { className: 'wl-ai-draft-block' }, h('div', { className: 'wl-ai-draft-block-title' }, `附加世界设定（${draftLoreNodes.length}）`), draftLoreNodes) : null,
    draftCharNodes.length ? h('div', { className: 'wl-ai-draft-block' }, h('div', { className: 'wl-ai-draft-block-title' }, `建议新增角色（${draftCharNodes.length}）`), draftCharNodes) : null,
    mode === 'story' && finalResult.draft.chapters ? h('div', { className: 'wl-ai-draft-summary' }, h('span', { className: 'wl-badge' }, `${finalResult.draft.chapters.length} 章 · ${finalResult.draft.chapters.reduce((n, c) => n + wordCount(c.content), 0)} 字`), h('span', { className: 'wl-tiny wl-dim' }, targetSeries ? `将追加到系列《${(seriesOf(world, targetSeries) || {}).title || ''}》` : '将作为一个新系列入库')) : null,
    h('div', { className: 'wl-ai-preview-actions' }, h(Btn, { variant: 'ghost', onClick: () => setFinalResult(null), disabled: adopting }, '返回继续讨论'), h(Btn, { variant: 'primary', icon: 'check', onClick: adopt, disabled: adopting }, adopting ? '正在写入…' : (mode === 'story' ? (targetSeries ? '采纳为系列新章节' : '采纳并入库') : '采纳并入库')))) : null
  const previewPane = finalResult ? h('div', { className: 'wl-ai-preview' },
    h('div', { className: 'wl-ai-preview-head' },
      h('div', null, h('h3', null, mode === 'reconcile' ? '圆场落实包（预览）' : '按格式定稿的草案（预览）'), h('p', { className: 'wl-small wl-muted' }, mode === 'reconcile' ? '还没有写入任何东西；下一步会带入圆设定弹窗，由你选择改动项并确认。' : '还没有写入任何东西；只有点「采纳并入库」才会保存。')),
      h(Btn, { size: 'sm', variant: 'ghost', icon: 'chevronLeft', onClick: () => setFinalResult(null), disabled: adopting }, '返回继续讨论')),
    errorMsg ? h('div', { className: 'wl-ai-error', role: 'alert' }, h(Icon, { name: 'alert', size: 14 }), h('span', null, errorMsg)) : null,
    mode === 'reconcile' ? reconcilePane : (finalResult.draft ? draftPane : h('div', { className: 'wl-small wl-muted' }, '草案为空，请返回继续讨论或重新定稿。'))) : null

  return h(Modal, {
    title: mode === 'reconcile' ? 'AI 圆场共创室' : 'AI 共创室', subtitle: titleSubtitle, icon: 'sparkles', size: 'xl', onClose, dirty: isDirty && !adopting, bodyClass: 'wl-ai-modal-body',
  },
    h('div', { className: 'wl-ai-studio' },
      threadPane,
      h('section', { className: 'wl-ai-main' },
        h('div', { className: 'wl-ai-mode-row' },
          h('div', { className: 'wl-ai-mode-tabs' }, h(Segmented, { size: 'sm', value: mode, onChange: changeMode, options: modeOptions })),
          mode === 'story' ? h('span', { className: 'wl-tiny wl-dim' }, '定稿会保留多轮讨论的结论；不会自动写入，除非你在预览里点采纳。') : null),
        ctxSummary, conflictBox, ctxEditor,
        finalResult ? previewPane : h(React.Fragment, null, messageList, composer))))
}

/* ---- 08-app.js ---- */
/* App shell, project menu, global search, history/saves/shortcuts, and modal router. */

function highlightMatch(text, q) {
  const s = cleanText(text)
  const query = cleanText(q).trim()
  if (!query) return s
  const re = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  const out = []; let last = 0; let m
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push(s.slice(last, m.index))
    out.push(h('mark', { key: `m-${m.index}` }, m[0]))
    last = m.index + m[0].length
    if (m[0].length === 0) break
  }
  if (last < s.length) out.push(s.slice(last))
  return out
}

function buildSearchIndex(world) {
  const items = []
  const unit = world.time.unit || '年'
  for (const i of world.inspirations) {
    const title = i.title || '未命名灵感'; const text = rawText(i)
    items.push({
      kind: 'inspiration', group: '灵感', id: i.id, title, text,
      searchText: `${title} ${text} ${(i.tags || []).join(' ')} ${i.type} ${T.sources[i.source && i.source.kind] || ''} ${(i.source && i.source.ref) || ''}`,
      time: i.time && (i.time.from !== null || i.time.to !== null) ? { from: i.time.from, to: i.time.to } : null,
      meta: `${i.type}${i.regionId ? ` · ${regionLabel(world, i.regionId)}` : ''}${i.anchor ? ' · ★主灵感' : ''}`, sortKey: i.anchor ? 0 : 1,
    })
  }
  for (const s of (world.series || [])) {
    const chs = world.chapters.filter((c) => c.seriesId === s.id).sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0))
    const chaptersText = chs.map((c) => `${c.title} ${c.summary || ''} ${c.content || ''}`).join(' ')
    items.push({
      kind: 'series', group: '系列', id: s.id, title: s.title || '未命名系列',
      text: `${s.description || ''} ${chaptersText}`.trim(),
      searchText: `${s.title} ${s.description || ''} ${chaptersText} ${(T.seriesKinds[s.kind] || {}).label || ''} ${s.affectsWorld ? '影响世界 世界史' : '故事'}`,
      time: null, meta: `${(T.seriesKinds[s.kind] || {}).label || '系列'} · ${chs.length} 章${s.affectsWorld ? ' · 世界史' : ''}`, sortKey: s.affectsWorld ? 0 : 1,
    })
  }
  for (const c of (world.chapters || [])) {
    const s = seriesOf(world, c.seriesId)
    const tl = s ? seriesTimeline(world, s.id) : null
    const ct = tl ? tl.chapterTimes.find((x) => x.chapterId === c.id) : null
    const pov = charOf(world, c.povCharacterId)
    items.push({
      kind: 'chapter', group: '章节', id: c.id, seriesId: c.seriesId, title: `${s ? s.title : '系列'} · ${c.title || '未命名章节'}`,
      text: c.summary || excerpt(c.content || '', 200),
      searchText: `${c.title} ${c.summary || ''} ${c.content || ''} ${s ? s.title : ''} ${pov ? pov.name : ''} ${(c.characterIds || []).map((id) => (charOf(world, id) || {}).name || '').join(' ')} ${c.time && c.time.label || ''}`,
      time: c.worldAt !== null && c.worldAt !== undefined ? { from: c.worldAt, to: c.worldAt } : null,
      meta: `${ct && c.time && c.time.label ? c.time.label : (ct ? (ct.source === 'fuzzy' ? '模糊顺延' : `${ct.from}–${ct.to} ${tl.unit}`) : '未设时间')}${s && s.affectsWorld ? ' · 世界史' : ''}${c.worldAt !== null && c.worldAt !== undefined ? ` · 世界纪年 ${c.worldAt}` : ''}`, sortKey: 2,
    })
  }
  for (const e of (world.events || [])) {
    const names = (e.participantIds || []).map((id) => (charOf(world, id) || {}).name || '').join(' ')
    const ch = e.chapterId ? chapterOf(world, e.chapterId) : null
    const s = e.seriesId ? seriesOf(world, e.seriesId) : (ch ? seriesOf(world, ch.seriesId) : null)
    items.push({
      kind: 'event', group: '事件', id: e.id, chapterId: e.chapterId || null, seriesId: e.seriesId || null,
      time: { from: e.at, to: e.end ?? e.at }, title: e.title || '未命名事件', text: e.summary || '',
      searchText: `${e.title} ${e.summary || ''} ${names} ${regionLabel(world, e.regionId)} ${s ? s.title : ''} ${ch ? ch.title : ''}`,
      meta: `${formatTimeNumber(e.at, unit)}${e.end !== null && e.end !== undefined ? `–${formatTimeNumber(e.end, unit)}` : ''}${ch ? ` · 章节《${ch.title}》` : (s ? ` · 系列《${s.title}》` : ' · 世界事件')}`, sortKey: 1,
    })
  }
  for (const l of (world.lore || [])) {
    items.push({
      kind: 'lore', group: '世界设定', id: l.id, title: l.title || '未命名设定', text: l.content || '',
      searchText: `${l.title} ${l.content || ''} ${l.category || ''} ${regionLabel(world, l.regionId)}`,
      time: l.time && (l.time.from !== null || l.time.to !== null) ? { from: l.time.from, to: l.time.to } : null,
      meta: `${l.category || '设定'}${l.regionId ? ` · ${regionLabel(world, l.regionId)}` : ''}${l.mapVisible ? ' · 地图钉点' : ''}`, sortKey: 2,
    })
  }
  for (const c of (world.characters || [])) {
    items.push({
      kind: 'character', group: '人物', id: c.id, title: c.name || '未命名角色', text: `${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${c.notes || ''}`.trim(),
      searchText: `${c.name} ${c.alias || ''} ${c.title || ''} ${c.faction || ''} ${(c.tags || []).join(' ')} ${c.notes || ''} ${c.alignment || ''}`,
      time: null, meta: `${c.title || '角色'}${c.faction ? ` · ${c.faction}` : ''}`, sortKey: 2,
    })
  }
  for (const r of (world.regions || [])) {
    items.push({
      kind: 'region', group: '地点', id: r.id, title: r.name || '未命名区域', text: r.notes || '',
      searchText: `${r.name} ${r.notes || ''} ${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]} ${layerName(world, r.layerId)}`,
      time: null, meta: `${r.kind === 'nature' ? (T.natureTypes[r.natureType] || '自然地理') : T.regionKinds[r.kind]}${r.layerId && r.layerId !== T.defaultLayerId ? ` · ${layerName(world, r.layerId)}` : ''}`, sortKey: 3,
    })
  }
  for (const rt of (world.routes || [])) {
    items.push({
      kind: 'route', group: '道路 / 连接', id: rt.id, title: rt.name || '未命名道路', text: [rt.condition, rt.notes].filter(Boolean).join(' · '),
      searchText: `${rt.name} ${rt.fromRegionId ? regionLabel(world, rt.fromRegionId) : ''} ${rt.toRegionId ? regionLabel(world, rt.toRegionId) : ''} ${rt.condition || ''} ${rt.notes || ''} ${(T.routeKinds[rt.kind] || {}).label || ''}`,
      time: null, meta: `${regionLabel(world, rt.fromRegionId)} ↔ ${regionLabel(world, rt.toRegionId)}${rt.condition ? ' · 有通行条件' : ''}`, sortKey: 2,
    })
  }
  for (const l of (world.layers || [])) {
    items.push({
      kind: 'layer', group: '空间层级', id: l.id, title: l.name || '未命名层级', text: l.notes || '',
      searchText: `${l.name} ${l.notes || ''} ${(T.layerKinds[l.kind] || {}).label || ''}`,
      time: null, meta: `${(T.layerKinds[l.kind] || {}).label || l.kind}${l.scopeRegionId ? ` · ${regionLabel(world, l.scopeRegionId)}` : ''}`, sortKey: 2,
    })
  }
  return items
}

function SearchModal({ onClose }) {
  const app = useApp()
  const { world, setTab, setStageMode, setStageRequest, openInWorkshop, openModal, setWorkshopFocus } = app
  const [mode, setMode] = useState('all')
  const [q, setQ] = useState('')
  const [fromQ, setFromQ] = useState('')
  const [toQ, setToQ] = useState('')
  const inputRef = useRef(null)
  useEffect(() => { const t = setTimeout(() => { if (inputRef.current) inputRef.current.focus() }, 40); return () => clearTimeout(t) }, [])
  const index = useMemo(() => buildSearchIndex(world), [world])
  const results = useMemo(() => {
    const query = q.trim()
    const from = parseNumField(fromQ); const to = parseNumField(toQ)
    const timeRangeQ = from !== null || to !== null
    const hits = []
    for (const item of index) {
      let score = 0
      if (mode === 'time') {
        if (!item.time) continue
        const a = item.time.from; const b = item.time.to ?? item.time.from
        const lo = from ?? -Infinity; const hi = to ?? Infinity
        if (a !== null && a !== undefined && a > hi) continue
        if (b !== null && b !== undefined && b < lo) continue
        if (query) { score = fuzzyScore(query, `${item.title} ${item.text}`); if (score <= 0) continue } else score = 60
        hits.push({ item, score: score + (item.kind === 'event' ? 4 : 0) }); continue
      }
      if (timeRangeQ && (mode === 'all' || mode === 'event')) {
        if (!item.time) continue
        const a = item.time.from; const b = item.time.to ?? item.time.from
        if (from !== null && b !== null && b !== undefined && b < from) continue
        if (to !== null && a !== null && a !== undefined && a > to) continue
      }
      if (mode === 'name') { if (!query) continue; const s = fuzzyScore(query, item.title); if (s > 0) hits.push({ item, score: s }) }
      else if (mode === 'event') {
        if (!['event', 'chapter', 'series'].includes(item.kind)) continue
        if (!query) { hits.push({ item, score: 50 + (item.kind === 'event' ? 5 : 0) }); continue }
        const s = fuzzyScore(query, `${item.title} ${item.text}`); if (s > 0) hits.push({ item, score: s + (item.kind === 'event' ? 5 : 0) })
      } else if (mode === 'fuzzy') { if (!query) continue; const s = fuzzyScore(query, `${item.title} ${item.searchText}`); if (s >= 20) hits.push({ item, score: s }) }
      else {
        if (!query) { if (timeRangeQ) hits.push({ item, score: 30 }); else continue }
        else { const s = fuzzyScore(query, `${item.title} ${item.searchText}`); if (s > 0) hits.push({ item, score: s }) }
      }
    }
    hits.sort((a, b) => b.score - a.score || (a.item.sortKey || 0) - (b.item.sortKey || 0))
    return hits.slice(0, 90)
  }, [index, mode, q, fromQ, toQ])
  const grouped = useMemo(() => {
    const groups = []; const map = new Map()
    for (const hit of results) { if (!map.has(hit.item.group)) { map.set(hit.item.group, []); groups.push([hit.item.group, map.get(hit.item.group)]) } map.get(hit.item.group).push(hit) }
    return groups
  }, [results])
  const pickResult = (item) => {
    onClose()
    if (item.kind === 'inspiration') openModal('inspiration', { item: inspOf(world, item.id) })
    else if (item.kind === 'series') openInWorkshop('series', item.id)
    else if (item.kind === 'chapter') openInWorkshop('chapter', item.id)
    else if (item.kind === 'event') { const e = world.events.find((x) => x.id === item.id); if (e) openModal('event', { item: e }) }
    else if (item.kind === 'lore') openInWorkshop('lore', item.id)
    else if (item.kind === 'character') { setStageMode('people'); setStageRequest({ characterId: item.id, nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'region') { setStageMode('map'); setStageRequest({ regionId: item.id, focus: true, nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'route') { setStageMode('map'); setStageRequest({ routeId: item.id, layerId: 'all', nonce: Date.now() }); setTab('stage') }
    else if (item.kind === 'layer') { setStageMode('map'); setStageRequest({ layerId: item.id, nonce: Date.now() }); setTab('stage') }
  }
  const hasInput = q.trim() || fromQ || toQ || mode === 'event'
  const hint = mode === 'time' ? '按世界时间轴检索：灵感有效时间、事件、设定与章节的世界纪年锚点会参与；故事内的独立时间标签请切到「全部」或「模糊」按文字找。留空一侧表示不限。'
    : mode === 'event' ? '事件检索：列出所有事件、章节与系列；可以输入关键词，或用世界时间范围筛选。'
      : mode === 'name' ? '名称检索：只匹配标题、人名、地名、事件名。'
        : mode === 'fuzzy' ? '模糊检索：允许漏字、错序与不完整记忆，按相似度排序。'
          : '在灵感、系列、章节、事件、设定、人物、地点、道路、层级中一起找；按 Ctrl / ⌘ + K 随时打开。'
  return h(Modal, { title: '检索', subtitle: hint, icon: 'search', size: 'lg', onClose, bodyClass: 'wl-search-modal-body' },
    h('div', { className: 'wl-search-modal' },
      h('div', { className: 'wl-search-input-row' },
        h(Icon, { name: 'search', size: 17 }),
        h('input', { ref: inputRef, value: q, placeholder: mode === 'time' ? '可选：再按关键词过滤…' : '搜名称、事件、灵感、人物、地点、道路，或一句模糊的印象…', onChange: (e) => setQ(e.target.value), 'aria-label': '检索关键词' }),
        q ? h(IconBtn, { icon: 'close', label: '清空关键词', onClick: () => setQ('') }) : null),
      h('div', { className: 'wl-search-filters' },
        h(Segmented, { size: 'sm', value: mode, onChange: setMode, options: [{ value: 'all', label: '全部' }, { value: 'name', label: '名称' }, { value: 'time', label: '时间' }, { value: 'event', label: '事件' }, { value: 'fuzzy', label: '模糊' }] }),
        (mode === 'time' || mode === 'all' || mode === 'event') ? h('div', { className: 'wl-search-time' },
          h(Icon, { name: 'clock', size: 13 }),
          h('input', { className: 'wl-input', type: 'number', step: 'any', value: fromQ, placeholder: `起始（${world.time.unit}）`, 'aria-label': '起始世界时间', onChange: (e) => setFromQ(e.target.value) }),
          h('span', null, '–'),
          h('input', { className: 'wl-input', type: 'number', step: 'any', value: toQ, placeholder: `结束（${world.time.unit}）`, 'aria-label': '结束世界时间', onChange: (e) => setToQ(e.target.value) }),
          h('button', { type: 'button', className: 'wl-btn wl-btn-ghost wl-btn-xs', onClick: () => { setFromQ(''); setToQ('') } }, '清空时间')) : null),
      !hasInput && (mode === 'all' || mode === 'name' || mode === 'event' || mode === 'fuzzy')
        ? h('div', { className: 'wl-search-empty' }, h(Icon, { name: 'search', size: 22, className: 'wl-dim' }), h('div', { style: { marginTop: 8 } }, mode === 'event' ? '输入关键词，或直接点结果查看所有事件、章节与系列。' : '输入关键词开始检索；切到「时间」可以按世界时间区间找。'))
        : grouped.length === 0
          ? h('div', { className: 'wl-search-empty' }, h(Icon, { name: 'compass', size: 22, className: 'wl-dim' }), h('div', { style: { marginTop: 8 } }, '没有找到相符的条目。试试更短的关键词、换一个字，或切到「模糊」。'))
          : h('div', { className: 'wl-search-results' }, grouped.map(([group, list]) => h(React.Fragment, { key: group },
            h('div', { className: 'wl-search-group' }, `${group} · ${list.length}`),
            list.map(({ item }, ix) => {
              let snippetText = item.text || ''; const query = q.trim()
              if (query) { const idx = snippetText.toLowerCase().indexOf(query.toLowerCase()); if (idx > 0) snippetText = `…${snippetText.slice(Math.max(0, idx - 24), idx + 100)}…`; else snippetText = excerpt(snippetText, 110) } else snippetText = excerpt(snippetText, 110)
              const badge = item.kind === 'inspiration' ? { short: (T.types[inspOf(world, item.id)?.type] || { short: '灵' }).short, color: (T.types[inspOf(world, item.id)?.type] || { color: '#7b6bd6' }).color }
                : item.kind === 'character' ? { short: (charOf(world, item.id) || {}).name?.slice(0, 1) || '人', color: charColor({ name: item.title, id: item.id }) }
                  : item.kind === 'series' ? { short: '系', color: '#3b6ea5' } : item.kind === 'chapter' ? { short: '章', color: '#7b6bd6' } : item.kind === 'event' ? { short: '事', color: '#d97757' }
                    : item.kind === 'lore' ? { short: '设', color: '#3d9a8b' } : item.kind === 'route' ? { short: '路', color: '#8b7a63' } : item.kind === 'layer' ? { short: '层', color: '#6b5bd6' } : { short: '地', color: '#5b83c9' }
              return h('button', { key: `${group}-${item.kind}-${item.id}-${ix}`, type: 'button', className: 'wl-search-result', onClick: () => pickResult(item) },
                h('span', { className: 'wl-type-badge', style: { '--type-color': badge.color, width: 26, height: 26, fontSize: 11 } }, badge.short),
                h('div', { className: 'wl-search-result-main' },
                  h('div', { className: 'wl-search-result-title' }, item.title, item.meta ? h('span', { className: 'wl-badge' }, item.meta) : null),
                  snippetText ? h('div', { className: 'wl-search-result-snippet' }, highlightMatch(snippetText, query)) : null),
                h('span', { className: 'wl-search-result-meta' }, h(Icon, { name: 'chevronRight', size: 13 })))
            }))))
    ))
}

function NewWorldModal({ onClose }) {
  const { applyResult, toast, setTab } = useApp()
  const [title, setTitle] = useState(''); const [template, setTemplate] = useState('blank'); const [saving, setSaving] = useState(false)
  const create = async () => {
    if (!title.trim()) { toast('给新世界起个名字。', 'error'); return }
    setSaving(true)
    try { const res = await api('world.create', { title: title.trim(), template }); applyResult(res); onClose(); setTab('inspirations'); toast(template === 'sample' ? '已从示例复制一个新世界' : '新世界已创建，开始记录灵感吧', 'success') } catch (err) { toast(err.message, 'error'); setSaving(false) }
  }
  return h(Modal, {
    title: '新建世界', subtitle: '每个世界都有独立的灵感库、空间层级、地图、系列/章节、时间轴与状态机。', icon: 'compass', size: 'sm', onClose,
    footer: [h(Btn, { key: 'c', variant: 'ghost', onClick: onClose, disabled: saving }, '取消'), h(Btn, { key: 's', variant: 'primary', icon: 'check', onClick: create, disabled: saving }, saving ? '创建中…' : '创建世界')],
  },
    h('div', { className: 'wl-col', style: { gap: 12 } },
      h(Field, { label: '世界名称', required: true }, h('input', { className: 'wl-input', value: title, placeholder: '比如：灰烬群岛', onChange: (e) => setTitle(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229 && !saving) create() } })),
      h(Field, { label: '起点', hint: '空白世界从零开始；复制示例会带上「盐潮纪」v2 的全部内容（独立层级、地图钉点、道路、系列与章节正文），方便边看边改。' },
        h('div', { className: 'wl-col', style: { gap: 6 } },
          h('label', { className: 'wl-row', style: { cursor: 'pointer' } }, h('input', { type: 'radio', name: 'wl-new-template', checked: template === 'blank', onChange: () => setTemplate('blank') }), h('span', null, '空白世界（推荐从一条灵感开始）')),
          h('label',{className:'wl-row'},h('input',{type:'radio',name:'wl-new-template',checked:template==='northbank',onChange:()=>{setTemplate('northbank');if(!title.trim())setTitle('北岸夜邮')}}),'北岸夜邮 · 四页体验样板'),
          h('label', { className: 'wl-row', style: { cursor: 'pointer' } }, h('input', { type: 'radio', name: 'wl-new-template', checked: template === 'post', onChange: () => setTemplate('post') }), h('span', null, '西风邮局 · 原创西幻样板')),
          h('label', {className:'wl-row'},h('input',{type:'radio',name:'wl-new-template',checked: template === 'sample', onChange: () => setTemplate('sample') }), h('span', null, '复制示例「盐潮纪」作为起点')))))
  )
}

function SavesModal({ onClose }) {
  const app = useApp()
  const { world, applyResult, toast, confirm, setStageRequest, setWorkshopFocus } = app
  const [saves, setSaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState(() => `手动存档 · ${new Date().toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}`)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => { try { const res = await api('save.list', {}); setSaves(res.saves || []) } catch (err) { toast(err.message, 'error') } finally { setLoading(false) } }
  useEffect(() => { load() }, [])
  const create = async () => {
    if (busy) return
    if (!name.trim()) { toast('给存档起个名字，之后回档时好认。', 'error'); return }
    setBusy(true)
    try {
      const res = await api('save.create', { worldId: world.id, name: name.trim(), note: note.trim() })
      applyResult(res); setSaves(res.saves || []); setName(`手动存档 · ${new Date().toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}`); setNote('')
      toast(`已存档「${res.save.name}」，之后可随时回档`, 'success')
    } catch (err) { toast(err.message, 'error') } finally { setBusy(false) }
  }
  const restore = (s) => confirm({
    title: `回档到「${s.name}」？`, message: `会用这份存档替换当前世界「${s.worldTitle}」的现在内容（灵感、地图、系列章节、设定、事件、人物全部恢复）；回档前的状态会进入撤回历史，可按需 Ctrl+Z 撤回。`, danger: true, confirmLabel: '确认回档',
    onConfirm: async () => {
      try {
        const res = await api('save.restore', { saveId: s.id }); applyResult(res)
        if (setStageRequest) setStageRequest(null); if (setWorkshopFocus) setWorkshopFocus(null)
        onClose(); toast(`已回档到「${s.name}」（回档本身也可撤回）`, 'success')
      } catch (err) { toast(err.message, 'error') }
    },
  })
  const remove = (s) => confirm({
    title: `删除存档「${s.name}」？`, message: '只删除这份存档快照，不影响当前世界，也不影响撤回历史。', danger: true, confirmLabel: '删除存档',
    onConfirm: async () => { try { const res = await api('save.delete', { saveId: s.id }); applyResult(res); setSaves(res.saves || []); toast('存档已删除', 'success') } catch (err) { toast(err.message, 'error') } },
  })
  const cur = saves.filter((s) => s.worldId === world.id)
  const others = saves.filter((s) => s.worldId !== world.id)
  const saveRow = (s) => h('div', { key: s.id, className: 'wl-save-row' },
    h('div', { className: 'wl-save-copy' },
      h('div', { className: 'wl-save-name' }, s.name, s.worldId === world.id ? h('span', { className: 'wl-badge' }, '当前世界') : h('span', { className: 'wl-badge' }, s.worldTitle)),
      s.note ? h('div', { className: 'wl-tiny wl-muted' }, s.note) : null,
      h('div', { className: 'wl-tiny wl-dim' }, `${new Date(s.createdAt).toLocaleString('zh-CN', { hour12: false })}${s.worldId !== world.id ? ' · 回档时会切换到这个世界' : ''}`)),
    h('div', { className: 'wl-save-actions' },
      h(Btn, { size: 'xs', icon: 'refresh', onClick: () => restore(s) }, '回档'),
      h(Btn, { size: 'xs', variant: 'ghost', icon: 'trash', onClick: () => remove(s) }, '删除')))
  return h(Modal, {
    title: '本地存档与回档', subtitle: '存档保存在本机数据目录的 history.json 里，不依赖网络。回档会先把你现在的世界状态放进撤回历史，所以回档本身也可以撤回。快捷键：Ctrl / ⌘ + S。', icon: 'save', size: 'lg', onClose,
    footer: [h(Btn, { key: 'close', variant: 'ghost', onClick: onClose }, '完成')],
  },
    h('div', { className: 'wl-saves-modal' },
      h('div', { className: 'wl-save-form' },
        h(Field, { label: '存档名称', required: true }, h('input', { className: 'wl-input', value: name, onChange: (e) => setName(e.target.value), placeholder: '例如：改稿前 / 第一版世界观 / 圆设定之前', onKeyDown: (e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode!==229 && !busy) create() } })),
        h(Field, { label: '备注（可选）' }, h('input', { className: 'wl-input', value: note, onChange: (e) => setNote(e.target.value), placeholder: '这份存档为什么值得留下？' })),
        h(Btn, { variant: 'primary', icon: 'save', onClick: create, disabled: busy }, busy ? '保存中…' : '把当前世界存为本地存档')),
      loading ? h(LoadingBlock, { label: '正在读取本地存档…' }) : h('div', { className: 'wl-save-lists' },
        h('div', { className: 'wl-save-section' }, h('div', { className: 'wl-save-section-title' }, h(Icon, { name: 'save', size: 14 }), `当前世界「${world.title}」的存档`, h('span', { className: 'wl-side-count' }, cur.length)),
          cur.length === 0 ? h('div', { className: 'wl-side-empty' }, '还没有当前世界的存档。先在上面写个名字保存一份，再继续大改。') : h('div', { className: 'wl-col', style: { gap: 6 } }, cur.map(saveRow))),
        others.length ? h('div', { className: 'wl-save-section' }, h('div', { className: 'wl-save-section-title' }, h(Icon, { name: 'layers', size: 14 }), '其他世界的存档', h('span', { className: 'wl-side-count' }, others.length)), h('div', { className: 'wl-col', style: { gap: 6 } }, others.map(saveRow))) : null,
        h('div', { className: 'wl-save-tip' }, h(Icon, { name: 'info', size: 13 }), '顶栏的撤销 / 重做按钮（Ctrl/⌘+Z、Ctrl+Shift+Z 或 Ctrl+Y）可以连续撤回最近 60 步各类修改：灵感、锚定台、舞台、故事工坊、AI 采纳与圆设定都在内。')))
  )
}

function ShortcutsModal({ onClose }) {
  const groups = [
    { title: '全局', items: [['Ctrl / ⌘ + Z', '撤销上一步修改（输入框内保留原生文本撤销）'], ['Ctrl + Shift + Z / Ctrl + Y', '重做'], ['Ctrl / ⌘ + S', '打开本地存档（保存 / 回档）'], ['Ctrl / ⌘ + K', '打开全局检索'], ['? 或 F1', '打开这个快捷键表'], ['Alt + 1…4', '切换页签：灵感库 / 锚定台 / 舞台 / 故事工坊'], ['N', '记录一条新灵感'], ['Esc', '关闭最上层弹窗 / 确认框']] },
    { title: '章节写作', items: [['Ctrl / ⌘ + Enter', '保存当前章节'], ['切换章节 / 页签 / 离开故事工坊', '有未保存修改时会先询问：保存、放弃或继续编辑']] },
    { title: '舞台地图', items: [['滚轮', '以指针为中心缩放地图'], ['拖动空白处', '平移地图'], ['布局编辑', '拖动区域即可保存位置'], ['多选灵感', '点击地图或边栏里的灵感加入 / 移出 AI 共创素材']] },
    { title: '圆设定', items: [['切换方案', '补充说明不为空时会询问：保留 / 清空 / 取消'], ['重新生成 AI 圆场说法', '会先确认清除当前补充说明'], ['和 AI 多轮讨论', '聊完可把落实包带回弹窗确认，不会自动写入']] },
  ]
  return h(Modal, { title: '快捷键与操作约定', subtitle: '输入框里打字时，纯字母 / 数字快捷键不会触发；撤销 / 重做在输入框内保留浏览器原生文本撤销。', icon: 'keyboard', size: 'lg', onClose },
    h('div', { className: 'wl-shortcuts' }, groups.map((g) => h('div', { key: g.title, className: 'wl-shortcut-group' },
      h('div', { className: 'wl-shortcut-title' }, g.title),
      g.items.map(([key, desc]) => h('div', { key, className: 'wl-shortcut-row' }, h('kbd', null, key), h('span', null, desc)))))))
}

function WorldLoomApp() {
  const [store, setStore] = useState(null)
  const [loading, setLoading] = useState(true)
  const [fatal, setFatal] = useState('')
  const [tab,setTabState]=useState(['inspirations','analyze','stage','stories'].includes(loadPrefs().tab)?loadPrefs().tab:loadPrefs().tab==='atlas'?'stage':'inspirations')
  const [stageMode,setStageModeState]=useState('map')
  const [modal, setModal] = useState(null)
  const [toasts, setToasts] = useState([])
  const [confirmCfg, setConfirmCfg] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [stageRequest, setStageRequest] = useState(null)
  const [workshopFocus, setWorkshopFocus] = useState(null)
  const [projectMenu, setProjectMenu] = useState(false)
  const [historyMeta, setHistoryMeta] = useState(null)
  const [saves, setSaves] = useState([])
  const menuRef = useRef(null)
  const importRef = useRef(null)
  const guardRef = useRef(null)
  const tabStateRef = useRef(tab); tabStateRef.current = tab
  const modalRef = useRef(modal); modalRef.current = modal
  const histRef = useRef(historyMeta); histRef.current = historyMeta

  const toast = useCallback((message, kind = 'info') => {
    const id = uid('toast')
    setToasts((list) => [...list.slice(-1), { id, message, kind }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), kind === 'error' ? 6000 : 3200)
  }, [])
  const applyResult = useCallback((res) => {
    if (res && res.state) setStore(res.state)
    if (res && res.history) setHistoryMeta(res.history)
    if (res && res.saves) setSaves(res.saves)
  }, [])
  const askConfirm = useCallback((config) => setConfirmCfg(config), [])
  const openModal = useCallback((type, payload = {}) => {
    if (type==='saves' && guardRef.current?.()) { toast('请先保存当前编辑，再创建存档或回档。','error');return }
    setModal({ type, ...payload })
  }, [toast])
  const closeModal = useCallback(() => setModal(null), [])
  const setStageMode = useCallback((v) => { setStageModeState(v); savePrefs({ stageMode: v }) }, [])
  const setLeaveGuard = useCallback((fn) => { guardRef.current = typeof fn === 'function' ? fn : null }, [])
  const setTab = useCallback((v) => {
    if (v === tabStateRef.current) return
    const proceed = () => { guardRef.current = null; setTabState(v); savePrefs({ tab: v }) }
    const guard = guardRef.current
    const g = guard ? guard() : null
    if (g) {
      askConfirm({ title: g.title || '离开当前页面？', message: g.message || '当前页面还有未保存的修改，离开后这些修改会丢失。', danger: true, confirmLabel: '放弃并离开', cancelLabel: '继续编辑', onConfirm: proceed })
      return
    }
    proceed()
  }, [askConfirm])
  const openInWorkshop = useCallback((kind, id) => { setWorkshopFocus({ kind, id, nonce: Date.now() }); setTab('stories') }, [setTab])
  const refresh = useCallback(async () => {
    setLoading(true); setFatal('')
    try { const res = await api('state.get'); setStore(res.state); setHistoryMeta(res.history || null); setSaves(res.saves || []) } catch (err) { setFatal(err.message || '加载失败') } finally { setLoading(false) }
  }, [])
  useEffect(() => { refresh() }, [refresh])

  const doUndo = useCallback(async () => {
    if (!histRef.current || !histRef.current.canUndo) { toast('没有可以撤回的步骤。', 'info'); return }
    const run = async () => {
      try {
        const res = await api('history.undo'); applyResult(res); setStageRequest(null); setWorkshopFocus(null)
        toast(`已撤回：${res.label}`, 'info')
      } catch (err) { toast(err.message, 'error') }
    }
    const g = guardRef.current ? guardRef.current() : null
    if (g) {
      askConfirm({ title: '撤销前先确认', message: `${g.message || '当前页面有未保存的修改'} 撤销会用历史版本覆盖当前编辑区草稿。`, danger: true, confirmLabel: '撤销并覆盖草稿', cancelLabel: '取消', onConfirm: () => { guardRef.current = null; run() } })
      return
    }
    run()
  }, [applyResult, toast, askConfirm])
  const doRedo = useCallback(async () => {
    if (!histRef.current || !histRef.current.canRedo) { toast('没有可以重做的步骤。', 'info'); return }
    const run = async () => {
      try {
        const res = await api('history.redo'); applyResult(res); setStageRequest(null); setWorkshopFocus(null)
        toast(`已重做：${res.label}`, 'success')
      } catch (err) { toast(err.message, 'error') }
    }
    const g = guardRef.current ? guardRef.current() : null
    if (g) {
      askConfirm({ title: '重做前先确认', message: `${g.message || '当前页面有未保存的修改'} 重做会用历史版本覆盖当前编辑区草稿。`, danger: true, confirmLabel: '重做并覆盖草稿', cancelLabel: '取消', onConfirm: () => { guardRef.current = null; run() } })
      return
    }
    run()
  }, [applyResult, toast, askConfirm])

  useEffect(() => {
    const isTyping = (t) => !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'))
    const onKey = (e) => {
      const mod = e.ctrlKey || e.metaKey
      const key = String(e.key || '').toLowerCase()
      const typing = isTyping(e.target)
      if (mod && key === 'k') {
        e.preventDefault(); e.stopPropagation()
        if (!modalRef.current) openModal('search')
        return
      }
      if (mod && key === 's') {
        e.preventDefault(); e.stopPropagation()
        if (!modalRef.current) openModal('saves')
        return
      }
      if (mod && (key === 'z' || key === 'y') && (!typing || e.target.closest?.('.wl-tl select, .wl-tl input[type=range]'))) {
        if (modalRef.current) return
        e.preventDefault()
        if (key === 'y' || e.shiftKey) doRedo(); else doUndo()
        return
      }
      if (e.altKey && !typing && !modalRef.current && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault()
        const ids = ['inspirations', 'analyze', 'stage', 'stories']; setTab(ids[Number(e.key) - 1])
        return
      }
      if (!mod && !e.altKey && (e.key === '?' || e.key === 'F1') && !typing && !modalRef.current) { e.preventDefault(); openModal('shortcuts'); return }
      if (!mod && !e.altKey && key === 'n' && !typing && !modalRef.current) { e.preventDefault(); openModal('inspiration', {}); return }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openModal, doUndo, doRedo, setTab])
  useEffect(() => {
    if (!projectMenu) return undefined
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setProjectMenu(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [projectMenu])

  const world = store ? (store.worlds.find((w) => w.id === store.activeWorldId) || store.worlds[0] || null) : null
  const worldId = world ? world.id : ''
  const worldUpdated = world ? world.updatedAt : ''
  useEffect(() => {
    if (!worldId) { setAnalysis(null); return undefined }
    let cancelled = false
    api('analyze', { worldId }).then((res) => { if (!cancelled) setAnalysis({ worldId: res.worldId, ...res.analysis }) }).catch(() => {})
    return () => { cancelled = true }
  }, [worldId, worldUpdated])
  const currentAnalysis = analysis && world && analysis.worldId === world.id ? analysis : null

  const allowWorldChange = () => {
    if (!guardRef.current?.()) return true
    setProjectMenu(false)
    toast('当前章节有未保存的修改，请先保存正文、草稿或资料，再管理世界。','error')
    return false
  }
  const switchWorld = async (id) => {
    setProjectMenu(false)
    if (id === world.id || !allowWorldChange()) return
    try { const res = await api('world.setActive', { worldId: id }); applyResult(res); setStageRequest(null); setWorkshopFocus(null); toast('已切换世界', 'info') } catch (err) { toast(err.message, 'error') }
  }
  const exportMd = async () => {
    setProjectMenu(false)
    try { const res = await api('export.markdown', { worldId: world.id }); downloadText(res.filename || '世界观设定.md', res.markdown || '', 'text/markdown;charset=utf-8'); toast('设定集已导出为 Markdown', 'success') } catch (err) { toast(err.message, 'error') }
  }
  const exportPortable=async()=>{
    setProjectMenu(false)
    try{
      const images={}
      for(const id of new Set([world.coverAssetId,...world.inspirations.map(i=>i.imageAssetId)].filter(Boolean))){
        const res=await fetch(assetUrl(id));if(!res.ok)throw Error('图片缺失，无法打包 '+id)
        const blob=await res.blob()
        images[id]=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)})
      }
      downloadText('织境-'+world.title+'.loom.json',JSON.stringify({format:'loom-portable',version:1,world,images}),'application/json;charset=utf-8')
      toast('已导出世界、章节草稿与引用图片。独立存档及聊天记录不随包分享。','success')
    }catch(e){toast(e.message,'error')}
  }
  const exportJson = () => {
    setProjectMenu(false)
    downloadText(`${(world.title || 'world').replace(/[\\/:*?"<>|\s]+/g, '_')}.world-loom.json`, JSON.stringify({ format: 'world-loom-world', version: 2, exportedAt: new Date().toISOString(), world }, null, 2), 'application/json;charset=utf-8')
    toast('工程 JSON 已导出，可用于备份或分享', 'success')
  }
  const importJson = async (file) => {
    setProjectMenu(false)
    if (!file) return
    try {
      const text = await file.text(); let parsed
      try { parsed = JSON.parse(text) } catch { throw new Error('这个文件不是有效的 JSON。') }
      const payload = parsed && parsed.world ? parsed.world : parsed
      if (!payload || typeof payload !== 'object' || !Array.isArray(payload.inspirations)) throw new Error('文件里没有找到织境世界工程（缺少 inspirations 数组）。')
      if(parsed.format==='loom-portable'){
        const map=new Map()
        for(const id of new Set([payload.coverAssetId,...payload.inspirations.map(i=>i.imageAssetId)].filter(Boolean))){
          const url=parsed.images?.[id]
          if(typeof url!=='string')throw Error('图片包不完整')
          map.set(id,(await api('asset.upload',{dataUrl:url})).assetId)
        }
        if(payload.coverAssetId)payload.coverAssetId=map.get(payload.coverAssetId)
        for(const i of payload.inspirations)if(i.imageAssetId)i.imageAssetId=map.get(i.imageAssetId)
      }
      const res = await api('world.import', { world: payload }); applyResult(res); setProjectMenu(false); toast('世界工程已导入为新的世界（旧版工程会自动迁移）', 'success')
    } catch (err) { toast(err.message, 'error') }
  }
  const deleteWorld = () => {
    if (!allowWorldChange()) return
    setProjectMenu(false)
    askConfirm({
      title: `删除世界「${world.title}」？`, message: '这个世界的灵感、地图层级、系列章节、人物、设定与事件都会被永久删除；本地存档不会跟着删除，之后仍可从存档回档到这个世界。建议先导出工程 JSON 备份。', danger: true, confirmLabel: '永久删除这个世界',
      onConfirm: async () => { try { const res = await api('world.delete', { worldId: world.id }); applyResult(res); setStageRequest(null); setWorkshopFocus(null); toast('世界已删除（Ctrl+Z 可撤回）', 'success') } catch (err) { toast(err.message, 'error') } },
    })
  }
  const ctxValue = {
    openLibrary(id,back=false){
      const memory=loomLibraryState(world.id)
      if(id&&(!back||memory.returnId!==id))Object.assign(memory,{returnId:null,picked:id,query:'',type:'all',status:'all',shelf:'all',onlyAnchors:false,mode:'cards',reveal:true})
      setTab('inspirations')
    },
    openMapRecord(kind,id){
      const target={chapter:'chapterId',region:'regionId',route:'routeId',inspiration:'inspirationId',character:'characterId'}[kind]
      if(!target||!id)return
      setStageMode(kind==='character'?'people':'map')
      setStageRequest({[target]:id,focus:true,returnChapter:kind==='chapter'?id:null,nonce:Date.now()})
      setTab('stage')
    },
    state: store, world, analysis: currentAnalysis, loading, toast, confirm: askConfirm, openModal, closeModal, applyResult,
    refresh, setTab, stageMode, setStageMode, stageRequest, setStageRequest, openInWorkshop, workshopFocus, setWorkshopFocus, setLeaveGuard,
    historyMeta, saves, doUndo, doRedo,
  }
  if (!showAppReady(store, loading, fatal)) return h('div', { className: 'wl-panel' }, h('div', { className: 'wl-root' },
    loading && !store ? h(LoadingBlock, { label: '正在打开织境…' }) : null,
    fatal && !store ? h('div', { className: 'wl-page' }, h(EmptyState, { icon: 'alert', title: '织境暂时打不开', desc: fatal, action: h(Btn, { variant: 'primary', icon: 'refresh', onClick: refresh }, '重试') })) : null,
    !loading && !fatal && store && !world ? h(LoadingBlock, { label: '正在准备工作区…' }) : null))

  const pendingConflicts = currentAnalysis ? currentAnalysis.conflicts.filter((c) => !c.resolved && !c.ignored && !c.disposition).length : 0
  const nav = [
    { id: 'inspirations', label: '灵感库', icon: 'inbox', shortcut: 'Alt 1' },
    { id: 'analyze', label: '锚定台', icon: 'anchor', shortcut: 'Alt 2', dot: pendingConflicts > 0, dotTitle: `${pendingConflicts} 处冲突待处理` },
    { id: 'stage', label: '舞台', icon: 'map', shortcut: 'Alt 3' },
    { id: 'stories', label: '故事工坊', icon: 'book', shortcut: 'Alt 4' },
  ]
  let modalNode = null
  if (modal) {
    const key = `${modal.type}:${(modal.item && modal.item.id) || modal.conflictKey || modal.targetSeriesId || modal.chapterId || modal.mode || ''}`
    if(modal.type==='guide')modalNode=h(IdeaGuide,{key,onClose:closeModal})
    else if(modal.type==='gallery')modalNode=h(LoomGallery,{key,onClose:closeModal})
    else if(modal.type==='inspiration') modalNode = h(InspirationModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'series') modalNode = h(SeriesModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'lore') modalNode = h(LoreModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'event') modalNode = h(EventModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'character') modalNode = h(CharacterModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'region') modalNode = h(RegionModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'layer') modalNode = h(LayerModal, { key, item: modal.item, onClose: closeModal })
    else if (modal.type === 'route') modalNode = h(RouteModal, { key, item: modal.item, preset: modal.preset, onClose: closeModal })
    else if (modal.type === 'relation') modalNode = h(RelationModal, { key, relation: modal.relation, fromId: modal.fromId, onClose: closeModal })
    else if (modal.type === 'relations') modalNode = h(RelationsModal, { key, charId: modal.charId, onClose: closeModal })
    else if (modal.type === 'reconcile') modalNode = h(ReconcileModal, { key, conflictKey: modal.conflictKey, initialPlanId: modal.initialPlanId, initialNote: modal.initialNote, extraLore: modal.extraLore, aiSummary: modal.aiSummary, onClose: closeModal })
    else if (modal.type === 'ai') modalNode = h(AiStudioModal, { key, mode: modal.mode, inspirationIds: modal.inspirationIds, conflictKey: modal.conflictKey, targetSeriesId: modal.targetSeriesId, seriesId: modal.seriesId, chapterId: modal.chapterId, onClose: closeModal })
    else if (modal.type === 'review') modalNode = h(ReviewModal, { key, chapterId: modal.chapterId, onClose: closeModal })
    else if (modal.type === 'styles') modalNode = h(StyleRefsModal, { key, onClose: closeModal })
    else if (modal.type === 'icons') modalNode = h(IconLibraryModal, { key, onClose: closeModal })
    else if (modal.type === 'worldSettings') modalNode = h(WorldSettingsModal, { key, onClose: closeModal })
    else if (modal.type === 'healthForm') modalNode = h(HealthFormModal, { key, onClose: closeModal })
    else if (modal.type === 'newWorld') modalNode = h(NewWorldModal, { key, onClose: closeModal })
    else if (modal.type === 'search') modalNode = h(SearchModal, { key, onClose: closeModal })
    else if (modal.type === 'budget') modalNode = h(LoomBudget,{key,onClose:closeModal})
    else if (modal.type === 'lab') modalNode = h(LoomLab,{key,world,onClose:closeModal})
    else if (modal.type === 'connections') modalNode = h(LoomConnections, {key,onClose: closeModal})
    else if (modal.type === 'saves') modalNode = h(SavesModal, { key, onClose: closeModal })
    else if (modal.type === 'shortcuts') modalNode = h(ShortcutsModal, { key, onClose: closeModal })
  }
  const undoTitle = historyMeta && historyMeta.canUndo ? `撤销 (Ctrl+Z)：${historyMeta.undoLabel}` : '撤销 (Ctrl+Z)：没有可撤回的步骤'
  const redoTitle = historyMeta && historyMeta.canRedo ? `重做 (Ctrl+Shift+Z / Ctrl+Y)：${historyMeta.redoLabel}` : '重做 (Ctrl+Shift+Z / Ctrl+Y)：没有可重做的步骤'
  return h(AppContext.Provider, { value: ctxValue },
    h('div', { className: 'wl-panel' },
      h('div', { className: 'wl-root' },
        h('header', { className: 'wl-topbar' },
          h('div', { className: 'wl-brand' },
            h('span', { className: 'wl-brand-mark' }, h(LoomMark, { size: 21 })),
            h('div', { className: 'wl-brand-copy' }, h('span', { className: 'wl-brand-name' }, '织境'), h('span', { className: 'wl-brand-sub' }, 'World Loom'))),
          h('div', { className: 'wl-menu-wrap', ref: menuRef },
            h('button', { type: 'button', className: 'wl-project-btn', onClick: () => setProjectMenu(!projectMenu), 'aria-haspopup': 'menu', 'aria-expanded': projectMenu, title: '切换 / 管理世界 · '+world.title },
              h('span',{className:'wl-world-caption'},'世界'),
              h('span', { className: 'wl-project-name' }, world.title),
              world.isSample ? h('span', { className: 'wl-badge', style: { height: 18, fontSize: 10, padding: '0 5px' } }, '示例') : null,
              h(Icon, { name: 'chevronDown', size: 13 })),
            projectMenu ? h('div', { className: 'wl-menu wl-world-menu', role: 'menu', 'aria-label':'世界管理' },
              h('div', { className: 'wl-menu-label' }, '我的世界 · '+store.worlds.length),
              h('div',{className:'wl-world-list'},
              (store.worlds || []).map((w) => h('button', { key: w.id, title:w.title, type: 'button', role: 'menuitem', className: cls('wl-menu-item', w.id === world.id && 'is-active'), onClick: () => switchWorld(w.id) },
                h('span', { className: 'wl-grow', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, w.title),
                w.id === world.id ? h(Icon, { name: 'check', size: 13 }) : null))),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { if (!allowWorldChange()) return; setProjectMenu(false); openModal('newWorld') } }, h(Icon, { name: 'plus', size: 14 }), '新建世界'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('worldSettings') } }, h(Icon, { name: 'compass', size: 14 }), '世界设置 · 高概念与时间轴'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('icons') } }, h(Icon, { name: 'image', size: 14 }), '图标库 / 生成同风格图标'),
            h('button',{type:'button',role:'menuitem',className:'wl-menu-item',onClick:()=>{setProjectMenu(false);openModal('connections')}},h(Icon,{name:'sparkles',size:14}),'模型与连接'),
            ...[['budget','Token 设置'],['lab','文学实验室']].map(([id,label])=>h('button',{key:id,type:'button',role:'menuitem',className:'wl-menu-item',onClick:()=>{setProjectMenu(false);openModal(id)}},h(Icon,{name:'book',size:14}),label)),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('saves') } }, h(Icon, { name: 'save', size: 14 }), '本地存档与回档 (Ctrl+S)'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', title:undoTitle, disabled:!historyMeta?.canUndo, onClick:()=>{setProjectMenu(false);doUndo()} }, h(Icon,{name:'undo',size:14}),'撤销作品上次保存的操作'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', title:redoTitle, disabled:!historyMeta?.canRedo, onClick:()=>{setProjectMenu(false);doRedo()} }, h(Icon,{name:'redo',size:14}),'重做作品上次撤销的操作'),
              h('button', { type:'button', role:'menuitem', className:'wl-menu-item', onClick:()=>{setProjectMenu(false);openModal('ai',{mode:tab==='stories'?'story':'world'})} }, h(Icon,{name:'sparkles',size:14}),'共创长谈'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => { setProjectMenu(false); openModal('shortcuts') } }, h(Icon, { name: 'keyboard', size: 14 }), '快捷键与操作约定'),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: exportMd }, h(Icon, { name: 'download', size: 14 }), '导出设定集（Markdown）'),
              h('button',{type:'button',role:'menuitem',className:'wl-menu-item',onClick:exportPortable},h(Icon,{name:'download',size:14}),'导出工程包（含引用图片）'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: exportJson }, h(Icon, { name: 'download', size: 14 }), '导出当前世界数据（JSON）'),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item', onClick: () => allowWorldChange() && importRef.current && importRef.current.click() }, h(Icon, { name: 'upload', size: 14 }), '导入世界工程（JSON）'),
              h('div', { className: 'wl-menu-sep' }),
              h('button', { type: 'button', role: 'menuitem', className: 'wl-menu-item is-danger', onClick: deleteWorld }, h(Icon, { name: 'trash', size: 14 }), '删除当前世界')) : null),
          h('nav', { className: 'wl-nav', 'aria-label': '主导航' }, nav.map((n) => h('button', {
            key: n.id, type: 'button', className: cls('wl-nav-btn', tab === n.id && 'is-active'), onClick: () => setTab(n.id), title: `${n.label}（${n.shortcut}）`, 'aria-label': n.label, 'aria-current': tab === n.id ? 'page' : undefined,
          }, h(Icon, { name: n.icon, size: 15 }), h('span', { className: 'wl-nav-label' }, n.label), n.dot ? h('span', { className: 'wl-nav-dot', title: n.dotTitle }) : null))),
          h('div', { className: 'wl-top-right' },
            h('button',{className:'wl-top-search',title:'全局图片库',onClick:()=>openModal('gallery')},h(Icon,{name:'image',size:15}),h('span',null,'图片')),
            h('button',{type:'button',className:'wl-top-search wl-save-entry',title:'本地存档与回档 (Ctrl+S)','aria-label':'本地存档与回档',onClick:()=>openModal('saves')},h(Icon,{name:'save',size:15}),h('span',null,'存档')),
            h('button', { type: 'button', className: 'wl-top-search', onClick: () => openModal('search'), title: '全局搜索（Ctrl/⌘ + K）', 'aria-label':'全局搜索' }, h(Icon, { name: 'search', size: 15 }), h('span', null, '全局搜索'), h('kbd', null, 'Ctrl K')))),
        historyMeta?.writeBlocked ? h('div', { role: 'alert', style: { padding: '10px 18px', background: '#fff1cf', color: '#5b390c', borderBottom: '1px solid #e6cd91', fontWeight: 600 } }, '作品处于只读保护：原文件已保留，未确认保存。请先复制未保存的编辑内容，再检查或恢复存档。', h('span', { style: { display: 'block', fontSize: 12, fontWeight: 400 } }, String(historyMeta.writeBlocked))) : null,
        h('main', { className: cls('wl-main', ['stage','atlas'].includes(tab) && 'is-flush') },
          tab === 'inspirations' ? h(InspirationsPage, { key: world.id }) : null,
          tab === 'analyze' ? h(AnalyzePage, { key: world.id }) : null,
          tab === 'stage' ? h(StagePage, { key: world.id }) : null,
          tab === 'stories' ? h(StoryWorkshopPage, { key: world.id }) : null),
        h('input', { ref: importRef, type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onChange: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) importJson(f) } }),
        h('style',null,LOOM_PAGES_CSS),modalNode,
        h(ConfirmModal, { config: confirmCfg, onClose: () => setConfirmCfg(null) }),
        h(ToastStack, { toasts, onDismiss: (id) => setToasts((list) => list.filter((t) => t.id !== id)) }))))
}

function showAppReady(store, loading, fatal) { return !(loading && !store) && !(fatal && !store) && !(!loading && !fatal && store && !store.worlds?.length) }

/* ---- 08b-pages.js ---- */
const LOOM_PAGES_CSS=`
.wl-root .wl-main>.loom-library{height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding:12px 18px 14px;background:#fbfaf6}
.wl-root .loom-library .wl-lib-header{padding:0 0 10px;flex:none;align-items:center}
.wl-root .loom-library .wl-lib-header h2{margin:0;font:600 22px/1.4 SimSun,serif}
.wl-root .wl-lib.loom-library .wl-lib-shell{flex:1;min-height:0;position:relative;grid-template-rows:minmax(0,1fr);grid-template-columns:clamp(168px,15cqw,236px) minmax(0,1fr);gap:16px;padding-top:12px}
.wl-root .wl-lib.loom-library.lib-fold .wl-lib-shell{grid-template-columns:minmax(0,1fr)}
.wl-root .loom-library.lib-fold .wl-lib-rail{display:none}
.loom-library .wl-lib-rail,.loom-library .loom-scroll,.wl-root .loom-library .paper-detail{overflow:auto;overscroll-behavior:contain;min-height:0;scrollbar-width:thin;scrollbar-color:#bbc8bc transparent}
.wl-root .loom-library .wl-lib-rail{background:#f3f2ea;padding:14px 9px;border:1px solid #eae7db;border-radius:10px}
.wl-root .loom-library .wl-lib-shelves{display:flex;flex-flow:column nowrap;gap:4px}
.wl-root .loom-library .wl-lib-shelves button{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:36px;font-size:14px;overflow-wrap:anywhere}
.loom-library .wl-lib-shelves button small{font-variant-numeric:tabular-nums;opacity:.75}
.loom-library .wl-lib-rail>small{display:block;padding:4px;color:#68736b;line-height:1.7}
.wl-root .loom-library .wl-lib-content{display:flex;flex-direction:column;min-height:0;gap:9px}
.wl-root .loom-library .wl-lib-content>:not(.loom-scroll){margin:0;flex:none}
.loom-library .loom-scroll{flex:1;padding:2px 6px 12px 1px;scrollbar-gutter:stable}
.wl-root .loom-library .wl-lib-layout.is-cards{grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--card-width)),1fr))}
.wl-root .loom-library .is-images{columns:var(--card-width);column-gap:14px}
.wl-root .loom-library .wl-lib-item{cursor:pointer;transition:border-color .15s;background:#fffefb;overflow-wrap:anywhere}
.wl-root .loom-library .wl-lib-item:hover{border-color:#719386}
.wl-root .loom-library .paper-selected{border-color:#265f52;box-shadow:inset 0 0 0 1px #265f52;background:#f1f7f1}
.loom-library .is-cards .wl-lib-item{display:flex;flex-direction:column;min-height:180px;}
.loom-library .is-cards .wl-lib-item-body{display:flex;flex:1;flex-direction:column}
.wl-root .loom-library .is-cards .wl-lib-snippet{font:15px/1.85 SimSun,serif;-webkit-line-clamp:4;color:#4e554f}
.loom-library .is-cards .wl-lib-item-foot{margin-top:auto}
.loom-library .wl-lib-meta{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.loom-library .wl-lib-related{white-space:nowrap}
.wl-root .loom-library .is-cards .wl-lib-cover img{height:128px;object-fit:cover}
.wl-root .loom-library .is-cards .wl-lib-cover+.wl-lib-item-body .wl-lib-snippet{display:none}
.loom-library .wl-lib-open{font-family:SimSun,serif;font-size:17px}
.wl-root .loom-library .paper-detail{position:absolute;display:block;inset:12px 0 0 auto;width:min(350px,94%);max-height:100%;height:calc(100% - 12px);z-index:6;box-shadow:-6px 5px 20px #303b3115;background:#fffef9}
.loom-library .paper-detail>.wl-row:first-child{position:sticky;top:-16px;background:#fffef9;padding:10px 0;z-index:1}
.loom-library .paper-detail>small{display:block;margin:8px 0}
.wl-root .loom-library .wl-lib-results{align-items:center;gap:6px;flex-wrap:wrap}
.loom-library .wl-lib-results .wl-select{width:auto}
.wl-root .wl-stage-wide .wl-stage-map{width:100%}
@container wl-main (min-width:1200px){
 .wl-root .wl-lib.loom-library.lib-picked .wl-lib-shell{grid-template-columns:clamp(168px,15cqw,236px) minmax(0,1fr) clamp(260px,22cqw,370px)}
 .wl-root .wl-lib.loom-library.lib-picked.lib-fold .wl-lib-shell{grid-template-columns:minmax(0,1fr) clamp(260px,22cqw,370px)}
 .wl-root .loom-library .paper-detail{position:relative;inset:auto;width:auto;height:100%;box-shadow:none}
}
@container wl-main (max-width:799px){
 .wl-root .wl-lib.loom-library .wl-lib-shell{grid-template-columns:minmax(0,1fr)}
 .wl-root .loom-library .wl-lib-rail{position:absolute;inset:12px auto 0 0;width:220px;z-index:8;box-shadow:5px 4px 18px #3332}
 .wl-root .wl-main>.loom-library{padding:8px}
 .wl-root .loom-library .wl-lib-header,.wl-root .loom-library .wl-lib-tools{flex-wrap:wrap;gap:4px}
 .loom-library .wl-lib-actions{flex-wrap:wrap}
 .wl-root .loom-rail-switch{display:none}
}

@keyframes loom-flash{from{box-shadow:inset 0 0 0 2px #427d68;background:#deecdf}to{box-shadow:none}}
.loom-back{animation:loom-flash 2.2s}
.wl-root .loom-anchor .wl-hc-card{border-radius:10px;padding:17px 24px;background:#f1f4ec;border-left:3px solid #295c50}
.wl-root .loom-anchor .wl-hc-quote{max-width:54em;font-size:clamp(18px,1.5cqw,24px);line-height:1.65}
.loom-unused{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.loom-unused article{background:#fffdf8;border:1px solid #e1e1d6;border-radius:10px;padding:16px;overflow-wrap:anywhere}
.loom-unused p{font:16px/1.7 SimSun,serif}
.loom-unused small{color:#557567}
.loom-unused .wl-row{margin-top:12px;flex-wrap:wrap}
.wl-root .ink-workshop-shell .loom-desk{position:relative;grid-template-columns:min(var(--nav),24cqw) minmax(0,1fr);height:var(--ink-desktop-height);min-height:0}
.wl-root .ink-workshop-shell .loom-desk.no-nav,.wl-root .ink-workshop-shell .loom-desk.narrow{grid-template-columns:minmax(0,1fr)}
.wl-root .loom-desk .ink-desk:not(.is-focused) .wl-ch-editor-body{grid-template-columns:minmax(0,1fr) min(var(--rail),32cqw)}
.wl-root .loom-desk .ink-paper-scroll{position:relative;min-height:0;overflow:auto;padding:clamp(18px,2cqw,36px) clamp(18px,3.4cqw,64px)}
.wl-root .loom-desk .ink-paper-scroll>*{max-width:var(--measure);margin-inline:auto}
.wl-root .loom-desk .ink-paper-scroll .wl-ch-content,.wl-root .loom-desk .ink-paper-scroll .wl-ch-title-input{display:block;max-width:var(--measure);margin-inline:auto}
.loom-selection{position:sticky;float:right;top:0;height:30px;margin-bottom:-30px;z-index:2;padding:6px 12px;color:white;background:#285d50;border:none;border-radius:7px;cursor:pointer}
.loom-manuscript-more{position:relative}
.loom-manuscript-more summary{cursor:pointer;padding:5px}
.loom-manuscript-more>div{position:absolute;right:0;top:100%;z-index:12;width:220px;padding:12px;background:white;box-shadow:0 6px 20px #132c231c;border:1px solid #deddd2;border-radius:9px}
.loom-manuscript-more input{width:100%}
.wl-root .loom-desk .ink-manuscript-bar{overflow:visible;position:relative;z-index:3}
.wl-root .loom-desk.narrow .wl-story-nav,.wl-root .loom-desk.narrow.drawer .wl-ch-meta:not([hidden]){position:absolute;inset:0 auto 0 0;width:min(350px,96%);background:#fafaf5;display:flex;flex-direction:column;overflow:auto;height:100%;max-height:100%;z-index:9;box-shadow:0 4px 20px #19251826}
.wl-root .loom-desk.narrow.drawer .wl-ch-meta:not([hidden]){inset:0 0 0 auto}
.wl-root .loom-desk.narrow:not(.drawer) .wl-ch-meta{display:none}
.wl-root .loom-desk.narrow .ink-desk .wl-ch-editor-body{display:flex;flex-direction:column;height:100%}
.wl-root .loom-desk.narrow .ink-desk .wl-ch-main{height:100%;min-height:0}
.wl-root .loom-desk.narrow .ink-sidebar-co:not([hidden]),.wl-root .loom-desk.narrow .ink-sidebar-document-scroll:not([hidden]),.wl-root .loom-desk.narrow .ink-assistant-scroll{min-height:0;flex:1;overflow:auto}
@container wl-main (max-width:900px){
 .wl-root .wl-stage-bar{overflow:auto;flex-wrap:nowrap}
 .wl-root .wl-stage-bar>*{flex-shrink:0}
 .wl-root .ink-workshop-top{flex-wrap:wrap}
 .wl-root .ink-workshop-top .wl-page-actions{flex-wrap:wrap}
}

.wl-root.loom-map-expanded{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none;z-index:2147483000;background:#fcfbf6}
.wl-root.loom-map-expanded>.wl-topbar,.wl-root.loom-map-expanded>.wl-top{display:none}
.loom-north{position:absolute;top:14px;right:12px;width:56px;height:64px;color:#456358;opacity:.7;pointer-events:none;z-index:5}
.wl-stage-canvas .wl-layer-tabs{max-width:calc(100% - 100px)}
.wl-stage-canvas .wl-detail{right:78px;max-width:calc(100% - 96px)}
.loom-map-tools,.loom-pick-list{position:absolute;background:#fffefaf7;box-shadow:0 3px 15px #1d33251c;border:1px solid #d6dbd1;border-radius:10px;display:flex;gap:3px;padding:4px}
.loom-map-tools{top:60px;left:12px;z-index:6;align-items:center;flex-wrap:wrap;max-width:calc(100% - 100px)}
.loom-map-tools small{padding:0 8px;color:#52675c}
.loom-map-tools button,.loom-pick-list button{border:none;background:transparent;color:#324b40;border-radius:6px;padding:6px 11px;cursor:pointer;text-align:left}
.loom-map-tools button[aria-pressed=true]{background:#21584e;color:white}
.loom-pick-list{z-index:11;flex-direction:column;width:min(250px,85%);max-height:min(240px,90%);overflow:auto;left:clamp(4px,var(--px),max(4px,100% - 258px))!important;top:clamp(4px,var(--py),max(4px,100% - 245px))!important}
.loom-pick-list .wl-row{justify-content:space-between;padding-left:10px}
.loom-pick-list button:hover{background:#edf3ec}
.loom-pick-list small{display:block;color:#65756c;margin-top:4px}
@container wl-main (max-width:900px){.loom-map-tools small{display:none}}
`

/* ---- 09-main.js ---- */
/* Client entry: slots registration, style injection, and a crash boundary. */

class WorldLoomBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { try { console.error('[world-loom] UI error:', error) } catch {} }
  render() {
    if (this.state.error) {
      return h('div', { className: 'wl-panel' },
        h('div', { className: 'wl-root' },
          h('div', { className: 'wl-page' },
            h(EmptyState, {
              icon: 'alert', title: '织境界面遇到了一个错误',
              desc: `你的数据已经保存在本地，没有丢失。可以先点「重试」；如果仍然出现，请刷新页面。错误信息：${String(this.state.error && this.state.error.message || this.state.error)}`,
              action: h(Btn, { variant: 'primary', icon: 'refresh', onClick: () => this.setState({ error: null }) }, '重试'),
            }))))
    }
    return this.props.children
  }
}

function WorldLoomPanel() {
  return h(WorldLoomBoundary, null, h(WorldLoomApp, null))
}

function WorldLoomSidebarIcon({ size = 16 }) {
  return h('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
  },
    h('path', { d: 'M3.5 15c3.2-5.2 6 5 9.2 0s5 2.2 7.8-2' }),
    h('path', { d: 'M3.5 9.2c3.2-5.2 6 5 9.2 0s5 2.2 7.8-2', opacity: 0.45 }),
    h('circle', { cx: 12, cy: 4.8, r: 1.5, fill: 'currentColor', stroke: 'none' }),
    h('path', { d: 'M12 7.6v11.2' }),
    h('path', { d: 'M8.2 19.2h7.6' }))
}

return {
  inject: ['slots'],
  apply(ctx) {
    ctx.effect(() => {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'world-loom'
      tag.dataset.pluginCss = 'world-loom/app'
      tag.textContent = WL_CSS
      document.head.appendChild(tag)
      return () => { try { tag.remove() } catch {} }
    }, 'world-loom: styles')
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'world-loom' }, WorldLoomPanel))
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist', id: 'world-loom', order: 2, label: '织境',
    }, (owner = {}) => h(WorldLoomSidebarIcon, { size: owner.size || 16 })))
  },
}

  },
});
