// Genki I Reading and Writing begins kanji at textbook Lesson 3.
// Each row gives the focus character, an example, its reading, and an English cue.
const literacyLessons=[
 {number:3,title:"Numbers, prices, and time",passage:"このほんは三千円です。あのほんは八百円です。",reading:"このほんはさんぜんえんです。あのほんははっぴゃくえんです。",meaning:"This book is 3,000 yen. That book is 800 yen.",
  words:`一|一つ|ひとつ|one thing
二|二時|にじ|two o’clock
三|三百|さんびゃく|three hundred
四|四時|よじ|four o’clock
五|五つ|いつつ|five things
六|六百|ろっぴゃく|six hundred
七|七時|しちじ|seven o’clock
八|八つ|やっつ|eight things
九|九時|くじ|nine o’clock
十|十時|じゅうじ|ten o’clock
百|八百|はっぴゃく|eight hundred
千|三千|さんぜん|three thousand
万|一万|いちまん|ten thousand
円|千円|せんえん|one thousand yen
時|一時|いちじ|one o’clock`},
 {number:4,title:"Days, dates, and positions",passage:"日曜日の三時半に、日本の本をよみます。本はつくえの上にあります。",reading:"にちようびのさんじはんに、にほんのほんをよみます。ほんはつくえのうえにあります。",meaning:"At 3:30 on Sunday, I’ll read a book from Japan. The book is on the desk.",
  words:`日|日曜日|にちようび|Sunday
本|本|ほん|a book
人|日本人|にほんじん|a Japanese person
月|四月|しがつ|April
火|火曜日|かようび|Tuesday
水|水|みず|water
木|木曜日|もくようび|Thursday
金|金曜日|きんようび|Friday
土|土曜日|どようび|Saturday
曜|月曜日|げつようび|Monday
上|上|うえ|above or on top
下|下|した|below or underneath
中|中|なか|inside
半|二時半|にじはん|half past two`},
 {number:5,title:"People, places, and everyday actions",passage:"今日は山に行きます。川を見ます。川のそばでおべんとうを食べます。",reading:"きょうはやまにいきます。かわをみます。かわのそばでおべんとうをたべます。",meaning:"Today I’m going to the mountains. I’ll look at the river and eat lunch beside it.",
  words:`山|山|やま|a mountain
川|川|かわ|a river
元|元気|げんき|well or energetic
気|天気|てんき|the weather
天|天気|てんき|the weather
私|私|わたし|I or me
今|今|いま|now
田|田んぼ|たんぼ|a rice paddy
女|女の人|おんなのひと|a woman
男|男の人|おとこのひと|a man
見|見る|みる|to see or watch
行|行く|いく|to go
食|食べる|たべる|to eat
飲|飲む|のむ|to drink`},
 {number:6,title:"Directions, school, and countries",passage:"大学の先生とえきの東口であいます。東口は右です。三分で行きます。",reading:"だいがくのせんせいとえきのひがしぐちであいます。ひがしぐちはみぎです。さんぷんでいきます。",meaning:"I’ll meet the university teacher at the station’s east entrance. The east entrance is on the right. I’ll be there in three minutes.",
  words:`東|東口|ひがしぐち|east entrance
西|西口|にしぐち|west entrance
南|南|みなみ|south
北|北|きた|north
口|口|くち|mouth
出|出口|でぐち|exit
右|右|みぎ|right
左|左|ひだり|left
分|三分|さんぷん|three minutes
先|先生|せんせい|a teacher
生|学生|がくせい|a student
大|大きい|おおきい|large
学|大学|だいがく|university
外|外|そと|outside
国|外国|がいこく|a foreign country`},
 {number:7,title:"Family, school, and routines",passage:"父は東京の会社ではたらいています。母は高校で日本語をおしえています。二人は毎日六時に帰ります。",reading:"ちちはとうきょうのかいしゃではたらいています。はははこうこうでにほんごをおしえています。ふたりはまいにちろくじにかえります。",meaning:"My father works at a company in Tokyo. My mother teaches Japanese at a high school. They both come home at six every day.",
  words:`京|東京|とうきょう|Tokyo
子|子ども|こども|a child
小|小さい|ちいさい|small
会|会う|あう|to meet
社|会社|かいしゃ|a company
父|父|ちち|my father
母|母|はは|my mother
高|高い|たかい|high or expensive
校|高校|こうこう|high school
毎|毎日|まいにち|every day
語|日本語|にほんご|the Japanese language
文|文|ぶん|a sentence
帰|帰る|かえる|to return home
入|入る|はいる|to enter`},
 {number:8,title:"Work, travel, and daily life",passage:"今日は仕事が休みです。電車で新しいみせに行きます。帰ってから、本を読みます。",reading:"きょうはしごとがやすみです。でんしゃであたらしいみせにいきます。かえってから、ほんをよみます。",meaning:"I’m off work today. I’ll take the train to a new shop. After I get home, I’ll read a book.",
  words:`員|会社員|かいしゃいん|a company employee
新|新しい|あたらしい|new
聞|聞く|きく|to listen
作|作る|つくる|to make
仕|仕事|しごと|work or a job
事|食事|しょくじ|a meal
電|電気|でんき|electricity
車|電車|でんしゃ|a train
休|休む|やすむ|to rest
言|言う|いう|to say
読|読む|よむ|to read
思|思う|おもう|to think
次|次|つぎ|next
何|何か|なにか|something`}
];
