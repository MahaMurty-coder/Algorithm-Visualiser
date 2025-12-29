let matrix = [];
let algoSteps = [];
let currentStep = 0;
let spiralInterval = null;

/* ===============================
   GENERATE MATRIX
================================ */
function generateMatrix() {
    const rows = +document.getElementById("rows").value;
    const cols = +document.getElementById("cols").value;
    const output = document.getElementById("matrix-output");

    if (rows <= 0 || cols <= 0) return;

    matrix = [];
    let num = 1;

    for (let i = 0; i < rows; i++) {
        matrix[i] = [];
        for (let j = 0; j < cols; j++) {
            matrix[i][j] = num++;
        }
    }

    output.innerHTML = `
        <h3>Matrix</h3>
        <div class="matrix-grid" id="grid"></div>
    `;

    const grid = document.getElementById("grid");
    grid.style.gridTemplateColumns = `repeat(${cols}, 60px)`;

    matrix.forEach((row, r) => {
        row.forEach((val, c) => {
            const div = document.createElement("div");
            div.className = "cell";
            div.id = `cell-${r}-${c}`;
            div.innerText = val;
            grid.appendChild(div);
        });
    });

    /* RESET */
    document.getElementById("algorithm-steps").innerHTML = "";
    currentStep = 0;

    buildAlgorithmSteps();

    /* AUTO DEMO */
    startSpiralAnimation();

    /* BUTTON STATES */
    document.getElementById("start-btn").style.display = "inline-block";
    document.getElementById("next-btn").style.display = "none";
}

/* ===============================
   AUTO SPIRAL DEMO
================================ */
function startSpiralAnimation() {
    if (spiralInterval) clearInterval(spiralInterval);

    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;
    let steps = [];

    while (top <= bottom && left <= right) {
        for (let i = left; i <= right; i++) steps.push({ r: top, c: i });
        top++;

        for (let i = top; i <= bottom; i++) steps.push({ r: i, c: right });
        right--;

        if (top <= bottom) {
            for (let i = right; i >= left; i--) steps.push({ r: bottom, c: i });
            bottom--;
        }

        if (left <= right) {
            for (let i = bottom; i >= top; i--) steps.push({ r: i, c: left });
            left++;
        }
    }

    let i = 0;
    spiralInterval = setInterval(() => {
        if (i === steps.length) {
            clearInterval(spiralInterval);
            return;
        }
        document
            .getElementById(`cell-${steps[i].r}-${steps[i].c}`)
            .classList.add("active");
        i++;
    }, 600);
}

/* ===============================
   BUILD STEP DATA
================================ */
function buildAlgorithmSteps() {
    algoSteps = [];

    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        let cells = [];
        for (let i = left; i <= right; i++) cells.push({ r: top, c: i });
        algoSteps.push(cells);
        top++;

        cells = [];
        for (let i = top; i <= bottom; i++) cells.push({ r: i, c: right });
        algoSteps.push(cells);
        right--;

        if (top <= bottom) {
            cells = [];
            for (let i = right; i >= left; i--) cells.push({ r: bottom, c: i });
            algoSteps.push(cells);
            bottom--;
        }

        if (left <= right) {
            cells = [];
            for (let i = bottom; i >= top; i--) cells.push({ r: i, c: left });
            algoSteps.push(cells);
            left++;
        }
    }
}

/* ===============================
   ✅ START LEARNING (MISSING PART)
================================ */
function startLearning() {
    // Stop auto animation
    if (spiralInterval) clearInterval(spiralInterval);

    // Clear matrix highlights
    document.querySelectorAll(".cell").forEach(c =>
        c.classList.remove("active")
    );

    // Reset steps
    document.getElementById("algorithm-steps").innerHTML = "";
    currentStep = 0;

    // ✅ ENTER STEP MODE
    document.getElementById("start-btn").style.display = "none";
    document.getElementById("next-btn").style.display = "inline-block";
}

/* ===============================
   NEXT STEP
================================ */
function nextStep() {
    if (currentStep < algoSteps.length - 1) {
        renderStep(currentStep);
        currentStep++;

        // Move Next button below the latest step
        const stepsContainer = document.getElementById("algorithm-steps");
        const controls = document.getElementById("step-controls");
        stepsContainer.appendChild(controls);

    } else {
        // END: hide both
        document.getElementById("start-btn").style.display = "none";
        document.getElementById("next-btn").style.display = "none";
    }
}

/* ===============================
   RENDER ONE STEP
================================ */
function renderStep(stepIndex) {
    const container = document.getElementById("algorithm-steps");

    const stepDiv = document.createElement("div");
    stepDiv.className = "step-container";
    stepDiv.innerHTML = `<h3>Step ${stepIndex + 1}</h3>`;

    const grid = document.createElement("div");
    grid.className = "algorithm-grid";
    grid.style.gridTemplateColumns = `repeat(${matrix[0].length}, 45px)`;

    for (let r = 0; r < matrix.length; r++) {
        for (let c = 0; c < matrix[0].length; c++) {
            const cell = document.createElement("div");
            cell.className = "algorithm-cell";
            cell.innerText = matrix[r][c];

            if (algoSteps[stepIndex].some(p => p.r === r && p.c === c)) {
                cell.classList.add("active");
            }
            grid.appendChild(cell);
        }
    }

    stepDiv.appendChild(grid);
    container.appendChild(stepDiv);
}
/* ===============================
   SPIRAL MATRIX CODE SNIPPETS
================================ */
const spiralCodeSnippets = {
    c: `// C Program
void spiralPrint(int matrix[][100], int r, int c) {
    int top = 0, bottom = r - 1;
    int left = 0, right = c - 1;

    while (top <= bottom && left <= right) {
        for (int i = left; i <= right; i++)
            printf("%d ", matrix[top][i]);
        top++;

        for (int i = top; i <= bottom; i++)
            printf("%d ", matrix[i][right]);
        right--;

        if (top <= bottom) {
            for (int i = right; i >= left; i--)
                printf("%d ", matrix[bottom][i]);
            bottom--;
        }

        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                printf("%d ", matrix[i][left]);
            left++;
        }
    }
}`,

    java: `// Java Program
void spiralPrint(int[][] matrix) {
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int i = left; i <= right; i++)
            System.out.print(matrix[top][i] + " ");
        top++;

        for (int i = top; i <= bottom; i++)
            System.out.print(matrix[i][right] + " ");
        right--;

        if (top <= bottom) {
            for (int i = right; i >= left; i--)
                System.out.print(matrix[bottom][i] + " ");
            bottom--;
        }

        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                System.out.print(matrix[i][left] + " ");
            left++;
        }
    }
}`,

    python: `# Python Program
def spiral_print(matrix):
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for i in range(left, right + 1):
            print(matrix[top][i], end=" ")
        top += 1

        for i in range(top, bottom + 1):
            print(matrix[i][right], end=" ")
        right -= 1

        if top <= bottom:
            for i in range(right, left - 1, -1):
                print(matrix[bottom][i], end=" ")
            bottom -= 1

        if left <= right:
            for i in range(bottom, top - 1, -1):
                print(matrix[i][left], end=" ")
            left += 1`
};

/* TAB SWITCH FUNCTION */
function switchSpiralCode(lang, btn) {
    document.getElementById("spiral-code-display").innerText =
        spiralCodeSnippets[lang];

    document.querySelectorAll(".spiral-tab").forEach(t =>
        t.classList.remove("active")
    );
    btn.classList.add("active");
}

/* LOAD DEFAULT CODE */
document.addEventListener("DOMContentLoaded", () => {
    const box = document.getElementById("spiral-code-display");
    if (box) box.innerText = spiralCodeSnippets.c;
});
