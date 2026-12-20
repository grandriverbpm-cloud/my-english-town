// 30 個生活主題，每主題 5 個情境 × 4 句；句型與情境原創編寫。
const catalog = [
["我的家","🏠","🏡",[
["my bed","我的床","🛏️"],["my pillow","我的枕頭","🛏️💤"],["my blanket","我的毯子","🧣"],["my pajamas","我的睡衣","👕🌙"],["my slippers","我的拖鞋","🩴"]
],[["Where is {e}?","{c}在哪裡？","What are you looking for?"],["I need {e}.","我需要{c}。","What do you need?"],["I found {e}.","我找到{c}了。","What did you find?"],["Please put away {e}.","請整理好{c}。","What should we tidy up?"]]],
["早餐屋","🥐","🍳",[["some milk","一些牛奶","🥛"],["an egg","一顆蛋","🥚"],["some toast","一些吐司","🍞"],["a banana","一根香蕉","🍌"],["some cereal","一些麥片","🥣"]],[["I'd like {e}.","我想要{c}。","What would you like?"],["Can I have {e}, please?","可以給我{c}嗎？","What can I get you?"],["I'm having {e} for breakfast.","我早餐會吃或喝{c}。","What's for breakfast?"],["Let's share {e}.","我們一起分享{c}吧。","What can we share?"]]],
["浴室","🛁","🫧",[["my toothbrush","我的牙刷","🪥"],["my towel","我的毛巾","🧻"],["the soap","肥皂","🧼"],["my comb","我的梳子","💇"],["the shampoo","洗髮精","🧴"]],[["Please get {e}.","請拿{c}。","What should I get?"],["I can't find {e}.","我找不到{c}。","What's missing?"],["I need to use {e}.","我需要使用{c}。","What do you need to use?"],["Can you pass me {e}?","可以把{c}遞給我嗎？","What should I pass you?"]]],
["服裝店","👕","🧥",[["this shirt","這件上衣","👕"],["these shoes","這雙鞋","👟"],["this jacket","這件外套","🧥"],["this hat","這頂帽子","🧢"],["these socks","這雙襪子","🧦"]],[["I like {e}.","我喜歡{c}。","Which do you like?"],["Can I try on {e}?","我可以試穿或試戴{c}嗎？","What would you like to try on?"],["I'll wear {e} today.","我今天要穿上{c}。","What will you wear?"],["Let's buy {e}.","我們買{c}吧。","What shall we buy?"]]],
["幼兒園","🏫","🎒",[["my book","我的書","📕"],["my pencil","我的鉛筆","✏️"],["my crayons","我的蠟筆","🖍️"],["my backpack","我的書包","🎒"],["my notebook","我的筆記本","📓"]],[["I brought {e} today.","我今天帶了{c}。","What did you bring today?"],["I forgot {e}.","我忘了帶{c}。","What did you forget?"],["Can I use {e}?","我可以使用{c}嗎？","What would you like to use?"],["I'll put away {e}.","我要把{c}收好。","What will you put away?"]]],
["公園","🛝","🌳",[["the slide","溜滑梯","🛝"],["the swings","盪鞦韆","🎠"],["the sandbox","沙坑","🏖️"],["the big tree","大樹","🌳"],["the fountain","噴水池","⛲"]],[["Let's go to {e}.","我們去{c}吧。","Where shall we go?"],["Meet me by {e}.","在{c}旁邊和我碰面。","Where should we meet?"],["I can see {e}.","我看得到{c}。","What can you see?"],["Can we sit near {e}?","我們可以坐在{c}附近嗎？","Where can we sit?"]]],
["玩具店","🧸","🎁",[["a teddy bear","一隻泰迪熊","🧸"],["a toy car","一輛玩具車","🚗"],["a puzzle","一個拼圖","🧩"],["a robot","一個機器人","🤖"],["a kite","一個風箏","🪁"]],[["I want to play with {e}.","我想玩{c}。","What do you want to play with?"],["Can I borrow {e}?","我可以借{c}嗎？","What would you like to borrow?"],["I'd love {e} as a gift.","我想收到{c}當禮物。","What gift would you love?"],["Let's look for {e}.","我們找找{c}吧。","What shall we look for?"]]],
["水果攤","🍎","🍇",[["an apple","一顆蘋果","🍎"],["an orange","一顆柳橙","🍊"],["a pear","一顆梨子","🍐"],["a peach","一顆桃子","🍑"],["some grapes","一些葡萄","🍇"]],[["May I have {e}?","我可以要{c}嗎？","What fruit would you like?"],["I'll take {e}, please.","我要{c}，謝謝。","What will you take?"],["Can we wash {e}?","可以洗{c}嗎？","What should we wash?"],["I brought {e} for you.","我帶了{c}給你。","What did you bring me?"]]],
["超市","🛒","🏪",[["some rice","一些米","🍚"],["some eggs","一些雞蛋","🥚"],["some bread","一些麵包","🍞"],["some apples","一些蘋果","🍎"],["some juice","一些果汁","🧃"]],[["We need to buy {e}.","我們需要買{c}。","What's on our list?"],["Could you help me find {e}?","可以幫我找{c}嗎？","What are you looking for?"],["Put {e} in the cart.","把{c}放進購物車。","What goes in the cart?"],["We already bought {e}.","我們已經買了{c}。","What did we already buy?"]]],
["餐廳","🍽️","🍔",[["a hamburger","一個漢堡","🍔"],["some noodles","一些麵","🍜"],["a bowl of soup","一碗湯","🥣"],["a sandwich","一個三明治","🥪"],["a glass of water","一杯水","🥤"]],[["I'd like to order {e}.","我想點{c}。","What would you like to order?"],["Could I have {e}, please?","請給我{c}，好嗎？","What can I bring you?"],["I'm going to finish {e}.","我要把{c}吃完或喝完。","What will you finish?"],["Let's get {e} for Dad.","我們幫爸爸買{c}吧。","What shall we get for Dad?"]]],
["咖啡館","☕","🍰",[["a cup of tea","一杯茶","🍵"],["hot chocolate","熱巧克力","☕"],["a cookie","一塊餅乾","🍪"],["a slice of cake","一塊蛋糕","🍰"],["an iced drink","一杯冰飲","🧊"]],[["I'd like {e} to go.","我想外帶{c}。","What would you like to go?"],["Can we order {e} too?","我們也可以點{c}嗎？","What else should we order?"],["Please bring me {e}.","請給我{c}。","What can I bring?"],["I'm saving {e} for later.","我要把{c}留到晚點。","What are you saving?"]]],
["廚房","🍳","🥄",[["a spoon","一支湯匙","🥄"],["a fork","一支叉子","🍴"],["a plate","一個盤子","🍽️"],["a bowl","一個碗","🥣"],["a cup","一個杯子","☕"]],[["Can you get me {e}?","可以幫我拿{c}嗎？","What do you need?"],["Please wash {e}.","請洗{c}。","What should I wash?"],["Set out {e} for me.","幫我準備{c}。","What should I set out?"],["I dropped {e}.","我把{c}掉在地上了。","What did you drop?"]]],
["圖書館","📚","📖",[["a picture book","一本圖畫書","📚"],["a story about dogs","一個狗狗的故事","🐶📖"],["a book about space","一本太空書","🚀📖"],["a comic book","一本漫畫書","💬📖"],["a book about dinosaurs","一本恐龍書","🦕📖"]],[["I'd like to read {e}.","我想讀{c}。","What would you like to read?"],["Can I borrow {e} today?","我今天可以借{c}嗎？","What do you want to borrow?"],["Please help me choose {e}.","請幫我挑{c}。","What should I help you choose?"],["Let's read {e} together.","我們一起讀{c}吧。","What shall we read together?"]]],
["寵物店","🐶","🐾",[["a dog","一隻狗","🐶"],["a cat","一隻貓","🐱"],["a rabbit","一隻兔子","🐰"],["a hamster","一隻倉鼠","🐹"],["a turtle","一隻烏龜","🐢"]],[["I'd love to have {e}.","我很想養{c}。","What pet would you love?"],["Can we see {e}?","我們可以看看{c}嗎？","What animal shall we see?"],["I know how to care for {e}.","我知道怎麼照顧{c}。","What can you care for?"],["Please show me {e}.","請讓我看看{c}。","What would you like to see?"]]],
["動物園","🦁","🦒",[["the lion","獅子","🦁"],["the elephant","大象","🐘"],["the giraffe","長頸鹿","🦒"],["the panda","熊貓","🐼"],["the zebra","斑馬","🦓"]],[["Look at {e}!","快看{c}！","What should I look at?"],["Where can we see {e}?","我們在哪裡能看到{c}？","Which animal are you looking for?"],["I want a photo of {e}.","我想拍{c}的照片。","What would you like to photograph?"],["Let's learn about {e}.","我們來認識{c}吧。","What shall we learn about?"]]],
["交通中心","🚌","🚦",[["the bus","公車","🚌"],["the train","火車","🚆"],["the subway","捷運","🚇"],["a taxi","計程車","🚕"],["the tram","電車","🚋"]],[["Let's take {e}.","我們搭{c}吧。","How shall we get there?"],["Where can we catch {e}?","我們在哪裡搭{c}？","Which ride are you looking for?"],["We're waiting for {e}.","我們正在等{c}。","What are we waiting for?"],["I want to ride {e} again.","我想再搭一次{c}。","What do you want to ride again?"]]],
["自行車店","🚲","🛴",[["my helmet","我的安全帽","⛑️"],["my bike","我的腳踏車","🚲"],["my scooter","我的滑板車","🛴"],["my gloves","我的手套","🧤"],["my water bottle","我的水壺","🧴"]],[["Don't forget {e}.","別忘了{c}。","What should I remember?"],["I have {e} with me.","我帶著{c}。","What did you bring?"],["Can you check {e}?","可以檢查{c}嗎？","What should I check?"],["Help me carry {e}.","幫我拿{c}。","What can I help you carry?"]]],
["運動館","🏀","🏸",[["soccer","足球","⚽"],["basketball","籃球","🏀"],["tennis","網球","🎾"],["baseball","棒球","⚾"],["badminton","羽球","🏸"]],[["Do you want to play {e}?","你想打{c}嗎？","What shall we play?"],["I'm learning to play {e}.","我正在學打{c}。","What are you learning?"],["Let's practice {e} together.","我們一起練習{c}吧。","What should we practice?"],["I'm ready to play {e}.","我準備好打{c}了。","What are you ready to play?"]]],
["游泳池","🏊","💦",[["my swimsuit","我的泳衣","🩱"],["my goggles","我的蛙鏡","🥽"],["my swim cap","我的泳帽","🧢"],["my flip-flops","我的夾腳拖鞋","🩴"],["my float","我的浮具","🛟"]],[["I need to pack {e}.","我需要把{c}放進包包。","What do you need to pack?"],["Did I pack {e}?","我有把{c}放進包包嗎？","What are you checking for?"],["I left {e} at home.","我把{c}留在家了。","What did you leave at home?"],["I'll get {e} before swimming.","游泳前我要去拿{c}。","What will you get first?"]]],
["醫院","🏥","🩺",[["a headache","頭痛","🤕"],["a stomachache","肚子痛","🤢"],["a sore throat","喉嚨痛","😷"],["a cough","咳嗽","😮‍💨"],["a runny nose","流鼻水","🤧"]],[["I have {e}.","我有{c}。","How do you feel?"],["I woke up with {e}.","我起床時就有{c}。","How did you feel this morning?"],["I think I have {e}.","我覺得我有{c}。","What's bothering you?"],["Can you help me with {e}?","你可以幫我處理{c}嗎？","What can I help you with?"]]],
["藥局","💊","🩹",[["a bandage","一片OK繃","🩹"],["a thermometer","一支體溫計","🌡️"],["a face mask","一個口罩","😷"],["some tissues","一些面紙","🧻"],["some hand sanitizer","一些乾洗手液","🧴"]],[["We are looking for {e}.","我們在找{c}。","What are you looking for?"],["Do you sell {e}?","你們有賣{c}嗎？","What item do you need?"],["Could you show me {e}?","可以讓我看看{c}嗎？","What can I show you?"],["Please give Dad {e}.","請給爸爸{c}。","What should I give Dad?"]]],
["消防局","🚒","👨‍🚒",[["the fire truck","消防車","🚒"],["the firefighter","消防員","🧑‍🚒"],["the helmet","防護頭盔","⛑️"],["the fire hose","消防水管","🚒💦"],["the ladder","梯子","🪜"]],[["Tell me about {e}.","跟我介紹{c}。","What would you like to learn about?"],["Can we take a picture of {e}?","我們可以拍{c}的照片嗎？","What shall we photograph?"],["Wow, look at {e}!","哇，快看{c}！","What caught your eye?"],["I'd like to learn more about {e}.","我想多認識{c}。","What interests you?"]]],
["郵局","📮","✉️",[["this letter","這封信","✉️"],["this postcard","這張明信片","💌"],["this package","這個包裹","📦"],["this envelope","這個信封","✉️📄"],["this stamp","這張郵票","📮"]],[["I want to send {e}.","我想寄出{c}。","What would you like to send?"],["Can you help me with {e}?","可以幫我處理{c}嗎？","What do you need help with?"],["Where should I put {e}?","我應該把{c}放在哪裡？","What are you holding?"],["I'll show Mom {e}.","我要讓媽媽看看{c}。","What will you show Mom?"]]],
["電影院","🎬","🍿",[["some popcorn","一些爆米花","🍿"],["a movie ticket","一張電影票","🎟️"],["a seat","一個座位","💺"],["a drink","一杯飲料","🥤"],["a pair of 3D glasses","一副3D眼鏡","👓"]],[["Can we get {e}?","我們可以拿到{c}嗎？","What do you want to get?"],["I'd like {e} before the movie.","電影開始前我想要{c}。","What do you want before the movie?"],["Please save me {e}.","請幫我留{c}。","What should I save you?"],["We still need {e}.","我們還需要{c}。","What are we missing?"]]],
["海邊","🏖️","🐚",[["a seashell","一個貝殼","🐚"],["a crab","一隻螃蟹","🦀"],["a sandcastle","一座沙堡","🏰"],["a beach ball","一顆海灘球","🏐"],["a bucket","一個水桶","🪣"]],[["Look, I found {e}!","看，我找到{c}了！","What did you find?"],["Can you see {e} over there?","你看得到那邊的{c}嗎？","What should I look for?"],["Let's take a picture of {e}.","我們拍{c}的照片吧。","What shall we take a picture of?"],["I drew {e} in the sand.","我在沙地畫了{c}。","What did you draw?"]]],
["旅館","🏨","🛎️",[["a clean towel","一條乾淨毛巾","🧺"],["an extra pillow","一個額外的枕頭","🛏️"],["a blanket","一條毯子","🧣"],["a room key","一把房間鑰匙","🔑"],["a bottle of water","一瓶水","💧"]],[["Could we have {e}?","我們可以要{c}嗎？","What can we get you?"],["Please bring us {e}.","請拿{c}給我們。","What should we bring?"],["We need {e} in our room.","房間裡需要{c}。","What does your room need?"],["Thank you for bringing {e}.","謝謝你帶來{c}。","What did we bring you?"]]],
["機場","✈️","🧳",[["my ticket","我的機票","🎫"],["my passport","我的護照","🛂"],["my suitcase","我的行李箱","🧳"],["my boarding pass","我的登機證","🎟️"],["my carry-on bag","我的隨身行李","🎒"]],[["I have {e} right here.","{c}就在這裡。","What do you have ready?"],["Do I need to show {e}?","我需要出示{c}嗎？","What do you want to show?"],["Please help me find {e}.","請幫我找到{c}。","What are you trying to find?"],["I'll keep {e} with me.","我會把{c}帶在身邊。","What will you keep with you?"]]],
["生日派對","🎂","🎈",[["the birthday cake","生日蛋糕","🎂"],["the balloons","氣球","🎈"],["the party hats","派對帽","🥳"],["the presents","禮物","🎁"],["the decorations","裝飾品","🎊"]],[["Let's get {e} ready.","我們把{c}準備好吧。","What should we get ready?"],["I love {e}!","我好喜歡{c}！","What do you love?"],["Can you help with {e}?","你能幫忙準備{c}嗎？","What do you need help with?"],["Please look at {e}.","請看看{c}。","What should I look at?"]]],
["遊樂園","🎡","🎢",[["the Ferris wheel","摩天輪","🎡"],["the carousel","旋轉木馬","🎠"],["the roller coaster","雲霄飛車","🎢"],["the bumper cars","碰碰車","🚗💥"],["the little train","小火車","🚂"]],[["Can we go on {e}?","我們可以去玩{c}嗎？","Which ride do you want?"],["I'm excited to try {e}.","我很期待玩{c}。","What are you excited about?"],["Let's watch {e} first.","我們先看看{c}。","What should we watch first?"],["Maybe we can try {e} later.","也許晚點可以玩{c}。","What could we try later?"]]],
["太空中心","🚀","🪐",[["the Moon","月球","🌙"],["Mars","火星","🔴"],["Earth","地球","🌍"],["Saturn","土星","🪐"],["Jupiter","木星","🟠"]],[["I want to learn about {e}.","我想認識{c}。","What do you want to learn about?"],["Can you tell me about {e}?","可以告訴我關於{c}的事嗎？","Which world interests you?"],["I drew a picture of {e}.","我畫了{c}的圖片。","What did you draw?"],["Let's look at a picture of {e}.","我們來看{c}的圖片吧。","What shall we look at?"]]]
];
const lessons=catalog.map(([name,icon,scene,items,frames],t)=>({name,icon,scene,questions:frames.flatMap(([en,zh,npc],f)=>items.map(([e,c,visual],i)=>({id:t*20+f*5+i,topic:t,frame:f,item:i,en:en.replaceAll('{e}',e),zh:zh.replaceAll('{c}',c),npc,visual})))}));
// 高頻生活口語：優先練習完整的生活表達，而非只換單字。
const everyday={
0:[
["Good morning!","早安！","☀️","What do you say in the morning?"],
["It's time to wake up.","該起床了。","⏰","What time is it now?"],
["I'm still sleepy.","我還想睡。","😴","How do you feel?"],
["Please open the curtains.","請打開窗簾。","🪟","What should I open?"],
["Let's make the bed.","我們來整理床鋪吧。","🛏️","What should we do with the bed?"],
["I need to brush my teeth.","我需要刷牙。","🪥","What do you need to do?"],
["Wash your hands, please.","請洗手。","🧼👐","What should I do first?"],
["I can get dressed by myself.","我可以自己穿衣服。","👕","Can you get dressed by yourself?"],
["Where are my shoes?","我的鞋子在哪裡？","👟","What are you looking for?"],
["I'm ready to go.","我準備好出門了。","🚪","Are you ready?"],
["I'm hungry.","我肚子餓了。","🍽️","How do you feel?"],
["I'm thirsty.","我口渴了。","🥤","How do you feel?"],
["I need to go to the bathroom.","我需要上廁所。","🚽","What do you need to do?"],
["Can you help me, please?","你可以幫我嗎？","🤝","Do you need help?"],
["Wait for me, please.","請等我一下。","✋","What do you want me to do?"],
["I'm tired.","我累了。","🥱","How are you feeling?"],
["Let's clean up the toys.","我們把玩具收好吧。","🧸📦","What should we clean up?"],
["It's time for a bath.","該洗澡了。","🛁","What time is it?"],
["Can you read me a story?","你可以念故事給我聽嗎？","📖","What would you like before bed?"],
["Good night!","晚安！","🌙","What do you say before bed?"]],
4:[
["Hello, everyone!","大家好！","👋","What do you say to the class?"],
["May I come in?","我可以進去嗎？","🚪","What do you say at the door?"],
["Can I sit here?","我可以坐這裡嗎？","🪑","What would you like to ask?"],
["I have a question.","我有一個問題。","🙋","What's on your mind?"],
["I don't understand.","我不懂。","🤔","Do you understand?"],
["Could you say that again?","你可以再說一次嗎？","👂","What do you ask if you didn't hear?"],
["Please speak more slowly.","請說慢一點。","🐢","How should I speak?"],
["I know the answer!","我知道答案！","💡","Do you know the answer?"],
["May I go to the bathroom?","我可以去上廁所嗎？","🚽","What do you need to ask?"],
["I forgot my pencil.","我忘記帶鉛筆了。","✏️","What did you forget?"],
["Can I borrow your eraser?","我可以借你的橡皮擦嗎？","📝","What would you like to borrow?"],
["Let's draw a picture.","我們來畫圖吧。","🎨","What shall we do?"],
["I finished my work.","我完成作業了。","✅","Did you finish?"],
["Can I have a break?","我可以休息一下嗎？","🧃","What do you need?"],
["Please help me open this.","請幫我打開這個。","📦","How can I help?"],
["Can I play with you?","我可以跟你一起玩嗎？","🧸","What do you ask your friend?"],
["What's your name?","你叫什麼名字？","👧","What would you ask a new friend?"],
["Nice to meet you!","很高興認識你！","🤝","What do you say to a new friend?"],
["Thank you for helping me.","謝謝你幫我。","💛","What do you say when someone helps?"],
["See you tomorrow!","明天見！","👋☀️","What do you say when school ends?"]],
5:[
["Let's play outside.","我們去外面玩吧。","🌳","Where shall we play?"],
["Can I go down the slide?","我可以溜滑梯嗎？","🛝","What would you like to do?"],
["Push me on the swing, please.","請幫我推鞦韆。","🎠","How can I help?"],
["Let's build a sandcastle.","我們來蓋沙堡吧。","🏰","What should we build?"],
["Look at that butterfly!","快看那隻蝴蝶！","🦋","What can you see?"],
["It's my turn.","輪到我了。","🙋","Whose turn is it?"],
["You can go first.","你可以先玩。","➡️","Who should go first?"],
["Let's take turns.","我們輪流玩吧。","🔄","How can we share?"],
["Please be careful.","請小心。","⚠️","What do you say to keep someone safe?"],
["Don't run too fast.","不要跑太快。","🏃","How should we run?"],
["Can you catch the ball?","你可以接住球嗎？","⚽","What can your friend catch?"],
["Throw it to me, please.","請把它丟給我。","🏀","What should I do with the ball?"],
["I want to fly a kite.","我想放風箏。","🪁","What would you like to do?"],
["Let's sit on the bench.","我們坐在長椅上吧。","🪑","Where shall we sit?"],
["I need some water.","我需要喝水。","💧","What do you need?"],
["Are you OK?","你還好嗎？","🩹","What do you ask if someone falls?"],
["I'm sorry.","對不起。","🙏","What do you say if you made a mistake?"],
["It's okay.","沒關係。","😊","How can you answer an apology?"],
["I had so much fun!","我玩得好開心！","🎉","Did you have fun?"],
["Let's go home.","我們回家吧。","🏠","Where shall we go now?"]]
};
Object.entries(everyday).forEach(([t,arr])=>{t=Number(t);lessons[t].questions=arr.map(([en,zh,visual,npc],i)=>({id:t*20+i,topic:t,frame:Math.floor(i/5),item:i%5,en,zh,npc,visual}))});

// V3: 200 additional original, high-frequency real-life sentences; all old IDs preserved.
const lifeStart=lessons.length;
const lifeCatalog=[{"name":"衛生小屋","icon":"🪥","rows":[["I need some toilet paper.","我需要一些衛生紙。","🧻","What do you need in the bathroom?"],["Flush the toilet, please.","請沖馬桶。","🚽💧","What should you do after using the toilet?"],["Rinse your mouth.","漱漱口。","🥛👄","What should you do after brushing?"],["Wash your face.","洗洗臉。","💦😌","What should you wash after waking up?"],["Dry your hands.","把手擦乾。","🖐️🧻","What should you do with wet hands?"],["I need to pee.","我想尿尿。","🚽💦","What do you say when you need to pee?"],["I need to poop.","我想大便。","🚽","What do you say when you need to poop?"],["Put the toothpaste on the brush.","把牙膏擠到牙刷上。","🪥✨","Where should the toothpaste go?"],["Spit it out.","把它吐出來。","👄💧","What should you do with toothpaste in your mouth?"],["Don't swallow the toothpaste.","不要吞牙膏。","🪥🚫","What should you not swallow?"],["Can you help me wipe?","你可以幫我擦乾淨嗎？","🧻🤝","What can you ask if you need help wiping?"],["Please close the bathroom door.","請關上浴室的門。","🚪🔒","Which door should we close?"],["Let's wash with soap.","我們用肥皂洗手吧。","🧼👐","What should we use to wash our hands?"],["My hands are sticky.","我的手黏黏的。","🍯🖐️","How do your hands feel after touching honey?"],["I need a tissue.","我需要一張面紙。","🤧🧻","What do you need to wipe your nose?"],["Blow your nose gently.","輕輕擤鼻涕。","🤧💨","What should you do when your nose is runny?"],["Hang up your towel.","把毛巾掛起來。","🪝🧺","Where should you put your towel?"],["The bathroom floor is wet.","浴室地板是濕的。","💧🦶","Why might you slip in the bathroom?"],["My nails are too long.","我的指甲太長了。","💅📏","Why might you need to trim your nails?"],["I need a clean change of clothes.","我需要一套乾淨的衣服。","👕✨","What do you need after getting dirty?"]]},{"name":"幼兒園的一天","icon":"🎒","rows":[["Put on your name tag.","戴上你的姓名牌。","🏷️👕","What helps the teacher know your name?"],["Line up, please.","請排隊。","🧒🧒🧒","What should the class do before leaving together?"],["It's nap time.","午睡時間到了。","🛏️☀️","What time is it after lunch when we rest?"],["Raise your hand, please.","請舉手。","🙋","What should you do before answering?"],["Pack your school bag.","整理你的書包。","🎒📚","What should you do before going home?"],["I left my lunchbox at home.","我把便當盒忘在家裡了。","🍱🏠","What did you forget to bring for lunch?"],["Please put your shoes here.","請把鞋子放在這裡。","👟📍","Where should we put our shoes?"],["I have a glue stick.","我有一支口紅膠。","🖍️📎","What do you have to stick paper together?"],["Pass me the scissors, please.","請把剪刀遞給我。","✂️🤲","What do you need to cut the paper?"],["My pencil is broken.","我的鉛筆斷了。","✏️💥","Why do you need another pencil?"],["Can we sit in a circle?","我們可以圍成一圈坐嗎？","🧒⭕","How do you want the group to sit?"],["Let's sing together.","我們一起唱歌吧。","🎶👫","What shall we do with the song?"],["Please put the books back.","請把書放回原位。","📚↩️","What should we do with the books?"],["I need more paper.","我需要更多紙。","📄➕","What do you need to keep drawing?"],["Don't pull my backpack.","不要拉我的書包。","🎒🚫","What do you say when someone pulls your bag?"],["I can't open my water bottle.","我打不開水壺。","🥤🔒","What can't you open?"],["My teacher is talking.","老師正在說話。","👩‍🏫💬","Who is speaking at the front?"],["Let's build a tower with blocks.","我們用積木蓋一座塔吧。","🧱🏗️","What shall we make with the blocks?"],["Put your lunchbox away.","把你的便當盒收好。","🍱🎒","What should you do with your lunchbox after eating?"],["My parents are here to pick me up.","爸爸媽媽來接我了。","👨‍👩‍👧🚗","Who has arrived to take you home?"]]},{"name":"居家小幫手","icon":"🏠","rows":[["Someone rang the doorbell.","有人按了門鈴。","🚪🔔","What sound tells you someone is at the door?"],["Where is the remote control?","遙控器在哪裡？","📺🎛️","What are you looking for to change the TV channel?"],["Turn off the light, please.","請關燈。","💡⬇️","What should you do before leaving a bright room?"],["Don't touch the power outlet.","不要碰電源插座。","🔌🚫","What should children avoid touching?"],["I need a clean pillowcase.","我需要一個乾淨的枕頭套。","🛏️✨","What needs changing on your pillow?"],["Put your dirty clothes in the basket.","把髒衣服放進洗衣籃。","👕🧺","Where should dirty clothes go?"],["The washing machine is running.","洗衣機正在運轉。","🧺🔄","What appliance is washing the clothes?"],["Help me fold the clothes.","幫我摺衣服。","👕🤝","What can you help me do with clean laundry?"],["Hang this shirt on a hanger.","把這件襯衫掛在衣架上。","👔🪝","How should you store this shirt?"],["Get the dustpan, please.","請拿畚箕。","🧹🪣","What should we use to collect the dust?"],["I spilled some water.","我不小心把水灑出來了。","🥛💦","What happened to the water?"],["Let's wipe the table.","我們擦桌子吧。","🧽🍽️","What should we wipe after eating?"],["Please take out the trash.","請把垃圾拿出去。","🗑️➡️","What should we do when the trash is full?"],["This goes in the recycling bin.","這個應該放進回收桶。","♻️📦","Where does recyclable material go?"],["Put the lid back on.","把蓋子蓋回去。","🫙🔝","What should you do after opening the jar?"],["The floor needs sweeping.","地板需要掃一掃。","🧹🏠","What chore needs doing on a dusty floor?"],["I can't reach the shelf.","我搆不到層架。","📚⬆️","What is too high for you to reach?"],["Please lock the door.","請鎖門。","🚪🔑","What should an adult do to secure the door?"],["Where is my other sock?","我的另一隻襪子在哪裡？","🧦❓","What are you missing from a pair?"],["It's almost bedtime.","快到睡覺時間了。","🛏️🌙","What time is getting close at night?"]]},{"name":"健康照護站","icon":"🩺","rows":[["I have a fever.","我發燒了。","🌡️🥵","How would you tell someone your temperature is high?"],["My tooth hurts.","我的牙齒痛。","🦷😣","What do you say if your tooth aches?"],["I have an earache.","我耳朵痛。","👂😣","What do you say if your ear hurts?"],["My nose is stuffy.","我鼻塞了。","👃🤧","What is wrong if you can't breathe well through your nose?"],["I feel dizzy.","我覺得頭暈。","😵‍💫","How do you feel if the room seems to spin?"],["I have a bruise on my knee.","我的膝蓋瘀青了。","🦵🟣","What happened to your knee after bumping it?"],["I scraped my elbow.","我的手肘擦傷了。","💪🩹","What happened when you fell on your elbow?"],["My finger is bleeding.","我的手指在流血。","👆🩸","What should you tell an adult about your injured finger?"],["This mosquito bite is itchy.","這個蚊子叮的包好癢。","🦟😖","How does the mosquito bite feel?"],["I need a bandage.","我需要一個OK繃。","🩹","What might you need for a small scrape?"],["I'm allergic to peanuts.","我對花生過敏。","🥜🚫","What do you tell someone if you cannot eat peanuts?"],["My throat feels dry.","我的喉嚨很乾。","👄🥤","How does your throat feel when it needs water?"],["Can you check my temperature?","可以幫我量體溫嗎？","🌡️🤝","What should an adult check if you feel hot?"],["I think I'm going to throw up.","我覺得我快吐了。","🤢","What should you tell an adult if you feel like vomiting?"],["I need to rest.","我需要休息。","🛋️💤","What do you need when you're not feeling well?"],["Cover your mouth when you cough.","咳嗽時遮住嘴巴。","😷🤚","What should you do when coughing?"],["I sneezed again.","我又打噴嚏了。","🤧🔁","What just happened to your nose?"],["Put on some sunscreen.","擦一些防曬乳。","☀️🧴","What should you put on before playing in the sun?"],["Let's tell a grown-up.","我們告訴大人吧。","🧒👩","What should we do if someone gets hurt?"],["I feel much better now.","我現在好多了。","😊💚","How are you feeling after resting?"]]},{"name":"安全交通站","icon":"🚦","rows":[["Buckle your seat belt.","繫好安全帶。","🚗🔒","What must you do before the car moves?"],["Hold my hand when we cross.","過馬路時牽著我的手。","🤝🚸","What should you do when crossing the street?"],["Wait for the green light.","等綠燈亮起。","🚦🟢","When is it safe to cross with an adult?"],["Look both ways.","左右都要看。","👀↔️","What should you do before crossing?"],["Use the crosswalk.","走斑馬線。","🚸","Where should we cross the road?"],["Don't go with a stranger.","不要跟陌生人走。","🚶🚫","What should you remember about unknown people?"],["I can't find my mom.","我找不到媽媽。","🧒❓","What should you say to a safe adult if you are separated?"],["I'm lost.","我迷路了。","🗺️❓","What can you say when you don't know where you are?"],["This is an emergency.","這是緊急狀況。","🚨","What do you say when help is urgently needed?"],["Please call for help.","請找人來幫忙。","📞🆘","What should you ask someone to do in an emergency?"],["Keep your helmet on.","把安全帽戴好。","🪖🚲","What should stay on your head while riding?"],["Stay behind the yellow line.","站在黃線後面。","🚉🟡","Where should you stand while waiting for a train?"],["The door is closing.","門正在關閉。","🚪⬅️","What is happening to the train door?"],["Don't touch the hot stove.","不要碰熱爐子。","🔥🚫","What should you avoid in the kitchen?"],["Stay away from the edge.","不要靠近邊緣。","⚠️↔️","Where should you not go near a drop?"],["Stop at the red light.","紅燈要停。","🚦🔴","What should we do when the light is red?"],["Wait for the elevator doors to open.","等電梯門打開。","🛗🚪","What should you wait for before entering?"],["Stand still on the escalator.","站穩在手扶梯上。","🛗👟","What should you do on a moving stairway?"],["Don't push other people.","不要推別人。","🙅👫","What should you not do in a crowd?"],["I know my home address.","我知道家裡的地址。","🏠📍","What information can help a safe adult if you're lost?"]]},{"name":"心情交流屋","icon":"💬","rows":[["I'm worried about tomorrow.","我很擔心明天。","😟📅","How do you feel about tomorrow?"],["I'm bored.","我覺得無聊。","😐","How do you feel when there's nothing interesting to do?"],["I'm nervous about the show.","我對表演感到緊張。","😰🎤","How do you feel before performing?"],["I feel lonely.","我覺得孤單。","😔🪑","How do you feel when you have no one to play with?"],["I'm proud of myself.","我為自己感到驕傲。","🏅😊","How do you feel after doing something difficult?"],["I feel frustrated.","我覺得很挫折。","😤🧩","How do you feel when you keep trying but can't do it?"],["I'm disappointed.","我很失望。","🙁💔","How might you feel when a plan is canceled?"],["I'm embarrassed.","我覺得不好意思。","😳","How do you feel if everyone sees your mistake?"],["I feel jealous.","我覺得嫉妒。","😒🎁","How might you feel when a friend gets something you want?"],["I'm so excited!","我好興奮！","🤩🎉","How do you feel before something fun?"],["Please stop.","請停下來。","✋","What can you say when you want someone to stop?"],["I don't like that.","我不喜歡那樣。","🙅","What can you say if something makes you uncomfortable?"],["Please don't do that again.","請不要再那樣做。","🚫🔁","What can you say when you want an action not to happen again?"],["I need a little space.","我需要一點自己的空間。","↔️🧒","What can you ask for when you want room to calm down?"],["Let's take a deep breath.","我們深呼吸一下吧。","😮‍💨🌬️","What can you do to help yourself relax?"],["Can we try again?","我們可以再試一次嗎？","🔁💪","What can you ask after something doesn't work?"],["Thank you for waiting.","謝謝你等我。","⌛💛","What do you say when someone waits for you?"],["Excuse me.","不好意思。","🙋💬","What do you say politely to get someone's attention?"],["I need your help.","我需要你的幫忙。","🤝🆘","What can you say when you can't do something alone?"],["I love spending time with you.","我喜歡跟你一起度過時間。","👫❤️","What can you say to someone whose company you enjoy?"]]},{"name":"台灣生活街","icon":"🏪","rows":[["Let's go to the convenience store.","我們去便利商店吧。","🏪","Where can we quickly buy a snack?"],["I'd like some soy milk.","我想喝一些豆漿。","🥛🫘","What bean drink would you like?"],["Can I have a steamed bun?","可以給我一個饅頭嗎？","🥟💨","What fluffy steamed bread would you like?"],["I'd like an egg pancake.","我想要一份蛋餅。","🥚🥞","What Taiwanese breakfast would you like?"],["Let's eat dumplings for lunch.","我們午餐吃水餃吧。","🥟🍽️","What shall we eat for lunch?"],["This scallion pancake smells good.","這個蔥油餅聞起來好香。","🫓🌿","How does the scallion pancake smell?"],["We're going to the night market.","我們要去夜市。","🌃🏮","Where are we going to see food stalls at night?"],["Can I have bubble tea without pearls?","我可以喝不加珍珠的奶茶嗎？","🧋🚫","How would you order milk tea without tapioca pearls?"],["That stinky tofu smells strong.","那個臭豆腐味道好重。","🍢👃","What do you notice about the stinky tofu?"],["I'd like a rice ball, please.","我想要一個飯糰。","🍙","What breakfast made of rice would you like?"],["Do you have a receipt?","你有收據嗎？","🧾","What paper proves that you paid?"],["Here's your change.","這是找你的錢。","🪙🤲","What do you say when returning extra money?"],["May I have a bag, please?","可以給我一個袋子嗎？","🛍️","What do you ask for to carry your shopping?"],["Let's take the elevator.","我們搭電梯吧。","🛗","How shall we go to another floor?"],["The escalator is over there.","手扶梯在那邊。","🪜➡️","Where is the moving stairway?"],["A typhoon is coming.","颱風要來了。","🌀🌧️","What kind of storm is approaching?"],["It's raining really hard.","雨下得好大。","🌧️☔","What is the weather like in heavy rain?"],["Don't forget your umbrella.","別忘了你的雨傘。","☂️","What should you bring when it might rain?"],["Let's sort the recycling.","我們來分類回收物吧。","♻️📦","What can we do with paper and plastic before recycling?"],["Please put on your raincoat.","請穿上雨衣。","🌧️🧥","What should you wear to stay dry in the rain?"]]},{"name":"外出探險站","icon":"🧳","rows":[["Where is the public restroom?","公共廁所在哪裡？","🚻❓","What place are you looking for to use the toilet?"],["How much does this ticket cost?","這張票多少錢？","🎫💰","What price do you want to know before getting a ticket?"],["Is this seat taken?","這個座位有人坐嗎？","💺❓","What should you ask before sitting in an empty seat?"],["We missed the bus.","我們錯過公車了。","🚌💨","What happened when the bus left without us?"],["Which way is the exit?","出口往哪個方向？","🚪➡️","What way do you need to find to leave?"],["I need to refill my water bottle.","我的水壺需要再裝水。","🥤💧","What do you need to do when your bottle is empty?"],["Where is the information desk?","服務台在哪裡？","ℹ️❓","Where can we ask someone for directions?"],["Please wait for the next train.","請等下一班火車。","🚆⌛","What should we do if this train is too full?"],["We need to get off here.","我們要在這裡下車。","🚌📍","What do we need to do at our stop?"],["Can we take a break here?","我們可以在這裡休息一下嗎？","🪑⏸️","What can we ask if we're tired while walking?"],["The museum is closed today.","博物館今天沒開。","🏛️🔒","Why can't we visit the museum today?"],["I dropped my ticket.","我的票掉了。","🎫⬇️","What fell out of your hand?"],["Let's look at the map.","我們來看地圖吧。","🗺️👀","What can we look at to find our way?"],["Is it far from here?","離這裡很遠嗎？","📍↔️","What can you ask about how far away a place is?"],["I'd like to sit by the window.","我想坐在靠窗的位置。","🪟💺","Which seat would you prefer?"],["My suitcase is heavy.","我的行李箱很重。","🧳🏋️","How does your suitcase feel when you lift it?"],["Let's check the time.","我們確認一下時間吧。","⌚👀","What should we check to avoid being late?"],["Can I take a picture here?","我可以在這裡拍照嗎？","📸❓","What should you ask before using your camera?"],["I need a bigger bag.","我需要一個更大的袋子。","🛍️⬆️","What do you need if your small bag is full?"],["Let's meet at the entrance.","我們在入口集合吧。","🚪👫","Where shall we meet before going inside?"]]},{"name":"自理生活屋","icon":"👕","rows":[["I can zip up my jacket.","我可以自己拉上外套拉鍊。","🧥⬆️","What can you do with your jacket's zipper?"],["My shoelace came undone.","我的鞋帶鬆開了。","👟➰","What happened to your shoelace?"],["Can you tie my shoelaces?","你可以幫我綁鞋帶嗎？","👟🤝","What help do you need with your shoes?"],["My shirt is inside out.","我的衣服穿反了。","👕🔄","What's wrong if the seams are on the outside?"],["Take off your wet socks.","把濕襪子脫掉。","🧦💧","What should you remove after stepping in water?"],["Put your clothes on the right way.","把衣服穿正。","👕✅","What should you do if your clothes are on backward?"],["I can't reach the zipper.","我搆不到拉鍊。","🧥❓","What part of your clothing is hard to reach?"],["These pants are too tight.","這條褲子太緊了。","👖😣","How do the pants feel?"],["My sleeves are too long.","我的袖子太長了。","👕📏","What part of your shirt is too long?"],["I need a bigger pair of shoes.","我需要一雙大一點的鞋。","👟⬆️","What do you need when your shoes are too small?"],["Can I wear my pajamas now?","我現在可以穿睡衣嗎？","👕🌙","What would you like to wear before bed?"],["Please hang up your coat.","請把外套掛好。","🧥🪝","Where should your coat go when you come inside?"],["Put your hat in your bag.","把帽子放進包包。","🧢🎒","Where should we put your hat?"],["I can button my shirt.","我會自己扣襯衫釦子。","👔🔘","What can you do with the buttons?"],["I need to change into dry clothes.","我需要換上乾衣服。","👕☀️","What should you do if your clothes are soaked?"],["I can pour my own water.","我可以自己倒水。","🥛💧","What can you do for yourself when thirsty?"],["I ate all my lunch.","我把午餐吃完了。","🍱✅","What happened to all the food on your plate?"],["I'm full now.","我現在吃飽了。","😋🍽️","How do you feel after eating enough?"],["Please cut it into smaller pieces.","請把它切成小一點的塊。","🔪🍎","What can you ask if the food is too big to eat?"],["Let me try by myself.","讓我自己試試看。","🧒💪","What can you say when you want to do something on your own?"]]},{"name":"朋友合作屋","icon":"🤝","rows":[["Can I join your game?","我可以加入你們的遊戲嗎？","🧒🎲","What do you ask when friends are playing a game?"],["Would you like to play with me?","你想跟我一起玩嗎？","👫🧸","How can you invite a friend to play?"],["Please share the crayons.","請一起分享蠟筆。","🖍️🤝","What should we do when there's one set of crayons?"],["Let's clean up together.","我們一起收拾吧。","🧺👫","What shall we do after playing?"],["We can help each other.","我們可以互相幫忙。","🤝💛","How can we finish a difficult task together?"],["Can I have a turn after you?","你玩完後可以輪到我嗎？","🔄🙋","What can you ask while waiting for a toy?"],["Please give it back.","請把它還給我。","🧸↩️","What can you say when someone has your toy?"],["That was an accident.","那是不小心的。","😮💥","What can you say if something wasn't done on purpose?"],["I'm sorry I hurt your feelings.","對不起，我傷到你的感受了。","💔🙏","What can you say after upsetting a friend?"],["I forgive you.","我原諒你。","🤝😊","What can you say when accepting someone's apology?"],["That belongs to my friend.","那是我朋友的東西。","🧸👫","Whose thing is it?"],["Let's make a fair rule.","我們訂一個公平的規則吧。","⚖️🎲","What can we agree on before playing?"],["Please use a quiet voice.","請小聲說話。","🤫💬","How should we speak in a quiet place?"],["I'm listening to you.","我正在聽你說。","👂💬","What can you say to show someone you are paying attention?"],["Can you show me how?","你可以教我怎麼做嗎？","👀🤲","What can you ask if you need to learn how to do something?"],["We did it together!","我們一起完成了！","🎉🤝","What can you say after finishing a project as a team?"],["I'm happy for you.","我替你感到開心。","😊🏆","What can you say when your friend achieves something?"],["Let's invite everyone.","我們邀請大家一起來吧。","🧒👧👦","Who should we invite to our game?"],["Can we choose a different game?","我們可以選別的遊戲嗎？","🎲🔁","What can you ask if you want to play something else?"],["See you next time!","下次見！","👋📅","What do you say when leaving a friend until another day?"]]}];
lifeCatalog.forEach((l,i)=>{const t=lifeStart+i;lessons.push({name:l.name,icon:l.icon,scene:l.icon,questions:l.rows.map(([en,zh,visual,npc],j)=>({id:t*20+j,topic:t,frame:Math.floor(j/5),item:j%5,en,zh,npc,visual,life:true}))})});

// V3.5: fifteen new visual situations in each of the 27 earlier themes.
const refreshedQuestions=[{"t":1,"id":25,"en":"I'm pouring milk into a glass.","zh":"我正在把牛奶倒進杯子。","npc":"What are you doing with the milk?"},{"t":1,"id":26,"en":"The toast is ready.","zh":"吐司烤好了。","npc":"Is the toast ready?"},{"t":1,"id":27,"en":"Can I have some jam?","zh":"可以給我一些果醬嗎？","npc":"What would you like on your toast?"},{"t":1,"id":28,"en":"Let's peel this banana.","zh":"我們把這根香蕉剝皮吧。","npc":"What shall we do with the banana?"},{"t":1,"id":29,"en":"My cereal is crunchy.","zh":"我的麥片脆脆的。","npc":"How does the cereal taste?"},{"t":1,"id":30,"en":"I'm spreading butter on bread.","zh":"我正在麵包上抹奶油。","npc":"What are you spreading on the bread?"},{"t":1,"id":31,"en":"Please pass me the honey.","zh":"請把蜂蜜遞給我。","npc":"What would you like me to pass?"},{"t":1,"id":32,"en":"These pancakes look delicious.","zh":"這些鬆餅看起來很好吃。","npc":"How do the pancakes look?"},{"t":1,"id":33,"en":"I spilled my juice.","zh":"我把果汁打翻了。","npc":"What happened to your juice?"},{"t":1,"id":34,"en":"I'm cleaning the breakfast table.","zh":"我正在清理早餐餐桌。","npc":"What are you doing after breakfast?"},{"t":1,"id":35,"en":"This egg is still hot.","zh":"這顆蛋還很燙。","npc":"Is the egg cool enough to eat?"},{"t":1,"id":36,"en":"I'll drink some water first.","zh":"我先喝一些水。","npc":"What will you drink first?"},{"t":1,"id":37,"en":"Can I have another piece of toast?","zh":"可以再給我一片吐司嗎？","npc":"Would you like more toast?"},{"t":1,"id":38,"en":"I made a breakfast sandwich.","zh":"我做了一個早餐三明治。","npc":"What did you make for breakfast?"},{"t":1,"id":39,"en":"Please put your plate away.","zh":"請把你的盤子收好。","npc":"What should you do with your plate?"},{"t":2,"id":45,"en":"I'm brushing my teeth.","zh":"我正在刷牙。","npc":"What are you doing with your toothbrush?"},{"t":2,"id":46,"en":"Wash your hands with soap.","zh":"用肥皂洗手。","npc":"How should we clean our hands?"},{"t":2,"id":47,"en":"Dry your hands with a towel.","zh":"用毛巾把手擦乾。","npc":"How should we dry our hands?"},{"t":2,"id":48,"en":"I'm combing my hair.","zh":"我正在梳頭髮。","npc":"What are you doing with your comb?"},{"t":2,"id":49,"en":"Rinse the shampoo out.","zh":"把洗髮精沖乾淨。","npc":"What should you do after washing your hair?"},{"t":2,"id":50,"en":"Turn off the tap.","zh":"把水龍頭關掉。","npc":"What should you do when you finish washing?"},{"t":2,"id":51,"en":"I need to use the toilet.","zh":"我要上廁所。","npc":"Where do you need to go?"},{"t":2,"id":52,"en":"Please flush the toilet.","zh":"請沖馬桶。","npc":"What should you do after using the toilet?"},{"t":2,"id":53,"en":"The mirror is foggy.","zh":"鏡子起霧了。","npc":"What happened to the mirror?"},{"t":2,"id":54,"en":"Put toothpaste on the toothbrush.","zh":"把牙膏擠到牙刷上。","npc":"What goes on the toothbrush?"},{"t":2,"id":55,"en":"Spit the toothpaste into the sink.","zh":"把牙膏泡沫吐到洗手台裡。","npc":"Where should you spit the toothpaste?"},{"t":2,"id":56,"en":"I'm washing my face.","zh":"我正在洗臉。","npc":"What are you doing at the sink?"},{"t":2,"id":57,"en":"The towel is wet.","zh":"毛巾濕了。","npc":"Is the towel dry?"},{"t":2,"id":58,"en":"Hang the towel on the hook.","zh":"把毛巾掛在掛鉤上。","npc":"Where should you hang the towel?"},{"t":2,"id":59,"en":"The bathtub is full of bubbles.","zh":"浴缸裡有好多泡泡。","npc":"What is in the bathtub?"},{"t":3,"id":65,"en":"These shoes are too small.","zh":"這雙鞋太小了。","npc":"How do the shoes fit?"},{"t":3,"id":66,"en":"I like the blue jacket better.","zh":"我比較喜歡藍色外套。","npc":"Which jacket do you prefer?"},{"t":3,"id":67,"en":"Can I try on this dress?","zh":"我可以試穿這件洋裝嗎？","npc":"What would you like to try on?"},{"t":3,"id":68,"en":"Where is the fitting room?","zh":"試衣間在哪裡？","npc":"Where can we try the clothes on?"},{"t":3,"id":69,"en":"This sweater feels soft.","zh":"這件毛衣摸起來很柔軟。","npc":"How does the sweater feel?"},{"t":3,"id":70,"en":"I'd like a red cap.","zh":"我想要一頂紅色帽子。","npc":"What color cap would you like?"},{"t":3,"id":71,"en":"These boots keep my feet warm.","zh":"這雙靴子讓我的腳很暖和。","npc":"Why do you like the boots?"},{"t":3,"id":72,"en":"I need a raincoat for rainy days.","zh":"下雨天我需要雨衣。","npc":"What do you need for wet weather?"},{"t":3,"id":73,"en":"This scarf is colorful.","zh":"這條圍巾色彩繽紛。","npc":"What do you notice about the scarf?"},{"t":3,"id":74,"en":"Can you find matching gloves?","zh":"你可以找到成對的手套嗎？","npc":"What should we find for winter?"},{"t":3,"id":75,"en":"How much is this T-shirt?","zh":"這件T恤多少錢？","npc":"What price would you like to know?"},{"t":3,"id":76,"en":"Please fold the trousers.","zh":"請把長褲摺好。","npc":"What should we do with the trousers?"},{"t":3,"id":77,"en":"I'll wear these sandals today.","zh":"我今天要穿這雙涼鞋。","npc":"Which shoes will you wear today?"},{"t":3,"id":78,"en":"The skirt has little flowers.","zh":"裙子上有小花。","npc":"What pattern is on the skirt?"},{"t":3,"id":79,"en":"Let's pay at the counter.","zh":"我們去櫃檯結帳吧。","npc":"Where should we pay?"},{"t":6,"id":125,"en":"Let's build a tall tower.","zh":"我們來蓋一座高塔吧。","npc":"What should we build with blocks?"},{"t":6,"id":126,"en":"The wheels are spinning.","zh":"輪子正在轉動。","npc":"What are the wheels doing?"},{"t":6,"id":127,"en":"I'm putting the puzzle together.","zh":"我正在拼拼圖。","npc":"What are you doing with the pieces?"},{"t":6,"id":128,"en":"Can you wind up the toy?","zh":"你可以幫玩具上發條嗎？","npc":"How can we make the toy move?"},{"t":6,"id":129,"en":"My teddy bear needs a hug.","zh":"我的泰迪熊需要一個擁抱。","npc":"What does your teddy bear need?"},{"t":6,"id":130,"en":"Let's fly the kite outside.","zh":"我們去外面放風箏吧。","npc":"Where can we fly the kite?"},{"t":6,"id":131,"en":"This toy makes music.","zh":"這個玩具會發出音樂。","npc":"What sound does the toy make?"},{"t":6,"id":132,"en":"I want to blow some bubbles.","zh":"我想吹泡泡。","npc":"What would you like to blow?"},{"t":6,"id":133,"en":"The doll is wearing a pink dress.","zh":"娃娃穿著粉紅色洋裝。","npc":"What is the doll wearing?"},{"t":6,"id":134,"en":"Let's roll the dice.","zh":"我們擲骰子吧。","npc":"What should we roll?"},{"t":6,"id":135,"en":"I lost one of the puzzle pieces.","zh":"我弄丟了一片拼圖。","npc":"What is missing from your puzzle?"},{"t":6,"id":136,"en":"Can I borrow your toy train?","zh":"我可以借你的玩具火車嗎？","npc":"What toy would you like to borrow?"},{"t":6,"id":137,"en":"I'm making a paper airplane.","zh":"我正在摺紙飛機。","npc":"What are you making with paper?"},{"t":6,"id":138,"en":"This stuffed penguin is cuddly.","zh":"這隻絨毛企鵝抱起來很舒服。","npc":"How does the stuffed penguin feel?"},{"t":6,"id":139,"en":"Put the toys back in the box.","zh":"把玩具放回箱子。","npc":"Where should the toys go?"},{"t":7,"id":145,"en":"This watermelon is huge.","zh":"這顆西瓜好大。","npc":"How big is the watermelon?"},{"t":7,"id":146,"en":"I'm smelling a ripe mango.","zh":"我正在聞一顆熟芒果。","npc":"What fruit are you smelling?"},{"t":7,"id":147,"en":"The strawberries are sweet.","zh":"草莓很甜。","npc":"How do the strawberries taste?"},{"t":7,"id":148,"en":"Let's wash the blueberries.","zh":"我們把藍莓洗一洗吧。","npc":"What should we wash?"},{"t":7,"id":149,"en":"Can you slice the pineapple?","zh":"你可以切鳳梨嗎？","npc":"What fruit needs slicing?"},{"t":7,"id":150,"en":"The lemon tastes sour.","zh":"檸檬吃起來酸酸的。","npc":"How does the lemon taste?"},{"t":7,"id":151,"en":"I'm putting cherries in a bowl.","zh":"我正在把櫻桃放進碗裡。","npc":"Where are you putting the cherries?"},{"t":7,"id":152,"en":"This kiwi is green inside.","zh":"這顆奇異果裡面是綠色的。","npc":"What color is the inside of the kiwi?"},{"t":7,"id":153,"en":"I'd like a bunch of bananas.","zh":"我想要一串香蕉。","npc":"What fruit would you like a bunch of?"},{"t":7,"id":154,"en":"Let's weigh these dragon fruits.","zh":"我們來秤火龍果吧。","npc":"What should we weigh?"},{"t":7,"id":155,"en":"The coconut has a hard shell.","zh":"椰子的外殼很硬。","npc":"What is the outside of the coconut like?"},{"t":7,"id":156,"en":"I'll choose the biggest papaya.","zh":"我要挑最大的木瓜。","npc":"Which papaya will you choose?"},{"t":7,"id":157,"en":"The fruit basket is full.","zh":"水果籃裝滿了。","npc":"Is the fruit basket empty?"},{"t":7,"id":158,"en":"I'm squeezing an orange.","zh":"我正在榨柳橙汁。","npc":"What are you doing with the orange?"},{"t":7,"id":159,"en":"Can I taste a piece of melon?","zh":"我可以試吃一塊哈密瓜嗎？","npc":"What would you like to taste?"},{"t":8,"id":165,"en":"Push the shopping cart.","zh":"推購物車。","npc":"What should we push around the store?"},{"t":8,"id":166,"en":"Let's check the shopping list.","zh":"我們看看購物清單吧。","npc":"What should we check before shopping?"},{"t":8,"id":167,"en":"The shelf is empty.","zh":"貨架空了。","npc":"What do you notice about the shelf?"},{"t":8,"id":168,"en":"I found the yogurt.","zh":"我找到優格了。","npc":"What did you find in the fridge?"},{"t":8,"id":169,"en":"Put the apples in the basket.","zh":"把蘋果放進購物籃。","npc":"Where should the apples go?"},{"t":8,"id":170,"en":"This bag of rice is heavy.","zh":"這袋米很重。","npc":"How does the bag of rice feel?"},{"t":8,"id":171,"en":"Can we buy some carrots?","zh":"我們可以買一些胡蘿蔔嗎？","npc":"What vegetables would you like?"},{"t":8,"id":172,"en":"The milk is in the refrigerator.","zh":"牛奶在冰箱裡。","npc":"Where is the milk?"},{"t":8,"id":173,"en":"I'm choosing a box of cereal.","zh":"我正在挑一盒麥片。","npc":"What are you choosing?"},{"t":8,"id":174,"en":"Let's compare the prices.","zh":"我們來比價吧。","npc":"What should we compare before buying?"},{"t":8,"id":175,"en":"We need a carton of eggs.","zh":"我們需要一盒雞蛋。","npc":"What do we need for breakfast?"},{"t":8,"id":176,"en":"Please wait in line.","zh":"請排隊等候。","npc":"What should we do at the checkout?"},{"t":8,"id":177,"en":"Scan the barcode, please.","zh":"請掃描條碼。","npc":"What should the cashier scan?"},{"t":8,"id":178,"en":"I'll carry the groceries.","zh":"我來提買好的東西。","npc":"Who will carry the groceries?"},{"t":8,"id":179,"en":"Don't forget the reusable bag.","zh":"別忘了環保購物袋。","npc":"What should we bring for shopping?"},{"t":9,"id":185,"en":"Could we see the menu?","zh":"可以給我們看菜單嗎？","npc":"What do you need before ordering?"},{"t":9,"id":186,"en":"I'd like a table for three.","zh":"我想要一張三人桌。","npc":"How many people need a table?"},{"t":9,"id":187,"en":"This soup smells wonderful.","zh":"這碗湯聞起來很香。","npc":"How does the soup smell?"},{"t":9,"id":188,"en":"My noodles are too spicy.","zh":"我的麵太辣了。","npc":"How do your noodles taste?"},{"t":9,"id":189,"en":"Can I have some more water?","zh":"可以再給我一些水嗎？","npc":"What would you like to drink more of?"},{"t":9,"id":190,"en":"Please bring me a napkin.","zh":"請拿一張餐巾紙給我。","npc":"What would you like to wipe your mouth?"},{"t":9,"id":191,"en":"Let's share the pizza.","zh":"我們一起分享披薩吧。","npc":"What can we share at the table?"},{"t":9,"id":192,"en":"I'm using chopsticks.","zh":"我正在用筷子。","npc":"What are you eating with?"},{"t":9,"id":193,"en":"The waiter is bringing our food.","zh":"服務生正在送餐。","npc":"Who is bringing our food?"},{"t":9,"id":194,"en":"Please put the sauce on the side.","zh":"請把醬料另外放。","npc":"Where would you like the sauce?"},{"t":9,"id":195,"en":"Can I have the children's meal?","zh":"可以給我一份兒童餐嗎？","npc":"Which meal would you like?"},{"t":9,"id":196,"en":"The fries are crispy.","zh":"薯條很酥脆。","npc":"How do the fries taste?"},{"t":9,"id":197,"en":"I'm cutting my food.","zh":"我正在切食物。","npc":"What are you doing with your food?"},{"t":9,"id":198,"en":"Could we have the bill, please?","zh":"可以幫我們結帳嗎？","npc":"What would you ask for after eating?"},{"t":9,"id":199,"en":"Let's take the leftovers home.","zh":"我們把剩下的餐點帶回家吧。","npc":"What should we do with the leftover food?"},{"t":10,"id":205,"en":"I can smell fresh coffee.","zh":"我聞到新鮮咖啡的味道。","npc":"What can you smell in the cafe?"},{"t":10,"id":206,"en":"Could I have a glass of milk?","zh":"可以給我一杯牛奶嗎？","npc":"What drink would you like?"},{"t":10,"id":207,"en":"This cocoa is warm.","zh":"這杯可可溫溫的。","npc":"How does the cocoa feel?"},{"t":10,"id":208,"en":"I'd like a blueberry muffin.","zh":"我想要一個藍莓瑪芬。","npc":"What kind of muffin would you like?"},{"t":10,"id":209,"en":"Let's sit at the round table.","zh":"我們坐在圓桌旁吧。","npc":"Where should we sit?"},{"t":10,"id":210,"en":"I'm stirring the hot chocolate.","zh":"我正在攪拌熱巧克力。","npc":"What are you stirring?"},{"t":10,"id":211,"en":"The barista is making a latte.","zh":"咖啡師正在做拿鐵。","npc":"What is the barista making?"},{"t":10,"id":212,"en":"Can you put a lid on my cup?","zh":"你可以幫我的杯子蓋上蓋子嗎？","npc":"What does your takeaway cup need?"},{"t":10,"id":213,"en":"I want a piece of banana bread.","zh":"我想要一片香蕉麵包。","npc":"What snack would you like?"},{"t":10,"id":214,"en":"Please bring two small spoons.","zh":"請拿兩支小湯匙。","npc":"What utensils would you like?"},{"t":10,"id":215,"en":"The ice cubes are melting.","zh":"冰塊正在融化。","npc":"What is happening to the ice cubes?"},{"t":10,"id":216,"en":"This cookie is shaped like a star.","zh":"這塊餅乾是星星形狀的。","npc":"What shape is the cookie?"},{"t":10,"id":217,"en":"Can we sit outdoors?","zh":"我們可以坐在戶外嗎？","npc":"Where would you like to sit?"},{"t":10,"id":218,"en":"Let's choose something from the display.","zh":"我們從展示櫃選一樣吧。","npc":"Where can we choose a pastry?"},{"t":10,"id":219,"en":"I'll carry the tray carefully.","zh":"我會小心端托盤。","npc":"How will you carry the tray?"},{"t":11,"id":225,"en":"I'm washing the vegetables.","zh":"我正在洗蔬菜。","npc":"What are you doing with the vegetables?"},{"t":11,"id":226,"en":"Please crack an egg into the bowl.","zh":"請把蛋打進碗裡。","npc":"What should go into the bowl?"},{"t":11,"id":227,"en":"Let's mix the batter.","zh":"我們攪拌麵糊吧。","npc":"What should we mix?"},{"t":11,"id":228,"en":"The water is boiling.","zh":"水正在沸騰。","npc":"What is happening in the pot?"},{"t":11,"id":229,"en":"An adult is chopping onions.","zh":"大人正在切洋蔥。","npc":"Who is preparing the onions?"},{"t":11,"id":230,"en":"I'm measuring the flour.","zh":"我正在量麵粉。","npc":"What are you measuring?"},{"t":11,"id":231,"en":"Put the bread in the toaster.","zh":"把麵包放進烤麵包機。","npc":"Where should the bread go?"},{"t":11,"id":232,"en":"Open the fridge, please.","zh":"請打開冰箱。","npc":"What should we open to get cold food?"},{"t":11,"id":233,"en":"Let's set the table for dinner.","zh":"我們來擺晚餐的餐具吧。","npc":"What should we prepare before dinner?"},{"t":11,"id":234,"en":"The rice cooker is finished.","zh":"電子鍋煮好了。","npc":"Is the rice ready?"},{"t":11,"id":235,"en":"I'm peeling a carrot.","zh":"我正在削胡蘿蔔皮。","npc":"What are you peeling?"},{"t":11,"id":236,"en":"Pour the soup into the bowl.","zh":"把湯倒進碗裡。","npc":"Where should the soup go?"},{"t":11,"id":237,"en":"Please put on an apron.","zh":"請穿上圍裙。","npc":"What should you wear while cooking?"},{"t":11,"id":238,"en":"The oven mitt protects your hands.","zh":"隔熱手套可以保護你的手。","npc":"What protects your hands from heat?"},{"t":11,"id":239,"en":"Let's rinse the dishes.","zh":"我們沖洗餐具吧。","npc":"What should we do with the dirty dishes?"},{"t":12,"id":245,"en":"Please speak softly in the library.","zh":"請在圖書館輕聲說話。","npc":"How should we speak in the library?"},{"t":12,"id":246,"en":"I'm turning the page.","zh":"我正在翻頁。","npc":"What are you doing with the book?"},{"t":12,"id":247,"en":"Let's find a book about animals.","zh":"我們找一本動物的書吧。","npc":"What kind of book should we find?"},{"t":12,"id":248,"en":"Can I borrow this book?","zh":"我可以借這本書嗎？","npc":"What would you like to ask the librarian?"},{"t":12,"id":249,"en":"The librarian is scanning my book.","zh":"圖書館員正在掃描我的書。","npc":"What is the librarian doing?"},{"t":12,"id":250,"en":"I need my library card.","zh":"我需要我的圖書證。","npc":"What do you need to borrow a book?"},{"t":12,"id":251,"en":"Let's return these books.","zh":"我們把這些書還回去吧。","npc":"What should we do with the borrowed books?"},{"t":12,"id":252,"en":"This book has beautiful pictures.","zh":"這本書有漂亮的圖片。","npc":"What do you like about the book?"},{"t":12,"id":253,"en":"I'm reading on the little sofa.","zh":"我正在小沙發上看書。","npc":"Where are you reading?"},{"t":12,"id":254,"en":"Put the bookmark between the pages.","zh":"把書籤夾在書頁間。","npc":"Where does the bookmark belong?"},{"t":12,"id":255,"en":"The books are on the top shelf.","zh":"書在最上層的架子上。","npc":"Where are the books?"},{"t":12,"id":256,"en":"Can you read this story to me?","zh":"你可以唸這個故事給我聽嗎？","npc":"What would you like me to read?"},{"t":12,"id":257,"en":"Let's look at the globe.","zh":"我們看看地球儀吧。","npc":"What can help us find countries?"},{"t":12,"id":258,"en":"The book has a torn page.","zh":"這本書有一頁破了。","npc":"What happened to the page?"},{"t":12,"id":259,"en":"I'm choosing a new book to read.","zh":"我正在挑一本新書讀。","npc":"What are you choosing?"},{"t":13,"id":265,"en":"The puppy is wagging its tail.","zh":"小狗正在搖尾巴。","npc":"What is the puppy doing?"},{"t":13,"id":266,"en":"The kitten is sleeping in a basket.","zh":"小貓在籃子裡睡覺。","npc":"Where is the kitten sleeping?"},{"t":13,"id":267,"en":"Let's give the rabbit some hay.","zh":"我們給兔子一些乾草吧。","npc":"What should the rabbit eat?"},{"t":13,"id":268,"en":"The hamster is running on its wheel.","zh":"倉鼠正在跑滾輪。","npc":"What is the hamster doing?"},{"t":13,"id":269,"en":"I'm watching the fish swim.","zh":"我正在看魚游泳。","npc":"What are you watching in the tank?"},{"t":13,"id":270,"en":"Please fill the dog's water bowl.","zh":"請幫狗狗的水碗裝水。","npc":"What needs to be filled?"},{"t":13,"id":271,"en":"The parrot is sitting on a perch.","zh":"鸚鵡站在棲木上。","npc":"Where is the parrot sitting?"},{"t":13,"id":272,"en":"Can I pet this gentle dog?","zh":"我可以摸摸這隻溫和的狗嗎？","npc":"What would you like to ask the owner?"},{"t":13,"id":273,"en":"The turtle is eating a leaf.","zh":"烏龜正在吃葉子。","npc":"What is the turtle eating?"},{"t":13,"id":274,"en":"Let's brush the dog's fur.","zh":"我們幫狗狗梳毛吧。","npc":"What should we do to the dog's fur?"},{"t":13,"id":275,"en":"The cat is playing with yarn.","zh":"貓正在玩毛線。","npc":"What is the cat playing with?"},{"t":13,"id":276,"en":"I need food for my guinea pig.","zh":"我需要天竺鼠的飼料。","npc":"What does your guinea pig need?"},{"t":13,"id":277,"en":"This leash is for my dog.","zh":"這條牽繩是給我的狗用的。","npc":"Who is the leash for?"},{"t":13,"id":278,"en":"The bird is chirping.","zh":"小鳥正在啾啾叫。","npc":"What sound does the bird make?"},{"t":13,"id":279,"en":"Let's clean the rabbit's cage.","zh":"我們清理兔子的籠子吧。","npc":"What should we clean?"},{"t":14,"id":285,"en":"The monkey is climbing a tree.","zh":"猴子正在爬樹。","npc":"What is the monkey doing?"},{"t":14,"id":286,"en":"The penguin is waddling.","zh":"企鵝正搖搖擺擺地走。","npc":"How is the penguin walking?"},{"t":14,"id":287,"en":"The hippo is resting in the water.","zh":"河馬正在水裡休息。","npc":"Where is the hippo resting?"},{"t":14,"id":288,"en":"The bear is looking for food.","zh":"熊正在找食物。","npc":"What is the bear doing?"},{"t":14,"id":289,"en":"The kangaroo has a baby in its pouch.","zh":"袋鼠的育兒袋裡有寶寶。","npc":"Where is the baby kangaroo?"},{"t":14,"id":290,"en":"The tiger has black stripes.","zh":"老虎有黑色條紋。","npc":"What pattern is on the tiger?"},{"t":14,"id":291,"en":"The flamingo stands on one leg.","zh":"紅鶴單腳站立。","npc":"How is the flamingo standing?"},{"t":14,"id":292,"en":"The crocodile is lying in the sun.","zh":"鱷魚正在曬太陽。","npc":"Where is the crocodile resting?"},{"t":14,"id":293,"en":"The peacock has opened its tail.","zh":"孔雀開屏了。","npc":"What has the peacock opened?"},{"t":14,"id":294,"en":"The ostrich has a long neck.","zh":"鴕鳥有長長的脖子。","npc":"What do you notice about the ostrich?"},{"t":14,"id":295,"en":"The koala is hugging a tree.","zh":"無尾熊抱著樹。","npc":"What is the koala holding?"},{"t":14,"id":296,"en":"The owl has big eyes.","zh":"貓頭鷹有大大的眼睛。","npc":"What do you notice about the owl?"},{"t":14,"id":297,"en":"The seal is swimming underwater.","zh":"海豹正在水下游泳。","npc":"Where is the seal swimming?"},{"t":14,"id":298,"en":"The rhinoceros has a horn.","zh":"犀牛有一隻角。","npc":"What is on the rhinoceros's nose?"},{"t":14,"id":299,"en":"Let's look at the zoo map.","zh":"我們看看動物園的地圖吧。","npc":"What should we look at to find the animals?"},{"t":15,"id":305,"en":"The bus is arriving at the stop.","zh":"公車正在進站。","npc":"What is arriving at the stop?"},{"t":15,"id":306,"en":"We're waiting on the platform.","zh":"我們正在月台上等候。","npc":"Where are we waiting?"},{"t":15,"id":307,"en":"Please tap your travel card.","zh":"請感應你的交通卡。","npc":"What should you do at the gate?"},{"t":15,"id":308,"en":"The driver is opening the bus doors.","zh":"司機正在打開公車門。","npc":"What is the driver doing?"},{"t":15,"id":309,"en":"I'm sitting on the train.","zh":"我坐在火車上。","npc":"Where are you sitting?"},{"t":15,"id":310,"en":"Let's give this seat to an older person.","zh":"我們把這個座位讓給長輩吧。","npc":"Who could use this seat?"},{"t":15,"id":311,"en":"The bus is crowded.","zh":"公車很擁擠。","npc":"How crowded is the bus?"},{"t":15,"id":312,"en":"The taxi is waiting at the curb.","zh":"計程車在路邊等候。","npc":"Where is the taxi waiting?"},{"t":15,"id":313,"en":"Which train goes downtown?","zh":"哪一班火車去市中心？","npc":"What route would you like to know?"},{"t":15,"id":314,"en":"We're going across a bridge.","zh":"我們正在過橋。","npc":"What are we crossing?"},{"t":15,"id":315,"en":"The subway is very fast.","zh":"捷運開得很快。","npc":"How fast is the subway?"},{"t":15,"id":316,"en":"Let's buy a train ticket.","zh":"我們買一張火車票吧。","npc":"What do we need before boarding?"},{"t":15,"id":317,"en":"This bus has two floors.","zh":"這台公車有兩層。","npc":"What is special about this bus?"},{"t":15,"id":318,"en":"The tram is running on rails.","zh":"電車在鐵軌上行駛。","npc":"Where does the tram run?"},{"t":15,"id":319,"en":"Please keep your bag on your lap.","zh":"請把包包放在腿上。","npc":"Where should your bag go on a crowded bus?"},{"t":16,"id":325,"en":"I'm putting on my bike helmet.","zh":"我正在戴自行車安全帽。","npc":"What are you putting on?"},{"t":16,"id":326,"en":"Let's check the bicycle tires.","zh":"我們檢查自行車輪胎吧。","npc":"What should we check before riding?"},{"t":16,"id":327,"en":"The front tire is flat.","zh":"前輪沒氣了。","npc":"What's wrong with the front tire?"},{"t":16,"id":328,"en":"Can you pump up the tire?","zh":"你可以幫輪胎打氣嗎？","npc":"What should we do with the flat tire?"},{"t":16,"id":329,"en":"The bike has training wheels.","zh":"這輛自行車有輔助輪。","npc":"What helps a beginner stay balanced?"},{"t":16,"id":330,"en":"I'm ringing the bicycle bell.","zh":"我正在按自行車鈴鐺。","npc":"What are you ringing?"},{"t":16,"id":331,"en":"Please hold the handlebars.","zh":"請握住車把。","npc":"What should you hold while riding?"},{"t":16,"id":332,"en":"Let's ride on the bike path.","zh":"我們在自行車道上騎吧。","npc":"Where should we ride?"},{"t":16,"id":333,"en":"I'm stopping with the brakes.","zh":"我正在用煞車停下。","npc":"How are you stopping?"},{"t":16,"id":334,"en":"The mechanic is fixing the chain.","zh":"修車師傅正在修理鍊條。","npc":"What is the mechanic fixing?"},{"t":16,"id":335,"en":"Can I try this little bike?","zh":"我可以試騎這輛小自行車嗎？","npc":"Which bike would you like to try?"},{"t":16,"id":336,"en":"The bike seat is too high.","zh":"自行車座墊太高了。","npc":"What's wrong with the seat?"},{"t":16,"id":337,"en":"Let's park the bike in the rack.","zh":"我們把自行車停在車架上吧。","npc":"Where should we park the bike?"},{"t":16,"id":338,"en":"The bicycle light is shining.","zh":"自行車燈亮著。","npc":"What is shining on the bicycle?"},{"t":16,"id":339,"en":"Carry a water bottle on your ride.","zh":"騎車時帶上水壺。","npc":"What should you bring to drink?"},{"t":17,"id":345,"en":"I'm kicking the soccer ball.","zh":"我正在踢足球。","npc":"What are you doing with the soccer ball?"},{"t":17,"id":346,"en":"She is shooting a basketball.","zh":"她正在投籃。","npc":"What is she doing with the basketball?"},{"t":17,"id":347,"en":"He hit the tennis ball.","zh":"他擊中了網球。","npc":"What did he hit?"},{"t":17,"id":348,"en":"Catch the baseball with your glove.","zh":"用手套接棒球。","npc":"How should you catch the baseball?"},{"t":17,"id":349,"en":"The shuttlecock is flying.","zh":"羽球飛起來了。","npc":"What is flying over the net?"},{"t":17,"id":350,"en":"Let's stretch before we play.","zh":"我們運動前伸展一下吧。","npc":"What should we do before playing?"},{"t":17,"id":351,"en":"I'm jumping over a rope.","zh":"我正在跳繩。","npc":"What are you jumping over?"},{"t":17,"id":352,"en":"We are running a race.","zh":"我們正在賽跑。","npc":"What are we doing on the track?"},{"t":17,"id":353,"en":"Please pass the ball to me.","zh":"請把球傳給我。","npc":"What would you like me to pass?"},{"t":17,"id":354,"en":"The goalkeeper stopped the ball.","zh":"守門員擋住了球。","npc":"What did the goalkeeper do?"},{"t":17,"id":355,"en":"Let's take a water break.","zh":"我們休息一下喝水吧。","npc":"What should we do when we're thirsty?"},{"t":17,"id":356,"en":"I'm rolling a bowling ball.","zh":"我正在滾保齡球。","npc":"What are you rolling?"},{"t":17,"id":357,"en":"She is balancing on one foot.","zh":"她正用一隻腳保持平衡。","npc":"How is she balancing?"},{"t":17,"id":358,"en":"The team is cheering.","zh":"隊員們正在歡呼。","npc":"What is the team doing?"},{"t":17,"id":359,"en":"We shook hands after the game.","zh":"比賽後我們握手。","npc":"What did we do when the game ended?"},{"t":18,"id":365,"en":"I'm putting on my goggles.","zh":"我正在戴蛙鏡。","npc":"What are you putting on your eyes?"},{"t":18,"id":366,"en":"Let's sit by the shallow pool.","zh":"我們坐在淺水池旁吧。","npc":"Where should we sit?"},{"t":18,"id":367,"en":"My feet are splashing the water.","zh":"我的腳正在濺起水花。","npc":"What are your feet doing?"},{"t":18,"id":368,"en":"I'm floating on my back with help.","zh":"我在別人幫助下仰漂。","npc":"How are you floating?"},{"t":18,"id":369,"en":"The swimming teacher is showing us how to kick.","zh":"游泳老師正在教我們踢水。","npc":"What is the teacher showing us?"},{"t":18,"id":370,"en":"Please walk around the pool.","zh":"請在泳池旁用走的。","npc":"How should you move around the pool?"},{"t":18,"id":371,"en":"The lifeguard is watching the swimmers.","zh":"救生員正在看著游泳的人。","npc":"What is the lifeguard doing?"},{"t":18,"id":372,"en":"I'm holding the kickboard.","zh":"我正拿著浮板。","npc":"What are you holding?"},{"t":18,"id":373,"en":"Let's get out using the steps.","zh":"我們從階梯離開泳池吧。","npc":"How should we get out of the pool?"},{"t":18,"id":374,"en":"My swim cap is on.","zh":"我戴好泳帽了。","npc":"What is on your head?"},{"t":18,"id":375,"en":"I'm drying off after swimming.","zh":"我游完泳正在擦乾身體。","npc":"What are you doing after swimming?"},{"t":18,"id":376,"en":"The pool has lane ropes.","zh":"泳池裡有水道繩。","npc":"What separates the swimming lanes?"},{"t":18,"id":377,"en":"I can blow bubbles in the water.","zh":"我可以在水裡吹泡泡。","npc":"What can you do in the water?"},{"t":18,"id":378,"en":"Let's put our bags in the locker.","zh":"我們把包包放進置物櫃吧。","npc":"Where should our bags go?"},{"t":18,"id":379,"en":"Please stay with your swimming buddy.","zh":"請和你的游泳夥伴待在一起。","npc":"Who should you stay with in the pool?"},{"t":19,"id":385,"en":"The nurse is checking my pulse.","zh":"護理師正在量我的脈搏。","npc":"What is the nurse checking?"},{"t":19,"id":386,"en":"The doctor is listening to my heartbeat.","zh":"醫生正在聽我的心跳。","npc":"What is the doctor listening to?"},{"t":19,"id":387,"en":"Open your mouth and say ah.","zh":"張開嘴巴說啊。","npc":"What does the doctor ask you to do?"},{"t":19,"id":388,"en":"I'm waiting in the examination room.","zh":"我正在診間等候。","npc":"Where are you waiting?"},{"t":19,"id":389,"en":"The doctor is looking in my ear.","zh":"醫生正在檢查我的耳朵。","npc":"What is the doctor checking?"},{"t":19,"id":390,"en":"Can you show me where it hurts?","zh":"你可以指給我看哪裡痛嗎？","npc":"What would you ask someone who is hurt?"},{"t":19,"id":391,"en":"I'm holding an ice pack on my ankle.","zh":"我正在腳踝上冰敷。","npc":"Where are you holding the ice pack?"},{"t":19,"id":392,"en":"The nurse wrapped my wrist.","zh":"護理師幫我包紮了手腕。","npc":"What did the nurse wrap?"},{"t":19,"id":393,"en":"I'm lying on the examination bed.","zh":"我躺在診療床上。","npc":"Where are you lying?"},{"t":19,"id":394,"en":"The doctor weighed me.","zh":"醫生幫我量了體重。","npc":"What did the doctor measure with the scale?"},{"t":19,"id":395,"en":"I'm having my height measured.","zh":"我正在量身高。","npc":"What is being measured?"},{"t":19,"id":396,"en":"My dad is waiting with me.","zh":"爸爸陪著我等候。","npc":"Who is waiting with you?"},{"t":19,"id":397,"en":"Let's wash our hands before leaving.","zh":"離開前我們洗手吧。","npc":"What should we do before leaving?"},{"t":19,"id":398,"en":"The nurse gave me a sticker.","zh":"護理師送我一張貼紙。","npc":"What did the nurse give you?"},{"t":19,"id":399,"en":"I feel ready to go home.","zh":"我覺得可以回家了。","npc":"Where are you ready to go?"},{"t":20,"id":405,"en":"Please ask the pharmacist.","zh":"請詢問藥師。","npc":"Who should we ask about medicine?"},{"t":20,"id":406,"en":"The pharmacist is checking the label.","zh":"藥師正在檢查標籤。","npc":"What is the pharmacist checking?"},{"t":20,"id":407,"en":"This is a bottle of medicine.","zh":"這是一瓶藥。","npc":"What is in the bottle?"},{"t":20,"id":408,"en":"Please keep medicine away from children.","zh":"請把藥放在孩子拿不到的地方。","npc":"Where should adults store medicine?"},{"t":20,"id":409,"en":"I need a small bandage for my finger.","zh":"我的手指需要一個小OK繃。","npc":"What do you need for your finger?"},{"t":20,"id":410,"en":"The first aid kit is on the shelf.","zh":"急救箱在架子上。","npc":"Where is the first aid kit?"},{"t":20,"id":411,"en":"Let's buy a box of cotton swabs.","zh":"我們買一盒棉花棒吧。","npc":"What should we buy for the bathroom?"},{"t":20,"id":412,"en":"The adult is reading the instructions.","zh":"大人正在閱讀說明。","npc":"What is the adult reading?"},{"t":20,"id":413,"en":"This bottle has a safety cap.","zh":"這瓶東西有安全瓶蓋。","npc":"What is special about the cap?"},{"t":20,"id":414,"en":"Can we get some lip balm?","zh":"我們可以買一些護唇膏嗎？","npc":"What would help dry lips?"},{"t":20,"id":415,"en":"The pharmacist handed Dad a paper bag.","zh":"藥師遞給爸爸一個紙袋。","npc":"What did the pharmacist hand to Dad?"},{"t":20,"id":416,"en":"My glasses need a cleaning cloth.","zh":"我的眼鏡需要拭鏡布。","npc":"What do you need for your glasses?"},{"t":20,"id":417,"en":"Let's choose a soft toothbrush.","zh":"我們挑一支軟毛牙刷吧。","npc":"What kind of toothbrush should we choose?"},{"t":20,"id":418,"en":"Please take the receipt.","zh":"請拿好收據。","npc":"What should we keep after paying?"},{"t":20,"id":419,"en":"Only a grown-up should give you medicine.","zh":"只有大人應該拿藥給你。","npc":"Who should give you medicine?"},{"t":21,"id":425,"en":"The firefighter is wearing a protective suit.","zh":"消防員穿著防護服。","npc":"What is the firefighter wearing?"},{"t":21,"id":426,"en":"The fire truck has a flashing light.","zh":"消防車有閃爍的警示燈。","npc":"What is flashing on the truck?"},{"t":21,"id":427,"en":"The firefighter is holding a hose.","zh":"消防員正在拿水帶。","npc":"What is the firefighter holding?"},{"t":21,"id":428,"en":"We can hear the siren.","zh":"我們聽得到警笛聲。","npc":"What can we hear?"},{"t":21,"id":429,"en":"The firefighters are practicing a rescue.","zh":"消防員正在練習救援。","npc":"What are the firefighters practicing?"},{"t":21,"id":430,"en":"The ladder is being raised.","zh":"梯子正在升起。","npc":"What is being raised on the truck?"},{"t":21,"id":431,"en":"The firefighter is checking a helmet.","zh":"消防員正在檢查頭盔。","npc":"What is the firefighter checking?"},{"t":21,"id":432,"en":"The smoke alarm is on the ceiling.","zh":"煙霧警報器在天花板上。","npc":"Where is the smoke alarm?"},{"t":21,"id":433,"en":"Let's follow the exit sign.","zh":"我們依照出口標示走吧。","npc":"What sign should we follow?"},{"t":21,"id":434,"en":"The rescue dog is searching.","zh":"搜救犬正在搜尋。","npc":"What is the rescue dog doing?"},{"t":21,"id":435,"en":"The fire station has a big garage.","zh":"消防局有大車庫。","npc":"Where are the fire trucks kept?"},{"t":21,"id":436,"en":"The firefighters are washing the truck.","zh":"消防員正在洗消防車。","npc":"What are they washing?"},{"t":21,"id":437,"en":"The firefighter is wearing breathing equipment.","zh":"消防員穿戴著呼吸裝備。","npc":"What helps firefighters breathe?"},{"t":21,"id":438,"en":"We are visiting the fire station.","zh":"我們正在參觀消防局。","npc":"Where are we visiting?"},{"t":21,"id":439,"en":"Thank you for keeping us safe.","zh":"謝謝你們保護我們的安全。","npc":"What can we say to the firefighters?"},{"t":22,"id":445,"en":"I'm writing a letter.","zh":"我正在寫信。","npc":"What are you writing?"},{"t":22,"id":446,"en":"Put the letter in the envelope.","zh":"把信放進信封裡。","npc":"Where should the letter go?"},{"t":22,"id":447,"en":"Please stick a stamp on the envelope.","zh":"請在信封上貼郵票。","npc":"What should go on the envelope?"},{"t":22,"id":448,"en":"I'm putting a letter in the mailbox.","zh":"我正在把信投入郵筒。","npc":"Where are you putting the letter?"},{"t":22,"id":449,"en":"The postal worker is sorting letters.","zh":"郵務人員正在分類信件。","npc":"What is the postal worker sorting?"},{"t":22,"id":450,"en":"This parcel is wrapped in brown paper.","zh":"這個包裹用牛皮紙包著。","npc":"How is the parcel wrapped?"},{"t":22,"id":451,"en":"Let's weigh the package.","zh":"我們來秤包裹吧。","npc":"What should we weigh?"},{"t":22,"id":452,"en":"I'm writing the address on the box.","zh":"我正在盒子上寫地址。","npc":"What are you writing on the box?"},{"t":22,"id":453,"en":"The mail carrier is riding a bicycle.","zh":"郵差正在騎自行車。","npc":"How is the mail carrier traveling?"},{"t":22,"id":454,"en":"Can I buy some stamps?","zh":"我可以買一些郵票嗎？","npc":"What would you like to buy?"},{"t":22,"id":455,"en":"The postcard shows a mountain.","zh":"明信片上有一座山。","npc":"What is on the postcard?"},{"t":22,"id":456,"en":"Let's seal the envelope.","zh":"我們把信封封起來吧。","npc":"What should we seal?"},{"t":22,"id":457,"en":"The package has arrived.","zh":"包裹送到了。","npc":"What has arrived at the door?"},{"t":22,"id":458,"en":"I'm signing for a parcel with Dad.","zh":"我和爸爸一起簽收包裹。","npc":"What are you receiving?"},{"t":22,"id":459,"en":"The mailbox is full of letters.","zh":"信箱裡裝滿了信。","npc":"What is inside the mailbox?"},{"t":23,"id":465,"en":"Let's choose a movie.","zh":"我們選一部電影吧。","npc":"What should we choose at the theater?"},{"t":23,"id":466,"en":"The ticket has our seat number.","zh":"票上有我們的座位號碼。","npc":"What information is on the ticket?"},{"t":23,"id":467,"en":"I'm carrying a big tub of popcorn.","zh":"我正拿著一大桶爆米花。","npc":"What are you carrying?"},{"t":23,"id":468,"en":"The screen is very wide.","zh":"銀幕非常寬。","npc":"How wide is the screen?"},{"t":23,"id":469,"en":"The lights are getting dim.","zh":"燈光正在變暗。","npc":"What is happening to the lights?"},{"t":23,"id":470,"en":"Let's find our row.","zh":"我們找自己的座位排吧。","npc":"What should we find before sitting?"},{"t":23,"id":471,"en":"Please silence your phone.","zh":"請把手機調成靜音。","npc":"What should adults do with their phones?"},{"t":23,"id":472,"en":"I put on my 3D glasses.","zh":"我戴上3D眼鏡了。","npc":"What did you put on to watch the 3D movie?"},{"t":23,"id":473,"en":"The movie is starting.","zh":"電影要開始了。","npc":"What is beginning?"},{"t":23,"id":474,"en":"That scene made me laugh.","zh":"那個場景讓我笑了。","npc":"How did the funny scene make you feel?"},{"t":23,"id":475,"en":"The audience is clapping.","zh":"觀眾正在鼓掌。","npc":"What is the audience doing?"},{"t":23,"id":476,"en":"I'm sharing popcorn with Mom.","zh":"我正在和媽媽分享爆米花。","npc":"Who are you sharing popcorn with?"},{"t":23,"id":477,"en":"The movie has finished.","zh":"電影結束了。","npc":"Is the movie still playing?"},{"t":23,"id":478,"en":"Let's put our trash in the bin.","zh":"我們把垃圾丟進垃圾桶吧。","npc":"Where should our trash go?"},{"t":23,"id":479,"en":"I want to see another movie someday.","zh":"我改天還想看另一部電影。","npc":"What would you like to do another day?"},{"t":24,"id":485,"en":"I'm digging a hole in the sand.","zh":"我正在沙灘挖洞。","npc":"What are you doing in the sand?"},{"t":24,"id":486,"en":"The waves are washing over my feet.","zh":"海浪沖過我的腳。","npc":"What is washing over your feet?"},{"t":24,"id":487,"en":"Let's collect the pretty shells.","zh":"我們撿漂亮的貝殼吧。","npc":"What shall we collect?"},{"t":24,"id":488,"en":"I'm wearing a sun hat.","zh":"我戴著遮陽帽。","npc":"What are you wearing in the sun?"},{"t":24,"id":489,"en":"A seagull is flying above us.","zh":"海鷗在我們上方飛翔。","npc":"What bird is flying above us?"},{"t":24,"id":490,"en":"The beach umbrella gives us shade.","zh":"海灘傘幫我們遮陽。","npc":"What gives us shade?"},{"t":24,"id":491,"en":"The sand feels warm.","zh":"沙子摸起來暖暖的。","npc":"How does the sand feel?"},{"t":24,"id":492,"en":"I'm drawing a star in the sand.","zh":"我正在沙上畫星星。","npc":"What shape are you drawing?"},{"t":24,"id":493,"en":"Let's fill the bucket with sand.","zh":"我們把桶子裝滿沙吧。","npc":"What should we put in the bucket?"},{"t":24,"id":494,"en":"The lifeguard's chair is tall.","zh":"救生員的椅子很高。","npc":"How tall is the lifeguard's chair?"},{"t":24,"id":495,"en":"We are having a picnic on the beach.","zh":"我們在沙灘上野餐。","npc":"What are we doing at the beach?"},{"t":24,"id":496,"en":"A sailboat is on the sea.","zh":"海面上有一艘帆船。","npc":"What can you see on the sea?"},{"t":24,"id":497,"en":"I'm holding a beach towel.","zh":"我拿著海灘巾。","npc":"What are you holding?"},{"t":24,"id":498,"en":"Let's stay near our grown-up.","zh":"我們待在大人身邊吧。","npc":"Who should we stay near at the beach?"},{"t":24,"id":499,"en":"The sun is setting over the ocean.","zh":"太陽正在海面上落下。","npc":"What is happening over the ocean?"},{"t":25,"id":505,"en":"We're checking in at the front desk.","zh":"我們正在櫃檯辦理入住。","npc":"What are we doing at the hotel desk?"},{"t":25,"id":506,"en":"The elevator is going up.","zh":"電梯正在往上。","npc":"Which way is the elevator going?"},{"t":25,"id":507,"en":"I'm rolling my suitcase down the hall.","zh":"我正拉著行李箱走過走廊。","npc":"Where are you rolling your suitcase?"},{"t":25,"id":508,"en":"This is our room number.","zh":"這是我們的房號。","npc":"What number is on the room door?"},{"t":25,"id":509,"en":"Please slide the key card.","zh":"請刷房卡。","npc":"What should you use to open the room?"},{"t":25,"id":510,"en":"The room has two beds.","zh":"房間裡有兩張床。","npc":"How many beds are in the room?"},{"t":25,"id":511,"en":"Let's unpack our clothes.","zh":"我們把衣服從行李箱拿出來吧。","npc":"What should we unpack?"},{"t":25,"id":512,"en":"I'm looking out of the hotel window.","zh":"我正在往旅館窗外看。","npc":"Where are you looking?"},{"t":25,"id":513,"en":"The shower has warm water.","zh":"淋浴有溫水。","npc":"How is the water in the shower?"},{"t":25,"id":514,"en":"Can we have breakfast downstairs?","zh":"我們可以到樓下吃早餐嗎？","npc":"Where would you like to have breakfast?"},{"t":25,"id":515,"en":"The hotel staff is bringing a blanket.","zh":"旅館人員正在送毯子。","npc":"What is the hotel staff bringing?"},{"t":25,"id":516,"en":"Please close the curtains.","zh":"請把窗簾拉上。","npc":"What should we close before sleeping?"},{"t":25,"id":517,"en":"I'm putting my shoes by the door.","zh":"我正在把鞋放在門旁。","npc":"Where are you putting your shoes?"},{"t":25,"id":518,"en":"Let's check under the bed before leaving.","zh":"離開前看看床底下吧。","npc":"Where should we check for forgotten belongings?"},{"t":25,"id":519,"en":"We're checking out of the hotel.","zh":"我們正在辦理退房。","npc":"What are we doing before leaving the hotel?"},{"t":26,"id":525,"en":"We're checking in for our flight.","zh":"我們正在辦理登機報到。","npc":"What are we doing at the airline counter?"},{"t":26,"id":526,"en":"The suitcase is on the baggage belt.","zh":"行李箱在行李輸送帶上。","npc":"Where is the suitcase?"},{"t":26,"id":527,"en":"Let's look at the departure board.","zh":"我們看看出發航班看板吧。","npc":"What shows the flight information?"},{"t":26,"id":528,"en":"The airplane is parked at the gate.","zh":"飛機停在登機門旁。","npc":"Where is the airplane parked?"},{"t":26,"id":529,"en":"We're walking through the terminal.","zh":"我們正在航廈裡走路。","npc":"Where are we walking?"},{"t":26,"id":530,"en":"I'm waiting at the boarding gate.","zh":"我正在登機門等候。","npc":"Where are you waiting for the flight?"},{"t":26,"id":531,"en":"The pilot is in the cockpit.","zh":"飛行員在駕駛艙裡。","npc":"Where is the pilot?"},{"t":26,"id":532,"en":"The flight attendant is welcoming us.","zh":"空服員正在歡迎我們。","npc":"Who is welcoming the passengers?"},{"t":26,"id":533,"en":"Please put your bag under the seat.","zh":"請把包包放在座位下。","npc":"Where should your small bag go?"},{"t":26,"id":534,"en":"I'm looking out of the airplane window.","zh":"我正望著飛機窗外。","npc":"Where are you looking?"},{"t":26,"id":535,"en":"The airplane is taking off.","zh":"飛機正在起飛。","npc":"What is the airplane doing?"},{"t":26,"id":536,"en":"We can see clouds below us.","zh":"我們可以看到下方的雲。","npc":"What can you see below the airplane?"},{"t":26,"id":537,"en":"The airplane has landed.","zh":"飛機降落了。","npc":"Has the airplane reached the ground?"},{"t":26,"id":538,"en":"Let's wait for our luggage.","zh":"我們等行李吧。","npc":"What should we wait for at baggage claim?"},{"t":26,"id":539,"en":"I'm hugging my family at arrivals.","zh":"我正在入境大廳擁抱家人。","npc":"Who are you hugging at arrivals?"},{"t":27,"id":545,"en":"I'm blowing out the candles.","zh":"我正在吹蠟燭。","npc":"What are you blowing out?"},{"t":27,"id":546,"en":"Let's sing Happy Birthday.","zh":"我們唱生日快樂歌吧。","npc":"What shall we sing?"},{"t":27,"id":547,"en":"The cake has five candles.","zh":"蛋糕上有五根蠟燭。","npc":"How many candles are on the cake?"},{"t":27,"id":548,"en":"I'm opening a present.","zh":"我正在拆禮物。","npc":"What are you opening?"},{"t":27,"id":549,"en":"The balloon is floating up.","zh":"氣球正在往上飄。","npc":"What is the balloon doing?"},{"t":27,"id":550,"en":"Please put a party hat on.","zh":"請戴上派對帽。","npc":"What should you wear on your head?"},{"t":27,"id":551,"en":"Let's hang up the bunting.","zh":"我們把三角旗掛起來吧。","npc":"What should we hang for the party?"},{"t":27,"id":552,"en":"We're playing musical chairs.","zh":"我們正在玩大風吹。","npc":"What party game are we playing?"},{"t":27,"id":553,"en":"I made a birthday card.","zh":"我做了一張生日卡片。","npc":"What did you make?"},{"t":27,"id":554,"en":"Let's take a group photo.","zh":"我們來拍合照吧。","npc":"What should we take with all our friends?"},{"t":27,"id":555,"en":"The gift has a big ribbon.","zh":"禮物上有一個大蝴蝶結。","npc":"What is on top of the gift?"},{"t":27,"id":556,"en":"I'm sharing a slice of cake.","zh":"我正在分享一片蛋糕。","npc":"What are you sharing?"},{"t":27,"id":557,"en":"Thank you for the lovely present.","zh":"謝謝你送我這麼棒的禮物。","npc":"What do you say after opening a present?"},{"t":27,"id":558,"en":"Everyone is wearing a smile.","zh":"大家都露出笑容。","npc":"How does everyone look?"},{"t":27,"id":559,"en":"Let's put the decorations away.","zh":"我們把裝飾品收起來吧。","npc":"What should we put away after the party?"},{"t":28,"id":565,"en":"The Ferris wheel is turning slowly.","zh":"摩天輪正在慢慢轉動。","npc":"How is the Ferris wheel moving?"},{"t":28,"id":566,"en":"I'm riding a carousel horse.","zh":"我正在騎旋轉木馬。","npc":"What are you riding?"},{"t":28,"id":567,"en":"The roller coaster is going downhill.","zh":"雲霄飛車正在往下衝。","npc":"Which way is the roller coaster going?"},{"t":28,"id":568,"en":"Let's ride the little train together.","zh":"我們一起搭小火車吧。","npc":"What ride should we take together?"},{"t":28,"id":569,"en":"The bumper cars are moving around.","zh":"碰碰車正在四處移動。","npc":"What are the bumper cars doing?"},{"t":28,"id":570,"en":"Can I have a balloon from the stand?","zh":"我可以買攤位上的一顆氣球嗎？","npc":"What would you like from the stand?"},{"t":28,"id":571,"en":"Let's play the ring toss game.","zh":"我們來玩套圈圈吧。","npc":"What game should we play?"},{"t":28,"id":572,"en":"I'm holding my ride ticket.","zh":"我拿著遊樂設施的票。","npc":"What are you holding?"},{"t":28,"id":573,"en":"The clown is juggling balls.","zh":"小丑正在拋接球。","npc":"What is the clown doing?"},{"t":28,"id":574,"en":"The line for the ride is long.","zh":"遊樂設施的隊伍很長。","npc":"How long is the line?"},{"t":28,"id":575,"en":"I'm watching the puppet show.","zh":"我正在看布偶表演。","npc":"What are you watching?"},{"t":28,"id":576,"en":"Let's choose a prize.","zh":"我們選一個獎品吧。","npc":"What should we choose after winning?"},{"t":28,"id":577,"en":"The water ride is splashing.","zh":"水上遊樂設施濺起水花。","npc":"What is the water ride doing?"},{"t":28,"id":578,"en":"Please stay inside the safety gate.","zh":"請待在安全門內。","npc":"Where should you stay while waiting?"},{"t":28,"id":579,"en":"The park lights are shining at night.","zh":"遊樂園的燈在夜晚閃亮。","npc":"What is shining at night?"},{"t":29,"id":585,"en":"The rocket is launching into space.","zh":"火箭正在發射升空。","npc":"What is the rocket doing?"},{"t":29,"id":586,"en":"The astronaut is wearing a spacesuit.","zh":"太空人穿著太空衣。","npc":"What is the astronaut wearing?"},{"t":29,"id":587,"en":"Earth looks blue from space.","zh":"從太空看地球是藍色的。","npc":"What color does Earth look from space?"},{"t":29,"id":588,"en":"The Moon has many craters.","zh":"月球上有很多隕石坑。","npc":"What can you see on the Moon?"},{"t":29,"id":589,"en":"Saturn has beautiful rings.","zh":"土星有美麗的環。","npc":"What is around Saturn?"},{"t":29,"id":590,"en":"Mars is a reddish planet.","zh":"火星是紅褐色的行星。","npc":"What color is Mars?"},{"t":29,"id":591,"en":"I'm looking through a telescope.","zh":"我正在透過望遠鏡觀察。","npc":"What are you using to look at the sky?"},{"t":29,"id":592,"en":"The satellite is orbiting Earth.","zh":"人造衛星正在繞地球運行。","npc":"What is orbiting Earth?"},{"t":29,"id":593,"en":"The astronaut is floating in the spacecraft.","zh":"太空人在太空船裡漂浮。","npc":"What is the astronaut doing?"},{"t":29,"id":594,"en":"The rover is exploring Mars.","zh":"探測車正在探索火星。","npc":"What is exploring Mars?"},{"t":29,"id":595,"en":"A comet has a glowing tail.","zh":"彗星有發光的尾巴。","npc":"What trails behind a comet?"},{"t":29,"id":596,"en":"The stars are shining at night.","zh":"星星在夜晚閃耀。","npc":"What is shining in the night sky?"},{"t":29,"id":597,"en":"The Sun is a bright star.","zh":"太陽是一顆明亮的恆星。","npc":"What is the Sun?"},{"t":29,"id":598,"en":"The space probe is traveling far away.","zh":"太空探測器正在遠行。","npc":"What is traveling far into space?"},{"t":29,"id":599,"en":"Let's explore the solar system.","zh":"我們來探索太陽系吧。","npc":"What would you like to explore?"}];
for(const r of refreshedQuestions){const q=lessons[r.t].questions[r.id%20];Object.assign(q,{en:r.en,zh:r.zh,npc:r.npc,visual:lessons[r.t].icon,refreshed:true});}

// V3.7: 45 additional scene variants; existing question IDs and 20 practice slots per mode stay unchanged.
const sceneExpansion={
 "0": [
  [
   "I'll ring the doorbell.",
   "我來按門鈴。",
   "🔔",
   "What will you do at the front door?",
   "life-photo-03.webp",
   0,
   5,
   4
  ],
  [
   "The remote is on the table.",
   "遙控器在桌上。",
   "📺",
   "Where is the remote control?",
   "life-photo-03.webp",
   1,
   5,
   4
  ],
  [
   "I'll turn on the light.",
   "我來開燈。",
   "💡",
   "What will you do at the light switch?",
   "life-photo-03.webp",
   2,
   5,
   4
  ],
  [
   "Here is a clean pillowcase.",
   "這裡有一個乾淨的枕頭套。",
   "🛏️",
   "What clean cover do you have for the pillow?",
   "life-photo-03.webp",
   4,
   5,
   4
  ],
  [
   "My dirty clothes go in the basket.",
   "我的髒衣服要放進籃子裡。",
   "🧺",
   "Where do your dirty clothes go?",
   "life-photo-03.webp",
   5,
   5,
   4
  ],
  [
   "The clothes are in the washing machine.",
   "衣服在洗衣機裡。",
   "🧺",
   "Where are the clothes being washed?",
   "life-photo-03.webp",
   6,
   5,
   4
  ],
  [
   "I can fold my sweater.",
   "我可以自己摺毛衣。",
   "🧶",
   "What can you fold by yourself?",
   "life-photo-03.webp",
   7,
   5,
   4
  ],
  [
   "I'll hang up my shirt.",
   "我來把襯衫掛起來。",
   "👔",
   "What will you put on the hanger?",
   "life-photo-03.webp",
   8,
   5,
   4
  ],
  [
   "Here's the dustpan.",
   "畚箕在這裡。",
   "🧹",
   "Where is the dustpan I asked for?",
   "life-photo-03.webp",
   9,
   5,
   4
  ],
  [
   "The water is all over the table.",
   "桌上到處都是水。",
   "💦",
   "Where did the spilled water go?",
   "life-photo-03.webp",
   10,
   5,
   4
  ],
  [
   "I can wipe the table clean.",
   "我可以把桌子擦乾淨。",
   "🧽",
   "What can you do with the cleaning cloth?",
   "life-photo-03.webp",
   11,
   5,
   4
  ],
  [
   "I'll take the trash outside.",
   "我來把垃圾拿到外面。",
   "🗑️",
   "What will you take outside?",
   "life-photo-03.webp",
   12,
   5,
   4
  ],
  [
   "Let's recycle this bottle.",
   "我們把這個瓶子回收吧。",
   "♻️",
   "What should we do with this empty plastic bottle?",
   "life-photo-03.webp",
   13,
   5,
   4
  ],
  [
   "I can sweep the floor.",
   "我可以掃地。",
   "🧹",
   "What can you clean with a broom?",
   "life-photo-03.webp",
   15,
   5,
   4
  ],
  [
   "I only found one sock.",
   "我只找到一隻襪子。",
   "🧦",
   "How many socks did you find?",
   "life-photo-03.webp",
   18,
   5,
   4
  ]
 ],
 "4": [
  [
   "This is my name tag.",
   "這是我的姓名牌。",
   "🏷️",
   "What are you wearing so people can see your name?",
   "life-photo-02.webp",
   0,
   5,
   4
  ],
  [
   "We're waiting in line.",
   "我們正在排隊。",
   "🚶",
   "What is the class doing before entering?",
   "life-photo-02.webp",
   1,
   5,
   4
  ],
  [
   "We're taking a nap.",
   "我們正在午睡。",
   "😴",
   "What are the children doing on their sleeping mats?",
   "life-photo-02.webp",
   2,
   5,
   4
  ],
  [
   "My books go in my backpack.",
   "我的書要放進書包。",
   "🎒",
   "Where do your school books go before leaving?",
   "life-photo-02.webp",
   4,
   5,
   4
  ],
  [
   "My shoes go on the shelf.",
   "我的鞋子要放在架子上。",
   "👟",
   "Where do your shoes belong at school?",
   "life-photo-02.webp",
   6,
   5,
   4
  ],
  [
   "I need a glue stick.",
   "我需要一支口紅膠。",
   "🖍️",
   "What do you need to stick two pieces of paper together?",
   "life-photo-02.webp",
   7,
   5,
   4
  ],
  [
   "Here are the scissors.",
   "剪刀在這裡。",
   "✂️",
   "What are you passing to your classmate for cutting paper?",
   "life-photo-02.webp",
   8,
   5,
   4
  ],
  [
   "I broke my pencil.",
   "我把鉛筆弄斷了。",
   "✏️",
   "What happened to your pencil?",
   "life-photo-02.webp",
   9,
   5,
   4
  ],
  [
   "We're sitting in a circle.",
   "我們正圍成一圈坐著。",
   "⭕",
   "How are the children sitting on the carpet?",
   "life-photo-02.webp",
   10,
   5,
   4
  ],
  [
   "We are singing a song.",
   "我們正在唱一首歌。",
   "🎵",
   "What are the children doing together with their voices?",
   "life-photo-02.webp",
   11,
   5,
   4
  ],
  [
   "The book goes back on the shelf.",
   "這本書要放回書架上。",
   "📚",
   "Where does this book belong after reading?",
   "life-photo-02.webp",
   12,
   5,
   4
  ],
  [
   "Here is some more paper.",
   "這裡還有一些紙。",
   "📄",
   "What are you handing to someone who wants to draw?",
   "life-photo-02.webp",
   13,
   5,
   4
  ],
  [
   "Let's listen to the teacher.",
   "我們來聽老師說話吧。",
   "👩‍🏫",
   "Who should we listen to during class?",
   "life-photo-02.webp",
   16,
   5,
   4
  ],
  [
   "Our block tower is getting taller.",
   "我們的積木塔越來越高了。",
   "🧱",
   "What is getting taller as you add more blocks?",
   "life-photo-02.webp",
   17,
   5,
   4
  ],
  [
   "Mom and Dad are here!",
   "爸爸媽媽來了！",
   "👨‍👩‍👧",
   "Who is waiting at the school gate to take you home?",
   "life-photo-02.webp",
   19,
   5,
   4
  ]
 ],
 "5": [
  [
   "I can hear a bird singing.",
   "我聽見小鳥在唱歌。",
   "🐦",
   "What can you hear singing in the tree?",
   "town-refresh-07.webp",
   13,
   5,
   5
  ],
  [
   "Look at that happy puppy!",
   "快看那隻開心的小狗！",
   "🐶",
   "Which animal is wagging its tail on the grass?",
   "town-refresh-07.webp",
   0,
   5,
   5
  ],
  [
   "My helmet is on.",
   "我的安全帽戴好了。",
   "⛑️",
   "What are you wearing to protect your head?",
   "town-refresh-08.webp",
   20,
   5,
   5
  ],
  [
   "I can ride my bike.",
   "我會騎腳踏車。",
   "🚲",
   "What can you ride along the park path?",
   "town-refresh-08.webp",
   24,
   5,
   5
  ],
  [
   "Ring the bike bell, please.",
   "請按腳踏車的鈴鐺。",
   "🔔",
   "What should you ring to alert someone nearby?",
   "town-refresh-09.webp",
   0,
   5,
   5
  ],
  [
   "Let's park our bikes here.",
   "我們把腳踏車停在這裡吧。",
   "🚲",
   "Where should we leave our bikes at the bike rack?",
   "town-refresh-09.webp",
   7,
   5,
   5
  ],
  [
   "Let's kick the soccer ball.",
   "我們來踢足球吧。",
   "⚽",
   "What ball should we kick with our feet?",
   "town-refresh-09.webp",
   10,
   5,
   5
  ],
  [
   "Can you shoot the basketball?",
   "你會投籃嗎？",
   "🏀",
   "What can you try to throw through the hoop?",
   "town-refresh-09.webp",
   11,
   5,
   5
  ],
  [
   "I'm playing tennis.",
   "我正在打網球。",
   "🎾",
   "Which game uses a racket and a yellow ball?",
   "town-refresh-09.webp",
   12,
   5,
   5
  ],
  [
   "Let's play badminton.",
   "我們來打羽毛球吧。",
   "🏸",
   "Which game uses a feathered shuttlecock?",
   "town-refresh-09.webp",
   14,
   5,
   5
  ],
  [
   "I can jump rope.",
   "我會跳繩。",
   "🪢",
   "What exercise uses a rope that goes over your head?",
   "town-refresh-09.webp",
   16,
   5,
   5
  ],
  [
   "Let's race to the finish line.",
   "我們比賽跑到終點吧。",
   "🏃",
   "What should we do on the running track?",
   "town-refresh-09.webp",
   17,
   5,
   5
  ],
  [
   "I can stand on one foot.",
   "我可以單腳站立。",
   "🦶",
   "How can you balance with one leg raised?",
   "town-refresh-09.webp",
   22,
   5,
   5
  ],
  [
   "I'll fill my water bottle.",
   "我來把水壺裝滿。",
   "💧",
   "What will you fill at the drinking fountain?",
   "life-photo-08.webp",
   5,
   5,
   4
  ],
  [
   "I'll pick up this piece of paper.",
   "我來撿起這張紙。",
   "📄",
   "What will you pick up to keep the path clean?",
   "life-photo-08.webp",
   11,
   5,
   4
  ]
 ]
};
let expansionId=800;
for(const [topic,rows] of Object.entries(sceneExpansion)){
 const t=Number(topic);
 for(const [en,zh,visual,npc,file,tile,cols,rowsCount] of rows){
  lessons[t].questions.push({id:expansionId++,topic:t,en,zh,visual,npc,expanded:true,art:[file,tile%cols,Math.floor(tile/cols),cols,rowsCount]});
 }
}
