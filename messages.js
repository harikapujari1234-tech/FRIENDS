// Each scene supplies an opening, and a shared wish.
const scenes = [
  [
    "When the evening sky turns pink, I always want to send you a picture.",
    "Let’s find a quiet bench and watch the last light disappear.",
  ],
  [
    "Some nights I look up and wonder if you can see the same moon.",
    "I’d love a moonlit walk with you, taking the long way home.",
  ],
  [
    "I tried to write you a little note. One line turned into a whole page.",
    "Let’s keep a box of letters and read them to each other years from now.",
  ],
  [
    "Mallepoola vaasana vasthe naaku nuvve gurthosthav.",
    "Oka saayantram, rendu kappula chai, mana kaburlu… naaku adhe chaalu.",
  ],
  [
    "If I could press one pink blossom between these pages for you, I would.",
    "Let’s walk under a shower of petals and bring a few home in our pockets.",
  ],
  [
    "If our story were a film, I’d replay the quiet scenes between the big ones.",
    "Let’s take the back row at an old cinema and share one box of popcorn.",
  ],
  [
    "Whenever I see a butterfly I catch myself turning to show you, even when you’re miles away.",
    "Let’s plant something together and celebrate its very first flower.",
  ],
  [
    "The sound of rain makes me want to sit by a window and hear your voice.",
    "Let’s share a window seat, hot chai and a whole rainy afternoon.",
  ],
  [
    "When I see a bright star I wish I could nudge your shoulder and point it out.",
    "Let’s go somewhere dark enough to see the Milky Way and make up our own constellations.",
  ],
  [
    "Even a tiny heart next to your name makes me smile at my phone.",
    "Let’s take silly photo booth pictures and keep one in each of our wallets.",
  ],
];
export const styles = [
  "Little things",
  "Deep feelings",
  "Telugu touch",
  "Playful",
  "Quiet promise",
];
// In each row the five letters follow the order of the writing style picker.
const letters = [
  [
    "I keep saving little pieces of my day for you. A song in an auto, a funny sign, something someone said exactly the way you’d say it.\n\nBy the time I hear your voice, I have a whole pocketful of things to tell you. I love that about my life.",
    "Sometimes I start telling you something and halfway through I realise I’m saying it exactly as I feel it. I haven’t rehearsed it or made it sound smaller.\n\nDo you know what a relief that is? To feel that even the parts of me I struggle to explain are welcome with you.",
    "Neeku oka vishayam cheppaali. Roju lo edaina manchi jarigithe, mundu naaku vache aalochana ento telusaa? ‘Abba, idi neeku cheppaali!’ ani.\n\nKonni saarlu anipisthundi… aa santhosham kanna, adi neetho panchukune kshaname naaku ekkuva ishtamemo.",
    "I’m starting to suspect that ‘one last thing’ is my very bad excuse to stay on the phone with you. Half the time I’ve forgotten what I was going to say.\n\nI just like hearing you say ‘hmm, cheppu’ one more time.",
    "I want to keep asking about the little things you mention in passing. How that meeting went. Whether the headache eased. What happened in the book you stayed up reading.\n\nI hope you feel loved in the moment you realise I remembered.",
  ],
  [
    "Happy anniversary, love. If we made an album of this year, I’d leave a few pages for the things we never photographed.\n\nThe sound of us laughing too late at night. The comfortable pauses. All the times a perfectly ordinary day became a day I’d happily live again.",
    "Happy anniversary. I wish I could sit beside the person I was when we first met and tell them a little about you.\n\nI’d leave the best parts a surprise. Especially how it feels to be known by someone slowly, a little more each year, and still be looked at with so much love.",
    "Mana modati rojullo neetho maatlaadadaaniki enni saakulu vethikaano! Ippudu ‘em chesthunnav?’ ante chaalu, enni kaburlo!\n\nIntha daggarayyaam ani thaluchukunte naake navvosthundi. Happy anniversary, bangaram. Malli modati nunchi modalupettinaa, naa manasu ninne korukuntundi.",
    "Happy anniversary to my favourite person to do absolutely nothing with. Give us two chairs and one ridiculous topic and somehow the whole evening disappears.\n\nYears from now, I hope we’re still saying ‘already?’ when we look at the clock.",
    "On our anniversary I keep thinking about how much we’ve both changed. I’m glad I get to meet each new version of you.\n\nI want to keep asking what you dream about, even when I think I know the answer. Especially then.",
  ],
  [
    "Happy birthday. I wish I could gather up every kind thing people have said about you when you weren’t in the room and give it all back to you today.\n\nHere’s mine. You make the people around you feel remembered. Today I hope you feel that too.",
    "Somewhere there’s a picture of you as a child, years before I knew your name. I wish I could tell that little face how dear they’d become to me.\n\nHappy birthday, my love. I’m so grateful I get to be here for this part of your story.",
    "Puttina roju subhakankshalu, bangaram. Nee chinnappati photo choosthe okkate anipisthundi. Ee chinni navve oka roju naa rojantha maarchesthundani appudu evariki thelusu?\n\nEe samvatsaram, nuvvu evarikee cheppakunda manasulo daachukunna aa okka korika kuda theeraali.",
    "I’d love to see your face in that tiny second between closing your eyes and blowing out the candles. I won’t ask what you wished for.\n\nBut if you open one eye and catch me smiling, now you know why. Happy birthday, cutie.",
    "Happy birthday. This year, when you’re excited about something and a little scared to try, I’d love to be the person you call.\n\nI’ll listen to the whole plan, right down to the tiny details. And when it happens, I’ll be the loudest one cheering.",
  ],
  [
    "When I picture our wedding, I keep thinking about the morning after. Two sleepy people in the kitchen, figuring out where someone put the tea.\n\nIt’s those thousands of ordinary mornings with you that make me want to ask you this.",
    "I’ve tried saying this out loud a dozen times. My voice still catches at the thought of introducing you someday as the person I married.\n\nI want us to build a home where we can both come back from a hard day, take a deep breath and tell the truth about how we’re doing.",
    "Mana pelli gurinchi aalochisthe naaku mundu gurthochedi pelli roju kaadu. Aa tharvaatha vache enno maamoolu rojulu.\n\nPodhunne nidra lechi ninnu choodatam, pani nunchi intiki vasthu ‘emaina theesukuraanaa?’ ani adagadam… aa jeevitham naaku neetho kaavaali.",
    "I have a very long list of questions for you. Tea or coffee? Window seat or aisle? What should we name the dog?\n\nI’d love to spend the rest of my life finding out the answers. There’s just one question I want to ask you first.",
    "I can’t tell you where we’ll live in twenty years or what we’ll be dreaming about then. But I know the kind of partner I want to be.\n\nSomeone who makes room for your dreams alongside mine, says sorry properly and reaches for your hand when the plans change.",
  ],
  [
    "Today I caught myself wondering what would make you smile halfway through an ordinary afternoon. That’s how this letter began.\n\nHappy Valentine’s Day. I hope you open this again on a random Tuesday and feel just as loved.",
    "I have a little confession for Valentine’s Day. Sometimes, when something beautiful happens, I feel a tiny ache because I wish you were right beside me to see it.\n\nThat’s how I know how deeply you’ve become part of the way I see the world.",
    "‘Ninnu premisthunnaanu’ ani cheppadaaniki inni rojulu enni rakalugaa prayathninchaano! Konni saarlu ‘thinnaavaa?’ ani, inkonni saarlu ‘jaagrathaga vellu’ ani.\n\nIvvaala maatram nerugaa chepthunnaanu. Ninnu chaala premisthunnaanu, bangaram.",
    "I was going to write you a very sophisticated Valentine’s poem. Then I pictured your face reading it and started smiling like an idiot.\n\nSo here’s the honest version. I still get a little nervous when I’m about to see you. I hope that part stays.",
    "For Valentine’s Day I’d like to give you an evening with my phone put away. Tell me the long version of every story. Go off on all the little tangents.\n\nI’ve missed that feeling of looking up and finding the whole room has gone quiet around us.",
  ],
  [
    "I’ve been thinking about the small moments when I could have stopped and listened a little longer. I’m sorry I let them pass.\n\nIf you’d like to tell me how it felt, I want to hear the whole thing, even the parts that are hard for me to hear.",
    "I’m sorry for the hurt I caused. I keep thinking about what it must have felt like to be on your side of that conversation. I know I can’t answer that for you.\n\nIf you ever want to tell me, I’ll listen. You don’t have to make it easier for me.",
    "Naa valla neeku baadha kaliginanduku nannu kshaminchu. Naa maata cheppaalane thondaralo nee maata poorthigaa vinalekapoyaanu.\n\nNeeku eppudaina maatlaadaalanipisthe, ee saari madhyalo aapakunda vintaa. Ippude samaadhaanam cheppaalasina avasaram ledu.",
    "I miss those conversations where one silly look could set us both off laughing. I also know there are things we need to talk about before it feels easy again.\n\nI’m sorry for my part in that. We can take it slowly, if you’d like.",
    "I’m sorry. The next time I feel myself getting defensive, I want to pause and ask whether I’ve understood you before I answer.\n\nI know the only way that promise can mean something is for you to see me keep it. I’ll respect whatever space you need.",
  ],
];
const moments = [
  [
    "I wish I could save the last minute of sunlight for you.",
    "Sooryudu asthaminche aa okka nimisham nee kosam aapagaligithe baagundu.",
  ],
  [
    "If you see moonlight on your windowsill tonight, imagine me sitting there beside you.",
    "Ee raatri nee kitikee daggara vennela padithe, nenu nee pakkane koorchunnattu oohinchuko.",
  ],
  [
    "I’d fold this page twice and slip it into the book you’re reading.",
    "Ee uththaraanni madatha petti nuvvu chadive pusthakamlo daachaalani undi.",
  ],
  [
    "I’d tuck a string of jasmine into this envelope if I could.",
    "Ee uththaramtho paatu konni mallepoolu kuda pampaalani undi.",
  ],
  [
    "Imagine a little pink petal falling out as you open this letter.",
    "Ee uththaram theravagane oka chinna gulaabi rangu poola reku nee chethilo vaalithe entha baaguntundo.",
  ],
  [
    "If this were a film, this is where I’d let our favourite song play.",
    "Idi cinema ayithe, ikkada manakishtamaina paata modhalayyedi.",
  ],
  [
    "I’d love to send you the first flower from a garden I grew myself.",
    "Naa chethulatho penchina mokkaki poosina modati puvvu neeke ivvaalani undi.",
  ],
  [
    "I wish you could hear a little rain in the pauses between these lines.",
    "Ee maatalu chaduvuthunte mellagaa vaana chappudu kuda vinipisthe baagundu.",
  ],
  [
    "Somewhere between all those stars, there’s one carrying a wish I made for you.",
    "Aa nakshatraallo okadaaniki nee kosam nenu korukunna korika thelusu.",
  ],
  [
    "Picture a very crooked little heart in the corner. I drew it myself.",
    "Ee kaagitham moolalo konchem vankaragaa unna aa heart nene geesaanu.",
  ],
];
const endings = [
  [
    "Thinking of you ♥",
    "I love you",
    "Nuvvante naaku chaala ishtam",
    "Can we have one more minute? ♥",
    "I’m here for you",
  ],
  [
    "Happy anniversary, my love",
    "Here’s to our next chapter",
    "Mana kathaki inka enno andamaina malupulu",
    "Another year of us ♥",
    "I choose you again",
  ],
  [
    "Happy birthday, sunshine",
    "I’m so glad you were born",
    "Puttina roju subhakankshalu ♥",
    "Make a wish, birthday star!",
    "Here’s to your next year",
  ],
  [
    "Will you marry me?",
    "Will you build a life with me?",
    "Nannu pelli chesukuntaava?",
    "Will you marry me? I’ll make the tea.",
    "Will you be my partner for life?",
  ],
  [
    "Be my Valentine?",
    "Happy Valentine’s Day, my love",
    "Naa Valentine avuthaava?",
    "Valentine’s date with me?",
    "Today and every day, with love",
  ],
  [
    "Can we talk when you’re ready?",
    "I’m here to listen",
    "Nee manasuki nachinappude maatlaadudaam",
    "One small step, at your pace",
    "Take all the time you need",
  ],
];
const reasons = [
  [
    "The way you remember something I only mentioned once.",
    "Your sleepy voice when you’re trying to stay awake a little longer.",
    "How I can tell you the tiniest thing and you’ll want to hear the rest.",
  ],
  [
    "You leave me time to find the words.",
    "I can change my mind around you without feeling small.",
    "Your kindness shows up even when nobody is watching.",
  ],
  [
    "Naa peru nuvvu pilisthe adhi inkonchem andangaa vinipisthundi.",
    "Navvu aapukovaalani choosthu inkaa ekkuva navvesthaav.",
    "Nenu madhyalo aapesthe, ‘aa tharvaatha?’ ani aduguthaav.",
  ],
  [
    "That tiny pause before you say something absolutely ridiculous.",
    "The way your eyes give away a joke before you tell it.",
    "How a five-minute call with you needs at least three goodbyes.",
  ],
  [
    "You take my small hopes seriously.",
    "You can be honest with me and still be gentle.",
    "You keep trying, even on the days you think nobody notices.",
  ],
];
const telugu = [
  [
    "Aakaasham gulaabi ranguloki maaragaane, ‘idi nuvvu kuda choodaali’ anipisthundi.",
    "Oka roju saayantram, sooryudu asthaminche daaka nee pakkana mounangaa koorchovaalani undi.",
  ],
  [
    "Chandamaamani choosthu appudappudu anukuntaa… ee kshanam nuvvu kuda choosthunnaavemo ani.",
    "Vennello neetho nadusthu, intiki velle daarilo kaavaalane inkonchem dooram nadavaalani undi.",
  ],
  [
    "Neeku rendu maatalu raaddaamani modhalupettaa. Choosthe oka peji nindipoyindi.",
    "Enno yella tharvaatha mana uththaraalu maname chaduvukuntu navvukovaalani undi.",
  ],
  [
    "Mallepoola vaasana raagaane nuvvu gurthosthaav.",
    "Oka saayantram, rendu kappula chai, mana kaburlu… naaku adhe chaalu.",
  ],
  [
    "Oka chinna puvvuni pusthakamlo daachinattu, konni kshanaalani manasulo daachukuntaam kadhaa?",
    "Poolu raale daarilo nee cheyyi pattukuni nadavaalani undi.",
  ],
  [
    "Mana katha cinema ayithe, nuvvu navve chota malli malli venakki thippi choosthaa.",
    "Cinema ayipoyaaka andharu vellipoyinaa, chivari paata varaku neetho undaalani undi.",
  ],
  [
    "Seethakokachilukani choosthe neeku choopinchaalani entha thondaro!",
    "Manam kalisi oka mokka penchudaam. Modati puvvu evaru mundu choosthaaro chooddaam.",
  ],
  [
    "Vaana padagaane nee gonthu vinaalanipisthundi.",
    "Oka vaana roju kitikee pakkana koorchuni, chai challaaripoye daaka kaburlu cheppukundaam.",
  ],
  [
    "Aakaashamlo anni nakshatraalu unnaayi. Naaku maatram okate korika.",
    "Oka raatri neetho nakshatraalu lekkapeduthu, madhyalo lekka marchipovaalani undi.",
  ],
  [
    "Phone lo nee peru kanipinchagaane naaku theliyakundaane navvesthaa.",
    "Manam iddaram navvuthunna chinna photo okati naa purse lo pettukovaalani undi.",
  ],
];
const captions = [
  "This is one of those moments I wish had a sound button.",
  "I remember how I felt more clearly than what we did.",
  "If I could keep just one second, it might be this one.",
  "I’d love to step back into this picture for five minutes.",
  "Ee gnaapakam naaku chaala ishtam.",
  "I’m smiling again, just looking at this.",
  "I hope you remember this day kindly too.",
  "I’d tuck this one inside my favourite book.",
  "Do you remember what happened just after this?",
  "A little piece of our story I want to keep.",
  "Of all the photos I could have picked, I kept coming back to this one.",
  "One day I’d love to hear your side of this memory.",
];
const teluguCaptions = [
  "Ee photo lo nee navvu vinipisthe entha baaguntundo.",
  "Aa roju em chesaamo kanna, naaku ela anipinchindo baagaa gurthundi.",
  "Ee okka kshanam naa kosam daachukunnaa.",
  "Malli ee rojuki velle avakaasham unte, inkonchem sepu akkade untaa.",
  "Ee gnaapakam naaku chaala ishtam.",
  "Ee photo choosthu malli navvukuntunnaa.",
  "Neeku kuda ee roju gurthundaa?",
  "Ee photo naa pusthakamlo daachukovaalani undi.",
  "Ee photo theesina ventane em jarigindo gurthundaa?",
  "Mana kathalo naaku nachina chinna gnaapakam.",
  "Enni photolu choosinaa naa choopu ikkade aagipothundi.",
  "Ee kshanam neeku ela anipinchindo oka roju naaku cheppaali.",
];
const notes = [
  "Imagine I’ve just sat down beside you. What’s the first thing you’d tell me? Keep it for our next conversation. I want to hear even the little details.",
  "If all you can say today is ‘it was hard’, that’s enough. You can sit beside me without having to turn it into a story with a happy ending.",
  "Let your shoulders drop a little. Imagine me pulling the blanket over your feet and turning the light down. The rest of today can wait. Goodnight, love.",
  "I might need a moment to find the right words. Even then, what you’re feeling matters to me. I want to understand where it started to hurt.",
  "Think of something that once felt impossible and now feels ordinary. You did that, one uncertain day at a time. I’m proud of you.",
  "Happy birthday. If I could give you one moment to keep, it would be the look on your face just as everyone starts singing your name.",
];
const teluguNotes = [
  "Nenu nee pakkane unte mundu em chepthaav? Aa kaburu naa kosam daachi pettu. Chinna vishayame ayinaa sare, naaku vinaalani undi.",
  "Baaledu ani okka maata cheppinaa chaalu. Enduko ventane cheppaalani ledu. Neeku maatlaadaalanipinche daaka nee pakkane untaa.",
  "Kallu moosuko. Nee thala nimuruthu pakkane koorchunnaanani anuko. Migatha kaburlu repu cheppukundaam. Haayigaa nidrapo, bangaram.",
  "Manam iddaram veruverugaa aalochinchinaa, nee maata naaku mukhyame. Konchem aagi, okari maata okaram poorthigaa vindhaam.",
  "Okappudu ‘naa valla avuthundaa?’ ani nuvvu bhayapadina enno panulu ippudu entha sulabhangaa chesthunnaavo gurthundaa? Ninnu choosthe naaku garvangaa undi.",
  "Puttina roju subhakankshalu! Ee roju nuvvu navvina prathi saari, aa navvu naaku entha ishtamo okasaari gurthu chesuko.",
];
export function message(theme, occasion, style) {
  const te = style === 2,
    fresh = occasion === 5;
  const [first, dream] = te ? telugu[theme] : scenes[theme];
  const future = fresh
    ? (te
        ? "Neeku kuda ishtamaithe… "
        : "If you’d like to, here’s a thought for another day. ") + dream
    : dream;
  const scene = moments[theme][te ? 1 : 0];
  const body = letters[occasion][style];
  const letter = (fresh || occasion === 3 ? [scene, body] : [body, scene]).join(
    "\n\n",
  );
  const extra = [...(te ? teluguNotes : notes)];
  if (fresh) {
    extra[0] = te
      ? "Gnaapakaalu gurthosthe navvuko. Naaku ventane phone cheyyaalani ledu."
      : "You can miss a good moment and still need space. Both feelings are welcome here.";
    extra[2] = te
      ? "Ee raathre anni thelchukovaalani ledu. Haayigaa nidrapo."
      : "We can leave things unfinished tonight. I hope you get some rest.";
  }
  return {
    first,
    why: reasons[style].join("\n"),
    future,
    letter,
    end: endings[occasion][style],
    captions: [...(te ? teluguCaptions : captions)],
    notes: extra,
  };
}
