const blahStatements = [
  "Our research department is currently researching why it needs a research department.",
  "The deadline has been moved to whenever the deadline feels emotionally ready.",
  "We have successfully converted 100% of our effort into a 0% measurable outcome.",
  "This feature is still loading because it is thinking about its future.",
  "The bug has been promoted to a feature for outstanding commitment.",
  "Our roadmap is a straight line pointing directly into the unknown.",
  "We do not make mistakes. We release unexpected plot twists.",
  "The project is going places. We have not decided where.",
  "A meeting was scheduled to discuss why we keep scheduling meetings.",
  "The premium version includes the exact same nothing, but with confidence.",
  "The code works on my machine, which has now been promoted to production.",
  "We asked the rubber duck for advice. It requested a more competitive salary.",
  "Motivation could not be found. Try checking under the keyboard.",
  "The system is operating normally according to a system that is not operating.",
  "Today's progress: we opened the project and looked at it very seriously.",
  "The final update is ready. Nothing changed, but the button looks newer."
];

const output = document.querySelector("#blah-output");
const generateButton = document.querySelector("#generate-button");
const copyButton = document.querySelector("#copy-button");
const feedback = document.querySelector("#feedback");

let previousIndex = -1;

function generateBlah() {
  let nextIndex = Math.floor(Math.random() * blahStatements.length);

  // Avoid repeating the same line twice in a row when possible.
  if (blahStatements.length > 1 && nextIndex === previousIndex) {
    nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (blahStatements.length - 1))) % blahStatements.length;
  }

  previousIndex = nextIndex;
  output.textContent = blahStatements[nextIndex];
  feedback.textContent = "New blah generated. Humanity is progressing backwards.";
}

async function copyBlah() {
  const statement = output.textContent;

  try {
    await navigator.clipboard.writeText(statement);
    feedback.textContent = "Copied. Please use this knowledge responsibly (or not).";
  } catch {
    feedback.textContent = "Clipboard access was denied. The blah remains trapped here.";
  }
}

generateButton.addEventListener("click", generateBlah);
copyButton.addEventListener("click", copyBlah);
