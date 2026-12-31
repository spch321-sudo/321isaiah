/* 321聖經講義 · 記在心裡（mem321.js，以賽亞書）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["耶和華邀請百姓怎麼做？",18,18], cloze: ["彼此辯論","雪白"],
       keys: [["辯","耶和華邀請百姓來，把事情當面說清楚","1:18"],["潔","要洗濯、自潔，學習行善，尋求公平","1:16–17"],["城","忠信的城變為妓女，終必稱為公義之城","1:21–26"]],
       pic: "一座城門口，兩個人面對面坐下談話；桌上放著一塊紅布，慢慢變成雪白；旁邊有孤兒和寡婦被扶起來。" },
  2: { ask: ["刀槍要打成甚麼？",4,4], cloze: ["犂頭","鐮刀"],
       keys: [["山","末後耶和華殿的山堅立，萬民都流歸這山","2:2–3"],["犁","刀打成犂頭，槍打成鐮刀，不再學習戰事","2:4"],["光","雅各家啊，來吧！我們在耶和華的光明中行走","2:5"]],
       pic: "一座高山上有殿，各國的人從四面八方走上來；山腳下，有人把刀放進爐裡，打成犂頭。" },
  3: { ask: ["對義人要怎樣說？",10,10], cloze: ["享福樂","果子"],
       keys: [["除","主從耶路撒冷除掉眾人所倚靠的","3:1–3"],["亂","孩童作首領，百姓彼此欺壓","3:4–7"],["果","義人與惡人，都吃自己行為所結的果子","3:10–11"]],
       pic: "一張被抽走桌腳的大桌子，桌上的糧和水傾倒；旁邊有兩棵樹，一棵結出果子，一棵只有空枝。" },
  4: { ask: ["在錫安全山之上，白日有甚麼？夜裡有甚麼？",5,5], cloze: ["華美尊榮","逃脫的人"],
       keys: [["苗","耶和華發生的苗必華美尊榮","4:2"],["潔","主洗去污穢，剩下的必稱為聖","4:3–4"],["蔭","錫安之上有遮蔽，作蔭涼，也作藏身之處","4:5–6"]],
       pic: "一棵嫩綠的小苗從土裡長出來；山上有一片雲罩著，白天像傘，夜裡有火光，下面的人安然坐著。" },
  5: { ask: ["葡萄園就是誰？他指望的是甚麼？",7,7], cloze: ["公平","公義"],
       keys: [["園","主人為葡萄園做了一切該做的","5:1–4"],["野","指望結好葡萄，反倒結了野葡萄","5:2–7"],["禍","六次「禍哉」，指出具體的惡行","5:8–23"]],
       pic: "一座山岡上的葡萄園，有籬笆、有樓、有壓酒池；藤上掛的卻是小小酸澀的野葡萄，主人站在園外，神情憂傷。" },
  6: { ask: ["主問：我可以差遣誰呢？以賽亞怎麼回答？",8,8], cloze: ["差遣誰","請差遣我"],
       keys: [["見","我見主坐在高高的寶座上，撒拉弗呼喊聖哉","6:1–4"],["潔","紅炭沾口，罪孽除掉，罪惡赦免","6:5–7"],["差","我在這裡，請差遣我","6:8"]],
       pic: "一座煙雲滿了的殿，高高的寶座，六個翅膀的天使手持紅炭飛下；底下一個人舉起手說：我在這裡。" },
  7: { ask: ["主自己要給甚麼兆頭？",14,14], cloze: ["兆頭","以馬內利"],
       keys: [["懼","王和百姓的心跳動，像林中的樹被風吹動","7:1–2"],["信","你們若是不信，定然不得立穩","7:9"],["兆","童女懷孕生子，給他起名叫以馬內利","7:14"]],
       pic: "風中搖晃的樹林，一個王站在水溝頭發抖；他面前有一位先知，手指著天上，說：神與我們同在的兆頭。" },
  8: { ask: ["以賽亞說他要怎樣對待掩面的耶和華？",17,17], cloze: ["等候","仰望"],
       keys: [["怕","不怕這百姓所怕的，要尊耶和華為聖","8:12–13"],["石","主向以色列兩家作絆腳的石頭","8:14–15"],["候","我要等候那掩面的耶和華，也仰望他","8:17"]],
       pic: "一條路上橫著一塊大石頭，有人絆倒，有人在石頭後面的聖所裡安坐；遠處一個人站著，抬頭望向天空。" },
  9: { ask: ["有一嬰孩為我們而生，他的名稱為甚麼？",6,6], cloze: ["嬰孩","肩頭上","和平的君"],
       keys: [["光","在黑暗中行走的百姓看見了大光","9:1–2"],["嬰","有一嬰孩為我們而生；有一子賜給我們","9:6"],["君","他的政權與平安必加增無窮，直到永遠","9:7"]],
       pic: "一片黑夜的田野，遠處升起一道大光；光裡有一個嬰孩被抱在懷中，肩上披著一件小小的王袍。" },
  10: { ask: ["所剩下的必歸回誰？",21,21], cloze: ["雅各家","全能的神"],
       keys: [["棍","亞述是神怒氣的棍，手中拿神惱恨的杖","10:5–6"],["誇","亞述自誇是自己的能力與智慧，神要罰他自大","10:12–15"],["歸","所剩下的必歸回全能的神","10:20–22"]],
       pic: "一個人手握一根粗木棍，棍上刻著「亞述」；握棍的手卻是另一隻更大的手，棍子仰頭自誇，後面站著那位真正的主人。" },
  11: { ask: ["認識耶和華的知識要怎樣充滿遍地？",9,9], cloze: ["耶西的本","枝子"],
       keys: [["枝","從耶西的本發一條，從他根生的枝子結果實","11:1"],["靈","耶和華的靈住在他身上，他以公義審判","11:2–5"],["平","豺狼與羊羔同居，認識耶和華的知識充滿遍地","11:6–9"]],
       pic: "一棵被砍剩的樹墩上，長出一枝嫩綠的新芽；旁邊狼與羊羔並排躺臥，一個小孩牽著獅子。" },
  12: { ask: ["你們必從哪裡歡然取水？",3,3], cloze: ["救恩的泉源","歡然取水"],
       keys: [["謝","你的怒氣已轉消，你又安慰了我，我要稱謝你","12:1"],["救","神是我的拯救，我要倚靠他，並不懼怕","12:2"],["泉","從救恩的泉源歡然取水，揚聲歡呼","12:3–6"]],
       pic: "一口深深的井，井水清涼，人們提著水桶排隊；每個人打上來水，都抬頭唱歌。" },
  13: { ask: ["巴比倫要像哪兩座城一樣被傾覆？",19,19], cloze: ["矜誇的華美","所多瑪"],
       keys: [["日","耶和華的日子臨近，好像毀滅從全能者來到","13:6–9"],["傲","神要使驕傲人的狂妄止息，制伏強暴人的狂傲","13:11"],["荒","巴比倫必像所多瑪、蛾摩拉，其內永無人煙","13:19–22"]],
       pic: "一座華美的大城，城牆上掛著金色的旗，旗下的城門卻長滿野草，只有野獸在空屋裡走動。" },
  14: { ask: ["萬軍之耶和華既然定意，誰能廢棄呢？",27,27], cloze: ["誰能廢棄","誰能轉回"],
       keys: [["憐","耶和華要憐恤雅各，必再揀選以色列","14:1–3"],["墜","要升到天上的，必墜落到極深之處","14:12–15"],["定","耶和華所定的旨意，誰能廢棄","14:24–27"]],
       pic: "一顆明亮的星從天上墜落，往下沉；地上的人抬頭看，說：你也成了我們的樣子嗎？遠處一隻大手穩穩地伸出來。" },
  15: { ask: ["先知說：我心為誰悲哀？",5,5], cloze: ["悲哀","貴冑"],
       keys: [["夜","一夜之間，摩押的城變為荒廢","15:1"],["哭","頭上光禿，腰束麻布，哀聲遍聞四境","15:2–8"],["憂","我心為摩押悲哀","15:5"]],
       pic: "夜裡一座城的燈一盞一盞熄滅；天亮後，城外路上有人披著麻布，邊走邊哭，一個人站在遠處，手按著胸口。" },
  16: { ask: ["寶座因甚麼堅立？誰坐在其上？",5,5], cloze: ["慈愛堅立","速行公義"],
       keys: [["避","求你隱藏被趕散的人，不可顯露逃民","16:3–4"],["驕","摩押人極其驕傲，他誇大的話是虛空的","16:6"],["座","寶座因慈愛堅立，尋求公平，速行公義","16:5"]],
       pic: "一座帳幕裡放著一張寶座，座前有一位誠實的人坐著；帳幕外，逃難的人一個一個被請進來坐下。" },
  17: { ask: ["百姓為甚麼栽上異樣的栽子？",10,10], cloze: ["忘記","磐石"],
       keys: [["忘","忘記救你的神，不記念你能力的磐石","17:10"],["仰","人必仰望造他們的主，重看以色列的聖者","17:7–8"],["風","多民像海浪，神一斥責，如風前的糠","17:12–14"]],
       pic: "一塊大磐石立在田中，人們在田裡栽種新的樹秧；其中一個人回過頭，望著石頭，似乎想起甚麼。" },
  18: { ask: ["耶和華說：我要怎樣？",4,4], cloze: ["安靜","居所"],
       keys: [["靜","耶和華說：我要安靜","18:4"],["觀","在我的居所觀看，如日光中的清熱","18:4"],["禮","那民必將禮物奉給萬軍之耶和華","18:7"]],
       pic: "一座靜靜的居所，窗邊坐著一位在看的主；遠方有船在水上奔忙，船上的人最後捧著禮物來到山前。" },
  19: { ask: ["神怎樣稱呼埃及、亞述、以色列？",25,25], cloze: ["我的百姓","我手的工作","我的產業"],
       keys: [["壇","在埃及地中必有為耶和華築的一座壇","19:19–22"],["路","有一條大道從埃及通亞述，兩國一同敬拜耶和華","19:23"],["福","埃及、亞述、以色列，都有福了","19:24–25"]],
       pic: "一條長長的大道，一頭是埃及，一頭是亞述，路中間擺著一座小小的祭壇；三個國家的人坐在壇邊同桌。" },
  20: { ask: ["以賽亞露身赤腳行走多久？",3,3], cloze: ["露身赤腳","預兆奇蹟"],
       keys: [["脫","解掉腰間的麻布，脫下腳上的鞋，露身赤腳","20:2"],["預","三年的行走，作為關乎埃及和古實的預兆奇蹟","20:3–4"],["靠","所仰望的古實，所誇耀的埃及，都靠不住","20:5–6"]],
       pic: "一個人沒穿外衣，腳上沒有鞋，在街上安靜地走；人們站在路邊，一個個低頭，若有所思。" },
  21: { ask: ["守望的怎樣回答「夜裡如何」？",12,12], cloze: ["早晨將到","黑夜也來"],
       keys: [["守","主吩咐設立守望的，使他述說所看見的","21:6–8"],["倒","守望的宣告：巴比倫傾倒了","21:9"],["問","守望的啊，夜裡如何？早晨將到，黑夜也來","21:11–12"]],
       pic: "一座高高的望樓，守望的人站在上面，一邊是清晨的亮光，一邊是夜晚的黑暗；樓下有人抬頭問：夜裡如何？" },
  22: { ask: ["神把甚麼放在他肩頭上？",22,22], cloze: ["鑰匙","無人能關"],
       keys: [["谷","異象谷的人只顧自己的預備，不仰望主","22:1–14"],["鑰","神將大衛家的鑰匙放在以利亞敬肩頭上","22:20–22"],["釘","釘在堅固處的釘子也會壓斜，只有神最可靠","22:23–25"]],
       pic: "一個山谷裡的城，人們忙著築牆、挖池；一位僕人站在高處，肩頭上放著一把大鑰匙，門在他面前開了。" },
  23: { ask: ["泰爾的貨財和利息要歸誰為聖？",18,18], cloze: ["貨財和利息","歸耶和華為聖"],
       keys: [["商","泰爾本是賜冠冕的，商家是王子","23:8"],["定","這遭遇是萬軍之耶和華所定的，為要污辱高傲的榮耀","23:9"],["聖","她的貨財和利息要歸耶和華為聖","23:18"]],
       pic: "一座海邊大碼頭，滿是貨船和金銀；後來碼頭安靜下來，一位商人把一袋貨財交到一群餓著的人手中。" },
  24: { ask: ["地被居民污穢，是因為他們做了甚麼？",5,5], cloze: ["錫安山","作王"],
       keys: [["空","耶和華使地空虛，變為荒涼","24:1–3"],["約","居民犯了律法，廢了律例，背了永約","24:5"],["王","萬軍之耶和華必在錫安山作王，在敬畏他的長老面前有榮耀","24:23"]],
       pic: "一片空蕩蕩的大地，田園荒廢；遠處有一座山，山上亮著一道光，一些人站在山腳，抬頭歌唱。" },
  25: { ask: ["主耶和華必擦去甚麼？",8,8], cloze: ["吞滅死亡","眼淚"],
       keys: [["讚","我要尊崇你，稱讚你的名，因你行過奇妙的事","25:1"],["宴","萬軍之耶和華在這山上為萬民設擺筵席","25:6–7"],["淚","主耶和華必擦去各人臉上的眼淚","25:8–9"]],
       pic: "一座山上擺開長長的筵席，各國的人圍坐；一隻大手輕輕擦去一位老人臉上的眼淚。" },
  26: { ask: ["堅心倚賴耶和華的，他必保守他怎樣？",3,3], cloze: ["堅心倚賴","十分平安"],
       keys: [["城","耶和華要將救恩定為城牆，為外郭","26:1–2"],["平","堅心倚賴的，必得保守，十分平安","26:3"],["磐","你們當倚靠耶和華直到永遠，他是永久的磐石","26:4"]],
       pic: "一座以救恩為城牆的城，城門敞開；一個人坐在大磐石旁，手放在石頭上，臉上很平靜。" },
  27: { ask: ["耶和華說，將來雅各、以色列要怎樣？",6,6], cloze: ["扎根","發芽開花","果實"],
       keys: [["守","耶和華看守葡萄園，時刻澆灌，晝夜看守","27:2–5"],["赦","雅各的罪孽得赦免，偶像不再立起","27:9"],["集","耶和華把人一一收集，在耶路撒冷聖山敬拜他","27:12–13"]],
       pic: "一座葡萄園，一位看守的人拿著水壺，時刻澆灌；藤上新枝發芽開花，一直長到園外。" },
  28: { ask: ["主耶和華在錫安放一塊甚麼石頭？信靠的人怎樣？",16,16], cloze: ["試驗過的石頭","房角石","不著急"],
       keys: [["冠","以法蓮高傲的酒徒，所誇的冠冕必被踏在腳下","28:1–4"],["石","在錫安放一塊試驗過的石頭，信靠的人必不著急","28:16"],["準","以公平為準繩，以公義為線鉈","28:17"]],
       pic: "一座大房子，地基角落放著一塊厚實的石頭；旁邊有人用鉛垂線量牆，一個年輕人安心站在石頭上。" },
  29: { ask: ["主說這百姓怎樣親近他？",13,13], cloze: ["嘴唇","心卻遠離我"],
       keys: [["唇","這百姓用嘴唇尊敬我，心卻遠離我","29:13"],["書","默示看如封住的書卷，後來聾子聽見，瞎子看見","29:11–18"],["器","被製作的豈可說製作者沒有聰明","29:16"]],
       pic: "一個人雙手合十、嘴唇念念有詞，眼睛卻望向別處；他旁邊有一位窯匠，手裡捏著一團泥。" },
  30: { ask: ["得救在乎甚麼？得力在乎甚麼？",15,15], cloze: ["歸回安息","平靜安穩"],
       keys: [["靠","靠法老的力量，投在埃及的蔭下，只會羞辱","30:1–7"],["息","得救在乎歸回安息，得力在乎平靜安穩","30:15"],["聲","你必聽見後邊有聲音說：這是正路","30:18–21"]],
       pic: "一條岔路口，有人騎著快馬往前衝；旁邊一個人靜靜坐著，耳朵微微側向後方，聽見一個溫和的聲音。" },
  31: { ask: ["雀鳥怎樣搧翅覆雛，耶和華也要怎樣？",5,5], cloze: ["仗賴馬匹","仰望以色列的聖者"],
       keys: [["馬","禍哉！下埃及求幫助，仗賴馬匹和車輛","31:1"],["人","埃及人不過是人，並不是神；馬不過是血肉","31:3"],["雀","耶和華像雀鳥搧翅覆雛，保護耶路撒冷","31:5"]],
       pic: "一邊是排得整齊的馬匹與戰車，另一邊是一隻大鳥張開翅膀，下面躲著一群小鳥，安安靜靜。" },
  32: { ask: ["公義的果效必是甚麼？",17,17], cloze: ["平安","平穩"],
       keys: [["王","必有一王憑公義行政，有首領藉公平掌權","32:1"],["隱","必有一人像避風所，像河流，像大磐石的影子","32:2"],["義","聖靈澆灌，公義的果效必是平安","32:15–17"]],
       pic: "曠野裡突然有了水流，一旁長出樹林；一個人坐在大磐石的影子裡，風雨在石頭外面過去，他安然歇息。" },
  33: { ask: ["耶和華是我們的甚麼？",22,22], cloze: ["設律法","我們的王"],
       keys: [["等","求你施恩，我們等候你，每早晨作我們的膀臂","33:2"],["安","以敬畏耶和華為至寶，一生一世得安穩","33:5–6"],["王","耶和華是審判我們的，設律法的，我們的王","33:22"]],
       pic: "清晨的城門打開，一位百姓向天舉手；天上有一隻大手伸下來，手上有審判的天平、律法的書卷和一頂王冠。" },
  34: { ask: ["神吩咐百姓要怎樣對待耶和華的書？",16,16], cloze: ["查考宣讀","無一缺少"],
       keys: [["聽","列國眾民當近前來聽","34:1"],["刀","耶和華的刀臨到以東，施行審判","34:5–8"],["書","你們要查考宣讀耶和華的書","34:16"]],
       pic: "一捲打開的書卷放在桌上，四周坐著各國的人，有人在用手指著字，大聲讀出來。" },
  35: { ask: ["那條大道稱為甚麼？",8,8], cloze: ["救贖的民","歌唱","永樂"],
       keys: [["花","曠野和乾旱之地必然歡喜，像玫瑰開花","35:1–2"],["路","必有一條大道，稱為聖路，專為贖民行走","35:8–9"],["歌","耶和華救贖的民歌唱來到錫安","35:10"]],
       pic: "一片乾渴的沙漠，中間開了花、湧出水；一條大路穿過去，路上的人邊走邊唱，有人跳躍像鹿。" },
  36: { ask: ["百姓怎樣回應拉伯沙基？",21,21], cloze: ["亞述大王","可仗賴"],
       keys: [["倚","你所倚靠的有甚麼可仗賴的呢？","36:4–6"],["嚇","拉伯沙基用猶大言語大聲喊叫，要百姓放棄信靠","36:13–20"],["默","百姓靜默不言，並不回答一句","36:21"]],
       pic: "城牆上站著許多百姓，牆外一個人大聲喊話；城上的人閉著嘴，沒有人回答，只有風吹過。" },
  37: { ask: ["希西家接過書信，看完了，怎樣做？",14,14], cloze: ["耶和華的殿","展開"],
       keys: [["殿","希西家接過書信，上耶和華的殿，把書信在耶和華面前展開","37:14"],["禱","惟有你是天下萬國的神，求你救我們","37:15–20"],["救","耶和華的使者在亞述營中殺了十八萬五千人","37:36"]],
       pic: "一位王走進殿裡，雙手把一封書信平平展開，放在神面前，然後低頭禱告。" },
  38: { ask: ["神說：我聽見了你的甚麼？看見了你的甚麼？",5,5], cloze: ["禱告","眼淚","十五年"],
       keys: [["病","希西家病得要死，聽見你必死不能活了","38:1"],["淚","神聽見了禱告，看見了眼淚，加增十五年壽數","38:2–5"],["歌","耶和華肯救我，我們要一生一世唱我的詩歌","38:19–20"]],
       pic: "病床上的人轉臉朝向牆壁，眼淚流下；窗外一道日影慢慢往後退，牆上寫著一首未完的詩。" },
  39: { ask: ["以賽亞說，凡家裡所有的要被擄到哪裡去？",6,6], cloze: ["列祖積蓄","巴比倫"],
       keys: [["喜","巴比倫使者來，希西家喜歡見他們","39:1–2"],["示","寶庫武庫一切財寶，沒有一樣不給使者看","39:2–4"],["安","只想著自己的年日中必有太平和穩固","39:8"]],
       pic: "一位王打開寶庫的大門，使者站在門口，眼睛發亮；遠處一個先知站著，神情凝重。" },
  40: { ask: ["等候耶和華的，必怎樣？",31,31], cloze: ["重新得力","展翅上騰"],
       keys: [["慰","你們要安慰，安慰我的百姓","40:1–2"],["備","在曠野預備耶和華的路","40:3–5"],["翅","等候耶和華的必重新得力，如鷹展翅上騰","40:28–31"]],
       pic: "一隻大鷹展開翅膀，乘著風在高空中滑翔；底下一條修平的大路，延伸到遠方。" },
  41: { ask: ["神說：不要害怕，因為甚麼？",10,10], cloze: ["不要害怕","右手"],
       keys: [["同","不要害怕，因為我與你同在","41:10"],["扶","我必用我公義的右手扶持你","41:10"],["助","耶和華說：我必幫助你，你的救贖主是以色列的聖者","41:13–14"]],
       pic: "一個小孩的手被一隻大手穩穩握住，前面的路上有風浪；他抬頭看著大手的主人，笑了。" },
  42: { ask: ["壓傷的蘆葦，他怎樣？將殘的燈火呢？",3,3], cloze: ["壓傷的蘆葦","將殘的燈火"],
       keys: [["僕","我的僕人是我所扶持所揀選，心裡所喜悅的","42:1"],["蘆","壓傷的蘆葦不折斷，將殘的燈火不吹滅","42:3"],["光","使他作眾民的中保，外邦人的光","42:6–7"]],
       pic: "一棵彎下去的蘆葦，被一隻溫柔的手輕輕扶起；旁邊一盞快熄的小燈，有人用手護著風。" },
  43: { ask: ["神說：你不要害怕，因為甚麼？",1,1], cloze: ["救贖","提你的名","屬我的"],
       keys: [["贖","你不要害怕！因為我救贖了你","43:1"],["同","水中、火中經過，我必與你同在","43:2"],["新","我要做一件新事，在曠野開道路","43:18–19"]],
       pic: "一個人手牽著另一隻大手，涉過河水；水停在他的腳邊，不漫過去；遠處曠野裡，一條新路在延伸。" },
  44: { ask: ["神怎樣塗抹過犯？他呼召我們怎樣？",22,22], cloze: ["厚雲消散","歸向我"],
       keys: [["靈","我要將我的靈澆灌你的後裔，將我的福澆灌你的子孫","44:3"],["偶","偶像是人手做成的，不能自救","44:9–20"],["塗","我塗抹了你的過犯，像厚雲消散","44:22"]],
       pic: "一塊木頭，一半在火裡，一半做成人形的神像；旁邊天上的雲慢慢散開，露出一片明亮的天。" },
  45: { ask: ["地極的人要怎樣才得救？",22,22], cloze: ["仰望我","得救"],
       keys: [["獨","我是耶和華，在我以外並沒有別神","45:5–6"],["造","創造大地，並非使地荒涼，是要給人居住","45:18"],["仰","地極的人都當仰望我，就必得救","45:22"]],
       pic: "一張很大的世界地圖，從東到西，每個角落都有人抬頭看天；天上只有一道光，照著所有人。" },
  46: { ask: ["神說：直到你們年老，我仍怎樣？",4,4], cloze: ["髮白","懷抱","拯救"],
       keys: [["負","偶像要人抬，成了重馱，不能自救","46:1–2, 7"],["抱","從出胎到髮白，神一直保抱、懷搋、拯救","46:3–4"],["定","神的籌算必立定，凡所喜悅的必成就","46:9–11"]],
       pic: "左邊一個人彎著腰，背上扛著沉重的偶像；右邊一位大手托著一個白髮的老人，穩穩地往前走。" },
  47: { ask: ["巴比倫心中說了甚麼自高的話？",8,8], cloze: ["專好宴樂","寡居"],
       keys: [["傲","心中說：惟有我，除我以外再沒有別的","47:8–10"],["術","倚靠符咒、邪術、觀天象，卻不能救","47:12–14"],["終","災害忽然臨到，無人救她","47:11, 15"]],
       pic: "一位穿華服的貴婦被請下寶座，坐在塵土裡；她身邊的星象圖和符咒散落一地，沒有人伸手扶她。" },
  48: { ask: ["神怎樣熬煉你？在哪裡揀選你？",10,10], cloze: ["熬煉","苦難的爐中"],
       keys: [["煉","你在苦難的爐中，我揀選你","48:10"],["導","我教訓你，引導你所當行的路","48:17–18"],["出","要從巴比倫出來，傳揚耶和華救贖了他的僕人","48:20–21"]],
       pic: "一個熔爐裡有一塊銀子，火光中有一雙手在輕輕翻動它；爐邊的人望著這雙手，沒有逃跑。" },
  49: { ask: ["神說，母親或許會忘記，他卻怎樣？",15,15], cloze: ["不忘記你","掌上"],
       keys: [["召","自我出胎，耶和華就選召我","49:1–6"],["忘","錫安說：耶和華離棄了我；主忘記了我","49:14"],["銘","我將你銘刻在我掌上；我卻不忘記你","49:15–16"]],
       pic: "一隻大手的掌心上，刻著一座小小的城和城牆；旁邊一位母親抱著嬰孩，抬頭望著那隻手。" },
  50: { ask: ["主每早晨怎樣對待受教者的耳朵？",4,4], cloze: ["扶助疲乏","每早晨"],
       keys: [["舌","主賜我受教者的舌頭，用言語扶助疲乏的人","50:4"],["耳","主每早晨提醒我的耳朵，使我能聽","50:4–5"],["靠","主耶和華必幫助我，所以我不抱愧","50:7–9"]],
       pic: "清晨，一個人側著頭，一隻手扶在耳邊；他面前有一位疲乏的人，正被他的話語慢慢扶起。" },
  51: { ask: ["神說，誰是安慰你們的？你為何怕人？",12,12], cloze: ["救贖的民","永樂"],
       keys: [["磐","追想被鑿而出的磐石，亞伯拉罕和撒拉","51:1–2"],["安","惟有我是安慰你們的，何必怕必死的人","51:12–13"],["歸","耶和華救贖的民必歸回，歌唱來到錫安","51:11"]],
       pic: "一塊大磐石旁邊，一位老人和一位老婦人並肩站著，身後有許多孩子；遠處一群人唱著歌走進城門。" },
  52: { ask: ["報佳音的對錫安說甚麼？",7,7], cloze: ["報佳音","作王了"],
       keys: [["興","錫安哪，興起！披上你的能力","52:1–2"],["佳","報佳音者的腳登山何等佳美，說你的神作王了","52:7"],["出","要離開，從巴比倫出來，務要自潔","52:11–12"]],
       pic: "一座山上，一位報信的人快步登山，腳上沾著塵土；山頂的城裡，人們停下手中的工作，抬頭聽。" },
  53: { ask: ["因他受的刑罰，我們得甚麼？因他受的鞭傷呢？",5,5], cloze: ["憂患","平安","醫治"],
       keys: [["藐","他被藐視，被人厭棄；多受痛苦，常經憂患","53:2–3"],["擔","他誠然擔當我們的憂患，背負我們的痛苦","53:4–6"],["贖","耶和華以他為贖罪祭，他要擔當多人的罪","53:10–12"]],
       pic: "一隻羊羔被人牽著走，安靜地不出聲；後面有許多走散的羊，一隻一隻被領回羊圈。" },
  54: { ask: ["大山可以挪開，但神的甚麼必不離開你？",10,10], cloze: ["慈愛","平安的約"],
       keys: [["歌","不生養的要歌唱，揚聲歡呼","54:1"],["擴","要擴張你帳幕之地，張大你居所的幔子","54:2–3"],["愛","大山可以挪開，但我的慈愛必不離開你","54:7–10"]],
       pic: "一座小帳幕，帳門正被一雙手向兩邊拉開、加長；帳外的人唱著歌，後面的山靜靜站著，沒有一座移動。" },
  55: { ask: ["神的話決不怎樣？",11,11], cloze: ["乾渴的","不用銀錢"],
       keys: [["渴","一切乾渴的都當就近水來，不用銀錢","55:1–2"],["尋","當趁耶和華可尋找的時候尋找他，歸向他必蒙憐恤赦免","55:6–7"],["話","神的話像雨雪，決不徒然返回","55:10–11"]],
       pic: "一口水泉旁邊，擺著一張免費的桌子；一個沒有帶錢的人，被請坐下；天上的雨落在田裡，田裡冒出綠芽。" },
  56: { ask: ["神的殿必稱為甚麼殿？",7,7], cloze: ["聖山","萬民禱告的殿"],
       keys: [["守","守公平，行公義；謹守安息日而不干犯","56:1–2"],["外","與耶和華聯合的外邦人，也要被接納","56:3–6"],["殿","我的殿必稱為萬民禱告的殿","56:7"]],
       pic: "一座殿的大門敞開，各種膚色、各種身分的人從四面進來，圍著壇跪下禱告。" },
  57: { ask: ["神住在哪裡？也與誰同居？",15,15], cloze: ["痛悔謙卑","甦醒"],
       keys: [["住","神住在至高至聖的所在，也與心靈痛悔謙卑的人同居","57:15"],["醒","要使謙卑人的靈甦醒，也使痛悔人的心甦醒","57:15"],["醫","神看見他所行的道，也要醫治他，引導他","57:18–19"]],
       pic: "一座高高的殿，殿外一位垂頭的人；一隻手從殿裡伸出來，扶起他，讓他坐在身邊。" },
  58: { ask: ["神所揀選的禁食，是要怎樣？",6,6], cloze: ["凶惡的繩","被欺壓的得自由"],
       keys: [["禁","你們禁食，卻互相爭競，求利益，打人","58:3–5"],["餅","我所揀選的禁食，是把餅分給飢餓的人，接窮人到家","58:6–7"],["光","這樣，你的光必發現如早晨的光","58:8–10"]],
       pic: "一張長桌，桌上的餅被一片片分給一排飢餓的人；桌後的人臉上有晨光，繩索和軛散落在地上。" },
  59: { ask: ["必有一位誰來到錫安，到哪些人那裡？",20,20], cloze: ["救贖主","轉離過犯"],
       keys: [["隔","你們的罪孽使你們與神隔絕","59:1–2"],["膀","他用自己的膀臂施行拯救，以公義扶持自己","59:15–17"],["贖","必有一位救贖主來到錫安，轉離過犯的人那裡","59:20"]],
       pic: "一道高牆把人和神隔開；牆的另一邊，一隻大手伸過牆頭，把牆邊的人拉了過去。" },
  60: { ask: ["黑暗遮蓋大地，耶和華卻要怎樣？",2,2], cloze: ["興起","榮耀"],
       keys: [["興","興起，發光！因為你的光已經來到","60:1"],["光","黑暗遮蓋大地，耶和華卻要顯現照耀你","60:2–3"],["門","你的城門必時常開放，晝夜不關","60:11"]],
       pic: "漆黑的大地上，一個人站起來，臉上被一道從天而降的光照亮；遠處各國的人，順著光走來。" },
  61: { ask: ["主耶和華用膏膏我，叫我做甚麼？",1,1], cloze: ["拯救為衣","公義為袍"],
       keys: [["膏","耶和華用膏膏我，傳好信息，醫好傷心的人","61:1–2"],["冠","賜華冠代替灰塵，喜樂油代替悲哀，讚美衣代替憂傷","61:3"],["袍","以拯救為衣，以公義為袍","61:10"]],
       pic: "一個人頭上被倒上膏油，手裡捧著一封好信息；他面前，一個坐在灰塵裡的人，正被戴上華冠。" },
  62: { ask: ["你必不再稱為甚麼？要稱為甚麼？",4,4], cloze: ["撇棄的","我所喜悅的"],
       keys: [["名","你必得新名的稱呼，是耶和華親口所起的","62:2–4"],["喜","新郎怎樣喜悅新婦，你的神也要照樣喜悅你","62:5"],["守","在城上設立守望的，晝夜不靜默","62:6–7"]],
       pic: "一塊舊名牌被收走，換上一塊新名牌；一位新郎站在新婦面前，笑得很喜悅；城牆上有守望的人，輪流舉手禱告。" },
  63: { ask: ["在一切苦難中，他怎樣？他救贖他們用甚麼？",9,9], cloze: ["同受苦難","慈愛和憐憫"],
       keys: [["恩","提起耶和華的慈愛和美德，他向以色列家所施的大恩","63:7"],["同","他們在一切苦難中，他也同受苦難","63:9"],["父","你是我們的父，我們的救贖主","63:16"]],
       pic: "一個人在苦難的路上蹣跚前行，旁邊一位同行的身影扶著他的臂膀，一起走；遠處天上有一位父親張開手。" },
  64: { ask: ["我們是甚麼？你是甚麼？",8,8], cloze: ["我們是泥","你是窯匠"],
       keys: [["裂","願你裂天而降，願山在你面前震動","64:1–3"],["泥","我們是泥，你是窯匠，我們都是你手的工作","64:8"],["求","求你不要大發震怒，也不要永遠記念罪孽，垂顧我們","64:9"]],
       pic: "一位窯匠坐在轉盤前，手裡捧著一團濕泥，泥團在他的指間慢慢成形；轉盤旁邊，天空微微裂開，光透下來。" },
  65: { ask: ["神說：我造甚麼？從前的事怎樣？",17,17], cloze: ["新天新地","不再被記念"],
       keys: [["遇","沒有尋找我的，我叫他們遇見","65:1"],["新","我造新天新地；從前的事不再被記念","65:17–19"],["應","他們尚未求告，我就應允；正說話的時候，我就垂聽","65:24"]],
       pic: "一個人還沒開口，一隻耳朵已經從天上側過來聽；遠處新的天地上，人們建房、栽種、笑著，沒有人哭。" },
  66: { ask: ["神所看顧的是甚麼人？",2,2], cloze: ["虛心痛悔","戰兢"],
       keys: [["謙","我所看顧的，就是虛心痛悔、因我話而戰兢的人","66:1–2"],["慰","母親怎樣安慰兒子，我就照樣安慰你們","66:13"],["新","我所要造的新天新地，在我面前長存","66:22"]],
       pic: "一位母親抱著孩子，輕輕拍背安慰；母親背後是無邊的天，天是座位，地是腳凳；一個垂頭的人，被那座位上的光看顧。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^賽/, '以賽亞書 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '以賽亞書 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【以賽亞書 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321以賽亞書講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
