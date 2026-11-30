const samples = [
    {
        sampleNumber: 1,
        knownOrigin: "human",
        words: 43,
        difficulty0to5: 4.994712,
        sampleText:"Companies and insurers sections cars to be crash (and repair) friendly. Many new developments exist in the design of auto parts and components. New materials — including ultra-high-strength steel — help make vehicles safer. New challenges continue to present themselves, says Ford expert."
    },
    {
        sampleNumber: 2,
        knownOrigin: "human",
        words: 46,
        difficulty0to5: 4.91857,
        sampleText: "Stuntman Monte Perlin has broken \"almost everything\" in his 25-year career. His films include \"Spider-Man,\" \"Star Trek, \"Terminator 3: Rise of the Machines\" One motorbike stunt involved jumping 70 feet at 60 mph into open car of moving train. Remotely controlled, burning ambulance flipped and barely missed him."
    },
    {
      "sampleNumber": 3,
      "knownOrigin": "human",
      "words": 46,
      "difficulty0to5": 1.830584,
      "sampleText": "In most car-chase movies, the real star is the car, author says. The chase in \"The French Connection\" features a 1971 Pontiac LeMans. More than 300 stunt drivers were employed for the 1998 \"Ronin\" film. \"Bullitt\" is perennially voted one of the best car movies of all time."
    },
    {
      "sampleNumber": 4,
      "knownOrigin": "human",
      "words": 50,
      "difficulty0to5": 1.295474,
      "sampleText": "Google unveiled a new home server called Nexus Q on its Google Play store. Google bills the globe-like device as \"the first social streaming player\" Nexus Q can be used to power speakers or be connected to a TV. The device is priced at $299 and will ship in July."
    },
    {
      "sampleNumber": 5,
      "knownOrigin": "human",
      "words": 31,
      "difficulty0to5": 4.753596,
      "sampleText": "The FCC's new rules forbid Internet providers from blocking lawful content. Critics worried that the new Order would leave paid prioritization untouched. FCC: Reasonable network management shall not constitute unreasonable discrimination."
    },
    {
      "sampleNumber": 6,
      "knownOrigin": "human",
      "words": 40,
      "difficulty0to5": 3.315355,
      "sampleText": "In Jamaica, thrill seekers tear through tropical forest in a bobsled on rails. Visitors to Busch Gardens in Tampa can play tug-of-war with Bengal tigers. At Piiholo Ranch on Maui take a ride on Hawaii's longest zip line."
    },
    {
      "sampleNumber": 7,
      "knownOrigin": "human",
      "words": 53,
      "difficulty0to5": 2.433376,
      "sampleText": "Compact-camera makers are testing the waters with high-end features like GPS. Premium features like high-speed video aren't an easy sell in a tough economy. After years of growth, shipments of digital cameras are expected to decline in 2009. The company to dethrone here is Canon, leader of the compact camera market."
    },
];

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

const roundResults = [];

const currentSample = samples[Math.floor(Math.random() * samples.length)];

const playerAnswer = "ai"

const roundScore = evaluateAnswer(currentSample, playerAnswer)

const roundResult = {
    answer: playerAnswer,
    sample: currentSample,
    score: roundScore
 
};

roundResults.push(roundResult);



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

const generatedSet = generateSampleSet();
const isValid = validateDifficulty(generatedSet.averageDifficulty, selectedDifficulty);

console.log(isValid)

function evaluateAnswer(sample, playerAnswer) {
    const isCorrect = sample.knownOrigin === playerAnswer;
    let score;

    if (isCorrect) {
        console.log("Correct!"); //assigning a score of 1 or 0 to correct/incorrect answers
        score = 1;

    } else {
        console.log("Incorrect!");
        score = 0;
    }

    if (sample.knownOrigin === "human") {
        console.log("This text was human-written");
    } else {
        console.log("This text was AI-generated");
    }
    
        return score;
}



let counter = 0;
let avgRoundScore;

for (let i = 0; i < roundResults.length; i++) {  //counting score
    counter += roundResults[i].score;
}

    if (roundResults.length === 0) { //preventing division by 0
        avgRoundScore = 0
    } else {
        avgRoundScore = counter / roundResults.length
    };

    console.log(avgRoundScore);

let percentageCorrect = avgRoundScore * 100 //as we are using a 0-1 scale, we multiply by 100

console.log("You got " + percentageCorrect +"% correct!"); //giving final percentage.

console.log (currentSample);