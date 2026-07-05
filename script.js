const competitors = [
  [
    "Amina",
    ["Atomic Habits", "Deep Work", "Clean Code"],
    [320, 280, 450],
    [320, 150, 200],
  ],

  [
    "Omar",
    ["The Alchemist", "1984", "The Hobbit"],
    [200, 330, 400],
    [200, 330, 400],
  ],

  [
    "Laila",
    ["Think and Grow Rich", "Rich Dad Poor Dad", "Ikigai"],
    [250, 300, 280],
    [200, 220, 150],
  ],

  [
    "Noor",
    ["Harry Potter", "The Little Prince", "The Power of Habit"],
    [500, 150, 350],
    [450, 150, 300],
  ],
];

function calculateProgress(pagesRead, totalPages) {
  return Math.round((pagesRead / totalPages) * 100);
}

function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {
    total += pagesReadArray[i];
  }

  return total;
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let totalPercentage = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPercentage += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }

  return Math.round(totalPercentage / pagesReadArray.length);
}

function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}
const scores = [];

for (let i = 0; i < competitors.length; i++) {
  const name = competitors[i][0];
  const books = competitors[i][1];
  const totalPages = competitors[i][2];
  const pagesRead = competitors[i][3];

  const totalRead = calculateTotalPagesRead(pagesRead);

  const completionRate = calculateCompletionRate(pagesRead, totalPages);

  const finalScore = awardPoints(totalRead, completionRate);

  let title = "";

  if (totalRead >= 400) {
    title = "Reading Star";
  } else if (totalRead >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }

  scores.push(finalScore);

  console.log("----------------------------");
  console.log("Competitor:", name);
  console.log("Books:", books.join(", "));
  console.log("Total Pages Read:", totalRead);
  console.log("Average Completion:", completionRate + "%");
  console.log("Final Score:", finalScore);
  console.log("Title:", title);
}
let highestScore = scores[0];
let winnerIndex = 0;

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > highestScore) {
    highestScore = scores[i];
    winnerIndex = i;
  }
}

const winner = competitors[winnerIndex][0];

console.log("==============================");
console.log(
  `🏆 Champion of the Reading Championship: ${winner} with ${highestScore} points!`
);
