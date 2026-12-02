/* Course data: How do we adapt to the cold? (BBC 6 Minute English, 19 March 2026) */
window.COURSE = {
  id: "cold",
  teacherEmail: "hannah.orend-klucik@ac-nantes.fr",
  kicker: "L3 Geography · English B2 · Listening",
  title: "How Do We Adapt to the Cold?",
  subtitle: "Why do some people feel the cold much more than others? Work with a BBC <em>6 Minute English</em> episode that includes two interviews from <em>CrowdScience</em> (BBC World Service).",
  meta: ["≈ 2 hours of self-study", "Audio: 6 min 15 s", "Level B2", "Geography link: human adaptation to cold environments"],
  hedgesAudio: ["perhaps", "often", "probably", "at this point", "at least", "kind of", "it might sound obvious", "some debate"],
  hedgesAll: ["perhaps", "probably", "often", "may", "might", "could", "seems", "seem", "appears", "appear", "tend to", "it could be said", "i'd argue", "as far as i'm concerned", "to some extent", "somewhat", "likely", "possibly", "at least", "kind of", "subjectively", "partly"],

  glossary: [
    { en: "first and foremost", def: "more than anything else; used to emphasise the most important point", fr: "avant tout, en tout premier lieu" },
    { en: "tolerant of (something)", def: "able to endure difficult conditions without being harmed (here: not “accepting of other people”)", fr: "qui supporte, résistant à — faux ami : ici pas « tolérant »", k: ["tolerant of", "tolerant"] },
    { en: "(be) used to", def: "familiar with; accustomed to (+ noun or -ing; not the same as “used to + verb”)", fr: "habitué à", k: ["used to", "am used to", "is used to", "are used to", "be used to"] },
    { en: "yes and no", def: "partly yes and partly no; used when there is no clear answer", fr: "oui et non, c’est partagé" },
    { en: "subjectively", def: "based on personal feelings or experience, not on objective facts", fr: "de façon subjective, selon le ressenti" },
    { en: "shiver", def: "the shaking movement of your muscles when you are cold or afraid; to shake in this way", fr: "frisson ; frissonner", k: ["shiver", "shivers", "shivering", "shivered"] },
    { en: "to cope with", def: "to manage a difficult situation successfully", fr: "faire face à", k: ["cope with", "copes with", "coping with", "cope better", "cope"] },
    { en: "to deal with", def: "to handle or manage something", fr: "gérer, s’occuper de", k: ["deal with", "deals with", "dealing with"] },
    { en: "wrapped up (in warm clothes)", def: "dressed in many warm layers", fr: "emmitouflé", k: ["wrapped up", "wrap up"] },
    { en: "reindeer herder", def: "a person who looks after reindeer, often as a traditional way of life", fr: "éleveur de rennes", k: ["reindeer herder", "reindeer herders"] },
    { en: "gene / genetic adaptation", def: "a feature passed from parents to children that helps survival in an environment", fr: "gène / adaptation génétique", k: ["gene", "genes", "genetic adaptation", "genetic adaptations", "genetic"] },
    { en: "to endure", def: "to suffer something difficult without giving up", fr: "endurer", k: ["endure", "endures", "enduring"] },
    { en: "to cool down / to warm up", def: "to become cooler / warmer", fr: "se rafraîchir / se réchauffer", k: ["cool down", "warm up"] },
    { en: "to emphasise", def: "to give special importance to something", fr: "souligner, mettre l’accent sur", k: ["emphasise", "emphasize"] },
    { en: "hedging (cautious language)", def: "words that soften a statement, such as perhaps, probably or often", fr: "formules de prudence, atténuation", k: ["hedging", "hedge"] },
    { en: "acclimatisation", def: "the gradual adjustment of a person’s body to a new climate or altitude", fr: "acclimatation", k: ["acclimatisation", "acclimatization"] },
    { en: "archipelago", def: "a group of islands", fr: "archipel" },
    { en: "latitude", def: "the distance north or south of the equator, measured in degrees", fr: "latitude" },
    { en: "the Arctic Circle", def: "the line of latitude at about 66.5° N; north of it the sun stays below the horizon for at least one day in winter and above it for at least one day in summer", fr: "le cercle polaire arctique", k: ["arctic circle"] },
    { en: "polar night", def: "a period in winter when the sun stays below the horizon for 24 hours or more", fr: "nuit polaire" },
    { en: "plateau", def: "a large area of high, fairly flat land", fr: "plateau" },
    { en: "wind chill", def: "the cooling effect of wind, which makes the air feel colder than the thermometer shows", fr: "refroidissement éolien, température ressentie" }
  ],

  sections: [
    {
      id: "start", title: "Start here", short: "Start here", time: "5 min",
      intro: "<p>This course replaces a two-hour class. You can work at your own pace, but follow the order. Your answers are saved automatically <strong>in this browser only</strong> (no account, nothing is sent anywhere). At the end, download your answers and send the file to your teacher.</p>",
      items: [
        { type: "html", html: "<h3>Your plan</h3><table><thead><tr><th>Step</th><th>What you do</th><th>Time</th></tr></thead><tbody><tr><td>1</td><td>Warm-up: talk about the cold</td><td>10 min</td></tr><tr><td>2</td><td>Map work: Svalbard, the Arctic Circle, a record</td><td>10 min</td></tr><tr><td>3</td><td>Vocabulary</td><td>15 min</td></tr><tr><td>4</td><td>Listening 1: gist</td><td>10 min</td></tr><tr><td>5</td><td>Listening 2: note-taking</td><td>20 min</td></tr><tr><td>6</td><td>Listening 3: true / false / not given, then the language of caution</td><td>20 min</td></tr><tr><td>7</td><td>Geography link: acclimatisation, adaptation, climate</td><td>10 min</td></tr><tr><td>8</td><td>Written debate</td><td>20 min</td></tr><tr><td>9</td><td>Summary and homework</td><td>10 min + homework</td></tr></tbody></table><p class=\"note\"><strong>Tip.</strong> Use headphones. Listen first, then check. Open the <strong>Glossary</strong> (top right) whenever you need a definition or a French translation.</p>" }
      ]
    },

    {
      id: "warmup", title: "Warm-up: how do you deal with the cold?", short: "Warm-up", time: "10 min",
      intro: "<p>Before you listen, activate what you already know and the structure you will hear in the episode.</p>",
      items: [
        { type: "open", id: "w1", q: "Are you good at dealing with the cold? Why, or why not? Write 3 or 4 sentences. Use this structure: <em>I’d rather be too hot and cool down than too cold and try to warm up.</em>", req: { words: [30, 90] }, rows: 5,
          model: "I’m not very good at dealing with the cold. I grew up in a mild, wet climate, so I’m not used to freezing temperatures. I’d rather be too hot and cool down than too cold and try to warm up, because when I’m cold I can’t concentrate and I start to shiver." },
        { type: "html", html: "<h3>Useful words</h3><p><strong>shiver</strong> · <strong>wrap up</strong> · <strong>layers</strong> · <strong>freezing</strong> · <strong>to cope with</strong> · <strong>to warm up</strong> · <strong>to cool down</strong></p>" }
      ]
    },

    {
      id: "map", title: "Map work", short: "Map work", time: "10 min",
      intro: "<p>Open an atlas or an online map. Find <strong>Finland</strong> (Lapland), <strong>Svalbard</strong>, <strong>the Arctic Circle</strong>, <strong>Antarctica</strong> and <strong>Mount Everest</strong>. Note their approximate latitude.</p><div class=\"fact\"><strong>Reference points.</strong> Arctic Circle ≈ 66.5° N · Finnish Lapland ≈ 68–70° N · Svalbard ≈ 74–81° N (its main town, Longyearbyen, is at about 78° N) · Mount Everest ≈ 28° N.</div>",
      items: [
        { type: "mcq", id: "m1", q: "On a map, Svalbard is…", options: ["a single island in the Norwegian Sea", "a Norwegian archipelago between mainland Norway and the North Pole", "a peninsula in northern Finland", "a region of Arctic Russia"], answer: 1, explain: "Svalbard is a Norwegian archipelago; its largest island is Spitsbergen. In the episode it is presented as a place far inside the Arctic Circle." },
        { type: "open", id: "m2", q: "<strong>Predict.</strong> Where do you think the lowest temperature ever measured on Earth was recorded: in the Arctic, in Antarctica, or at the summit of Mount Everest? Give your answer and one reason, using <em>I’d say… because…</em>", req: { words: [12, 50] }, rows: 3,
          model: "I’d say Antarctica, because it is a high continent covered by an ice sheet and far from the warming influence of the ocean." }
      ]
    },

    {
      id: "vocab", title: "Vocabulary", short: "Vocabulary", time: "15 min",
      intro: "<p>Six expressions are the target vocabulary of the episode: <strong>first and foremost, tolerant of, (be) used to, yes and no, subjectively, shiver</strong>. Learn them now, then spot them when you listen.</p>",
      items: [
        { type: "match", id: "v1", title: "A. Match each word or expression with its definition", pairs: [
          { t: "first and foremost", d: "more than anything else; used to emphasise the most important point" },
          { t: "tolerant of (something)", d: "able to endure difficult conditions without being harmed" },
          { t: "(be) used to", d: "familiar with; accustomed to" },
          { t: "yes and no", d: "partly yes and partly no; used when there is no clear answer" },
          { t: "subjectively", d: "based on personal feelings or experience, not on objective facts" },
          { t: "shiver", d: "the shaking movement of your muscles when you are cold or afraid" },
          { t: "reindeer herder", d: "a person who looks after reindeer, often as a traditional way of life" },
          { t: "to endure", d: "to suffer something difficult without giving up" },
          { t: "gene", d: "a feature passed from parents to children that helps shape a living thing" },
          { t: "to cope with", d: "to manage a difficult situation successfully" }
        ] },
        { type: "mcq", id: "v2", q: "<strong>B. Beware of false friends.</strong> In “Reindeer herders may be more <em>tolerant of</em> the cold”, <em>tolerant of</em> means…", options: ["accepting other people’s opinions", "able to endure the cold without being harmed", "kind and generous", "forbidden by law"], answer: 1, explain: "In French, « tolérant » is about attitudes towards people. Here, <em>tolerant of</em> + a difficult condition means « qui supporte, résistant à »." },
        { type: "mcq", id: "v3", q: "<strong>C. “Used to”.</strong> Which sentence means that the cold <em>no longer bothers her</em>?", options: ["She used to wear thin gloves.", "She is used to wearing thin gloves.", "She used to wearing thin gloves.", "She is used to wear thin gloves."], answer: 1, explain: "<em>be used to</em> + noun or -ing = accustomed to. <em>used to</em> + verb = a past habit (“She used to wear thin gloves” = she doesn’t any more). Options 3 and 4 are ungrammatical." },
        { type: "gap", id: "v4", title: "D. Complete the sentences", bank: ["first and foremost", "tolerant of", "used to", "yes and no", "subjectively", "shiver"],
          text: "<p>1. {{First and foremost}}, an Arctic jacket must keep the wind out.</p><p>2. Reindeer herders may be more {{tolerant of}} the cold than people who live in cities.</p><p>3. After ten winters in Lapland, she is {{used to}} the cold.</p><p>4. “Do herders cope better?” “{{Yes and no}}: the data are not clear.”</p><p>5. {{Subjectively}}, I feel warmer in wool, but the thermometer shows the same temperature.</p><p>6. When your body gets cold, your muscles {{shiver}} to produce heat.</p>" }
      ]
    },

    {
      id: "l1", title: "Listening 1: gist", short: "Listening 1", time: "10 min",
      intro: "<p>Listen to the <strong>first part</strong> of the episode (about two minutes, or until you can answer). Do not read anything and do not pause yet. Then answer.</p>",
      items: [
        { type: "audio", id: "au1", src: "media/cold.mp3", title: "BBC 6 Minute English — How do we adapt to the cold? (6:15)", fallback: "Ask your teacher for the file, or listen on the <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260319\">BBC Learning English page</a>.", credit: "Source: BBC Learning English, <em>6 Minute English</em>, episode of 19 March 2026." },
        { type: "mcq", id: "l1a", q: "What is the episode mainly about?", options: ["Why people feel the cold so differently", "How to survive an expedition to Antarctica", "How climate change is warming the Arctic", "The history of polar exploration"], answer: 0, explain: "The presenters ask why some people hardly notice the cold while others suffer, and which factors matter." },
        { type: "mcq", id: "l1b", q: "What is this week’s quiz question?", options: ["Which country has the coldest winters?", "Where was the lowest temperature ever recorded on Earth?", "How many people live in the Arctic?", "When was Antarctica first explored?"], answer: 1, explain: "The three possible answers are the Arctic, Antarctica and the summit of Mount Everest." },
        { type: "mcq", id: "l1c", q: "Which answer does Becca choose?", options: ["The Arctic", "Antarctica", "The summit of Mount Everest"], answer: 1, explain: "Becca answers Antarctica, and she is right. The record was measured at Vostok research station in 1983." },
        { type: "open", id: "l1d", q: "In one sentence: why do you think Becca chose that answer?", req: { words: [10, 40] }, rows: 2,
          model: "Probably because Antarctica is a very high continent covered in ice and far from the ocean, so it gets extremely cold." }
      ]
    },

    {
      id: "l2", title: "Listening 2: note-taking", short: "Listening 2", time: "20 min",
      intro: "<p>Listen to the <strong>whole episode</strong>. Complete the grid with key words, not full sentences. Pause as often as you need. You can slow the audio down to 0.75×.</p><div class=\"fact\"><strong>Who is who.</strong> <em>Phil</em> and <em>Becca</em>: presenters of 6 Minute English. <em>Professor Gunhild Sætren</em>: lives on Svalbard. <em>Dr Cara Ocobock</em>: studies reindeer herders in northern Finland. Both interviews come from <em>CrowdScience</em> (BBC World Service).</div>",
      items: [
        { type: "audio", id: "au2", src: "media/cold.mp3", title: "BBC 6 Minute English — How do we adapt to the cold? (6:15)", fallback: "Listen on the <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260319\">BBC Learning English page</a>." },
        { type: "table", id: "g1", q: "For each factor, note what is said <strong>and who says it</strong>.", rows: [
          { l: "Clothes", model: "Presented as perhaps the most obvious factor (Phil). Professor Sætren gives advice on how to dress for extreme cold." },
          { l: "Gender", model: "Professor Sætren: men are often, perhaps, more tolerant of the cold than women. Phil adds that there is some debate about this." },
          { l: "Being used to the cold", model: "Also an important factor (Professor Sætren; recalled by Becca in the recap)." },
          { l: "Genes / physical differences", model: "Genetic adaptations can be passed from parents to children (Becca). Dr Ocobock: reindeer herders are far less likely to shiver than other Finns, but the more data she collects, the more confusing the picture gets." },
          { l: "Culture and place of birth", model: "Phil lists them with genes as factors. His example is hypothetical: someone born on Svalbard compared with someone born in Brazil." }
        ] },
        { type: "mcq", id: "g2a", q: "Who says “yes and no” when asked if reindeer herders cope better with the cold?", options: ["Phil", "Becca", "Professor Gunhild Sætren", "Dr Cara Ocobock"], answer: 3, explain: "Dr Ocobock answers “yes and no”: the data are not clear." },
        { type: "mcq", id: "g2b", q: "Who lives on Svalbard?", options: ["Professor Gunhild Sætren", "Dr Cara Ocobock", "Becca", "The CrowdScience presenter"], answer: 0 },
        { type: "mcq", id: "g2c", q: "According to the episode, how far inside the Arctic Circle is Svalbard?", options: ["About 8 miles", "About 80 miles", "About 800 miles", "About 8,000 miles"], answer: 2, explain: "“800 miles inside the Arctic Circle” is about 1,300 km. Check it on a map: is that a rough figure? (Svalbard is at 74–81° N and the Arctic Circle at 66.5° N.)" }
      ]
    },

    {
      id: "l3", title: "Listening 3: true, false or not given", short: "Listening 3", time: "20 min",
      intro: "<p>Listen again. Decide whether each statement is <strong>True</strong>, <strong>False</strong> or <strong>Not given</strong> (the episode does not say). If it is false, correct it in your own words.</p>",
      items: [
        { type: "tfng", id: "t1", statements: [
          { s: "In Finland, winter temperatures can drop to −20 °C.", a: "T", why: "Becca says so in her introduction." },
          { s: "Phil enjoys the cold.", a: "F", why: "Phil says he does not like it." },
          { s: "Becca would rather be too cold than too hot.", a: "F", why: "She would rather be too hot and cool down than be too cold and try to warm up." },
          { s: "Svalbard is described as being about 800 miles inside the Arctic Circle.", a: "T", why: "That is how Professor Sætren’s home is introduced." },
          { s: "Professor Sætren says clearly that men are more tolerant of the cold than women.", a: "F", why: "She is cautious: men are <em>often</em>, <em>perhaps</em>, more tolerant." },
          { s: "Dr Ocobock has found clear proof that reindeer herders cope better with the cold than other Finns.", a: "F", why: "Her answer is “yes and no”. Subjectively they seem to cope better, but the more data she collects, the more confusing the picture gets." },
          { s: "Reindeer herders are far less likely to shiver.", a: "T", why: "This is Dr Ocobock’s observation." },
          { s: "The lowest temperature on Earth was recorded in Antarctica.", a: "T", why: "At Vostok research station, in 1983, at about −89 °C." },
          { s: "Dr Ocobock also studied people who live in Brazil.", a: "NG", why: "Brazil appears only once, in a hypothetical example given by Phil (born on Svalbard vs born in Brazil). Nothing is said about Dr Ocobock’s work there." }
        ] }
      ]
    },

    {
      id: "lang", title: "Language focus: the language of caution", short: "Language of caution", time: "(part of 20 min)",
      intro: "<p>Scientists rarely say “always” or “never”. The speakers in this episode use <strong>hedging</strong>: words that make a statement less certain. In your own writing and speaking at university, this makes you sound precise and credible.</p>",
      items: [
        { type: "open", id: "h1", q: "<strong>Task A.</strong> Listen again and write down at least <strong>five</strong> words or phrases the speakers use to avoid being too categorical (for example <em>perhaps</em>). Separate them with commas.", req: { hedgesAudio: 5 }, rows: 3, minReveal: 3,
          model: "perhaps, often, probably, at this point, at least, kind of, it might sound obvious, some debate.", modelLabel: "Expressions heard in the episode" },
        { type: "open", id: "h2", q: "<strong>Task B.</strong> Rewrite “<em>Males are more tolerant of the cold than females.</em>” in two ways: first <strong>more certain</strong>, then <strong>more cautious</strong>.", req: { words: [14, 60] }, rows: 3,
          model: "More certain: “Males are clearly more tolerant of the cold than females.”<br>More cautious: “Males are often, perhaps, somewhat more tolerant of the cold than females.”" },
        { type: "mcq", id: "h3", q: "<strong>Task C.</strong> Which sentence is the most cautious?", options: ["Men are more tolerant of the cold.", "Men are always more tolerant of the cold.", "Men may often be slightly more tolerant of the cold, but the evidence is mixed.", "Men are often more tolerant of the cold."], answer: 2, explain: "It combines a modal verb (<em>may</em>), an adverb of frequency (<em>often</em>), a softener (<em>slightly</em>) and an explicit limit (<em>the evidence is mixed</em>)." },
        { type: "open", id: "h4", q: "<strong>Task D.</strong> Why do you think the scientists use such cautious language? Is this typical of scientific writing in geography? Answer in 3 or 4 sentences.", req: { words: [35, 100] }, rows: 5,
          model: "The scientists are cautious because the evidence is still mixed: the more data they collect, the more confusing the picture becomes. In geography this is also common, because human behaviour and environments are complex and several factors interact. Hedging shows that a result is a hypothesis, not a proof." }
      ]
    },

    {
      id: "geo", title: "Geography link: adaptation and climate", short: "Geography link", time: "10 min",
      intro: "<p>The episode mixes biology and geography. Use geographical vocabulary to classify what you heard, and to explain a record.</p>",
      items: [
        { type: "match", id: "k1", title: "A. Concepts", pairs: [
          { t: "genetic adaptation", d: "A trait inherited from parents that helps survival in a cold climate" },
          { t: "acclimatisation / being used to the cold", d: "A person’s body and habits gradually adjust after living in a cold place" },
          { t: "cultural (behavioural) adaptation", d: "Wearing layers of wool and building well-insulated houses" },
          { t: "subjective perception", d: "Two people feel the same temperature differently: one says “freezing”, the other “fine”" }
        ] },
        { type: "html", html: "<div class=\"fact\"><strong>A record, and a caution.</strong> The official record for the lowest air temperature is <strong>−89.2 °C</strong>, at Vostok station (East Antarctica) on 21 July 1983. Satellite instruments have since detected surface temperatures close to −93 °C on the East Antarctic plateau, but these are not air-temperature records.</div>" },
        { type: "mcq", id: "k2", q: "<strong>B.</strong> Vostok (≈ 78° S) and Svalbard (≈ 78° N) are at almost the same latitude, yet Svalbard is much milder. Which factors help explain the difference?", options: ["Vostok lies on a high plateau, about 3,500 m above sea level.", "Vostok is in the interior of a huge continent, far from the moderating effect of the ocean.", "Svalbard is warmed by a branch of the North Atlantic Current.", "Svalbard has no polar night.", "Vostok is closer to the equator."], answer: [0, 1, 2], explain: "Altitude, continentality and ocean currents explain it. Svalbard <em>does</em> have a polar night (the sun stays below the horizon for months), and the two sites are at similar latitudes, so the last two options are wrong." },
        { type: "open", id: "k3", q: "<strong>C.</strong> In three sentences, explain how geography (latitude, altitude, ocean currents) and culture (clothes, housing, habits) <em>both</em> shape how people live with the cold. Use at least two cautious expressions.", req: { words: [45, 110], hedges: 2 }, rows: 5,
          model: "Latitude and altitude largely determine how cold a place is, and ocean currents can make a high-latitude place such as Svalbard much milder than it would otherwise be. People then adapt through culture: layered clothing, insulated houses and daily habits probably matter as much as biology. As a result, it is often difficult to separate what is cultural, what is learned and what is genetic." }
      ]
    },

    {
      id: "debate", title: "Written debate: biology or culture?", short: "Debate", time: "20 min",
      intro: "<p><strong>Question: What matters most in how we feel the cold?</strong> Choose one of four roles and defend it in writing. If you can, organise a live version with three classmates (10 minutes each on a video call).</p><ul><li><strong>Biologist</strong>: genes, physiology, shivering.</li><li><strong>Geographer</strong>: climate, place of birth, environment.</li><li><strong>Anthropologist</strong>: culture, habits, traditional knowledge.</li><li><strong>Clothing designer</strong>: clothes and materials.</li></ul><div class=\"fact\"><strong>Useful language.</strong><br>Giving a view: <em>As far as I’m concerned… / I’d argue that… / First and foremost…</em><br>Nuance: <em>It could be said that… / Subjectively,… but objectively,…</em><br>Disagreeing: <em>I see your point, but… / Yes and no: on the one hand… on the other hand…</em><br>Linking: <em>this is partly due to… / as a result of… / depending on…</em></div>",
      items: [
        { type: "open", id: "d1", q: "<strong>Your position.</strong> Write the name of your role, then 80–110 words. Use at least <strong>two cautious expressions</strong> and at least <strong>two phrases</strong> from the useful-language box.", req: { words: [80, 110], hedges: 2, phrases: { list: ["as far as i'm concerned", "i'd argue", "first and foremost", "it could be said", "subjectively", "i see your point", "yes and no", "this is partly due to", "as a result of", "depending on"], need: 2 } }, rows: 8,
          model: "<em>Geographer.</em> As far as I’m concerned, place matters most. First and foremost, where you were born and where you live decide how often you meet the cold. A person who grew up in Lapland is probably used to winter in a way that someone from a mild coast cannot be. Clothes help, of course, but they are a response to the environment, not its cause. I’d argue that genes may play a part, perhaps a small one, but the evidence is still confusing. So, depending on the place, adaptation is above all a geographical story." },
        { type: "open", id: "d2", q: "<strong>Your reply.</strong> Answer a classmate who chose a different role. Partly agree, then disagree politely (45–70 words).", req: { words: [45, 70], phrases: { list: ["i see your point", "yes and no", "on the one hand", "on the other hand", "i'm afraid", "although"], need: 1 } }, rows: 5,
          model: "I see your point, but I’m afraid I can’t fully agree. Yes and no: on the one hand, place and culture clearly shape how we feel the cold. On the other hand, Dr Ocobock found that reindeer herders shiver far less than other Finns, which suggests that the body also matters, even if the data are still unclear." }
      ]
    },

    {
      id: "final", title: "Final task: summary and homework", short: "Summary & homework", time: "10 min + homework",
      intro: "<p>Write a summary of the episode in <strong>80–100 words</strong> using at least <strong>four</strong> of the six target words. Then complete the homework task.</p>",
      items: [
        { type: "open", id: "f1", q: "<strong>Summary.</strong> Summarise the episode without looking at your notes.", req: { words: [80, 100], targets: { label: "Target words (use at least four):", list: ["first and foremost", "tolerant of", "used to", "yes and no", "subjectively", "shiver"], need: 4 } }, rows: 8,
          model: "This episode of 6 Minute English asks why people feel the cold so differently. First and foremost, clothes matter, but gender, genes, culture and place of birth may also play a part. Professor Sætren says men are often, perhaps, more tolerant of the cold than women, while Dr Ocobock found that reindeer herders shiver far less than other Finns. Are they better at coping? Yes and no: subjectively they seem to be, but the more data researchers collect, the more confusing the picture gets. Being used to the cold clearly helps, yet science has no simple answer." },
        { type: "open", id: "f2", q: "<strong>Homework (about 150 words).</strong> Choose an extreme or contrasting environment (cold, heat, altitude) and explain, in English, how its inhabitants adapt to it: habits, clothes, housing, physiology. Use at least <strong>two cautious expressions</strong> and <strong>three words from the glossary</strong>.", req: { words: [140, 165], hedges: 2, glossary: 3 }, rows: 10, minReveal: 40,
          model: "Life in the Sahara is shaped by extreme heat, and local people have developed several ways of coping with it. First and foremost, clothing matters: many Tuareg wear long, loose robes and a veil that protect the skin from the sun and the wind. Habits also play a part. People often travel early in the morning or at night and rest during the hottest hours of the day. Traditional houses have thick walls and small windows, which probably keep the inside much cooler. As for the body, people who are used to the heat may cope better, but it is hard to separate genetic differences from daily experience. Subjectively, a nomad may feel comfortable at 40 °C while a visitor feels exhausted. So are Saharan peoples tolerant of the heat? Yes and no: culture and environment clearly help, but biology is still debated." },
        { type: "html", html: "<h3>Going further (optional)</h3><ul><li>Read the official transcript and try the BBC quiz: <a href=\"https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-260319\">BBC Learning English, episode 260319</a>. The transcript is not word for word.</li><li>If it is available, listen to the original <em>CrowdScience</em> programme (BBC World Service) and note one piece of new information.</li><li>Role play (3 minutes): a radio journalist interviews a researcher who studies adaptation to the cold. Use at least five target words.</li></ul>" }
      ]
    }
  ]
};
