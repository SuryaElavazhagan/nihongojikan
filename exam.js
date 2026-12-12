// Each row contains a task, a Japanese context, accepted responses, and feedback.
// Spaces separate grading tokens. A token can list kanji and kana with ~.
// A slash separates alternative complete responses. Keep row IDs stable for saved sessions.
const examLessons = [
{
particles: `At orientation, ask whether Mori is a Japanese teacher. Supply both gaps.|もりさん（　）にほんご（　）せんせいですか。|は の|Set Mori as the topic, then connect Japanese to teacher.
A caller wants the telephone number of your university. Finish the question.|だいがく（　）でんわばんごうはなんです（　）。|の か|The university modifies its telephone number. Close the question with か.
Identify Emi’s friend as an international student, as a neutral statement.|えみさん（　）ともだち（　）りゅうがくせいです。|の は|First identify whose friend, then mark that friend as the topic.
A guest asks whether this is a university teacher. The person is understood.|だいがく（　）せんせいです（　）。|の か|の links the institution and role. か asks for confirmation.
Ask about Ken’s field of study. Use his major as the topic.|けんさん（　）せんこう（　）なんですか。|の は|The first particle connects Ken to his major. The entire noun phrase takes は.
Introduce yourself as a student at Sakura University.|わたし（　）さくらだいがく（　）がくせいです。|は の|Use は after the speaker and の after the institution.
Confirm whether a caller’s name is Aki.|おなまえ（　）あきさんです（　）。|は か|The name is the topic. The question ending asks for confirmation.
Introduce a friend’s Japanese teacher. Fill all three gaps.|ともだち（　）にほんご（　）せんせい（　）もりさんです。|の の は|Two noun links build the topic before は.
You want to know whether a fellow student’s major is Japanese.|せんこう（　）にほんごです（　）。|は か|Set up the major as the topic and ask a yes/no question.
Ask whether the person is a friend of your teacher. Leave the person understood.|わたし（　）せんせい（　）ともだちです（　）。|の の か|The first の gives “my teacher,” the next gives “my teacher’s friend,” and か asks the question.`,
sentences: `Turn the profile into a polite yes/no question. Keep the same topic and every word.|みきさんはだいがくのせんせいです。|みき さん は 大学~だいがく の 先生~せんせい です か|Keep the complete predicate and add the question particle.
Replace the speaker with the speaker’s friend. Write the full statement, keeping わたし.|わたしはりゅうがくせいです。|私~わたし の 友達~ともだち は 留学生~りゅうがくせい です|わたしの modifies ともだち. The whole phrase becomes the topic.
You heard the answer. Ask the matching polite question, keeping もりさんのせんこう as the topic.|もりさんのせんこうはにほんごです。|もり さん の 専攻~せんこう は 何~なん です か|Replace the value of the major with なん and add か.
Give the affirmative reply, starting with はい. Omit the understood topic and repeat the full role.|さくらだいがくのがくせいですか。|はい さくら 大学~だいがく の 学生~がくせい です|The reply keeps the university affiliation and ends with です.
Correct this profile. The person teaches Japanese. Keep the topic and use both にほんご and せんせい.|えみさんはがくせいです。|えみ さん は 日本語~にほんご の 先生~せんせい です|The language taught comes before のせんせい.
Introduce Ken as YOUR university friend. Use the exact order “Ken / my / university / friend.”|けんさん ／ わたし ／ だいがく ／ ともだち|けん さん は 私~わたし の 大学~だいがく の 友達~ともだち です|Use は for Ken and の for each link inside the description.
Answer the time question in a full polite sentence beginning with いま. Write the hour in kana or kanji.|いま、なんじですか。　🕘|今~いま 九時~くじ~9時 です/今~いま は 九時~くじ~9時 です|Nine o’clock is くじ. Finish with です.
Introduce the person as a high school teacher instead. Keep the person and sentence structure.|もりさんはだいがくのせんせいです。|もり さん は 高校~こうこう の 先生~せんせい です|Replace the institution before の and retain the role.
Ask if the speaker’s friend is a student. Start with わたし and use a polite question.|わたし → ともだち → がくせい|私~わたし の 友達~ともだち は 学生~がくせい です か|わたしのともだち is one topic. か marks the question.
Answer with the name in a polite sentence. Leave out the topic.|にほんごのせんせいはだれですか。　名前（なまえ）＝もり|もり さん です/もり 先生~せんせい です/もり です|Use the name from the profile followed by です.`,
vocab: `Ken takes Japanese from Mori. Read Ken’s card, then supply the relationship on Mori’s card.|けんさん：にほんごのがくせい　／　もりさん：けんさんの（　）|先生~せんせい|Mori teaches the class, so the entry is せんせい.
Fill the heading on a registration form. The field asks what subject you specialize in.|なまえ：えみ　　（　）：にほんご|専攻~せんこう|A field of specialization is a せんこう.
A student from overseas is introducing herself. Use the specific student category in the gap.|わたしはアメリカからの（　）です。|留学生~りゅうがくせい|留学生 identifies someone studying abroad.
Return the subject on Emi’s profile, in Japanese. Ken is the teacher; Emi is his student.|けんさん：にほんごのせんせい　／　えみさん：Ken’s subject is also my university major.|日本語~にほんご|Emi majors in the language Ken teaches, Japanese.
A caller needs to reach you. Supply the missing noun before ばんごう.|メールじゃなくて、（　）ばんごうはなんですか。|電話~でんわ|でんわばんごう is a telephone number.
You are introducing Aki as a personal friend. Fill the relationship word.|こちらはあきさんです。わたしの（　）です。|友達~ともだち~友だち|ともだち names the relationship between you and Aki.
Read the exchange. Give Emi’s role, leaving out the school and the polite ending.|けん：えみさんはせんせいですか。　えみ：いいえ、だいがくのがくせいです。|学生~がくせい|いいえ rejects the first role. Emi identifies as a student.
Complete the school name with the institution type. This profile is for a university teacher.|さくら（　）のせんせいです。|大学~だいがく|大学 names a university.
Read the profile and give the institution type where Ken teaches. Omit the role.|けんさんはこうこうのせんせいです。ともだちはだいがくのせんせいです。|高校~こうこう|The first sentence describes Ken. The university belongs to the friend’s profile.
Supply the time word. The caller switches from asking your name to asking the current time.|おなまえは？　それから、（　）、なんじですか。|今~いま|いま anchors the question to the present moment.`
},
{
particles: `Two dictionaries belong to Emi. Add the second one, using the possessive ending.|このじしょはえみさんのです。そのじしょ（　）えみさん（　）です。|も の|も adds the second dictionary. の stands for the owned item.
Ask the owner of the wallet on that desk. Fill both gaps in the question.|あのさいふ（　）だれ（　）ですか。|は の|Ask whose it is with だれの.
Say this is also a Japanese-language newspaper.|これ（　）にほんご（　）しんぶんです。|も の|も adds an item. の links the language and the newspaper.
Ask whether the shoes near the listener belong to the teacher.|そのくつ（　）せんせいのです（　）。|は か|The shoes are the topic and か asks for confirmation.
Ask the price of your friend’s bicycle.|ともだち（　）じてんしゃ（　）いくらですか。|の は|Build the owner phrase first and ask its price.
Your bag is 500 yen. Say that Ken’s bag is 500 yen too.|けんさん（　）かばん（　）ごひゃくえんです。|の も|Ken owns the bag and its price matches the first one.
Confirm whether this is a dictionary of Japanese. Fill the three gaps.|これ（　）にほんご（　）じしょです（　）。|は の か|A topic, language modifier, and question ending serve different functions.
At lost property, say the watch is your friend’s. Leave the repeated noun out.|そのとけいはわたし（　）ともだち（　）です。|の の|The first の forms “my friend.” The second stands for that friend’s watch.`,
sentences: `Move the object from your hand to the listener’s hand. Rewrite the full question.|このじしょはいくらですか。|その 辞書~じしょ は いくら です か|その goes directly before a noun near the listener.
The wallet is far from both speakers. Rewrite using the stand-alone pointing word; keep the rest.|これはせんせいのさいふです。|あれ は 先生~せんせい の 財布~さいふ です|あれ stands alone for a distant object.
Answer whose shoes they are. Say “They are Ken’s.” Omit the topic and the repeated word for shoes.|そのくつはだれのですか。　持ち主（もちぬし）＝けんさん|けん さん の です|の can replace the item once both speakers know what it is.
Ask the price instead of naming it. Keep the full topic.|あのかばんはさんぜんえんです。|あの 鞄~かばん は いくら です か|The price becomes いくら and the statement becomes a question.
A second item has the same owner. Write “This watch is my teacher’s too.” Use この and omit the repeated noun.|このさいふはわたしのせんせいのです。|この 時計~とけい も 私~わたし の 先生~せんせい の です|も follows the second item. The final の stands for the watch.
The object is shoes, not a bag. Deny only the original claim using a polite negative. Keep the topic.|それはかばんです。|それ は 鞄~かばん じゃないです/それ は 鞄~かばん ではないです/それ は 鞄~かばん じゃありません/それ は 鞄~かばん ではありません|A noun predicate needs a negative copula.
Turn the label into a polite question asking whose newspaper this is. Begin with このしんぶん.|このしんぶん → けんさんの|この 新聞~しんぶん は 誰~だれ の です か|Replace the possessor with だれ and preserve の.
Now ask about an object by the listener. Replace the noun phrase with a stand-alone pronoun and keep the question.|このほんはいくらですか。|それ は いくら です か|Use それ when the object is understood and near the listener.`,
vocab: `Identify the more expensive item. Give only its name.|かさははっぴゃくえんです。さいふはせんえんです。|財布~さいふ|The wallet costs 1,000 yen, more than the 800-yen umbrella.
Choose the item to take on a rainy day. Give the Japanese noun.|これはわたしのかさです。それはけんさんのじしょです。|傘~かさ|The umbrella protects you from rain.
You want to look up a Japanese word. Choose the item from this receipt.|にほんごのしんぶん：200えん　にほんごのじしょ：2,000えん|辞書~じしょ|A dictionary supplies word meanings.
Read both claims. Which item belongs to Ken? Give the item alone.|このほんはけんさんのじゃないです。あのとけいはけんさんのです。|時計~とけい|The first claim denies ownership. The second identifies Ken’s watch.
You can spend 600 yen. Which item can you buy? Give its Japanese name.|しんぶん：150えん　くつ：3,000えん|新聞~しんぶん|Only the newspaper is within the budget.
Which item has the same price as the wallet? Give its name.|さいふはせんえんです。かばんもせんえんです。かさはごひゃくえんです。|鞄~かばん|も indicates that the bag shares the first price.
A customer wants something to ride to school. Name the appropriate item.|とけい ／ じてんしゃ ／ くつ|自転車~じてんしゃ|The bicycle is the item the customer can ride.
Supply the question word that would elicit this reply about the book.|このほんは（　）ですか。― よんひゃくえんです。|いくら|The answer is an amount of money, so ask いくら.`
},

{
particles: `The café is where you read the paper at eight. Complete all three gaps.|はちじ（　）きっさてん（　）しんぶん（　）よみます。|に で を|The clock time, action location, and direct object each need a different particle.
Specify a destination and then describe an activity there.|だいがく（　）いきます。だいがく（　）にほんごをべんきょうします。|に で/へ で|A destination takes に or へ. Studying takes で for the location.
Ask whether someone would like to drink tea at home.|うち（　）おちゃ（　）のみません（　）。|で を か|で locates the action, を marks the drink, and か completes the invitation.
Your friend’s book is what you read at the library.|としょかん（　）ともだち（　）ほん（　）よみます。|で の を|Mark the setting, the owner, then the object.
You return to university at four. Use an explicit time marker.|よじ（　）だいがく（　）かえります。|に に/に へ|The first に marks clock time. The second gap marks a destination.
Ask whether the teacher drinks water at school. Use the teacher as the neutral topic.|せんせい（　）がっこう（　）みずをのみます（　）。|は で か|は introduces the teacher and で marks where drinking happens.
Use the object marker and add a second drink with “also.”|みず（　）のみます。おちゃ（　）のみます。|を も|を marks the original drink. も adds the second.
This is an invitation to read a Japanese book. Supply the modifier, object, and question markers.|にほんご（　）ほん（　）よみません（　）。|の を か|の links language and book, を marks the object, and か completes the invitation.`,
sentences: `Invite a friend instead of announcing your plan. Rewrite using a negative polite invitation.|きっさてんでおちゃをのみます。|喫茶店~きっさてん で お茶~おちゃ を 飲みません~のみません か/お茶~おちゃ を 喫茶店~きっさてん で 飲みません~のみません か|Change のみます to のみませんか.
Correct both errors and keep the word order. You read a newspaper at school.|がっこうにしんぶんでよみます。|学校~がっこう で 新聞~しんぶん を 読みます~よみます|School is the action location. The newspaper is the object.
Change only the predicate. Write the whole sentence to say you do not drink coffee.|うちでコーヒーをのみます。|家~うち で コーヒー~こーひー を 飲みません~のみません|The polite nonpast negative ends in ません.
You go to school at six instead. Keep the original destination marker and replace the time.|くじにがっこうへいきます。|六時~ろくじ~6時 に 学校~がっこう へ 行きます~いきます|Use ろくじに while keeping へ for movement to school.
Turn the timetable into a polite sentence. Start with the time, include に, and omit the subject.|7:00 ／ みず ／ のむ|七時~しちじ~ななじ~7時 に 水~みず を 飲みます~のみます|A time phrase precedes the object and polite verb.
Ask someone to join you at the library tomorrow. Use a ませんか invitation, starting with あした.|あした ／ としょかん ／ いく|明日~あした 図書館~としょかん に 行きません~いきません か/明日~あした 図書館~としょかん へ 行きません~いきません か|The destination takes に or へ. いきませんか issues the invitation.
Ask what someone reads at home. Keep the location first and replace the object with a question word.|うちでじしょをよみます。|家~うち で 何~なに を 読みます~よみます か|The unknown object becomes なにを.
Decline by saying you do not watch movies at home. Use the same nouns and a full polite sentence.|うちでえいがをみませんか。|家~うち で 映画~えいが を 見ません~みません/いいえ 家~うち で 映画~えいが を 見ません~みません|Keep the negative predicate and remove the question ending.`,
vocab: `Give the dictionary form of what happens at eight.|しちじにみずをのみます。はちじにしんぶんをよみます。|読む~よむ|The second event is reading. よみます comes from よむ.
Where does Emi read? Give only the place.|えみさんはとしょかんでほんをよみます。うちではみずをのみます。|図書館~としょかん|The で phrase in the first sentence is the reading location.
Complete the breakfast plan with the polite verb for the food. Include its ending.|みずをのみます。あさごはんを（　）。|食べます~たべます|Food takes たべる. The matching polite form is たべます.
Name the day of the library visit, relative to today.|きょうはうちでよみます。あしたはとしょかんにいきます。|明日~あした~あす|The speaker goes to the library tomorrow.
Which drink is actually on the plan? Give the noun.|おちゃはのみません。みずをのみます。|水~みず|The negative statement rules out tea.
Supply the dictionary form of the verb for the trip back home.|だいがくにいきます。よじにうちに（　）。|帰る~かえる|A trip back to one’s home is かえる. The question asks for dictionary form.
Read the invitation. Which activity is proposed? Give the dictionary form of the final verb.|このえいがをみませんか。|見る~みる~観る|みませんか comes from みる and invites the listener to watch.
Complete the polite negative reply using the usual verb for written material.|しんぶんをよみますか。― いいえ、（　）。|読みません~よみません|Repeat the reading verb in its polite negative form.`
},
{
particles: `Introduce the wallet under the chair as new information.|いす（　）した（　）さいふ（　）あります。|の に が|の links chair and position. に locates the object and が introduces it.
You took a photo with Emi at university. Mark Emi as your companion.|えみさん（　）だいがく（　）しゃしん（　）とりました。|と で を|Distinguish the companion, the action location, and the object.
First locate a friend, then describe an action at the same park.|こうえん（　）ともだちがいました。こうえん（　）ほんをよみました。|に で|Existence takes に for location. Reading takes で.
Introduce two animals beside the desk. Join them as a complete list.|つくえのとなり（　）ねこ（　）いぬ（　）います。|に と が|に marks the location. と joins the animals, and が marks the whole list.
Your teacher’s book was on the desk. Make the book the topic.|せんせい（　）ほん（　）つくえのうえ（　）ありました。|の は に|Link owner and book, mark the topic, then give its location.
You went to a park with your friend at nine. Use an explicit time marker.|くじ（　）ともだち（　）こうえん（　）いきました。|に と に/に と へ|に marks the time, と marks the companion, and に or へ marks the destination.
Mention a second place that also has a cat. Fill both gaps to add the second location.|うちにねこがいます。こうえん（　）（　）ねこがいます。|に も|Keep the existence-location particle before the additive particle.
A friend is beside the chair. Then the friend reads a book there.|いす（　）となりにともだちがいます。そこでほん（　）よみます。|の を|の builds the position phrase. を marks the object of reading.`,
sentences: `Report the same event as a polite past negative. Keep the order and all nouns.|きのう、こうえんでしゃしんをとりました。|昨日~きのう 公園~こうえん で 写真~しゃしん を 撮りませんでした~とりませんでした|Use the negative past of とる.
Correct the existence verb and keep the location first.|いすのしたにいぬがあります。|椅子~いす の 下~した に 犬~いぬ が います|A living dog takes います.
Replace the dog with a wallet. Keep the entire location and make the necessary verb change.|つくえのとなりにいぬがいます。|机~つくえ の 隣~となり に 財布~さいふ が あります|An inanimate wallet takes あります.
It happened yesterday. Replace きょう and change the ending, keeping all other words.|きょう、せんせいとえいがをみます。|昨日~きのう 先生~せんせい と 映画~えいが を 見ました~みました~観ました|Change the time word and use the polite past of みる.
Answer where the wallet was. Omit the wallet and say “It was under the chair.” Use ありました.|さいふはどこにありましたか。　いす ↓|椅子~いす の 下~した に ありました|Build いすのした and mark that place with に.
Say that a friend was there too. Write the second sentence using も and a polite past ending.|えみさんがいました。ともだち …|友達~ともだち~友だち も いました|も replaces が for the additional person. Use the past of いる.
Turn the itinerary into a polite past sentence. Begin with the companion; use へ for the destination.|同行（どうこう）：けんさん　目的地（もくてきち）：としょかん|けん さん と 図書館~としょかん へ 行きました~いきました|と marks who went along. へ marks the destination.
Ask which thing was on the chair. Keep the location first and use なに for the unknown thing.|いすのうえにじしょがありました。|椅子~いす の 上~うえ に 何~なに が ありました か|The missing object is なにが. Keep ありました for past existence.`,
vocab: `Look at the two positions. Which animal is higher? Give its name.|つくえのうえにねこがいます。つくえのしたにいぬがいます。|猫~ねこ|The cat is on top and the dog is underneath.
Name what the wallet is directly on.|つくえのとなりにいすがあります。いすのうえにさいふがあります。|椅子~いす|The first sentence locates the chair. The second puts the wallet on it.
Complete the opposite description with a position word.|ほんはさいふのしたです。さいふはほんの（　）です。|上~うえ|If the book is below the wallet, the wallet is above the book.
Which place did the speaker actually visit? Give its name.|としょかんにはいきませんでした。こうえんにいきました。|公園~こうえん|The first destination was ruled out by the past negative.
You took something with a camera yesterday. Supply the noun for what you took.|きのう、こうえんで（　）をとりました。|写真~しゃしん|しゃしんをとる means to take a photograph.
Name the furniture that the cat is under.|いすのとなりにつくえがあります。ねこはつくえのしたです。|机~つくえ|The cat is under the desk. The chair only locates the desk.
Supply the time word for the day before the speaker says this.|きょうはにちようびです。（　）はどようびでした。|昨日~きのう|Saturday was yesterday relative to Sunday.
Which animal did Emi see? Answer with the animal, not the location.|こうえんにいぬがいました。えみさんはうちでねこをみました。|猫~ねこ|The park sentence reports existence. Emi’s action concerns the cat at home.`
},

{
particles: `Introduce your friend as the topic and name the target of their preference in the neutral pattern.|わたし（　）ともだち（　）しずかなまち（　）すきです。|の は が|Build “my friend,” mark the topic, and mark the liked place with が.
You liked the park and liked the sea too. Fill in the neutral preference and then add the second item.|こうえん（　）すきでした。うみ（　）すきでした。|が も|Use が for the first target of すき and も to add a second one.
Suggest going to the sea with Ken, then taking photos there.|けんさん（　）うみ（　）いきましょう。うみ（　）しゃしんをとりましょう。|と に で/と へ で|Separate the companion, destination, and place of an action.
Say you bought inexpensive shoes in a lively town. Mark the action location and direct object.|にぎやかなまち（　）やすいくつ（　）かいました。|で を|The adjectives do not change the roles of town and shoes.
Your friend liked the trip to Okinawa. Complete the standard preference pattern.|ともだちはおきなわ（　）りょこう（　）すきでした。|の が/への が|の links Okinawa with the trip. が marks what was liked.
Ask whether yesterday’s sea was quiet. Keep the sea as the topic.|きのう（　）うみ（　）しずかでした（　）。|の は か|きのうの modifies the sea. The noun phrase takes は and the question ends in か.
Compare visits: the sea was fun, and the park was also fun.|うみ（　）たのしかったです。こうえん（　）たのしかったです。|は も|Set the sea as the topic, then add the park with も.
Invite someone to see a movie in a quiet town. Use the normal object marker.|しずかなまち（　）えいが（　）みません（　）。|で を か|で locates the action, を marks the movie, and か makes an invitation.`,
sentences: `Yesterday’s bag cost a lot. Rewrite the whole statement using the past negative of やすい. Keep the topic.|そのかばんはやすいです。|その 鞄~かばん は 安くなかった~やすくなかった です/その 鞄~かばん は 安くありませんでした~やすくありませんでした|For the い adjective, replace い with くなかった before です.
Describe yesterday’s park using the same adjective and the polite past. Keep the park as topic.|こうえんはにぎやかです。|公園~こうえん は 賑やか~にぎやか でした|A な adjective uses the past copula でした.
Correct the adjective link without changing the meaning or the polite past ending.|しずかのとしょかんでした。|静か~しずか な 図書館~としょかん でした|しずか needs な before the noun.
The trip was not enjoyable. Keep the topic and replace only the adjective ending and any needed copula.|おきなわのりょこうはたのしかったです。|おきなわ~沖縄 の 旅行~りょこう は 楽しくなかった~たのしくなかった です/おきなわ~沖縄 の 旅行~りょこう は 楽しくありませんでした~たのしくありませんでした|The past negative of たのしい is たのしくなかった.
Turn a plan into a suggestion. Keep the adjective and the order. Write the full sentence.|やすいじしょをかいます。|安い~やすい 辞書~じしょ を 買いましょう~かいましょう|Keep やすい directly before じしょ. The suggestion uses ましょう.
Rewrite in the polite past negative. Keep いい as the underlying adjective and keep the topic.|てんきはいいです。|天気~てんき は よくなかった です/天気~てんき は よくありませんでした|いい uses the stem よ for this ending.
Correct the sentence: you like quiet libraries. Keep the topic and noun order.|わたしはしずかのとしょかんをすきです。|私~わたし は 静か~しずか な 図書館~としょかん が 好き~すき です|Use な before the noun and が for the target of すき.
Make the description negative in the past. Use the same adjective, and keep the town as topic.|まちはしずかでした。|町~街~まち は 静か~しずか じゃなかったです/町~街~まち は 静か~しずか ではなかったです/町~街~まち は 静か~しずか じゃありませんでした/町~街~まち は 静か~しずか ではありませんでした|A な adjective takes a negative past copula.`,
vocab: `Give the dictionary form of the weather adjective that describes Monday.|にちようびはあつかったです。げつようびはさむかったです。|寒い~さむい|Monday’s さむかった comes from さむい.
Supply the adjective stem before な. The library is quiet while the town is lively.|にぎやかなまちに（　）なとしょかんがあります。|静か~しずか|しずか takes な before としょかん.
One dictionary costs 500 yen and the other costs 5,000. Supply the ordinary price adjective for the first.|ごひゃくえんのじしょは（　）です。|安い~やすい|やすい describes the lower-priced dictionary.
What did Emi enjoy? Give the noun, not the adjective.|うみはしずかでした。えみさんのりょこうはたのしかったです。|旅行~りょこう|The trip is described as enjoyable. The sea is described as quiet.
Give the dictionary form of the adjective that was negated here.|きのうのまつりはたのしくなかったです。|楽しい~たのしい|Strip the past negative ending from たのしくなかった to recover たのしい.
Which setting would suit Ken’s stated preference? Give the noun for the selected place.|けんさんはしずかなところがすきです。まちはにぎやかです。うみはしずかです。|海~うみ|Ken likes quiet places and the sea is quiet.
Fill in the negative preference stem. Ken likes cats but dislikes dogs.|けんさんはねこがすきです。いぬが（　）です。|嫌い~きらい|きらい names a dislike even though it ends in い.
Use the original dictionary adjective, not its past form. What was the weather like at the sea?|まちはさむかったです。でも、うみはあつかったです。|暑い~あつい|The contrast assigns the hot weather to the sea.`
},
{
particles: `Ask permission to use your friend’s dictionary here. Supply all missing particles.|ここ（　）ともだち（　）じしょをつかって（　）いいですか。|で の も|Mark the action location, the owner, and the permission construction.
Convey a prohibition against taking pictures in the library.|としょかん（　）しゃしん（　）とって（　）いけません。|で を は|The action takes place at the library. The photo is its object. てはいけません prohibits it.
Give the cold weather as your reason for closing the window.|さむいです（　）、まど（　）しめます。|から を|から marks the reason and を marks the object being closed.
Ask someone to sit on this chair and read the book. Keep the ordinary object marker.|このいす（　）すわって、ほん（　）よんでください。|に を|に marks where to sit. を marks what to read.
Contrast what is allowed with what is prohibited at the same place.|ここでみずをのんで（　）いいです。たべて（　）いけません。|も は|Permission uses てもいい. Prohibition uses てはいけません.
Ask permission to enter the teacher’s room. Supply owner, destination, and permission markers.|せんせい（　）へや（　）はいって（　）いいですか。|の に も/の へ も|Build the owner phrase, mark the room entered, then use てもいい.
Ask a friend to wait at the exit and then take luggage home. Fill the action location and object gaps.|でぐち（　）まって、にもつ（　）もってかえってください。|で を|Waiting takes place at the exit and luggage is what the friend carries home.
Breakfast is the reason for returning home. Mark the food, reason, and destination.|うちであさごはん（　）たべます（　）、うち（　）かえります。|を から に/を から へ|を marks the meal, から introduces its clause as a reason, and に or へ marks home.`,
sentences: `Ask permission instead of giving a request. Keep the object and use a polite question.|じしょをつかってください。|辞書~じしょ を 使って~つかって も いいです か|Keep the te-form and replace ください with もいいですか.
Change permission into a prohibition. Keep the place and verb.|ここですわってもいいです。|ここ で 座って~すわって は いけません|Prohibition uses the te-form followed by はいけません.
Join these actions into one polite past sentence, keeping their order and all nouns.|まどをあけました。いすにすわりました。|窓~まど を 開けて~あけて 椅子~いす に 座りました~すわりました|The first action takes the te-form. The last action keeps past tense.
Ask politely for both actions in order. Use one ください at the end.|ほんをよむ → なまえをかく|本~ほん を 読んで~よんで 名前~なまえ を 書いて~かいて ください~下さい|よむ has よんで; かく has かいて.
Make the reason explicit. Join both sentences with から without changing their order or polite forms.|あついです。まどをあけます。|暑い~あつい です から 窓~まど を 開けます~あけます|Attach から to the polite reason clause before the resulting action.
Ask permission to go to the park. Convert the plan into a polite てもいい question, retaining へ.|こうえんへいきます。|公園~こうえん へ 行って~いって も いいです か|いく has the irregular te-form いって.
Give a request rather than describing the plan. Keep the exit as the place.|でぐちでまちます。|出口~でぐち で 待って~まって ください~下さい|まつ changes to まって before ください.
Join the two actions in order. Write a single sentence with only its final verb in polite past tense.|みずをのみました。うちにかえりました。|水~みず を 飲んで~のんで 家~うち に 帰りました~かえりました|のむ takes のんで, and the final verb carries past tense.`,
vocab: `The door is closed. Before entering, complete the polite request with the whole missing te-form.|ドアを（　）ください。|開けて~あけて|The door must be opened before entering. To open something is あける. Its te-form is あけて.
It is noisy outside, so you want the open window closed. Supply the missing te-form.|まどを（　）ください。|閉めて~しめて|しめる is the transitive verb for closing something.
Someone is already standing. Ask them to take a seat. Give the missing te-form.|このいすに（　）ください。|座って~すわって|すわる changes to すわって.
A teacher wants the seated class to stand up. Supply the missing te-form.|みなさん、（　）ください。|立って~たって|The te-form of たつ is たって.
A sign allows you to go inside. Give the dictionary form of the action permitted.|ここからはいってもいいです。|入る~はいる|はいって is the te-form of はいる.
Which place is the meeting point? Use the single noun for it.|へやにはいってはいけません。でぐちでまってください。|出口~でぐち|The waiting instruction places the meeting at the exit.
You need to consult a dictionary. Ask permission with the te-form meaning “use.”|このじしょを（　）もいいですか。|使って~つかって|つかう becomes つかって before もいい.
Which item must stay here? Give the noun from the prohibition.|じしょをもっていってもいいです。にもつをもっていってはいけません。|荷物~にもつ|The dictionary may be taken. The second clause prohibits taking the luggage.`
},
{
particles: `Aki lives in Kyoto and works at a company. Supply the two place markers.|あきさんはきょうと（　）すんでいて、かいしゃ（　）はたらいています。|に で|Use に for where someone lives and で for where they work.
Describe your older brother’s eyes. Mark the person and then his feature.|あに（　）め（　）おおきいです。|は が|The person is the topic and the part being described takes が.
Your sister went to the river to take pictures. Supply the object marker and purpose marker.|あねはかわへしゃしん（　）とり（　）いきました。|を に|を marks the object of とる and に follows the stem とり.
Say how many people are in the cafeteria. Mark the location and the people present.|しょくどう（　）がくせい（　）よにんいます。|に が|Use に for the location of existence and が for the people.
Your mother is wearing a hat and glasses. Supply both object markers.|はははぼうし（　）かぶって、めがね（　）かけています。|を を|Both articles of clothing take を before their respective verbs.
Describe your older brother’s glasses. Mark the owner and then the subject of the color description.|あに（　）めがねは、フレーム（　）くろいです。|の が|の connects あに to めがね, and が marks the part being described.
Your brother is going to the department store to buy a hat. Mark the destination and purpose.|あにはデパート（　）ぼうしをかい（　）いきます。|に に/へ に|Use に or へ for the destination and に after the verb stem for purpose.
Your father is an employee and works in Tokyo. Complete the noun link and action location.|ちちはかいしゃいん（　）、とうきょう（　）はたらいています。|で で|The first で links a noun predicate and the second marks the place of work.`,
sentences: `Change the verb to say that the person is reading right now. Keep all other words.|まいさんはいまほんをよみます。|まい さん は 今~いま 本~ほん を 読んで~よんで います|Use the te-form 読んで with います for the action in progress.
Describe your older brother’s current residence. Keep the location and use polite speech.|あにはきょうとにすみます。|兄~あに は 京都~きょうと に 住んで~すんで います|住んでいます describes an established place of residence.
Turn the plan into one sentence about the purpose of the trip. Start with the destination and keep へ.|こうえんへいきます。しゃしんをとります。|公園~こうえん へ 写真~しゃしん を 撮り~とり に 行きます~いきます|Replace とります with its stem とり before に行きます.
Describe both traits together, in the original order, with one polite ending.|あねはやさしいです。しんせつです。|姉~あね は 優しくて~やさしくて 親切~しんせつ です|The first i-adjective takes くて and the second keeps です.
Combine the two descriptions in one sentence, keeping the original topic and order.|このしょくどうはしずかです。べんりです。|この 食堂~しょくどう は 静か~しずか で 便利~べんり です|Use で after the first na-adjective.
The count was wrong. Change it to two students and keep the rest.|へやにがくせいがさんにんいます。|部屋~へや に 学生~がくせい が 二人~ふたり~2人 います|The special reading for two people is ふたり.
Replace the sister’s action with her current state of wearing glasses. Keep the topic.|あねはめがねをかけます。|姉~あね は 眼鏡~めがね を かけて います|かけています can describe glasses already being worn.
Answer that you do not know. Use the usual polite negative and omit the object.|このひとをしっていますか。|知りません~しりません|The usual reply is 知りません.`,
vocab: `Everyone else is sitting. Give the noun for the family member who is singing.|ははとあにはすわっています。あねはうたっています。|姉~あね|あね means the speaker’s older sister.
Give the dictionary form for putting on the item described here.|けんさんはぼうしをかぶっています。|かぶる|Use かぶる for headwear.
Give the dictionary form for putting on footwear.|これからくつを（　）。|はく|Use はく for shoes and clothes worn on the lower body.
Supply the count of people. There is a teacher and one student in the room.|へやに（　）います。|二人~ふたり~2人|Two people is ふたり.
Choose the adjective for the second person’s shorter hair. Supply its dictionary form.|あねはかみがながいです。はははかみが（　）です。|短い~みじかい|みじかい describes a short length.
Where do they eat at the university? Answer with the place noun from the passage.|たなかさんはだいがくのしょくどうでひるごはんをたべます。|食堂~しょくどう|しょくどう means a cafeteria or dining hall.
Supply the kinship term for your own father when speaking to your teacher.|（　）はとうきょうではたらいています。|父~ちち|Use ちち for your father when speaking to someone outside the family.
Give the dictionary form of the residence verb.|おとうとはおおさかにすんでいます。|住む~すむ|すんで is the te-form of すむ.`
},
{
particles: `Report that Emi said she will cook. Supply the subject, object, and quotation markers.|えみさん（　）りょうり（　）する（　）いっていました。|は を と|Use は for the speaker, を with りょうりをする, and と to mark what was said.
Ask who will drive and mark the quoted content in the answer.|だれ（　）うんてんしますか。けんさんがうんてんする（　）おもいます。|が と|が marks the unknown subject, and と marks the thought’s content.
Say you enjoy making food. Supply the marker that turns the verb into an activity and the following particle.|りょうりをつくる（　）（　）すきです。|の が|の nominalizes the verb phrase and が connects it to すき.
Say you aren’t taking anything. Supply both the negative-indefinite marker and the request connector.|なに（　）もっていきません。カメラをもっていかない（　）ください。|も で|なにも pairs with a negative and で connects ない to ください.
Ask someone to make something and say you’ll wash the tomatoes. Supply both particles.|なに（　）つくってください。わたしはトマト（　）あらいます。|か を|なにか means something, and を marks what gets washed.
Say that it will rain in Tokyo, in your opinion. Fill the location of the event, subject, and quotation markers.|とうきょう（　）あめ（　）ふる（　）おもいます。|で が と|で locates the rainfall, が marks what falls, and と quotes the thought.
Identify the person who is good at karaoke. Fill the subject and activity markers.|だれ（　）カラオケ（　）じょうずですか。|が が|The first が marks the unknown subject. The second identifies what they’re good at.
Ask someone not to throw anything away. Supply the negative-indefinite marker and request connector.|なに（　）すてない（　）ください。|も で|なにも combines with すてない, and ないでください gives the request.`,
sentences: `Tell a friend casually you are not going to the party. Keep the destination and particle.|パーティーにいきません。|パーティー に 行かない~いかない|Replace the polite negative with the short negative of 行く.
Express the statement as your opinion. Keep the topic and use polite おもいます.|あのまちはゆうめいです。|あの 町~まち は 有名~ゆうめい だ と 思います~おもいます|The affirmative short form of a na-adjective takes だ before と.
Report the statement as something Ken said. Begin with Ken as the topic and quote the content in short form.|けんさん「うんてんしません。」|けん さん は 運転しない~うんてんしない と 言っていました~いっていました|Use the present short negative inside the quotation.
Change the request so the person keeps the box. Begin with the same object.|このはこをすててください。|この 箱~はこ を 捨てない~すてない で ください|Use the negative form plus でください.
Say you like washing dishes. Use さらをあらう as the activity and leave the topic understood.|さらをあらう|皿~さら を 洗う~あらう の が 好き~すき です|の turns the verb phrase into an activity.
Make the statement into a casual yes/no question about tomorrow. Keep the wording and remove only the polite ending.|あしたはひまですか。|明日~あした は 暇~ひま|A casual question can end at the na-adjective’s stem.
You’re correcting someone who said Mika will cook. Identify Emi as the cook, starting with her name and using the focused subject marker.|みかさんがりょうりします。|えみ さん が 料理します~りょうりします|が marks the specific person who will do the action.
Change the sentence to say that you didn’t make anything. Keep けさ and polite past tense.|けさ、なにかつくりました。|今朝~けさ 何も~なにも 作りませんでした~つくりませんでした|Pair 何も with a negative predicate.`,
vocab: `Give the noun for the weather this morning. Answer with the word used in the passage.|けさはくもりでした。いまはあめです。|曇り~くもり|くもり means cloudy weather.
A friend asks whether you need a camera. Supply the dictionary verb for need.|カメラが（　）？|要る~いる|要る means to need something.
Give the dictionary form for cleaning, the activity the speaker does before laundry.|いつもそうじしてから、せんたくします。|掃除する~そうじする|そうじする means to clean or tidy up.
What will the friend do with the unused papers? Use the dictionary form.|ともだちはいらないかみをすてます。|捨てる~すてる|すてる means to throw away.
Supply the single word for the meal that takes place every week, as named here.|まいしゅうみんなでバーベキューをします。|バーベキュー|The Japanese loanword is バーベキュー.
Which season does the speaker like? Answer with the season noun from the passage.|わたしはなつがすきです。あにはふゆがすきです。|夏~なつ|The speaker names summer.
Give the dictionary form of the verb for taking an item along to the picnic.|ピクニックにカメラをもっていきます。|持っていく~もっていく~持って行く|もっていく means to take an object along.
What will fall tomorrow? Give the weather noun.|てんきよほうでは、あしたゆきがふるといっていました。|雪~ゆき|ゆき means snow.`
}
];
