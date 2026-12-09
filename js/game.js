async function loadSamples() { //loading the json
    const response = await fetch("js/data/samples.json");
    const data = await response.json();
        return data.samples;
}

loadSamples(); //calling the function. Please do not move this

let samples = [];

async function initializeGame() { //this is required to actually do anything
    try { //it will try to load samples
    samples = await loadSamples();
    console.log(samples);
  } catch (error) { //if it fails, do this instead
    console.log("Unable to load samples")
}
}

initializeGame() //call

const currentGame = {
  selectedDifficulty: "",
  selectedSamples: [],
  currentRound: 0,
  roundResults: [],
  isActive: false
};

function startGame(difficulty) {
  const generatedGame = generateGame(difficulty);
  currentGame.selectedDifficulty = difficulty;
  currentGame.selectedSamples = generatedGame.selectedSamples;
  currentGame.currentRound = 0;
  currentGame.roundResults = [];
  currentGame.isActive = true;
}

function submitAnswer(playerAnswer) {
	if (currentGame.isActive === false) { //guard clause
		return;
		};
	const sample = getCurrentSample();
	const currentScore = evaluateAnswer(sample, playerAnswer);
	const currentAnswer = {
		score: currentScore,
		answer: playerAnswer,
		sample: sample
	};
	currentGame.roundResults.push(currentAnswer);
  humanButton.hidden = true;
  aiButton.hidden = true;
  nextRoundButton.hidden = false;
	advanceRound();
}

function handleNextRound () {
    if (currentGame.isActive === false) { //guard clause
      roundCounter.textContent = ""
		  sampleText.textContent = "Game Complete!"
      humanButton.hidden = true;
      aiButton.hidden = true;
      nextRoundButton.hidden = true
      correctnessFeedback.textContent = "";
      correctAnswer.textContent = ""; //sets the fields to blank
      displayFinalScore();
      finalScore.hidden = false
      return;
		  };
    correctnessFeedback.textContent = "";
    correctAnswer.textContent = ""; //sets the fields to blank
    trackRounds();
    displayCurrentSample();
    humanButton.hidden = false;
    aiButton.hidden = false;
    nextRoundButton.hidden = true;

}

function advanceRound() {
  currentGame.currentRound++;
  if (currentGame.currentRound >= 5) {
        currentGame.isActive = false; //terminates the game after 5 rounds
    }
}

function getCurrentSample() {
    return currentGame.selectedSamples[currentGame.currentRound];
}
function getSelectedDifficulty () {
		const selectedDifficulty = document.querySelector('input[name="difficulty"]:checked');
			return selectedDifficulty.value;
}

function handleStartClick() { //what happens when you press the start game button
	if (samples.length < 5) {
    alert("Samples have not loaded.");
    return;
}
	const selectedDifficulty = getSelectedDifficulty ();
	startGame(selectedDifficulty);
  displayCurrentSample();
  trackRounds();
  difficultyButton.hidden = true;
  startButton.hidden = true;
  aiButton.hidden = false;
  humanButton.hidden = false;
}

function handlePlayAgain() {
  aiButton.hidden = true;
  humanButton.hidden = true;
  nextRoundButton.hidden = true;
  finalScore.hidden = true;
  playAgainButton.hidden = true;
  sampleText.textContent = "";
  roundSummary.textContent = "";
  difficultyButton.hidden = false;
  startButton.hidden = false;
}

function displayCurrentSample() {
  const sample = getCurrentSample();
  sampleText.textContent = sample.sampleText;

}

function trackRounds() {
  roundCounter.textContent = `Round ${currentGame.currentRound + 1} of ${totalRounds}`;

}

function answerAI () {
      submitAnswer("ai")
}

function answerHuman () {
      submitAnswer("human")
}

function displayFinalScore() {
  let counter = 0;
  let avgRoundScore;

  for (let i = 0; i < currentGame.roundResults.length; i++) {  //counting score
    counter += currentGame.roundResults[i].score;
    const individualResult = document.createElement("p");
    individualResult.style.whiteSpace = "pre-line" //allowing newlines
    individualResult.textContent = `Round ${i + 1} ${currentGame.roundResults[i].score === 1 ? " — Correct!" : " — Incorrect!"}
    Your answer: ${currentGame.roundResults[i].answer.toLowerCase() === "ai" ? "AI" : "Human"}\nActual answer: ${currentGame.roundResults[i].sample.knownOrigin.toLowerCase() === "ai" ? "AI" : "Human"}`;
    roundSummary.appendChild(individualResult); //this adds it to each answer
  }

    if (currentGame.roundResults.length === 0) { //preventing division by 0
        avgRoundScore = 0
    } else {
        avgRoundScore = counter / currentGame.roundResults.length
    };
    playAgainButton.hidden = false;
    console.log(avgRoundScore);

  let percentageCorrect = avgRoundScore * 100 //as we are using a 0-1 scale, we multiply by 100

  finalScore.textContent = "You got " + percentageCorrect +"% correct!"; //giving final percentage.
}

function handlePlayNow() {
  gameInterface.hidden = false;
  previewInterface.hidden = true;
  return;

}

//Starting drawing buttons

const difficultyButton = document.querySelector("#difficulty");
const startButton = document.querySelector("#start-button");
const aiButton = document.querySelector("#ai-button");
const humanButton = document.querySelector("#human-button");
const nextRoundButton = document.querySelector("#next-round");
const playAgainButton = document.querySelector("#play-again");
const playNowButton = document.querySelector("#play-now-button");
const previewInterface = document.querySelector("#preview-interface")

//drawing other elements

const sampleText = document.querySelector("#sample-text");
const roundCounter = document.querySelector("#round-counter");
const totalRounds = 5;
const finalScore = document.querySelector("#final-score");
const correctnessFeedback = document.querySelector("#correctness-feedback");
const correctAnswer = document.querySelector("#correct-answer");
const roundSummary = document.querySelector("#round-summary");
const gameInterface = document.querySelector("#game-interface");

//event listeners

startButton.addEventListener("click", handleStartClick);
aiButton.addEventListener("click", answerAI);
humanButton.addEventListener("click", answerHuman);
nextRoundButton.addEventListener("click", handleNextRound);
playAgainButton.addEventListener("click", handlePlayAgain);
playNowButton.addEventListener("click", handlePlayNow);

//Hiding elements

aiButton.hidden = true;
humanButton.hidden = true;
nextRoundButton.hidden = true;
finalScore.hidden = true;
playAgainButton.hidden = true;
gameInterface.hidden=true;

const fallbackSets = {
  easy: [
    {
      sampleNumber: 1103,
      knownOrigin: "human",
      words: 39,
      difficulty0to5: 0.751904,
      sampleText: "I hear that\nBella canzone\nThat the birds are singing right now\nFor me\nAnd I just want to take the time to thank the birds\nFor their song\nBut at night\nIt is a different history all togeher"
    },
    {
      sampleNumber: 2290,
      knownOrigin: "human",
      words: 156,
      difficulty0to5: 1.208756,
      sampleText: "Aristotelia roseosuffusella, the pink-washed aristotelia, clover aristotelia moth or garden webworm, is a moth in the family Gelechiidae. It is found in North America, including Alabama, Georgia, Illinois, Kentucky, Maryland, Massachusetts, Michigan, New Jersey, Oklahoma, Ontario, South Carolina, Tennessee and Virginia. The species was first described by James Brackenridge Clemens in 1860. The wingspan is about 11 mm. The forewings are dark brown, ocherous along the inner margin, where it is suffused with roseate. At the base of the wing is a white spot containing a dark brown dot, and near the base an oblique white band. About the middle of the wing is a large white spot or indistinct broad band, irrorated (speckled) with dark brownish and tinted with roseate on the inner margin. Near the tip is a costal white spot and a roseate spot opposite on the inner margin, and a whitish spot at the tip. The hindwings are dark fuscous-gray, cilia fuscous."
    },
    {
      sampleNumber: 4437,
      knownOrigin: "ai",
      words: 142,
      difficulty0to5: 0.671531,
      sampleText: "Jonathan Blow is an American independent game designer and programmer best known for the puzzle-platform game Braid. He studied computer science and worked in software development before becoming dissatisfied with the commercial game industry. Blow founded a small studio and developed Braid over several years, writing both its code and much of its design. The game was released in 2008 and became one of the earliest prominent titles distributed through a digital console marketplace. Its time-reversal mechanic and densely written visual style received widespread critical attention, while its development was discussed in essays and conference talks about independent games. Blow later founded a programming and game-development company and worked for many years on The Witness, a first-person puzzle game released in 2016. He has also spoken publicly about authorship, software tools, and the economic conditions faced by small game studios."
    },
    {
      sampleNumber: 1458,
      knownOrigin: "human",
      words: 42,
      difficulty0to5: 0.548858,
      sampleText: "I'd known her all my life,\nnursed her for seven years\nnight and day\nyet when last night I lay down to sleep\nI heard myself say\nas if to someone else,\nwhat a splendid lady,\nI wish I'd known her better"
    },
    {
      sampleNumber: 94,
      knownOrigin: "human",
      words: 37,
      difficulty0to5: 1.088198,
      sampleText: "Tina Fey and Amy Poehler will co-host the 70th Golden Globes. Hollywood Foreign Press Association: \"They're the first people we approached\" Seth MacFarlane will host the Academy Awards. The Globes will air on NBC on January 13."
    }
  ],
  medium: [
    {
      sampleNumber: 4541,
      knownOrigin: "ai",
      words: 134,
      difficulty0to5: 2.991751,
      sampleText: "The Red River Jig is a fiddle tune and social dance associated with the Métis of the Canadian Prairies and with neighboring First Nations communities. Its history reflects the meeting of Indigenous, French Canadian, Scottish, English, and Orcadian traditions during the nineteenth-century fur trade. The name refers to the Red River, which runs north from the United States through Manitoba toward Hudson Bay. Dancers commonly combine quick footwork, heel-and-toe steps, turns, and gestures that can be performed by one person or by a pair. Regional versions differ in tempo and sequence, and the dance is often taught at community gatherings, festivals, and cultural workshops. Although the melody is called a jig, its rhythmic structure is closer to a reel. Fiddlers may add variations while dancers improvise steps within a shared pattern."
    },
    {
      sampleNumber: 2846,
      knownOrigin: "ai",
      words: 40,
      difficulty0to5: 2.534898,
      sampleText: "Sao Paulo is preparing to pay about $12 million for Brazilian midfielder Ganso. The player calls the transfer a dream and hopes a strong season will restore his place in the national team. He had previously attracted interest from Inter Milan."
    },
    {
      sampleNumber: 3501,
      knownOrigin: "ai",
      words: 45,
      difficulty0to5: 2.268401,
      sampleText: "My sister Laura lifts me high,\nThough I am older, tall;\nI tug and strain, but cannot budge\nHer from the kitchen wall.\nShe must have hidden in her shoes\nA brick or two inside;\nOr perhaps she simply knows\nHow strength and laughter hide."
    },
    {
      sampleNumber: 1562,
      knownOrigin: "human",
      words: 31,
      difficulty0to5: 2.357234,
      sampleText: "There was a Young Lady of Tyre,\nWho swept the loud chords of a lyre;\nAt the sound of each sweep\nShe enraptured the deep,\nAnd enchanted the city of Tyre."
    },
    {
      sampleNumber: 2623,
      knownOrigin: "ai",
      words: 54,
      difficulty0to5: 2.378384,
      sampleText: "Palumbo Shipyards has unveiled the Columbus Sport 131, a hybrid vessel designed for owners who want the appearance of a luxury yacht without relying entirely on diesel power. Electric motors can supplement the conventional engines and reduce fuel use. The builders present the boat as an attempt to make environmental efficiency part of superyacht design."
    }
  ],
  hard: [
    {
      sampleNumber: 3191,
      knownOrigin: "ai",
      words: 47,
      difficulty0to5: 4.059856,
      sampleText: "I wandered where the fern leaves grew\nAnd heard a small flower speak:\n“I slept below the winter earth,\nThen woke to find the spring.\nI opened bright to seek the sun,\nBut someone called me plain;\nStill, beneath the morning light,\nI bloom through every name.”"
    },
    {
      sampleNumber: 3094,
      knownOrigin: "ai",
      words: 50,
      difficulty0to5: 3.751058,
      sampleText: "Heart disease remains the leading cause of death for both American women and men, but a study found that women without the disease often shared six basic habits. Exercise, healthy weight, and not smoking were among them. Researchers say the advice is simple, even if changing daily behavior is not."
    },
    {
      sampleNumber: 2151,
      knownOrigin: "human",
      words: 149,
      difficulty0to5: 4.810702,
      sampleText: "The Venado Formation (, Oir) is a geological formation of the Agua Blanca Group, in the Eastern Ranges of the Colombian Andes, cropping out along the Venado River in northern Huila. The sequence of pyrite containing dark grey micaceous shales interbedded with siltstones and sandstones dates to the Ordovician period; Middle to Late Floian epoch, and has a maximum thickness of  in the type section. The unit is one of the few Early Paleozoic fossiliferous formations of Colombia; many graptolites of the genus Phyllograptus have been found in the Venado Formation. The graptolites are mostly found in the silty beds and indicative of a fair weather environment on a siliciclastic shallow marine platform at the northern edge of Gondwana. The shallow sea where the Venado Formation was deposited ranged into the deeper cold Iapetus and Rheic Oceans, separating the South American continent of the time from Laurentia, Avalonia and Baltica."
    },
    {
      sampleNumber: 3106,
      knownOrigin: "ai",
      words: 45,
      difficulty0to5: 3.30901,
      sampleText: "“The Closer” ended Kyra Sedgwick’s run as Deputy Chief Johnson with a finale designed to resolve the character’s career. Mary McDonnell will continue the police world in the spinoff “Major Crimes.” The transition gives viewers a new lead while preserving the original show’s institutional setting."
    },
    {
      sampleNumber: 2311,
      knownOrigin: "human",
      words: 183,
      difficulty0to5: 4.829738,
      sampleText: "Talking Heads were an American rock band formed in 1975 in New York City and active until 1991. The band was composed of Scottish-born David Byrne (lead vocals, guitar), drummer Chris Frantz, bassist Tina Weymouth, and Jerry Harrison (keyboards, guitar). Described as \"one of the most critically acclaimed bands of the '80s\", the group helped to pioneer new wave music by integrating elements of punk, art rock, funk, and world music with an anxious, clean-cut image. As former art school students who became involved in the 1970s New York punk scene, Talking Heads released their 1977 debut album, Talking Heads: 77, to positive reviews. They collaborated with producer Brian Eno on a trio of critically acclaimed releases—More Songs About Buildings and Food (1978), Fear of Music (1979), and Remain in Light (1980)—which blended their art school punk sensibilities with influence from artists such as Parliament-Funkadelic and Fela Kuti. By the early 1980s, they began to expand their band by including a number of additional musicians in recording sessions and stage shows, notably guitarist Adrian Belew, keyboardist Bernie Worrell, singer Nona Hendryx, and bassist Busta Jones."
    }
  ]
};
const difficultyRanges = {
    easy: {
        rangeMin: 0,
        rangeMax: 1.699999
    },
    medium: {
        rangeMin: 1.7,
        rangeMax: 3.299999
    },
    hard: {
        rangeMin: 3.3,
        rangeMax: 5
    },

}
/*
const roundResults = [];

const currentSample = samples[Math.floor(Math.random() * samples.length)];

const playerAnswer = "ai"

const roundScore = evaluateAnswer(currentSample, playerAnswer)

const roundResult = {
    answer: playerAnswer,
    sample: currentSample,
    score: roundScore
 
};
*/
//roundResults.push(roundResult);

function generateSampleSet() {
const selectedSamples = []; //this will be our chosen set

while (selectedSamples.length < 5) {
    const randomSample = samples[Math.floor(Math.random() * samples.length)];
    if (!selectedSamples.includes(randomSample)) { //using the NOT operator to exclude repeats
        selectedSamples.push(randomSample);
    }

    }
//Fisher–Yates shuffle
    for (let i = selectedSamples.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [selectedSamples[i], selectedSamples[j]] = [selectedSamples[j], selectedSamples[i]];
    }



let totalDifficulty = 0;

for (let i = 0; i < selectedSamples.length; i++) {
    totalDifficulty += selectedSamples[i].difficulty0to5;
    }

const averageDifficulty = totalDifficulty / 5; //not using .length because there will always be sets of 5

    return {
        selectedSamples,
        averageDifficulty
    } 
}

//set difficulty validation

const selectedDifficulty = "hard"

function validateDifficulty (averageDifficulty, selectedDifficulty) {
if (averageDifficulty >= difficultyRanges[selectedDifficulty].rangeMin && averageDifficulty <= difficultyRanges[selectedDifficulty].rangeMax) {
        return true;
            } else {
        return false

    }
}

function generateGame (selectedDifficulty) { //creating a game of a given difficulty
let roll;
let attempts = 0;
let isValid;

do { roll = generateSampleSet();
    isValid = validateDifficulty(roll.averageDifficulty, selectedDifficulty);
    attempts++;
} while (isValid!==true && attempts < 23); //stopping after 23 attempts to avoid endless loop


if (isValid==false) {
    roll.selectedSamples = fallbackSets[selectedDifficulty];
    let fallbackDifficulty = 0;

for (let i = 0; i < fallbackSets[selectedDifficulty].length; i++) {
    fallbackDifficulty += fallbackSets[selectedDifficulty][i].difficulty0to5;

    }

roll.averageDifficulty = fallbackDifficulty / 5

for (let i = roll.selectedSamples.length - 1; i > 0; i--) { //randomizing
    let j = Math.floor(Math.random() * (i + 1));
    [roll.selectedSamples[i], roll.selectedSamples[j]] = [roll.selectedSamples[j], roll.selectedSamples[i]];
    }
}

    return roll;
}
//console.log(attempts)

function evaluateAnswer(sample, playerAnswer) {
    const isCorrect = sample.knownOrigin === playerAnswer;
    let score;

    if (isCorrect) {
        correctnessFeedback.classList.remove("incorrect");
        correctnessFeedback.textContent = "Correct!";
        correctAnswer.textContent = "This was " + [sample.knownOrigin.toLowerCase() === "ai" ? "AI" : "human"]
        score = 1; //assigning a score of 1 or 0 to correct/incorrect answers
        correctnessFeedback.classList.add("correct");
    } else {
        correctnessFeedback.classList.remove("correct")
        correctnessFeedback.textContent = "Incorrect!";
        correctAnswer.textContent = "This was " + [sample.knownOrigin.toLowerCase() === "ai" ? "AI" : "human"];
        score = 0;
        correctnessFeedback.classList.add("incorrect");
    }

    if (sample.knownOrigin === "human") {
        console.log("This text was human-written");
    } else {
        console.log("This text was AI-generated");
    }
    
        return score;
}

