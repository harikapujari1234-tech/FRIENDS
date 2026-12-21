// Each scene supplies an opening, a shared wish and a short image for the letter.
const scenes = [
  [
    "When the evening sky turns pink, I always want to send you a picture.",
    "Let’s find a quiet bench and watch the last light disappear.",
    "the last gold of a sunset",
  ],
  [
    "Some nights I look up and wonder if you can see the same moon.",
    "I’d love a moonlit walk with you, taking the long way home.",
    "moonlight on a quiet street",
  ],
  [
    "I tried to write you a little note. One line turned into a whole page.",
    "Let’s keep a box of letters and read them to each other years from now.",
    "a handwritten note tucked inside a book",
  ],
  [
    "Mallepoola vaasana vasthe naaku nuvve gurthosthav.",
    "Oka saayantram, rendu kappula chai, mana kaburlu… naaku adhe chaalu.",
    "the scent of jasmine on a festival evening",
  ],
  [
    "If I could press one pink blossom between these pages for you, I would.",
    "Let’s walk under a shower of petals and bring a few home in our pockets.",
    "a petal falling into an open palm",
  ],
  [
    "If our story were a film, I’d replay the quiet scenes between the big ones.",
    "Let’s take the back row at an old cinema and share one box of popcorn.",
    "the first notes of our favourite film song",
  ],
  [
    "A butterfly landed just outside my window in the little garden I imagined for us.",
    "Let’s plant something together and celebrate its very first flower.",
    "the first butterfly of spring",
  ],
  [
    "The sound of rain makes me want to sit by a window and hear your voice.",
    "Let’s share a window seat, hot chai and a whole rainy afternoon.",
    "rain tapping on the roof",
  ],
  [
    "Every time I spot a bright star, I think of a wish I’d like to share with you.",
    "Let’s go somewhere dark enough to see the Milky Way and make up our own constellations.",
    "a shooting star in a clear sky",
  ],
  [
    "Even a tiny heart next to your name makes me smile at my phone.",
    "Let’s take silly photo booth pictures and keep one in each of our wallets.",
    "a little heart drawn on a foggy window",
  ],
];
export const styles = [
  "Little things",
  "Deep feelings",
  "Telugu touch",
  "Playful",
  "Quiet promise",
];
const occasions = [
  [
    "I wanted an ordinary day to feel a little special.",
    "I don’t say this nearly enough. My days are gentler with you in them.",
    "Ninnu gurthu chesukovadaaniki oka special day akkarledu.",
    "Today’s big occasion? I thought of you and couldn’t keep the smile to myself.",
    "I want to show you love on the days nobody circles on a calendar.",
  ],
  [
    "Happy anniversary. My favourite part of our story is the days in between the milestones.",
    "Today I’m thinking of all the ways we’ve grown since we first met.",
    "Mana prayanam lo maro andamaina roju. Happy anniversary, bangaram!",
    "Happy anniversary to the person I’d still pick to get lost with.",
    "On our anniversary, I want to keep learning who you’re becoming.",
  ],
  [
    "Happy birthday! I hope someone saves you the corner piece with the most frosting.",
    "On your birthday, I’m grateful that your life crossed mine.",
    "Puttina roju subhakankshalu, bangaram! Ee samvatsaram nee kalalu nijam kaavali.",
    "Birthday rule number one. You get the first bite, the last bite and my slice too.",
    "For your birthday, I want to be there for the dreams you’re just beginning to say out loud.",
  ],
  [
    "When I picture marriage, I picture us deciding what to cook on an ordinary Wednesday.",
    "I’ve thought about the life I want to build. I’d love to build it with you.",
    "Nee tho prati udayam modhalavvaalani undi. Naa jeevithanni neetho panchukovaalani undi.",
    "I have one big question and a lifetime of little ones, starting with what we should have for breakfast.",
    "If we marry, I promise to listen when life changes our plans and make new ones together.",
  ],
  [
    "For Valentine’s Day, I wanted to give you something you could open again tomorrow.",
    "This Valentine’s Day, I want you to know how much it means to be understood by you.",
    "Ee Valentine’s Day ki naa manasulo unna maatalanni neekosam.",
    "My Valentine’s plan involves you, dessert and absolutely no sharing of the last spoonful unless you want it.",
    "This Valentine’s Day, I want to make more time for us, even on busy weeks.",
  ],
  [
    "I’d like to begin with a small step, if that feels right to you.",
    "I’m sorry for the hurt between us. I want to understand how it felt for you.",
    "Nee manasulo em undo vinaalani undi. Neeku kaavalasinantha samayam teesuko.",
    "I miss laughing together. I know it may take time before that feels easy again.",
    "I want to listen without interrupting and give you space to decide what comes next.",
  ],
];
const voices = [
  [
    "I keep collecting little things I want to tell you.",
    "The way you notice small details",
    "Your smile when something surprises you",
    "How easy it feels to talk to you",
    "If I could bottle one feeling for you, it would be the warmth of",
  ],
  [
    "There are thoughts I can only put into words when I think of you.",
    "Your kindness when nobody is looking",
    "The courage it takes to be yourself",
    "The way you make room for silence",
    "Thinking of you brings me the same stillness as",
  ],
  [
    "Nuvvu gurthosthe naaku teliyakundaane navvestha.",
    "Nee navvu",
    "Nuvvu naa peru piliche vidhaanam",
    "Nee chinna chinna kaburlu",
    "Some feelings need no translation. You remind me of",
  ],
  [
    "You’re the reason I sometimes grin at my screen in public.",
    "Your perfectly timed jokes",
    "Your excited story voice",
    "That look just before you laugh",
    "If a smile could turn into a picture, mine would look like",
  ],
  [
    "I want to keep noticing the things that matter to you.",
    "Your patience",
    "The care you put into your dreams",
    "Your gentle honesty",
    "I want to pause with you more often, especially for",
  ],
];
const endings = [
  [
    "Thinking of you ♥",
    "I love you",
    "Nuvvante naaku chaala ishtam",
    "You’re my favourite notification ♥",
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
    "Ready to be my forever breakfast date and marry me?",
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
    "Nee kosam eduru choosthaanu",
    "One small step, at your pace",
    "Take all the time you need",
  ],
];
export function message(theme, occasion, style) {
  const [scene, dream, image] = scenes[theme];
  const [thought, ...voice] = voices[style];
  const bridge = voice.pop();
  const intro = occasions[occasion][style];
  const end = endings[occasion][style];
  const fresh = occasion === 5;
  return {
    first: scene + " " + thought,
    why: voice.join("\n"),
    future:
      (fresh
        ? "Only if you’d like to, here’s a thought for another day. "
        : "") + dream,
    letter: [
      intro,
      bridge + " " + image + ".",
      fresh
        ? "You don’t owe me an answer. Thank you for reading this."
        : [
            "I hope this gives you a smile you can carry into tomorrow.",
            "I’m grateful I get to know you a little better every day.",
            "Ee chinna surprise neekosame. Prema tho…",
            "I wish I could see your face as you read this bit.",
            "I’ll make time to ask how your day really went, and stay for the whole answer.",
          ][style],
    ].join("\n\n"),
    end,
    captions: [
      thought,
      "This reminds me of " + image + ".",
      [
        "A little moment worth keeping.",
        "Here’s a piece of our story.",
        "One for your birthday album.",
        "A moment I’d take into our future.",
        "A memory for my Valentine.",
        "A memory I’m grateful for.",
      ][occasion],
      "I wish I could step back into this picture.",
      "Ee gnapakam naaku chaala ishtam.",
      "This one still makes me smile.",
      "A little piece of happiness.",
      "I’m keeping this one close.",
      "If this photo could talk…",
      "A whole story in one frame.",
      "One more reason to smile.",
      "A moment to come back to.",
    ],
    notes: [
      "If you miss me, picture " + image + ". I’ll be thinking of you too.",
      "You can tell me the messy version of your day. I’ll listen.",
      "Take one slow breath. Tomorrow can wait. Sweet dreams.",
      "Let’s pause and come back when we can hear each other.",
      "Remember what I admire about you? " + voice.join(". ") + ".",
      occasion === 2
        ? intro
        : "Happy birthday! I hope this year brings you closer to something you’ve quietly wished for.",
    ],
  };
}
