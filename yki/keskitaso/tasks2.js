// Fictional intermediate practice material, part 2. All people, places and events are invented.
{
// Topic and language-focus tags for the original tasks (indices 0–7).
[[2,[12]],[5,[1]],[8,[]],[2,[]],[4,[11]],[6,[13]],[5,[]],[5,[]]]
.forEach(([topic,focus],i)=>Object.assign(tasks[i],{topic,focus}));

tasks.push(
{id:'K-PU-01',type:0,min:5,topic:0,focus:[1,12],title:'Kohtelias kieltäytyminen',desc:'Kieltäydy kutsusta ystävällisesti ja ehdota toista aikaa.',
prompt:'A friend from your evening class invites you to her birthday dinner on Saturday. You cannot go, because you have already promised to help another friend move house. Leave a 30-second voice message. Thank her, say no politely, give your reason and suggest another time to meet.',
turns:['She replies, “Oh, that’s a shame. Can’t you come after the move?” Answer in 20 seconds.','Now say no to the same invitation in a short message to a very close friend. Keep it friendly and relaxed.'],
sample:'Hi Leila, thank you so much for the invitation! I’m really sorry, but I can’t come on Saturday. I promised to help a friend move house, and it will take all day. I hope you have a lovely birthday. Could we meet for coffee next week instead? I’d like to celebrate with you.',
why:'Viestissä on kaikki pyydetyt osat: kiitos, kieltäytyminen, syy ja uusi ehdotus. Lopetus kertoo, että puhuja haluaa tavata.',
trap:'Viesti jää muotoon “No, sorry, I’m busy.” Kuulija voi luulla, ettet halua tavata häntä lainkaan.',
check:['Kiititkö ja kieltäydyitkö selvästi?','Kerroitko syyn yhdellä lauseella?','Ehdotitko uutta aikaa?'],
next:'Kieltäydy kutsusta, johon sinulla ei ole erityistä estettä. Pysy silti ystävällisenä ja rehellisenä.',
contrast:['Thank you, but I can’t come on Saturday. I have to help my friend. Maybe next week?','I’d have loved to come, but I’ve promised to help a friend move that day. How about coffee next week to celebrate?','B1-vastaus hoitaa asian lyhyesti. B2-vastaus kertoo saman sujuvammin ja ilmaisee pahoittelun (“I’d have loved to”) ja uuden ehdotuksen luontevasti.']},

{id:'K-PU-02',type:0,min:6,topic:4,focus:[11,9],title:'Uusi tapa arkeen',desc:'Kerro elämäntapamuutoksesta ja siitä, miten se onnistui.',
prompt:'Take one minute to prepare. Speak for about one minute about a habit you have tried to change, for example sleep, exercise, food or screen time. Say what you changed, what was difficult and how you feel now. You can invent the story.',
turns:['A friend asks, “Why didn’t you just give up?” Answer in 20 seconds.','Now give two tips to someone who wants to make the same change.'],
sample:'Last autumn I decided to go to bed earlier. I used to watch videos on my phone until midnight, and I was always tired in the morning. First, I started leaving my phone in the kitchen. The first week was difficult because I couldn’t fall asleep. Then I started reading a book instead. Now I usually go to sleep at about eleven, and I feel much better during the day.',
why:'Kertomus etenee selvästi: ennen, muutos, vaikeus, ratkaisu ja nyt. Sidossanat first, then ja now auttavat kuulijaa seuraamaan.',
trap:'Puhuja luettelee hyviä elintapoja yleisesti (“Sleep is important”) eikä kerro omaa tarinaa.',
check:['Kerroitko, mikä muuttui?','Mainitsitko yhden vaikeuden ja sen, miten selvisit siitä?','Käytitkö menneen ajan muotoja oikein?'],
next:'Kerro sama tarina niin, että muutos epäonnistui. Mitä opit siitä?',
contrast:['I wanted to sleep more. It was difficult. Now I sleep better and I feel good.','The first week was hard because I couldn’t fall asleep, so I started reading instead of looking at my phone.','B1-vastaus kertoo pääasiat lyhyin lausein. B2-vastaus yhdistää syyn ja ratkaisun samaan virkkeeseen, joten tarina etenee sujuvammin.']},

{id:'K-KI-01',type:1,min:15,topic:3,focus:[1],title:'Sama asia kahdelle',desc:'Kerro lapsen poissaolosta valmentajalle ja ystävälle.',
prompt:'Your child cannot go to football practice for two weeks because of a family trip. Write two short messages of about 50 words each. First, write to the coach. Explain why, say when your child will come back and ask if there is anything to practise at home. Then write to a friend whose child is in the same team and ask them to tell you about any news.',
sample:'To the coach\nDear Mr Brown,\nAlex will miss football practice for the next two weeks because we are visiting family abroad. Alex will be back at practice on Monday the 12th. Is there anything we can practise at home while we are away?\nThank you,\n[Name]\n\nTo a friend\nHi Sara! We’re away for two weeks, so Alex will miss football. Could you let me know if the coach says anything important? Thanks a lot – see you when we’re back!',
why:'Valmentajalle kirjoitetaan kohteliaasti ja täsmällisesti. Ystävälle sama asia sanotaan rennommin ja lyhyemmin.',
trap:'Molemmat viestit kirjoitetaan samalla tyylillä. Toinen tavallinen virhe on unohtaa paluupäivä.',
check:['Onko kummassakin viestissä syy ja aika?','Erottuuko viestien sävy toisistaan?','Kysyitkö kummaltakin vastaanottajalta jotain?'],
next:'Kirjoita kolmas versio lapselle itselleen. Kerro, miksi hän ei pääse harjoituksiin.',
contrast:['Hello, Alex can’t come to practice. We are on holiday. He comes back in two weeks.','Alex will miss practice for the next two weeks because we’re visiting family. Is there anything we could practise at home?','B1-viesti välittää asian, vaikka aikamuoto horjuu (“He comes back”). B2-viestissä aikamuodot ovat oikein ja kysymys on kohtelias, joten vastaanottaja tietää, mitä häneltä odotetaan.']},

{id:'K-KI-02',type:1,min:20,topic:5,focus:[13],title:'Arvio kahvilasta',desc:'Kirjoita lyhyt arvio, jossa on sekä kehu että parannusehdotus.',
prompt:'Write a review of about 100 words for a local website about a café or restaurant you visited. You can invent it. Say what you ate or drank, what you liked, what could be better and whether you would recommend it.',
sample:'Green Door Café\nI visited this small café on Saturday morning with my sister. We had pancakes with berries and two big cups of coffee. The pancakes were warm and fresh, and the staff were very friendly. The only problem was the noise. The music was so loud that we could not talk easily. Maybe they could turn it down in the mornings. The prices were fair: we paid about twenty pounds for both of us. I would recommend it for breakfast, but not for a quiet chat.',
why:'Arvio kertoo konkreettisesti, mitä tilattiin, ja perustelee sekä kehun että ongelman. Lopun suositus on selvä ja rajattu.',
trap:'Arvio jää yleiseksi (“It was nice. The food was good.”), eikä lukija saa tietää, miksi paikkaan kannattaisi mennä.',
check:['Kerroitko, mitä söit tai joit?','Onko arviossa sekä hyvä asia että parannusehdotus?','Käykö suosituksesi selväksi?'],
next:'Kirjoita kahvilalle lyhyt viesti, jossa ehdotat kohteliaasti musiikin hiljentämistä aamuisin.',
contrast:['The food was good but the music was very loud. I recommend this café.','The pancakes were warm and fresh, but the music was so loud that we couldn’t talk. I’d recommend it for breakfast rather than a quiet chat.','B1-arvio kertoo mielipiteen. B2-arvio perustelee sen ja rajaa suosituksen, joten lukija voi päättää, sopiiko paikka hänelle.']},

{id:'K-KU-01',type:2,min:5,topic:2,focus:[5],title:'Naapurin ääniviesti',desc:'Kuuntele naapurin viesti ja selvitä, mitä sinun pitää tehdä.',
prompt:'Listen twice to a voicemail from your neighbour. Find out what happened and what he suggests.',
audio:'neighbour',voices:'Yksi puhuja, ääniviesti. Amerikanenglantia, rauhallinen tempo.',
script:'Hi, it’s Tom from number eight. Sorry to bother you. A parcel for you came to my door this morning, so I took it in. I’m going to work now, and I’ll be back at about six. If you need it before then, my son is at home until three. Just knock on the door. Oh, and the parcel is quite heavy, so you might want to bring the car.',
q:[['Why is Tom calling?','He has your parcel','He wants to borrow your car','He has lost your parcel',0,'“A parcel for you came to my door… so I took it in.”'],
['You want the parcel at two o’clock. What should you do?','Wait until six','Knock on Tom’s door','Call Tom at work',1,'Tomin poika on kotona kolmeen asti, joten kello kaksi voit koputtaa oveen.'],
['What does Tom suggest?','Bringing the car because the parcel is heavy','Coming after six','Calling his son first',0,'“Quite heavy, so you might want to bring the car.”']],
trap:'Kuulija poimii luvun six ja päättää odottaa iltaan, vaikka paketin saa jo aiemmin.',
next:'Jätä Tomille 20 sekunnin vastausviesti. Kiitä ja kerro, milloin haet paketin.'},

{id:'K-KU-02',type:2,min:5,topic:1,focus:[14],title:'Festivaalin muutokset',desc:'Kuuntele kulttuurifestivaalin kuulutus ja poimi muuttuneet tiedot.',
prompt:'Listen twice to an announcement at an arts festival. Note the changes to the programme.',
audio:'festival',voices:'Yksi puhuja, kuulutus. Amerikanenglantia, rauhallinen tempo.',
script:'Good evening, everyone, and welcome to the summer arts festival. Before we start, a few changes. Tonight’s jazz concert will now be in the main hall, not in the park, because of the rain. It will start at eight, not half past seven. The art exhibition in the library is open until ten tonight. Sorry, I mean until nine. And the poetry reading tomorrow morning has been cancelled. Tickets for the reading can be returned at the information desk.',
q:[['Where will the jazz concert be?','In the park','In the main hall','In the library',1,'“Will now be in the main hall, not in the park.”'],
['When does the art exhibition close tonight?','At eight','At nine','At ten',1,'Puhuja korjaa itseään: “Sorry, I mean until nine.”'],
['What can you do with a ticket for the poetry reading?','Use it tomorrow evening','Return it at the information desk','Use it for the jazz concert',1,'“Tickets for the reading can be returned at the information desk.”']],
trap:'Kuulija kirjoittaa muistiin ensimmäisen kellonajan eikä huomaa korjausta “Sorry, I mean…”.',
next:'Kerro ystävälle 30 sekunnissa, mitä festivaalin ohjelmassa muuttui.'},

{id:'K-LU-01',type:3,min:8,topic:6,focus:[9],title:'Vapaaehtoiseksi yhteisöpuutarhaan',desc:'Lue ilmoitus ja selvitä, kuka voi osallistua ja millä ehdoilla.',
prompt:'Read the notice. Choose the best answer to each question.',
script:'Volunteers wanted!\nThe Riverside Community Garden needs helpers for the spring season. We meet every Saturday from 10 am to 1 pm, from April to June. No experience is needed – we will show you everything. Please wear old clothes and bring gloves if you have them. Tools and tea are provided. Children under 14 are welcome but must come with an adult. If you cannot come every week, that is fine. Just send us a message by Thursday so we know how many people to expect.',
q:[['Who can volunteer?','Only experienced gardeners','Anyone, even without experience','Only adults',1,'“No experience is needed.” Myös lapset voivat tulla aikuisen kanssa.'],
['What should volunteers bring if they can?','Tools','Tea','Gloves',2,'Työkalut ja tee ovat valmiina (“provided”). Hanskat tuodaan, jos niitä on.'],
['A 12-year-old wants to help. What is the rule?','She must come with an adult','She cannot volunteer','She must work only in April',0,'“Children under 14 are welcome but must come with an adult.”']],
trap:'Lukija valitsee ensimmäisen mainitun tavaran. Tarkista, mitä järjestäjä tuo itse.',
next:'Kirjoita puutarhalle lyhyt viesti: kerro, että pääset vain joka toinen lauantai, ja kysy yksi kysymys.'},

{id:'K-LU-02',type:3,min:8,topic:7,focus:[11],title:'Sunnuntain lettuperinne',desc:'Lue blogikirjoitus muistosta ja perinteen muuttumisesta.',
prompt:'Read the blog post. Choose the best answer to each question.',
script:'When I was a child, we had pancakes every Sunday morning at my grandparents’ house. My grandfather always made them, and he always burned the first one. He said it was “for the cook”. My grandmother made the jam herself from berries in the garden.\n\nLast month I tried to make the same pancakes for my own children. They were not as good as I remembered. Maybe the recipe was wrong, or maybe memories make everything taste better. My son ate the burned one and said it was the best. Now he wants to be “the cook” every Sunday.',
q:[['Who made the pancakes when the writer was a child?','The grandmother','The grandfather','The writer’s mother',1,'“My grandfather always made them.” Isoäiti teki hillon.'],
['What reasons does the writer give for the different taste?','The recipe or memories','The jam and the berries','The children and the kitchen',0,'“Maybe the recipe was wrong, or maybe memories make everything taste better.”'],
['What has started in the writer’s family?','Weekly visits to the grandparents','A Sunday tradition, with the son as “the cook”','Making jam from garden berries',1,'Poika haluaa olla “the cook” joka sunnuntai.']],
trap:'Lukija olettaa, että isoäiti teki letut, koska hän teki hillon.',
next:'Kerro 60 sekunnissa perinteestä, joka on muuttunut perheessäsi tai ystäväpiirissäsi. Voit keksiä sen.'}
);
}
