const mappings: [string[], string][] = [
  // 🌸 Nature & Plants (EN + SV + ES + FR + DE)
  [["flower", "blomma", "blommor", "flor", "fleur", "blume"], "🌸"],
  [["rose", "ros", "rosa", "rose"], "🌹"],
  [["tree", "träd", "árbol", "arbre", "baum"], "🌳"],
  [["garden", "trädgård", "jardín", "jardin", "garten", "plant", "växt", "plantera"], "🌱"],
  [["sun", "sol", "sonne", "soleil"], "☀️"],
  [["rain", "regn", "regen", "pluie", "lluvia", "umbrella", "paraply"], "☔"],
  [["snow", "snö", "schnee", "neige", "nieve"], "❄️"],
  [["nature", "natur"], "🍃"],

  // 🍕 Food & Drink (EN + SV + ES + FR + DE)
  [["pizza"], "🍕"],
  [["burger", "hamburgare"], "🍔"],
  [["coffee", "kaffe", "café", "kaffee"], "☕"],
  [["tea", "te", "tee", "thé"], "🍵"],
  [["cook", "laga mat", "laga", "cocinar", "cuisiner", "kochen", "bake", "baka", "recipe", "recept"], "🍳"],
  [["grocery", "groceries", "handla mat", "handla", "mataffär", "supermercado", "supermarché"], "🛒"],
  [["lunch", "middag", "frukost", "breakfast", "dinner", "meal", "äta", "eat", "restaurang", "restaurant"], "🍽️"],
  [["cake", "tårta", "kaka", "kuchen", "gâteau"], "🎂"],
  [["wine", "vin", "wein", "bier", "beer", "öl"], "🍷"],
  [["salad", "sallad", "ensalada", "salade", "salat", "vegetables", "grönsaker"], "🥗"],
  [["water", "vatten", "wasser", "agua", "eau"], "💧"],
  [["sushi"], "🍣"],
  [["taco", "burrito"], "🌮"],
  [["ice cream", "glass", "glace", "eis", "dessert"], "🍦"],
  [["fruit", "frukt", "obst", "fruta", "fraise", "äpple", "apple", "banan", "banana"], "🍎"],

  // 💼 Work & Productivity
  [["meeting", "möte", "réunion", "reunión", "besprechung", "zoom", "teams", "standup"], "📞"],
  [["email", "mail", "mejl", "inbox", "e-post"], "📧"],
  [["report", "rapport", "rapporte", "presentation", "slides", "deck"], "📊"],
  [["code", "coding", "programmera", "programm", "bug", "deploy", "pull request"], "💻"],
  [["deadline", "tidsgräns", "frist", "due", "submit", "skicka in"], "⏰"],
  [["document", "dokument", "dokumentera", "write", "skriva", "draft", "utkast"], "📝"],
  [["review", "granska", "feedback", "approve", "godkänna"], "🔍"],
  [["project", "projekt", "launch", "release", "lansering"], "🚀"],
  [["interview", "intervju"], "🎤"],
  [["work", "jobb", "arbete", "jobba", "travail", "arbeit"], "💼"],

  // 🏋️ Health & Fitness
  [["gym", "träna", "workout", "exercise", "övning", "training", "lift", "weights"], "🏋️"],
  [["run", "springa", "löpning", "jogging", "jog", "5k", "marathon"], "🏃"],
  [["yoga", "meditate", "meditation", "mindfulness"], "🧘"],
  [["doctor", "läkare", "doktor", "dentist", "tandläkare", "medical", "appointment", "bokad tid", "hospital", "sjukhus"], "🏥"],
  [["medicine", "medicin", "läkemedel", "pill", "vitamin", "supplement"], "💊"],
  [["sleep", "sova", "sömn", "vila", "rest", "nap", "tupplur"], "😴"],
  [["walk", "promenera", "promenad", "gå", "hike", "vandra", "vandring"], "🚶"],
  [["swim", "simma", "simning", "pool", "simbassäng"], "🏊"],
  [["bike", "cykel", "cykla", "cycling", "bicycle"], "🚴"],
  [["stretch", "stretching", "sträcka"], "🤸"],
  [["dance", "dansa", "dans"], "💃"],

  // 🛍️ Shopping
  [["buy", "köpa", "köp", "purchase", "order", "beställa", "shop", "shoppa", "shopping"], "🛍️"],
  [["clothes", "kläder", "kläderna", "shirt", "dress", "klänning", "shoes", "skor"], "👗"],
  [["book", "böcker", "bok", "läsa", "read", "reading"], "📚"],
  [["phone", "telefon", "mobil", "iphone", "android"], "📱"],
  [["laptop", "dator", "computer", "mac"], "💻"],
  [["gift", "present", "gåva", "cadeau"], "🎁"],

  // 🏠 Home
  [["clean", "städa", "städning", "vacuum", "dammsuga", "mop", "sweep", "tidy", "plocka"], "🧹"],
  [["laundry", "tvätta", "tvätt", "washing", "wash clothes"], "🧺"],
  [["dishes", "diska", "disk", "dishwasher", "diskmaskin"], "🍽️"],
  [["repair", "reparera", "laga", "fix", "broken", "trasig", "maintenance"], "🔧"],
  [["paint", "måla", "målning", "renovate", "renovera", "decorate", "dekorera"], "🎨"],
  [["move", "flytta", "moving", "pack", "packa", "box", "kartong"], "📦"],
  [["furniture", "möbler", "möbel", "assemble", "montera"], "🪑"],
  [["home", "hem", "hemma", "house", "hus"], "🏠"],

  // ✈️ Travel & Transport
  [["flight", "flyg", "flygresa", "fly", "airport", "flygplats", "travel", "resa", "trip", "vacation", "semester", "holiday"], "✈️"],
  [["hotel", "hotell", "airbnb", "accommodation", "boende"], "🏨"],
  [["car", "bil", "bilresa", "drive", "köra", "road trip"], "🚗"],
  [["train", "tåg", "subway", "tunnelbana", "metro", "bus", "buss"], "🚆"],
  [["passport", "pass", "passet", "visa"], "🛂"],
  [["suitcase", "resväska", "bag", "väska", "luggage", "bagage"], "🧳"],

  // 🎉 Social & Entertainment
  [["party", "fest", "fira", "celebrate", "celebration"], "🎉"],
  [["birthday", "födelsedag", "cumpleaños"], "🎂"],
  [["movie", "film", "bio", "cinema", "netflix", "series", "titta"], "🎬"],
  [["music", "musik", "concert", "konsert", "song", "låt", "playlist", "spotify"], "🎵"],
  [["game", "spel", "gaming", "spela", "play", "xbox", "playstation"], "🎮"],
  [["friend", "vän", "vänner", "friends", "träffa", "hangout", "meet up"], "🫂"],
  [["family", "familj", "föräldrar", "parents", "kids", "barn", "children", "mom", "mamma", "dad", "pappa"], "👨‍👩‍👧"],
  [["date", "dejt", "anniversary", "årsdag", "romantic"], "❤️"],
  [["wedding", "bröllop", "marriage", "gifta"], "💍"],

  // 💰 Finance
  [["pay", "betala", "betalning", "bill", "räkning", "invoice", "faktura", "rent", "hyra", "mortgage", "bolån"], "💰"],
  [["bank", "bankärende"], "🏦"],
  [["tax", "skatt", "skattedeklaration", "deklaration"], "📋"],
  [["budget", "spara", "save", "invest", "investera", "aktier", "stocks"], "💵"],
  [["insurance", "försäkring"], "📄"],

  // 📖 Learning & Education
  [["study", "studera", "läxor", "learn", "learning", "kurs", "course", "class", "lektion"], "📖"],
  [["exam", "tentamen", "tenta", "prov", "test", "quiz"], "✏️"],
  [["school", "skola", "university", "universitet", "college", "graduation", "examen"], "🎓"],
  [["research", "forskning", "undersöka", "analyze", "analysera"], "🔬"],
  [["language", "språk", "spanish", "spanska", "french", "franska", "german", "tyska", "japanese"], "🌍"],

  // 🐾 Pets & Animals
  [["dog", "hund", "hundpromenad", "cat", "katt", "pet", "husdjur", "vet", "veterinär", "feed", "mata"], "🐾"],
  [["recycle", "återvinna", "återvinning", "environment", "miljö", "eco"], "♻️"],

  // 📷 Misc
  [["photo", "foto", "bild", "picture", "image", "fotografera"], "📷"],
  [["video", "video", "filma", "record", "youtube"], "🎥"],
  [["idea", "idé", "brainstorm"], "💡"],
  [["plan", "planera", "planning", "schema", "schedule", "calendar", "kalender"], "📅"],
  [["remind", "påminnelse", "reminder", "remember", "kom ihåg"], "🔔"],
  [["call", "ringa", "samtal", "phone call"], "📞"],
  [["urgent", "brådskande", "asap", "viktigt", "important"], "🔴"],
  [["password", "lösenord", "login", "account", "konto", "security"], "🔐"],
  [["charity", "välgörenhet", "donate", "donera", "volunteer", "volontär"], "🤝"],
  [["meditation", "medittera", "mindfulness", "andas", "breathe"], "🧘"],
  [["print", "skriva ut", "printer", "scan", "skanna"], "🖨️"],
];

export function getTaskEmoji(text: string): string {
  const lower = text.toLowerCase();
  for (const [keywords, emoji] of mappings) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return emoji;
    }
  }
  return "📌";
}
