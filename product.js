/************************************************
 * PART 1: PRODUCT OF ARRAY VISUALIZATION LOGIC
 ************************************************/

let arr = [];
let prefix = [];
let suffix = [];
let result = [];
let steps = [];
let currentStep = 0;

/* INITIALIZE */
function prepareArrays() {
    arr = document.getElementById("arrayInput").value.split(",").map(Number);
    if (arr.length === 0) return;

    prefix = new Array(arr.length).fill(1);
    suffix = new Array(arr.length).fill(1);
    result = new Array(arr.length).fill(1);

    document.getElementById("prefixBtn").disabled = false;
    document.getElementById("suffixBtn").disabled = false;
    document.getElementById("finalBtn").disabled = false;

    renderInput(-1);
    clearCalc();
}

/* PREFIX */
function startPrefix() {
    steps = [];
    prefix[0] = 1;

    for (let i = 1; i < arr.length; i++) {
        prefix[i] = prefix[i - 1] * arr[i - 1];
        steps.push({
            index: i,
            array: [...prefix],
            text: `Step ${i}: prefix[${i}] = ${prefix[i - 1]} × ${arr[i - 1]}`
        });
    }
    startSteps();
}

/* SUFFIX */
function startSuffix() {
    steps = [];
    suffix[arr.length - 1] = 1;

    for (let i = arr.length - 2; i >= 0; i--) {
        suffix[i] = suffix[i + 1] * arr[i + 1];
        steps.push({
            index: i,
            array: [...suffix],
            text: `Step ${arr.length - i}: suffix[${i}] = ${suffix[i + 1]} × ${arr[i + 1]}`
        });
    }
    startSteps();
}

/* FINAL PRODUCT */
function startFinal() {
    steps = [];
    for (let i = 0; i < arr.length; i++) {
        result[i] = prefix[i] * suffix[i];
        steps.push({
            index: i,
            array: [...result],
            text: `Step ${i + 1}: result[${i}] = ${prefix[i]} × ${suffix[i]}`
        });
    }
    startSteps();
}

/* STEPS CONTROL */
function startSteps() {
    currentStep = 0;
    document.getElementById("prevBtn").disabled = true;
    document.getElementById("nextBtn").disabled = false;
    renderStep();
}

function renderStep() {
    const step = steps[currentStep];
    renderInput(step.index);
    renderCalc(step.array, step.index);
    document.getElementById("step-text").innerText = step.text;

    document.getElementById("prevBtn").disabled = currentStep === 0;
    document.getElementById("nextBtn").disabled = currentStep === steps.length - 1;
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        currentStep++;
        renderStep();
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        renderStep();
    }
}

/* RENDERING */
function renderInput(activeIndex) {
    const container = document.getElementById("input-array");
    container.innerHTML = "";
    arr.forEach((val, i) => {
        const div = document.createElement("div");
        div.className = "input-cell";
        if (i === activeIndex) div.classList.add("active");
        div.innerText = val;
        container.appendChild(div);
    });
}

function renderCalc(array, activeIndex) {
    const container = document.getElementById("calc-array");
    container.innerHTML = "";
    array.forEach((val, i) => {
        const div = document.createElement("div");
        div.className = "calc-cell";
        if (i === activeIndex) div.classList.add("active");
        div.innerText = val;
        container.appendChild(div);
    });
}

function clearCalc() {
    document.getElementById("calc-array").innerHTML = "";
    document.getElementById("step-text").innerText = "";
}

/************************************************
 * PART 2: CODE TABS (C / JAVA / PYTHON)
 ************************************************/

const codeSnippets = {
    c: `// C Program
void productExceptSelf(int arr[], int n) {
    int prefix[n], suffix[n], result[n];
    prefix[0] = 1;

    for(int i = 1; i < n; i++)
        prefix[i] = prefix[i-1] * arr[i-1];

    suffix[n-1] = 1;
    for(int i = n-2; i >= 0; i--)
        suffix[i] = suffix[i+1] * arr[i+1];

    for(int i = 0; i < n; i++)
        result[i] = prefix[i] * suffix[i];
}`,

    java: `// Java Program
int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] prefix = new int[n];
    int[] suffix = new int[n];
    int[] result = new int[n];

    prefix[0] = 1;
    for(int i = 1; i < n; i++)
        prefix[i] = prefix[i-1] * nums[i-1];

    suffix[n-1] = 1;
    for(int i = n-2; i >= 0; i--)
        suffix[i] = suffix[i+1] * nums[i+1];

    for(int i = 0; i < n; i++)
        result[i] = prefix[i] * suffix[i];

    return result;
}`,

    python: `# Python Program
def product_except_self(nums):
    n = len(nums)
    prefix = [1] * n
    suffix = [1] * n
    result = [0] * n

    for i in range(1, n):
        prefix[i] = prefix[i-1] * nums[i-1]

    for i in range(n-2, -1, -1):
        suffix[i] = suffix[i+1] * nums[i+1]

    for i in range(n):
        result[i] = prefix[i] * suffix[i]

    return result`
};

function switchCode(language, btn) {
    document.getElementById("code-display").innerText = codeSnippets[language];

    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });

    if (btn) btn.classList.add("active");
}

/************************************************
 * PART 3: EXAMPLES SECTION
 ************************************************/

function loadExamples() {
    document.getElementById("example-output").innerHTML = `
        <div class="example">
            <b>Example 1</b><br>
            Input: [1, 2, 3, 4]<br>
            Output: [24, 12, 8, 6]
        </div>
        <div class="example">
            <b>Example 2</b><br>
            Input: [2, 3, 4, 5]<br>
            Output: [60, 40, 30, 24]
        </div>
    `;
}

/************************************************
 * PART 4: SAFE PAGE INIT
 ************************************************/

document.addEventListener("DOMContentLoaded", () => {
    const firstTab = document.querySelector(".tab");
    if (firstTab) switchCode("c", firstTab);
    loadExamples();
});