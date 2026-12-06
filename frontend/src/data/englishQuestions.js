const englishQuestions = [
  {
    number: 1,
    question: "Choose the correct article: He is ___ honest man.",
    options: ["A","An","The","No article"],
    correctAnswer: 1
  },
  {
    number: 2,
    question: "She ___ to school every day.",
    options: ["Go","Goes","Going","Gone"],
    correctAnswer: 1
  },
  {
    number: 3,
    question: "What is the plural of \"Child\"?",
    options: ["Childs","Childes","Children","Childrens"],
    correctAnswer: 2
  },
  {
    number: 4,
    question: "Choose the correct spelling.",
    options: ["Beautifull","Beautiful","Beutiful","Beautifool"],
    correctAnswer: 1
  },
  {
    number: 5,
    question: "He is good ___ Mathematics.",
    options: ["In","On","At","By"],
    correctAnswer: 2
  },
  {
    number: 6,
    question: "Identify the noun in the sentence: \"Ali plays cricket.\"",
    options: ["Ali","Plays","The","None"],
    correctAnswer: 0
  },
  {
    number: 7,
    question: "What is the past tense of \"Go\"?",
    options: ["Goed","Gone","Went","Going"],
    correctAnswer: 2
  },
  {
    number: 8,
    question: "Choose the correct pronoun: Ahmed and ___ are friends.",
    options: ["Me","I","Mine","Myself"],
    correctAnswer: 1
  },
  {
    number: 9,
    question: "The opposite of \"Hot\" is:",
    options: ["Warm","Cold","Heat","Fire"],
    correctAnswer: 1
  },
  {
    number: 10,
    question: "She has been working ___ morning.",
    options: ["For","Since","From","At"],
    correctAnswer: 1
  },
  {
    number: 11,
    question: "Identify the adjective: \"He is an intelligent boy.\"",
    options: ["He","Is","Intelligent","Boy"],
    correctAnswer: 2
  },
  {
    number: 12,
    question: "What is the plural of \"Mouse\"?",
    options: ["Mouses","Mices","Mice","Mouse"],
    correctAnswer: 2
  },
  {
    number: 13,
    question: "Choose the correct sentence.",
    options: ["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],
    correctAnswer: 2
  },
  {
    number: 14,
    question: "What is the past participle of \"Write\"?",
    options: ["Wrote","Written","Writing","Writes"],
    correctAnswer: 1
  },
  {
    number: 15,
    question: "I am interested ___ learning English.",
    options: ["On","At","In","By"],
    correctAnswer: 2
  },
  {
    number: 16,
    question: "Identify the verb: \"Birds fly in the sky.\"",
    options: ["Birds","Fly","Sky","The"],
    correctAnswer: 1
  },
  {
    number: 17,
    question: "Choose the correct article: I saw ___ elephant.",
    options: ["A","An","The","No article"],
    correctAnswer: 1
  },
  {
    number: 18,
    question: "What is the comparative degree of \"Good\"?",
    options: ["Gooder","Best","Better","More good"],
    correctAnswer: 2
  },
  {
    number: 19,
    question: "What is the superlative degree of \"Tall\"?",
    options: ["Taller","Tallest","More tall","Most taller"],
    correctAnswer: 1
  },
  {
    number: 20,
    question: "They ___ playing football now.",
    options: ["Is","Am","Are","Be"],
    correctAnswer: 2
  },
  {
    number: 21,
    question: "What is the feminine of \"King\"?",
    options: ["Queen","Princess","Lady","Woman"],
    correctAnswer: 0
  },
  {
    number: 22,
    question: "Choose the correct preposition: The book is ___ the table.",
    options: ["In","On","At","By"],
    correctAnswer: 1
  },
  {
    number: 23,
    question: "What is the opposite of \"Victory\"?",
    options: ["Success","Defeat","Achievement","Win"],
    correctAnswer: 1
  },
  {
    number: 24,
    question: "Identify the adverb: \"He runs quickly.\"",
    options: ["He","Runs","Quickly","None"],
    correctAnswer: 2
  },
  {
    number: 25,
    question: "What is the plural of \"Foot\"?",
    options: ["Foots","Feets","Feet","Footes"],
    correctAnswer: 2
  },
  {
    number: 26,
    question: "Neither Ali nor Ahmed ___ present.",
    options: ["Are","Were","Is","Have"],
    correctAnswer: 2
  },
  {
    number: 27,
    question: "Choose the correct form: She ___ a letter yesterday.",
    options: ["Write","Writes","Wrote","Written"],
    correctAnswer: 2
  },
  {
    number: 28,
    question: "What is the opposite of \"Ancient\"?",
    options: ["Old","Modern","Historic","Past"],
    correctAnswer: 1
  },
  {
    number: 29,
    question: "He is afraid ___ dogs.",
    options: ["From","Of","At","On"],
    correctAnswer: 1
  },
  {
    number: 30,
    question: "What is the past tense of \"Buy\"?",
    options: ["Buyed","Bought","Buying","Buys"],
    correctAnswer: 1
  },
  {
    number: 31,
    question: "Choose the correct sentence.",
    options: ["I has a car.","I have a car.","I having a car.","I had have a car."],
    correctAnswer: 1
  },
  {
    number: 32,
    question: "What is the plural of \"Woman\"?",
    options: ["Womans","Women","Womens","Womanes"],
    correctAnswer: 1
  },
  {
    number: 33,
    question: "Identify the conjunction: \"Ali and Ahmed are brothers.\"",
    options: ["Ali","And","Brothers","Are"],
    correctAnswer: 1
  },
  {
    number: 34,
    question: "What is the opposite of \"Generous\"?",
    options: ["Kind","Helpful","Selfish","Friendly"],
    correctAnswer: 2
  },
  {
    number: 35,
    question: "He arrived ___ 8 o'clock.",
    options: ["In","On","At","By"],
    correctAnswer: 2
  },
  {
    number: 36,
    question: "Choose the correct form: They ___ finished their work.",
    options: ["Has","Have","Is","Was"],
    correctAnswer: 1
  },
  {
    number: 37,
    question: "What is the past participle of \"Eat\"?",
    options: ["Ate","Eaten","Eating","Eats"],
    correctAnswer: 1
  },
  {
    number: 38,
    question: "Identify the pronoun: \"She is my sister.\"",
    options: ["She","Is","My","Sister"],
    correctAnswer: 0
  },
  {
    number: 39,
    question: "What is the opposite of \"Expand\"?",
    options: ["Increase","Extend","Contract","Grow"],
    correctAnswer: 2
  },
  {
    number: 40,
    question: "Choose the correct spelling.",
    options: ["Recieve","Receive","Receeve","Receve"],
    correctAnswer: 1
  },
  {
    number: 41,
    question: "He ___ cricket every Sunday.",
    options: ["Play","Plays","Playing","Played"],
    correctAnswer: 1
  },
  {
    number: 42,
    question: "I ___ my homework now.",
    options: ["Do","Did","Am doing","Done"],
    correctAnswer: 2
  },
  {
    number: 43,
    question: "They ___ to Karachi yesterday.",
    options: ["Go","Goes","Went","Gone"],
    correctAnswer: 2
  },
  {
    number: 44,
    question: "She ___ already eaten lunch.",
    options: ["Have","Has","Is","Was"],
    correctAnswer: 1
  },
  {
    number: 45,
    question: "I ___ here for five years.",
    options: ["Live","Lived","Have lived","Am live"],
    correctAnswer: 2
  },
  {
    number: 46,
    question: "He ___ when I called him.",
    options: ["Sleeps","Was sleeping","Has slept","Sleep"],
    correctAnswer: 1
  },
  {
    number: 47,
    question: "By next year, I ___ my degree.",
    options: ["Complete","Completed","Will have completed","Completing"],
    correctAnswer: 2
  },
  {
    number: 48,
    question: "She ___ English since morning.",
    options: ["Studies","Studied","Has been studying","Is study"],
    correctAnswer: 2
  },
  {
    number: 49,
    question: "They ___ football at this time tomorrow.",
    options: ["Play","Played","Will be playing","Have played"],
    correctAnswer: 2
  },
  {
    number: 50,
    question: "The sun ___ in the east.",
    options: ["Rise","Rises","Rising","Rose"],
    correctAnswer: 1
  },
  {
    number: 51,
    question: "I ___ him before.",
    options: ["Never met","Have never met","Never meet","Am never meeting"],
    correctAnswer: 1
  },
  {
    number: 52,
    question: "When I reached the station, the train ___.",
    options: ["Leaves","Has left","Had left","Leaving"],
    correctAnswer: 2
  },
  {
    number: 53,
    question: "He ___ TV at the moment.",
    options: ["Watches","Watched","Is watching","Watch"],
    correctAnswer: 2
  },
  {
    number: 54,
    question: "We ___ our work before sunset.",
    options: ["Will finish","Finished","Finishing","Have finish"],
    correctAnswer: 0
  },
  {
    number: 55,
    question: "She usually ___ tea in the morning.",
    options: ["Drink","Drinks","Drinking","Drank"],
    correctAnswer: 1
  },
  {
    number: 56,
    question: "It ___ since morning.",
    options: ["Rains","Rained","Has been raining","Rain"],
    correctAnswer: 2
  },
  {
    number: 57,
    question: "I ___ a book last night.",
    options: ["Read","Reads","Reading","Have read"],
    correctAnswer: 0
  },
  {
    number: 58,
    question: "He ___ in this office since 2020.",
    options: ["Works","Worked","Has been working","Work"],
    correctAnswer: 2
  },
  {
    number: 59,
    question: "They ___ dinner when we arrived.",
    options: ["Have","Were having","Are having","Had have"],
    correctAnswer: 1
  },
  {
    number: 60,
    question: "By 10 PM, she ___ the assignment.",
    options: ["Will complete","Will have completed","Completes","Completing"],
    correctAnswer: 1
  },
  {
    number: 61,
    question: "I ___ to school every day.",
    options: ["Am going","Go","Went","Gone"],
    correctAnswer: 1
  },
  {
    number: 62,
    question: "He ___ his keys yesterday.",
    options: ["Loses","Lost","Losing","Lose"],
    correctAnswer: 1
  },
  {
    number: 63,
    question: "We ___ for you for two hours.",
    options: ["Wait","Waited","Have been waiting","Are wait"],
    correctAnswer: 2
  },
  {
    number: 64,
    question: "She ___ a song right now.",
    options: ["Sings","Sang","Is singing","Has sing"],
    correctAnswer: 2
  },
  {
    number: 65,
    question: "If it rains, we ___ at home.",
    options: ["Stayed","Stay","Will stay","Staying"],
    correctAnswer: 2
  },
  {
    number: 66,
    question: "He ___ before I arrived.",
    options: ["Leaves","Left","Had left","Has leave"],
    correctAnswer: 2
  },
  {
    number: 67,
    question: "I ___ him tomorrow.",
    options: ["Met","Meet","Will meet","Meeting"],
    correctAnswer: 2
  },
  {
    number: 68,
    question: "The students ___ their exam now.",
    options: ["Take","Took","Are taking","Has taken"],
    correctAnswer: 2
  },
  {
    number: 69,
    question: "She ___ here for ten years before moving.",
    options: ["Lived","Had lived","Lives","Has live"],
    correctAnswer: 1
  },
  {
    number: 70,
    question: "He ___ not come to school yesterday.",
    options: ["Do","Does","Did","Has"],
    correctAnswer: 2
  },
  {
    number: 71,
    question: "He was born ___ 2005.",
    options: ["At","On","In","By"],
    correctAnswer: 2
  },
  {
    number: 72,
    question: "The train arrived ___ time.",
    options: ["On","In","At","By"],
    correctAnswer: 3
  },
  {
    number: 73,
    question: "She is married ___ a doctor.",
    options: ["With","To","By","At"],
    correctAnswer: 1
  },
  {
    number: 74,
    question: "He is suffering ___ fever.",
    options: ["Of","From","At","By"],
    correctAnswer: 1
  },
  {
    number: 75,
    question: "I prefer tea ___ coffee.",
    options: ["Than","To","From","Over"],
    correctAnswer: 1
  },
  {
    number: 76,
    question: "He jumped ___ the river.",
    options: ["Into","On","At","Over"],
    correctAnswer: 0
  },
  {
    number: 77,
    question: "The teacher is sitting ___ the students.",
    options: ["Among","Between","Into","Across"],
    correctAnswer: 0
  },
  {
    number: 78,
    question: "Divide the money ___ the two brothers.",
    options: ["Among","Between","In","Across"],
    correctAnswer: 1
  },
  {
    number: 79,
    question: "He is senior ___ me.",
    options: ["Than","From","To","With"],
    correctAnswer: 2
  },
  {
    number: 80,
    question: "She is fond ___ music.",
    options: ["At","Of","On","For"],
    correctAnswer: 1
  },
  {
    number: 81,
    question: "I have been waiting ___ two hours.",
    options: ["Since","For","From","At"],
    correctAnswer: 0
  },
  {
    number: 82,
    question: "He came ___ bus.",
    options: ["By","On","In","At"],
    correctAnswer: 2
  },
  {
    number: 83,
    question: "We go to school ___ Monday.",
    options: ["In","At","On","By"],
    correctAnswer: 1
  },
  {
    number: 84,
    question: "He is looking ___ his lost book.",
    options: ["At","For","On","Into"],
    correctAnswer: 1
  },
  {
    number: 85,
    question: "Choose the correct article: ___ sun rises in the east.",
    options: ["A","An","The","No article"],
    correctAnswer: 2
  },
  {
    number: 86,
    question: "He is ___ university student.",
    options: ["A","An","The","No article"],
    correctAnswer: 0
  },
  {
    number: 87,
    question: "I saw ___ one-eyed man.",
    options: ["A","An","The","No article"],
    correctAnswer: 2
  },
  {
    number: 88,
    question: "Neither Ali ___ Ahmed came.",
    options: ["Or","Nor","And","But"],
    correctAnswer: 2
  },
  {
    number: 89,
    question: "Work hard ___ you will fail.",
    options: ["And","But","Or","Because"],
    correctAnswer: 2
  },
  {
    number: 90,
    question: "He is poor ___ honest.",
    options: ["And","But","Or","So"],
    correctAnswer: 1
  },
  {
    number: 91,
    question: "I will wait ___ you arrive.",
    options: ["Until","Because","Although","Unless"],
    correctAnswer: 0
  },
  {
    number: 92,
    question: "He failed ___ he did not work hard.",
    options: ["Although","Because","But","Or"],
    correctAnswer: 1
  },
  {
    number: 93,
    question: "___ it was raining, we went outside.",
    options: ["Because","Although","Unless","So"],
    correctAnswer: 1
  },
  {
    number: 94,
    question: "He is both intelligent ___ hardworking.",
    options: ["Or","But","And","Nor"],
    correctAnswer: 1
  },
  {
    number: 95,
    question: "You cannot pass ___ you work hard.",
    options: ["If","Unless","Because","Although"],
    correctAnswer: 2
  },
  {
    number: 96,
    question: "He has been absent ___ Monday.",
    options: ["For","Since","From","At"],
    correctAnswer: 1
  },
  {
    number: 97,
    question: "She divided the cake ___ four children.",
    options: ["Between","Among","Into","Across"],
    correctAnswer: 1
  },
  {
    number: 98,
    question: "He is capable ___ doing this work.",
    options: ["Of","At","On","With"],
    correctAnswer: 1
  },
  {
    number: 99,
    question: "I am looking forward ___ meeting you.",
    options: ["For","To","At","On"],
    correctAnswer: 1
  },
  {
    number: 100,
    question: "He died ___ cancer.",
    options: ["From","Of","By","At"],
    correctAnswer: 3
  },
  {
    number: 101,
    question: "Synonym of \"Happy\":",
    options: ["Sad","Glad","Angry","Tired"],
    correctAnswer: 1
  },
  {
    number: 102,
    question: "Antonym of \"Brave\":",
    options: ["Courageous","Bold","Cowardly","Strong"],
    correctAnswer: 2
  },
  {
    number: 103,
    question: "Synonym of \"Begin\":",
    options: ["Start","End","Stop","Finish"],
    correctAnswer: 0
  },
  {
    number: 104,
    question: "Antonym of \"Accept\":",
    options: ["Receive","Reject","Agree","Allow"],
    correctAnswer: 1
  },
  {
    number: 105,
    question: "Synonym of \"Rapid\":",
    options: ["Slow","Fast","Weak","Late"],
    correctAnswer: 1
  },
  {
    number: 106,
    question: "Antonym of \"Victory\":",
    options: ["Win","Success","Defeat","Achievement"],
    correctAnswer: 2
  },
  {
    number: 107,
    question: "Synonym of \"Difficult\":",
    options: ["Easy","Hard","Simple","Clear"],
    correctAnswer: 1
  },
  {
    number: 108,
    question: "Antonym of \"Increase\":",
    options: ["Expand","Grow","Decrease","Improve"],
    correctAnswer: 2
  },
  {
    number: 109,
    question: "Synonym of \"Intelligent\":",
    options: ["Foolish","Clever","Weak","Lazy"],
    correctAnswer: 1
  },
  {
    number: 110,
    question: "Antonym of \"Ancient\":",
    options: ["Old","Historic","Modern","Traditional"],
    correctAnswer: 2
  },
  {
    number: 111,
    question: "Synonym of \"Wealthy\":",
    options: ["Poor","Rich","Weak","Hungry"],
    correctAnswer: 1
  },
  {
    number: 112,
    question: "Antonym of \"Permanent\":",
    options: ["Fixed","Temporary","Stable","Lasting"],
    correctAnswer: 1
  },
  {
    number: 113,
    question: "Synonym of \"Silent\":",
    options: ["Noisy","Quiet","Loud","Active"],
    correctAnswer: 0
  },
  {
    number: 114,
    question: "Antonym of \"Generous\":",
    options: ["Kind","Helpful","Selfish","Friendly"],
    correctAnswer: 2
  },
  {
    number: 115,
    question: "Synonym of \"Assist\":",
    options: ["Help","Refuse","Ignore","Stop"],
    correctAnswer: 2
  },
  {
    number: 116,
    question: "Antonym of \"Expand\":",
    options: ["Increase","Extend","Contract","Spread"],
    correctAnswer: 2
  },
  {
    number: 117,
    question: "Synonym of \"Accurate\":",
    options: ["Wrong","Correct","False","Weak"],
    correctAnswer: 0
  },
  {
    number: 118,
    question: "Antonym of \"Optimistic\":",
    options: ["Hopeful","Positive","Pessimistic","Confident"],
    correctAnswer: 2
  },
  {
    number: 119,
    question: "Synonym of \"Famous\":",
    options: ["Unknown","Popular","Ordinary","Hidden"],
    correctAnswer: 2
  },
  {
    number: 120,
    question: "Antonym of \"Artificial\":",
    options: ["Natural","Fake","False","Man-made"],
    correctAnswer: 2
  },
  {
    number: 121,
    question: "Synonym of \"Abandon\":",
    options: ["Leave","Keep","Hold","Save"],
    correctAnswer: 1
  },
  {
    number: 122,
    question: "Antonym of \"Transparent\":",
    options: ["Clear","Visible","Opaque","Bright"],
    correctAnswer: 2
  },
  {
    number: 123,
    question: "Synonym of \"Purchase\":",
    options: ["Sell","Buy","Give","Borrow"],
    correctAnswer: 2
  },
  {
    number: 124,
    question: "Antonym of \"Maximum\":",
    options: ["Highest","Greatest","Minimum","Largest"],
    correctAnswer: 0
  },
  {
    number: 125,
    question: "Synonym of \"Precious\":",
    options: ["Valuable","Cheap","Ordinary","Useless"],
    correctAnswer: 2
  },
  {
    number: 126,
    question: "Antonym of \"Freedom\":",
    options: ["Liberty","Independence","Slavery","Choice"],
    correctAnswer: 2
  },
  {
    number: 127,
    question: "Synonym of \"Courage\":",
    options: ["Fear","Bravery","Weakness","Anger"],
    correctAnswer: 0
  },
  {
    number: 128,
    question: "Antonym of \"Polite\":",
    options: ["Respectful","Gentle","Rude","Kind"],
    correctAnswer: 2
  },
  {
    number: 129,
    question: "Synonym of \"Huge\":",
    options: ["Tiny","Enormous","Small","Narrow"],
    correctAnswer: 1
  },
  {
    number: 130,
    question: "Antonym of \"Victory\":",
    options: ["Triumph","Success","Defeat","Glory"],
    correctAnswer: 2
  },
  {
    number: 131,
    question: "Synonym of \"Vacant\":",
    options: ["Empty","Full","Busy","Occupied"],
    correctAnswer: 0
  },
  {
    number: 132,
    question: "Antonym of \"Guilty\":",
    options: ["Responsible","Innocent","Criminal","Wrong"],
    correctAnswer: 1
  },
  {
    number: 133,
    question: "Synonym of \"Permit\":",
    options: ["Allow","Refuse","Deny","Prevent"],
    correctAnswer: 0
  },
  {
    number: 134,
    question: "Antonym of \"Broad\":",
    options: ["Wide","Large","Narrow","Huge"],
    correctAnswer: 1
  },
  {
    number: 135,
    question: "Synonym of \"Observe\":",
    options: ["Ignore","Notice","Forget","Hide"],
    correctAnswer: 1
  },
  {
    number: 136,
    question: "Antonym of \"Compulsory\":",
    options: ["Necessary","Mandatory","Optional","Required"],
    correctAnswer: 2
  },
  {
    number: 137,
    question: "Synonym of \"Rapidly\":",
    options: ["Slowly","Quickly","Carefully","Quietly"],
    correctAnswer: 1
  },
  {
    number: 138,
    question: "Antonym of \"Success\":",
    options: ["Achievement","Failure","Victory","Progress"],
    correctAnswer: 0
  },
  {
    number: 139,
    question: "Synonym of \"Liberty\":",
    options: ["Freedom","Restriction","Control","Captivity"],
    correctAnswer: 0
  },
  {
    number: 140,
    question: "Antonym of \"Major\":",
    options: ["Important","Main","Minor","Great"],
    correctAnswer: 2
  },
  {
    number: 141,
    question: "Change into passive voice: \"Ali writes a letter.\"",
    options: ["A letter is written by Ali.","A letter was written by Ali.","A letter has written by Ali.","A letter wrote by Ali."],
    correctAnswer: 0
  },
  {
    number: 142,
    question: "Change into passive voice: \"She cooked food.\"",
    options: ["Food is cooked by her.","Food was cooked by her.","Food has cooked by her.","Food cooks by her."],
    correctAnswer: 1
  },
  {
    number: 143,
    question: "Change into active voice: \"The work was done by him.\"",
    options: ["He does the work.","He did the work.","He has done the work.","He is doing the work."],
    correctAnswer: 1
  },
  {
    number: 144,
    question: "Change into passive voice: \"They are playing cricket.\"",
    options: ["Cricket is played by them.","Cricket was played by them.","Cricket is being played by them.","Cricket has been played by them."],
    correctAnswer: 2
  },
  {
    number: 145,
    question: "Change into passive voice: \"He will buy a car.\"",
    options: ["A car is bought by him.","A car was bought by him.","A car will be bought by him.","A car has been bought by him."],
    correctAnswer: 2
  },
  {
    number: 146,
    question: "Change into active voice: \"The room is cleaned by Sara.\"",
    options: ["Sara cleaned the room.","Sara cleans the room.","Sara is cleaning the room.","Sara has cleaned the room."],
    correctAnswer: 1
  },
  {
    number: 147,
    question: "Change into passive voice: \"The teacher teaches English.\"",
    options: ["English was taught by the teacher.","English is taught by the teacher.","English has taught by the teacher.","English teaches by the teacher."],
    correctAnswer: 1
  },
  {
    number: 148,
    question: "Change into passive voice: \"He has completed the task.\"",
    options: ["The task was completed by him.","The task is completed by him.","The task has been completed by him.","The task had completed by him."],
    correctAnswer: 2
  },
  {
    number: 149,
    question: "Change into active voice: \"The match was won by Pakistan.\"",
    options: ["Pakistan wins the match.","Pakistan won the match.","Pakistan has won the match.","Pakistan is winning the match."],
    correctAnswer: 1
  },
  {
    number: 150,
    question: "Change into passive voice: \"Open the door.\"",
    options: ["Let the door be opened.","The door is opened.","The door was opened.","Let the door opened."],
    correctAnswer: 1
  },
  {
    number: 151,
    question: "Change into passive voice: \"They have built a house.\"",
    options: ["A house was built by them.","A house is built by them.","A house has been built by them.","A house had built by them."],
    correctAnswer: 1
  },
  {
    number: 152,
    question: "Change into passive voice: \"The police arrested the thief.\"",
    options: ["The thief is arrested by the police.","The thief was arrested by the police.","The thief has arrested by the police.","The thief arrested the police."],
    correctAnswer: 1
  },
  {
    number: 153,
    question: "Change into active voice: \"The letter will be sent by him.\"",
    options: ["He sent the letter.","He sends the letter.","He will send the letter.","He has sent the letter."],
    correctAnswer: 2
  },
  {
    number: 154,
    question: "Change into passive voice: \"She is writing a story.\"",
    options: ["A story is written by her.","A story was written by her.","A story is being written by her.","A story has been written by her."],
    correctAnswer: 2
  },
  {
    number: 155,
    question: "Change into passive voice: \"The students solved the problem.\"",
    options: ["The problem is solved by the students.","The problem was solved by the students.","The problem has solved by the students.","The problem solves by the students."],
    correctAnswer: 2
  },
  {
    number: 156,
    question: "Change into active voice: \"The cake was made by my mother.\"",
    options: ["My mother makes the cake.","My mother made the cake.","My mother is making the cake.","My mother has made the cake."],
    correctAnswer: 1
  },
  {
    number: 157,
    question: "Change into passive voice: \"He can solve this question.\"",
    options: ["This question can be solved by him.","This question could solved by him.","This question is solved by him.","This question was solved by him."],
    correctAnswer: 0
  },
  {
    number: 158,
    question: "Change into passive voice: \"Someone stole my bag.\"",
    options: ["My bag is stolen.","My bag was stolen.","My bag has stolen.","My bag stole."],
    correctAnswer: 1
  },
  {
    number: 159,
    question: "Change into passive voice: \"The company will announce the result.\"",
    options: ["The result is announced by the company.","The result was announced by the company.","The result will be announced by the company.","The result has announced by the company."],
    correctAnswer: 2
  },
  {
    number: 160,
    question: "Change into active voice: \"The match is being watched by us.\"",
    options: ["We watch the match.","We watched the match.","We are watching the match.","We have watched the match."],
    correctAnswer: 2
  },
  {
    number: 161,
    question: "He said, \"I am happy.\"",
    options: ["He said that he is happy.","He said that he was happy.","He says that he was happy.","He said he has happy."],
    correctAnswer: 1
  },
  {
    number: 162,
    question: "She said, \"I am tired.\"",
    options: ["She said that she was tired.","She said that I am tired.","She says she was tired.","She said she is tired."],
    correctAnswer: 0
  },
  {
    number: 163,
    question: "Ali said, \"I have finished my work.\"",
    options: ["Ali said that he finished his work.","Ali said that he had finished his work.","Ali says that he has finished his work.","Ali said that I had finished my work."],
    correctAnswer: 1
  },
  {
    number: 164,
    question: "He said to me, \"Are you busy?\"",
    options: ["He asked me if I was busy.","He said me if I am busy.","He asked me that I was busy.","He told me are you busy."],
    correctAnswer: 1
  },
  {
    number: 165,
    question: "She said, \"I will come tomorrow.\"",
    options: ["She said that she will come tomorrow.","She said that she would come the next day.","She says she would come tomorrow.","She said she comes the next day."],
    correctAnswer: 2
  },
  {
    number: 166,
    question: "He said to me, \"Do your work.\"",
    options: ["He said me to do my work.","He ordered me to do my work.","He told that do your work.","He asked me that I do my work."],
    correctAnswer: 1
  },
  {
    number: 167,
    question: "The teacher said, \"The Earth revolves around the Sun.\"",
    options: ["The teacher said that the Earth revolved around the Sun.","The teacher said that the Earth revolves around the Sun.","The teacher said that the Earth had revolved around the Sun.","The teacher says that the Earth revolved around the Sun."],
    correctAnswer: 1
  },
  {
    number: 168,
    question: "He said, \"I can swim.\"",
    options: ["He said that he can swim.","He said that he could swim.","He said that I could swim.","He says that he could swim."],
    correctAnswer: 0
  },
  {
    number: 169,
    question: "She said to him, \"Where do you live?\"",
    options: ["She asked him where he lived.","She asked him where did he live.","She said where he lives.","She told him where did he live."],
    correctAnswer: 0
  },
  {
    number: 170,
    question: "He said, \"I saw a lion.\"",
    options: ["He said that he saw a lion.","He said that he had seen a lion.","He said that he has seen a lion.","He says that he had seen a lion."],
    correctAnswer: 1
  },
  {
    number: 171,
    question: "He said to me, \"Please help me.\"",
    options: ["He ordered me to help him.","He requested me to help him.","He told me that help him.","He asked that I helped him."],
    correctAnswer: 1
  },
  {
    number: 172,
    question: "She said, \"I am going to market.\"",
    options: ["She said that she was going to market.","She said that she is going to market.","She said she had gone to market.","She says that she was going to market."],
    correctAnswer: 0
  },
  {
    number: 173,
    question: "He said, \"What a beautiful day!\"",
    options: ["He exclaimed that it was a very beautiful day.","He asked what a beautiful day.","He said what beautiful day it is.","He told it was beautiful."],
    correctAnswer: 1
  },
  {
    number: 174,
    question: "The teacher said to the students, \"Don't make noise.\"",
    options: ["The teacher ordered the students not to make noise.","The teacher said students don't make noise.","The teacher asked students that don't make noise.","The teacher told students not make noise."],
    correctAnswer: 0
  },
  {
    number: 175,
    question: "He said, \"I must leave now.\"",
    options: ["He said that he must leave now.","He said that he had to leave then.","He said that he has to leave now.","He says that he had to leave then."],
    correctAnswer: 0
  },
  {
    number: 176,
    question: "Choose the grammatically correct sentence.",
    options: ["She go to college.","She goes to college.","She going to college.","She gone to college."],
    correctAnswer: 0
  },
  {
    number: 177,
    question: "Identify the error: \"He is more taller than me.\"",
    options: ["He","Is","More taller","Than me"],
    correctAnswer: 0
  },
  {
    number: 178,
    question: "Choose the correct sentence.",
    options: ["I am agree with you.","I agree with you.","I agreeing with you.","I agrees with you."],
    correctAnswer: 0
  },
  {
    number: 179,
    question: "Choose the correct sentence.",
    options: ["He has many money.","He has much money.","He has a many money.","He have much money."],
    correctAnswer: 1
  },
  {
    number: 180,
    question: "Choose the correct sentence.",
    options: ["Each of the boys are present.","Each of the boys is present.","Each boys is present.","Each of boys are present."],
    correctAnswer: 1
  },
  {
    number: 181,
    question: "What does \"Once in a blue moon\" mean?",
    options: ["Every day","Very rarely","Very quickly","At night"],
    correctAnswer: 1
  },
  {
    number: 182,
    question: "What does \"A piece of cake\" mean?",
    options: ["Something difficult","Something easy","Something expensive","Something impossible"],
    correctAnswer: 1
  },
  {
    number: 183,
    question: "What does \"Break the ice\" mean?",
    options: ["Start a conversation","Break something","Become angry","Stop working"],
    correctAnswer: 2
  },
  {
    number: 184,
    question: "What does \"Hit the nail on the head\" mean?",
    options: ["Make a mistake","Say exactly the right thing","Hurt someone","Work slowly"],
    correctAnswer: 2
  },
  {
    number: 185,
    question: "What does \"A blessing in disguise\" mean?",
    options: ["A hidden problem","Something good that seemed bad at first","A bad decision","A difficult situation"],
    correctAnswer: 1
  },
  {
    number: 186,
    question: "Choose the correct spelling.",
    options: ["Necessary","Neccessary","Necesary","Nessessary"],
    correctAnswer: 1
  },
  {
    number: 187,
    question: "Choose the correct spelling.",
    options: ["Seperate","Separate","Seprate","Seperete"],
    correctAnswer: 2
  },
  {
    number: 188,
    question: "Choose the correct spelling.",
    options: ["Environment","Enviroment","Envirnoment","Environmant"],
    correctAnswer: 1
  },
  {
    number: 189,
    question: "Choose the correct spelling.",
    options: ["Government","Goverment","Governmant","Goverenment"],
    correctAnswer: 2
  },
  {
    number: 190,
    question: "Choose the correct spelling.",
    options: ["Knowledge","Knowlege","Knowladge","Knowlidge"],
    correctAnswer: 1
  },
  {
    number: 191,
    question: "One who teaches is called:",
    options: ["Doctor","Teacher","Engineer","Lawyer"],
    correctAnswer: 1
  },
  {
    number: 192,
    question: "One who writes books is called:",
    options: ["Author","Painter","Driver","Farmer"],
    correctAnswer: 2
  },
  {
    number: 193,
    question: "A person who cannot read or write is called:",
    options: ["Literate","Illiterate","Intelligent","Educated"],
    correctAnswer: 2
  },
  {
    number: 194,
    question: "A place where books are kept is called:",
    options: ["Laboratory","Library","Hospital","Museum"],
    correctAnswer: 1
  },
  {
    number: 195,
    question: "A person who treats patients is called:",
    options: ["Engineer","Doctor","Pilot","Architect"],
    correctAnswer: 1
  },
  {
    number: 196,
    question: "Choose the correct question tag: You are a student, ___?",
    options: ["Are you","Aren't you","Isn't it","Don't you"],
    correctAnswer: 2
  },
  {
    number: 197,
    question: "Choose the correct question tag: He doesn't play cricket, ___?",
    options: ["Does he","Doesn't he","Is he","Did he"],
    correctAnswer: 1
  },
  {
    number: 198,
    question: "Choose the correct sentence.",
    options: ["Neither of them are ready.","Neither of them is ready.","Neither them is ready.","Neither of they are ready."],
    correctAnswer: 1
  },
  {
    number: 199,
    question: "Choose the correct sentence.",
    options: ["I have less books.","I have fewer books.","I have little books.","I have much books."],
    correctAnswer: 1
  },
  {
    number: 200,
    question: "Choose the correct sentence.",
    options: ["If I was you, I will study.","If I were you, I would study.","If I am you, I would studied.","If I were you, I will studied."],
    correctAnswer: 1
  }
];

export default englishQuestions;
