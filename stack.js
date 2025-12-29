/* ===============================
   CORE BALANCED PARENTHESES LOGIC
================================ */
function isBalanced(s) {
    const stack = [];
    const match = { ')': '(', '}': '{', ']': '[' };

    for (let ch of s) {
        if (ch === '(' || ch === '{' || ch === '[') {
            stack.push(ch);
        } else if (ch === ')' || ch === '}' || ch === ']') {
            if (stack.length === 0) return false;
            const top = stack.pop();
            if (top !== match[ch]) return false;
        }
    }
    return stack.length === 0;
}
let inputString = "";
let steps = [];
let currentStep = 0;

const match = { ')': '(', '}': '{', ']': '[' };

function startSteps() {
    inputString = document.getElementById("bracketInput").value.trim();
    if (!inputString) return;

    steps = [];
    currentStep = 0;

    document.getElementById("algorithm-steps").innerHTML = "";
    document.getElementById("status-output").innerText = "";

    let stack = [];

    for (let i = 0; i < inputString.length; i++) {
        const ch = inputString[i];

        if ("({[".includes(ch)) {
            stack.push(ch);
            steps.push({ index: i, stack: [...stack], action: "push", error: false });

        } else if (")}]".includes(ch)) {
            if (stack.length && stack[stack.length - 1] === match[ch]) {
                stack.pop();
                steps.push({ index: i, stack: [...stack], action: "pop", error: false });
            } else {
                stack.push(ch);
                steps.push({ index: i, stack: [...stack], action: "mismatch", error: true });
                break;
            }
        }
    }

    document.getElementById("nextBtn").style.display = "inline-block";
    renderNextStep();
}

/* ===============================
   NEXT STEP BUTTON
================================ */
function renderNextStep() {
    if (currentStep >= steps.length) {
        document.getElementById("nextBtn").style.display = "none";
        const input = inputString;

document.getElementById("status-output").innerText =
    isBalanced(input)
        ? "✅ Balanced"
        : "❌ Not Balanced";

        return;
    }

    renderStep(currentStep);
    currentStep++;
}

/* ===============================
   RENDER STEP
================================ */
function renderStep(stepIndex) {
    const step = steps[stepIndex];
    const container = document.getElementById("algorithm-steps");

    const stepDiv = document.createElement("div");
    stepDiv.className = "step-container";

    stepDiv.innerHTML = `
        <h3>Step ${stepIndex + 1}</h3>

        <div class="string-grid">
            ${inputString.split("").map((c, i) =>
                `<div class="char-cell ${i === step.index ? (step.error ? "error" : "active") : ""}">${c}</div>`
            ).join("")}
        </div>

        <div class="stack-container">
            ${step.stack.map(s =>
                `<div class="stack-cell ${step.error ? "removed" : ""}">${s}</div>`
            ).join("")}
        </div>

        <p><b>Action:</b> ${step.action.toUpperCase()}</p>
        <hr>
    `;

    container.appendChild(stepDiv);

    // move next button below step
    container.appendChild(document.getElementById("controls"));
}

/* ===============================
   CODE SNIPPETS
================================ */
const codeSnippets = {
    c: `// C Program
int isBalanced(char* s) {
    char stack[100];
    int top = -1;

    for (int i = 0; s[i] != '\\0'; i++) {
        if (s[i] == '(' || s[i] == '{' || s[i] == '[') {
            stack[++top] = s[i];
        } else {
            if (top == -1) return 0;
            char open = stack[top--];
            if ((s[i] == ')' && open != '(') ||
                (s[i] == '}' && open != '{') ||
                (s[i] == ']' && open != '['))
                return 0;
        }
    }
    return top == -1;
}`,

    java: `// Java Program
boolean isBalanced(String s) {
    Stack<Character> stack = new Stack<>();

    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '{' || ch == '[') {
            stack.push(ch);
        } else {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((ch == ')' && open != '(') ||
                (ch == '}' && open != '{') ||
                (ch == ']' && open != '['))
                return false;
        }
    }
    return stack.isEmpty();
}`,

    python: `# Python Program
def is_balanced(s):
    stack = []
    match = {')': '(', '}': '{', ']': '['}

    for ch in s:
        if ch in '({[':
            stack.append(ch)
        else:
            if not stack or stack.pop() != match[ch]:
                return False
    return not stack`
};

function switchCode(lang, btn) {
    document.getElementById("code-display").innerText = codeSnippets[lang];
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
}

/* ===============================
   LOAD DEFAULT CONTENT
================================ */
document.addEventListener("DOMContentLoaded", () => {
    // default code
    const codeBox = document.getElementById("code-display");
    if (codeBox) codeBox.innerText = codeSnippets.c;

    // examples
    const exampleBox = document.getElementById("example-output");
    if (exampleBox) {
        exampleBox.innerHTML = `
            <div class="example">Input: <b>{[()]}</b> → Balanced</div>
            <div class="example">Input: <b>((]</b> → Not Balanced</div>
            <div class="example">Input: <b>{[(])}</b> → Not Balanced</div>
        `;
    }
});