// ===== CURRICULUM PART 1: Orientation, Tasting Method, Vineyard =====
// Question format: [difficulty 1-3, question, correct answer, [distractors], explanation]
const UNITS = [
  {id:"O",  name:"Orientation", blurb:"What somm school is, where it came from, and how this one works."},
  {id:"F1", name:"The Tasting Method", blurb:"Sight, nose, palate, conclusion. The skill every exam is built on."},
  {id:"F2", name:"The Vineyard", blurb:"Vine biology, climate, site and farming. Why a grape tastes like where it grew."},
  {id:"F3", name:"The Winery", blurb:"Every decision between picking and bottling, and what each one does to the glass."},
  {id:"F4", name:"The Grapes", blurb:"The varieties you must know cold, with their structure and markers."},
  {id:"R1", name:"France", blurb:"The reference point for most of the wine world's styles and laws."},
  {id:"R2", name:"Italy", blurb:"Hundreds of native grapes, a DOCG ladder, and the toughest map on the exam."},
  {id:"R3", name:"Iberia", blurb:"Spain, Sherry, Portugal, Port and Madeira."},
  {id:"R4", name:"Central Europe & the Eastern Med", blurb:"Germany, Austria, Hungary and Greece."},
  {id:"R5", name:"The New World", blurb:"USA, Canada, South America, South Africa, Australia, New Zealand."},
  {id:"S1", name:"The Floor", blurb:"Service standards, storage, pairing and the business of the wine list."},
  {id:"S2", name:"Beyond Wine", blurb:"Spirits, beer, sake, cider and cocktails. CMS examines all of it."},
  {id:"A1", name:"The Written Paper", blurb:"How WSET marks tasting notes and short answers, and how to write for marks."},
  {id:"C1", name:"Capstone", blurb:"Advanced, Master Sommelier, Diploma and Master of Wine level thinking."}
];
const L = [];

L.push({id:"o1", unit:"O", title:"Welcome to Vitis Mundi Academy", mins:12,
summary:"Why sommelier credentials exist, how the two big schools differ, and how this program copies them.",
body:`
<p>No government licenses sommeliers. There is no bar exam, no state board, no legal title. A "certified sommelier" is certified by a private organization that the industry has agreed to respect. So what you are buying when you pay for somm school is two things: a structured body of knowledge, and a credential that tells an employer you survived a known test. This academy gives you the first one completely and rehearses you for the second, so if you ever decide to pay for a single exam, you walk in already prepared.</p>
<h3>A short history: three exams born in London</h3>
<p>The modern credential system grew out of the post-war British wine trade, which bought, shipped and bottled most of the world's fine wine.</p>
<ul>
<li><b>1953, the Master of Wine.</b> The Vintners' Company and the Wine and Spirit Association held the first MW exam to raise standards among merchants and importers. The Institute of Masters of Wine followed in 1955. Sarah Morphew Stephen became the first woman MW in 1970. The MW was built for buyers, so it rewards analysis, writing and commercial judgment.</li>
<li><b>1969, WSET.</b> The Wine & Spirit Education Trust was founded to train the wider UK drinks trade: shop staff, importers, distributors. It is now a global course provider with qualifications from Level 1 to the Level 4 Diploma, and it teaches through a written, analytical lens.</li>
<li><b>1969 and 1977, the Master Sommelier.</b> The first MS exam was held in the UK in 1969. The Court of Master Sommeliers formed in 1977 to examine people who work the dining room. The first exam outside the UK was held in Monterey, California, in 1987, the Americas chapter grew out of it, and the Certified level was added in 2006 to bridge Introductory and Advanced.</li>
</ul>
<p>Notice the split in DNA. The MW and WSET were made for merchants, so they ask you to <i>explain</i>. The Court was made for the restaurant floor, so it asks you to <i>perform</i>: name the wine fast, open the bottle cleanly, sell the guest something they will love.</p>
<h3>The scandals, and why the exams are more transparent now</h3>
<p>In 2018 a Master Sommelier and exam proctor leaked details of the tasting wines. The Americas board invalidated the tasting results for all 54 candidates and suspended the titles of 23 of the 24 who had passed. In October 2020 a <i>New York Times</i> investigation reported that 21 women described harassment, manipulation or assault by male Master Sommeliers. Several MSs lost their titles and the board was replaced. Since then CMS Americas has added external board members, an outside executive director, a Candidate Bill of Rights, an ethics line, digitized exams and published detailed standards. That last point matters to you: the grids and service standards this academy uses are drawn from those published documents.</p>
<h3>How this academy is organized</h3>
<p>Everything sits on one shared spine: vineyard, winery, grapes, regions, law, service, business, other drinks. On top of that spine you choose a <b>track</b>:</p>
<ul>
<li><b>Floor track (modeled on the Court of Master Sommeliers):</b> Introductory, Certified, Advanced, Master. Deductive blind tasting against the clock, tableside service, salesmanship and wine-list math.</li>
<li><b>Analyst track (modeled on WSET):</b> Level 2, Level 3, Diploma, then a Master of Wine capstone. The Systematic Approach to Tasting, quality assessment, and written answers that explain why.</li>
</ul>
<p>Each credential has required lessons and a final exam built to the real format: same question counts, same time limits, same pass marks. Pass the mock and the academy awards the seal. You can switch tracks any time; passed lessons carry over, but each track has its own exams and its own skills to prove.</p>
<h3>The one thing software cannot do</h3>
<p>You cannot learn to taste from a screen. Every real program assumes you are tasting real wine several times a week, ideally blind, ideally with a group. The Tasting Lab here gives you the grids, scores your calls against the textbook profile, and keeps a log of what you miss. The wine has to come from you. A 4 to 6 person group splitting bottles is how almost every successful candidate does it.</p>`,
floor:`<p>The Court is an <b>exam body</b>, not a school. Its Introductory course is short; after that you are expected to study on your own and show up to be tested. Pass marks: 60% at Introductory, Certified and Advanced, 75% for the Master Sommelier Diploma. Only 4 of 30 candidates passed the full MS exam in 2026.</p>`,
analyst:`<p>WSET is a <b>course provider</b>. You enroll with an approved program provider, attend classes, then sit a written exam. Pass marks are 55% from Level 2 up, with merit and distinction bands. Level 3 pass rates at one large US provider run around 74% first time; the Diploma takes about 500 study hours.</p>`,
terms:[["Master of Wine (MW)","Apex credential from the Institute of Masters of Wine, first examined 1953. Theory, three 12-wine blind papers, and a research paper."],["WSET","Wine & Spirit Education Trust, founded 1969. Course provider, Levels 1-4."],["Court of Master Sommeliers (CMS)","Examining body for sommeliers, founded 1977. Introductory, Certified, Advanced, Master."],["Master Sommelier (MS)","Top CMS title: theory, 6-wine verbal blind tasting in 25 minutes, and a service practical, each at 75%."]],
quiz:[
[1,"Which credential was examined first?","Master of Wine (1953)",["WSET Diploma","Master Sommelier","Certified Specialist of Wine"],"The first MW exam was held in 1953. WSET and the first MS exam both date to 1969; the Court itself to 1977."],
[1,"What is the pass mark for each section of the Master Sommelier Diploma?","75%",["60%","55%","70%"],"Lower CMS levels pass at 60%; the MS demands 75% in theory, tasting and service."],
[1,"The Court of Master Sommeliers was created mainly to examine:","People who sell and serve wine in restaurants",["People who import and distribute wine","People who grow grapes and make wine","People who write about and score wine"],"The Court's DNA is the dining room, which is why every level from Certified up includes service."],
[2,"In the 2018 CMS cheating scandal, what did the board do?","Invalidated the tasting results and suspended the new titles",["Revoked every Master Sommelier title awarded that decade","Moved the tasting exam to Europe for five years","Dropped blind tasting from the Master exam altogether"],"All 54 candidates' tasting results were voided and 23 of 24 new titles suspended; affected candidates could resit."],
[1,"Which is true of the title 'sommelier' in the US?","It is not regulated by any government license",["It requires a state license","Only CMS graduates may legally use it","It requires WSET Level 3"],"The title is unregulated. Credentials are private and their value comes from industry respect."],
[2,"The first Master Sommelier exam was held in the UK in:","1969",["1953","1977","1987"],"The Court itself formed in 1977; Monterey hosted the first exam outside the UK in 1987."],
[3,"Who became the first woman Master of Wine, in 1970?","Sarah Morphew Stephen",["Jancis Robinson","Serena Sutcliffe","Mary Ewing-Mulligan"],"Seventeen years after the first exam."],
[3,"How many of the 30 candidates passed the full Master Sommelier exam in 2026?","4",["9","14","21"],"Roughly one in eight."],
[2,"The Institute of Masters of Wine was founded in:","1955",["1933","1969","1977"],"Two years after the first exam."],
[3,"The first Master Sommelier exam outside the UK was held in 1987 in:","Monterey, California",["New York City, New York","Napa, California","Toronto, Ontario"],"The Americas chapter grew out of it."]
]});

L.push({id:"o2", unit:"O", title:"Choosing Your Track", mins:8,
summary:"CMS versus WSET in philosophy, careers and exam style, plus the smaller schools.",
body:`
<p>The most common mistake new students make is treating CMS and WSET as rival brands of the same thing. They test different skills for different jobs.</p>
<table class="t"><tr><th></th><th>Floor (CMS)</th><th>Analyst (WSET)</th></tr>
<tr><td>Identity</td><td>Exam body for sommeliers</td><td>Course provider for the whole trade</td></tr>
<tr><td>Core skill</td><td>Fast spoken deduction, service, selling</td><td>Accurate description, explaining why, written argument</td></tr>
<tr><td>Blind tasting goal</td><td>Name grape, country, region, vintage</td><td>Describe precisely, judge quality and readiness; identity matters mostly at Diploma</td></tr>
<tr><td>Best for</td><td>Restaurant sommeliers, beverage directors</td><td>Retail, distribution, import, marketing, education, writing</td></tr></table>
<p>Many professionals do both: WSET Level 2 or 3 for structure, then CMS Certified for floor credibility, then Advanced or the Diploma depending on career. The WSET Diploma is the usual springboard to the MW. If you are unsure, start on the Analyst track: it builds the "why" that makes Floor-style deduction possible. If you want to work a dining room, start Floor.</p>
<h3>The other schools</h3>
<ul>
<li><b>Society of Wine Educators (CSW):</b> 100 multiple-choice questions in an hour, 75% to pass, all drawn from one annual study guide. Pure book knowledge, great value. Its CWE adds tasting, faults, an essay and a presentation.</li>
<li><b>Wine Scholar Guild:</b> deep single-country programs (French, Italian, Spanish, German Wine Scholar). 100 questions, one hour, 75%. Masters-level programs on Bourgogne, Champagne and Bordeaux. The Electives exams in this academy copy this format.</li>
<li><b>International Sommelier Guild:</b> classroom model, closer to a trade school, ending in a diploma and dissertation.</li>
<li><b>Master of Wine:</b> needs 3+ years of professional experience, at least 3 years of study, three 12-wine blind papers, five theory papers and a 10,000-word research paper.</li>
</ul>
<h3>Where the money goes, and where it doesn't have to</h3>
<p>WSET Level 3 runs about $1,135 to $1,780 at one large US provider and the Diploma about $7,800 with registration. CMS Introductory online is $649 plus an optional wine kit; each MS exam section is reported near $1,000. The podcast host Elizabeth Schneider, herself a CMS Certified Sommelier and CSW, has called the top titles closer to "a small, private club" than a professional certification. The sensible plan: study everything here for free, then pay for one exam only if a job asks for the paper.</p>
<h3>Which track for which job</h3>
<table class="t"><tr><th>If you want to</th><th>Start with</th><th>Why</th></tr>
<tr><td>Work a restaurant floor</td><td>Floor</td><td>Service, speed and selling are tested directly</td></tr>
<tr><td>Run a beverage program</td><td>Floor, then the business lessons</td><td>You will need list math and staff training as well</td></tr>
<tr><td>Buy for a shop, importer or supermarket</td><td>Analyst</td><td>Quality judgment and written reasoning are the job</td></tr>
<tr><td>Sell for a distributor</td><td>Analyst</td><td>Buyers respect it and it covers every category</td></tr>
<tr><td>Write or teach</td><td>Analyst</td><td>It trains explanation</td></tr>
<tr><td>Learn for pleasure</td><td>Either; Analyst is gentler on nerves</td><td>No timed spoken exams</td></tr></table>
<h3>How much time each level takes</h3>
<ul><li><b>WSET Level 2:</b> about 28 hours in total.</li>
<li><b>WSET Level 3:</b> about 84 hours, of which 30 are taught. Most people need more for the tasting.</li>
<li><b>WSET Diploma:</b> at least 500 hours, usually spread over two or three years.</li>
<li><b>CMS:</b> the Court publishes no hour counts. Candidates commonly spend a year or more between Certified and Advanced, and several years on the Master Sommelier Diploma.</li>
<li>The lessons here take about twenty hours to read once. Passing an exam takes many times that in recall and tasting practice.</li></ul>
<h3>Credentials beyond wine</h3>
<ul><li><b>Beer:</b> the Cicerone program, from Certified Beer Server to Master Cicerone.</li>
<li><b>Spirits:</b> WSET Spirits Levels 1 to 3, and the Certified Specialist of Spirits (CSS) from the Society of Wine Educators.</li>
<li><b>Sake:</b> WSET Sake Levels 1 and 3, and the Kikisake-shi qualification from Japan.</li>
<li><b>Service at world level:</b> the Association de la Sommellerie Internationale (ASI) offers its own diploma and runs the Best Sommelier of the World competition.</li></ul>
<h3>What no credential gives you</h3>
<ul><li><b>Hours on a real floor or shop counter.</b> Employers hire experience first and letters second.</li>
<li><b>A palate.</b> Only tasting builds it.</li>
<li><b>Hospitality.</b> Reading a table cannot be examined on paper.</li></ul>
<h3>Using both tracks here</h3>
<ul><li>Every lesson has a Floor lens and an Analyst lens. Read both, whichever track you are on.</li>
<li>You can switch tracks at any time. Lessons you have passed stay passed; only the exams differ.</li>
<li>A sound order if you have no deadline: Analyst Level 2 for the foundations, Floor Introductory and Certified for service and deduction, then whichever advanced path suits your work.</li></ul>
<h3>Signs you picked the wrong track</h3>
<ul><li>You dread the timed spoken tasting but enjoy writing notes: move to Analyst.</li>
<li>Written answers bore you and you want to be opening bottles: move to Floor.</li>
<li>You are studying for a title no employer near you asks for: stop and ask what they do want.</li></ul>`,
floor:`<p>Floor track seals: <b>Introductory</b> (70 MCQ, 45 min, 60%), <b>Certified</b> (theory 45 Q in 38 min, 4 wines in 45 min, service practical; 60% each), <b>Advanced</b> (6 wines in 25 min aloud, theory, service and business; 60% each), <b>Master</b> (all at 75%).</p>`,
analyst:`<p>Analyst track seals: <b>Level 2</b> (50 MCQ, 60 min, 55%), <b>Level 3</b> (50 MCQ + four 25-mark short answers + 2 wines blind by SAT; 55% in each part), <b>Diploma</b> (D1-D6, essays and 12-wine papers, 55%), <b>MW capstone</b>.</p>`,
terms:[["CSW","Certified Specialist of Wine (Society of Wine Educators). 100 MCQ in 60 min, 75% to pass."],["Wine Scholar Guild","Single-country deep-dive programs; 100 MCQ, 75% to pass, Honors at 85+."],["Cicerone","Beer certification program, from Certified Beer Server to Master Cicerone."],["ASI","Association de la Sommellerie Internationale; runs the Best Sommelier of the World competition."],["CSS","Certified Specialist of Spirits, from the Society of Wine Educators."],["Kikisake-shi","Japanese sake sommelier qualification."]],
quiz:[
[1,"Which program's blind tasting puts the most weight on naming the grape, place and vintage?","CMS",["WSET Level 3","CSW","WSET Level 2"],"WSET Level 3 grades the description and quality call; CMS grades your identification."],
[1,"The CSW exam is:","100 multiple-choice questions in one hour, 75% to pass",["A 6-wine verbal blind tasting in 25 minutes","Four 25-mark written answers in two hours","50 multiple-choice questions plus a service practical"],"Everything on the CSW comes from the annual study guide."],
[2,"Which credential is the usual stepping stone to the Master of Wine?","WSET Level 4 Diploma",["CMS Introductory","CSW","French Wine Scholar"],"The Diploma's analytical, written style is closest to the MW."],
[1,"WSET Level 2 includes a blind tasting exam.","False: it is a 50-question multiple-choice paper only",["True: two wines assessed in 30 minutes by SAT","True: one wine written up as a full tasting note","False: it is four written short answers only"],"Tasting is taught at Level 2 but not examined until Level 3."],
[1,"Which track suits someone who wants to work a restaurant floor?","Floor (CMS)",["Analyst (WSET)","Wine Scholar Guild","Master of Wine"],"The Court examines service, selling and spoken blind tasting."],
[2,"The Wine Scholar Guild is best known for:","Deep single-country programs",["A service practical","A 12-wine blind tasting","A spirits diploma"],"French, Italian, Spanish and German Wine Scholar: 100 questions, 75% to pass."],
[2,"The Master of Wine research paper runs to about:","10,000 words",["3,000 words","20,000 words","40,000 words"],"The Diploma's D6 research assignment is 3,000 words."],
[2,"The Cicerone program certifies expertise in:","Beer",["Sake","Spirits","Coffee"],"Its top level is Master Cicerone."],
[2,"Which body runs the Best Sommelier of the World competition?","ASI",["WSET","IMW","SWE"],"The Association de la Sommellerie Internationale."],
[2,"A wine buyer for a supermarket chain is best served by which track?","Analyst",["Floor","Cicerone","Kikisake-shi"],"Quality judgment and written reasoning are the daily work."],
[2,"WSET's stated study time for Level 3 is about:","84 hours",["28 hours","54 hours","150 hours"],"Level 2 is 28 hours and the Diploma at least 500."],
[2,"CSS is a credential in:","Spirits",["Sake","Service","Sparkling wine"],"The Certified Specialist of Spirits, from the Society of Wine Educators."],
[2,"What do employers generally weigh before any credential?","Real experience on a floor or in a shop",["The number of seals earned online","The price paid for the course","The age of the candidate"],"A title supports experience; it does not replace it."]
]});

// ---------- F1 TASTING ----------
L.push({id:"f1", unit:"F1", title:"How a Sommelier Tastes", mins:15,
summary:"The four-stage method behind both grids, and the reason for each step: a nose that tires in seconds, a brain that smells what the eyes expect, and evidence that must be collected before a name is allowed.",
body:`
<p>Blind tasting looks like a party trick. It is closer to detective work. A wine is a record of decisions: a grape, a climate, a winemaker's choices, time in bottle. Each of those leaves physical evidence you can see, smell and feel. The tasting grid is a checklist that forces you to collect all the evidence before you name a suspect.</p>
<p>This chapter teaches the method, and it also explains why the method has the shape it does. The steps are not arbitrary. Each one exists to get around a known weakness in how people perceive: a nose that tires in seconds, a brain that smells what the eyes expect, a memory that will not hold a smell without a word attached. Knowing the weaknesses is what turns a routine into a skill.</p>

<h3>Why a method at all</h3>
<p>Research on wine experts has produced one surprising and useful result. Experts are not more sensitive than anyone else. Tested on their ability to detect faint smells, or small differences in tannin or alcohol, trained tasters score about the same as untrained drinkers. What they have is better memory for wine smells, a larger and more consistent vocabulary, and a framework for organizing what they notice.</p>
<p>That is good news, because sensitivity cannot be trained and the other three can. It also explains the form of tasting exams. They do not test whether you have a gifted nose. They test whether you can observe systematically, put words to what you observe, and reason from it.</p>
<p>A second finding is a warning. In a famous French experiment in 2001, fifty-four students of winemaking were given a white wine to describe, and used words like lemon, honey and straw. A week later they were given the same white wine dyed red with an odorless coloring. They described it with the vocabulary of red wine: cherry, blackcurrant, spice. Nothing about the smell had changed. Later studies found that experienced tasters are more prone to this than beginners, because they have learned stronger expectations.</p>
<p>The lesson is that perception is partly prediction. What you see, what the label says and what the wine cost all shape what you believe you smell. The disciplines of professional tasting, bottles covered, notes written before discussion, the same order every time, exist to protect the evidence from the taster.</p>

<h3>The four stages</h3>
<p>Both major tasting systems, the Court of Master Sommeliers' deductive grid and the WSET's Systematic Approach to Tasting, follow the same four stages: look, smell, taste, conclude.</p>

<h3>Stage 1: Sight</h3>
<p>Tilt the glass over white paper, in good light, and look through the wine at its center and at its edge.</p>
<ul><li><b>Clarity</b> (clear, hazy, cloudy) can flag a fault or an unfiltered wine.</li>
<li><b>Intensity</b> of color hints at the thickness of the grape's skin and at age. Nebbiolo and Pinot Noir are pale. Syrah and Malbec are opaque.</li>
<li><b>Hue</b> tells age. Whites darken from straw to gold to amber. <b>Reds go from purple to ruby to garnet to brick.</b></li>
<li><b>Rim variation</b>, the color thinning and browning at the edge, suggests age.</li>
<li><b>Tears</b>, or legs, suggest alcohol and sugar, but loosely.</li>
<li><b>Gas bubbles</b> in a still wine suggest early bottling or a cool-climate white handled without air.</li></ul>
<p>Each of these has a physical cause, and the cause tells you how far to trust it.</p>
<p><b>Why red wine changes color.</b> The pigments of red wine come from the grape skin, and a thicker skin gives a deeper color. In a young wine the pigments are free, and they are purple-red, the more so the more acidic the wine. Over the years they link up with tannins into larger pigments that are brick-red and orange, and the largest eventually fall out as sediment. So color moves in one direction, from purple toward brick, and fades as it goes. The rim shows the change first, because there the wine is thin and you see its true hue instead of its depth.</p>
<p><b>Why white wine darkens.</b> White wine has no red pigment. It deepens because compounds from the grape slowly react with oxygen and brown, as a cut apple does. Deep gold in a white can therefore mean age, time in oak barrels, grapes affected by the fungus that makes sweet wines, or simply very ripe fruit from a warm place.</p>
<p><b>What tears are.</b> Swirl a glass and a film of wine coats the inside. Alcohol evaporates from that thin film faster than water does. The film left behind, now more watery, has a stronger surface tension than the wine below, and it pulls more liquid up the glass until the weight gathers into drops that run back down. More alcohol gives more pronounced tears. Sugar makes the wine more viscous, so the drops form and fall more slowly. Tears say nothing about quality, and the common belief that they show glycerol is wrong.</p>
<table><tr><th>You see</th><th>It suggests</th></tr>
<tr><td>Green glints in a white</td><td>Youth; often a cool climate</td></tr>
<tr><td>Deep gold in a white</td><td>Age, oak, botrytis or a warm climate</td></tr>
<tr><td>Purple rim in a red</td><td>Youth. Very strong in Malbec and young Syrah</td></tr>
<tr><td>Orange or brick rim</td><td>Age; in a young wine, Nebbiolo or Sangiovese</td></tr>
<tr><td>Tears stained with color</td><td>Thick skins and high extract: Syrah, Malbec, Petite Sirah</td></tr>
<tr><td>Thick, slow tears</td><td>High alcohol or sugar</td></tr>
<tr><td>Tiny bubbles in a still white</td><td>Bottled young and cold with a little CO₂: Vinho Verde, young Riesling, Muscadet</td></tr>
<tr><td>Sediment</td><td>Bottle age or an unfiltered wine</td></tr></table>
<p>The orange rim on a young, pale red is worth singling out. <b>Nebbiolo</b> has little pigment and a great deal of tannin, so its color shifts toward orange within a few years, far sooner than other grapes. A wine that looks ten years old and tastes three is a strong hint.</p>
<p>Sight is the quickest stage and the one most likely to mislead, because of the effect described above. Record what you see, form no conclusion from it, and move on.</p>

<h3>How smell works, and how to use it</h3>
<p>Smell does most of the work in tasting, and it is worth understanding before the second stage.</p>
<p>At the top of the nasal cavity is a small patch of tissue carrying about four hundred different kinds of receptor. No receptor corresponds to a single smell. Each odor molecule triggers its own combination, and the brain reads the pattern. That is how a few hundred receptors distinguish an enormous range of smells, and it is also why smells are hard to name: there is no "cherry receptor" to consult, only a pattern you have met before and labeled.</p>
<p><b>You smell twice.</b> <b>Orthonasal</b> smell is through the nostrils, glass to nose. <b>Retronasal</b> smell happens when you swallow or breathe out with wine in your mouth and aroma travels up the back of the throat to the same receptors. Most of what people call "taste" is retronasal smell. The tongue itself reads only sweet, sour, salty, bitter and umami. Hold your nose while eating a jelly bean and you get sweetness and nothing else. Let go and the flavor arrives.</p>
<p>Three properties of the system dictate technique.</p>
<ul><li><b>It adapts fast.</b> Receptors stop responding to a constant smell within seconds, which is why you cease to notice the smell of a room you have been sitting in. <b>The nose tires within seconds</b>, so three short sniffs tell you more than one long one. Between sniffs, move the glass away.</li>
<li><b>It can be reset.</b> Smell something neutral and familiar, your own sleeve or a glass of water, and the receptors recover.</li>
<li><b>The first impression is the cleanest.</b> It is formed before adaptation and before you have begun to talk yourself into an answer. Write it down before you start to argue with it.</li></ul>
<p>Swirl to coat the glass, which spreads the wine over a large surface and releases aroma. In the mouth, draw a little air through the wine. It looks odd and it works: it drives aroma up the back of the nose.</p>
<p>Naming is the hard part, for everyone. A smell can be intensely familiar and still have no word attached. The only cure is deliberate practice: smell the things themselves, in the kitchen and the garden, say the word aloud, and do it again. A taster's vocabulary is built on memory of real lemons, real wet stone and real leather, not on wine.</p>

<h3>Stage 2: Nose</h3>
<p>First check for faults. Then judge intensity (delicate to powerful) and age (youthful, developing, or vinous, meaning the fruit has receded and the wine smells of maturity). Then name aromas in families, always in the same order so that you never skip one.</p>
<table><tr><th>Family</th><th>Words to reach for</th></tr>
<tr><td>Fruit (whites)</td><td>Citrus (lemon, lime, grapefruit); tree (apple, pear); stone (peach, apricot); tropical (pineapple, mango, passion fruit); melon</td></tr>
<tr><td>Fruit (reds)</td><td>Red (cherry, raspberry, cranberry, strawberry); black (blackberry, cassis, plum); blue (blueberry); dried (fig, raisin, prune)</td></tr>
<tr><td>Fruit condition</td><td>Tart, just ripe, ripe, jammy, baked, dried, stewed</td></tr>
<tr><td>Floral and herbal</td><td>Rose, violet, orange blossom; mint, thyme, sage, cut grass, tomato leaf, green pepper</td></tr>
<tr><td>Spice</td><td>Black or white pepper, licorice, clove, cinnamon</td></tr>
<tr><td>Earth</td><td>Forest floor, mushroom, wet leaves, potting soil, barnyard, truffle</td></tr>
<tr><td>Mineral</td><td>Wet stone, chalk, flint, slate, saline</td></tr>
<tr><td>Oak</td><td>Vanilla, toast, smoke, clove, coconut, dill, coffee</td></tr></table>
<p>For each family, ask first "is it there?" and only then "which one?" The order matters because of adaptation and attention. Whatever is strongest captures the nose, and the quieter families, earth and mineral above all, are missed unless you go looking for them one at a time.</p>
<p><b>The condition of the fruit is the strongest climate clue you have.</b> Tart fruit means cool. Ripe fruit means moderate. Baked or jammy fruit means warm. The reason is in how grapes ripen. As a grape hangs on the vine it gains sugar, loses acid, and its flavor compounds change, from green and citrus through fresh fruit to cooked and dried fruit. In a cool place the grape is picked before it gets far along that path. In a hot place it goes all the way. So the same grape variety gives lemon and green apple in a cool region and pineapple and baked apple in a hot one, and the fruit tells you the temperature more reliably than it tells you the grape.</p>
<p>The other families point elsewhere. Flowers, herbs and spice often identify the grape variety. Earth and mineral notes, in the classic view, lean toward the traditional regions of Europe. Oak tells you about the winemaker's choices and the wine's ambitions.</p>

<h3>Stage 3: Palate</h3>
<p>Confirm the nose, since the mouth warms the wine and releases aromas the glass did not. Then measure <b>structure</b>: sweetness, acidity, alcohol, tannin and body. The next chapter treats each in depth.</p>
<p>Structure is harder to fake than aroma, so experienced tasters trust it most. Aroma is a few millionths of the wine and can be shaped by the choice of yeast, by oak, by fashion. Structure is the bulk composition: how much acid, how much alcohol, how much tannin. Those are set by the grape and the climate and are hard to disguise. <b>A red can smell of ripe cherry, but if its acid is high and its tannin grips like strong black tea, think Nebbiolo or Sangiovese</b>, not Grenache.</p>
<p>Finish with three judgments of quality.</p>
<ul><li><b>Balance:</b> does any element stick out? Sweetness without acid cloys. Alcohol without fruit burns.</li>
<li><b>Length:</b> how long does the pleasant flavor last after you spit or swallow?</li>
<li><b>Complexity:</b> how many different things are there to notice, and does the wine change in the glass?</li></ul>

<h3>Stage 4: Conclusion</h3>
<p>The <b>initial conclusion</b> narrows the field: climate, possible grapes, possible countries and an age range. The <b>final conclusion</b> commits: grape, country, region, quality level, vintage. The reasoning runs in one direction, from the most reliable evidence to the least.</p>
<ol><li>Fruit condition and structure point to <b>climate</b>.</li>
<li>Earth and mineral against fruit point to <b>style and likely countries</b>: savory and earth-led, or fruit-led. Tasters long called this "Old World versus New World." The Court dropped those words from its grid in 2024 because warm vintages and modern winemaking had blurred the line, so name countries instead.</li>
<li>Structure markers and signature aromas point to the <b>grape</b>.</li>
<li>Oak type and winemaking signatures point to the <b>region and style</b>.</li></ol>
<p>The order guards against the commonest error in tasting, which is to recognize a wine in the first sniff and then spend the rest of the time finding reasons. Psychologists call this confirmation bias. Once a name is in your head, every observation seems to support it and contrary evidence goes unnoticed. The grid makes you collect everything before you are allowed to name anything.</p>
<p>It also explains how the exams are marked. On the Court's grid each correct observation earns a point, and wrong ones are not penalized, so a taster who describes the wine accurately and reasons soundly scores well even with the wrong grape at the end. The marks are for the evidence and the logic. The name is the last line.</p>

<h3>A wine, start to finish</h3>
<p>Here is the method applied to one glass, with the reasoning shown. Read it as a model of the order of thought, not of the vocabulary.</p>
<p><b>Sight.</b> Clear. Pale lemon with green glints. No rim variation. Thin, quick tears. A few tiny bubbles cling to the glass.</p>
<ul><li>Pale with green suggests youth. Quick tears suggest modest alcohol. The bubbles suggest a wine bottled young and cold. Nothing here is a conclusion yet.</li></ul>
<p><b>Nose.</b> Clean, with no faults. Moderate-plus intensity. Youthful.</p>
<ul><li>Fruit: lime, green apple, white peach. The fruit is tart to just ripe.</li>
<li>Non-fruit: white flowers, a faint smell like petrol or a struck stone.</li>
<li>Earth and mineral: wet slate.</li>
<li>Oak: none.</li></ul>
<p>Tart fruit says cool climate. No oak says the winemaker wanted the fruit alone. The petrol note is rare enough to be worth remembering.</p>
<p><b>Palate.</b> The lime and peach are confirmed. There is noticeable sweetness, though the wine does not taste sugary. Acidity is high: the mouth waters for a long time. Alcohol is low, with no warmth at all. Light body. No tannin. The finish is long.</p>
<ul><li>Sweetness with low alcohol means the fermentation was stopped early. High acid confirms the cool climate and explains why the sugar seems modest. Pinching the nose leaves the sweetness in place, so it is real sugar.</li></ul>
<p><b>Initial conclusion.</b> A cool climate. A young wine, one to three years. An aromatic white grape with high acid, made with no oak and some sugar left in. The candidates are Riesling and Chenin Blanc.</p>
<p><b>Final conclusion.</b> The petrol and slate, the low alcohol and the lightness point to Riesling over Chenin, which would be fuller, with a waxy texture and notes of quince or honey. High acid, low alcohol and residual sugar together point to Germany, and the lightness and slate to the Mosel. The wine is good, with a long finish, but light: Kabinett level. Riesling, Germany, Mosel, Kabinett, two years old.</p>
<p>Notice what carried the weight. Structure did the first sorting: sweet, low alcohol and high acid left only a handful of possibilities. Aroma then chose among them. And if the final call had been wrong, say an Australian Riesling, nearly every line of the description would still have been right.</p>

<h3>The two systems side by side</h3>
<table><tr><th></th><th>Court grid (Floor)</th><th>WSET SAT (Analyst)</th></tr>
<tr><td>Purpose</td><td>Deduce what the wine is</td><td>Describe the wine and judge its quality</td></tr>
<tr><td>Form</td><td>Written at Certified; spoken at Advanced and Master</td><td>Always written</td></tr>
<tr><td>Scales</td><td>Low to high, with plus and minus steps</td><td>Three steps at Level 2, five at Level 3</td></tr>
<tr><td>Ends with</td><td>Grape, country, region, quality level, vintage</td><td>Quality level with reasons, and readiness to drink</td></tr></table>
<p>The skills overlap almost entirely. A taster trained in one can learn the other's vocabulary in a week. The difference is in what each is for. A sommelier must identify and sell. A buyer or critic must assess and explain. Both begin with the same accurate description.</p>

<h3>Setting up a tasting</h3>
<p>Every instruction here controls a variable that would otherwise distort the result.</p>
<ul><li><b>White surface, daylight or neutral light.</b> Colored light changes apparent color, and color changes what you smell.</li>
<li><b>No fragrance, gum or coffee,</b> and taste at the same time of day. Late morning, before lunch, is when most people are sharpest.</li>
<li><b>The same glass and the same pour every time,</b> about 1.5 oz (45 ml) in a standard tasting glass. Depth of color means something only if the depth of wine is constant, and the shape of the glass changes how much aroma reaches the nose.</li>
<li><b>Order:</b> sparkling, then light whites, full whites, light reds, full reds, sweet, fortified. Dry before sweet and light before heavy. A sweet wine makes the next dry one taste sour, and a tannic one numbs the mouth for whatever follows.</li>
<li><b>Cover the bottles and number them.</b> Knowing even the price changes what you taste.</li>
<li><b>A spit cup, water, plain crackers.</b> Spit. A Certified exam is four wines, and a practice session can be twelve. Alcohol dulls judgment long before you feel it.</li>
<li><b>Say your notes aloud, in grid order, every time.</b> The Advanced and Master tasting exams are spoken, and saying the word is how a smell gets its label.</li>
<li><b>Write.</b> Notes you cannot reread teach you nothing.</li></ul>

<h3>Five habits that hold beginners back</h3>
<ol><li><b>Naming the grape first</b> and then finding evidence for it. This is the most damaging habit, for the reason given above.</li>
<li><b>Confusing ripe fruit with sweetness.</b> A wine can smell of ripe peaches and contain no sugar at all. Sweetness is judged on the tongue, not the nose.</li>
<li><b>Describing only fruit</b> and skipping earth, mineral and oak.</li>
<li><b>Sitting on "medium"</b> for every structural call. It feels safe and it carries no information. Decide which side of medium the wine is on.</li>
<li><b>Tasting without writing.</b></li></ol>

<h3>How to practice</h3>
<p>Skill comes from comparison. A single wine tasted alone gives you nothing to measure it against, and the memory fades. Two wines side by side that differ in one respect, a cool-climate and a warm-climate Chardonnay, an oaked and an unoaked one, a young and an old Rioja, teach that one difference permanently.</p>
<ul><li>Taste in pairs or flights built around a single question.</li>
<li>Taste the classics first. Exam wines are chosen to be typical, and a clear mental picture of twenty classic wines is worth more than a vague one of two hundred.</li>
<li>Taste with others and compare notes after writing, never before. Agreement on structure comes quickly. Agreement on aromas takes longer and matters less.</li>
<li>Go back to the same wine a week later. Recognition is the test of whether the memory took.</li></ul>
<p>The method is the same whether the wine is a simple one on a weeknight or an exam wine under a clock: look, smell, taste, and only then decide. Done often enough, it stops feeling like a procedure and becomes the way you notice.</p>
`,
floor:`<p>CMS rewards <b>speed and order</b>. At Certified you write a checkbox grid for 4 wines in 45 minutes, about 11 minutes each. At Advanced and Master you speak 6 wines in 25 minutes, about 4 minutes each. Every grid line is worth a point and nothing is deducted for a wrong answer, so never leave a line blank. If something is absent (no oak, no earth), you must say "no".</p>`,
analyst:`<p>WSET rewards <b>precision and justification</b>. The SAT uses calibrated scales (light, medium(-), medium, medium(+), pronounced) and asks you to judge quality with <b>BLIC</b>: Balance, Length, Intensity, Complexity. At Level 3 you do not have to name the wine at all.</p>`,
terms:[["Rim variation","Color difference between the core and edge of a red; a broad, bricking rim suggests age."],["Fruit condition","Tart, ripe, baked, jammy, dried. The best single clue to climate."],["Initial conclusion","Possible grapes, climate, possible countries and an age range, before committing."],["Vinous","CMS term for a nose that has lost primary fruit and shows age-derived character."],["Retronasal","Smelling through the back of the throat while wine is in the mouth."],["Orthonasal","Smelling through the nostrils."],["Staining","Color left in the tears of a red wine; a sign of thick skins and extract."],["Aroma family","A group of related smells (fruit, floral, spice, earth, mineral, oak) checked in a fixed order."]],
quiz:[
[1,"Which observation is the strongest clue to climate?","The condition of the fruit",["The width and color of the rim","The speed and thickness of the tears","The presence of a few bubbles of gas"],"Tart, ripe, baked or jammy fruit tracks how much heat the grapes saw; confirm it with alcohol and acidity."],
[1,"As a red wine ages, its hue generally moves:","From purple to ruby to garnet to brick",["From garnet to ruby to purple to black","From brick to garnet to ruby to purple","From ruby to purple and then to brown"],"Pigments polymerize and drop out; the wine browns, starting at the rim."],
[2,"On a CMS grid, how are wrong answers penalized?","They are not: each correct line earns a point",["Each wrong line costs one point","A wrong line cancels a correct one","Two wrong lines fail the whole wine"],"Always tick something on every line, including an explicit 'no' for absent elements."],
[2,"A red smells of ripe cherry but has high acid and very grippy tannin. Which is the better initial grape call?","Nebbiolo or Sangiovese",["Grenache or Zinfandel","Merlot or Malbec","Gamay or Dolcetto"],"Structure outranks aroma. High acid with high tannin points to the Italian pair."],
[1,"What does BLIC stand for in WSET quality assessment?","Balance, Length, Intensity, Complexity",["Body, Length, Intensity, Color","Balance, Liveliness, Intensity, Clarity","Body, Lees, Intensity, Complexity"],"Each factor is evidence for the quality call."],
[2,"Aroma that reaches the nose from inside the mouth is called:","Retronasal",["Orthonasal","Volatile","Tertiary"],"Most of what we call taste is retronasal smell."],
[2,"Why take several short sniffs rather than one long one?","The nose tires within seconds",["Long sniffs warm the wine","Alcohol burns the nostrils","It keeps the glass still"],"Smell adapts quickly; reset with water or your own sleeve."],
[2,"Color-stained tears on the glass suggest:","Thick skins and high extract",["A wine that is faulty","High acidity and low alcohol","Great age in the bottle"],"Typical of Syrah, Malbec and Petite Sirah."],
[2,"In a mixed tasting, which order is correct?","Light whites, full reds, then sweet",["Sweet first, then dry whites","Full reds, then light whites","Fortified first to wake the palate"],"Dry before sweet and light before heavy."],
[2,"An orange rim on a young, pale red most suggests:","Nebbiolo",["Malbec","Syrah","Zinfandel"],"Nebbiolo and Sangiovese show orange early; Malbec and Syrah have purple rims."],
[2,"A beginner's most damaging habit is:","Naming the grape first",["Spitting every wine","Writing notes","Smelling before tasting"],"Collect all the evidence in order, then conclude. Otherwise you only find what you expect."]
]});

L.push({id:"f2", unit:"F1", title:"Structure: Calibrating Your Palate", mins:14,
summary:"What sweetness, acidity, tannin, alcohol and body are physically, how each is felt, kitchen experiments to calibrate them, and how the elements disguise one another.",
body:`
<p>Aromas vary between bottles and between noses. Structure does not, which is why it is the backbone of deduction. Structure means the things you feel and taste, as opposed to smell: sweetness, acidity, tannin, alcohol and body. These are the bulk of what is dissolved in a wine, they are set mainly by the grape and the climate, and two tasters who disagree about whether a wine smells of plum or cherry will usually agree that it is high in acid. Calibrate each element once with household experiments and you will trust it in an exam room.</p>
<p>This chapter explains what each sensation is, physically, because that is what makes the calibration stick. It also explains how the elements disguise one another, which is where most tasting errors come from.</p>

<h3>What the mouth can sense</h3>
<p>The mouth has three separate systems, and wine uses all of them.</p>
<ul><li><b>Taste.</b> Receptors on the tongue and palate detect five things: sweet, sour, salty, bitter and umami. The old diagram that assigns sweet to the tip of the tongue and bitter to the back is wrong. Every taste can be sensed wherever there are taste buds, though the edges of the tongue are more sensitive than the middle.</li>
<li><b>Touch.</b> The mouth feels weight, viscosity, temperature, the prickle of gas and the roughness of astringency. Tannin is felt, not tasted.</li>
<li><b>Irritation.</b> Nerves that register pain and heat respond to alcohol, as they do to chili. The warmth of a strong wine is this system at work.</li></ul>
<p>Flavor, in the everyday sense, is these three combined with smell from the back of the nose. Structure is the part that remains if you hold your nose.</p>

<h3>Sweetness</h3>
<p><b>Residual sugar</b> (RS) is the grape sugar left unfermented. Most people sense it from about 4 to 10 grams per liter. Below that a wine tastes dry even though it is rarely at zero.</p>
<p>Sweetness is the element most often misjudged, in both directions, because other things imitate and conceal it.</p>
<ul><li><b>Acid masks it.</b> Sourness and sweetness suppress each other in the brain. A German Kabinett with 40 g/L can taste only off-dry, because its acidity is so high. Champagne labeled Brut may hold 10 grams and taste dry.</li>
<li><b>Fruit imitates it.</b> Ripe, fruity aromas are learned from sweet foods, and the brain supplies the sweetness it expects. This is the commonest error in tasting: calling a dry wine sweet because it smells of ripe peaches. Vanilla from oak does the same.</li>
<li><b>Alcohol imitates it.</b> Alcohol itself tastes faintly sweet, and a high-alcohol dry wine can seem to have sugar.</li></ul>
<p>The test is simple. Pinch your nose and taste. Real sugar is still there on the tongue. The sweetness that came from fruit or oak disappears.</p>
<p><b>Scales.</b> The Court uses: bone dry, dry, dry with slight RS, off-dry, medium-sweet, sweet, lusciously sweet. WSET Level 3 uses: dry, off-dry, medium-dry, medium-sweet, sweet, luscious.</p>
<p><b>Experiment:</b> dissolve 1, 2 and 4 teaspoons of sugar in separate glasses of water and taste them in order. Then add a squeeze of lemon to each and taste again. Notice how acid hides sugar: the sweetest glass now tastes like the middle one did.</p>

<h3>Acidity</h3>
<p>Acid is what makes wine taste fresh, and it is the element that most reliably separates cool climates from warm ones.</p>
<p>You taste it as sourness, but the most dependable sign is what happens next. <b>Acid makes your mouth water</b>, most noticeably along the sides of the tongue and under it, where the salivary glands empty. Saliva is slightly alkaline, and the mouth releases it to neutralize acid. The more acid, the stronger and longer the flow. So the measure is not how sour the wine tastes, which sugar and alcohol can disguise, but how much you salivate afterward.</p>
<p><b>Experiment:</b> take a sip, spit or swallow, tip your head forward with your mouth slightly open, and count how long the saliva keeps coming. A few seconds is low. A long, steady stream is high.</p>
<p>Grapes lose acid as they ripen, and lose it faster in heat. So cool climates and grapes such as Riesling, Chenin Blanc, Sauvignon Blanc, Nebbiolo and Sangiovese retain high acid. Warm climates and grapes such as Viognier, Gewürztraminer and Grenache run low.</p>
<p>Low-acid wines feel soft, broad and sometimes flat. High-acid wines feel sharp, lean and long, since the salivation carries the flavor on. Acidity also sharpens the perception of tannin, a point that matters in the section on how the elements fool each other.</p>

<h3>Tannin</h3>
<p><b>Tannins</b> are compounds from grape skins, seeds and stems, and from oak barrels. They are what make red wine feel <b>drying and gripping on the gums</b>, a sensation called astringency.</p>
<p>The mechanism is unusual and worth knowing, because it explains several things about how tannin behaves at the table. Saliva is slippery because it contains proteins that coat and lubricate the mouth. Tannins bind to those proteins and pull them out of solution. The lubricating film is stripped away, and the surfaces of the mouth rub against each other. What you feel is friction. Astringency is therefore a sensation of touch, not a taste, and it has consequences.</p>
<ul><li><b>It builds.</b> Each sip removes more of the protective film, and saliva takes time to replace it. A tannic wine feels more astringent on the third sip than the first, and the tenth red wine in a tasting feels harsher than it would alone. Water and a pause restore the mouth.</li>
<li><b>It lingers.</b> Bitterness peaks early and fades. Astringency rises slowly and is strongest after you have spat or swallowed.</li>
<li><b>Protein and fat disarm it.</b> Tannin that has bound to the protein in meat or cheese is not free to bind to your saliva. This is the whole basis of pairing tannic red wine with steak.</li>
<li><b>It softens with age.</b> Over years, tannins join into larger molecules that bind less readily, and eventually fall out as sediment. This is why an old wine that was once harsh feels smooth.</li>
<li><b>People differ.</b> Those who produce less saliva feel tannin more strongly and for longer.</li></ul>
<p>Judge both <b>volume</b>, from low to high, and <b>texture</b>: silky, soft, fine-grained, gritty, coarse or stalky. Ripe tannins feel fine and even. Unripe ones feel hard and green, and often come with bitterness. Cabernet Sauvignon, Nebbiolo, Tannat and young Syrah are high. Gamay, Pinot Noir and Grenache are lower.</p>
<p><b>Experiment:</b> steep black tea for 1, 3 and 10 minutes and taste each, without milk. Tea is rich in tannin, and steeping extracts more. <b>Ten minutes is Barolo.</b> Then add milk to the strongest cup and taste again: the milk protein takes up the tannin, and the astringency vanishes.</p>

<h3>Alcohol</h3>
<p>Alcohol does several things at once, which is why it is harder to judge than it sounds.</p>
<ul><li><b>Warmth.</b> High alcohol is felt mainly as <b>warmth at the back of the throat</b> and in the chest after swallowing. Alcohol triggers the same nerve receptor that responds to heat and to chili pepper, so the burn is a real signal of heat, not a taste.</li>
<li><b>Weight.</b> Alcohol is more viscous than water and is the main source of body in a dry wine.</li>
<li><b>Sweetness and bitterness.</b> At low levels alcohol tastes faintly sweet. At high levels it adds bitterness and burn. People vary in which they notice, partly by inheritance.</li></ul>
<table><tr><th>Level</th><th>Still wine</th><th>Examples</th></tr>
<tr><td>Low</td><td>Under 11%</td><td>Mosel Kabinett, Moscato d'Asti</td></tr>
<tr><td>Medium</td><td>11 to 13.9%</td><td>Most table wine</td></tr>
<tr><td>High</td><td>14% and above</td><td>Zinfandel, Châteauneuf-du-Pape, Amarone</td></tr></table>
<p>Alcohol comes from sugar, and sugar from ripeness, so warm climates give stronger wines. Alcohol is one of the two best clues to climate, along with the condition of the fruit.</p>
<p><b>How to judge it:</b> swallow a small sip, or breathe out through the nose after spitting, and attend to the throat. No warmth is low. A gentle glow is medium. Heat that spreads and lingers is high. Do not judge by the nose, where alcohol only prickles, and do not judge by the tears on the glass.</p>

<h3>Body</h3>
<p><b>Body</b> is the overall weight of the wine on the palate. Think skim milk, whole milk, cream.</p>
<p>It is the sum of everything dissolved in the wine, and two things dominate. Alcohol is the main contributor in dry wine. Sugar is the main one in sweet wine, where it thickens the liquid noticeably. Dissolved solids from the grape, which winemakers call extract, add a little, as do tannin in reds and compounds from lees aging in whites.</p>
<p>One common belief should be dropped. Glycerol, a by-product of fermentation with a syrupy feel in pure form, is often credited with giving wine its body and its legs. In experiments, adding glycerol at the levels found in wine makes no detectable difference to how thick the wine feels. Alcohol and sugar do the work.</p>
<p>Body usually tracks alcohol, so a wine that is full-bodied at low alcohol, or light at high alcohol, is telling you something: sugar in the first case, very high acidity in the second.</p>

<h3>Bitterness, texture and the finish</h3>
<p>Three more things belong to structure, and each is a clue.</p>
<p><b>Phenolic bitterness</b> is a light bitter grip at the end of some white wines, like grapefruit pith or almond skin. It comes from compounds in grape skins, and it marks Gewürztraminer, Pinot Gris, Viognier, Torrontés, Grüner Veltliner and any white made with skin contact. It is not tannin and it is not a fault. Sensitivity to bitterness varies widely from person to person, for genetic reasons, so do not be surprised if a tasting partner finds it obvious and you do not, or the reverse.</p>
<p><b>Texture</b> is how the wine feels apart from weight: oily (Gewürztraminer, Viognier), waxy (Sémillon, Chenin), creamy (from aging on yeast sediment and from the bacterial conversion that softens acid), chalky or grippy (young Nebbiolo), prickly (a trace of carbon dioxide in young Riesling or Vinho Verde).</p>
<p><b>Finish</b>, or length, is how long the pleasant flavors last after you swallow or spit. Count the seconds: under about five is short, five to ten is medium, longer is long. <b>A long finish is the most reliable sign of quality</b>, because it cannot be faked by ripeness or oak. It depends on the concentration of flavor in the grapes, which comes from low yields, good sites and old vines, things that cost money and cannot be added in the cellar. Watch that what lingers is flavor. A finish of alcohol burn or bitterness is long in the wrong way.</p>

<h3>How the elements fool each other</h3>
<p>The elements of structure are not perceived independently. Each changes how the others register, and a taster who knows the interactions can correct for them.</p>
<table><tr><th>What you taste</th><th>What may really be happening</th></tr>
<tr><td>"It's sweet"</td><td>Often ripe fruit, vanilla from oak or high alcohol in a dry wine. Pinch your nose: real sugar is still there on the tongue; fruit is not.</td></tr>
<tr><td>"It's dry"</td><td>High acid can hide 10 to 40 g/L of sugar, as in Champagne Brut or Mosel Kabinett.</td></tr>
<tr><td>"It's very tannic"</td><td>High acid makes tannin feel harder; so does serving the wine cold.</td></tr>
<tr><td>"It's full-bodied"</td><td>Sugar and alcohol both add weight. A sweet wine at 8% can feel fuller than a dry one at 12%.</td></tr>
<tr><td>"It's soft"</td><td>Low acid, a little sugar or ripe tannin: check which before you conclude "warm climate".</td></tr></table>
<p>The rules behind the table are few.</p>
<ul><li><b>Sweetness and acidity cancel.</b> Each makes the other seem less. Winemakers use this constantly: a little sugar rounds a sharp wine, and high acid keeps a sweet wine from cloying.</li>
<li><b>Sweetness softens tannin and bitterness.</b> This is why many inexpensive reds carry a few grams of sugar.</li>
<li><b>Acidity hardens tannin.</b> A wine high in both, such as young Barolo, feels more severe than its tannin alone would explain.</li>
<li><b>Alcohol softens the feel of tannin and adds bitterness and sweetness.</b></li>
<li><b>Temperature shifts everything.</b> Cold emphasizes acid, tannin and bitterness and mutes sweetness and aroma. Warmth emphasizes alcohol and sweetness. This is why reds are not served cold, why sweet wines are, and why an exam wine should be judged at the temperature it arrives at and with that in mind.</li></ul>
<p><b>Balance</b> is the state in which these interactions leave nothing sticking out. It is not the same as everything being moderate. A Mosel Riesling with very high acid and substantial sugar is balanced. So is a Port with high alcohol, high sugar and high tannin. A wine is unbalanced when one element has nothing to answer it.</p>

<h3>Between medium and high</h3>
<p>Both tasting systems ask you to place each element on a scale, and beginners find the middle of the scale hard. Three habits help.</p>
<ul><li><b>Decide the half first.</b> Before choosing a step, ask only whether the wine is above or below the middle. For acid: did my mouth water more or less than it does for an ordinary glass of white wine? That question is easy, and it eliminates half the scale.</li>
<li><b>Use anchors.</b> A scale means something only relative to fixed points. The calibration set at the end of this chapter gives you the ends. A wine is then "nearer the Chablis" or "nearer the Gewurztraminer."</li>
<li><b>Commit.</b> "Medium" for everything is the same as saying nothing. Examiners mark each structural call within a tolerance, so a confident "medium-plus" that should have been "high" still scores, while a row of hedged mediums suggests the taster did not look.</li></ul>
<p>The steps themselves are finer than they need to be for deduction. What separates one grape from another is nearly always a difference of half the scale: high acid against low, pale against opaque, grippy against soft. Get the half right and the fine steps follow with practice.</p>

<h3>The numbers behind the words</h3>
<table><tr><th>Element</th><th>Useful benchmarks</th></tr>
<tr><td>Sweetness</td><td>The EU calls a still wine dry up to 4 g/L (up to 9 if the acid is high). Off-dry runs to about 12, medium to about 45, sweet above 45. Sauternes holds 120 to 150; Pedro Ximénez over 400.</td></tr>
<tr><td>Acidity</td><td>Total acidity of about 5 to 9 g/L; pH from about 2.9 (Champagne base, Mosel) to 3.9 (ripe warm-climate reds). Lower pH tastes sharper.</td></tr>
<tr><td>Alcohol (WSET, still)</td><td>Low under 11%; medium 11 to 13.9%; high 14% and above.</td></tr>
<tr><td>Alcohol (WSET, fortified)</td><td>Low 15 to 16.4% (Fino); medium 16.5 to 18.4%; high 18.5% and above (Port).</td></tr></table>
<p>The European rule on dryness is itself an admission of how sweetness and acid interact: a wine with up to 9 grams of sugar may be labeled dry provided its acidity is high enough to hide it.</p>

<h3>How structure becomes a clue</h3>
<p>Each element narrows the field, and combinations narrow it fast. The reasoning in each case comes from the grape and the climate.</p>
<ul><li><b>High acid + low alcohol + residual sugar in a white: German Riesling or Vouvray.</b> Low alcohol with sugar means the fermentation stopped early. High acid means a cool place. Few regions combine the two.</li>
<li><b>Low acid + high alcohol + oily texture + bitter finish: Gewürztraminer or Viognier.</b> These grapes lose acid quickly and need to be very ripe to develop their perfume. The bitterness comes from their skins.</li>
<li><b>Pale red + high acid + high tannin: Nebbiolo.</b> Pale color with heavy tannin is rare, since both come from the skin. Nebbiolo has thin pigment and thick tannin.</li>
<li><b>Pale red + high alcohol + low acid + soft tannin: Grenache.</b> A thin-skinned grape that needs heat and ripens to high sugar.</li>
<li><b>Deep red + high tannin + medium-plus acid + green note: Cabernet Sauvignon or Cabernet Franc.</b> Small, thick-skinned berries give color and tannin, and the family carries a green-pepper compound.</li></ul>
<p>Notice that the short list is produced by structure alone, before a single aroma is considered. This is the reason for calibrating: it lets structure do the first and most reliable sorting.</p>

<h3>Three wines read by structure alone</h3>
<p>To see how far structure goes without any aroma, take three red wines described only by what the mouth and eye report.</p>
<table><tr><th></th><th>Wine A</th><th>Wine B</th><th>Wine C</th></tr>
<tr><td>Color</td><td>Pale ruby, see-through</td><td>Deep purple, opaque</td><td>Pale garnet, orange rim</td></tr>
<tr><td>Sweetness</td><td>Dry</td><td>Dry, but seems rich</td><td>Dry</td></tr>
<tr><td>Acid</td><td>High</td><td>Medium-minus</td><td>High</td></tr>
<tr><td>Tannin</td><td>Low, silky</td><td>Medium-plus, ripe and smooth</td><td>High, firm and drying</td></tr>
<tr><td>Alcohol</td><td>Medium, 12.5 to 13%</td><td>High, 14.5 to 15%</td><td>High, about 14%</td></tr>
<tr><td>Body</td><td>Light</td><td>Full</td><td>Medium-plus</td></tr></table>
<ul><li><b>Wine A</b> is pale and low in tannin, so a thin-skinned grape. High acid and moderate alcohol mean a cool climate. The short list is Pinot Noir and Gamay, from somewhere like Burgundy, Beaujolais, Oregon or Germany.</li>
<li><b>Wine B</b> is opaque, so a thick-skinned grape. Low acid and high alcohol mean a warm climate and very ripe fruit. Smooth tannin fits ripeness. The short list is Malbec, Shiraz, Zinfandel or a warm-climate Cabernet, from Argentina, Australia or California.</li>
<li><b>Wine C</b> is the odd one: pale, yet heavily tannic, with an orange rim, high acid and high alcohol together. Pale color with heavy tannin is almost a signature. The answer is Nebbiolo, and so Barolo or Barbaresco.</li></ul>
<p>In each case the aromas, when you come to them, will choose within a short list that structure has already drawn up. A taster who smells cherry in all three and stops there has nothing to separate them. A taster who measured the structure first already knows they are three different kinds of wine.</p>

<h3>A six-bottle calibration set</h3>
<p>Buy these once and taste them side by side. Each pins down one end of a scale, so that "high" and "low" become things you have felt.</p>
<table><tr><th>Wine</th><th>What it calibrates</th></tr>
<tr><td>Mosel Riesling Kabinett</td><td>Low alcohol, high acid, real sugar</td></tr>
<tr><td>Muscadet or Chablis</td><td>High acid, bone dry, light body</td></tr>
<tr><td>Alsace Gewurztraminer</td><td>Low acid, high alcohol, oily texture, bitter finish</td></tr>
<tr><td>Beaujolais</td><td>Low tannin, high acid, light body</td></tr>
<tr><td>Barolo or Madiran</td><td>High tannin and high acid together</td></tr>
<tr><td>Zinfandel or Amarone</td><td>High alcohol, full body, soft acid</td></tr></table>
<p>Taste them in that order and do the experiments as you go: count the saliva after the Muscadet and after the Gewurztraminer, feel the throat after the Kabinett and after the Zinfandel, compare the gums after the Beaujolais and the Barolo. Then taste the Riesling with your nose pinched and find the sugar. An hour with these six bottles fixes the scales more firmly than months of tasting wines one at a time.</p>
`,
floor:`<p>On the 2024 CMS Advanced/Master format, acid, alcohol and body use five-step scales. Whites get a line for <b>phenolic bitterness</b> (yes/no). Reds get tannin volume <i>and</i> texture. A <b>texture</b> line (lean, crisp, creamy, waxy, oily) helps separate Chablis from Meursault and Pinot Grigio from Gewürztraminer.</p>`,
analyst:`<p>WSET Level 3 scales: acidity and tannin run low, medium(-), medium, medium(+), high. Alcohol is low/medium/high (under 11%, 11-13.9%, 14%+ for still wine). Body is light to full on five steps. Fortified wines have their own alcohol scale.</p>`,
terms:[["Residual sugar (RS)","Unfermented grape sugar remaining in the finished wine, measured in g/L."],["Phenolic bitterness","A bitter, grippy finish in whites from skin contact or certain grapes (Gewürztraminer, Pinot Grigio, Torrontés)."],["Body","The perceived weight of a wine, from alcohol, sugar, glycerol and extract."],["Finish","How long pleasant flavors last after swallowing; the best single sign of quality."],["Texture","How a wine feels apart from weight: oily, waxy, creamy, chalky, prickly."],["pH","Measure of acid strength; wine runs from about 2.9 to 3.9, and lower tastes sharper."]],
quiz:[
[1,"Which structural element is felt as drying and gripping on the gums?","Tannin",["Acidity","Alcohol","Residual sugar"],"Tannins bind with saliva proteins, removing lubrication."],
[1,"What makes a sweet wine taste less sweet than its sugar level suggests?","High acidity",["High tannin","Low alcohol","New oak"],"Acid balances sugar; this is why Mosel Riesling can carry 40+ g/L and taste off-dry."],
[2,"A white wine with low acid, high alcohol, oily texture and a bitter finish most likely is:","Gewürztraminer",["Riesling","Sauvignon Blanc","Albariño"],"This is the classic Gewürztraminer (or Viognier) structure."],
[2,"On the WSET Level 3 SAT, what alcohol level is classed as 'high' for still wine?","14% abv and above",["12% abv and above","13% abv and above","15% abv and above"],"Low is under 11%, medium 11-13.9%, high 14%+."],
[1,"Steeping black tea for 10 minutes is a classic way to calibrate:","High tannin",["High acid","High alcohol","Sweetness"],"Over-steeped tea is rich in tannins, similar to young Nebbiolo or Cabernet."],
[2,"Which sensation shows a wine's acidity?","Mouth-watering along the sides of the tongue",["Drying on the gums","Warmth at the back of the throat","Weight in the middle of the mouth"],"Drying is tannin, warmth is alcohol and weight is body."],
[2,"High alcohol is felt mainly as:","Warmth at the back of the throat",["Drying on the gums","Mouth-watering","A prickle on the tongue"],"Alcohol also adds weight and a hint of sweetness; above about 14% it can burn."],
[2,"A light bitter grip at the end of a Gewürztraminer or Pinot Gris is called:","Phenolic bitterness",["Tannin","Volatile acidity","Reduction"],"It comes from the skins of some white grapes and is a clue, not a fault."],
[2,"Which is the most reliable sign of quality on the palate?","A long finish",["Deep color","High alcohol","New oak flavor"],"Ripeness and oak can be bought. Length cannot."],
[3,"On the WSET scale, a fortified wine is 'high' in alcohol at:","18.5% and above",["15% and above","16.5% and above","22% and above"],"Fortified: low 15 to 16.4%, medium 16.5 to 18.4%, high 18.5% and above."],
[2,"A dry wine that seems sweet most often owes it to:","Ripe fruit, oak or alcohol",["Hidden residual sugar","High acidity","High tannin"],"Pinch your nose: fruit and vanilla vanish, real sugar stays on the tongue."]
]});

L.push({id:"f3", unit:"F1", title:"Faults and Flaws", mins:12,
summary:"The cause behind each fault, from cork taint to smoke taint, which tells you whether air will help and whether the next bottle will be different, and how to handle a returned bottle.",
body:`
<p>Knowing faults is a service skill as much as a tasting skill. A guest sends back a bottle, and you need to know within a few seconds whether the wine is flawed or simply not to their taste, and how to handle both gracefully. That takes more than a list of smells. Each fault has a cause, and the cause tells you where it came from, whether the next bottle will have it too, and whether air will help. This chapter gives the cause for each. It assumes nothing from later chapters, so some mechanisms are stated briefly here and explained fully where they belong.</p>

<h3>A fault, a taint and a flaw</h3>
<p>Three words are used loosely and are worth separating.</p>
<ul><li>A <b>taint</b> comes from outside the wine: a moldy cork, smoke, a contaminated cellar.</li>
<li>A <b>fault</b> arises in the wine itself through something going wrong in the making or keeping: oxidation, bacterial spoilage.</li>
<li>A <b>flaw</b> is a lesser departure from what the wine should be, such as a touch too much oak or alcohol. It is a matter of judgment, not a defect.</li></ul>
<p>The distinction is practical. A taint from a cork affects one bottle, and the next from the same case will probably be fine. A fault from the winery usually affects every bottle of that wine, and opening another achieves nothing.</p>
<p>Most of these compounds are detectable in tiny amounts. Several are measured in nanograms per liter, parts per trillion. And people vary a great deal in sensitivity: for almost every fault below, some tasters are acutely sensitive and some cannot detect it at all. A guest who finds a wine corked when you do not may simply have a better nose for it.</p>

<h3>The main faults</h3>
<table><tr><th>Fault</th><th>Smells like</th><th>Cause</th></tr>
<tr><td>Cork taint (TCA)</td><td>Wet cardboard, damp basement, muted fruit</td><td>2,4,6-trichloroanisole, usually from cork. Detectable at parts per trillion.</td></tr>
<tr><td>Oxidation</td><td>Bruised apple, nutty, flat; browning color</td><td>Too much oxygen. Deliberate in Sherry and Tawny Port, a fault elsewhere.</td></tr>
<tr><td>Reduction</td><td>Rotten egg, struck match, cabbage, rubber</td><td>Sulfur compounds from too little oxygen. Mild struck-match reduction is a deliberate style in some white Burgundy.</td></tr>
<tr><td>Volatile acidity (VA)</td><td>Vinegar, nail-polish remover</td><td>Acetic acid bacteria and ethyl acetate. A little adds lift (Amarone, some Lebanon reds).</td></tr>
<tr><td>Brettanomyces</td><td>Barnyard, band-aid, sweaty saddle, smoked meat</td><td>Spoilage yeast in barrels. Debated: some love it in old Rhône.</td></tr>
<tr><td>Heat damage / out of condition</td><td>Cooked, stewed fruit, flat; pushed cork, seepage</td><td>Storage above about 80°F (27°C).</td></tr>
<tr><td>Excess SO₂</td><td>Burnt match, prickly nose</td><td>Heavy sulfiting; often blows off with air.</td></tr></table>

<h3>Cork taint</h3>
<p>Cork taint is the fault a sommelier meets most often and must recognize without hesitation. A wine that smells of <b>wet cardboard</b>, damp basement or moldy newspaper, <b>with muted fruit</b>, is corked.</p>
<p>The compound is TCA. It forms when molds that live in cork bark, or in wood, meet chlorine-containing chemicals, once common in pesticides, wood preservatives and the bleach used to clean corks. The molds convert these into TCA as a way of detoxifying them. It then sits in the cork and leaches into the wine.</p>
<ul><li><b>It is extraordinarily potent.</b> Most people detect it at one to three parts per trillion, and some at less.</li>
<li><b>It does two things.</b> At higher levels it smells musty. At lower levels, below the point where it can be smelled as itself, it suppresses the sense of smell, so the wine seems flat and stripped of fruit without smelling wrong. This is the commonest form and the hardest to call. The clue is a wine that should be expressive and is strangely mute.</li>
<li><b>It gets worse with air.</b> A faint case becomes obvious after ten minutes in the glass. If you are unsure, wait and smell again.</li>
<li><b>It is harmless</b> to drink, and it has nothing to do with bits of cork floating in the glass, which mean only that the cork crumbled.</li>
<li><b>The cork itself tells you little.</b> Smelling it is a poor test. Smell the wine.</li></ul>
<p>Surveys around 2000 found 5 to 8% of cork-sealed bottles affected. Cleaner processing and testing have brought that down to perhaps 1 to 3%. Screwcaps and treated technical corks avoid it.</p>
<p>Cork is not the only source. A related compound, TBA, forms from flame retardants and preservatives used on timber, and can contaminate a whole cellar: its barrels, hoses and stored bottles. Wineries have had to rebuild because of it. This is why a wine under screwcap can occasionally smell "corked," and why in that case every bottle will be the same.</p>

<h3>Oxidation</h3>
<p>An oxidized wine has had too much contact with air. A white turns deep gold and then brown. A red loses its purple and turns brick and then brown at the rim. The fresh fruit goes, and in its place come bruised apple, nuts, dried-out fruit and a flat, dull taste.</p>
<p>The bruised-apple smell is acetaldehyde, formed when oxygen converts a little of the wine's alcohol. The color change comes from the wine's phenolic compounds reacting to form brown pigments, the same chemistry that browns a cut apple. Sulfur dioxide and the wine's own tannins hold both back for a time.</p>
<p>The causes are a failed closure, a dried-out cork from a bottle stored upright or in dry air, age beyond the wine's span, or poor handling at the winery. A bottle open too long behind a bar is the everyday version.</p>
<p>Oxidation is a fault only when unintended. Oloroso Sherry, Tawny Port, Madeira, Vin Jaune and Rancio wines are deliberately oxidized, and their nutty character is the point. The test is whether the wine was meant to taste this way.</p>
<p><b>Premature oxidation</b> is the special case of a young white, usually white Burgundy, that is deep gold, flat and sherry-like years before it should be. It was notorious in wines from about 1995 to 2005 and affected bottles unpredictably, so that one in a case might be ruined and the rest fine. The suspected causes are gentler pressing, heavy lees stirring, lower sulfur dioxide and inconsistent corks.</p>

<h3>Reduction</h3>
<p>Reduction is the opposite problem: sulfur compounds that build up when a wine has too little oxygen. The term covers a family of smells of rising unpleasantness.</p>
<table><tr><th>Compound</th><th>Smell</th><th>Notes</th></tr>
<tr><td>Hydrogen sulfide</td><td>Rotten egg, drains</td><td>Made by yeast short of nitrogen. Volatile: often blows off with air</td></tr>
<tr><td>Mercaptans</td><td>Onion, garlic, rubber, cabbage</td><td>Formed from hydrogen sulfide left untreated. Harder to shift</td></tr>
<tr><td>Disulfides</td><td>Burnt rubber, cooked cabbage</td><td>Formed from mercaptans. Do not respond to air</td></tr>
<tr><td>Dimethyl sulfide</td><td>Canned corn, cooked vegetables; truffle and blackcurrant at low levels</td><td>Develops with bottle age; part of the bouquet of old wine in small amounts</td></tr></table>
<p>At a low level, reduction gives a smell of <b>struck match</b> or gunflint, which is prized in some white Burgundy and Chardonnay made in that style. At a higher level, as <b>rotten egg</b>, cabbage or rubber, it is a fault.</p>
<p>Reduction is common under screwcap, which admits very little oxygen, and in wines kept long on their lees. It is the one fault a sommelier can sometimes fix at the table. Pour the wine into a decanter and swirl. Simple hydrogen sulfide escapes within minutes. An old trick is to drop a clean copper coin into the glass: copper binds these compounds, and if the smell disappears the diagnosis is confirmed. If decanting does nothing, the heavier compounds are responsible and the wine will not recover.</p>

<h3>Volatile acidity</h3>
<p>All wine contains a little acetic acid, the acid of vinegar, made by yeast during fermentation. Volatile acidity becomes a fault when bacteria add to it. Acetic bacteria need two things, alcohol and air, so the cause is nearly always a wine left exposed: a barrel not topped up, a tank with a headspace, damaged grapes, or a slow, warm fermentation.</p>
<p>Two compounds are involved, and they smell different. <b>Acetic acid</b> smells of vinegar and gives a sour, sharp finish. <b>Ethyl acetate</b>, which forms alongside it, smells of nail-polish remover or glue, and is detectable at much lower levels. A wine can show one more than the other.</p>
<p>The law sets limits. In Europe they are about 1.1 grams per liter for white and rosé wines and 1.2 for red. In the United States they are 1.2 for white and 1.4 for red. Most wines hold 0.3 to 0.6. Sweet wines from rotten or frozen grapes are allowed more, because the yeast in them, working under stress, produce it unavoidably.</p>
<p>Below the level of a fault, volatile acidity lifts the smell of a wine and can make it seem fresher and more complex. <b>A trace in Amarone is part of the style, unless it dominates</b>, and the same is true of old Barolo, traditional Rioja, some Lebanese reds and many old vintages of great wines made before modern hygiene. It does not improve with air and does not fade.</p>

<h3>Brettanomyces</h3>
<p>"Brett" is a yeast that lives in wineries, above all in used barrels, and can grow in finished wine on almost nothing. It converts compounds from grape skins into others with strong smells: <b>barnyard and band-aid</b> from one, smoky and spicy clove from another, sweaty or cheesy from a third. Which dominates depends on the strain and the grape, so Brett can show as medicinal in one wine and as smoked meat or leather in another.</p>
<p>It favors red wines, low acidity, low sulfur dioxide and warm cellars. It often comes with a drying, metallic finish and a loss of fruit.</p>
<p>Brett is the most argued-over fault in wine. In small amounts some tasters find it adds a savory, leathery complexity, and it was long part of the character of many traditional reds of the Rhône, Bordeaux and Italy, where it was sometimes mistaken for the taste of the place. Others reject it at any level. The modern consensus is that a wine dominated by it, where every wine from that cellar smells the same and the fruit is gone, is faulty. It affects the whole batch, though bottles can vary, since the yeast may go on working in some and not others.</p>

<h3>Heat damage</h3>
<p>Wine is perishable, and heat is what perishes it. Chemical reactions run roughly twice as fast for every 18°F (10°C) rise, so a week in a hot truck ages a wine by months, and unevenly, without the slow development that makes aging worthwhile. Storage above about <b>80°F (27°C)</b> does lasting harm.</p>
<p>A heat-damaged wine tastes <b>cooked</b>: stewed, jammy fruit, a flat or caramelized note, no freshness. Wine expands as it warms, so the physical signs are often visible before the bottle is opened: a cork pushed up above the lip of the bottle, sticky seepage under the capsule, a low fill. The trade word for such wine is "maderized," after Madeira, which is heated on purpose. A wine can also be "out of condition" simply from age or poor storage, tired without being cooked.</p>
<p>Most heat damage happens in shipping and in shops, not at the winery. It is the reason serious importers ship in refrigerated containers, and the reason to be wary of bottles displayed in a sunny window or near a heater.</p>

<h3>Excess sulfur dioxide</h3>
<p>Sulfur dioxide is added to nearly all wine as a preservative. Too much free sulfur dioxide gives a sharp, <b>burnt-match</b> smell that prickles the nose and can make sensitive people sneeze. It is commonest in young white wines and sweet wines, which need the most, and in wines bottled recently. It is a different smell from the struck-match note of reduction, sharper and more irritating, though the two are easily confused. It usually blows off with air and fades with time in bottle.</p>

<h3>The faults that catch out good tasters</h3>
<table><tr><th>Fault</th><th>How it shows</th><th>What is going on</th></tr>
<tr><td>Light strike</td><td>Cabbage, wet wool, struck match in a pale wine from a clear bottle</td><td>Ultraviolet light reacts with riboflavin and sulfur amino acids. Minutes in bright sun can do it to rosé or Champagne.</td></tr>
<tr><td>Mousiness</td><td>Nothing on the nose; a stale, cracker or mouse-cage taste seconds after swallowing</td><td>Compounds from lactic bacteria or Brettanomyces in low-sulfite, high-pH wines. Not everyone can perceive it.</td></tr>
<tr><td>Smoke taint</td><td>Ash, campfire, burnt rubber, a drying finish</td><td>Volatile phenols absorbed by grapes during wildfires, bound to sugars and released later.</td></tr>
<tr><td>Premature oxidation</td><td>A young white that is deep gold, flat and sherry-like</td><td>Too little protection from oxygen; notorious in white Burgundy of about 1995 to 2005.</td></tr>
<tr><td>Refermentation</td><td>Fizz and haze in a wine meant to be still</td><td>Yeast or bacteria active in the bottle, often with leftover sugar.</td></tr>
<tr><td>Geosmin</td><td>Beetroot, damp earth</td><td>Mould on damaged grapes.</td></tr></table>
<p><b>Light strike.</b> Wine contains a little vitamin B2, which absorbs ultraviolet and blue light and then attacks sulfur-containing amino acids, releasing compounds that smell of <b>cabbage and wet wool</b>. Clear glass gives no protection, and pale wines have none of their own. In tests, sparkling wine in clear glass under shop lighting was spoiled in a few hours, and direct sun can do it within an hour. It is the commonest fault in rosé, and it happens after the wine has left the winery. Take stock from the box, not the display.</p>
<p><b>Mousiness</b> is the fault most associated with wines made without sulfur dioxide. Its compounds are not volatile at the acidity of wine, so there is nothing to smell. In the mouth, saliva neutralizes the acid and releases them, and a taste of stale crackers or a mouse cage appears on the finish <b>some seconds after swallowing</b>, building with each sip. A sizable minority of people cannot perceive it. It can appear and disappear as an opened bottle takes up air. Always taste, and wait a moment, before pouring such a wine for a table.</p>
<p><b>Smoke taint</b> has become a major problem as wildfires have grown more frequent, in Australia from 2003 and in California, Oregon and Washington in several years since 2008, most severely in 2020. Smoke carries compounds from burning wood that pass through the grape skin. Inside, the grape attaches each to a sugar, which makes it odorless. Juice from smoke-exposed grapes can therefore smell clean. The compounds are freed again during fermentation, during aging, and, most strangely, in the drinker's mouth, where enzymes in saliva split them. The result is a wine that may smell only faintly smoky and then leaves a lingering taste of <b>ash</b> or a cold ashtray. Red wines suffer most, because they are fermented with the skins. It cannot be washed off the grapes, it can worsen in bottle, and it is so potent that blending a tainted wine away is rarely possible. Many producers in bad years simply do not release a wine.</p>
<p><b>Refermentation.</b> A still wine that is fizzy and cloudy, perhaps with a pushed cork, has started fermenting again in the bottle. Yeast found leftover sugar, or bacteria found malic acid. It is most likely in unfiltered wines and in sweet wines bottled without enough protection. Do not confuse it with the faint prickle of dissolved carbon dioxide left deliberately in many young whites, such as Muscadet and Vinho Verde, to keep them fresh.</p>
<p><b>Geosmin</b> is the compound that gives beetroot and freshly turned soil their smell. In wine it comes from molds growing on rotten or damaged grapes, and it smells of <b>beetroot and damp earth</b>. It marks a wet harvest and poor sorting, and affects the whole batch.</p>

<h3>Not faults</h3>
<ul><li><b>Tartrate crystals</b>, sometimes called wine diamonds, are harmless potassium bitartrate, the same substance as cream of tartar. Clear or white in white wine and stained red in red, they form when a wine is chilled. They are a sign that the wine was not heavily processed.</li>
<li><b>Sediment</b> in an old red is normal. It is color and tannin that have joined into particles too large to stay dissolved, and it calls for decanting.</li>
<li><b>Petrol in aged Riesling</b> is a varietal character, prized by many.</li>
<li><b>Cloudiness</b> in a wine sold as unfiltered is intended.</li>
<li><b>A crumbled cork</b> or cork fragments in the glass are a nuisance and nothing more.</li>
<li><b>A wine that is simply closed.</b> Young, tannic or recently bottled wines can be mute for a time and open with air. A closed wine has little smell and nothing wrong with what smell there is. A lightly corked wine is also mute, but usually has a faint mustiness and a short, stripped finish.</li></ul>

<h3>Fault or style?</h3>
<p>Many faults are a matter of degree. A whiff of struck match in white Burgundy, a little volatile acidity in Amarone, a trace of Brett in old Rhône and the bruised-apple tang of Fino are all prized by some drinkers. The professional test is whether the character dominates the wine and hides the fruit. If it does, call it a fault. If a guest simply dislikes a sound wine, replace it anyway and say nothing about who was right.</p>
<p>Three questions sort most cases.</p>
<ol><li><b>Is it intended?</b> Oxidation in Sherry is. Oxidation in a two-year-old Sancerre is not.</li>
<li><b>Does it dominate?</b> If it is the first and last thing you notice, it is a fault whatever its origin.</li>
<li><b>Will another bottle be different?</b> Yes for cork taint, light strike, heat damage to a single bottle and random oxidation. No for Brett, volatile acidity, reduction, mousiness, smoke taint and geosmin, which were in the wine when it was bottled.</li></ol>
<p>The third question decides what to do next. If another bottle will be different, open one. If it will not, offer a different wine.</p>

<h3>Handling a returned bottle</h3>
<p>Smell it yourself, discreetly, away from the table. If it is faulty, apologize, replace it, and do not argue. If it is sound but the guest dislikes it, most restaurants still replace it and pour the bottle by the glass. Either way, the guest should never feel foolish.</p>

<h3>At the table, step by step</h3>
<ol><li>Thank the guest for telling you and take the glass and bottle from the table.</li>
<li>Smell and taste it away from the guests. Cork taint often grows worse with air, so trust a second sniff. For a suspected mousy wine, taste and wait.</li>
<li><b>Faulty:</b> apologize, bring a fresh bottle with a clean glass, and let the host taste again. If the fault is one that affects the whole batch, suggest a different wine instead. Keep the bad bottle, with its cork, for your supplier, who will normally credit it.</li>
<li><b>Sound:</b> offer a different wine, and pour the returned bottle by the glass.</li></ol>
<p>The best protection is to catch the fault first. Smell every cork-sealed bottle as you open it, before pouring the taste. A sommelier who finds a corked bottle and replaces it before the guest has noticed has done the job perfectly, and the guest's confidence in the rest of the list goes up.</p>
`,
floor:`<p>The CMS Advanced/Master grid lists minor faults on the nose: barnyard, nail-polish remover, caramel, nuts, dried fruit, struck match, balsamic. Note them only if present. They can be clues: struck match points to reductive Chardonnay; barnyard to old-school Rhône or Bordeaux.</p>`,
analyst:`<p>WSET Level 3 asks for the nose's condition as <b>clean or unclean</b>, and Learning Outcome 5 lists cork taint, oxidation, reduction, VA, Brett, out-of-condition and high SO₂. The CWE (SWE) has a separate faults exam where you must identify at least six.</p>`,
terms:[["TCA","2,4,6-trichloroanisole; the compound behind cork taint (wet cardboard)."],["Brettanomyces","Spoilage yeast giving barnyard, band-aid or smoky aromas."],["Volatile acidity","Acetic acid and ethyl acetate; vinegar or nail-polish remover."],["Tartrates","Harmless potassium bitartrate crystals."]],
quiz:[
[1,"A wine smells of wet cardboard and has muted fruit. The most likely fault is:","Cork taint (TCA)",["Brettanomyces","Volatile acidity","Reduction"],"TCA flattens fruit and smells of damp cardboard or basement."],
[1,"Barnyard and band-aid aromas point to:","Brettanomyces",["Oxidation","TCA","Heat damage"],"Brett is a spoilage yeast typically living in old barrels."],
[2,"Which aroma suggests reduction?","Struck match or rotten egg",["Nail-polish remover","Bruised apple","Wet cardboard"],"Reductive sulfur compounds form under low oxygen."],
[1,"Crystals at the bottom of a white wine bottle are usually:","Harmless tartrates",["A sign of oxidation","Mold","Cork taint"],"Potassium bitartrate drops out in the cold; it is not a fault."],
[2,"A guest returns a sound bottle because they don't like it. Best standard practice?","Replace it graciously, without argument",["Explain politely why the wine is correct","Decline, since the bottle is not faulty","Replace it but add a corkage charge"],"Hospitality first: replace it without debate. Many restaurants then pour the returned bottle by the glass."],
[2,"A pale rosé in a clear bottle smells of cabbage and wet wool after an hour in the sun. The fault is:","Light strike",["Cork taint","Volatile acidity","Brettanomyces"],"Ultraviolet light forms sulfur compounds; clear glass gives no protection."],
[3,"Which fault is tasted on the finish but often cannot be smelled?","Mousiness",["Cork taint","Reduction","Volatile acidity"],"It appears seconds after swallowing, mostly in low-sulfite, high-pH wines."],
[2,"A sommelier keeps a corked bottle because:","The supplier will normally credit it",["It can be poured by the glass","Air will cure it overnight","The cork can be reused"],"Corked wine can't be served. Returned but sound bottles are the ones poured by the glass."],
[2,"A trace of volatile acidity in Amarone is best described as:","Part of the style, unless it dominates",["A fault at any level, always","A sure sign of cork taint","Proof of heat damage in transit"],"Many faults are a matter of degree; the test is whether they hide the fruit."]
]});

// ---------- F2 VINEYARD ----------
L.push({id:"f4", unit:"F2", title:"The Vine and Its Year", mins:13,
summary:"The vine wants to climb a tree and be eaten by a bird. A year in the vineyard, told as what the plant wants and what we do instead: pruning, frost, flowering, ripening, and why no two grapes keep the same time.",
body:` 
<p>The vine has no interest in wine. It's worth getting that straight at the start. It has plans of its own, and they're quite old ones, a good deal older than we are. It wants to climb a tree, get its head into the sun, and have a bird eat its fruit and fly off with the seeds. Everything that goes on in a vineyard, all year, is somebody standing in the way of that.</p>
<p>They've been at it together for eleven thousand years, the plant and the person, and neither has really persuaded the other. It works as some marriages do. You could go through it month by month, but it makes more sense to take what the vine wants, one thing at a time, and what we want instead.</p>

<h3>It wants a tree</h3>
<p>In the woods along the Danube or the Rhine there are still a few wild ones. They go up an elm or a poplar, thirty or forty feet, holding on with tendrils, and they keep most of their leaves for when they get to the top. Down below there's just a bare rope of a stem. A vine doesn't build a trunk to stand on because it's never needed one. It lets the tree do that.</p>
<p>Take away the tree and it'll sprawl over the ground and grow yards and yards of shoot, looking for another. If the soil's rich it'll do nothing else. That's called <strong>vigor</strong>, and it's what a grower dreads. All its sugar goes into leaves. The fruit hangs in the dark inside, late and sour and tasting of green pepper. So we put vines where they can't have what they want, on slopes and gravel and rock, and that's the reason the great vineyards are so often on land you couldn't grow a cabbage in. A vine that's a little disappointed turns its mind to fruit.</p>
<p>We give it a post and some wires in place of the tree. It takes about a square yard of leaf in the sun to ripen a couple of pounds of grapes, and most of what you see people doing to vines in the summer, the tucking and trimming, is only that sum.</p>
<div class="fine"><p><b>What the parts are called.</b> It helps with everything that follows.</p><ul><li><b>Roots and trunk</b> are permanent wood. Besides anchoring the vine and taking up water and minerals, they store carbohydrate, mostly as starch, which powers the first weeks of growth each spring before there are leaves to feed it.</li>
<li><b>Arms or cordons</b> are permanent horizontal wood, if the training system has them.</li>
<li><b>Canes</b> are last year's shoots, now brown and woody. This is the crucial fact of vine management: <b>fruit comes only from shoots that grow from buds on one-year-old wood</b>. Older wood produces only leafy, barren shoots. Every winter the grower must therefore decide which of last year's canes to keep and how many buds to leave on them.</li>
<li><b>Buds</b> sit at each joint of a cane, and each is really three buds under one scale. The primary bud is the largest and carries the crop. If frost or injury kills it, a secondary bud grows in its place with far less fruit, and a tertiary bud usually has none. This is why a frosted vineyard still gives a small crop, and why that crop ripens late and unevenly.</li>
<li><b>Shoots</b> are this year's green growth, carrying leaves, tendrils and the flower clusters that become bunches. Clusters and tendrils are the same organ in two forms, which is why they sit in the same position opposite a leaf.</li></ul></div>

<h3>It wants children, and we won't let it</h3>
<p>Every pip in a grape is a new vine, and no more like its mother than you are like yours. Plant a thousand from a Cabernet and you'll have a thousand kinds of grape, nearly all of them bad. For a plant that's good sense. For anyone who liked the Cabernet it's a disaster.</p>
<p>So we don't plant the pips. We cut a stick off in winter and put that in the ground, and it grows into the same vine. I mean the same one. All the <strong>Pinot Noir</strong> in the world, in Burgundy and Oregon and New Zealand, is one plant that came up somewhere in eastern France, perhaps two thousand years ago, and has been cut into pieces and handed on ever since. In 2019 some people looked at the DNA in a grape pip that had been dug up at Orléans, in the mud of a medieval site, from about the year 1100. It was Savagnin. It wasn't an ancestor of Savagnin, or something like it. It was the vine they're growing now in the Jura. For nine hundred years somebody has always remembered to cut the stick.</p>
<p>It isn't perfect copying. Now and then a bud goes slightly wrong, and a branch comes out earlier, or with smaller berries, or a different color. If someone likes it, they cut a stick off that. A line of vines from one such branch is a <strong>clone</strong>. Pinot's had so long to go wrong in that it has hundreds, and a few of its mistakes have names of their own: <strong>Pinot Gris</strong>, <strong>Pinot Blanc</strong>, and <strong>Meunier</strong>, "the miller," whose leaves look as if they'd been dusted with flour. A Pinot Noir vine will still put out a bunch of white grapes once in a while, without explanation.</p>
<p>Some growers plant a single good clone, and every vine in the field does everything on the same day. Others go through an old vineyard with a ball of string, mark the vines they like, and take a stick from each. It's called <strong>massal selection</strong>. It's more trouble, and they'd tell you that a crowd's more interesting than a regiment.</p>
<p>Once in a while the vine gets away with it. In some old mixed-up vineyard a pip falls in a corner where nobody's weeding, and grows. That's where <strong>Cabernet Sauvignon</strong> came from. Its parents are Cabernet Franc and Sauvignon Blanc, and nobody introduced them. And there was once a peasants' grape called <strong>Gouais Blanc</strong>, so poor that several places banned it, which stood about in the vineyards of eastern France next to Pinot for some centuries. Chardonnay is theirs. So are Gamay and Aligoté and a dozen more.</p>
<div class="fine"><p><b>Crossings and hybrids.</b> When people arrange the match themselves, there are two sorts.</p><ul><li>A <b>crossing</b> has two vinifera parents. Some were bred deliberately: Pinotage is Pinot Noir crossed with Cinsault, made in South Africa in 1925, and Müller-Thurgau is Riesling crossed with Madeleine Royale, bred in the 1880s to ripen in cold German sites. Others were accidents in old mixed vineyards. DNA analysis, which began in the 1990s, showed that Cabernet Sauvignon is a chance seedling of Cabernet Franc and Sauvignon Blanc, that Syrah is the child of two obscure grapes of the northern Rhône, and that Chardonnay, Gamay, Aligoté and more than a dozen others are all offspring of Pinot and a humble white grape called Gouais Blanc.</li>
<li>A <b>hybrid</b> has parents of different species, usually vinifera and an American vine. Hybrids were bred after phylloxera to combine European fruit quality with American resistance. Vidal Blanc, the main grape of Canadian icewine, and Seyval Blanc are examples. Most European appellations ban hybrids, a rule that dates from a time when they were blamed for poor wine. A new generation bred for resistance to mildew, which needs far fewer sprays, is forcing a reconsideration, and several appellations have begun admitting them on trial.</li></ul></div>

<h3>It wants its own roots</h3>
<p>It can't have those either. There are sixty or so species of vine in the world, and nearly all wine comes from one, <strong><em>Vitis vinifera</em></strong>, from round the Caucasus. It has the sugar and it has the flavor. The American ones, that grow along the creeks and over the fences from Quebec to Texas, taste of grape jelly. The word for it is "foxy," and nobody knows quite why.</p>
<p>What the American ones do have is a long acquaintance with a louse. <strong>Phylloxera</strong> lives on their roots, and they shrug. When it got to Europe in the 1860s the vines there had no idea what it was, and died of it. So since about 1880 almost every vine has been two plants. There's a lump near the ground where they were joined. Above it's Chardonnay, or whatever you like, and it decides what the grapes are. Below it's an American, the <strong>rootstock</strong>, and it decides how to get on with the soil.</p>
<p>It's a choice you make once, and then you live with it for forty years. In the 1960s and 1970s most of Napa and Sonoma was planted on a rootstock called AXR1. It was easy, it cropped well, and it had a European parent. The French had been saying for decades that it wasn't safe. In the 1980s the louse found its way in, and they had to pull up nearly the whole of two counties, and it cost something like a billion dollars.</p>
<div class="fine"><p><b>Three Americans.</b> Nearly all rootstocks are bred from these.</p><ul><li><b><i>Vitis riparia</i></b>, the riverbank grape, grows in cool, damp, fertile ground. It roots shallowly, gives a small vine and ripens its fruit early. It suits fertile, moist soils where a grower wants to restrain growth.</li>
<li><b><i>Vitis rupestris</i></b>, the rock grape, grows in dry, stony creek beds. It roots deeply and vigorously and tolerates drought.</li>
<li><b><i>Vitis berlandieri</i></b> comes from the limestone hills of Texas. It is the only one of the three that tolerates chalk, but its cuttings root so poorly that it is almost always used as a parent in a cross.</li></ul><p>It was berlandieri that saved Champagne and Burgundy. In chalk the first rootstocks went yellow and died, because they couldn't get at the iron. The numbers you'll see on a nursery list: 3309C and 101-14 for deep ground without much lime, SO4 and 5BB for lime and damp, 110R, 140Ru and 1103P for drought, and 41B for the chalk of Champagne.</p></div>

<h3>It wants to sleep</h3>
<p>For four or five months there's nothing there at all, by the look of it. The leaves have gone and it's a row of black stumps in the rain. The vine's taken its sugar down into the roots and turned it into starch. It's moved the water out of its cells so that they won't burst when they freeze. In this state you can hardly hurt it, unless it goes below about -4°F, and then you can. In Ningxia, in China, they take the vines off the wires every fall and bury them, and in April they dig them up again.</p>
<p>And this is when we go out and cut nine tenths of it off.</p>
<p><strong>Pruning</strong> is the coldest job there is and the one that matters most. An old rule of the vine's is that it fruits only on shoots that come from last year's wood. Leave it alone and it would have hundreds of buds, and three hundred bunches, and not one of them ripe. So someone stands in front of each vine, in January, with a pair of shears, and decides. Eight buds, or fifteen, or thirty. Which cane, and where the sun will be when it's in leaf, and what to keep for the year after. It takes a minute or two and then you go on to the next, and there are ten thousand of those to the hectare in Burgundy. The size of the harvest and a good part of its quality have been settled by then, by a person with numb fingers, nine months before there's a grape.</p>
<div class="fine"><p><b>Two ways to do it.</b> <b>Spur pruning</b> cuts every cane back to a stub with two or three buds, along a permanent arm. It's quick. <b>Cane pruning</b> keeps one or two whole canes, eight to fifteen buds on each, and ties them down along a wire. It takes more skill, and some grapes need it because their lowest buds are barren. Burgundy and Bordeaux do it that way.</p></div>

<h3>It wants to get up too early</h3>
<p>One day in March the cuts begin to drip. It's sap, clear as water, and growers will tell you, if they've had a glass, that the vine's crying. When the days average about <strong>50°F</strong> the buds swell and split, and there's a bit of pink and gray fluff, and then a leaf the size of a mouse's ear.</p>
<p>It's living on last year's savings. For some weeks it spends more on a leaf than the leaf brings in. And it has thrown away all its protection. The bud that slept through January at zero is dead now at <strong>30°F</strong>, if that lasts a few hours. Nobody sleeps in Chablis in April. They sit up with a thermometer, and if it drops they go out and light candles, thousands of them, big ones in buckets, between the rows. From the hill it's about the prettiest thing in farming. People drive out to photograph it, and the ones with the matches are thinking about the bank.</p>
<p>If they lose, it isn't quite the end. There are really three buds in each bud. When the first one's killed the second comes up behind it, and gives a third of a crop, perhaps, and late. The vine's been through this before.</p>
<p>Some are in more of a hurry than others. Chardonnay, Pinot Noir and Merlot get up early and take the risk. Cabernet Sauvignon and Riesling lie in. The awkward one is <strong>Nebbiolo</strong>, which gets up first and ripens almost last, so that it's out in all the weather there is at both ends. It wants the best slope on the hill, and in Barolo they give it that and hardly bother to plant it anywhere else.</p>
<table><tr><th>Trait</th><th>Grapes</th><th>Consequence</th></tr>
<tr><td>Early budding</td><td>Chardonnay, Pinot Noir, Merlot, Nebbiolo</td><td>Exposed to spring frost: Chablis, Champagne, Burgundy</td></tr>
<tr><td>Late budding</td><td>Cabernet Sauvignon, Riesling, Mourvèdre</td><td>Safer in frost-prone sites</td></tr>
<tr><td>Early ripening</td><td>Pinot Noir, Chardonnay, Merlot, Tempranillo ("temprano" means early)</td><td>Suit cool climates and short seasons</td></tr>
<tr><td>Late ripening</td><td>Cabernet Sauvignon, Nebbiolo, Mourvèdre, Grenache, Carignan</td><td>Need warmth or a long, dry autumn</td></tr></table>

<h3>It wants a week of good weather in June</h3>
<p>It's all it asks. The shoots have been growing an inch or more a day, and about eight weeks after the buds opened the vine <strong>flowers</strong>. You could walk past it. There aren't any petals to speak of, only a green cluster with a haze of cream on it. But there's a scent, very faint and sweet, and if you've smelled it once in a warm evening you'll go out looking for it every year.</p>
<p>It doesn't need bees. In the wild a vine's either male or female, but the ones we kept are the freaks that are both, and they see to it themselves. All they need is for it to be warm and dry. If it's cold and raining, the flowers fail and fall off, and that's <strong>coulure</strong>, and there's nothing you can do but look at it. If they half take, you get big berries and tiny ones on the same bunch, <strong>millerandage</strong>, or hen and chicks. Even in a good year only about a third of the flowers turn into grapes.</p>
<p>And down in the new buds, where you can't see, the vine's already deciding how many bunches to have <em>next</em> year. It goes by how much sun it's getting now. So one bad June costs you two harvests. A grower standing in the wet looking at his feet is doing arithmetic.</p>

<h3>It doesn't want you to eat that</h3>
<p>For six or seven weeks the grapes are small, hard and green, and if you bite one your whole face knows about it. They're meant to be like that. The seeds aren't ready. Until they are, the vine fills the fruit with acid, and with tannin, and in some kinds with the stuff that makes green peppers smell green, and hides it among the leaves in the same color as the leaves. It's a closed door.</p>
<p>And then, over a week or two in late July or August, it changes its mind.</p>

<h3>Now it does</h3>
<p>Walk out in the morning and one grape in a bunch has gone pink. A few days later there are six, and some purple, and some still green, all jumbled. It's called <strong>véraison</strong>, and it's the loveliest moment of the year in a vineyard, and it isn't for us. It's for the starlings. The seeds are ripe and the vine wants them moved. Birds see red and black very well. So it puts up a sign.</p>
<p>And it makes good on it. Sugar comes pouring in from the leaves, until it's a fifth or a quarter of the juice. The skins go soft. The acid drops, partly because the berry's burning some of it, the sharp green-apple one, <strong>malic</strong>, for fuel, and it burns more on warm nights. That's why wine from hot places is soft and wine from cold ones makes you sit up. The green pepper fades. In the last weeks the scents arrive, one after another. A grape is the best the vine can do by way of an invitation, and birds, wasps, foxes, badgers and wild boar all accept. In some places you'll see whole hillsides under nets.</p>
<p>White grapes, by the way, are a mistake. No one's ever found a wild vine that has them. The gene for the color broke, and a bird would hardly have noticed the fruit, and that ought to have been the last of it. Somebody noticed, though, and cut the stick.</p>
<div class="fine"><p><b>What's happening inside.</b></p><ul><li><b>Sugar pours in.</b> The leaves export sucrose, and the berry splits it into glucose and fructose and stores them at a concentration that eventually reaches a fifth to a quarter of the juice by weight. The vine's whole supply is now directed at the fruit, and shoot growth should have stopped.</li>
<li><b>Acid falls.</b> The berry swells with water, diluting its acids, and it begins to burn <b>malic acid</b> for energy. Tartaric acid is not consumed. The warmer the nights, the faster malic acid is respired, which is the main reason hot climates give soft wines and cool climates sharp ones.</li>
<li><b>Color builds</b> in black grapes. Pigment formation needs light and moderate warmth and is suppressed by great heat, so very hot sites can give surprisingly pale wine.</li>
<li><b>Tannins change.</b> Their quantity does not rise much, but seeds turn from green to brown and hard, and skin tannins come to taste less bitter and rough.</li>
<li><b>Green flavors fade and ripe ones arrive.</b> Pyrazines break down, faster in bunches exposed to light. The compounds behind fruit and floral aromas, and the odorless precursors that fermentation will later release, accumulate, many of them only in the last weeks.</li></ul></div>

<h3>What we want is something else</h3>
<p>The birds are quite happy as soon as it's sweet. We're harder to please. There are several things that have to be ripe, and they don't keep the same time.</p>
<p>Sugar goes by the sun, and you can measure it with a gadget you keep in your pocket. Flavor goes by the calendar, more or less, and so do the pips and the skins, and there's no gadget for those. You see growers in September walking down a row, eating. They chew the skin and spit it out, and look at the pips to see if they've gone brown.</p>
<p>In a hot place the sugar gets there first. The pips are still green and there's enough sugar already for fifteen percent. If you pick, it's harsh, and if you wait, it's jam. In a cold one it all tastes ready and there's hardly eleven percent in it, and there's rain coming on Thursday. The famous places are the ones where, with a certain grape, the two clocks strike at about the same time. It's most of what people mean by a great vineyard. And as the summers warm up, the clocks are drifting apart again, and that's what everybody in wine is worrying about, whatever they say they're worrying about.</p>
<div class="fine"><p><b>The four kinds of ripe.</b></p><ul><li><b>Sugar ripeness</b> is the easiest to measure, as the density of the juice, and it sets the potential alcohol: roughly 17 grams of sugar per liter make one percent of alcohol.</li>
<li><b>Acidity</b> is measured as total acid and as pH. It falls as sugar rises.</li>
<li><b>Phenolic ripeness</b> is the maturity of skins and seeds: full color, brown seeds, and tannin that tastes fine and not harsh. It cannot be read from an instrument and is judged by chewing skins and seeds in the vineyard.</li>
<li><b>Flavor ripeness</b> is the passage from green flavors through fresh fruit to ripe and finally cooked or dried fruit.</li></ul><p>From flowering to picking is about a hundred days in the classic regions.</p></div>

<h3>It wants a drink, but not yet</h3>
<p>It needs twenty to thirty inches of rain in a year, and it isn't greedy, but it matters when. In spring, as much as it likes. After that we'd rather it went a bit short. When the vine starts to feel dry, around midsummer, it stops growing and gives its attention to the fruit, and the berries stay small, with more skin to the juice. A really bad drought's no good to anyone. The leaves shut their pores, and then they can't make sugar at all, and the grapes just hang there. The best ground is the kind that keeps a vine slightly thirsty for two months without ever frightening it. There isn't much of it, and it's expensive.</p>

<h3>It wants to put something by</h3>
<p>The day after the harvest the place is empty and you'd think it was over. The vine doesn't. The leaves have perhaps a month left in them, there's no fruit to feed, and it sends everything it can make down to the roots. It's packing. If hail or mildew has taken the leaves early, it goes to bed hungry, and it'll be weak in April. Then one night there's a frost, and the whole hillside goes yellow and red. That's the color the tourists come for. It's a plant putting its lights out.</p>

<h3>It wants to live</h3>
<p>It starts slowly. There's nothing worth picking till its <strong>third year</strong>. It's in full strength from about seven to twenty-five, and then it begins to give a little less, and in most vineyards that's when the accountant has it out. Left alone it would go on. There are vines of a hundred and fifty that still bear. They're black and hollow and bent over like somebody looking for a contact lens. They give a few bunches each, and it's often wonderful, and people argue about why. The roots are deep, and nothing much upsets it any more. Though it's also true that nobody bothers to keep a bad vineyard for a century.</p>
<p>There isn't a legal meaning for "old vines" on a label, in most places. In the Barossa and in South Africa they've agreed on thirty-five. That's young, for a vine. We cut its head off every winter, we took away its tree and its roots and its children, and it's outlived nearly everyone who ever did it.</p>

<h3>Inside a grape</h3>
<p>What the winemaker does next is mostly a matter of which of these to use.</p>
<table><tr><th>Part</th><th>What it holds</th></tr>
<tr><td>Skin</td><td>Color (anthocyanins), most flavor and aroma compounds, and fine tannin. The waxy bloom on the outside carries wild yeast.</td></tr>
<tr><td>Pulp</td><td>Water, sugar (glucose and fructose) and acids (tartaric and malic). The juice of almost all black grapes is clear.</td></tr>
<tr><td>Seeds</td><td>Bitter tannin and oil. Winemakers avoid crushing them.</td></tr>
<tr><td>Stem</td><td>Tannin and, if green, a sappy bitterness; ripe brown stems add spice and freshness.</td></tr></table>

<h3>The year, for reference</h3>
<table><tr><th>Stage</th><th>When (north)</th><th>Why it matters</th></tr>
<tr><td>Dormancy</td><td>Nov-Mar</td><td>Pruning happens now; winter freeze can kill vines below about -4°F (-20°C).</td></tr>
<tr><td>Budburst</td><td>Mar-Apr</td><td>Begins once the average passes about 50°F (10°C). Spring frost danger; early-budding grapes (Chardonnay) are most at risk.</td></tr>
<tr><td>Flowering and fruit set</td><td>May-Jun</td><td>Cold or rain causes coulure (poor set) and millerandage (uneven berries). Yield is decided here, and next year's clusters are formed.</td></tr>
<tr><td>Véraison</td><td>Jul-Aug</td><td>Berries soften and change color; sugar rises, acid falls.</td></tr>
<tr><td>Ripening and harvest</td><td>Aug-Oct</td><td>The picking decision balances sugar, acid, phenolic ripeness and weather risk.</td></tr></table>
<p>These are northern months. In the south, add six: the buds open in September and they pick from February to April.</p>
<ul><li><b>Winter:</b> pruning, which sets the number of buds and therefore the crop.</li>
<li><b>Spring:</b> frost watch, removing unwanted buds and shoots, the first sprays against mildew.</li>
<li><b>Early summer:</b> tucking shoots into wires, and removing leaves around the bunches to let in light and air.</li>
<li><b>Midsummer:</b> trimming shoot tips, and sometimes a <b>green harvest</b>: cutting off unripe bunches so that the rest ripen fully. It is the last chance to correct the balance between leaf and fruit.</li>
<li><b>Autumn:</b> sampling for sugar, acid and flavor, then harvest. After picking, the leaves keep working for a few weeks to refill the vine's reserves before they fall.</li></ul>
`,
floor:`<p>Guests ask about clones and rootstocks more than you'd think, especially in Oregon and California Pinot. Know Dijon clones and that "old vines" (vieilles vignes) has no legal definition in most countries.</p>`,
analyst:`<p>WSET Level 3 LO1 expects the growth cycle, the requirements of the vine (heat, sunlight, water, nutrients, CO₂), and how each stage's hazards affect yield and quality. A classic 25-mark question: "Explain how weather at flowering affects yield."</p>`,
terms:[["Vitis vinifera","The European wine grape species behind nearly all quality wine."],["Rootstock","Phylloxera-resistant American vine roots onto which vinifera is grafted."],["Crossing","Offspring of two vinifera varieties (e.g., Pinotage)."],["Hybrid","Vinifera crossed with another Vitis species (e.g., Vidal)."],["Véraison","Onset of ripening: berries soften and change color."],["Coulure","Poor fruit set after flowering, reducing yield."],["Cane","A shoot that has turned woody after one season; next year's fruit grows from its buds."],["Bloom","Waxy coating on grape skins that carries wild yeast."],["Green harvest","Removing unripe bunches in summer so the rest ripen fully."],["Anthocyanins","The color pigments in black grape skins."]],
quiz:[
[1,"Pinotage is a crossing of Pinot Noir and:","Cinsault",["Syrah","Gamay","Merlot"],"Created in South Africa in 1925 by Abraham Perold."],
[1,"Véraison is when:","Grapes soften and change color",["Buds swell and the first shoots appear","Flowers open and the berries set","Leaves fall and the vine goes dormant"],"Sugar accumulation accelerates from véraison."],
[2,"Why are American Vitis species used as rootstocks?","They resist phylloxera",["They ripen earlier","They yield more fruit","They add color"],"Phylloxera evolved alongside American vines, which tolerate root feeding."],
[2,"Poor fruit set caused by cold, wet weather at flowering is called:","Coulure",["Véraison","Millerandage only","Botrytis"],"Coulure reduces yield; millerandage is uneven berry size."],
[1,"A hybrid grape is:","A cross between vinifera and another Vitis species",["A clone of one variety selected for yield","A natural color mutation of Pinot Noir","A cross of two Vitis vinifera varieties"],"Vidal Blanc is a hybrid, used for Canadian icewine."],
[2,"As grapes ripen, which typically happens?","Sugar rises and acid falls",["Sugar and acid both rise","Pyrazines increase","Tannins become greener"],"Malic acid in particular is respired as the berry ripens."],
[2,"Vine shoots begin to grow when the average temperature passes about:","50°F (10°C)",["32°F (0°C)","41°F (5°C)","68°F (20°C)"],"Below that the vine stays dormant."],
[2,"Which classic grape buds early and ripens very late?","Nebbiolo",["Merlot","Tempranillo","Pinot Noir"],"It needs the longest season, hence the best south-facing slopes of Barolo."],
[2,"A new vineyard gives its first worthwhile crop in about:","Its third year",["Its first year","Its tenth year","Its fifteenth year"],"Full production comes at around year five to seven."],
[2,"A green harvest is:","Removing unripe bunches in summer",["Picking early for sparkling wine","Harvesting by machine at night","Picking grapes affected by rot"],"Fewer bunches ripen more fully. Also called vendange verte."],
[3,"Why does a frosted vineyard still give a small crop?","Secondary buds grow, with less fruit",["The roots produce new flowers","Frost damages only the leaves","Growers replant in the same season"],"Each bud holds a primary, secondary and tertiary bud."]
]});

L.push({id:"f5", unit:"F2", title:"Climate, Weather and Site", mins:14,
summary:"One young Chardonnay in a pot, carried around the world and put down in one place after another, to see what latitude, sea, height, slope, mountains, wind and rain each do to the wine.",
body:` 
<p>Ask a grower how things are going and you'll hear about last Tuesday. Ask what the place is like and you'll hear about his grandfather. The first is weather, and the second is climate. Weather's what this year happened to do. Climate is what you'd bet on.</p>
<p>The easiest way to see what a climate does is to take a vine for a walk. So suppose you have one, in a pot. It's a <strong>Chardonnay</strong>, quite young, and not hard to carry. We'll put it down in one place after another, and wait for a summer, and taste what we get. It's the same plant every time. Everything that changes is the place.</p>

<h3>First, find it a winter</h3>
<p>Put it down on the equator and it'll be delighted, and it won't make any sense. There isn't a cold season, so it doesn't know when to stop. It'll have flowers and ripe grapes and bare wood on it all at once, and mildew on everything. People do make wine in the hot, wet parts of the world, in Thailand and Bali and the north of Brazil. They have to play winter themselves, by cutting off the water and pruning. On the São Francisco river they get two harvests a year that way, and the vine's never quite sure what's going on.</p>
<p>Take it too far the other way, and one January it dies. In between are two belts, one in each half of the world, from about <strong>30° to 50°</strong>, and nearly all the vineyards on earth are in them. But that's only a first guess. A vine can't read a map. What it knows about is warmth, water and light.</p>

<h3>Now try it in Chablis, and then in the Barossa</h3>
<p>In <strong>Chablis</strong> it barely gets there. It's October before the grapes are ready, the days are short and mild, and they've still got nearly all their acid. The wine's thin and bright, with lemon in it, and green apple, and something like a wet stone. In the <strong>Barossa</strong> it's done by February. The sugar's gone up like a rocket. The acid burned off in the warm nights, since a grape uses it for fuel. It's melon and peach and pineapple, and it's fourteen percent, and it's soft. You'd swear someone had switched your plant.</p>
<p>What's odd is how little it takes. Between Chablis and the Mâconnais, a couple of hours down the road, it's two degrees, over the summer. You wouldn't notice that in a room. The vine notices.</p>
<table><tr><th>Climate</th><th>Growing season average</th><th>In the glass</th><th>Examples</th></tr>
<tr><td><b>Cool</b></td><td>Under about 62°F / 16.5°C</td><td>Tart fruit, high acid, lighter body, lower alcohol</td><td>Champagne, Mosel, Chablis, Marlborough</td></tr>
<tr><td><b>Moderate</b></td><td>About 62-65°F / 16.5-18.5°C</td><td>Ripe fruit with fresh acid</td><td>Bordeaux, Northern Rhône, Willamette</td></tr>
<tr><td><b>Warm/hot</b></td><td>Warm from about 65°F / 18.5°C, hot above about 70°F / 21°C</td><td>Baked or jammy fruit, softer acid, more alcohol and body</td><td>Barossa, Southern Rhône, Paso Robles, Douro</td></tr></table>
<p>And here's the thing that took Europe a thousand years to find out. The best place for a grape isn't where it's comfortable. It's nearly as cold as it can stand. It ripens there, but only just, and late, in the mild days of the fall, and so slowly that nothing's lost on the way. Chardonnay in Chablis, Riesling on the Mosel, Nebbiolo in Barolo, Cabernet in the Médoc: they're all at the end of their tether.</p>
<div class="fine"><p><b>What warmth does, one thing at a time.</b></p><ul><li><b>Sugar</b> accumulates faster with warmth and sun, up to the point where heat shuts the leaf down. More sugar means more alcohol and more body.</li>
<li><b>Acid</b> is lost faster with warmth, because the berry burns malic acid for energy, and it burns more on warm nights. Cool climates keep their acid and warm climates lose it.</li>
<li><b>Flavor</b> moves along a line from green and herbaceous, through fresh fruit, to ripe and tropical fruit, and finally to cooked, jammy or dried fruit. Where on that line the grapes stand at harvest depends on how much heat the season supplied.</li>
<li><b>Tannin and color</b> need time and moderate warmth. Too little heat leaves them green and thin. Too much degrades pigment and can leave seeds unripe when the sugar is already excessive.</li></ul></div>

<h3>Take it to the seaside</h3>
<p>Water's slow. It takes all summer to warm up and all winter to cool down, and whatever's near it is kept from getting carried away. So <strong>Bordeaux</strong>, by the Atlantic, has mild winters and hardly ever a killing frost, and a long, soft fall in which Cabernet can hang about till the middle of October. That's a <strong>maritime</strong> climate. You pay for it in rain. It can come whenever it likes, and it likes the week before the harvest.</p>
<p>Go inland, and the brakes come off. In <strong>Burgundy</strong> or <strong>Mendoza</strong> it's hot in summer, bitter in winter, and there's a big drop every night. It's <strong>continental</strong>, and there's a frost at the beginning and sometimes another at the end, and hail in the middle. A vine that ripens early can just about fit itself in between.</p>
<p>Then there's a third sort, round the <strong>Mediterranean</strong> and in the places that are like it, California and central Chile and the Cape and the corner of Australia by Perth. It rains in the winter and then it stops, and from May to September you can leave the washing out. The vine's never ill. It's thirsty, though, and so is everyone else.</p>

<h3>Turn round and face the ocean</h3>
<p>There's something else about the sea, which is that it moves. Bordeaux is as far north as Minneapolis. Champagne's level with Winnipeg. If there weren't warm water coming across the Atlantic from the Gulf of Mexico there wouldn't be a vine in France, and it'd be a different country.</p>
<p>On the other side of the world it works backward. Along the coasts of California, Chile and South Africa the currents come from the cold ends of the world, and the wind drags still colder water from the bottom to the top. Nobody swims for long. In Chile it's the <strong>Humboldt</strong> current, at the Cape it's the <strong>Benguela</strong>. The air over it is cold too, and full of fog. Inland the valleys bake, the hot air goes up, and something has to come in to take its place. So every afternoon, through any gap in the hills, in comes the fog.</p>
<p>If you put your pot down on the coast there, at <strong>Leyda</strong> or out on the edge of Sonoma, you'll want a coat in the middle of summer. Carry it ten miles inland and over one ridge, and you'll be looking for shade. The first will do for Pinot Noir and the second for Zinfandel. In all those countries, if you want to know what a place is like, you don't ask how far south it is. You ask how far from the beach.</p>
<p>A lake will do it on a small scale. <strong>Seneca Lake</strong>, in New York, is six hundred feet deep and almost never freezes, and on a January night the slopes right above it are some degrees warmer than the farm over the hill. That's the only reason there are vines. And at Sauternes and Tokaj it's a river, and a mist off it in the mornings, and that's another story.</p>

<h3>Carry it uphill</h3>
<p>You lose <strong>0.6°C for every hundred meters</strong>. It's as regular as a staircase. If it's too hot, then, you needn't go to another country. You climb. A vineyard at a thousand meters is six degrees cooler than the beach below it, which is the whole difference between a hot place and a cool one. In Salta, in Argentina, which ought to be a furnace, they've gone up past three thousand.</p>
<p>Two other things happen up there. The air's thin and doesn't hold the heat, so when the sun goes it goes. You can be in a T-shirt at five and a parka at nine. That gap between day and night is the <strong>diurnal range</strong>, and a grape likes a big one. It works in the day and sleeps in the cold, and it <strong>keeps its acid and its scent</strong>. And there's less sky between you and the sun. The grapes grow a thicker skin, as you would, and that's where a mountain Malbec gets its color from.</p>

<h3>Set it down on the slope. No, lower</h3>
<p>Hold a flashlight straight down over a table, and then tilt it. It's the same light, spread thinner. That's what happens to sun on flat ground in the north, in October, when it's low in the sky. If you tilt the table toward it you've got it back. So the vineyards of the <strong>Mosel</strong> face south, and are so steep that in places people work them off a winch, and Riesling gets ripe there at fifty degrees north, where it's got no right to. In Australia they'd face north. And in the really hot places, now, they've begun to plant the side of the hill that nobody wanted, the one that looks away.</p>
<p>Then there's the question of how far up. On a clear night in April the ground gives its warmth away to the stars, and the air lying on it gets cold, and cold air's heavy. It runs. It goes downhill in the dark like water, through the rows, and pools at the bottom. If you've ever walked down into a hollow after sunset you've felt it come up round your knees. That's where the frost is. At the top of the hill it's windy and there's no soil. The good place is in the middle, and if you look at a map of the Côte d'Or you'll find the <strong>Grands Crus</strong> laid along the hill at exactly that height, like a tidemark. The monks who first sorted those fields had no thermometers. They had a few hundred years.</p>

<h3>Put a mountain in the way</h3>
<p>Clouds don't like climbing. When they're pushed up a mountain they drop what they're carrying, and by the time they're over the top there's nothing left. So one side of a range is soaked and the other's in a <strong>rain shadow</strong>. The <strong>Vosges</strong> do it for Alsace. Strasbourg's farther north than Dijon, and Colmar's one of the driest towns in France. The Cascades do it for Washington: in Seattle they have moss, and two hours east there's sagebrush, and vines on drip lines. The Andes do it for Mendoza, and very thoroughly.</p>
<p>And there's the wind. The <strong>Mistral</strong> comes down the Rhône for days on end and drives people mad, and dries every leaf, so that there's scarcely any rot. The vines are kept as low bushes there and seem to be hanging on to their hats. In Argentina there's one called the <strong>Zonda</strong>, off the Andes, hot as an oven, that can strip the flowers off in an afternoon. Jerez has two, a wet one that's good for the Sherry and a dry one that's good for nobody. If it blows too hard, a vine shuts up its leaves and waits.</p>

<h3>Mind the rain</h3>
<p>It's not how much. It's when.</p>
<table><tr><th>When</th><th>Effect</th></tr>
<tr><td>Winter</td><td>Refills the soil. Welcome.</td></tr>
<tr><td>At flowering</td><td>Poor fruit set and a small crop.</td></tr>
<tr><td>Summer</td><td>Fungal disease, above all the mildews, which need warmth and moisture together.</td></tr>
<tr><td>At harvest</td><td>The worst timing: berries swell and split, flavors are diluted and rot sets in.</td></tr></table>
<p>If you've got a dry summer you can stop reading the forecast, and people in Napa more or less have. In Bordeaux in September nobody talks about anything else. That's why there's a chart of Bordeaux vintages in every wine shop, and you've never seen one for Lodi.</p>

<h3>And look at the ground, but not yet</h3>
<p>There's a lesson of its own on that. The part that belongs here is that a wet soil's a cold one. <strong>Gravel</strong> drains and gets warm, and holds the heat after dark like a brick in a bed, and that's how the Médoc gets Cabernet ripe at all. <strong>Clay</strong> stays cool and damp. Put Cabernet in the clay of <strong>Pomerol</strong> and it'll sulk. Merlot, which is in more of a hurry and doesn't need the help, thinks it's perfect.</p>
<div class="fine"><p><b>Four soils and their temperatures.</b></p><ul><li><b>Gravel</b> drains fast and its stones store the day's heat and release it at night. It ripens late varieties in a marginal climate, which is why Cabernet Sauvignon dominates the gravel of the Médoc and Graves.</li>
<li><b>Clay</b> holds water and stays cool. In Pomerol, that suits early-ripening <b>Merlot</b>, which does not need the extra warmth and benefits from the steady moisture.</li>
<li><b>Limestone and chalk</b> drain freely at the surface yet hold a reserve of water deeper down that roots can reach in a dry summer. Champagne, the Côte d'Or and Chablis, with its <b>Kimmeridgian</b> marl, share this.</li>
<li><b>Slate</b> is dark and stony and absorbs heat, helping Riesling ripen on the Mosel.</li></ul></div>

<h3>How they measure it</h3>
<p>After Prohibition nobody in California knew what to plant where. In the 1930s two men at Davis, <strong>Albert Winkler</strong> and Maynard Amerine, set out to find out. They drove all over the state for the best part of ten years, picking grapes, making hundreds of tiny lots of wine and writing it all down on cards, and what they came up with was very simple. A vine does nothing below fifty degrees Fahrenheit. So take the average for each day, see how far over fifty it is, and add it all up from April to October. That's the <strong>Winkler index</strong>. It sorts the world into five, from Champagne to the raisin country round Fresno.</p>
<p>It's crude. It thinks that a day that goes from 40 to 100 is the same as one that sits at 70, and you know it isn't, because you've just carried a vine up a mountain. But they still use it, and the cards are still in the library.</p>
<table><tr><th>Measure</th><th>What it is</th></tr>
<tr><td>Growing season temperature</td><td>The average from April to October (October to April in the south). The cool, moderate and warm bands above use it.</td></tr>
<tr><td>Growing degree days (<b>Winkler index</b>)</td><td>Heat summed over the growing season. Add up, for each day, the degrees by which the average exceeds 50°F. California's five Winkler regions run from I (coolest: 2,500 or fewer) to V (hottest: over 4,000).</td></tr>
<tr><td><b>Continentality</b></td><td>The gap between the hottest and coldest months. Large in Burgundy and Mendoza, small in Bordeaux and Margaret River.</td></tr>
<tr><td>Sunshine hours and rainfall</td><td>How much, and above all when.</td></tr></table>

<h3>One more word</h3>
<p>Everybody says "microclimate" and hardly anyone means it. If you're talking about Burgundy, that's a <strong>macroclimate</strong>. If you mean one vineyard, halfway up, facing east, out of the wind, it's a <strong>mesoclimate</strong>, and you choose it once, on the day you plant. The microclimate's the air inside the leaves of a single vine. That one you can change by pulling a few off.</p>
<div class="fine"><p><b>The three sizes.</b></p><ul><li><b>Macroclimate</b> is the region: Burgundy.</li>
<li><b>Mesoclimate</b> is one site: the mid-slope of Vosne-Romanée, sheltered and facing east.</li>
<li><b>Microclimate</b> is the air inside a single vine's canopy, which the grower changes by pulling leaves.</li></ul></div>

<h3>Now stay where you are</h3>
<p>Put the pot down for good, somewhere cold and famous, and wait. You'll find out what the grandfather was talking about. One year it's a thin little wine and the next it's a marvel, and you did nothing different. Where a grape's only just able to ripen, a week of sun is everything. That's why the great places have good years and bad ones, and the easy places just have years. Some of it comes from very far off. When the middle of the Pacific warms up, as it does every few years, and they call it <strong>El Niño</strong>, there's often a drought in Australia and a very wet winter in California.</p>
<p>And if you wait long enough, you'll notice something else. It's been getting warmer. It's one or two degrees since the grandfather's time, and you know by now how much two degrees is. It's Chablis to Mâcon. They pick two or three weeks earlier than he did. In Sussex, where he'd have laughed at you, they're making very good sparkling wine out of your Chardonnay.</p>
<p>So a good many people are doing what we've been doing. They've picked up the vine and they're walking about with it, uphill, toward the sea, round to the shady side, looking for somewhere to put it down.</p>
`,
floor:`<p>On the CMS grid, climate is part of your initial conclusion: cool, moderate or warm. The older Europe grid adds cool-moderate and moderate-warm. Read it from fruit condition and alcohol.</p>`,
analyst:`<p>WSET short answers often hinge on climate: "Explain how the climate of Mendoza affects the style of its Malbec" wants altitude, diurnal range, sunshine and dryness, each linked to a result in the glass (deep color, ripe black fruit, fresh acid).</p>`,
terms:[["Continental climate","Hot summers, cold winters, wide annual temperature range."],["Maritime climate","Ocean-moderated; mild, small temperature range, rain spread through the year."],["Diurnal range","Difference between day and night temperatures; cool nights preserve acid and aroma."],["Kimmeridgian","Ancient marl and limestone with fossil oyster shells; Chablis and Sancerre."],["Mesoclimate","The climate of a single vineyard site."],["Winkler index","Growing degree days above 50°F, used to rank regions I (coolest) to V (hottest)."],["Rain shadow","Dry zone on the sheltered side of a mountain range."],["Frost pocket","Low ground where cold air pools on still nights."],["Continentality","The difference between a region's hottest and coldest months."]],
quiz:[
[1,"Which climate pattern has hot summers, cold winters and high frost risk?","Continental",["Maritime","Mediterranean","Tropical"],"Burgundy and Mendoza are continental."],
[2,"How does altitude affect temperature?","It drops about 0.6°C per 100 m",["It rises about 0.6°C per 100 m","It stays the same at any height","It drops about 5°C per 100 m"],"High-altitude vineyards like Salta stay fresh despite low latitude."],
[1,"Which cold ocean current cools coastal Chile?","Humboldt",["Benguela","Gulf Stream","Kuroshio"],"The Benguela cools South Africa's west coast."],
[2,"Why does Merlot suit Pomerol's clay soils?","Clay stays cool and holds water",["Clay warms fast and ripens late grapes","Clay adds tannin directly to the fruit","Clay keeps phylloxera out of the roots"],"Cabernet Sauvignon needs the warmer, free-draining gravels of the Médoc."],
[2,"Large diurnal range mainly helps wines retain:","Acidity and aroma",["Tannin and color","Residual sugar","Alcohol and body"],"Cool nights slow the loss of acid and volatile aromatics."],
[1,"Most of the world's vineyards lie between which latitudes?","30° and 50°",["10° and 20°","50° and 60°","0° and 15°"],"Both hemispheres."],
[2,"The climate of one vineyard site is its:","Mesoclimate",["Macroclimate","Microclimate","Continentality"],"Macro is the region; micro is the air inside the vine's canopy."],
[2,"The Winkler index sorts regions by:","Heat summed over the growing season",["Rain summed over the growing season","Sunshine hours in the ripening month","Average altitude of the vineyards"],"Growing degree days above 50°F, from Region I (coolest) to V (hottest)."],
[2,"Which mountains put Alsace in a rain shadow?","The Vosges",["The Alps","The Pyrenees","The Jura"],"They block Atlantic rain, making Colmar one of the driest places in France."],
[2,"Why are valley floors prone to spring frost?","Cold air drains downhill and pools",["They get less sunlight in spring","Their soils hold far more water","Wind is much stronger down there"],"The mid-slope stays warmer at night, which is where the best sites sit."],
[2,"The hot, dry wind that blows off the Andes into Argentina is the:","Zonda",["Mistral","Levante","Poniente"],"The Mistral is the Rhône's; Levante and Poniente belong to Jerez."],
[3,"Rain does most harm to quality when it falls:","At harvest",["In winter","Just after harvest","In early spring before budburst"],"It dilutes the grapes and starts rot. Winter rain recharges the soil."]
]});

L.push({id:"f6", unit:"F2", title:"Vineyard Management, Hazards and Farming", mins:14,
summary:"A grower's notebook, left in the barn for whoever has the place next: how close to plant, how to prune, what frost and mildew are like, and whether to spray.",
body:` 
<p>When you plant a vineyard you're guessing at the tastes of people who aren't born. Most growers know that, and don't say much about it. But suppose that one did. Suppose he'd kept a notebook in the barn, and left it on the shelf by the door for whoever had the place after him. The man's made up, and so is the barn. Everything in the notebook is what they really do.</p>

<h3>1. About the vines being so close together</h3>
<p>You'll want to pull out every other row, so you can get a proper tractor in. Everyone does when they're thirty. There are <strong>ten thousand to the hectare</strong>, a yard apart each way, and there's a machine for it that goes over the top like a spider and costs more than the house.</p>
<p>It's like that because the soil's poor. They have to share it, so none of them gets big, and each one's got only a few bunches to think about. When I was in California they had two thousand on the same ground, and theirs were like trees. It was good deep soil and it would've been silly to do it our way. They planted wide because they'd got tractors. We planted narrow because my grandfather had a horse, and that's as wide as a horse is.</p>
<p>There's been a lot of argument about it. If the ground's thin and there's rain, keep them close. If it's rich, or if it's dry as a bone, don't.</p>

<h3>2. What shape they are, and why</h3>
<p>Ours are up a wire. The leaves go straight up between two more, like a hedge, with the grapes along the bottom where you can see them. It's called <strong>VSP</strong> in the books. The air goes through and the sun gets in. You'll see it everywhere now.</p>
<p>You'll meet others. The old bushes in the south, with no wire at all, are <strong>gobelets</strong>. They keep low out of the wind and shade their own fruit, and no machine will ever pick them. In <strong>Rías Baixas</strong>, where it never stops raining, they grow them overhead on a <strong>pergola</strong>, with granite posts, so that the grapes hang up in the air away from the wet. They grow cabbages underneath. And on Santorini they weave each one into a basket on the ground, with the grapes inside, or the wind would have them.</p>
<p>None of that's for show. Each of them is somebody's answer to one bad thing about the place.</p>
<table><tr><th>System</th><th>What it looks like</th><th>Where and why</th></tr>
<tr><td><b>Pergola</b> (parral, tendone)</td><td>An overhead roof of leaves with fruit hanging below</td><td>Rías Baixas, Vinho Verde, Valpolicella, Alto Adige: lifts fruit away from damp ground, lets air move beneath, and shades it from sun</td></tr>
<tr><td><b>Basket</b> (kouloura)</td><td>Canes woven into a low wreath on the ground</td><td>Santorini: shelters grapes from fierce wind and sun and traps dew</td></tr>
<tr><td>Single stake</td><td>One vine tied to one post</td><td>The Mosel and Côte-Rôtie: slopes too steep for wires</td></tr>
<tr><td>Divided canopy (Geneva Double Curtain, Lyre, Scott Henry)</td><td>The canopy split into two curtains, side by side or one above the other</td><td>Fertile, vigorous sites in the New World: doubling the canopy's surface gives a big vine room to spread its leaves in the sun</td></tr></table>

<h3>3. January</h3>
<p>Do it yourself for the first few years, every vine, and you'll know them. We do <strong>Guyot</strong>. You take off nearly everything, and keep one good cane from last year, and lay it along the wire. That's the crop. And leave a little stub with two buds, for next year's cane, and don't forget it. I've forgotten it.</p>
<p>The people with cordons leave the arm on for good and just trim it to short spurs. It's quicker. You can train someone in a morning.</p>
<p>Leave it late if you can bear to. A vine that's cut in March wakes up a week after one that's cut in December, and that week may be the year. And not in the wet. There's a fungus gets in at the cuts. I'll come to it.</p>
<div class="fine"><p><b>Spurs and canes, for the record.</b></p><ul><li><b>Spur pruning</b> cuts each of last year's canes back to a stub of two or three buds, the spur, on permanent wood. It is quick, can be partly done by machine, and goes with cordons and bush vines.</li>
<li><b>Cane pruning</b>, of which the best-known form is <b>Guyot</b>, removes almost everything and lays down one new one-year cane (single Guyot) or two (double Guyot) along the wire each winter, with a short spur left to supply next year's cane. It takes judgment and time, since the pruner must pick the right cane on every vine. It is traditional in Burgundy, Bordeaux and most cool European regions, partly because some varieties carry little fruit on the buds nearest the base of the cane.</li></ul><p>In winter weigh what you've cut off. If the crop was between five and ten times as heavy, the vine's in balance.</p></div>

<h3>4. Frost</h3>
<p>You'll have been told about it. You haven't been told what it's like.</p>
<p>It's always a beautiful night. There isn't a breath of wind and you can see every star. All the warmth's going straight up out of the ground, and the cold's lying in the rows, and thirty feet over your head it's three degrees warmer and no use to you. The buds are out. <strong>Half an hour at 31°F</strong> is enough to hurt them.</p>
<p>There are the candles in the shed. It takes some hundreds to the hectare, and you've got to have them lit by three. The Dutertres have a fan on a tower, that pulls down the warm air from above, and it works if there is any. When it comes on a wind from the north there isn't, and nothing works, and you may as well go to bed.</p>
<p>And there's the water. It seems mad. You turn the sprinklers on them, in a frost, and they ice up like chandeliers. But <strong>water gives off heat when it freezes</strong>, and as long as it goes on freezing the bud inside stays at 32, and that's just enough. It has to go on till the ice melts by itself in the morning. If the pump stops at five you've killed them, and they'd have been better off if you'd stayed in bed. Check the pump.</p>
<p>In April 2021 the whole of France sat up. It had been a warm March and everything was out. We lost nearly a third of the wine in the country in a few nights. People think that it ought to get easier with the warmer winters, and it's the other way about. They wake up sooner. The frost comes when it always did.</p>
<div class="fine"><p><b>What you can do about frost, in order of cost.</b></p><ul><li><b>Site.</b> Cold air drains downhill, so slopes escape frosts that settle in hollows. Choosing the site is the only protection that costs nothing each year.</li>
<li><b>Late pruning.</b> Pruning late in winter, or roughly at first and finishing only after the frost season, delays budburst by a week or more.</li>
<li><b>Wind machines.</b> A large fan on a tower pulls the warmer air of the inversion down and mixes it with the cold air at the vines. It gains only one to three degrees Fahrenheit, protects about ten acres, and is useless without an inversion. Helicopters do the same job at far greater cost.</li>
<li><b>Heaters and candles.</b> Burners among the rows warm the air directly. Protecting a vineyard by heat alone takes forty or fifty burners to the acre. The large paraffin candles lit in Chablis and Burgundy on frost nights are the same idea, and the photographs of vineyards glowing before dawn record a very expensive night.</li>
<li><b>Sprinklers.</b> This is the method that seems backward, and it is the most effective. Water gives off heat as it freezes: about 80 calories for every gram. If the vines are sprayed continuously, the freezing water keeps releasing heat onto the buds, and the mixture of ice and water coating them stays at the freezing point, about 32°F, however cold the air becomes. That is just above the temperature that damages tissue. A well-run system protects vines when the air falls into the low 20s Fahrenheit. The ice is not a blanket. It protects only for as long as new water keeps freezing on its surface, and if the supply fails in the night the wet vines are chilled by evaporation and suffer worse damage than if nothing had been done. The method also needs a great deal of water. Chablis installed it widely from the 1960s, and it is why many frost-prone vineyards have a reservoir.</li></ul></div>

<h3>5. Green work</h3>
<p>From May to July you can't leave. They grow while you look at them. Tuck them in, trim the tops, take off the shoots that aren't going anywhere. You want to be able to see daylight through it in patches. A leaf in the shade of two others isn't earning its keep, and grapes in the dark taste of green peppers. An Australian called <strong>Richard Smart</strong> went round the world in the 1980s saying so, and he was right, and it was the making of a lot of places.</p>
<p>Pull the leaves from round the bunches just after they've set, while the grapes are small. They'll toughen up. If you do it in August they'll burn, like anyone who's been indoors all summer. On the afternoon side leave a few more each year. I didn't use to have to say that.</p>
<div class="fine"><p><b>The jobs.</b></p><ul><li><b>Shoot thinning</b> in spring removes surplus and badly placed shoots while they are a few inches long.</li>
<li><b>Shoot positioning</b> tucks the growing shoots between the trellis wires.</li>
<li><b>Leaf removal</b> strips leaves from around the bunches. Timing matters. Done soon after fruit set, it exposes the young berries to light while they can still adapt by thickening their skins. Done late, around véraison, it risks sunburn on fruit that has grown up in shade.</li>
<li><b>Trimming or hedging</b> cuts the tops and sides of the canopy to stop it shading itself. Done too late, it only provokes a flush of new side shoots that compete with the fruit.</li></ul></div>

<h3>6. How much to ask for</h3>
<p>The law says how many <strong>hectoliters to the hectare</strong>, and it's a good law, because there was a time when people would've got two hundred out of here and sold it as ours. About thirty-five for a Grand Cru, fifty or sixty for ordinary. But it isn't that less is always better. I've had a tiny crop that was tiny because the vines were ill, and it tasted of illness. What you want is as much as the leaves can ripen, and not a bunch over.</p>
<p>If there's too much in July, cut some off and leave it on the ground. It's a <strong>green harvest</strong>. My father couldn't watch.</p>
<div class="fine"><p><b>Four things about yield.</b></p><ul><li><b>The limit is balance, not a number.</b> A vigorous vine on deep soil can ripen a large crop well, and cutting its crop only makes it grow more leaves. A weak vine on thin soil is overloaded by a crop that looks small.</li>
<li><b>Yield per hectare is not yield per vine.</b> Forty hectoliters from 10,000 vines is a small load on each plant. The same forty from 2,500 vines is four times as much on each.</li>
<li><b>Variety matters.</b> Pinot Noir loses color and flavor quickly as yield rises. Others, including many white grapes, are far more tolerant.</li>
<li><b>Low yields can be a symptom.</b> Old vines, virus, drought and frost all cut the crop, and not all of them improve the wine.</li></ul><p>A tonne of grapes is about seven hectoliters of wine. The Americans count tons to the acre, and one of those is some 15 to 17 hl/ha.</p></div>

<h3>7. What to have between the rows</h3>
<p>I plowed it bare for years, and it looked very smart, and every storm took some of it down to the road. Now there's grass. It <strong>holds the soil and it takes the edge off the vines</strong>, as they have to share. In a dry spring mow it early or it'll drink the lot. Clover feeds them and rye starves them, so you can steer with it.</p>
<p>In most of the New World they'd have pipes along the rows, dripping. You aren't giving them a drink, with that. You're deciding how thirsty to let them get. It used to be forbidden here. It's allowed now in bad years, and nobody likes to say how many of them there are.</p>

<h3>8. The three Americans</h3>
<p>They came over in my great-great-grandfather's time, one after another, and they've never left.</p>
<p>First was <strong>powdery mildew</strong>, in the 1840s. It's gray and looks like ash. It likes it warm and close and doesn't need rain. You put on <strong>sulfur</strong>.</p>
<p>Then the louse, <strong>phylloxera</strong>, in the 1860s. That's why there's a lump at the bottom of every vine. They're all on <strong>American roots</strong>, and you must never plant one that isn't, whatever anyone tells you about flavor. In <strong>Chile</strong> they can. It never got over the mountains.</p>
<p>And then <strong>downy mildew</strong>, about 1878, which most likely came in on the roots we'd sent for to cure the other. It's the one you'll lose sleep over. Yellow spots like oil, and white fur underneath. It needs ten degrees, ten millimeters of rain, and shoots ten centimeters long. If you've had all three, it's in. For that it's <strong>copper</strong>, the blue stuff, and every time it rains it washes off and you go out again.</p>
<table><tr><th></th><th>Powdery mildew (oidium)</th><th>Downy mildew (peronospora)</th></tr>
<tr><td>Likes</td><td>Warm, shaded, humid canopies; needs no rain</td><td>Warm weather with rain</td></tr>
<tr><td>Looks like</td><td>Grey, ash-like dust on leaves and berries</td><td>Yellow "oil spots" on leaves, white down beneath</td></tr>
<tr><td>Treated with</td><td>Sulfur</td><td>Copper (Bordeaux mixture)</td></tr></table>

<h3>9. The one that's sometimes a friend</h3>
<p><strong>Botrytis cinerea.</strong> In a wet September it goes through a tight bunch in three days and you've got gray slime, and that's that. But there are places by a river, with fog in the morning and sun after lunch, where the same mold only pricks the skins and lets the water out, and what's left is <strong>Sauternes</strong>. They call it noble there. We've got the other kind.</p>

<h3>10. The ones there's no cure for</h3>
<p>You'll see a vine in August that was perfectly well on Monday, and it's brown to the tips. It's <strong>esca</strong>, or one of its cousins. It got in at a pruning cut, years back, and it's been eating the wood since. There used to be something for it with arsenic in it, and they banned it in 2001, and I can see why. One vine in eight in France isn't bearing now, on account of that. Cut back to clean wood and bring up a new shoot from the bottom. It often works. Burn what you cut.</p>
<p>Then there's the red leaves in the fall, that the visitors photograph. If the veins have stayed green it's <strong>leafroll</strong>, a virus. It won't kill it. It just never ripens.</p>
<p>In America they've got <strong>Pierce's disease</strong>, that an insect called a <strong>sharpshooter</strong> carries, and there's no wine to speak of in half the South because of it. We've got one with a pretty name, <strong>flavescence dorée</strong>. There's a leafhopper. If they find it, they'll make you spray, and pull up what's got it, and they're quite right. It was in twenty-seven villages in Champagne in 2024 and sixty-six the year after.</p>
<p>The moths you can deal with. You hang up little brown capsules that smell of female moth, all over the vineyard, and the males go round and round and never find one. It's called <strong>sexual confusion</strong>. It's the only thing in here that's ever made your grandmother laugh.</p>

<h3>11. Hail, and so on</h3>
<p>It takes ten minutes, and it'll be your field and not the one next door. In Mendoza they've nets over everything. We weren't allowed them till 2018, as someone thought they'd change the taste. They don't.</p>
<p>In California they have the fires. The grapes look fine, and they taste fine, and then you make the wine and it comes out of hiding, and it's like licking a hearth.</p>

<h3>12. Whether to spray</h3>
<p>You'll have views on this, and you should. I've done it three ways.</p>
<p>With everything in the catalog it was easy, and the ground went like concrete. Then we did <strong>organic</strong>. It takes three years to change over. You've got sulfur and copper and a plow, and that's about it. And copper's a metal, and it stays. You're allowed twenty-eight kilos to the hectare in seven years, and in a wet year you can use up your share and still lose the crop. In 2025 they took half the products off the shelf. I don't know what you'll do about that. I'd like to have seen it.</p>
<p>The one down the hill's <strong>biodynamic</strong>. It's from some lectures that an Austrian called <strong>Rudolf Steiner</strong> gave in 1924. They bury a cow's horn full of manure in the fall, and dig it up in spring and stir it in water, and they go by the moon. When they've tested it against plain organic they've mostly found no difference, bar perhaps a bit more life in the soil. I'll tell you, though, that he's in his vines every day of the year, and looks at each of them, and his wine's better than mine. I've thought about that a good deal.</p>
<div class="fine"><p><b>What it says on the label.</b> <b>Sustainable</b> means less, not none; New Zealand has nearly its whole vineyard in one such scheme. In Europe "organic wine" may have some added sulfites in it. In the United States <b>"organic wine"</b> means <b>no added sulfites</b> at all, and one with some, up to 100 parts per million, is "made with organic grapes." The biodynamic stamps are Demeter and, for wine only, Biodyvin.</p></div>

<h3>13. September</h3>
<p>You'll be told what day to pick. There'll be a chart from the laboratory. Go and eat some.</p>
<p>We pick by hand, since it's steep, and it's twenty people and a cook, and they'll drink more than you'd believe. A <strong>machine</strong> would do it in a morning, and at night, when it's cool, and before the rain gets here. It straddles the row and shakes, and the berries fall off. There's nothing wrong with it. But you <strong>don't get a whole bunch</strong> from it, ever, so they can't use one in Champagne or Beaujolais.</p>
<table><tr><th></th><th>Hand harvest</th><th>Machine harvest</th></tr>
<tr><td>Strengths</td><td>Selection in the vineyard; whole bunches arrive intact; works on any slope</td><td>Fast, cheap, can pick at night when fruit is cool, can beat incoming rain</td></tr>
<tr><td>Limits</td><td>Slow, costly, needs a large crew</td><td>Shakes berries off the stems, so no whole bunches; needs flat or gentle land and trellised vines</td></tr>
<tr><td>Required for</td><td>Champagne, Beaujolais (carbonic maceration), botrytized wines picked in several passes, steep terraces</td><td>Common for Marlborough Sauvignon Blanc and most large-volume wine</td></tr></table>

<h3>14. The field at the top</h3>
<p>I've left that for you. It was too cold up there in my day, and nothing got ripe. My father had sheep on it. I've been up with a thermometer these last six summers, and I think that it's about right now, or it will be by the time there's a crop.</p>
<p>I don't know what you should plant. I'd have said more of the same. But you'll be the one drinking it, or your children will, and they're going to have a different sky. The stakes are in the barn. It's best done in April, and you'll want somebody to hold the string.</p>
`,
floor:`<p>Guests ask "is this organic?" constantly. Know the US distinction between "organic wine" (no added sulfites) and "made with organic grapes," and that many biodynamic estates never put certification on the label.</p>`,
analyst:`<p>Sample WSET Level 3 short answer (4 marks): "Why do growers use VSP?" Model points: even sun exposure on fruit, airflow reduces fungal disease, easier mechanization of pruning and harvest, consistent ripening.</p>`,
terms:[["VSP","Vertical shoot positioning; shoots trained upward between wires."],["Guyot","Cane-pruning system laying down one or two canes each year."],["Phylloxera","Root-feeding aphid; controlled by grafting onto American rootstocks."],["Noble rot","Botrytis cinerea in favorable conditions, concentrating sugars."],["Biodynamic","Organic farming plus Steiner preparations and a cosmic calendar."],["Pergola","Overhead training that lifts and shades the fruit."],["Kouloura","Santorini's basket-shaped vine, woven low against wind."],["Pierce's disease","Fatal bacterial disease spread by sharpshooter insects."],["Esca","A fungal trunk disease that slowly kills old vines."],["Cover crop","Plants sown between vine rows to hold soil and manage vigor."],["Sexual confusion","Pheromone capsules that stop grape moths from mating."]],
quiz:[
[1,"What is the main defense against phylloxera?","Grafting onto American rootstock",["Spraying copper and sulfur","Netting the vines in summer","Biodynamic preparations"],"No chemical cure exists; resistant roots are the answer."],
[2,"Which country is famous for largely ungrafted vineyards thanks to geographic isolation?","Chile",["France","Italy","Spain"],"Andes, desert, Pacific and Antarctic ice protect it."],
[2,"Why might a grower sprinkle water on vines during a spring frost?","Water gives off heat as it freezes, holding buds near 32°F",["Liquid water cannot fall below 40°F, so it warms the buds","The spray washes frost crystals off before they do harm","Wet soil reflects more sunlight onto the vines at dawn"],"The ice is not a blanket: protection lasts only while new water keeps freezing, so the sprinklers must run until the thaw."],
[1,"Noble rot is caused by:","Botrytis cinerea",["Powdery mildew","Phylloxera","Brettanomyces"],"Misty mornings and dry afternoons allow benign infection."],
[2,"Cane pruning (Guyot) differs from spur pruning because:","It lays down a new one-year cane each winter",["It leaves short spurs on a permanent arm","It is used only on free-standing bush vines","It is carried out in summer, not in winter"],"Burgundy is classic Guyot territory."],
[1,"Biodynamic farming is based on lectures by:","Rudolf Steiner",["Louis Pasteur","Émile Peynaud","Jules Guyot"],"Steiner lectured on agriculture in 1924."],
[3,"In the US, a wine labeled 'organic wine' (rather than 'made with organic grapes') must also:","Have no added sulfites",["Be biodynamic","Be aged in new oak","Be unfiltered"],"USDA organic wine prohibits added sulfites."],
[2,"Which arrived in Europe first?","Powdery mildew",["Phylloxera","Downy mildew","Pierce's disease"],"Powdery mildew in the 1840s, phylloxera in the 1860s, downy mildew after that."],
[2,"Downy mildew is treated mainly with:","Copper",["Sulfur","Pheromones","Grafting"],"Bordeaux mixture is copper sulfate and lime. Sulfur is for powdery mildew."],
[2,"Pergola training helps in Rías Baixas because it:","Lifts fruit above damp ground",["Protects vines from frost","Increases sugar ripeness","Allows machine harvesting"],"Air moves under the canopy, which cuts rot in a wet climate."],
[3,"Pierce's disease is spread by:","Sharpshooter insects",["Soil nematodes","Rain splash","Pruning shears"],"A bacterium, Xylella fastidiosa, carried by sharpshooters. Nematodes spread fanleaf virus."],
[2,"Machine harvesting cannot deliver:","Whole bunches",["Fruit picked at night","Cool fruit","A fast harvest"],"The machine shakes berries off the stems, so Champagne and Beaujolais are picked by hand."],
[2,"A cover crop between vine rows mainly:","Holds soil and curbs vigor",["Raises sugar in the grapes","Protects against hail","Replaces the need for pruning"],"It also adds organic matter. In dry regions it must not take too much water."]
]});
