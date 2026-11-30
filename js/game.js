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
    }
];

const roundResults = [];

const currentSample = samples[1];

const playerAnswer = "ai"

const roundScore = evaluateAnswer(currentSample, playerAnswer)

const roundResult = {
    answer: playerAnswer,
    sample: currentSample,
    score: roundScore
 
};

roundResults.push(roundResult);

console.log(roundResults.length)

function evaluateAnswer(sample, playerAnswer) {
    const isCorrect = sample.knownOrigin === playerAnswer;
    let score;

    if (isCorrect) {
        console.log("Correct!");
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

for (let i = 0; i < roundResults.length; i++) {
    counter += roundResults[i].score;
}

    if (roundResults.length === 0) {
        avgRoundScore = 0
    } else {
        avgRoundScore = counter / roundResults.length
    };

    console.log(avgRoundScore);

let percentageCorrect = avgRoundScore * 100

console.log("You got " + percentageCorrect +"% correct!")


/*const roundScore = evaluateAnswer(samples[1], "ai");
console.log(roundScore);


let score = 0;
for all samples {
    score += evaluateAnswer(sample[i])

}
let pct = score / samples.length * 100

function evaluateAnswer(sample, playerAnswer) {
const playerAnswer ="human";
const isCorrect = playerAnswer === samples[0].knownOrigin;
let score;
    console.log(sample);
    console.log(playerAnswer);
} evaluateAnswer(samples[1], "ai");
if (isCorrect) {
    console.log("Correct!");
    score = 1;

} else {
    console.log("Incorrect!");
    score = 0;
}

evaluateAnswer(samples[1], "human");
*/