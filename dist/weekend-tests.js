// Original practice aligned with introductory Genki I and Minna no Nihongo I.
// Choice rows: prompt | four choices | correct choice (1–4) | explanation.
function weekendChoices(rows,context=""){
 return rows.split("\n").map(row=>{
  const [prompt,a,b,c,d,key,explanation]=row.split("|");
  return {prompt,context,options:[a,b,c,d],answer:Number(key)-1,explanation};
 });
}
function weekendWritten(rows){
 return rows.split("\n").map(row=>{
  const [prompt,answer]=row.split("|");
  return {prompt,answer};
 });
}
function weekendListening(test,rows){
 return rows.split("\n").map((row,index)=>{
  const [transcript,question]=row.split("~");
  return {...weekendChoices(question)[0],audio:`assets/weekend/${test}-${index+1}.mp3`,transcript};
 });
}
const weekendTests=[
 {
 id:"2026-12-12",
 title:"Saturday, December 12",
 topic:"A morning in town",
 sections:{
 writing:weekendWritten(`six o’clock|ろくじ
Wednesday|すいようび
a public library|としょかん
a train station|えき
an electric train|でんしゃ
to meet someone (dictionary form)|あう
to buy something (dictionary form)|かう
to listen (dictionary form)|きく
breakfast (the word beginning with あさ)|あさごはん
water (the common noun)|みず
a newspaper|しんぶん
a letter sent to someone|てがみ
the left side|ひだり
your own mother, when speaking about her|はは`),
 vocabulary:weekendChoices(`Choose the reading of 午前 in 午前九時.|ごせん|ごぜん|ごご|ごはん|2|午前（ごぜん）means a.m.
Which kanji spells えき in えきで ともだちを まちます？|車|店|駅|国|3|駅 is a train station.
Choose the usual spelling of ばす when it means the vehicle.|バス|パス|ボス|ベス|1|The loanword バス is written in katakana.
The shop is closed today. きょうは みせが（　）です。|しごと|やすみ|ひる|はん|2|休み here means a day off or closure.
What does ちかい mean in えきは うちから ちかいです？|far|near|new|quiet|2|近い describes a short distance.
Which has the same meaning as きのうの よる？|ゆうべ|けさ|こんや|あさって|1|ゆうべ refers to last night.`),
 grammar:[
 ...weekendChoices(`わたしは まいあさ しちじ（　）おきます。|で|を|と|に|4|に marks a specific time.
この じしょは たなかさん（　）です。|が|の|も|を|2|の stands for the dictionary belonging to Tanaka.
きのう、うちで ほんを（　）。|よみます|よみません|よみました|よんで|3|よみました is the polite affirmative past of よむ.
いっしょに ひるごはんを（　）。|たべませんか|たべたでしたか|たべてですか|たべませんでしたか|1|〜ませんか is a polite invitation.
わたしは はし（　）ごはんを たべます。|に|を|が|で|4|で marks the instrument used to perform an action.
みせは しずかです。→ きのう、みせは（　）。|しずかでした|しずかかったです|しずかですた|しずかではです|1|A na-adjective takes でした in the polite affirmative past.
きょうは あついです（　）、みずを のみます。|まで|から|と|の|2|から marks the reason before the result.
ここで しゃしんを（　）も いいですか。|とる|とり|とって|とった|3|Permission is te-form + もいいですか.
Put the four choices in order. Which goes in ★? わたしは ＿＿ ＿＿ ★ ＿＿ パンを かいます。|で|みせ|えき|の まえの|2|えき → の まえの → みせ → で. The shop is the location of the purchase.
Put the four choices in order. Which goes in ★? これは ＿＿ ★ ＿＿ ＿＿ ですか。|だれ|かばん|の|あたらしい|3|だれ → の → あたらしい → かばん. の links the owner to the bag.`),
 ...weekendChoices(`Choose the word for blank ①.|も|に|で|まで|2|に marks the time of the action at eight.
Choose the ending for blank ②. Mai describes what she did yesterday.|かいます|かいません|かいました|かって|3|きのう anchors the purchase in the past.`,`まいさんの メール
きのう、はちじ（①）うちを でました。それから、ともだちと えきの ちかくで ほんを（②）。`)
 ],
 reading:[
 ...weekendChoices(`What time did Hana go to the station?|はちじ|くじ|じゅうじ|じゅういちじ|2|Hana went to the station at nine.
Why did they go straight to the library?|パンやが やすみでしたから|としょかんが やすみでしたから|あめが ふりましたから|ともだちが いませんでしたから|1|The bakery was closed, so they went straight to the library.
Where did they eat?|としょかん|えき|パンや|こうえん|4|They ate their lunch in the park.
Which thing did Hana do at the library?|てがみを かきました|みずを のみました|しんぶんを よみました|ともだちを まちました|3|The text says they read newspapers at the library.`,`はなさんの にっき
どようび、わたしは くじに えきへ いきました。えきで けんさんに あいました。パンを かいたかったです。でも、パンやは やすみでした。ですから、すぐ としょかんへ いきました。としょかんで しんぶんを よみました。ひるに こうえんへ いきました。そこで おべんとうを たべました。`),
 ...weekendChoices(`It’s 4:30 p.m. Saturday. Can you enter?|はい、はいれます。|いいえ、もう しまりました。|いいえ、そうじの じかんです。|いいえ、どようびは やすみです。|1|Saturday hours run until 5 p.m.
Which day is the park closed for cleaning?|きんようび|どようび|にちようび|げつようび|4|The sign says the park is closed Monday for cleaning.
What must you leave outside?|おべんとう|かさ|じてんしゃ|かばん|3|The notice says to leave bicycles outside.`,`さくらこうえん
どようび　ごぜん９じ〜ごご５じ
にちようび　ごぜん１０じ〜ごご４じ
げつようびは そうじの ため やすみです。
じてんしゃは そとに おいてください。`),
 ...weekendChoices(`What does Sora ask Yui to bring?|ほん|かさ|じしょ|みず|2|Sora asks Yui to bring an umbrella.
Where should they meet?|としょかんの なか|えきの まえ|パンやの なか|こうえんの みぎ|2|They will meet in front of the station.
Which order matches the plan?|ごはんを たべる → えきで あう|としょかんへ いく → えきで あう|えきで あう → ごはんを たべる|ごはんを たべる → かさを かう|3|They meet at eleven, then eat lunch before going to the library.`,`ゆいさんへ
あしたは あめです。かさを もってきてください。１１じに えきの まえで あいましょう。いっしょに ごはんを たべて、それから としょかんへ いきませんか。
そら`)
 ],
 listening:weekendListening("2026-12-12",`あしたは学校で日本語を勉強します。ノートはあります。辞書を持ってきてください。~What should you bring?|ノート|じしょ|かさ|しんぶん|2|The speaker already has a notebook and asks for a dictionary.
あおい電車は十時十五分に来ます。次の赤い電車は十時半です。~When does the red train come?|じゅうじ|じゅうじじゅうごふん|じゅうじはん|じゅういちじはん|3|The red train comes at half past ten.
土曜日は図書館に行きました。日曜日はうちにいました。本を二冊読みました。~Where was the speaker on Sunday?|としょかん|がっこう|えき|うち|4|日曜日はうちにいました means they stayed home Sunday.
すみません、ここで写真を撮ってもいいですか。~Choose the reply that gives permission.|はい、いいですよ。|きのう とりました。|いいえ、とっては いけません。|はい、しゃしんです。|1|はい、いいですよ gives permission.
この店は九時に開きます。でも、今日は休みです。明日、来てください。~When should you come?|きょうの くじ|あした|あさって|きのう|2|The store is closed today, and the speaker asks you to come tomorrow.
きょうはバスでは行きません。駅まで歩いて、電車に乗ります。~How will the speaker get to the station?|バスで|でんしゃで|あるいて|じてんしゃで|3|The speaker walks to the station, then takes the train.`)
 }
 },
 {
 id:"2026-12-13",
 title:"Sunday, December 13",
 topic:"Friends, family, and weekend plans",
 sections:{
 writing:weekendWritten(`Sunday|にちようび
half past eight|はちじはん
tomorrow morning (write the two words together)|あしたのあさ/あしたあさ
one person (using the person counter)|ひとり
your own older sister, when speaking about her|あね
a younger brother|おとうと
the hair on someone’s head|かみ
a pair of eyeglasses|めがね
chopsticks|はし
to wash something (dictionary form)|あらう
to make something (dictionary form)|つくる
to give something to someone (use the verb beginning with あ)|あげる
quiet (write the base form before な or です)|しずか
good at something (write the base form before な or です)|じょうず`),
 vocabulary:weekendChoices(`Choose the reading of 毎日 in 毎日 にほんごを べんきょうします。|まいにち|まいあさ|まいとし|まいしゅう|1|毎日（まいにち）means every day.
Choose the reading of 二人 in がくせいが 二人 います。|にじん|ふたにん|ににん|ふたり|4|二人 has the special reading ふたり.
Which kanji spells でんしゃ in でんしゃで いきます？|電話|自転車|電車|会社|3|電車 is an electric train.
Which katakana spelling means a shower?|シャワー|シャバー|ショワー|シャワ|1|シャワー uses a small ャ and a long vowel mark.
It will rain, so I’ll take a(n) ___. あめですから、（　）を もっていきます。|はし|かさ|じしょ|くつ|2|かさ means umbrella.
Which has the same meaning as きょうの あさ？|こんや|ゆうべ|けさ|あした|3|けさ means this morning.`),
 grammar:[
 ...weekendChoices(`あねは きょうと（　）すんでいます。|で|に|を|の|2|住む takes に for the place of residence.
ともだち（　）ほんを あげました。|に|で|が|を|1|The recipient with あげる takes に.
この へやは（　）です。 It’s a small room.|ちいさいの|ちいさい|ちいさく|ちいさな|2|ちいさい is an i-adjective and fits directly before です.
あの こうえんは（　）です。 The park isn’t quiet.|しずかくない|しずかなない|しずかじゃない|しずかない|3|The casual negative of the na-adjective is しずかじゃない, which can be followed by polite です.
きょうは ともだち（　）にほんごを べんきょうします。 Together with a friend.|の|を|に|と|4|と marks the person accompanying the speaker.
けんさんは うたを うたう（　）が すきです。|を|の|で|と|2|の turns the verb phrase into an activity.
ここに くるまを（　）でください。 Please don’t park here.|とめる|とめた|とめて|とめない|4|Use the ない-form of とめる before でください.
わたしは あした あめが（　）と おもいます。|ふります|ふり|ふる|ふって|3|The plain present form ふる comes before とおもいます here.
Put the four choices in order. Which goes in ★? ちちは いつも ＿＿ ＿＿ ★ ＿＿。|います|めがね|を|かけて|4|めがね → を → かけて → います. かけています describes wearing the glasses.
Put the four choices in order. Which goes in ★? ははは ＿＿ ★ ＿＿ ＿＿。|ながいです|が|かみ|とても|2|かみ → が → とても → ながいです. が marks the feature being described.`),
 ...weekendChoices(`Choose the ending for blank ①. The shopping was this morning.|かう|かいません|かいました|かって|3|The past polite form reports the completed shopping.
Choose the ending for blank ②. The dinner is still a plan.|つくりました|つくります|つくってでした|つくるでした|2|Use the non-past polite form for the planned action.`,`けさ、スーパーで やさいを（①）。こんやは うちで ばんごはんを（②）。ともだちも きます。`)
 ],
 reading:[
 ...weekendChoices(`Who made the food?|はは|あね|おとうと|りな|1|Rina’s mother made the food.
Where does the older sister live?|おおさか|とうきょう|きょうと|なら|3|The passage says あねは きょうとに すんでいます.
What will Rina do while waiting for her sister?|ひるごはんを つくります|しんぶんを かいます|てがみを よみます|えきで ほんを よみます|4|Rina will read at the station until her sister arrives.
When will the family eat together?|ごぜん|ひる|ごご さんじ|ばん|2|The plan is to have lunch together.`,`りなさんの にっき
きょう、ははが りょうりを つくりました。あねは きょうとに すんでいます。にちようびには こちらに きます。わたしは えきで あねを まちます。あねが くるまで、えきで ほんを よみます。それから、うちへ かえって、みんなで ひるごはんを たべます。`),
 ...weekendChoices(`You want to practice conversation Sunday after lunch. Which session fits?|どようび １０じの クラス|どようび １じの クラス|にちようび １１じの クラス|にちようび ２じの クラス|4|The Sunday conversation session is at 2 p.m.
Which room hosts Sunday morning?|１０１|１０２|２０１|２０２|4|Sunday’s 11 a.m. reading session is in room 202.
What do you need to bring for a reading session?|えんぴつだけ|じしょ|おかね|のみもの|2|The note asks reading students to bring a dictionary.`,`さくら にほんごクラブ
どようび　１０じ　よむ　１０１
どようび　ごご１じ　はなす　１０２
にちようび　１１じ　よむ　２０２
にちようび　ごご２じ　はなす　２０１
よむ クラスには じしょを もってきてください。`),
 ...weekendChoices(`What time is the movie?|ごご いちじ|ごご にじ|ごご さんじ|ごご よじ|2|The movie starts at two.
What will Mei bring?|おかし|じしょ|かさ|のみもの|4|Mei says she will bring drinks.
What does Akira ask Mei to do about snacks?|かってきてください|もう たべてください|かわないでください|えきで わたしてください|3|Akira has already bought snacks and asks Mei to skip buying more.`,`めい：にちようび、えいがを みませんか。えいがは ごご２じです。１じはんに えきで あいましょう。のみものを もっていきます。
あきら：いいですね。おかしは もう かいました。おかしは かわないでください。`)
 ],
 listening:weekendListening("2026-12-13",`あしたはうちで昼ごはんを食べます。飲み物はあります。おかしを買ってきてください。~What should you buy?|ごはん|のみもの|おかし|くだもの|3|The speaker asks you to buy snacks, and already has drinks.
デパートは駅の右にあります。郵便局は駅の左です。~Where is the post office?|えきの まえ|えきの ひだり|えきの みぎ|デパートの なか|2|The post office is to the left of the station.
田中さんは今、手紙を書いています。電話はあとでお願いします。~What is Tanaka doing now?|でんわを かけています|ほんを よんでいます|てがみを よんでいます|てがみを かいています|4|Tanaka is writing a letter now.
一緒にお昼を食べませんか。~Which reply accepts the invitation?|いいですね。食べましょう。|どういたしまして。|いいえ、きのうです。|おつかれさまでした。|1|いいですね。食べましょう accepts the invitation.
木曜日は時間がありません。金曜日の午後なら大丈夫です。~When is the speaker free?|もくようびの ごぜん|もくようびの ごご|きんようびの ごご|どようびの ごぜん|3|The speaker says Friday afternoon works.
この傘は高いですね。そちらの青い傘をください。~Which umbrella does the speaker want to buy?|あおい かさ|あかい かさ|しろい かさ|くろい かさ|1|The speaker requests the blue umbrella.`)
 }
 }
];
