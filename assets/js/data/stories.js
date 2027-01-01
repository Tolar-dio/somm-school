// ===== The reading side: every lesson worth opening for its own sake, under the title a reader would want. =====
// [lesson id, story title, one or two lines to open it with, place]. Order inside a shelf is the order it reads best.
const STORY_SHELVES = [
  ["The long view", "Where it all came from.", [
    ["h1", "Eight thousand years of looking for something to put it in", "A jar with a dancing man on it, a cave full of graves, a bottle nobody meant to invent. The whole history of wine, told by what it was kept in.", "Everywhere"],
    ["v4", "The summer they beat 1556", "Beaune has written down the date of its harvest since 1354. One year stood out for four and a half centuries, and in August 2026 it fell.", "Everywhere"]
  ]],
  ["Quarrels", "Families, neighbors, governments. Wine is mostly people disagreeing.", [
    ["r5c", "The mayor who banned flying saucers", "In 1954 no spacecraft of any nationality was to land in Châteauneuf-du-Pape. The decree still stands. They've always been particular about who gets on the hill.", "France"],
    ["r6b", "A chainsaw in his father's cellar", "In 1983 Elio Altare cut up the family's old Barolo casks, and was cut out of the will. People say it was about barrels.", "Italy"],
    ["r7", "Two horsemen and two roosters", "Florence starved its rooster, Siena fed theirs, and that's supposedly how the border of Chianti was drawn.", "Italy"],
    ["r8c", "The day Artadi walked out of Rioja", "One of Spain's most expensive wines took the word Rioja off its label. The vines didn't move an inch.", "Spain"],
    ["r3b", "Who decides how much Champagne there is", "Every July two sides who don't trust each other sit down in Épernay and agree on a number. With a riot, a comet and a confiscation.", "France"],
    ["r4c", "The great vineyard that won't say its name", "Clos Sainte Hune lies in the middle of a Grand Cru, and you won't find those words anywhere on the bottle.", "France"],
    ["r7d", "The man who gave up being clever", "Josko Gravner had the best cellar in Friuli. He flew to California in 1987 to see the future, and came home low.", "Italy"]
  ]],
  ["Disasters", "And what somebody planted afterward.", [
    ["r8", "The old vines nobody could afford to replace", "Spain has more vineyard than any country on earth, and has torn out nearly half of it since 1980. What was left is why people are excited.", "Spain"],
    ["r4d", "The night a mountain fell on Savoie", "November 1248. For generations nobody went near the rubble. Then somebody tried a vine in it.", "France"],
    ["r13", "The six ends of California", "An insect, an act of Congress, the same insect again, smoke. Each time somebody walked out and planted something better.", "United States"],
    ["r2c", "Skiing on a Grand Cru", "By the winter of 1956 there was so little left of Chablis that people say they skied down the best of it.", "France"],
    ["r14b", "How to kill a grapevine", "It's surprisingly hard. North America, by cause of death.", "United States"],
    ["r5", "It would be simpler not to grow grapes here", "A cliff, a gale, a field of boulders, swindlers. The Rhône did it anyway, and the wines taste of the trouble.", "France"],
    ["r12", "A museum of ten small things", "A twig, a lizard, a spoon. Austria, Hungary and Greece each lost their wine and found it again, and these were in the room.", "Austria, Hungary, Greece"],
    ["r5d", "The coast that chose pink", "The south of France used to make wine the way other places dug coal. Then it had to think of something else.", "France"]
  ]],
  ["The lay of the land", "Rivers, fog, rock, and the people who read them.", [
    ["r2", "The hill you could drive past", "A long, low slope south of Dijon, not much to look at. It took the monks several hundred years to see what was in it.", "France"],
    ["r2b", "Three days on foot through Burgundy", "There's a tractor road above the villages, and anyone may walk on it. Keep the slope on your right.", "France"],
    ["r16", "A line across South America", "Beach, fog, vines, the highest mountain outside Asia, desert, vines, ocean. All you need is an altimeter.", "Chile and Argentina"],
    ["r16b", "Ten holes in the ground", "Climb down into a pit the size of a grave and look at the wall. It'll tell you what the wine tastes like.", "Chile and Argentina"],
    ["r15", "Digging down through Australia", "The top layer's loud and recent. A long way under it is a patch of the Barossa that hasn't been disturbed since 1843.", "Australia and New Zealand"],
    ["r15c", "The country named after water", "New Zealand river by river, with a customs man, a gumboot and a gravel pit that turned out to be worth a fortune.", "Australia and New Zealand"],
    ["r11b", "Look at it from the other bank", "German vineyards are tipped up toward you, and there's usually a bench. Sit there an hour.", "Germany"],
    ["r14", "Three men who were told they were wrong", "A geologist with a flood nobody believed in, a boy with three thousand cuttings, and a Ukrainian washing dishes.", "United States"],
    ["r4b", "One river, two rocks", "Two bottles from the same bank of the same river, the same grape, and your friend will swear they're different.", "France"],
    ["r7c", "How high, on what, and who said so", "Three questions that open nearly every bottle in Tuscany, and then over the mountains to where the lunch is just as good.", "Italy"],
    ["r1c", "The Bordeaux nobody shows you", "Woods, Romanesque churches, growers who drive their own tractors, and Merlot at a fraction of the famous price.", "France"],
    ["f13", "Can you taste the rock?", "In 2016 a Welsh geologist told fifty-eight wine experts that they couldn't. The growers were right all the same, and it took three fields at Saint-Émilion to show how.", "Everywhere"]
  ]],
  ["You're invited", "Pull up a chair.", [
    ["r12b", "Nine toasts at a Georgian table", "You don't sip. You wait for the tamada to stand up and say what you're drinking to.", "Georgia and the East"],
    ["r12c", "Awkward questions about Austria", "The ones people ask at a table of eight, with a short answer for the table and a long one for you.", "Austria, Hungary, Greece"],
    ["r15b", "The very quiet, very white room", "A day at an Australian wine show, tasting blind, class by class. Only the stewards know what anything is.", "Australia and New Zealand"],
    ["r12d", "Greece from alpha to omega", "The label's in Greek and you know half the letters already. An afternoon will do the rest.", "Austria, Hungary, Greece"]
  ]],
  ["Lives", "Of people, casks and one very old farmyard.", [
    ["r3", "The widow who ran the blockade", "June 1814. Barbe-Nicole Clicquot puts 10,550 bottles on a Dutch ship before anyone's sure the war is over.", "France"],
    ["r9", "Thirty years in the life of a cask", "Follow one cartload of grapes through Jerez, from a hot September morning to something you could sit beside for an hour.", "Spain"],
    ["r13b", "Two in the morning, in the vines", "Follow the night harvest up and down California, from August to November, with the lights on.", "United States"],
    ["r5b", "Twelve rows behind a farmhouse", "Planted about 1830, never grafted. Seven of the grapes in there aren't rare. They're unknown.", "France"],
    ["r18", "The general and the empty field", "In 1951 he looked out of his dining room window and thought he might try a vineyard. In Hampshire.", "England and beyond"],
    ["r1", "Samuel Pepys and the first famous name", "In 1663 a civil servant in a London tavern wrote down what he'd drunk. Bordeaux had just invented the brand.", "France"],
    ["r1b", "The farms behind the famous list", "In 1855 some brokers ranked Bordeaux in about two weeks. Every name on it is a farm, and no two of the farms are alike.", "France"],
    ["r10", "The number painted on the tree", "It's the year they peeled the bark. Nobody may touch it for nine more. Portugal is good at waiting.", "Portugal"],
    ["r10b", "What a river's wine is worth", "A piece of paper, some granite posts, and an island where the wine is improved by being cooked.", "Portugal"],
    ["r11", "The horseman who came late", "He was two weeks overdue and the grapes had rotted. Germany has been taking lateness seriously ever since.", "Germany"],
    ["r6", "A year on a painted wall", "In a tower at Trento there's a room painted with the months, about 1400. Northern Italy, January to December.", "Italy"],
    ["r12e", "The cow that stood in two countries", "In 1947 they painted a border through a farmyard. Some villages here have had four countries and never moved.", "Georgia and the East"],
    ["r8b", "The best bottle Hugh Johnson ever drank", "It wasn't a Lafite. It was a sweet white from the hills behind Málaga, and that kind of wine had been extinct for a century.", "Spain"],
    ["r17", "Things you were not allowed to do", "South Africa and Canada, told as a list of what was forbidden. Some of it was wicked and some of it was only silly.", "South Africa and Canada"],
    ["r17b", "The other date on the bottle", "Some South African labels tell you the year the vines went in. It turns out to be the history of the country.", "South Africa and Canada"]
  ]],
  ["How on earth do they do that", "The making of it, when you're curious.", [
    ["f4", "The vine has no interest in wine", "It wants a tree to climb and a bird to eat its fruit. A year in the vineyard is somebody standing in the way of that.", "Everywhere"],
    ["f5", "Last Tuesday and your grandfather", "Pick up a vine in a pot and carry it round the world. It's the same plant every time, and never the same wine.", "Everywhere"],
    ["f6", "Guessing for people not yet born", "A grower's notebook, left on a shelf in the barn for whoever comes after him.", "Everywhere"],
    ["f7", "One bunch of grapes, three colors", "A truck of black grapes backs up at seven in the morning. By next year it's a white wine, a pink one and a red one.", "Everywhere"],
    ["f8", "The life of an oak", "From an acorn in about 1820 to a flowerpot outside a restaurant. There's some wine in the middle.", "Everywhere"],
    ["f9", "A list of things that went wrong", "It fizzed. It exploded. It was full of mud. Put the troubles in order and you've got Champagne.", "Everywhere"],
    ["sp1", "Why Champagne is so fussy", "Every rule has a reason: it was cold, the ground was peculiar, or somebody once cheated.", "France"],
    ["f10", "Rot, frost and brandy", "Start with a hundred kilos of grapes. See how many bottles are left once somebody's made it sweet.", "Everywhere"],
    ["fo1", "What everybody knew about Sherry", "It has to be fortified. It hasn't got a year. It'll keep for ever. Then somebody checked.", "Spain"],
    ["fo2", "How to ruin a wine", "Leave it in the sun. Put it under a tin roof. Send it to sea. Then have a glass.", "Everywhere"],
    ["f12", "The argument in the wine bar", "It began with a chemist who trained his nose with the perfumers of Grasse. Then came the bars, the mouse, and the quarrel. A fair hearing for both sides.", "Everywhere"],
    ["f14", "How long is a rosé?", "No time at all, two hours, eight, twenty. You can make every pink wine in the world with a watch.", "Everywhere"]
  ]],
  ["The grapes", "Meet them one at a time.", [
    ["g1", "The white grapes, from loudest to quietest", "One you could name across a room, one that was found in a rosebush, one that lived for a century under the wrong name, and one you've drunk without knowing.", "Everywhere"],
    ["g2", "The red grapes: dye, leather and time", "A dyer's color and a tanner's grip, and what they do to each other in the dark.", "Everywhere"],
    ["g3", "The ones that never left home", "An ad in the paper, two sermons, an illegal vineyard, and a grape that was down to its last vine.", "Everywhere"],
    ["g4", "One vine, six names", "Wrong labels, a missing mother in Brittany, a breeder who was mistaken, and how a red grape turns white.", "Everywhere"]
  ]],
  ["Other bottles", "It isn't all grapes.", [
    ["b1", "Catching what boils first", "Some of what's in the pot can fly. The rest has to be put in afterward.", "Everywhere"],
    ["b4", "Grain, fire and a long argument", "What there is to know about whisky fits in a sentence. People have fallen out for life over the rest.", "Everywhere"],
    ["b5", "Thin wine, slow agave, leftover sugar", "Cognac, agave, rum and gin, and the unpromising things they started as.", "Everywhere"],
    ["b2", "Finding the key to the starch", "Grapes turn into wine by themselves. Barley and rice have to be talked into it.", "Everywhere"],
    ["b6", "Doctor's orders", "Vermouth, amaro, absinthe. Nearly all of it was once prescribed.", "Everywhere"],
    ["b3", "The first drink and the last", "One's there to make you hungry. The other's there to tell you, kindly, that it's late.", "Everywhere"]
  ]],
  ["Your own table", "For when there's a bottle open.", [
    ["s4", "What dinner does to the wine", "Lemon, salt, sugar, chili. The food changes the glass more than the glass changes the food.", "Everywhere"],
    ["s9", "Who says it goes with that?", "Sauternes with the fish, Champagne with the cake. The rules keep changing, and nobody's right about the cheese.", "Everywhere"],
    ["s3", "What to worry about, in order", "Heat, a great deal. Light, more than you do. The special glass, less than they'd like.", "Everywhere"]
  ]]
];
