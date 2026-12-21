// Short, familiar texts that carry a second meaning.
export const phrases = [
  ["Thinnava?", "Have you eaten?"],
  ["Intiki cheraka cheppu", "Text me when you get home"],
  ["Inka cheppu…", "Tell me more…"],
];
const between = [
  [
    "I know you’ll ask everyone else if they’ve eaten. I want someone to remember to ask you, too.",
    "Somewhere in the middle of doing the dishes, I’ll dry one hand just to check for that little ‘home’ from you.",
    "Even the bit about what you had for lunch. Especially that bit. It makes me feel like I was there.",
  ],
  [
    "Sometimes it’s easier to ask about dinner than to say I wish I were sitting across from you, saving you the best bite.",
    "There’s a small part of me that walks home with you. It gets to put its feet up when I hear you’re safe.",
    "I love the way your voice changes when you realise I’m listening, and you start the whole story again from the beginning.",
  ],
  [
    "Andarini ‘thinnaara?’ ani aduguthaavu. Ninnu kuda okaru adagaali kadhaa, bangaram.",
    "Nuvvu ‘cheripoyaa’ ani pette aa okka message chadhivaaka, appudu naaku haayigaa untundi.",
    "Nuvvu ‘abbaa, nene maatlaaduthunnaa kadhaa’ ani aagipothaav. Naaku nachindhe adhi. Inkaa cheppu.",
  ],
  [
    "I’m also asking if I can steal a bite. And if you haven’t eaten, I’d like to be your excuse for a dosa break.",
    "It’s my very dignified way of saying I already miss you and would like one more message, please.",
    "Yes, I know you told me this one. I like the little laugh you do halfway through. Can we get to that part again?",
  ],
  [
    "On days when you’re too busy to look after yourself, I’d like to be the one who puts a warm plate in front of you.",
    "I want to keep asking this even when we’re old enough to need our glasses to read the answer.",
    "If you stop halfway through a story because someone speaks over you, I’ll remember where you were and ask you to finish.",
  ],
];
const postcards = [
  [
    "It’s an ordinary Tuesday. I’m cutting a mango and you’re reaching for the pieces before I can put them on the plate. If I could send one picture back to us today, it would be this.",
    "Oka maamoolu madhyaahnam. Nenu maamidikaaya kosthunte nuvvu mukkalu okkokkati theesukuntunnaav. Ippati manaki okka photo pampagaligithe, ee kshaname pampisthaa.",
  ],
  [
    "We’re reading this letter again. You’re laughing at how carefully I chose every word. I still look up from the page to see which line makes you smile.",
    "Mana paatha uttharam chaduvuthunnaam. Ye maata daggara nuvvu navvuthaavo chooddaamani, ippatiki madhya madhyalo nee vaipu choosthunnaa.",
  ],
  [
    "Another candle, another year. You’re making a wish and I’m looking at you instead of taking the picture. I just realised I’ve made the same wish for years. Another birthday beside you.",
    "Malli nee puttina roju. Nuvvu kallu moosukuni edho korukuntunnaav. Naa korika maatram prathi saari okkate. Vachche puttina rojuki kuda nee pakkane undaalani.",
  ],
  [
    "I keep imagining a morning years from now. We’re making a grocery list and arguing about how many tomatoes we need. That’s the part of forever I’m hoping for. All those little decisions, with you.",
    "Enno yella tharvaatha oka udayam. Manam iddaram kooragaayala list raasthunnaam. Ilaanti maamoolu rojulanni neetho panchukovaalane naa aasha.",
  ],
  [
    "The flowers have dried between the pages of our book. We can’t remember where we went for dinner, but we both remember how long it took us to say goodnight.",
    "Manam pusthakamlo daachina puvvulu endipoyaayi. Aa roju ekkada thinnaamo gurthu ledu. Kaani veedkolu cheppadaaniki entha sepu pattindho iddarikee gurthe.",
  ],
  [
    "I’m writing from a quieter day. I hope you feel heard, and that there’s a little more light in your mornings. Wherever life has taken us, I’m still grateful our paths crossed.",
    "Oka prashaanthamaina roju nunchi raasthunnaa. Nee manasu konchem thelikagaa undaalani korukuntunnaa. Mana daarulu etu vellinaa, ninnu kalisinanduku naaku santhoshame.",
  ],
];
const outings = [
  [
    "A sunset walk with one pair of earphones. You pick the first song.",
    "Sooryaasthamayam choosthu naduddaam. Modati paata nee ishtam.",
  ],
  [
    "Find the moon from two windows and call me when you see it.",
    "Mana kitikeela nunchi chandrudini vethukudaam. Kanipisthe phone cheyyi.",
  ],
  [
    "Trade handwritten notes and read them on the same park bench.",
    "Okariki okaram uttharaalu raasi, oke bench meeda koorchuni chaduvukundaam.",
  ],
  [
    "Two cups of Irani chai and a walk through the old city.",
    "Rendu kappula Irani chai, paatha basthilo kaasepu shikaaru.",
  ],
  [
    "Pick a flower for each other and press them inside a book.",
    "Okarikosam okaram oka puvvu enchukuni pusthakamlo daachukundaam.",
  ],
  [
    "A favourite film and a running commentary only we’d find funny.",
    "Mana ishtamaina cinema choosthu, madhyalo mana sontha dialogues cheppukundaam.",
  ],
  [
    "Choose a little plant together and give it a ridiculous name.",
    "Kalisi oka chinna mokka thechchukuni, dhaaniki saradaa peru pettukundaam.",
  ],
  [
    "One umbrella, a walk in the rain and no hurry to get home.",
    "Oke godugu kindha, thondara lekundaa vaanalo naduddaam.",
  ],
  [
    "Lie under the stars and make up our own constellations.",
    "Nakshatraalu choosthu vaatiki mana sontha perlu pettukundaam.",
  ],
  [
    "A photo booth, four silly faces and a print for each of us.",
    "Kalisi naalugu chilipi photolu digi, chero copy daachukundaam.",
  ],
];
export function moments(theme, occasion, style) {
  const te = style === 2;
  const fresh = occasion === 5;
  return {
    meanings: fresh
      ? te
        ? [
            "Nee gurinchi aalochisthunnaa. Nuvvu nee kosam kuda konchem samayam theesukovaalani undi.",
            "Nuvvu kshemangaa undaalani korukuntunnaa. Naaku samaadhaanam pampaalani ledu.",
            "Neeku cheppaalanipinchinappudu, madhyalo aapakundaa nee maata poorthigaa vintaanu.",
          ]
        : [
            "I hope you’ve had a chance to take care of yourself today. I still think about the little things.",
            "I hope you get home safe. There’s no need to write back.",
            "If you ever feel like telling me how it was for you, I want to listen all the way to the end.",
          ]
      : [...between[style]],
    postcard: postcards[occasion][te ? 1 : 0],
    dates: fresh
      ? undefined
      : [
          outings[theme][te ? 1 : 0],
          te
            ? "Oka video call. Chero kappu chai. Mana roju gurinchi kaburlu."
            : "A video call over chai. Tell me the bit of your day you nearly forgot.",
          occasion === 2
            ? te
              ? "Ardharaathri cake, neeku ishtamaina paata nenu paadathaa."
              : "Midnight cake and your favourite song, sung very badly by me."
            : te
              ? "Mana paatha photolu choosthu, aa roju gurinchi chero katha cheppukundaam."
              : "Pick an old photo each. Let’s tell each other what we remember.",
        ],
  };
}
