// Each lesson contains original drills aligned with its Genki I grammar topics.
// Particle rows: context | prompt | accepted answers | explanation.
// Sentence rows: English cue | tiles in one accepted order | distractors | additional accepted order.
const lessons = [
{
title:"New friends", jp:"あたらしいともだち", focus:"Introduce yourself, ask simple questions, and connect nouns with particles.",
topics:"Introductions · Questions · Possession", signature:"は・の・か",
notes:[
["Introduce yourself","Use A は B です to say what A is. The topic particle は is pronounced wa.","わたしは がくせいです。","I’m a student."],
["Ask a question","Add か after です to turn a statement into a polite question.","せんこうは なんですか。","What is your major?"],
["Connect nouns","Put the owner or category first, followed by の and the main noun.","わたしの せんこう","my major"]],
vocab:`がくせい|学生|student|gakusei
せんせい|先生|teacher|sensei
だいがく|大学|university|daigaku
せんこう|専攻|major (field of study)|senkou
にほんご|日本語|Japanese language|nihongo
でんわ|電話|telephone|denwa
いま|今|now|ima
ともだち|友達|friend|tomodachi
りゅうがくせい|留学生|international student|ryuugakusei
こうこう|高校|high school|koukou`,
particles:`Introduce your major. Mark the topic.|せんこう＿にほんごです。|は|は introduces せんこう as the topic.
Ask whether someone is a teacher.|せんせいです＿。|か|Final か marks a polite question.
Say “my friend.”|わたし＿ともだち|の|の connects an owner with the following noun.
Introduce yourself as a student. Mark the topic.|わたし＿がくせいです。|は|は marks the person you are talking about.
Ask what time it is.|いま、なんじです＿。|か|なんじ asks the time. か closes the polite question.
Say “a Japanese-language teacher.”|にほんご＿せんせい|の|の links the subject taught to せんせい.
Say “a university student” using two nouns.|だいがく＿がくせい|の|だいがく modifies がくせい through の.
Ask about someone’s major. Mark the topic.|せんこう＿なんですか。|は|Here せんこう is the topic and なん asks what it is.`,
sentences:`I am an international student. Include “I.”|わたし は りゅうがくせい です|の か
Is your friend a teacher? Use “friend” as the topic.|ともだち は せんせい です か|の
My major is Japanese. Include “my.”|わたし の せんこう は にほんご です|か
It is three o’clock now. Start with “now.”|いま さんじ です|の か
What is your major? Start with the topic “major.”|せんこう は なん です か|の
I am a university student. Use both noun tiles for university and student.|わたし は だいがく の がくせい です|か
Is it four o’clock? Leave the topic understood.|よじ です か|は の
My friend is a teacher. Include “my.”|わたし の ともだち は せんせい です|か`
},
{
title:"Shopping",jp:"かいもの",focus:"Identify objects, ask prices, and distinguish things near you from things near someone else.",
topics:"Demonstratives · Prices · も",signature:"これ・それ",
notes:[
["Point to an object","これ stands alone. この needs a noun after it. Use こ for things near you, そ near the listener, and あ away from both.","この かさは いくらですか。","How much is this umbrella?"],
["Add another item","Replace the topic marker は with も to say that something is also true.","これも わたしのです。","This is mine too."],
["Identify the owner","だれの asks whose something is. You can use の alone after a possessor when the item is understood.","それは だれのですか。","Whose is that?"]],
vocab:`かさ|傘|umbrella|kasa
かばん|鞄|bag|kaban
くつ|靴|shoes|kutsu
さいふ|財布|wallet|saifu
ほん|本|book|hon
とけい|時計|watch or clock|tokei
じてんしゃ|自転車|bicycle|jitensha
しんぶん|新聞|newspaper|shinbun
いくら||how much|ikura
じしょ|辞書|dictionary|jisho`,
particles:`You have a bag. Say “This is my bag too.”|これ＿わたしのかばんです。|も|も adds another item to the same group.
Ask whose watch it is.|だれ＿とけいですか。|の|だれの asks “whose.”
Ask the price. Mark this umbrella as the topic.|このかさ＿いくらですか。|は|は sets このかさ as the topic of the price question.
Say “That book is mine.” Supply the possessive ending.|そのほんはわたし＿です。|の|わたしの stands for “mine” when the item is understood.
Ask if these are shoes.|これはくつです＿。|か|Put か at the end of the polite question.
Say “a Japanese-language dictionary.”|にほんご＿じしょ|の|の connects the language to the type of book.
Your friend is a student. Say “I am a student too.”|わたし＿がくせいです。|も|も conveys “also.”
Ask where the wallet is. Mark the wallet as topic.|さいふ＿どこですか。|は|Use は to introduce the item you are locating.`,
sentences:`How much is this watch near me?|この とけい は いくら です か|これ の
Whose bag is that near you? Start with “that.”|それ は だれ の かばん です か|その
This is my wallet. Use the stand-alone “this.”|これ は わたし の さいふ です|この
That umbrella near you is mine. Use the possessive ending.|その かさ は わたし の です|それ
That over there is also a dictionary.|あれ も じしょ です|あの は
Where is the bicycle? Mark it as the topic.|じてんしゃ は どこ です か|の
This is not a newspaper. Use the polite negative tile.|これ は しんぶん じゃないです|この も
That book over there is 500 yen.|あの ほん は ごひゃくえん です|あれ の`
},
{
title:"Making a date",jp:"デートの約束",focus:"Describe daily routines with verbs, places, destinations, and times.",
topics:"Action particles · Time · Invitations",signature:"を・で・に",
notes:[
["Object and action","を marks what an action acts on. で marks where that action happens.","うちで ほんを よみます。","I read a book at home."],
["Time and destination","Use に with a specific clock time. に or へ can mark a destination. Words like あした usually stand alone.","ろくじに うちに かえります。","I go home at six."],
["Invite someone","A negative polite verb followed by か can invite someone to do something.","えいがを みませんか。","Would you like to see a movie?"]],
vocab:`たべる|食べる|to eat|taberu
のむ|飲む|to drink|nomu
よむ|読む|to read|yomu
みる|見る|to watch or see|miru
いく|行く|to go|iku
かえる|帰る|to return home|kaeru
えいが|映画|movie|eiga
としょかん|図書館|library|toshokan
みず|水|water|mizu
あした|明日|tomorrow|ashita`,
particles:`Mark the thing you drink.|みず＿のみます。|を|みず is the direct object of のみます.
Mark the place where you read.|としょかん＿ほんをよみます。|で|An action takes place at the library, so use で.
Mark the exact time you get up.|しちじ＿おきます。|に|に attaches to the specific clock time.
Mark school as the destination.|がっこう＿いきます。|に/へ|Both に and へ can mark a destination with いきます.
Mark what you watch.|えいが＿みます。|を|を marks えいが as the object of みます.
Mark the place where you eat.|うち＿あさごはんをたべます。|で|Use で for the location of eating.
Use the ordinary unmarked time expression “tomorrow.”|あした＿としょかんにいきます。|∅|あした does not need a time particle.
Invite a friend to drink tea.|おちゃをのみません＿。|か|ませんか turns this into an invitation.`,
sentences:`I drink water at home. Leave “I” understood.|うち で みず を のみます|に|みず を うち で のみます
I get up at seven. Mark the exact time.|しちじ に おきます|で を
I don’t read newspapers. Mark the direct object.|しんぶん を よみません|に よみます
Would you like to see a movie? Use a negative invitation.|えいが を みません か|に みます
I’m going to the library tomorrow. Start with tomorrow and use へ.|あした としょかん へ いきます|で を
I eat breakfast at home. Begin with the place.|うち で あさごはん を たべます|に
I return home at nine. Begin with the time. Use に for both time and destination.|くじ に うち に かえります|で
I read a book at the library. Leave the subject understood.|としょかん で ほん を よみます|に|ほん を としょかん で よみます`
},
{
title:"The first date",jp:"初めてのデート",focus:"Locate people and objects, recount past events, and describe who went with you.",
topics:"Existence · Location · Past tense",signature:"に・が・と",
notes:[
["Say what exists","Use います for people and animals and あります for objects. に marks the location and が introduces what is there.","いすの したに ねこが います。","There is a cat under the chair."],
["Talk about the past","Change ます to ました for a completed action. Use ませんでした for a past negative.","きのう ほんを よみました。","I read a book yesterday."],
["Say who came along","Use と after a companion. Link a place word to a noun with の, as in つくえの うえ.","ともだちと いきました。","I went with a friend."]],
vocab:`ねこ|猫|cat|neko
いぬ|犬|dog|inu
いす|椅子|chair|isu
つくえ|机|desk|tsukue
うえ|上|above or on top|ue
した|下|underneath|shita
きのう|昨日|yesterday|kinou
こうえん|公園|park|kouen
しゃしん|写真|photograph|shashin
となり|隣|next door or beside|tonari`,
particles:`Introduce the animal that is there.|こうえんにいぬ＿います。|が|が introduces the dog that exists in the park.
Mark the location of an object.|つくえのうえ＿ほんがあります。|に|に marks where the book exists.
Say you went with a friend.|ともだち＿こうえんにいきました。|と|と marks the companion.
Say “under the chair.”|いす＿した|の|の links the reference object to the position.
Mark where you took a photo.|こうえん＿しゃしんをとりました。|で|Taking a photo is an action, so its location takes で.
Mark the object of the past action.|きのう、ほん＿よみました。|を|Past tense does not change the object marker.
Say “a cat and a dog.”|ねこ＿いぬ|と|と joins the two nouns in a complete list.
Say the dog is there too.|ねこがいます。いぬ＿います。|も|も adds the dog to the cat already mentioned.`,
sentences:`There is a cat under the desk. Begin with the location.|つくえ の した に ねこ が います|で あります
There is a book on the chair. Begin with the location.|いす の うえ に ほん が あります|います
I went with a friend yesterday. Begin with yesterday.|きのう ともだち と いきました|を いきます
I didn’t watch a movie yesterday. Begin with yesterday.|きのう えいが を みませんでした|で みました
I took a photo at the park. Start with the park.|こうえん で しゃしん を とりました|に
There is a dog beside the desk. Begin with the location.|つくえ の となり に いぬ が います|あります
It was Sunday yesterday. Start with yesterday as the topic.|きのう は にちようび でした|です
I also read a book. Mark “book” as the additional item.|ほん も よみました|を と`
},
{
title:"A trip to Okinawa",jp:"沖縄旅行",focus:"Describe a trip, compare adjective forms, and say what you like.",
topics:"Adjectives · Likes · Suggestions",signature:"い・な・が",
notes:[
["Use い adjectives","An い adjective goes directly before a noun. For the past, replace the final い with かった.","たのしい りょこうでした。","It was a fun trip."],
["Use な adjectives","Add な directly before a noun. With です, leave な out. For polite past descriptions use でした.","しずかな うみです。","It is a quiet sea."],
["State a preference","Mark the thing liked with が. Use ましょう for an affirmative suggestion.","わたしは うみが すきです。","I like the sea."]],
vocab:`うみ|海|sea|umi
りょこう|旅行|trip|ryokou
たのしい|楽しい|fun or enjoyable|tanoshii
あつい|暑い|hot (weather)|atsui
さむい|寒い|cold (weather)|samui
しずか|静か|quiet (adjective stem)|shizuka
すき|好き|fond of (adjective stem)|suki
きらい|嫌い|disliked (adjective stem)|kirai
やすい|安い|inexpensive|yasui
にぎやか|賑やか|lively (adjective stem)|nigiyaka`,
particles:`Mark the thing you like in the neutral pattern.|わたしはうみ＿すきです。|が|すき describes a preference. が marks its target.
You like cats. Say you like dogs too.|いぬ＿すきです。|も|も adds another liked animal.
Mark the place where you swam.|うみ＿およぎました。|で|Swimming is an action performed at a location.
Mark the destination of your trip.|おきなわ＿いきました。|に/へ|Either に or へ marks the destination.
Ask whether the trip was fun.|りょこうはたのしかったです＿。|か|か marks the question even in past tense.
Say you went with a friend.|ともだち＿うみにいきました。|と|と marks the companion on the trip.
Mark the object in this suggestion.|しゃしん＿とりましょう。|を|を marks the photo in the expression “take a photo.”
Mark the trip as the topic.|りょこう＿たのしかったです。|は|は marks what you are describing.`,
sentences:`The trip was fun. Mark the trip as the topic.|りょこう は たのしかった です|たのしい でした
It is a quiet sea. Put the adjective before the noun.|しずか な うみ です|の が
I like cats. Include “I” and mark cats with が.|わたし は ねこ が すき です|を
It wasn’t hot yesterday. Start with yesterday.|きのう は あつくなかった です|あつい でした
Let’s take a photo. Use an affirmative suggestion.|しゃしん を とりましょう|が とりました
It was a lively town. Put the adjective before the noun.|にぎやか な まち でした|の です
The sea was beautiful. Use きれい as the predicate.|うみ は きれい でした|な です
The trip was good. Use the polite past of いい.|りょこう は よかった です|いい でした`
},
{
title:"A day in Robert’s life",jp:"ロバートさんの一日",focus:"Link actions with the te-form, make requests, and ask for permission.",
topics:"Te-form · Permission · Reasons",signature:"て・も・は",
notes:[
["Form a request","Use the te-form followed by ください. For 読む the te-form is よんで. For 書く it is かいて.","なまえを かいてください。","Please write your name."],
["Permission and prohibition","て (or で) + もいいですか asks permission. て (or で) + はいけません expresses a prohibition.","ここで たべてもいいですか。","May I eat here?"],
["Link actions and reasons","Put earlier actions in the te-form. The last verb carries the tense. A clause ending in から gives a reason.","ほんを よんで、ねました。","I read a book and went to sleep."]],
vocab:`あける|開ける|to open (something)|akeru
しめる|閉める|to close (something)|shimeru
すわる|座る|to sit down|suwaru
たつ|立つ|to stand up|tatsu
まつ|待つ|to wait|matsu
つかう|使う|to use|tsukau
はいる|入る|to enter|hairu
でぐち|出口|exit|deguchi
まど|窓|window|mado
にもつ|荷物|luggage|nimotsu`,
particles:`Complete the permission pattern: May I sit here?|ここにすわって＿いいですか。|も|The te-form plus もいい asks or grants permission.
Complete the prohibition: You must not enter.|はいって＿いけません。|は|てはいけません expresses a prohibition.
Mark the thing to open.|まど＿あけてください。|を|The window is the direct object.
Mark the place where you use the phone.|ここ＿でんわをつかってもいいですか。|で|Using a phone is an action located by で.
Give the reason: I’ll go home because it’s cold.|さむいです＿、うちにかえります。|から|から follows a clause that gives the reason.
Mark the chair as the place you sit down on.|このいす＿すわってください。|に|すわる takes に for the place you settle onto.
Ask permission to read a book.|ほんをよんで＿いいですか。|も|The pattern also works after the voiced ending で.
Mark the room you enter.|へや＿はいってください。|に/へ|に or directional へ introduces the room entered.`,
sentences:`Please close the window. Use a te-form request.|まど を しめて ください|しめる が
May I use this phone? Mark phone as the object.|この でんわ を つかって も いいです か|は つかう
You must not take photos here. Begin with “here.”|ここ で しゃしん を とって は いけません|も に
I read a book and went to sleep. Keep the actions in order.|ほん を よんで ねました|よみます よって
Please wait here. Mark the place of waiting.|ここ で まって ください|に まちて
May I open the window? Use the permission pattern.|まど を あけて も いいです か|は
I went home because it was cold. Put the reason first.|さむかったです から うち に かえりました|まで で
Go to the library and read a book, please. Use に for the destination.|としょかん に いって ほん を よんで ください|いきて で`
},
{
title:"Family picture",jp:"かぞくのしゃしん",focus:"Talk about your family, describe people, and explain what they’re doing.",
topics:"ている · Descriptions · Purpose · Counting people",signature:"ている・にいく",
notes:[
 ["Actions in progress","Add います to a verb’s te-form for something happening now.","あねは いま うたを うたっています。","My older sister is singing now."],
 ["Continuing states","With verbs such as すむ and けっこんする, the same form describes the state that follows a change. The usual negative of しっています is しりません.","あには きょうとに すんでいます。","My older brother lives in Kyoto."],
 ["Describe someone’s features","Use は for the person and が for the trait you describe.","ははは かみが みじかいです。","My mother has short hair."],
 ["Join descriptions","Replace the final い of an i-adjective with くて. Use で after a na-adjective stem or a noun.","このまちは しずかで、べんりです。","This town is quiet and convenient."],
 ["Go somewhere to do something","Use the verb stem before にいく or にくる to give the purpose of the trip.","こうえんへ しゃしんを とりに いきます。","I’m going to the park to take pictures."],
 ["Count people","Use ひとり for one, ふたり for two, and a number plus にん for most larger counts. Ask how many with なんにん.","しょくどうに がくせいが さんにん います。","There are three students in the cafeteria."]
],
particles:`Mark the activity in progress: My brother is singing a song.|あには うた＿ うたっています。|を|The song is the object of うたう.
Mark where someone lives.|あねは おおさか＿ すんでいます。|に|すむ takes に for the place of residence.
Mark the feature being described: His eyes are big.|あのひとは め＿ おおきいです。|が|が marks the feature, め, while は marks the person.
Mark the purpose of going to the park.|こうえんへ しゃしんを とり＿ いきます。|に|The stem とり plus に gives the purpose.
Mark the workplace where someone works.|ちちは かいしゃ＿ はたらいています。|で|で marks the place where someone works.
Mark the object being worn.|ははは めがね＿ かけています。|を|めがね takes the object marker を with かける.
Mark the people present: There are two teachers in the room.|へやに せんせい＿ ふたり います。|が|が marks who is present.
Connect two descriptions: The dining hall is quiet and convenient.|しょくどうは しずか＿、べんりです。|で|Use で to link a na-adjective to another description.`,
sentences:`My older sister is singing a song now. Begin with older sister.|あね は いま うた を うたって います|うたい が
My younger brother lives in Kyoto. Begin with younger brother.|おとうと は きょうと に すんで います|すみ で
My mother has long hair. Begin with mother.|はは は かみ が ながいです|を に
This department store is big and convenient. Put big first.|この デパート は おおきくて べんりです|おおきい べんりで
I’m going to the park to take photos. Use へ for the destination.|こうえん へ しゃしん を とり に いきます|とって で
There are two students in the cafeteria. Start with the cafeteria.|しょくどう に がくせい が ふたり います|ににん あります
My father wears glasses. Use the continuing-state form.|ちち は めがね を かけて います|かける が
My older brother is tall and kind. Put tall first.|あに は せ が たかくて しんせつです|たかい しんせつな`
},
{
title:"Barbecue",jp:"バーベキュー",focus:"Speak casually, share opinions, report what someone said, and make negative requests.",
topics:"Short forms · Quoting · ないで · が",signature:"とおもう・ないで",
notes:[
 ["Present short forms","Use the dictionary form for a positive verb. For negatives, たべる becomes たべない, よむ becomes よまない, and かう becomes かわない. Learn しない, こない, and ない separately.","あしたは べんきょうしない。","I’m not studying tomorrow."],
 ["Casual questions","Use a short form with rising intonation in a casual question. Nouns and na-adjectives usually drop だ in this kind of question.","あした、ひま？","Are you free tomorrow?"],
 ["Share a thought","Put the short form before とおもいます. For affirmative nouns and na-adjectives, include だ.","あのこうえんは しずかだと おもいます。","I think that park is quiet."],
 ["Report speech","Put what the person said in short form before といっていました.","あには パーティーに いかないと いっていました。","My older brother said he isn’t going to the party."],
 ["Ask someone to refrain","Add でください to a verb’s ない-form.","ここで およがないで ください。","Please don’t swim here."],
 ["Talk about activities","Use a short-form verb plus の to name an activity. が connects it to すき, きらい, じょうず, or へた.","ははは りょうりするのが じょうずです。","My mother is good at cooking."],
 ["Identify the subject","Use が after question words such as だれ when asking who does something. Use が with the answer, too.","だれが トマトを きりますか。","Who will cut the tomatoes?"],
 ["Say something or nothing","Use なにか for something. Use なにも with a negative predicate to mean nothing.","けさは なにも たべませんでした。","I didn’t eat anything this morning."]
],
particles:`Mark the quoted thought: I think it will snow tomorrow.|あした ゆきが ふる＿ おもいます。|と|と introduces the content of the thought.
Mark the reported words.|けんさんは いかない＿ いっていました。|と|と separates the reported words from いっていました.
Nominalize the verb: I like cooking.|りょうりする＿が すきです。|の|の turns the verb phrase into an activity.
Mark the activity I’m good at.|そうじするの＿ じょうずです。|が|が marks the activity linked to じょうず.
Ask who will drive.|だれ＿ うんてんしますか。|が|が marks the unknown subject.
Complete the negative request: Please don’t throw it away.|すてない＿ ください。|で|Use ないでください to ask someone to refrain.
Say that you didn’t eat anything.|なに＿ たべませんでした。|も|なにも combines with a negative verb.
Say that you’ll make something.|なに＿ つくります。|か|なにか refers to an unspecified thing.`,
sentences:`Do you need chopsticks? Ask casually and keep the subject marker.|はし が いる|ある を
I think it will rain tomorrow. Use a polite reporting verb.|あした あめ が ふる と おもいます|ふります を
My older sister said she won’t drive. End with the polite reporting expression.|あね は うんてんしない と いっていました|うんてんしません が
Please don’t take the camera along. Keep the object marker.|カメラ を もっていかない で ください|もっていって が
I like cooking. Leave the topic understood.|りょうりする の が すきです|を に
Who will cut the tomatoes? Use a polite question.|だれ が トマト を きります か|は きる
I didn’t do anything this morning. Start with this morning.|けさ は なにも しませんでした|なにか しました
I think the place is famous. Use that place as the topic.|あの ところ は ゆうめいだ と おもいます|ゆうめいな ゆうめいです`
}
];
