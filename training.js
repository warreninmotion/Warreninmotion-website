// Trainingslog per week, uit Strava, vanaf de week van de lancering (week 41, 2026). Elke week een nieuwe week bovenaan.
// Alleen weekcijfers: geen datum, dag of tijd per training, geen routes of plaatsen. Ritten op lengte, niet op volgorde.
// Zones = Strava-hartslagzones (Z1 t/m Z5), in procenten van de tijd. up = hoogtemeters, kcal = Strava-schatting.
// soort: "duur" (vooral Z2), "tempo" (veel Z3), "opbouw" (oplopend, met een harde finale), "herstel" (vooral Z1).
// Eén training in blokken (bv. 2× 50 km op één dag met een pauze ertussen): blokken: [{ km, min, up, zones }, ...];
// km, duur en zones van de training worden dan uit de blokken berekend. Zo gaat het in mei ook: etappes in blokken.
// weetjes: bij elk totaal een leuk weetje; elke week vernieuwen zodat het bij de nieuwe totalen past.
window.WIM_TRAINING = {
  updated: "28 december 2026",
  tot: { week: 19, jaar: 2027 }, // de tocht: week 19 van 2027 (15–22 mei)
  // Gepland schema voor de weken die nog komen. CONCEPT (15-10-2026), opgesteld door Claude: nog door Warren bevestigen.
  // km = richtlijn per week [van, tot]; lichtere weken ("rust") krijgen ongeveer 60% daarvan.
  plan: {
    fasen: [
      { naam: ["Basis", "Base"], van: [2026, 42], tot: [2026, 51], km: [220, 300],
        focus: ["Veel kilometers in zone 2, de duurzone, en twee keer per week kracht of HIIT. Zo groeit het fundament voor lange dagen.",
          "Lots of kilometres in zone 2, the endurance zone, and strength or HIIT twice a week. That builds the foundation for long days."] },
      { naam: ["Feestdagen", "Holidays"], van: [2026, 52], tot: [2027, 1], km: [120, 180],
        focus: ["Ook rond kerst en oud en nieuw doortrainen, met minder kilometers.", "Training on through Christmas and New Year, with fewer kilometres."] },
      { naam: ["Opbouw", "Build"], van: [2027, 2], tot: [2027, 9], km: [300, 400],
        focus: ["Langere ritten tot 120 à 150 km en blokken in zone 3. De duurritten worden echte dagtochten.",
          "Longer rides of 120 to 150 km and blocks in zone 3. The endurance rides become proper day trips."] },
      { naam: ["Specifiek", "Specific"], van: [2027, 10], tot: [2027, 15], km: [400, 550],
        focus: ["Twee of drie lange ritten achter elkaar en klimmen voor de Lukmanierpas. Wennen aan dag na dag in het zadel.",
          "Two or three long rides back to back and climbing for the Lukmanier Pass. Getting used to day after day in the saddle."] },
      { naam: ["De Lukmanier verkennen", "Scouting the Lukmanier"], van: [2027, 16], tot: [2027, 16], km: [350, 450],
        focus: ["Op weg terug naar Nederland fiets ik de zwaarste klim van de tocht: de Lukmanierpas. Zo weet ik in mei precies wat er komt.",
          "On the way back to the Netherlands, I ride the toughest climb of the ride: the Lukmanier Pass. So in May I know exactly what is coming."] },
      { naam: ["Afbouwen", "Taper"], van: [2027, 17], tot: [2027, 18], km: [150, 280],
        focus: ["Minder kilometers, wel scherp blijven. Zo sta ik op mijn sterkst aan de start in Lucca.",
          "Fewer kilometres, but staying sharp. So I am at my strongest at the start in Lucca."] },
    ],
    rust: [[2026, 45], [2026, 49], [2027, 5], [2027, 9], [2027, 13]],
  },
  weetjes: {
    km: ["Meer dan de hele route van Lucca naar Veenendaal: die is 1.570 km, en daar zit nu ruim 600 km bovenop. Ook ruim drie keer van Veenendaal naar Berlijn over de weg.",
      "More than the whole route from Lucca to Veenendaal: that is 1,570 km, and I am now more than 600 km past it. Also more than three times the drive from Veenendaal to Berlin."],
    trainingen: ["Bijna elke dag een training.", "Almost a training session every day."],
    uren: ["Ruim vierenhalf etmaal: dag en nacht doorgetraind, meer dan vier dagen achter elkaar.", "More than four and a half full days: training day and night, over four days in a row."],
    kcal: ["Goed voor ruim 200 pannenkoeken. Gezond eten hoort er dus gewoon bij.", "Good for more than 200 pancakes. So healthy eating is part of the job."],
    hm: ["Precies vier keer de Eiffeltoren. Op de Lukmanierpas, 1.915 m hoog, wordt dat een stuk meer.",
      "Four times the Eiffel Tower. On the Lukmanier Pass, 1,915 m high, it will be a lot more."],
  },
  weeks: [
    {
      week: 52, jaar: 2026, van: "21 december 2026", tot: "27 december 2026", kcal: 2609, // kcal alleen gemeten trainingen; de rit van 30 km is met de hand ingevoerd
      ritten: [
        { soort: "duur", km: 50.0, min: 95, up: 0, binnen: true, zones: [8, 90, 2, 0, 0] },
        { soort: "duur", km: 40.0, min: 82, up: 0, binnen: true, zones: [29, 71, 0, 0, 0] },
        { soort: "duur", km: 30.0, min: 62, up: 0, binnen: true, zones: [0, 0, 0, 0, 0] }, // met de hand ingevoerd (Strava), geen hartslag; binnenrit (Warren 28-12)
      ],
      overig: [{ soort: "hiit", aantal: 1, min: 46 }],
      tekst: [
        "Kerstweek, en ook dan train ik door: drie ritten en 120 kilometer, precies binnen het schema voor de feestdagen. De langste rit was 50 kilometer op de trainer, vrijwel helemaal in zone 2, de duurzone.",
        "De rit van 40 kilometer reed ik met een lagere hartslag, ruim een kwart in zone 1. De rit van 30 kilometer heb ik met de hand bijgehouden, dus zonder hartslag en zones. Daarnaast deed ik één HIIT-sessie.",
      ],
      text: [
        "Christmas week, and I keep training through it: three rides and 120 kilometres, right within the schedule for the holidays. The longest ride was 50 kilometres on the trainer, almost entirely in zone 2, the endurance zone.",
        "I rode the 40-kilometre ride at a lower heart rate, more than a quarter in zone 1. I logged the 30-kilometre ride by hand, so without heart rate and zones. On top of that I did one HIIT session.",
      ],
    },
    {
      week: 51, jaar: 2026, van: "14 december 2026", tot: "20 december 2026", kcal: 7011,
      ritten: [
        { soort: "tempo", km: 80.0, min: 152, up: 0, binnen: true, zones: [1, 23, 70, 6, 0] },
        { soort: "duur", km: 60.0, min: 117, up: 0, binnen: true, zones: [3, 97, 0, 0, 0] },
        { soort: "duur", km: 42.5, min: 90, up: 0, binnen: true, zones: [29, 71, 0, 0, 0] },
        { soort: "duur", km: 29.6, min: 60, up: 0, binnen: true, zones: [25, 75, 0, 0, 0] },
        { soort: "duur", km: 20.8, min: 45, up: 0, binnen: true, zones: [3, 97, 0, 0, 0] },
        { soort: "herstel", km: 20.1, min: 45, up: 0, binnen: true, zones: [68, 32, 0, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 2, min: 176 }],
      tekst: [
        "Een volle week: zes ritten op de trainer en 253 kilometer, bijna evenveel als in mijn grootste week tot nu toe. De uitschieter was een rit van 80 kilometer, mijn langste aan één stuk sinds de lancering. Die was ook de zwaarste, met 70% in zone 3.",
        "De tweede lange rit was 60 kilometer, vrijwel helemaal in zone 2, de duurzone. De andere vier ritten waren korter en lichter. Daarnaast deed ik twee HIIT-sessies, samen bijna drie uur.",
      ],
      text: [
        "A full week: six rides on the trainer and 253 kilometres, almost as much as my biggest week so far. The highlight was an 80-kilometre ride, my longest in one go since the launch. It was also the hardest, with 70% in zone 3.",
        "The second long ride was 60 kilometres, almost entirely in zone 2, the endurance zone. The other four rides were shorter and lighter. On top of that I did two HIIT sessions, almost three hours together.",
      ],
    },
    {
      week: 50, jaar: 2026, van: "7 december 2026", tot: "13 december 2026", kcal: 6179,
      ritten: [
        { soort: "duur", km: 60.0, min: 121, up: 0, binnen: true, zones: [10, 90, 0, 0, 0] },
        { soort: "tempo", km: 50.0, min: 96, up: 0, binnen: true, zones: [4, 67, 29, 0, 0] },
        { soort: "duur", km: 50.0, min: 98, up: 0, binnen: true, zones: [8, 84, 8, 0, 0] },
        { soort: "duur", km: 50.0, min: 96, up: 0, binnen: true, zones: [3, 84, 13, 0, 0] },
        { soort: "herstel", km: 35.0, min: 73, up: 0, binnen: true, zones: [44, 56, 0, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 1, min: 65 }],
      tekst: [
        "Na de lichtere week weer vol aan de slag: vijf ritten op de trainer en 245 kilometer, een van mijn sterkste weken tot nu toe. De langste rit was 60 kilometer, vrijwel helemaal in zone 2, de duurzone.",
        "Eén rit van 50 kilometer was steviger, met bijna een derde in zone 3. Ik sloot de week af met 35 kilometer om de benen los te fietsen en deed daarnaast één HIIT-sessie. Mooi moment: sinds de start van mijn training heb ik nu meer gefietst dan de hele route van Lucca naar Veenendaal.",
      ],
      text: [
        "After the lighter week, back to full training: five rides on the trainer and 245 kilometres, one of my strongest weeks so far. The longest ride was 60 kilometres, almost entirely in zone 2, the endurance zone.",
        "One 50-kilometre ride was harder, with almost a third in zone 3. I finished the week with 35 kilometres to loosen up my legs and also did one HIIT session. A nice moment: since I started training, I have now ridden further than the whole route from Lucca to Veenendaal.",
      ],
    },
    {
      week: 49, jaar: 2026, van: "30 november 2026", tot: "6 december 2026", kcal: 2737, // kcal alleen gemeten trainingen; de twee ritten zijn met de hand ingevoerd in Garmin
      ritten: [
        { soort: "duur", km: 50.0, min: 102, up: 0, binnen: true, zones: [0, 0, 0, 0, 0] }, // met de hand ingevoerd (Garmin), geen hartslag
        { soort: "duur", km: 30.0, min: 57, up: 0, binnen: true, zones: [0, 0, 0, 0, 0] }, // met de hand ingevoerd (Garmin), geen hartslag
      ],
      overig: [{ soort: "hiit", aantal: 2, min: 103 }, { soort: "padel", aantal: 1, min: 74 }, { soort: "walk", aantal: 2, km: 15.5, min: 190 }],
      tekst: [
        "Een rustweek, zoals gepland in het schema: minder kilometers, zodat mijn benen konden herstellen van de drukke week ervoor. Op de fiets bleef het bij twee ritten binnen op de trainer, van 50 en 30 kilometer.",
        "Die twee ritten heb ik met de hand bijgehouden, dus zonder hartslag en zones. Verder deed ik twee HIIT-sessies, speelde ik één keer padel en maakte ik twee lange wandelingen van samen ruim 15 kilometer.",
      ],
      text: [
        "A rest week, as planned in the schedule: fewer kilometres, so my legs could recover from the busy week before. On the bike it stayed at two indoor rides on the trainer, of 50 and 30 kilometres.",
        "I logged those two rides by hand, so without heart rate or zones. On top of that I did two HIIT sessions, played padel once and went on two long walks of more than 15 kilometres together.",
      ],
    },
    {
      week: 48, jaar: 2026, van: "23 november 2026", tot: "29 november 2026", kcal: 5082,
      ritten: [
        { soort: "duur", km: 60.0, min: 115, up: 0, binnen: true, zones: [2, 98, 0, 0, 0] },
        { soort: "duur", km: 60.0, min: 113, up: 0, binnen: true, zones: [4, 96, 0, 0, 0] },
        { soort: "duur", km: 30.9, min: 60, up: 0, binnen: true, zones: [12, 73, 15, 0, 0] },
        { soort: "tempo", km: 30.0, min: 61, up: 46, binnen: false, zones: [1, 37, 62, 0, 0] },
        { soort: "duur", km: 30.0, min: 60, up: 0, binnen: true, zones: [6, 90, 4, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 1, min: 57 }, { soort: "padel", aantal: 1, min: 63 }],
      tekst: [
        "Na de ziekteweek weer volop aan de bak: vijf trainingen op de fiets en 211 kilometer, de beste week tot nu toe. De twee langste ritten waren elk 60 kilometer op de trainer, vrijwel helemaal in zone 2, de duurzone.",
        "De enige rit buiten, de eerste op mijn nieuwe fiets, was ook de zwaarste: bijna twee derde in zone 3. Daarnaast deed ik één HIIT-sessie en speelde ik één keer padel.",
      ],
      text: [
        "Back to full training after the week I was ill: five sessions on the bike and 211 kilometres, the best week so far. The two longest rides were 60 kilometres each on the trainer, almost entirely in zone 2, the endurance zone.",
        "The only outdoor ride, the first on my new bike, was also the hardest: almost two thirds in zone 3. On top of that I did one HIIT session and played padel once.",
      ],
    },
    {
      week: 47, jaar: 2026, van: "16 november 2026", tot: "22 november 2026", kcal: 2058,
      ritten: [
        { soort: "herstel", km: 17.7, min: 37, up: 0, binnen: true, zones: [28, 72, 0, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 1, min: 88 }, { soort: "padel", aantal: 1, min: 125 }],
      tekst: [
        "Een zwakke week: ik was ziek, dus bleef het bij één korte rit van bijna 18 kilometer op de trainer, rustig en vrijwel helemaal in zone 1 en 2. Herstellen gaat voor kilometers maken.",
        "Daarnaast deed ik één HIIT-sessie en speelde ik één keer padel. Het schema ging niet door zoals gepland.",
      ],
      text: [
        "A weak week: I was ill, so it stayed at one short ride of almost 18 kilometres on the trainer, easy and almost entirely in zones 1 and 2. Recovering comes before making kilometres.",
        "On top of that I did one HIIT session and played padel once. The plan did not go as scheduled.",
      ],
    },
    {
      week: 46, jaar: 2026, van: "9 november 2026", tot: "15 november 2026", kcal: 4629,
      ritten: [
        { soort: "tempo", km: 60.8, min: 124, up: 157, binnen: false, zones: [2, 43, 53, 2, 0] },
        { soort: "duur", km: 40.1, min: 83, up: 0, binnen: true, zones: [35, 64, 1, 0, 0] },
        { soort: "duur", km: 32.1, min: 65, up: 0, binnen: true, zones: [42, 58, 0, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 1, min: 31 }, { soort: "padel", aantal: 1, min: 61 }, { soort: "run", aantal: 1, km: 7.2, min: 40 }],
      tekst: [
        "Minder kilometers deze week: drie trainingen op de fiets en 133 kilometer. Ik was een paar dagen weg zonder fiets, dus trok ik de hardloopschoenen aan voor ruim 7 kilometer.",
        "De buitenrit was de zwaarste van de week, met meer dan de helft in zone 3 en 157 hoogtemeters. De twee ritten binnen reed ik in zone 1 en 2. Daarnaast deed ik een HIIT-sessie en speelde ik padel.",
      ],
      text: [
        "Fewer kilometres this week: three sessions on the bike and 133 kilometres. I was away for a few days without my bike, so I put on my running shoes for just over 7 kilometres.",
        "The outdoor ride was the hardest of the week, with more than half in zone 3 and 157 metres of climbing. I rode the two indoor sessions in zones 1 and 2. On top of that I did one HIIT session and played padel.",
      ],
    },
    {
      week: 45, jaar: 2026, van: "2 november 2026", tot: "8 november 2026", kcal: 8293,
      ritten: [
        { soort: "lang", binnen: true, blokken: [
          { km: 55.0, min: 113, up: 0, zones: [46, 54, 0, 0, 0] },
          { km: 55.0, min: 108, up: 0, zones: [2, 97, 1, 0, 0] } ] },
        { soort: "duur", km: 50.4, min: 101, up: 0, binnen: true, zones: [9, 91, 0, 0, 0] },
        { soort: "duur", km: 50.0, min: 100, up: 0, binnen: true, zones: [0, 0, 0, 0, 0] }, // geen hartslag gemeten
        { soort: "herstel", km: 28.3, min: 60, up: 0, binnen: true, zones: [96, 4, 0, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 2, min: 92 }, { soort: "padel", aantal: 3, min: 221 }],
      tekst: [
        "Vier trainingen op de fiets en ruim 238 kilometer, allemaal binnen op de trainer. De langste dag was 110 km in twee blokken van 55: het eerste vooral in zone 1 en 2, het tweede vrijwel helemaal in zone 2, de duurzone.",
        "Bij één rit mat ik geen hartslag, die staat dus zonder zones. Naast de fiets deed ik twee HIIT-sessies en speelde ik drie keer padel. Zo groeien kracht en snelheid mee met de duurkilometers.",
      ],
      text: [
        "Four sessions on the bike and more than 238 kilometres, all indoors on the trainer. The longest day was 110 km in two blocks of 55: the first mostly in zones 1 and 2, the second almost entirely in zone 2, the endurance zone.",
        "On one ride I did not measure my heart rate, so it has no zones. Off the bike I did two HIIT sessions and played padel three times. That way strength and speed grow along with the endurance kilometres.",
      ],
    },
    {
      week: 44, jaar: 2026, van: "26 oktober 2026", tot: "1 november 2026", kcal: 6687,
      ritten: [
        { soort: "lang", binnen: false, blokken: [ // eerste blok buiten, tweede binnen (materiaalpech)
          { km: 63.0, min: 144, up: 138, zones: [2, 98, 0, 0, 0] },
          { km: 37.0, min: 81, up: 0, zones: [10, 90, 0, 0, 0] } ] },
        { soort: "duur", km: 50.0, min: 110, up: 0, binnen: true, zones: [0, 0, 0, 0, 0] }, // hartslagmeting viel weg
        { soort: "duur", km: 43.3, min: 96, up: 67, binnen: false, zones: [3, 97, 0, 0, 0] },
        { soort: "herstel", km: 27.5, min: 60, up: 0, binnen: true, zones: [48, 52, 0, 0, 0] },
        { soort: "opbouw", km: 23.6, min: 50, up: 0, binnen: true, zones: [43, 18, 22, 15, 2] }, // FTP-test
      ],
      overig: [{ soort: "hiit", aantal: 3, min: 198 }],
      tekst: [
        "Vijf trainingen op de fiets en ruim 244 kilometer, met 205 hoogtemeters. Ik deed een FTP-test om mijn trainingszones opnieuw te bepalen: oplopend tot een harde finale. De langste dag was 100 km in twee blokken: 63 km buiten en na materiaalpech de rest binnen op de trainer.",
        "De andere ritten reed ik vooral in zone 2, de duurzone. Bij één rit viel de hartslagmeting weg, die staat dus zonder zones. Daarnaast deed ik drie HIIT-sessies voor kracht en explosiviteit.",
      ],
      text: [
        "Five sessions on the bike and more than 244 kilometres, with 205 metres of climbing. I did an FTP test to set my training zones again: building up to a hard finish. The longest day was 100 km in two blocks: 63 km outdoors and, after a mechanical, the rest indoors on the trainer.",
        "I rode the other sessions mostly in zone 2, the endurance zone. On one ride the heart rate signal dropped out, so it has no zones. On top of that I did three HIIT sessions for strength and power.",
      ],
    },
    {
      week: 43, jaar: 2026, van: "19 oktober 2026", tot: "25 oktober 2026", kcal: 6903,
      ritten: [
        { soort: "lang", binnen: false, blokken: [ // eerste blok buiten, tweede binnen
          { km: 50.2, min: 115, up: 204, zones: [5, 95, 0, 0, 0] },
          { km: 50.0, min: 102, up: 0, zones: [0, 100, 0, 0, 0] } ] },
        { soort: "duur", km: 51.9, min: 116, up: 377, binnen: false, zones: [1, 64, 35, 0, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 3, min: 230 }, { soort: "padel", aantal: 2, min: 149 }],
      tekst: [
        "Deze week minder kilometers op de fiets, wel meer afwisseling: twee trainingen en ruim 152 kilometer, met 581 hoogtemeters. De langste dag was 100 km in twee blokken van 50: het eerste buiten, het tweede binnen op de trainer. Allebei vrijwel helemaal in zone 2, de duurzone.",
        "De andere rit was korter maar steviger, met ruim een derde in zone 3 en de meeste hoogtemeters van de week. Daarnaast deed ik drie HIIT-sessies voor kracht en explosiviteit en speelde ik twee keer padel. Zo train ik ook snelheid en wendbaarheid, naast de duurkilometers.",
      ],
      text: [
        "Fewer kilometres on the bike this week, but more variety: two sessions and more than 152 kilometres, with 581 metres of climbing. The longest day was 100 km in two blocks of 50: the first outdoors, the second indoors on the trainer. Both almost entirely in zone 2, the endurance zone.",
        "The other ride was shorter but harder, with more than a third in zone 3 and most of the week's climbing. On top of that I did three HIIT sessions for strength and power, and played padel twice. That way I also train speed and agility, alongside the endurance kilometres.",
      ],
    },
    {
      week: 42, jaar: 2026, van: "12 oktober 2026", tot: "18 oktober 2026", kcal: 6719,
      ritten: [
        { soort: "lang", binnen: true, blokken: [
          { km: 50.0, min: 99, up: 0, zones: [3, 97, 0, 0, 0] },
          { km: 30.0, min: 56, up: 0, zones: [5, 70, 23, 2, 0] } ] },
        { soort: "duur", km: 60.0, min: 122, up: 0, binnen: true, zones: [33, 67, 0, 0, 0] },
        { soort: "duur", km: 55.8, min: 124, up: 178, binnen: false, zones: [3, 97, 0, 0, 0] },
        { soort: "duur", km: 30.9, min: 71, up: 154, binnen: false, zones: [11, 88, 1, 0, 0] },
        { soort: "herstel", km: 26.7, min: 60, up: 0, binnen: false, zones: [0, 0, 0, 0, 0] }, // geen hartslag gemeten
      ],
      overig: [{ soort: "hiit", aantal: 3, min: 162 }],
      tekst: [
        "Weer een stap verder: vijf trainingen op de fiets en ruim 253 kilometer, iets meer dan vorige week. Voor het eerst reed ik ook buiten, met de eerste hoogtemeters erbij. De langste dag was 80 km in twee blokken, van 50 en 30 km.",
        "Bijna alles reed ik in zone 2, de duurzone. Daar groeit het fundament voor de lange dagen in mei. Het laatste blok liep op naar een stevige finale. Daarnaast deed ik drie HIIT-sessies voor kracht en explosiviteit.",
      ],
      text: [
        "Another step forward: five sessions on the bike and more than 253 kilometres, a bit more than last week. For the first time I also rode outdoors, with the first metres of climbing. The longest day was 80 km in two blocks, of 50 and 30 km.",
        "Almost everything was in zone 2, the endurance zone. That is where the foundation for the long days in May grows. The last block built up to a solid finish. On top of that I did three HIIT sessions for strength and power.",
      ],
    },
    {
      week: 41, jaar: 2026, van: "5 oktober 2026", tot: "11 oktober 2026", kcal: 7844,
      ritten: [
        { soort: "lang", binnen: true, blokken: [
          { km: 50.0, min: 100, up: 0, zones: [11, 89, 0, 0, 0] },
          { km: 50.0, min: 97, up: 0, zones: [1, 35, 64, 0, 0] } ] },
        { soort: "duur", km: 50.0, min: 98, up: 0, binnen: true, zones: [8, 92, 0, 0, 0] },
        { soort: "opbouw", km: 50.0, min: 95, up: 0, binnen: true, zones: [7, 63, 27, 3, 0] },
        { soort: "duur", km: 44.3, min: 84, up: 0, binnen: true, zones: [5, 51, 43, 1, 0] },
      ],
      overig: [{ soort: "hiit", aantal: 3, min: 248 }],
      tekst: [
        "Een sterke week op de fiets: vier trainingen en ruim 244 kilometer. De langste was 100 km in twee blokken van 50, met een pauze ertussen. Zo ga ik het in mei ook doen: een etappe van 200 km rijd je niet in één ruk, maar in blokken.",
        "Het eerste blok reed ik in zone 2, de duurzone, het tweede bewust harder, met bijna twee derde in zone 3. Eén rit bouwde ik op naar een stevige eindsprint. Daarnaast deed ik drie HIIT-sessies voor kracht en explosiviteit. Stap voor stap komt de conditie.",
      ],
      text: [
        "A strong week on the bike: four sessions and more than 244 kilometres. The longest was 100 km in two blocks of 50, with a break in between. That is how I will do it in May too: you don't ride a 200 km stage in one go, but in blocks.",
        "I rode the first block in zone 2, the endurance zone, and the second one deliberately harder, with almost two thirds in zone 3. One ride built up to a solid final sprint. On top of that I did three HIIT sessions for strength and power. Step by step, the fitness is coming.",
      ],
    },
  ],
};
