const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");
const domainBanner = document.getElementById("domainBanner");
const controlsPanel = document.getElementById("controlsPanel");
const sidebarToggleButton = document.getElementById("sidebarToggleButton");
const exprInput = document.getElementById("expr");
const gExprInput = document.getElementById("gExpr");
const xminInput = document.getElementById("xmin");
const xmaxInput = document.getElementById("xmax");
const xvalInput = document.getElementById("xval");
const yminInput = document.getElementById("ymin");
const ymaxInput = document.getElementById("ymax");
const yAxisModeToggle = document.getElementById("yAxisModeToggle");
const yAxisBounds = document.getElementById("yAxisBounds");
const intMinInput = document.getElementById("intMin");
const intMaxInput = document.getElementById("intMax");
const integrationAutoButton = document.getElementById("integrationAutoBtn");
const angleModeButtons = document.querySelectorAll(".angle-mode-button");
const parameterAInput = document.getElementById("parameterA");
const parameterBInput = document.getElementById("parameterB");
const parameterControls = document.getElementById("parameterControls");
const parameterSection = document.querySelector(".parameter-section");
const showDerivativeInput = document.getElementById("showDerivative");
const showGDerivativeInput = document.getElementById("showGDerivative");
const gDerivativeToggle = document.getElementById("gDerivativeToggle");
const showKeyPointsInput = document.getElementById("showKeyPoints");
const showTangentInput = document.getElementById("showTangent");
const showExtremaInput = document.getElementById("showExtrema");
const showAreaBetweenInput = document.getElementById("showAreaBetween");
const areaBetweenToggle = document.getElementById("areaBetweenToggle");
const analysisSummary = document.getElementById("analysisSummary");
const tangentResultItem = document.getElementById("tangentResultItem");
const tangentResult = document.getElementById("tangentResult");
const tooltip = document.getElementById("graphTooltip");
const fResult = document.getElementById("fResult");
const derivativeResult = document.getElementById("derivativeResult");
const integralResult = document.getElementById("integralResult");
const gResultItem = document.getElementById("gResultItem");
const gResult = document.getElementById("gResult");
const gDerivativeResultItem = document.getElementById("gDerivativeResultItem");
const gDerivativeResult = document.getElementById("gDerivativeResult");
const gIntegralResultItem = document.getElementById("gIntegralResultItem");
const gIntegralResult = document.getElementById("gIntegralResult");
const canvasLoading = document.getElementById("canvasLoading");
const keypadToggle = document.getElementById("keypadToggle");
const mathKeyboard = document.getElementById("mathKeyboard");
const addGButton = document.getElementById("addGButton");
const gExpressionRow = document.getElementById("gExpressionRow");
const removeGButton = document.getElementById("removeGButton");
const graphModeSwitch = document.getElementById("graphModeSwitch");
const graphModeButtons = graphModeSwitch.querySelectorAll("[data-mode]");
const graphMenus = document.querySelectorAll(".graph-menu");
const app = document.querySelector(".app");
const graphPanel = document.querySelector(".graph-panel");
const headerSecondaryActions = document.querySelector(".header-secondary-actions");
const mobileGraphToolbar = document.getElementById("mobileGraphToolbar");
const fullscreenButton = document.getElementById("fullscreenBtn");
const shareButton = document.getElementById("shareBtn");
const gridToggle = document.getElementById("gridToggle");
const integralToggle = document.getElementById("integralToggle");
const exportCsvButton = document.getElementById("exportCsvBtn");
const valuesTableButton = document.getElementById("valuesTableBtn");
const valuesDialog = document.getElementById("valuesDialog");
const valuesCloseButton = document.getElementById("valuesCloseButton");
const valuesStartInput = document.getElementById("valuesStart");
const valuesEndInput = document.getElementById("valuesEnd");
const valuesStepInput = document.getElementById("valuesStep");
const valuesGenerateButton = document.getElementById("valuesGenerateButton");
const valuesTableHead = document.getElementById("valuesTableHead");
const valuesTableBody = document.getElementById("valuesTableBody");
const valuesStatus = document.getElementById("valuesStatus");
const copyValuesButton = document.getElementById("copyValuesButton");
const valuesPanel = document.getElementById("valuesPanel");
const variationPanel = document.getElementById("variationPanel");
const variationInterval = document.getElementById("variationInterval");
const variationTableScroll = document.getElementById("variationTableScroll");
const variationStatus = document.getElementById("variationStatus");
const exportVariationButton = document.getElementById("exportVariationButton");
const graphActionStatus = document.getElementById("graphActionStatus");
const graphLiveSummary = document.getElementById("graphLiveSummary");
const tryExamples = document.getElementById("tryExamples");
const tryExamplesDismiss = document.getElementById("tryExamplesDismiss");
const exprError = document.getElementById("exprError");
const toastRegion = document.getElementById("toastRegion");
const plotButton = document.getElementById("plotBtn");
const stickyPlotBar = document.getElementById("stickyPlotBar");
const stickyPlotButton = document.getElementById("stickyPlotBtn");
const functionResultsRow = document.getElementById("functionResultsRow");
const gResultsRow = document.getElementById("gResultsRow");
const sequenceResultsRow = document.getElementById("sequenceResultsRow");
const fLegend = document.querySelector(".f-legend");
const fDerivativeLegend = document.querySelector(".f-derivative-legend");
const gLegend = document.querySelector(".g-legend");
const gDerivativeLegend = document.querySelector(".g-derivative-legend");
const zoomInButton = document.getElementById("zoomInBtn");
const zoomOutButton = document.getElementById("zoomOutBtn");
const workspaceModeButtons = document.querySelectorAll(".workspace-mode-button");
const functionModeContent = document.getElementById("functionModeContent");
const sequenceModeContent = document.getElementById("sequenceModeContent");
const resultBar = document.getElementById("resultBar");
const graphTitle = document.getElementById("graphTitle");
const sequenceExprInput = document.getElementById("sequenceExpr");
const sequenceTypeButtons = document.querySelectorAll(".sequence-type-button");
const sequenceKeypadToggle = document.getElementById("sequenceKeypadToggle");
const functionKeyboardSlot = document.getElementById("functionKeyboardSlot");
const sequenceKeyboardSlot = document.getElementById("sequenceKeyboardSlot");
const variableKey = mathKeyboard.querySelector("[data-insert-variable]");
const sequenceExpressionPrefix = document.getElementById("sequenceExpressionPrefix");
const sequenceTypeDescription = document.getElementById("sequenceTypeDescription");
const sequenceNminInput = document.getElementById("sequenceNmin");
const sequenceNmaxInput = document.getElementById("sequenceNmax");
const sequenceEvalNInput = document.getElementById("sequenceEvalN");
const sequenceU0Input = document.getElementById("sequenceU0");
const sequenceNminGroup = document.getElementById("sequenceNminGroup");
const sequenceU0Group = document.getElementById("sequenceU0Group");
const sequencePlotButton = document.getElementById("sequencePlotButton");
const sequenceStatus = document.getElementById("sequenceStatus");
const sequenceEvalIndex = document.getElementById("sequenceEvalIndex");
const sequenceEvalValue = document.getElementById("sequenceEvalValue");
const sequenceLastValue = document.getElementById("sequenceLastValue");
const sequenceLastLabel = document.getElementById("sequenceLastLabel");
const sequenceTermCount = document.getElementById("sequenceTermCount");
const sequenceTermsBody = document.getElementById("sequenceTermsBody");
const sequenceLegend = document.getElementById("sequenceLegend");
const secondDerivativeResult = document.getElementById("secondDerivativeResult");
const showConcavityInput = document.getElementById("showConcavity");
const concavityLegend = document.getElementById("concavityLegend");
const analysisActiveCount = document.getElementById("analysisActiveCount");
const advancedActiveCount = document.getElementById("advancedActiveCount");
const guideDialog = document.getElementById("guideDialog");
const guideOpenButton = document.getElementById("guideOpenButton");
const guideCloseButton = document.getElementById("guideCloseButton");
const guideScroll = document.getElementById("guideScroll");
const guideContent = document.getElementById("guideContent");
const expressionHistory = document.getElementById("expressionHistory");
const historyChips = document.getElementById("historyChips");
const historyStatus = document.getElementById("historyStatus");
const clearHistoryButton = document.getElementById("clearHistoryButton");
const historyCount = document.getElementById("historyCount");
const functionExamplesContent = document.getElementById("functionExamplesContent");
const sequenceExamplesContent = document.getElementById("sequenceExamplesContent");
const langSwitch = document.getElementById("langSwitch");
const langFrButton = document.getElementById("langFrButton");
const langEnButton = document.getElementById("langEnButton");
const mathEditorStates = new WeakMap();
// Declared before setupMathEditor() runs: it reads this constant,
// and a later const declaration would still be in its temporal
// dead zone at call time (typeof on a TDZ const throws), which
// killed the whole script before the toolbar/i18n setup.
const MAX_EXPRESSION_LENGTH = 1024;
// The expression fields are typeset math editors; set them up before
// anything reads .value / selectionStart from them.
setupMathEditor(exprInput);
setupMathEditor(gExprInput);
setupMathEditor(sequenceExprInput);

const initialView = { xmin: -10, xmax: 10 };
const expressionHistoryStorageKey = "cMathPlotter.recentExpressions";
const languageStorageKey = "cmath_lang";
const plotBounds = { left: 58, right: 18, top: 42, bottom: 42 };
let currentData = null;
let gData = null;
let sequenceData = null;
let plottedFunctionExpression = "";
let plottedSecondFunctionExpression = "";
let plottedSequenceExpression = "";
let workspaceMode = "function";
let hasFunctionResults = false;
let hasSequenceResults = false;
let sequenceType = "explicit";
let displayMode = "both";
let angleMode = "rad";
let integrationAuto = true;
let yAxisAuto = true;
let showGrid = true;
let showIntegralArea = true;
let expressionHistoryItems = [];
let view = { ...initialView };
let hoverPoint = null;
let curveRevealProgress = 1;
let curveRevealFrame = 0;

mobileGraphToolbar.appendChild(headerSecondaryActions);
let hoverTimer = null;
let hoverRequestId = 0;
let plotRequestId = 0;
let plotAbortController = null;
let analysisCache = null;
let hoverAbortController = null;
let zoomTimer = null;
let parameterPlotTimer = null;
let settingsPlotTimer = null;
let drag = null;
let activeInput = exprInput;
const savedSelections = new Map([
    [exprInput, { start: exprInput.value.length, end: exprInput.value.length }],
    [gExprInput, { start: gExprInput.value.length, end: gExprInput.value.length }],
    [sequenceExprInput, {
        start: sequenceExprInput.value.length,
        end: sequenceExprInput.value.length
    }]
]);
let pixelRatio = 1;
const canvasSize = { width: 0, height: 0 };
let resizeScheduled = false;
let touchGesture = null;
let pendingTouchPoints = null;
let touchFrameId = 0;
let touchViewChanged = false;
let touchWasTap = false;
let shareFeedbackTimer = null;
let valuesTableRequestId = 0;
let valuesTableTsv = "";
let currentVariationModel = null;
let variationRenderTimer = 0;
let variationModelCacheKey = "";
let variationRenderToken = 0;
let autoPlotTimer = null;
let currentLanguage = "fr";
let engineMode = "server";
const parameterStates = new Map();
let detectedParameterNames = [];
let parameterAnimationFrame = 0;
let lastAnimationTimestamp = null;
let lastServerAnimationPlot = 0;
let serverAnimationInFlight = false;
const guideFrenchContent = guideContent.innerHTML;

const GUIDE_EN_HTML = `
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection1">1. Overview & quick start</h3>
    <p>C-Math Plotter can plot one or two functions, inspect their values, and explore several numerical properties. The browser sends the expression and parameters to the native C calculation engine, which evaluates a series of x-values and returns results for the interactive canvas.</p>
    <ol class="guide-manual-list">
        <li>In <strong>Functions f(x)</strong>, enter an example such as <code>x^2</code>.</li>
        <li>Choose <strong>X min</strong> and <strong>X max</strong> to set the visible horizontal interval, for example <code>-5</code> and <code>5</code>. The minimum must be lower than the maximum.</li>
        <li>Enter a value in <strong>x =</strong>, such as <code>2</code>, then choose <strong>Calculate & plot</strong> or <strong>= Plot</strong> in the math keyboard.</li>
        <li>Read <code>f(x)</code> and the other results above the graph. For <code>f(x) = x^2</code>, <code>x = 2</code> gives the point <code>(2, 4)</code>.</li>
    </ol>
    <p class="guide-callout">The X interval sets the visible window; <code>x =</code> sets the point used for evaluation. They have distinct roles.</p>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection2">2. Complete mathematical syntax & writing rules</h3>
    <p>Write expressions in standard notation. Decimals accept a point or a comma (<code>0.5</code> or <code>0,5</code>). Function names are case-insensitive and should be followed by their argument, preferably in parentheses.</p>
    <div class="guide-manual-columns">
        <div>
            <h4>Operators and precedence</h4>
            <ul class="guide-manual-list">
                <li><code>+</code> and <code>-</code>: addition and subtraction.</li>
                <li><code>*</code> and <code>/</code>: multiplication and division.</li>
                <li><code>^</code>: power, for example <code>x^3</code> or <code>2^(x+1)</code>.</li>
                <li>Parentheses group calculations: <code>(x+1)(x-1)</code> represents <code>x^2-1</code>.</li>
                <li>Powers are evaluated before additions. Use parentheses to make order explicit; <code>-(x^2)</code> is the negative of the square.</li>
            </ul>
            <p>Implicit multiplication is supported: <code>2x</code> means <code>2*x</code>, <code>3sin(x)</code> means <code>3*sin(x)</code>, and <code>(x+1)(x-1)</code> multiplies both groups. Explicit <code>*</code> remains supported.</p>
        </div>
        <div>
            <h4>Available functions</h4>
            <ul class="guide-manual-list">
                <li><code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code>: trigonometric functions; units depend on RAD/DEG mode.</li>
                <li>Function powers: <code>sin^2(x)</code> means <code>(sin(x))^2</code> (same for <code>cos^3(x)</code>, <code>ln^2(x)</code>). A negative exponent is a power: <code>tan^-1(x)</code> is <code>1/tan(x)</code>, not arctangent.</li>
                <li><code>asin(x)</code>, <code>acos(x)</code>, <code>atan(x)</code>: inverse trigonometric functions (arcsin, arccos, arctan); the result follows the RAD/DEG mode. Use <code>atan(x)</code> for arctangent, since <code>tan^-1(x)</code> means <code>1/tan(x)</code>.</li>
                <li><code>sqrt(x)</code>: real square root, defined for <code>x >= 0</code>.</li>
                <li><code>abs(x)</code>: absolute value, defined for every real number.</li>
                <li><code>ln(x)</code>: natural logarithm, defined for <code>x > 0</code>.</li>
                <li><code>log(x)</code>: base-10 logarithm, defined for <code>x > 0</code>. <code>log2(x)</code> (or <code>log_2(x)</code>): base-2 logarithm.</li>
                <li><code>exp(x)</code>: exponential <code>e^x</code>; extreme values may exceed the numeric range.</li>
            </ul>
            <h4>Variables and constants</h4>
            <p><code>x</code> is the function variable. <code>pi</code> is approximately 3.14159 and <code>e</code> is approximately 2.71828. In sequence mode, <code>n</code> is the index and <code>u</code> is the previous term in a recurrence. Parameters <code>a</code> and <code>b</code> can also be used.</p>
        </div>
    </div>
    <h4>Expression examples</h4>
    <ul class="guide-manual-list">
        <li>Polynomial: <code>x^3 - 3*x</code>.</li>
        <li>Rational function: <code>(x^2 - 1)/(x + 2)</code>, undefined at <code>x = -2</code>.</li>
        <li>Trigonometric composition: <code>sin(2*x + pi/4)</code>.</li>
        <li>Damped exponential: <code>exp(-0.2*x)*sin(3*x)</code>.</li>
    </ul>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection3">3. Comparing functions f(x) and g(x)</h3>
    <p>Enter <code>f(x)</code> first, then use <strong>+ Add g(x)</strong> to show a second field. Enter another expression, such as <code>cos(x)</code>. Both functions share the same horizontal interval and evaluation point, making direct comparison easier.</p>
    <p>The selector above the graph displays <code>f(x)</code>, <code>g(x)</code>, or both functions with the <strong>f & g</strong> button. The selected mode determines visible curves and vertical scaling. Colored readouts show <code>f(x)</code>, <code>f'(x)</code>, the integral, then corresponding <code>g(x)</code>, <code>g'(x)</code>, and integral values when g is present.</p>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection4">4. Advanced mathematical analysis — “Analysis & Curves”</h3>
    <h4>Derivatives f'(x) and g'(x)</h4>
    <p>Enable derivative switches to plot <code>f'(x)</code> or <code>g'(x)</code>. The engine estimates derivatives numerically around the selected point; it does not transform the formula symbolically. Derivative curves are dashed and have their own legend entry. A positive value means the function rises locally, a negative value means it falls, and a value near zero means it is locally horizontal.</p>
    <h4>Concavity f''(x) and inflection points</h4>
    <p><strong>Analyze concavity</strong> adds <code>f''(x)</code> and searches for sign changes in the second derivative. A positive value indicates convex behavior <strong>Convex (∪)</strong>; a negative value indicates concave behavior <strong>Concave (∩)</strong>. Near zero, the badge indicates <strong>Inflection / Linear</strong>. Detected changes are interpolated and marked on <code>f(x)</code> with approximate coordinates.</p>
    <p>These markers are numerical estimates over the sampled window. Tangency to zero without a sign change, discontinuities, or very narrow regions may not be detected as inflection points.</p>
    <h4>Key points: roots and intersections</h4>
    <p>Enable <strong>Key points</strong> to find roots of <code>f(x) = 0</code> and, when g exists, intersections where <code>f(x) = g(x)</code>. Markers and coordinates are numerical approximations inside the visible interval. Zoom into a region or narrow the X bounds to locate a point; a root outside the interval cannot appear.</p>
    <h4>Local min / max & area between curves</h4>
    <p><strong>Local min / max</strong> marks the minima and maxima of f(x) on the visible interval with their coordinates. When g(x) is defined, <strong>Area between f and g</strong> shades the region between the curves and shows ∫|f(x) − g(x)|dx over the integration bounds. Roots, min / max and intersections are also listed under the results.</p>
    <h4>Tangent line</h4>
    <p>Enable <strong>Tangent line</strong> to plot the tangent to <code>f</code> at <code>x = x₀</code>. Its equation is <code>T : y = f'(x₀)(x - x₀) + f(x₀)</code>. Near <code>x₀</code>, it provides a linear approximation: <code>f(x₀ + h) ≈ f(x₀) + f'(x₀)h</code>. It is less reliable far from <code>x₀</code> or where the function is not differentiable.</p>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection5">5. Advanced settings & customization</h3>
    <h4>Angle mode: RAD or DEG</h4>
    <p>Choose <strong>RAD</strong> when angles are in radians, the usual convention in analysis (for example <code>sin(pi/2) = 1</code>). Choose <strong>DEG</strong> for degrees, common in geometry, physics, and engineering (for example <code>sin(90) = 1</code>). The setting applies to <code>sin</code>, <code>cos</code>, and <code>tan</code>.</p>
    <h4>Dynamic parameters</h4>
    <p>Use a free variable such as <code>a</code>, <code>b</code>, or <code>c</code> in <code>f(x)</code> or <code>g(x)</code>, for example <code>a*sin(b*x)</code>. Sliders appear automatically. Type an exact value or drag a slider, then press <strong>▶</strong> to animate it between customizable bounds. Values and bounds are preserved when you edit the expression.</p>
    <h4>Integration bounds x₁ and x₂</h4>
    <p>By default, <strong>Auto (= view)</strong> uses the current X bounds to calculate the numerical integral. Disable Auto to enter fixed bounds <code>x₁</code> and <code>x₂</code>, such as <code>0</code> and <code>2</code>. They remain independent of pan and zoom. Reversing the bounds reverses the signed integral.</p>
    <h4>Y-axis: Auto or Manual</h4>
    <p><strong>Auto</strong> adjusts the vertical scale to visible values. Manual mode fixes <strong>Y minimum</strong> and <strong>Y maximum</strong>. This is useful for functions with vertical asymptotes, such as <code>1/x</code> or <code>tan(x)</code>, whose large values can compress the rest of the curve.</p>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection6">6. Numeric sequences uₙ mode</h3>
    <p>Switch to <strong>Sequences (uₙ)</strong> to calculate and plot discrete terms. Unlike a continuous function, a sequence is defined term by term, so the graph uses stems and markers at integer indices.</p>
    <h4>Explicit sequence: uₙ = f(n)</h4>
    <p>Choose <strong>Explicit</strong> when a term is calculated directly from its index. For example, <code>1/(n+1)</code> gives <code>u₀ = 1</code>, <code>u₁ = 1/2</code>, and <code>u₂ = 1/3</code>. <code>(-1)^n/(n+1)</code> alternates signs while approaching zero. Set <strong>n minimum</strong>, <strong>n maximum</strong>, and <strong>Evaluate at n =</strong>.</p>
    <h4>Recursive sequence: uₙ₊₁ = f(uₙ)</h4>
    <p>Choose <strong>Recursive</strong> when each term depends on the previous one. Use <code>u</code> for the current term and enter <code>u₀</code>. With <code>0.5*u + 2</code> and <code>u₀ = 0</code>, the terms are <code>u₁ = 2</code>, <code>u₂ = 3</code>, and <code>u₃ = 3.5</code>, approaching <code>4</code>.</p>
    <p>The table lists calculated terms, while the result highlights the requested index and final term. On the graph, observe convergence, alternating limits, or divergence. Each calculation is limited to 500 terms.</p>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection7">7. Navigation, tools, export & tips</h3>
    <ul class="guide-manual-list">
        <li><strong>Zoom:</strong> use the mouse wheel or touch pinch on the graph, or the floating <strong>+</strong> and <strong>−</strong> buttons. Zoom is centered on the graph or pointer depending on the gesture.</li>
        <li><strong>Pan:</strong> click and drag the canvas. <strong>Reset</strong> restores the entered X bounds.</li>
        <li><strong>Inspection:</strong> hover a curve for a crosshair and coordinate tooltip. With two functions, the display mode determines which curve is inspected.</li>
        <li><strong>Variation Table:</strong> open <strong>Variation Table</strong> in the graph toolbar to directly show the sign of f′(x) and the variation arrows of f over its real domain, from −∞ to +∞ wherever f is defined, with double bars at excluded values. It can be exported as PNG.</li>
        <li><strong>Fullscreen:</strong> enlarges the graph area. Use the button again or press <kbd>Escape</kbd> to exit.</li>
        <li><strong>Display:</strong> show or hide the grid and integral-area shading with the corresponding options.</li>
        <li><strong>Export:</strong> <strong>Export PNG</strong> downloads a graph image, <strong>Export CSV</strong> downloads sampled data, and <strong>Share link</strong> creates a URL containing the view settings.</li>
        <li><strong>Math keyboard:</strong> open <strong>Keyboard</strong> to insert operators and functions at the cursor. Function keys place the cursor inside parentheses, <kbd>÷</kbd> builds a fraction (type the numerator, press <kbd>→</kbd>, then the denominator), <kbd>←</kbd>/<kbd>→</kbd> move the cursor, <kbd>⌫</kbd> deletes and <kbd>C</kbd> clears the active expression.</li>
    </ul>
</section>
<section class="guide-section guide-manual-section">
    <h3 data-i18n="guideSection8">8. Troubleshooting & tips</h3>
    <ul class="guide-manual-list">
        <li><strong>Expression rejected or curve missing:</strong> check parentheses, operators, and function spelling. Decimals accept a point or a comma: <code>0.25*x</code> or <code>0,25*x</code>.</li>
        <li><strong>Missing values near a singularity:</strong> a function may be undefined at a point or become extremely large. Adjust the interval or Y bounds to inspect the remaining branches.</li>
        <li><strong>Unexpected integral result:</strong> verify the integration bounds and whether Auto is enabled. The signed integral changes sign when bounds are reversed.</li>
        <li><strong>Unclear graph:</strong> narrow the X interval or switch Y to Manual to inspect each branch separately.</li>
        <li><strong>Keyboard:</strong> click the field to edit before using the math keyboard. You can also type a formula directly and press <kbd>Enter</kbd>.</li>
        <li><strong>Graph does not update:</strong> check that the C calculation server is running. Locally, the API is usually available at <code>localhost:8080</code>.</li>
    </ul>
</section>`;

function convertNestedNotation(expression) {
    // Convert √(...) and |...| with balanced nesting, which flat regexes
    // cannot handle (e.g. √((x+1)), √(√(x)), |x-|y||).
    let result = "";
    let i = 0;
    while (i < expression.length) {
        const character = expression[i];
        if (character === "√") {
            let j = i + 1;
            while (expression[j] === " ") j++;
            if (expression[j] === "(") {
                let depth = 0;
                let k = j;
                for (; k < expression.length; k++) {
                    if (expression[k] === "(") depth++;
                    else if (expression[k] === ")" && --depth === 0) break;
                }
                if (k < expression.length) {
                    const inner = convertNestedNotation(expression.slice(j + 1, k));
                    result += ` sqrt(${inner})`;
                    i = k + 1;
                    continue;
                }
            }
            const operand = expression.slice(i + 1)
                .match(/^\s*([A-Za-z][A-Za-z0-9_]*|\d+(?:\.\d+)?)/);
            if (operand) {
                result += ` sqrt(${operand[1]})`;
                i += 1 + operand[0].length;
                continue;
            }
            result += character;
            i++;
            continue;
        }
        if (character === "|") {
            // Find the matching bar: a bar opens after an operator or "("
            // and closes after an operand or ")".
            let depth = 1;
            let k = i + 1;
            for (; k < expression.length; k++) {
                if (expression[k] !== "|") continue;
                const before = expression.slice(i + 1, k).trimEnd().slice(-1);
                if (before === "" || "(+-*/^".includes(before)) depth++;
                else if (--depth === 0) break;
            }
            if (k < expression.length && depth === 0) {
                const inner = convertNestedNotation(expression.slice(i + 1, k));
                result += ` abs(${inner})`;
                i = k + 1;
                continue;
            }
            result += character;
            i++;
            continue;
        }
        result += character;
        i++;
    }
    return result;
}

// Expand function-power notation: sin^2(x) -> (sin(x))^2, cos^3 x ->
// (cos(x))^3, ln^-1(x) -> (ln(x))^(-1). A negative exponent is a power,
// never an inverse function (tan^-1(x) is 1/tan(x), not atan(x)).
// The argument may be a parenthesized group or a single token (x, pi, 2).
function expandFunctionPowers(expression) {
    const pattern = /(?<![A-Za-z_])(asin|acos|atan|sin|cos|tan|sqrt|abs|exp|log2|log|ln)\s*\^\s*(\([^()]*\)|[+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*/gi;
    let result = "";
    let cursor = 0;
    let match;
    while ((match = pattern.exec(expression)) !== null) {
        const name = match[1].toLowerCase();
        const exponent = match[2];
        let index = pattern.lastIndex;
        let argument = null;
        if (expression[index] === "(") {
            let depth = 0;
            let end = index;
            for (; end < expression.length; end++) {
                if (expression[end] === "(") depth++;
                else if (expression[end] === ")" && --depth === 0) break;
            }
            if (end < expression.length && depth === 0) {
                argument = expression.slice(index, end + 1);
                index = end + 1;
            }
        } else {
            const token = expression.slice(index)
                .match(/^(?:\d+(?:\.\d*)?|\.\d+|[A-Za-z_][A-Za-z0-9_]*)/);
            if (token) {
                argument = `(${token[0]})`;
                index += token[0].length;
            }
        }
        if (argument === null) continue;
        result += expression.slice(cursor, match.index);
        result += `(${name}${argument})^(${exponent.replace(/^\(|\)$/g, "")})`;
        cursor = index;
        pattern.lastIndex = index;
    }
    result += expression.slice(cursor);
    return result;
}

function normalizeMathExpression(raw) {
    if (typeof raw !== "string") return "";

    const superscripts = {
        "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
        "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
        "⁻": "-", "⁺": "+", "ⁿ": "n", "ˣ": "x"
    };
    const superscriptPattern = /([A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|\))([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣ]+)/g;

    // Keep whitespace as an identifier boundary: removing it would merge
    // "a sin(x)" into "asin(x)" and "πx" into a parameter named "pix".
    let expression = raw
        .replace(/\s+/g, " ")
        // French decimal comma between digits: 1,5 -> 1.5 (there is
        // no comma syntax in the grammar, so this is unambiguous).
        .replace(/(\d),(\d)/g, "$1.$2")
        .replace(/(\d),(\d)/g, "$1.$2")
        // log_2(x) is log base 2; u_n is the sequence term itself.
        .replace(/\blog_2\s*\(/gi, "log2(")
        .replace(/\bu_n\b/g, "u")
        // sinx / cosx / lnx ... typed without parentheses or space.
        .replace(/\b(asin|acos|atan|sin|cos|tan|sqrt|abs|exp|log2|log|ln)([xnu])\b/gi,
            "$1($2)")
        .replace(/[πΠ]/g, " pi ")
        .replace(/[×·]/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/(?<![A-Za-z0-9_])eˣ/g, "exp(x)")
        .replace(/(?<![A-Za-z0-9_])e⁻ˣ/g, "exp(-x)")
        .replace(superscriptPattern, (_, base, power) => {
            const exponent = [...power].map(character => superscripts[character]).join("");
            return `${base}^(${exponent})`;
        });

    expression = expression.replace(/(?<![A-Za-z])e\^\(([^()]*)\)/g, "exp($1)");
    expression = expression.replace(/(?<![A-Za-z])e\^([+-]?(?:\d+(?:\.\d+)?[A-Za-z][A-Za-z0-9_]*|\d+(?:\.\d+)?|[A-Za-z][A-Za-z0-9_]*))/g,
        (_, exponent) => {
            const normalizedExponent = exponent.replace(
                /^([+-]?\d+(?:\.\d+)?)([A-Za-z][A-Za-z0-9_]*)$/,
                "$1*$2"
            );
            return `exp(${normalizedExponent})`;
        });

    expression = expandFunctionPowers(convertNestedNotation(expression));

    const functionNames = new Set([
        "sin", "cos", "tan", "asin", "acos", "atan",
        "sinh", "cosh", "tanh", "sqrt", "log2", "log", "ln", "exp", "abs",
        "floor", "ceil", "round", "sign", "min", "max", "pi"
    ]);
    const tokens = expression.match(/[A-Za-z_][A-Za-z0-9_]*|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[()+\-*/]/g) || [];
    let normalized = "";
    let cursor = 0;

    for (const token of tokens) {
        const tokenIndex = expression.indexOf(token, cursor);
        if (tokenIndex < 0) continue;
        normalized += expression.slice(cursor, tokenIndex);
        if (normalized && needsImplicitMultiplication(normalized, token, functionNames)) {
            normalized += "*";
        }
        normalized += token;
        cursor = tokenIndex + token.length;
    }
    normalized += expression.slice(cursor);

    return normalized.trim();
}

function needsImplicitMultiplication(prefix, current, functionNames) {
    const previousMatch = prefix.match(/([A-Za-z_][A-Za-z0-9_]*|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|\))\s*$/);
    if (!previousMatch) return false;

    const previous = previousMatch[1];
    const previousIsNumber = /^[\d.]/.test(previous);
    const previousIsIdentifier = /^[A-Za-z_]/.test(previous);
    const previousIsFunction = functionNames.has(previous.toLowerCase());
    const currentIsNumber = /^[\d.]/.test(current);
    const currentIsIdentifier = /^[A-Za-z_]/.test(current);

    if (previous === ")") {
        return current === "(" || currentIsNumber || currentIsIdentifier;
    }
    if (previousIsNumber) {
        return current === "(" || currentIsIdentifier;
    }
    if (previousIsIdentifier) {
        // sin x / sqrt 2 / ln x: the function takes the next token as
        // its argument (the C parser accepts a primary argument), so
        // no multiplication sign may be inserted. pi is a constant,
        // not a function: pi x stays pi*x.
        if (previousIsFunction && previous.toLowerCase() !== "pi") {
            return false;
        }
        return currentIsNumber || currentIsIdentifier ||
            (current === "(" && !previousIsFunction);
    }
    return false;
}

// MATH TYPESET START
// Render an expression the way mathematics is written: x^2 -> x² with a real
// superscript, sqrt(x) -> √x with a vinculum, (x+1)/(x-1) -> a stacked
// fraction, sin^2(x) -> sin²(x), pi -> π, u_n -> u with subscript n.
// Pure string -> HTML; every character of user input is escaped, so the
// result is safe to assign to innerHTML. With annotate=true (the math
// editor), leaves carry data-s/data-e plain-source offsets so the caret
// can be mapped between the typeset display and the plain syntax, which
// remains the source of truth internally (x^2, sin^2(x), sqrt(x), pi).
function escapeMathHtml(text) {
    return String(text).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        "\"": "&quot;", "'": "&#39;"
    }[character]));
}

function renderMathHTML(raw, annotate = false) {
    if (typeof raw !== "string") return "";
    const source = annotate ? raw : raw.trim();
    if (!source.trim()) return "";

    const FUNCTIONS = new Set([
        "sin", "cos", "tan", "asin", "acos", "atan", "sinh", "cosh", "tanh",
        "ln", "log2", "log", "exp", "sqrt", "abs", "floor", "ceil", "round",
        "sign", "min", "max"
    ]);
    const GREEK = {
        alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε",
        theta: "θ", lambda: "λ", mu: "μ", pi: "π", rho: "ρ",
        sigma: "σ", phi: "φ", omega: "ω"
    };
    const SUPERSCRIPTS = {
        "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5",
        "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "−", "⁺": "+",
        "ⁿ": "n", "ˣ": "x", "ⁱ": "i"
    };
    const SUBSCRIPTS = {
        "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5",
        "₆": "6", "₇": "7", "₈": "8", "₉": "9", "ₙ": "n", "ₓ": "x",
        "₊": "+", "₋": "−"
    };

    // Tokenize. Anything unrecognized becomes a literal text token, so
    // partial or invalid input while typing still renders gracefully.
    const tokens = [];
    let i = 0;
    while (i < source.length) {
        const rest = source.slice(i);
        const character = source[i];
        if (/\s/.test(character)) { i++; continue; }
        let match = rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);
        if (match) {
            tokens.push({ type: "number", value: match[0],
                start: i, end: i + match[0].length });
            i += match[0].length;
            continue;
        }
        match = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
        if (match) {
            // Split u_n / x_1 into base + subscript marker so the display
            // can typeset a real subscript.
            const parts = match[0].split("_");
            if (parts.length > 1 && parts[0]) {
                tokens.push({ type: "ident", value: parts[0],
                    start: i, end: i + parts[0].length });
                tokens.push({ type: "op", value: "_",
                    start: i + parts[0].length, end: i + parts[0].length + 1 });
                const tail = parts.slice(1).join("_");
                if (tail) {
                    const tailStart = i + parts[0].length + 1;
                    tokens.push(/^\d+$/.test(tail)
                        ? { type: "number", value: tail,
                            start: tailStart, end: tailStart + tail.length }
                        : { type: "ident", value: tail,
                            start: tailStart, end: tailStart + tail.length });
                }
            } else {
                tokens.push({ type: "ident", value: match[0],
                    start: i, end: i + match[0].length });
            }
            i += match[0].length;
            continue;
        }
        if ("+-−*/×·÷^_(),|".includes(character)) {
            tokens.push({ type: "op", value: character, start: i, end: i + 1 });
            i++;
            continue;
        }
        if (character === "π" || character === "θ" || character === "∞") {
            tokens.push({ type: "symbol", value: character, start: i, end: i + 1 });
            i++;
            continue;
        }
        if (character === "√") {
            tokens.push({ type: "ident", value: "sqrt", start: i, end: i + 1 });
            i++;
            continue;
        }
        if (SUPERSCRIPTS[character]) {
            let value = "";
            const start = i;
            while (i < source.length && SUPERSCRIPTS[source[i]]) {
                value += SUPERSCRIPTS[source[i++]];
            }
            tokens.push({ type: "superscript", value, start, end: i });
            continue;
        }
        if (SUBSCRIPTS[character]) {
            let value = "";
            const start = i;
            while (i < source.length && SUBSCRIPTS[source[i]]) {
                value += SUBSCRIPTS[source[i++]];
            }
            tokens.push({ type: "subscript", value, start, end: i });
            continue;
        }
        if (character === "<" && rest[1] === "=") {
            tokens.push({ type: "op", value: "≤", start: i, end: i + 2 }); i += 2; continue;
        }
        if (character === ">" && rest[1] === "=") {
            tokens.push({ type: "op", value: "≥", start: i, end: i + 2 }); i += 2; continue;
        }
        tokens.push({ type: "text", value: character, start: i, end: i + 1 });
        i++;
    }

    let pos = 0;
    let absDepth = 0;
    const peek = () => tokens[pos];
    const next = () => tokens[pos++];
    const isOp = (token, values) =>
        token && token.type === "op" && values.includes(token.value);
    const node = (html, kind = "atom", inner = null, extra = null) =>
        ({ html, kind, inner, ...(extra || {}) });
    // Wrap a rendered leaf with its plain-source range for caret mapping.
    const leaf = (html, start, end) => annotate
        ? `<span class="math-leaf" data-s="${start}" data-e="${end}">${html}</span>`
        : html;
    const emptyLeaf = at => annotate
        ? `<span class="math-leaf math-empty" data-s="${at}" data-e="${at}"></span>`
        : "";
    // Invisible leaf covering a structural token that is not displayed
    // (the parentheses of e^(x^2), sqrt(x), a stripped fraction paren),
    // so caret mapping still accounts for its plain-source range.
    const rangeLeaf = (start, end) => annotate && start !== null &&
            start !== undefined
        ? `<span class="math-leaf" data-s="${start}" data-e="${end}"></span>`
        : "";

    function renderNumber(token) {
        const value = token.value;
        const scientific = value.match(/^(\d+(?:\.\d*)?|\.\d+)[eE]([+-]?\d+)$/);
        if (scientific) {
            const exponent = scientific[2].replace("-", "−").replace(/^\+/, "");
            const eIndex = token.start + scientific[1].length;
            return node(
                leaf(escapeMathHtml(scientific[1]), token.start, eIndex) +
                leaf(`<span class="math-op math-dot">·</span>`, eIndex, eIndex + 1) +
                leaf("10", eIndex + 1, token.end) +
                `<sup class="math-sup">${leaf(escapeMathHtml(exponent),
                    eIndex + 1, token.end)}</sup>`,
                "number"
            );
        }
        return node(leaf(escapeMathHtml(value), token.start, token.end), "number");
    }

    function stripParens(item) {
        if (!item || item.kind !== "paren" || item.inner === null) {
            return item.html;
        }
        return rangeLeaf(item.openStart, item.openEnd) + item.inner +
            (item.closeStart !== null && item.closeStart !== undefined
                ? rangeLeaf(item.closeStart, item.closeEnd) : "");
    }

    function fraction(numerator, denominator) {
        return node(
            `<span class="math-frac"><span class="math-frac-num">` +
            `${stripParens(numerator)}</span>` +
            `<span class="math-frac-den">${stripParens(denominator)}</span></span>`,
            "fraction"
        );
    }

    function parseExpression() {
        let left = parseTerm();
        while (isOp(peek(), ["+", "-", "−"])) {
            const opToken = next();
            const operator = opToken.value === "+" ? "+" : "−";
            const right = parseTerm();
            const opHtml = leaf(
                `<span class="math-op math-op-spaced">${operator}</span>`,
                opToken.start, opToken.end);
            if (!right) {
                left = node(`${left.html}${opHtml}`);
                break;
            }
            left = node(`${left.html}${opHtml}${right.html}`, "sum");
        }
        return left;
    }

    function startsPrimary(token) {
        return token && (token.type === "number" || token.type === "ident" ||
            token.type === "symbol" || isOp(token, ["("]) ||
            (absDepth === 0 && isOp(token, ["|"])));
    }

    function parseTerm() {
        let left = parseUnary();
        if (!left) return null;
        while (true) {
            const token = peek();
            if (isOp(token, ["/", "÷"])) {
                next();
                const right = parseUnary();
                if (!right) {
                    // Just typed / : show a fraction with an empty
                    // denominator box, never the slash itself.
                    left = annotate
                        ? fraction(left, node(emptyLeaf(token.end)))
                        : node(`${left.html}<span class="math-op">/</span>`);
                    break;
                }
                left = fraction(left, right);
            } else if (isOp(token, ["*", "×", "·"])) {
                next();
                const right = parseUnary();
                const separator = leaf(
                    `<span class="math-op math-dot">·</span>`,
                    token.start, token.end);
                if (!right) {
                    left = node(`${left.html}${separator}`);
                    break;
                }
                left = node(`${left.html}${separator}${right.html}`, "product");
            } else if (startsPrimary(token)) {
                const right = parseUnary();
                if (!right) break;
                const separator = leaf(
                    `<span class="math-op math-dot">·</span>`,
                    token.start, token.start);
                left = node(`${left.html}${separator}${right.html}`, "product");
            } else {
                break;
            }
        }
        return left;
    }

    function parseUnary() {
        if (isOp(peek(), ["-", "−"])) {
            const opToken = next();
            const operand = parseUnary();
            const opHtml = leaf(`<span class="math-op">−</span>`,
                opToken.start, opToken.end);
            return operand
                ? node(`${opHtml}${operand.html}`, "negation")
                : node(opHtml);
        }
        if (isOp(peek(), ["+"])) {
            next();
            return parseUnary();
        }
        return parsePower();
    }

    function parseExponent() {
        // After ^ : a parenthesized expression, a signed primary, or a
        // primary that may itself carry a power (right-associative).
        if (isOp(peek(), ["("])) {
            const openToken = next();
            const inner = parseExpression();
            const closeToken = isOp(peek(), [")"]) ? next() : null;
            return rangeLeaf(openToken.start, openToken.end) +
                (inner ? inner.html : emptyLeaf(openToken.end)) +
                (closeToken
                    ? rangeLeaf(closeToken.start, closeToken.end) : "");
        }
        if (isOp(peek(), ["-", "−", "+"])) {
            const signToken = next();
            const sign = signToken.value === "+" ? "+" : "−";
            const signHtml = leaf(escapeMathHtml(sign),
                signToken.start, signToken.end);
            const operand = parsePower();
            return operand ? `${signHtml}${operand.html}` : signHtml;
        }
        const operand = parsePower();
        return operand ? operand.html : "";
    }

    function parsePower() {
        let base = parsePrimary();
        if (!base) return null;
        while (true) {
            if (isOp(peek(), ["^"])) {
                const caretToken = next();
                // The ^ itself never shows: the exponent renders raised,
                // with an empty box while nothing is typed yet.
                const exponent = parseExponent() || emptyLeaf(caretToken.end);
                const baseHtml = base.kind === "fraction" || base.kind === "sum"
                    ? `(${base.html})` : base.html;
                base = node(
                    `${baseHtml}<sup class="math-sup">${exponent}</sup>`, "power");
            } else if (peek() && peek().type === "superscript") {
                const supToken = next();
                const exponent = leaf(escapeMathHtml(supToken.value),
                    supToken.start, supToken.end);
                base = node(
                    `${base.html}<sup class="math-sup">${exponent}</sup>`, "power");
            } else if (isOp(peek(), ["_"]) ||
                       (peek() && peek().type === "subscript")) {
                let subscript;
                if (peek().type === "subscript") {
                    const subToken = next();
                    subscript = leaf(escapeMathHtml(subToken.value),
                        subToken.start, subToken.end);
                } else {
                    const underscoreToken = next();
                    if (isOp(peek(), ["("])) {
                        const openToken = next();
                        const inner = parseExpression();
                        const closeToken = isOp(peek(), [")"])
                            ? next() : null;
                        subscript = rangeLeaf(openToken.start, openToken.end) +
                            (inner ? inner.html : emptyLeaf(openToken.end)) +
                            (closeToken ? rangeLeaf(closeToken.start,
                                closeToken.end) : "");
                    } else {
                        const operand = parsePrimary();
                        subscript = operand ? operand.html
                            : emptyLeaf(underscoreToken.end);
                    }
                }
                base = node(
                    `${base.html}<sub class="math-sub">${subscript}</sub>`, "atom");
            } else {
                break;
            }
        }
        return base;
    }

    function parseFunctionArgument() {
        if (isOp(peek(), ["("])) {
            const openToken = next();
            const inner = parseExpression();
            const closed = isOp(peek(), [")"]);
            const closeToken = closed ? next() : null;
            return {
                html: inner ? inner.html : emptyLeaf(openToken.end),
                parenthesized: true,
                closed,
                openToken,
                closeToken
            };
        }
        const operand = parsePrimary();
        return operand
            ? { html: operand.html, parenthesized: false, closed: true }
            : null;
    }

    function parsePrimary() {
        const token = peek();
        if (!token) return null;

        if (token.type === "number") {
            next();
            return renderNumber(token);
        }
        if (token.type === "symbol") {
            next();
            return node(leaf(`<span class="math-var">${token.value}</span>`,
                token.start, token.end));
        }
        if (isOp(token, ["("])) {
            next();
            const inner = parseExpression();
            const closed = isOp(peek(), [")"]);
            const closeToken = closed ? next() : null;
            const innerHtml = inner ? inner.html : emptyLeaf(token.end);
            return node(
                `${leaf("(", token.start, token.end)}${innerHtml}` +
                (closeToken ? leaf(")", closeToken.start, closeToken.end) : ""),
                "paren", innerHtml, {
                    openStart: token.start, openEnd: token.end,
                    closeStart: closeToken ? closeToken.start : null,
                    closeEnd: closeToken ? closeToken.end : null
                });
        }
        if (isOp(token, ["|"])) {
            next();
            absDepth++;
            const inner = parseExpression();
            absDepth--;
            const closed = isOp(peek(), ["|"]);
            const closeToken = closed ? next() : null;
            return node(
                `<span class="math-abs">${leaf("|", token.start, token.end)}` +
                `${inner ? inner.html : emptyLeaf(token.end)}` +
                `${closeToken ? leaf("|", closeToken.start, closeToken.end) : ""}</span>`);
        }
        if (token.type === "ident") {
            next();
            const lower = token.value.toLowerCase();
            if (FUNCTIONS.has(lower)) {
                // Function power: sin^2(x) -> sin²(x)
                let exponentHtml = "";
                if (isOp(peek(), ["^"])) {
                    const caretToken = next();
                    exponentHtml = parseExponent() || emptyLeaf(caretToken.end);
                } else if (peek() && peek().type === "superscript") {
                    const supToken = next();
                    exponentHtml = leaf(escapeMathHtml(supToken.value),
                        supToken.start, supToken.end);
                }
                const argument = parseFunctionArgument();
                if (lower === "sqrt" && !exponentHtml) {
                    const radicand = argument
                        ? (argument.parenthesized
                            ? rangeLeaf(argument.openToken.start,
                                    argument.openToken.end) +
                                argument.html +
                                (argument.closeToken
                                    ? rangeLeaf(argument.closeToken.start,
                                        argument.closeToken.end)
                                    : "")
                            : argument.html)
                        : emptyLeaf(token.end);
                    return node(
                        `<span class="math-sqrt">` +
                        `${leaf(`<span class="math-radical">√</span>`,
                            token.start, token.end)}` +
                        `<span class="math-radicand">${radicand}</span></span>`);
                }
                if (lower === "abs" && !exponentHtml) {
                    const inner = argument
                        ? (argument.parenthesized
                            ? rangeLeaf(argument.openToken.start,
                                    argument.openToken.end) +
                                argument.html +
                                (argument.closeToken
                                    ? rangeLeaf(argument.closeToken.start,
                                        argument.closeToken.end)
                                    : "")
                            : argument.html)
                        : emptyLeaf(token.end);
                    return node(
                        `<span class="math-abs">` +
                        `${leaf("|", token.start, token.end)}${inner}` +
                        `${leaf("|", token.end, token.end)}</span>`);
                }
                const name = leaf(`<span class="math-fn">${lower}</span>`,
                        token.start, token.end) +
                    (exponentHtml
                        ? `<sup class="math-sup">${exponentHtml}</sup>` : "");
                if (!argument) return node(name, "function");
                const argumentHtml = argument.parenthesized
                    ? `${leaf("(", argument.openToken.start,
                            argument.openToken.end)}${argument.html}` +
                      (argument.closeToken
                          ? leaf(")", argument.closeToken.start,
                                argument.closeToken.end)
                          : "")
                    : `<span class="math-thin"></span>${argument.html}`;
                return node(`${name}${argumentHtml}`, "function");
            }
            if (GREEK[lower]) {
                return node(leaf(`<span class="math-var">${GREEK[lower]}</span>`,
                    token.start, token.end));
            }
            if (lower === "infinity" || lower === "inf") {
                return node(leaf(`<span class="math-var">∞</span>`,
                    token.start, token.end));
            }
            if (token.value.length === 1) {
                return node(leaf(
                    `<span class="math-var">${escapeMathHtml(token.value)}</span>`,
                    token.start, token.end));
            }
            return node(leaf(
                `<span class="math-ident">${escapeMathHtml(token.value)}</span>`,
                token.start, token.end));
        }
        if (token.type === "text" || isOp(token, [",", "≤", "≥"])) {
            next();
            const spaced = ["=", "<", ">", "≤", "≥"].includes(token.value);
            return node(leaf(
                `<span class="math-op${spaced ? " math-op-spaced" : ""}">` +
                `${escapeMathHtml(token.value)}</span>`,
                token.start, token.end), "text");
        }
        return null;
    }

    const result = parseExpression();
    let html = result ? result.html : "";
    // Render any leftovers (unbalanced input) as escaped literal text.
    while (pos < tokens.length) {
        const leftover = tokens[pos++];
        html += leaf(escapeMathHtml(leftover.value),
            leftover.start, leftover.end);
    }
    return html;
}
// MATH TYPESET END


// Next plain caret offset for ArrowLeft/ArrowRight. Skips the
// structural ")/(" between a fraction's numerator and denominator in
// one press, and ArrowRight exits a bare/parenthesized exponent
// (Desmos behavior) instead of stepping through its closing paren.
function mathEditorNextCaret(value, caret, direction) {
    if (direction > 0) {
        if (value.slice(caret, caret + 3) === ")/(") return caret + 3;
        const exponent = mathEditorExponentAt(value, caret);
        if (exponent && caret >= exponent.contentStart &&
            caret < exponent.end && exponent.end > caret) {
            return exponent.end;
        }
        return Math.min(value.length, caret + 1);
    }
    if (value.slice(caret - 3, caret) === ")/(") return caret - 3;
    return Math.max(0, caret - 1);
}

// MATH EDITOR START
// Typeset expression editor (Desmos-style): the field itself shows real
// mathematics while typing. Typing ^ moves into a raised exponent box
// (the ^ never shows), * shows as ·, sqrt( as √, pi as π, a/b as a
// stacked fraction. The plain syntax (x-e^(x^2)) stays the source of
// truth internally; the contenteditable only renders it via the escaped
// renderMathHTML(..., true) leaves, whose data-s/data-e plain offsets
// map the caret both ways. An input-compatible adapter (value,
// selectionStart/End, setSelectionRange, setRangeText, maxLength) keeps
// every existing call site working unchanged.

function mathEditorRender(state) {
    const element = state.element;
    element.innerHTML = state.value
        ? `<span class="math-typeset">${renderMathHTML(state.value, true)}</span>`
        : "";
    element.classList.toggle("is-empty", !state.value);
}

function mathEditorLeaves(state) {
    return Array.from(state.element.querySelectorAll(".math-leaf"));
}

// Plain offset -> DOM position {node, offset} inside a leaf's text.
function mathEditorDomPosition(state, plainOffset) {
    const leaves = mathEditorLeaves(state);
    if (!leaves.length) return { node: state.element, offset: 0 };
    let chosen = null;
    for (const leafEl of leaves) {
        const start = Number(leafEl.dataset.s);
        const end = Number(leafEl.dataset.e);
        if (plainOffset < start) break;
        if (plainOffset <= end) { chosen = leafEl; break; }
        chosen = leafEl;
    }
    if (!chosen) chosen = leaves[0];
    const start = Number(chosen.dataset.s);
    const end = Number(chosen.dataset.e);
    const textNode = chosen.firstChild && chosen.firstChild.nodeType === 3
        ? chosen.firstChild
        : chosen.querySelector("*")?.firstChild;
    if (!textNode || textNode.nodeType !== 3) {
        return { node: chosen, offset: plainOffset >= end ? chosen.childNodes.length : 0 };
    }
    const span = Math.max(1, end - start);
    const ratio = Math.min(1, Math.max(0, (plainOffset - start) / span));
    return {
        node: textNode,
        offset: Math.round(ratio * textNode.textContent.length)
    };
}

// DOM position -> plain offset.
function mathEditorPlainOffset(state, node, offset) {
    let leafEl = node.nodeType === 1 ? node : node.parentElement;
    while (leafEl && leafEl !== state.element &&
           !leafEl.classList?.contains("math-leaf")) {
        leafEl = leafEl.parentElement;
    }
    if (!leafEl || leafEl === state.element) {
        // Click in empty area: before first leaf or after last, by position.
        const leaves = mathEditorLeaves(state);
        if (!leaves.length) return 0;
        return offset === 0 ? 0 : state.value.length;
    }
    const start = Number(leafEl.dataset.s);
    const end = Number(leafEl.dataset.e);
    const text = leafEl.textContent;
    if (!text.length) return start;
    let textOffset = offset;
    if (node.nodeType === 1) {
        textOffset = offset === 0 ? 0 : text.length;
    }
    const ratio = Math.min(1, Math.max(0, textOffset / text.length));
    return start + Math.round(ratio * (end - start));
}

function mathEditorSyncDomSelection(state) {
    if (document.activeElement !== state.element) return;
    const selection = window.getSelection();
    if (!selection) return;
    const anchor = mathEditorDomPosition(state, state.anchor);
    const focus = mathEditorDomPosition(state, state.focus);
    state.syncingSelection = true;
    try {
        selection.setBaseAndExtent(
            anchor.node, anchor.offset, focus.node, focus.offset);
        // Remember the exact DOM selection we just set. The browser
        // fires selectionchange asynchronously for it, and mapping that
        // echo back to plain offsets can rewind the caret (empty
        // exponent boxes and undisplayed structural tokens like the
        // parentheses of e^(x^2) have no text to map through), which
        // corrupted typing and shrank Ctrl+A. The handler ignores
        // echoes of our own sync.
        state.lastSyncedSelection = {
            anchorNode: selection.anchorNode,
            anchorOffset: selection.anchorOffset,
            focusNode: selection.focusNode,
            focusOffset: selection.focusOffset,
            value: state.value
        };
    } catch (error) {
        // Detached node during re-render; next sync will fix it.
    }
    state.syncingSelection = false;
    mathEditorScrollCaretIntoView(state);
}

function mathEditorScrollCaretIntoView(state) {
    const element = state.element;
    const leaves = mathEditorLeaves(state);
    const focus = Math.max(state.anchor, state.focus);
    let target = null;
    for (const leafEl of leaves) {
        if (Number(leafEl.dataset.s) <= focus) target = leafEl;
    }
    if (!target) { element.scrollLeft = 0; return; }
    const left = target.offsetLeft;
    const right = left + target.offsetWidth;
    if (right > element.scrollLeft + element.clientWidth - 8) {
        element.scrollLeft = right - element.clientWidth + 16;
    } else if (left < element.scrollLeft + 8) {
        element.scrollLeft = Math.max(0, left - 16);
    }
}

function mathEditorSetSelection(state, start, end, anchorFirst = true) {
    const length = state.value.length;
    start = Math.max(0, Math.min(start, length));
    end = Math.max(0, Math.min(end, length));
    if (anchorFirst) {
        state.anchor = start;
        state.focus = end;
    } else {
        state.anchor = end;
        state.focus = start;
    }
    mathEditorSyncDomSelection(state);
}

function mathEditorSelectionRange(state) {
    return {
        start: Math.min(state.anchor, state.focus),
        end: Math.max(state.anchor, state.focus)
    };
}

function mathEditorPushUndo(state) {
    state.undoStack.push({
        value: state.value, anchor: state.anchor, focus: state.focus
    });
    if (state.undoStack.length > 100) state.undoStack.shift();
    state.redoStack.length = 0;
}

function mathEditorApplyEdit(state, newValue, newAnchor, newFocus,
                             recordUndo = true) {
    if (recordUndo) mathEditorPushUndo(state);
    state.value = newValue.slice(0, state.maxLength);
    state.anchor = Math.min(newAnchor, state.value.length);
    state.focus = Math.min(newFocus, state.value.length);
    mathEditorRender(state);
    mathEditorSyncDomSelection(state);
    state.element.dispatchEvent(new Event("input", { bubbles: true }));
}

// Extent [start, end) of the exponent the caret is inside, or null.
// Handles x^2, x^12, x^-2, x^(1/2), sin^2(x). Parenthesized exponents
// report parenthesized=true (operators stay inside the parentheses).
function mathEditorExponentAt(value, caret) {
    // Scan backwards for the exponent enclosing the caret. A bare power
    // (x^2, sin^2(x)) is only a candidate: if it sits inside a
    // parenthesized exponent e^(x^2), the parenthesized one wins, so
    // ArrowRight/operator handling sees the outer exponent.
    let index = caret - 1;
    let depth = 0;
    let candidate = null;
    while (index >= 0) {
        const character = value[index];
        if (character === ")") depth++;
        else if (character === "(") {
            if (depth === 0) {
                if (value[index - 1] === "^") {
                    let closeDepth = 1;
                    let close = index + 1;
                    while (close < value.length && closeDepth > 0) {
                        if (value[close] === "(") closeDepth++;
                        else if (value[close] === ")") closeDepth--;
                        close++;
                    }
                    return {
                        start: index - 1,
                        contentStart: index + 1,
                        end: closeDepth === 0 ? close : value.length,
                        parenthesized: true
                    };
                }
                return candidate;
            }
            depth--;
        } else if (character === "^" && depth === 0 && !candidate) {
            let end = index + 1;
            if (value[end] === "-" || value[end] === "+") end++;
            const run = value.slice(end).match(
                /^(?:\d+(?:\.\d*)?|\.\d+|[A-Za-z_][A-Za-z0-9_]*)/);
            if (run) end += run[0].length;
            while (value[end] === "^") {
                end++;
                if (value[end] === "-" || value[end] === "+") end++;
                const nested = value.slice(end).match(
                    /^(?:\d+(?:\.\d*)?|\.\d+|[A-Za-z_][A-Za-z0-9_]*)/);
                if (!nested) break;
                end += nested[0].length;
            }
            candidate = {
                start: index,
                contentStart: index + 1,
                end,
                parenthesized: false
            };
        } else if (depth === 0 && "+-*/=<>,".includes(character)) {
            return candidate;
        }
        index--;
    }
    return candidate;
}

function mathEditorInsertText(state, text) {
    const clean = text.replace(/[\r\n\t]+/g, " ");
    if (!clean) return;
    const { start, end } = mathEditorSelectionRange(state);
    let insertAt = start;
    let replaceEnd = end;
    // Typing an operator while inside a bare exponent exits it first
    // (Desmos behavior): x^2 then + continues at the base level.
    if (start === end && /^[+\-*/=<>]$/.test(clean)) {
        const exponent = mathEditorExponentAt(state.value, start);
        if (exponent && !exponent.parenthesized &&
            start > exponent.contentStart && start < exponent.end) {
            insertAt = exponent.end;
            replaceEnd = exponent.end;
        }
    }
    const room = state.maxLength - (state.value.length - (replaceEnd - insertAt));
    const inserted = clean.slice(0, Math.max(0, room));
    if (!inserted) return;
    const newValue = state.value.slice(0, insertAt) + inserted +
        state.value.slice(replaceEnd);
    const caret = insertAt + inserted.length;
    mathEditorApplyEdit(state, newValue, caret, caret);
}

function mathEditorDelete(state, direction) {
    const { start, end } = mathEditorSelectionRange(state);
    if (start !== end) {
        mathEditorApplyEdit(state,
            state.value.slice(0, start) + state.value.slice(end), start, start);
        return;
    }
    if (direction < 0 && start > 0) {
        // Backspacing over an opening paren removes its matching close
        // too, instead of leaving a stray ) behind (e^(x^2), sqrt(x)).
        let newValue = state.value.slice(0, start - 1) +
            state.value.slice(start);
        if (state.value[start - 1] === "(") {
            let depth = 1;
            let close = start;
            while (close < state.value.length && depth > 0) {
                if (state.value[close] === "(") depth++;
                else if (state.value[close] === ")") depth--;
                close++;
            }
            if (depth === 0) {
                newValue = state.value.slice(0, start - 1) +
                    state.value.slice(start, close - 1) +
                    state.value.slice(close);
            }
        }
        mathEditorApplyEdit(state, newValue, start - 1, start - 1);
    } else if (direction > 0 && start < state.value.length) {
        mathEditorApplyEdit(state,
            state.value.slice(0, start) + state.value.slice(start + 1),
            start, start);
    }
}

function mathEditorUndo(state, redo = false) {
    const from = redo ? state.redoStack : state.undoStack;
    const to = redo ? state.undoStack : state.redoStack;
    const entry = from.pop();
    if (!entry) return;
    to.push({ value: state.value, anchor: state.anchor, focus: state.focus });
    state.value = entry.value;
    state.anchor = entry.anchor;
    state.focus = entry.focus;
    mathEditorRender(state);
    mathEditorSyncDomSelection(state);
    state.element.dispatchEvent(new Event("input", { bubbles: true }));
}

function setupMathEditor(element) {
    const state = {
        element,
        value: "",
        anchor: 0,
        focus: 0,
        // Same cap as the engine/share limit (1024). The constant is
        // declared above the setupMathEditor() calls; in the test
        // sandbox (extracted section, no declaration) it is simply
        // undefined, hence the typeof guard.
        maxLength: typeof MAX_EXPRESSION_LENGTH === "number"
            ? MAX_EXPRESSION_LENGTH : 1024,
        undoStack: [],
        redoStack: [],
        composing: false,
        syncingSelection: false,
        lastSyncedSelection: null,
        pointerSelecting: false,
        lastPointerUp: 0,
        lastKeydownInsert: null
    };
    mathEditorStates.set(element, state);

    Object.defineProperties(element, {
        value: {
            get: () => state.value,
            set: next => {
                state.value = String(next ?? "").slice(0, state.maxLength);
                state.anchor = state.focus = state.value.length;
                state.undoStack.length = 0;
                state.redoStack.length = 0;
                mathEditorRender(state);
                mathEditorSyncDomSelection(state);
            }
        },
        selectionStart: {
            get: () => Math.min(state.anchor, state.focus)
        },
        selectionEnd: {
            get: () => Math.max(state.anchor, state.focus)
        },
        maxLength: { get: () => state.maxLength }
    });
    element.setSelectionRange = (start, end) => {
        mathEditorSetSelection(state, start, end ?? start);
    };
    element.setRangeText = (text, start, end, mode = "preserve") => {
        const newValue = state.value.slice(0, start) + text +
            state.value.slice(end);
        let anchor = start;
        let focus = start;
        if (mode === "end") anchor = focus = start + text.length;
        else if (mode === "select") { anchor = start; focus = start + text.length; }
        else if (mode === "preserve") {
            anchor = state.anchor <= start ? state.anchor
                : state.anchor >= end
                    ? state.anchor + text.length - (end - start) : start;
            focus = state.focus <= start ? state.focus
                : state.focus >= end
                    ? state.focus + text.length - (end - start) : start;
        }
        mathEditorApplyEdit(state, newValue, anchor, focus);
    };
    element.select = () => mathEditorSetSelection(state, 0, state.value.length);

    element.addEventListener("beforeinput", event => {
        if (state.composing) return;
        const type = event.inputType;
        if (type === "insertText" && event.data != null) {
            event.preventDefault();
            // Some browsers still fire beforeinput after a keydown we
            // already handled (and preventDefault-ed). That echo would
            // insert the character twice — e.g. typing + mid-exponent
            // exited to x^12+ on keydown, then the echo added a second
            // + (x^12++). Ignore a beforeinput that exactly repeats
            // the keydown insert we just applied; a genuine second
            // keypress arrives as its own keydown first and overwrites
            // the marker, so fast typing is unaffected.
            const echo = state.lastKeydownInsert;
            if (echo && echo.text === event.data &&
                echo.value === state.value &&
                echo.caret === state.focus &&
                Date.now() - echo.time < 100) {
                state.lastKeydownInsert = null;
                return;
            }
            mathEditorInsertText(state, event.data);
        } else if (type === "deleteContentBackward") {
            event.preventDefault();
            mathEditorDelete(state, -1);
        } else if (type === "deleteContentForward") {
            event.preventDefault();
            mathEditorDelete(state, 1);
        } else if (type === "deleteByCut") {
            event.preventDefault();
            const { start, end } = mathEditorSelectionRange(state);
            if (start !== end) {
                mathEditorApplyEdit(state,
                    state.value.slice(0, start) + state.value.slice(end),
                    start, start);
            }
        } else if (type === "historyUndo") {
            event.preventDefault();
            mathEditorUndo(state);
        } else if (type === "historyRedo") {
            event.preventDefault();
            mathEditorUndo(state, true);
        } else if (type.startsWith("insert") || type.startsWith("delete")) {
            // Paste/drop/paragraph etc. are handled by their own events;
            // never let the browser mutate the typeset DOM directly.
            event.preventDefault();
        }
    });

    element.addEventListener("keydown", event => {
        const mod = event.ctrlKey || event.metaKey;
        if (mod && !event.altKey) {
            const key = event.key.toLowerCase();
            if (key === "a") {
                event.preventDefault();
                mathEditorSetSelection(state, 0, state.value.length);
            } else if (key === "z" && !event.shiftKey) {
                event.preventDefault();
                mathEditorUndo(state);
            } else if (key === "y" || (key === "z" && event.shiftKey)) {
                event.preventDefault();
                mathEditorUndo(state, true);
            }
            return; // copy/cut/paste handled by clipboard events
        }
        if (event.altKey) return;
        const { start, end } = mathEditorSelectionRange(state);
        switch (event.key) {
            case "Backspace":
                event.preventDefault();
                mathEditorDelete(state, -1);
                break;
            case "Delete":
                event.preventDefault();
                mathEditorDelete(state, 1);
                break;
            case "ArrowLeft": {
                event.preventDefault();
                const target = event.shiftKey
                    ? Math.max(0, state.focus - 1)
                    : (start !== end ? start
                        : mathEditorNextCaret(state.value, start, -1));
                if (event.shiftKey) {
                    state.focus = target;
                    mathEditorSyncDomSelection(state);
                } else {
                    mathEditorSetSelection(state, target, target);
                }
                break;
            }
            case "ArrowRight": {
                event.preventDefault();
                let target;
                if (event.shiftKey) {
                    target = Math.min(state.value.length, state.focus + 1);
                    state.focus = target;
                    mathEditorSyncDomSelection(state);
                } else if (start !== end) {
                    mathEditorSetSelection(state, end, end);
                } else {
                    target = mathEditorNextCaret(state.value, start, 1);
                    mathEditorSetSelection(state, target, target);
                }
                break;
            }
            case "Home":
                event.preventDefault();
                if (event.shiftKey) {
                    state.focus = 0;
                    mathEditorSyncDomSelection(state);
                } else mathEditorSetSelection(state, 0, 0);
                break;
            case "End":
                event.preventDefault();
                if (event.shiftKey) {
                    state.focus = state.value.length;
                    mathEditorSyncDomSelection(state);
                } else {
                    mathEditorSetSelection(state,
                        state.value.length, state.value.length);
                }
                break;
            default:
                if (event.key.length === 1) {
                    event.preventDefault();
                    mathEditorInsertText(state, event.key);
                    state.lastKeydownInsert = {
                        text: event.key,
                        value: state.value,
                        caret: state.focus,
                        time: Date.now()
                    };
                }
                // Enter/Tab/Escape fall through to existing handlers.
        }
    });

    element.addEventListener("paste", event => {
        event.preventDefault();
        const text = event.clipboardData?.getData("text/plain") || "";
        mathEditorInsertText(state, text);
    });
    element.addEventListener("copy", event => {
        const { start, end } = mathEditorSelectionRange(state);
        if (start === end) return;
        event.preventDefault();
        event.clipboardData?.setData("text/plain",
            state.value.slice(start, end));
    });
    element.addEventListener("cut", event => {
        const { start, end } = mathEditorSelectionRange(state);
        if (start === end) return;
        event.preventDefault();
        event.clipboardData?.setData("text/plain",
            state.value.slice(start, end));
        mathEditorApplyEdit(state,
            state.value.slice(0, start) + state.value.slice(end), start, start);
    });
    element.addEventListener("drop", event => {
        event.preventDefault();
        const text = event.dataTransfer?.getData("text/plain") || "";
        if (text) mathEditorInsertText(state, text);
    });
    element.addEventListener("dragover", event => event.preventDefault());

    element.addEventListener("compositionstart", () => {
        state.composing = true;
    });
    element.addEventListener("compositionend", event => {
        state.composing = false;
        mathEditorRender(state);
        if (event.data) mathEditorInsertText(state, event.data);
        else mathEditorSyncDomSelection(state);
    });

    // Mouse/touch selection: sync plain offsets from the DOM selection.
    // Keyboard selection is handled in keydown, and our own programmatic
    // syncs echo back through selectionchange with DOM positions that
    // can map to rewound plain offsets (empty exponent boxes, hidden
    // structural parens) — those echoes must never move the caret.
    // Only pointer-driven selection changes are adopted.
    element.addEventListener("pointerdown", () => {
        state.pointerSelecting = true;
    });
    const endPointerSelection = () => {
        state.pointerSelecting = false;
        state.lastPointerUp = Date.now();
    };
    element.addEventListener("pointerup", endPointerSelection);
    element.addEventListener("pointercancel", endPointerSelection);
    document.addEventListener("selectionchange", () => {
        if (state.syncingSelection || state.composing) return;
        if (document.activeElement !== element) return;
        const selection = window.getSelection();
        if (!selection || !selection.anchorNode) return;
        if (!element.contains(selection.anchorNode) ||
            !element.contains(selection.focusNode)) return;
        const synced = state.lastSyncedSelection;
        if (synced && synced.value === state.value &&
            synced.anchorNode === selection.anchorNode &&
            synced.anchorOffset === selection.anchorOffset &&
            synced.focusNode === selection.focusNode &&
            synced.focusOffset === selection.focusOffset) {
            return; // echo of our own sync
        }
        if (!state.pointerSelecting &&
            Date.now() - state.lastPointerUp > 1000) {
            return; // not pointer-driven: keyboard/sync, already handled
        }
        const anchor = mathEditorPlainOffset(
            state, selection.anchorNode, selection.anchorOffset);
        const focus = mathEditorPlainOffset(
            state, selection.focusNode, selection.focusOffset);
        if (anchor === state.anchor && focus === state.focus) return;
        state.anchor = anchor;
        state.focus = focus;
        element.dispatchEvent(new Event("select", { bubbles: true }));
    });

    element.addEventListener("focus", () => {
        mathEditorSyncDomSelection(state);
    });

    const label = document.querySelector(`label[for="${element.id}"]`);
    if (label) {
        label.addEventListener("click", () => element.focus());
    }

    mathEditorRender(state);
    return state;
}
// MATH EDITOR END

const TRANSLATIONS = {
    fr: {
        guideEyebrow: "MANUEL D'UTILISATION",
        guideTitle: "Guide complet de C-Math Plotter",
        guideIntro: "Ce manuel présente les outils de calcul, d'analyse et de visualisation disponibles. Les résultats sont numériques : ils dépendent de l'expression, des paramètres et de l'intervalle que vous choisissez.",
        guideSection1: "1. Présentation & prise en main rapide",
        guideSection2: "2. Syntaxe mathématique complète & règles d'écriture",
        guideSection3: "3. Comparaison de fonctions f(x) et g(x)",
        guideSection4: "4. Analyse mathématique avancée — « Analyse & Courbes »",
        guideSection5: "5. Paramètres avancés & personnalisation",
        guideSection6: "6. Mode Suites numériques uₙ",
        guideSection7: "7. Navigation, outils, export & astuces",
        guideSection8: "8. Résolution de problèmes & astuces",
        valuesEyebrow: "ANALYSE NUMÉRIQUE",
        valuesTitle: "Tableau de valeurs",
        variationTitle: "Tableau de variation",
        variationInterval: "f(x) sur son domaine de définition réel",
        variationLoading: "Calcul du tableau sur le domaine réel…",
        variationEmpty: "Tracez une fonction pour afficher son tableau de variation.",
        variationTruncated: "Fonction périodique ou très oscillante : seuls les points critiques proches de 0 sont affichés (15 max).",
        variationExported: "Tableau de variation PNG exporté.",
        variationExportError: "Export PNG impossible dans ce navigateur.",
        valuesStart: "Début",
        valuesEnd: "Fin",
        valuesStep: "Pas (Δx)",
        generate: "Générer",
        copy: "Copier",
        functionsMode: "Fonctions f(x)",
        sequencesMode: "Suites (uₙ)",
        table: "Tableau",
        display: "Affichage",
        grid: "Grille",
        area: "Aire ∫",
        export: "Exporter",
        exportPng: "Exporter PNG",
        exportCsv: "Exporter CSV",
        shareLink: "Partager le lien",
        reset: "Réinitialiser",
        resetView: "Réinitialiser la vue",
        guide: "Guide",
        functionMode: "Fonction f(x)",
        sequenceMode: "Suite numérique",
        expression: "Expression",
        addG: "Ajouter g(x)",
        parameters: "Paramètres (a, b)",
        parametersTitle: "Paramètres",
        animateParameter: "Animer le paramètre {name}",
        pauseParameter: "Mettre en pause le paramètre {name}",
        parameterValue: "Valeur du paramètre {name}",
        parameterSlider: "Curseur du paramètre {name}",
        parameterMinimum: "Minimum du paramètre {name}",
        parameterMaximum: "Maximum du paramètre {name}",
        invalidParameterValue: "Saisissez une valeur numérique comprise entre les bornes.",
        invalidParameterBounds: "Saisissez des bornes numériques valides, avec un minimum inférieur au maximum.",
        parameterA: "Paramètre a",
        parameterB: "Paramètre b",
        xMin: "X min",
        xMax: "X max",
        xValue: "x =",
        calculatePlot: "Calculer & tracer",
        analysisCurves: "Analyse & Courbes",
        showDerivative: "Afficher la dérivée",
        plotDerivative: "Tracer f'(x) en violet",
        showGDerivative: "Afficher la dérivée de g",
        plotGDerivative: "Tracer g'(x) en pointillés",
        analyzeConcavity: "Analyser la concavité",
        plotConcavity: "Tracer f''(x) & points d'inflexion",
        keyPoints: "Points remarquables",
        rootsIntersections: "Racines f(x)=0 & Intersections f=g",
        tangentLine: "Droite tangente",
        tangentAtX: "Tangente à f(x) au point x",
        showExtrema: "Min / Max locaux",
        plotExtrema: "Minimums et maximums de f(x)",
        areaBetween: "Aire entre f et g",
        areaBetweenSub: "∫|f(x) − g(x)|dx sur les bornes",
        rootsLabel: "Racines",
        extremaLabel: "Min / Max",
        intersectionsLabel: "Intersections f = g",
        areaLabel: "Aire ∫|f − g|",
        localMin: "min",
        localMax: "max",
        advancedSettings: "Paramètres avancés",
        yAxis: "Axe Y",
        yMin: "Y minimum",
        yMax: "Y maximum",
        angleMode: "Mode d'angle",
        integrationBounds: "Bornes d'intégration",
        integrationMin: "Borne d’intégration x₁",
        integrationMax: "Borne d’intégration x₂",
        autoView: "Auto (= vue)",
        sequenceExpression: "Expression de la suite",
        explicit: "Explicite",
        recursive: "Récurrente",
        nMin: "n minimum",
        nMax: "n maximum",
        evaluateN: "Évaluer pour n =",
        initialValue: "Valeur initiale u₀",
        calculateSequence: "Calculer la suite",
        computedTerms: "Termes calculés",
        examplesHistory: "Exemples & Historique",
        recent: "Récents",
        clear: "Effacer",
        dampedWave: "Onde amortie",
        quickExamples: "Exemples rapides",
        variablesConstants: "Variables & constantes",
        operators: "Opérateurs",
        powersRoots: "Puissances & racines",
        functions: "Fonctions",
        fractionKey: "Fraction",
        cursorLeft: "Curseur à gauche",
        cursorRight: "Curseur à droite",
        clearExpression: "Effacer l'expression",
        plotKey: "= Tracer",
        graph: "Graphe",
        tangentAtX0: "Tangente en x₀",
        lastTerm: "Dernier terme",
        computingGraph: "Calcul du graphe...",
        concavityLegend: "f''(x) / Inflexion",
        zoomHint: "Molette ou pincement pour zoomer",
        panHint: "Glisser pour déplacer",
        footerTagline: "Calculatrice graphique de fonctions et suites, exécutée localement en WebAssembly avec repli sur le serveur C.",
        footerMobileTagline: "Traceur de fonctions et de suites, moteur C/WASM natif.",
        footerMobileGuide: "Guide",
        footerMobileTerms: "Conditions",
        product: "Produit",
        home: "Accueil",
        guideManual: "Guide & Manuel",
        tools: "Outils",
        functionsFg: "Fonctions f(x) & g(x)",
        numericSequences: "Suites numériques uₙ",
        analysis: "Analyse",
        derivatives: "Dérivées f'(x)",
        integrals: "Intégrales ∫",
        concavityInflection: "Concavité & inflexion",
        contact: "Contact",
        version: "Version",
        copyright: "© 2026 C-Math Plotter. Tous droits réservés.",
        terms: "Conditions d'utilisation",
        termsEyebrow: "C-MATH PLOTTER",
        termsTitle: "Conditions d'utilisation",
        termsMeta: "Version 2 — 17 décembre 2026",
        termsS1Title: "1. Objet du service",
        termsS1Body: "C-Math Plotter est un outil gratuit de tracé et d'analyse de fonctions mathématiques (courbes, dérivées, intégrales, racines, tableaux de variation, suites). L'accès au service implique l'acceptation pleine et entière des présentes conditions. Si vous n'êtes pas d'accord, vous devez cesser d'utiliser le service.",
        termsS2Title: "2. Usage autorisé",
        termsS2Body: "Le service est destiné à un usage personnel, éducatif et pédagogique : apprendre, enseigner, préparer des exercices et des rapports. Tout usage commercial, revente, intégration payante ou exploitation du service à des fins lucratives est interdit sans autorisation écrite préalable de l'éditeur.",
        termsS3Title: "3. Propriété intellectuelle",
        termsS3Body: "Le code source, le design, l'interface, les textes et l'ensemble du contenu de C-Math Plotter sont la propriété exclusive d'Abdelaziz Jaairi, © 2026, tous droits réservés. Toute copie, reproduction, distribution, modification, création d'œuvre dérivée ou rétro-ingénierie du backend sans autorisation écrite préalable est interdite. La consultation du code lorsqu'il est visible ne confère aucun droit de réutilisation. Les résultats et graphiques que vous générez pour vos travaux personnels ou scolaires vous appartiennent.",
        termsS4Title: "4. Exactitude des résultats",
        termsS4Body: "C-Math Plotter est un outil pédagogique fourni « en l'état », sans garantie d'exactitude, d'exhaustivité ou d'adéquation à un usage particulier. Les calculs sont numériques et approximatifs : vérifiez toujours les résultats importants par un calcul indépendant. L'éditeur ne peut être tenu responsable des erreurs, omissions ou décisions prises sur la base des résultats affichés, notamment en contexte d'examen, professionnel ou financier.",
        termsS5Title: "5. Disponibilité du service",
        termsS5Body: "Le service est gratuit et fourni sans garantie de disponibilité. Il peut être interrompu, ralenti, modifié ou supprimé, en tout ou partie, à tout moment et sans préavis, notamment pour maintenance ou raisons techniques. Aucune indemnité ne pourra être réclamée en cas d'indisponibilité.",
        termsS6Title: "6. Comportements interdits",
        termsS6Body: "Sont notamment interdits : surcharger ou attaquer le service, contourner les limites techniques (rate limiting, quotas), extraction massive automatisée (scraping), tentative d'accès non autorisé aux serveurs ou aux données, injection de code malveillant, et tout usage contraire aux lois en vigueur. L'éditeur peut bloquer sans préavis tout accès abusif.",
        termsS7Title: "7. Données personnelles et confidentialité",
        termsS7Body: "Aucun compte n'est requis et aucune donnée personnelle n'est vendue ni cédée. Les expressions sont calculées localement dans votre navigateur (WebAssembly) ; elles ne sont transmises au serveur qu'en solution de repli, uniquement pour effectuer le calcul demandé. Vos préférences (langue, acceptation des conditions) sont stockées localement dans votre navigateur (localStorage). Les hébergeurs (Render, Cloudflare) peuvent générer des journaux techniques standards (adresse IP, navigateur) à des fins de sécurité et de fonctionnement.",
        termsS8Title: "8. Liens externes",
        termsS8Body: "Le service peut contenir des liens vers des sites tiers. L'éditeur n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu, leurs pratiques ou leur disponibilité.",
        termsS9Title: "9. Modification des conditions",
        termsS9Body: "Ces conditions peuvent être modifiées à tout moment. Toute modification importante donne lieu à une nouvelle version et à une nouvelle demande d'acceptation lors de votre prochaine visite. La version en vigueur est celle affichée dans cette fenêtre.",
        termsS10Title: "10. Droit applicable et contact",
        termsS10Body: "Les présentes conditions sont régies par le droit marocain. Pour toute question, demande d'autorisation ou signalement : c.math.plotter@gmail.com.",
        termsAccept: "J'accepte",
        termsClose: "Fermer",
        closeTerms: "Fermer les conditions",
        build: "Build",
        nativeEngine: "Moteur hybride C/WASM",
        closeGuide: "Fermer le guide",
        closeValues: "Fermer le tableau de variation",
        brandHome: "Accueil C-Math Plotter",
        calculationMode: "Mode de calcul",
        language: "Langue",
        expressionAria: "Expression mathématique",
        expressionPlaceholder: "ex: sin(x) · x",
        mathKeyboard: "Clavier mathématique",
        gExpressionAria: "Expression g(x)",
        gExpressionPlaceholder: "ex: cos(x) + 1",
        removeG: "Retirer g(x)",
        dynamicParameters: "Paramètres dynamiques",
        evaluateFx: "Évaluer f(x) pour x",
        sequenceCalculation: "Calcul de suites",
        sequenceExpressionPlaceholder: "ex: 1 ÷ n",
        sequenceType: "Type de suite",
        sequenceExamples: "Exemples de suites",
        backspace: "Retour arrière",
        fullscreen: "Plein écran",
        functionGraph: "Graphe de la fonction",
        displayedFunctions: "Fonctions affichées",
        interactiveGraph: "Graphe interactif de la fonction",
        zoomControls: "Contrôles du zoom",
        zoomIn: "Zoom avant",
        zoomOut: "Zoom arrière",
        footerAria: "Pied de page de C-Math Plotter",
        footerInfo: "Informations sur C-Math Plotter",
        footerHome: "C-Math Plotter — Accueil",
        footerNavigation: "Navigation du pied de page",
        backToTop: "Retour en haut de la page",
        undefined: "Indéfini",
        sequenceDescriptionExplicit: "uₙ = f(n)",
        sequenceDescriptionRecursive: "uₙ₊₁ = f(uₙ), à partir de u₀",
        sequenceIndexError: "Vérifiez les indices (maximum 500 termes).",
        sequenceCalculationError: "Impossible de calculer la suite. Vérifiez l'expression et le serveur.",
        historyLoadError: "Impossible de charger l’historique.",
        historySaveError: "Historique non enregistré sur ce navigateur.",
        historyClearError: "Impossible d’effacer l’historique enregistré.",
        invalidValues: "Vérifiez les valeurs saisies",
        invalidExpression: "Expression invalide — vérifiez la syntaxe (parenthèses, opérateurs).",
        serverError: "Le serveur se réveille, réessayez dans quelques secondes",
        shareMissingExpression: "Saisissez une expression avant de la partager.",
        share: "Partager",
        copied: "Copié ✓",
        clipboardError: "Copie impossible. Vérifiez les permissions du presse-papiers.",
        exportMissingData: "Tracez une fonction avant d’exporter les données.",
        exportDone: "Export CSV téléchargé.",
        exportError: "Export CSV impossible dans ce navigateur.",
        exportPngDone: "Graphique PNG exporté.",
        exportPngError: "Export PNG impossible dans ce navigateur.",
        exportPngMissing: "Tracez une fonction avant d’exporter le graphique.",
        valuesInvalid: "Vérifiez l'expression, les bornes et le pas (minimum 0,01).",
        valuesLoading: "Calcul des valeurs…",
        valuesError: "Impossible de générer le tableau. Vérifiez le serveur et réessayez.",
        valuesCopied: "Tableau copié.",
        valuesResetHint: "Générez pour actualiser le tableau.",
        valuesLimit: "200 valeurs affichées (limite atteinte).",
        valuesCount: count => `${count} valeur${count > 1 ? "s" : ""} affichée${count > 1 ? "s" : ""}.`,
        characterLimit: limit => `Limite : ${limit} caractères`,
        exitFullscreen: "Quitter le plein écran",
        manual: "Manuel",
        showInspector: "Afficher l’inspecteur",
        heroTitle: "Tracez, étudiez et comprenez vos fonctions",
        heroSubtitle: "Le traceur le plus utile pour étudier vos fonctions : graphe interactif, tableau de variation sur le domaine réel et étude complète, en français et en anglais.",
        heroCta: "Commencer",
        heroToolsLink: "Découvrir les outils",
        heroFeature1Title: "Graphe interactif",
        heroFeature1Desc: "Dérivées, intégrale, extrema et tangentes en direct.",
        heroFeature2Title: "Tableau de variation",
        heroFeature2Desc: "Sur le domaine réel, avec limites et doubles barres.",
        heroFeature3Title: "Étude complète",
        heroFeature3Desc: "Domaine, asymptotes, racines et inflexions en un clic.",
        heroFeature4Title: "Suites, complexes, probas",
        heroFeature4Desc: "Tous les outils utiles, réunis au même endroit.",
        toolsTitle: "Outils bac & fac",
        toolsSubtitle: "Étude complète, suites, nombres complexes et probabilités — tout ce qu'il faut pour le bac et la fac.",
        studyTitle: "Étude complète de fonction",
        studyCardDesc: "Domaine, limites, dérivée, asymptotes, extrema, racines… en un clic.",
        suitesCardTitle: "Suites numériques",
        suitesCardDesc: "Termes, monotonie, limite et somme Sₙ, explicites ou récurrentes.",
        complexTitle: "Nombres complexes",
        complexCardDesc: "Module, argument, formes, plan complexe et opérations.",
        probaTitle: "Probabilités",
        probaCardDesc: "Lois binomiale, normale, de Poisson et uniforme.",
        openTool: "Ouvrir",
        closeTool: "Fermer",
        studyEmpty: "Tracez d'abord une fonction f(x), puis ouvrez l'étude complète.",
        studyNumericNote: "Résultats numériques (échantillonnage) : vérifiez les cas particuliers à la main, comme à l'examen.",
        studyDomain: "Domaine de définition",
        studyLimits: "Limites aux bornes",
        studyParity: "Parité et périodicité",
        studyDerivative: "Dérivée et sens de variation",
        studyAsymptotes: "Asymptotes",
        studyExtrema: "Extrema",
        studyRoots: "Racines (f(x) = 0)",
        studyRootsAll: "f(x) = 0 sur tout un intervalle du domaine.",
        studyInflection: "Points d'inflexion",
        studyTangents: "Tangentes remarquables",
        studyEven: "f est paire : courbe symétrique par rapport à l'axe des ordonnées.",
        studyOdd: "f est impaire : courbe symétrique par rapport à l'origine.",
        studyNeither: "f n'est ni paire ni impaire.",
        studyPeriodic: "Périodicité détectée : période 2π (à vérifier).",
        studyNone: "Aucun détecté numériquement.",
        studyVertical: "verticale",
        studyHorizontal: "horizontale",
        studyOblique: "oblique",
        studyMinimum: "Minimum",
        studyMaximum: "Maximum",
        studyTangentAt: "Tangente en",
        studyPrint: "Imprimer / PDF",
        studyVariationLink: "Voir le tableau de variation",
        seqAnalysis: "Analyse de la suite",
        seqIncreasing: "Croissante sur les termes calculés",
        seqDecreasing: "Décroissante sur les termes calculés",
        seqConstant: "Constante sur les termes calculés",
        seqNotMonotone: "Non monotone (alternée ou irrégulière)",
        seqLimit: "Limite estimée",
        seqDiverges: "Semble diverger (termes de plus en plus grands en valeur absolue)",
        seqSum: "Somme des termes affichés",
        complexInput: "Nombre complexe z",
        complexInput2: "Deuxième nombre z₂ (opérations)",
        complexCompute: "Calculer",
        complexModulus: "Module",
        complexArgument: "Argument",
        complexConjugate: "Conjugué",
        complexInverse: "Inverse 1/z",
        complexTrigForm: "Forme trigonométrique",
        complexExpForm: "Forme exponentielle",
        complexError: "Écrivez z comme 3+4i, -2i, 5…",
        probaLaw: "Loi",
        probaBinomial: "Binomiale B(n, p)",
        probaNormal: "Normale N(μ, σ)",
        probaPoisson: "Poisson P(λ)",
        probaUniform: "Uniforme U(a, b)",
        probaCompute: "Calculer",
        probaExpectation: "Espérance E(X)",
        probaVariance: "Variance V(X)",
        probaStd: "Écart-type σ(X)",
        probaError: "Vérifiez les paramètres (n entier ≥ 1, 0 ≤ p ≤ 1, σ > 0, λ > 0, a < b).",
        tryExample: "Essayez :",
        dismissHint: "Masquer les exemples",
        linkCopied: "Lien copié ✓",
        serverWaking: "Le serveur se réveille, encore quelques secondes…",
        errEmptyParens: "Petit souci : des parenthèses vides (). Écrivez par exemple sin(x).",
        errUnbalancedOpen: "Presque ! Il manque une parenthèse fermante ).",
        errUnbalancedClose: "Presque ! Il y a une parenthèse fermante ) en trop.",
        errTrailingOperator: "L'expression se termine par un opérateur — ajoutez un nombre ou x juste après.",
        errDoubleOperator: "Deux opérateurs se suivent — vérifiez ce passage.",
        errUnknownFunction: name => `Fonction inconnue « ${name} ». Essayez sin, cos, tan, ln, exp, sqrt ou abs.`,
        errFunctionSuggestion: (name, suggestion) => `« ${name} » n'existe pas ici — essayez ${suggestion}.`,
        errGeneric: "Presque ! Vérifiez la syntaxe (parenthèses, opérateurs), par exemple sin(x) · x.",
        hideInspector: "Masquer l’inspecteur"
    },
    en: {
        guideEyebrow: "USER GUIDE",
        guideTitle: "Complete C-Math Plotter Guide",
        guideIntro: "This manual describes the calculation, analysis, and visualization tools available. Results are numerical and depend on the expression, parameters, and interval you choose.",
        guideSection1: "1. Overview & quick start",
        guideSection2: "2. Complete mathematical syntax & writing rules",
        guideSection3: "3. Comparing functions f(x) and g(x)",
        guideSection4: "4. Advanced mathematical analysis — “Analysis & Curves”",
        guideSection5: "5. Advanced settings & customization",
        guideSection6: "6. Numeric sequences uₙ mode",
        guideSection7: "7. Navigation, tools, export & tips",
        guideSection8: "8. Troubleshooting & tips",
        valuesEyebrow: "NUMERICAL ANALYSIS",
        valuesTitle: "Table of values",
        variationTitle: "Variation Table",
        variationInterval: "f(x) on its real domain",
        variationLoading: "Computing the table on the real domain…",
        variationEmpty: "Plot a function to display its variation table.",
        variationTruncated: "Periodic or highly oscillatory function: only critical points near 0 are shown (15 max).",
        variationExported: "Variation table PNG exported.",
        variationExportError: "PNG export failed in this browser.",
        valuesStart: "Start",
        valuesEnd: "End",
        valuesStep: "Step (Δx)",
        generate: "Generate",
        copy: "Copy",
        functionsMode: "Functions f(x)",
        sequencesMode: "Sequences (uₙ)",
        table: "Table",
        display: "Display",
        grid: "Grid",
        area: "Area ∫",
        export: "Export",
        exportPng: "Export PNG",
        exportCsv: "Export CSV",
        shareLink: "Share link",
        reset: "Reset",
        resetView: "Reset view",
        guide: "Guide",
        functionMode: "Function f(x)",
        sequenceMode: "Numeric sequence",
        expression: "Expression",
        addG: "Add g(x)",
        parameters: "Parameters (a, b)",
        parametersTitle: "Parameters",
        animateParameter: "Animate parameter {name}",
        pauseParameter: "Pause parameter {name}",
        parameterValue: "Value of parameter {name}",
        parameterSlider: "Slider for parameter {name}",
        parameterMinimum: "Minimum for parameter {name}",
        parameterMaximum: "Maximum for parameter {name}",
        invalidParameterValue: "Enter a numeric value within the parameter bounds.",
        invalidParameterBounds: "Enter valid numeric bounds with a minimum below the maximum.",
        parameterA: "Parameter a",
        parameterB: "Parameter b",
        xMin: "X min",
        xMax: "X max",
        xValue: "x =",
        calculatePlot: "Calculate & plot",
        analysisCurves: "Analysis & Curves",
        showDerivative: "Show derivative",
        plotDerivative: "Plot f'(x) in purple",
        showGDerivative: "Show derivative of g",
        plotGDerivative: "Plot g'(x) dashed",
        analyzeConcavity: "Analyze concavity",
        plotConcavity: "Plot f''(x) & inflection points",
        keyPoints: "Key points",
        rootsIntersections: "Roots f(x)=0 & intersections f=g",
        tangentLine: "Tangent line",
        tangentAtX: "Tangent to f(x) at x",
        showExtrema: "Local min / max",
        plotExtrema: "Minima and maxima of f(x)",
        areaBetween: "Area between f and g",
        areaBetweenSub: "∫|f(x) − g(x)|dx over the bounds",
        rootsLabel: "Roots",
        extremaLabel: "Min / Max",
        intersectionsLabel: "Intersections f = g",
        areaLabel: "Area ∫|f − g|",
        localMin: "min",
        localMax: "max",
        advancedSettings: "Advanced settings",
        yAxis: "Y Axis",
        yMin: "Y minimum",
        yMax: "Y maximum",
        angleMode: "Angle mode",
        integrationBounds: "Integration bounds",
        integrationMin: "Integration bound x₁",
        integrationMax: "Integration bound x₂",
        autoView: "Auto (= view)",
        sequenceExpression: "Sequence expression",
        explicit: "Explicit",
        recursive: "Recursive",
        nMin: "n minimum",
        nMax: "n maximum",
        evaluateN: "Evaluate at n =",
        initialValue: "Initial value u₀",
        calculateSequence: "Calculate sequence",
        computedTerms: "Computed terms",
        examplesHistory: "Examples & History",
        recent: "Recent",
        clear: "Clear",
        dampedWave: "Damped wave",
        quickExamples: "Quick examples",
        variablesConstants: "Variables & constants",
        operators: "Operators",
        powersRoots: "Powers & roots",
        functions: "Functions",
        fractionKey: "Fraction",
        cursorLeft: "Move cursor left",
        cursorRight: "Move cursor right",
        clearExpression: "Clear expression",
        plotKey: "= Plot",
        graph: "Graph",
        tangentAtX0: "Tangent at x₀",
        lastTerm: "Last term",
        computingGraph: "Computing graph...",
        concavityLegend: "f''(x) / Inflection",
        zoomHint: "Scroll or pinch to zoom",
        panHint: "Drag to pan",
        footerTagline: "Online graphing calculator for functions and sequences, powered locally by WebAssembly with a C-server fallback.",
        footerMobileTagline: "Function and sequence plotter, native C/WASM engine.",
        footerMobileGuide: "Guide",
        footerMobileTerms: "Terms",
        product: "Product",
        home: "Home",
        guideManual: "Guide & Manual",
        tools: "Tools",
        functionsFg: "Functions f(x) & g(x)",
        numericSequences: "Numeric sequences uₙ",
        analysis: "Analysis",
        derivatives: "Derivatives f'(x)",
        integrals: "Integrals ∫",
        concavityInflection: "Concavity & inflection",
        contact: "Contact",
        version: "Version",
        copyright: "© 2026 C-Math Plotter. All rights reserved.",
        terms: "Terms of Use",
        termsEyebrow: "C-MATH PLOTTER",
        termsTitle: "Terms of Use",
        termsMeta: "Version 2 — December 17, 2026",
        termsS1Title: "1. Purpose of the service",
        termsS1Body: "C-Math Plotter is a free tool for plotting and analyzing mathematical functions (curves, derivatives, integrals, roots, variation tables, sequences). Accessing the service implies full acceptance of these terms. If you do not agree, you must stop using the service.",
        termsS2Title: "2. Permitted use",
        termsS2Body: "The service is intended for personal, educational and teaching use: learning, teaching, preparing exercises and reports. Any commercial use, resale, paid integration or exploitation of the service for profit is prohibited without the publisher's prior written permission.",
        termsS3Title: "3. Intellectual property",
        termsS3Body: "The source code, design, interface, texts and all content of C-Math Plotter are the exclusive property of Abdelaziz Jaairi, © 2026, all rights reserved. Any copying, reproduction, distribution, modification, derivative work or reverse engineering of the backend without prior written permission is prohibited. Viewing the code where visible grants no reuse rights. Results and graphs you generate for your personal or school work belong to you.",
        termsS4Title: "4. Accuracy of results",
        termsS4Body: "C-Math Plotter is an educational tool provided \"as is\", without warranty of accuracy, completeness or fitness for a particular purpose. Calculations are numerical and approximate: always verify important results independently. The publisher cannot be held liable for errors, omissions or decisions based on displayed results, notably in exam, professional or financial contexts.",
        termsS5Title: "5. Service availability",
        termsS5Body: "The service is free and provided without any availability guarantee. It may be interrupted, slowed, modified or discontinued, in whole or in part, at any time and without notice, notably for maintenance or technical reasons. No compensation may be claimed for unavailability.",
        termsS6Title: "6. Prohibited conduct",
        termsS6Body: "Prohibited conduct includes: overloading or attacking the service, bypassing technical limits (rate limiting, quotas), mass automated extraction (scraping), attempted unauthorized access to servers or data, injecting malicious code, and any use contrary to applicable law. The publisher may block abusive access without notice.",
        termsS7Title: "7. Personal data and privacy",
        termsS7Body: "No account is required and no personal data is sold or shared. Expressions are computed locally in your browser (WebAssembly); they are sent to the server only as a fallback, solely to perform the requested calculation. Your preferences (language, terms acceptance) are stored locally in your browser (localStorage). Hosting providers (Render, Cloudflare) may generate standard technical logs (IP address, browser) for security and operation.",
        termsS8Title: "8. External links",
        termsS8Body: "The service may contain links to third-party websites. The publisher has no control over these sites and declines all responsibility for their content, practices or availability.",
        termsS9Title: "9. Changes to these terms",
        termsS9Body: "These terms may be modified at any time. Any significant change results in a new version and a new acceptance request on your next visit. The version in force is the one displayed in this window.",
        termsS10Title: "10. Governing law and contact",
        termsS10Body: "These terms are governed by Moroccan law. For any question, permission request or report: c.math.plotter@gmail.com.",
        termsAccept: "I accept",
        termsClose: "Close",
        closeTerms: "Close terms",
        build: "Build",
        nativeEngine: "Hybrid C/WASM engine",
        closeGuide: "Close guide",
        closeValues: "Close variation table",
        brandHome: "C-Math Plotter home",
        calculationMode: "Calculation mode",
        language: "Language",
        expressionAria: "Mathematical expression",
        expressionPlaceholder: "e.g. sin(x) · x",
        mathKeyboard: "Math keyboard",
        gExpressionAria: "Expression g(x)",
        gExpressionPlaceholder: "e.g. cos(x) + 1",
        removeG: "Remove g(x)",
        dynamicParameters: "Dynamic parameters",
        evaluateFx: "Evaluate f(x) at x",
        sequenceCalculation: "Sequence calculation",
        sequenceExpressionPlaceholder: "e.g. 1 ÷ n",
        sequenceType: "Sequence type",
        sequenceExamples: "Sequence examples",
        backspace: "Backspace",
        fullscreen: "Fullscreen",
        functionGraph: "Function graph",
        displayedFunctions: "Displayed functions",
        interactiveGraph: "Interactive function graph",
        zoomControls: "Zoom controls",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        footerAria: "C-Math Plotter footer",
        footerInfo: "Information about C-Math Plotter",
        footerHome: "C-Math Plotter — Home",
        footerNavigation: "Footer navigation",
        backToTop: "Back to top",
        undefined: "Undefined",
        sequenceDescriptionExplicit: "uₙ = f(n)",
        sequenceDescriptionRecursive: "uₙ₊₁ = f(uₙ), starting from u₀",
        sequenceIndexError: "Check the indices (maximum 500 terms).",
        sequenceCalculationError: "Unable to calculate the sequence. Check the expression and server.",
        historyLoadError: "Unable to load history.",
        historySaveError: "History could not be saved in this browser.",
        historyClearError: "Unable to clear saved history.",
        invalidValues: "Check the entered values",
        invalidExpression: "Invalid expression — check the syntax (parentheses, operators).",
        serverError: "The server is waking up, please retry in a few seconds",
        shareMissingExpression: "Enter an expression before sharing it.",
        share: "Share",
        copied: "Copied ✓",
        clipboardError: "Copy failed. Check clipboard permissions.",
        exportMissingData: "Plot a function before exporting data.",
        exportDone: "CSV export downloaded.",
        exportError: "CSV export failed in this browser.",
        exportPngDone: "PNG graph exported.",
        exportPngError: "PNG export failed in this browser.",
        exportPngMissing: "Plot a function before exporting the graph.",
        valuesInvalid: "Check the expression, bounds, and step (minimum 0.01).",
        valuesLoading: "Calculating values…",
        valuesError: "Unable to generate the table. Check the server and try again.",
        valuesCopied: "Table copied.",
        valuesResetHint: "Generate to refresh the table.",
        valuesLimit: "200 values shown (limit reached).",
        valuesCount: count => `${count} value${count === 1 ? "" : "s"} shown.`,
        characterLimit: limit => `Limit: ${limit} characters`,
        exitFullscreen: "Exit fullscreen",
        manual: "Manual",
        showInspector: "Show inspector",
        heroTitle: "Plot, study and understand your functions",
        heroSubtitle: "The most useful plotter for studying your functions: interactive graph, variation table on the real domain and full function study, in French and English.",
        heroCta: "Start plotting",
        heroToolsLink: "Explore the tools",
        heroFeature1Title: "Interactive graph",
        heroFeature1Desc: "Derivatives, integral, extrema and tangents, live.",
        heroFeature2Title: "Variation table",
        heroFeature2Desc: "On the real domain, with limits and double bars.",
        heroFeature3Title: "Full function study",
        heroFeature3Desc: "Domain, asymptotes, roots and inflections in one click.",
        heroFeature4Title: "Sequences, complex, probability",
        heroFeature4Desc: "All the useful tools, in one place.",
        toolsTitle: "High-school & university tools",
        toolsSubtitle: "Full function study, sequences, complex numbers and probability — everything for school and university.",
        studyTitle: "Full function study",
        studyCardDesc: "Domain, limits, derivative, asymptotes, extrema, roots… in one click.",
        suitesCardTitle: "Sequences",
        suitesCardDesc: "Terms, monotonicity, limit and sum Sₙ, explicit or recursive.",
        complexTitle: "Complex numbers",
        complexCardDesc: "Modulus, argument, forms, complex plane and operations.",
        probaTitle: "Probability",
        probaCardDesc: "Binomial, normal, Poisson and uniform distributions.",
        openTool: "Open",
        closeTool: "Close",
        studyEmpty: "Plot a function f(x) first, then open the full study.",
        studyNumericNote: "Numerical results (sampling): check special cases by hand, as in an exam.",
        studyDomain: "Domain",
        studyLimits: "Limits at the bounds",
        studyParity: "Parity and periodicity",
        studyDerivative: "Derivative and monotonicity",
        studyAsymptotes: "Asymptotes",
        studyExtrema: "Extrema",
        studyRoots: "Roots (f(x) = 0)",
        studyRootsAll: "f(x) = 0 on a whole interval of the domain.",
        studyInflection: "Inflection points",
        studyTangents: "Notable tangents",
        studyEven: "f is even: graph symmetric about the y-axis.",
        studyOdd: "f is odd: graph symmetric about the origin.",
        studyNeither: "f is neither even nor odd.",
        studyPeriodic: "Periodicity detected: period 2π (to verify).",
        studyNone: "None detected numerically.",
        studyVertical: "vertical",
        studyHorizontal: "horizontal",
        studyOblique: "oblique",
        studyMinimum: "Minimum",
        studyMaximum: "Maximum",
        studyTangentAt: "Tangent at",
        studyPrint: "Print / PDF",
        studyVariationLink: "See the variation table",
        seqAnalysis: "Sequence analysis",
        seqIncreasing: "Increasing over the computed terms",
        seqDecreasing: "Decreasing over the computed terms",
        seqConstant: "Constant over the computed terms",
        seqNotMonotone: "Not monotone (alternating or irregular)",
        seqLimit: "Estimated limit",
        seqDiverges: "Seems to diverge (terms growing in absolute value)",
        seqSum: "Sum of displayed terms",
        complexInput: "Complex number z",
        complexInput2: "Second number z₂ (operations)",
        complexCompute: "Compute",
        complexModulus: "Modulus",
        complexArgument: "Argument",
        complexConjugate: "Conjugate",
        complexInverse: "Inverse 1/z",
        complexTrigForm: "Trigonometric form",
        complexExpForm: "Exponential form",
        complexError: "Write z like 3+4i, -2i, 5…",
        probaLaw: "Distribution",
        probaBinomial: "Binomial B(n, p)",
        probaNormal: "Normal N(μ, σ)",
        probaPoisson: "Poisson P(λ)",
        probaUniform: "Uniform U(a, b)",
        probaCompute: "Compute",
        probaExpectation: "Expectation E(X)",
        probaVariance: "Variance V(X)",
        probaStd: "Standard deviation σ(X)",
        probaError: "Check parameters (integer n ≥ 1, 0 ≤ p ≤ 1, σ > 0, λ > 0, a < b).",
        tryExample: "Try:",
        dismissHint: "Hide examples",
        linkCopied: "Link copied ✓",
        serverWaking: "The server is waking up, a few more seconds…",
        errEmptyParens: "Small issue: empty parentheses (). Try writing sin(x), for example.",
        errUnbalancedOpen: "Almost! A closing parenthesis ) is missing.",
        errUnbalancedClose: "Almost! There is an extra closing parenthesis ).",
        errTrailingOperator: "The expression ends with an operator — add a number or x right after it.",
        errDoubleOperator: "Two operators in a row — check that spot.",
        errUnknownFunction: name => `Unknown function “${name}”. Try sin, cos, tan, ln, exp, sqrt or abs.`,
        errFunctionSuggestion: (name, suggestion) => `“${name}” does not exist here — try ${suggestion}.`,
        errGeneric: "Almost! Check the syntax (parentheses, operators), for example sin(x) · x.",
        hideInspector: "Hide inspector"
    }
};

function t(key) {
    return TRANSLATIONS[currentLanguage][key] ??
        TRANSLATIONS.fr[key] ??
        key;
}

function applyLanguage(lang) {
    if (!["fr", "en"].includes(lang)) lang = "fr";
    currentLanguage = lang;
    document.documentElement.lang = currentLanguage;
    document.documentElement.classList.add("i18n-ready");
    guideContent.innerHTML = currentLanguage === "en" ? GUIDE_EN_HTML : guideFrenchContent;
    try {
        localStorage.setItem(languageStorageKey, currentLanguage);
    } catch (error) {
        console.error("Unable to save language preference.", error);
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });
    renderParameterControls();
    [
        ["data-i18n-placeholder", "placeholder", "i18nPlaceholder"],
        ["data-i18n-title", "title", "i18nTitle"],
        ["data-i18n-aria-label", "aria-label", "i18nAriaLabel"]
    ].forEach(([dataAttribute, attribute, datasetKey]) => {
        document.querySelectorAll(`[${dataAttribute}]`).forEach(element => {
            const target = attribute === "placeholder" &&
                element.classList.contains("math-editor")
                ? "data-placeholder" : attribute;
            element.setAttribute(target, t(element.dataset[datasetKey]));
        });
    });

    langSwitch.querySelectorAll("[data-lang]").forEach(button => {
        const isActive = button.dataset.lang === currentLanguage;
        button.setAttribute("aria-pressed", String(isActive));
        button.classList.toggle("is-active", isActive);
    });
    const valuesCountMatch = valuesStatus.textContent.match(
        /^(\d+) valeur(?:s)? affichée(?:s)?\.$/
    );
    if (valuesCountMatch && currentLanguage === "en") {
        valuesStatus.textContent =
            `${valuesCountMatch[1]} value${valuesCountMatch[1] === "1" ? "" : "s"} shown.`;
    } else if (/^\d+ values? shown\.$/.test(valuesStatus.textContent) &&
        currentLanguage === "fr") {
        const count = valuesStatus.textContent.match(/^(\d+)/)[1];
        valuesStatus.textContent =
            `${count} valeur${count > 1 ? "s" : ""} affichée${count > 1 ? "s" : ""}.`;
    }
    document.getElementById("valuesTitle").textContent =
        t("variationTitle");
    if (valuesDialog.open) renderVariationTable();
    updateWorkspaceModeUI();
    updateYAxisModeUI();
    syncFullscreenUI();
    refreshComfortLanguage();
    updateConcavityResult(currentData ? currentData.secondDerivative : null,
        !currentData);
    updateTangentResult();
    if (currentData) {
        fResult.textContent =
            `f(${formatXValue(currentData.xval)}) = ${formatNumber(currentData.yval)}`;
        derivativeResult.textContent = formatNumber(currentData.derivative);
        integralResult.textContent = formatNumber(currentData.integral);
    }
    if (gData) {
        gResult.textContent =
            `g(${formatXValue(gData.xval)}) = ${formatNumber(gData.yval, 3)}`;
        gDerivativeResult.textContent = formatNumber(gData.derivative, 3);
        gIntegralResult.textContent = formatNumber(gData.integral, 3);
    }
    if (typeof drawGraph === "function" && canvasSize.width) drawGraph();
}

function setLanguage(language) {
    applyLanguage(language);
}

function scrollToGraphOnMobile() {
    // Plot proximity (Abdelaziz): after clicking Plot the user
    // should see the curve draw in the graph right away, not
    // have to scroll down to it. Scroll only when the graph is
    // not already mostly visible (desktop side-by-side stays
    // put); instant under prefers-reduced-motion.
    if (!graphPanel) return;
    const mobile = window.matchMedia("(max-width: 640px)").matches;
    // Close the native keyboard so the drawing is not hidden
    // behind it on iPhone.
    if (mobile && document.activeElement &&
        document.activeElement !== document.body &&
        typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
    }
    const rect = graphPanel.getBoundingClientRect();
    // On mobile always bring the graph to the top on Plot: the
    // panel is taller than the screen, so "mostly visible" could
    // still leave the canvas half below the fold / sticky bar.
    if (!mobile && graphMostlyVisible(rect.top, rect.bottom,
        window.innerHeight)) return;
    graphPanel.scrollIntoView({
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)").matches
            ? "auto" : "smooth",
        block: "start"
    });
}

// Harmonised with the page palette (neutral grays + the single
// #0071e3 accent) so canvas and chrome read as one product.
const canvasPalette = {
    canvas: "#FFFFFF",
    text: "#1d1d1f",
    muted: "#5e5e63",
    minorGrid: "#f5f5f7",
    majorGrid: "#e3e3e8",
    axis: "#86868b",
    crosshair: "rgba(29, 29, 31, 0.32)",
    blue: "#0071e3",
    green: "#248a3d",
    purple: "#8944ab",
    pink: "#d6336c",
    orange: "#bf4800",
    blueFill: "rgba(0, 113, 227, 0.10)",
    greenFill: "rgba(36, 138, 61, 0.10)",
    blueBoundary: "rgba(0, 113, 227, 0.42)",
    greenBoundary: "rgba(36, 138, 61, 0.42)",
    sequenceStem: "rgba(36, 138, 61, 0.34)"
};

function scheduleAutoPlot() {
    clearTimeout(autoPlotTimer);
    autoPlotTimer = setTimeout(fetchAndPlot, 350);
}

function formatNumber(value, digits = 3) {
    if (value === null || value === undefined) {
        return t("undefined");
    }
    const number = Number(value);
    if (Number.isNaN(number)) return t("undefined");
    // Astronomical magnitudes (near a singularity a derivative or
    // f'' can reach 3e+308) read as infinity, not as a meaningless
    // scientific-notation number. Threshold 1e15: scientific
    // notation still shows legitimately large values below it
    // (1e7..1e15), while doubles lose integer precision around
    // 2^53 ~ 9e15 and the graph already drops |y| >= 1e6, so a
    // bigger readout carries no usable information here.
    if (!Number.isFinite(number) || Math.abs(number) >= 1e15) {
        return number > 0 ? "+∞" : "−∞";
    }
    // Snap floating-point dust (e.g. extremum x = -2.776e-15) to 0
    // instead of showing meaningless scientific notation.
    if (Math.abs(number) <= 1e-12) return (0).toFixed(digits);
    // Huge/tiny magnitudes: toFixed switches to raw exponential with
    // full precision above 1e21 (e.g. -2.702145090225613e+42 for an
    // integral readout). Use compact scientific notation instead.
    if (number !== 0 && (Math.abs(number) >= 1e7 ||
        Math.abs(number) < Math.pow(10, -digits - 1))) {
        return number.toExponential(digits)
            .replace(/(\.\d*?)0+e/, "$1e").replace(/\.e/, "e");
    }
    const text = number.toFixed(digits);
    // Normalize "-0.000" (from -0 or tiny negatives rounding to zero).
    return /^-0(?:\.0+)?$/.test(text) ? text.slice(1) : text;
}

function formatXValue(value) {
    if (value === null || value === undefined) return t("undefined");
    const number = Number(value);
    return Number.isFinite(number) ? number.toString() : t("undefined");
}

function isValidExpression(expression) {
    return typeof expression === "string" &&
        expression.length <= MAX_EXPRESSION_LENGTH &&
        !/[\u0000-\u001F\u007F]/.test(expression);
}

/* Narrow client-side syntax sanity check: catches the common typos
   (unbalanced/empty parentheses, trailing or doubled operators) so
   the UI can say "invalid expression" instead of a silent Indéfini.
   Deliberately conservative to avoid rejecting valid syntax. */
function hasPlausibleSyntax(expression) {
    if (!expression) return false;
    let depth = 0;
    for (const ch of expression) {
        if (ch === "(") depth++;
        else if (ch === ")") { depth--; if (depth < 0) return false; }
    }
    if (depth !== 0) return false;
    if (/\(\s*\)/.test(expression)) return false;
    if (/[+\-*/^]$/.test(expression.trim())) return false;
    if (/\^\^|\*\*|\/\//.test(expression)) return false;
    return true;
}


// COMFORT START
// Pure helpers for the UX-comfort pass (unit-tested in
// tests/comfort.test.js): friendly error hints, history merge,
// saved-state restore precedence.
const COMFORT_KNOWN_FUNCTIONS = new Set([
    "sin", "cos", "tan", "asin", "acos", "atan", "exp", "ln",
    "log", "log2", "sqrt", "abs"
]);
const COMFORT_FUNCTION_SUGGESTIONS = {
    arcsin: "asin(x)", arccos: "acos(x)", arctan: "atan(x)",
    racine: "sqrt(x)", rac: "sqrt(x)", sen: "sin(x)",
    tg: "tan(x)", cotan: "1/tan(x)", log10: "log(x)"
};
function expressionErrorHint(expression) {
    const text = typeof expression === "string" ? expression.trim() : "";
    if (!text) return { key: "errGeneric" };
    if (/\(\s*\)/.test(text)) return { key: "errEmptyParens" };
    let depth = 0;
    for (const ch of text) {
        if (ch === "(") depth++;
        else if (ch === ")") {
            depth--;
            if (depth < 0) return { key: "errUnbalancedClose" };
        }
    }
    if (depth > 0) return { key: "errUnbalancedOpen" };
    if (/[+\-*/^÷×·]$/.test(text)) return { key: "errTrailingOperator" };
    if (/\^\^|\*\*|\/\/|\/\*|\*\//.test(text)) {
        return { key: "errDoubleOperator" };
    }
    for (const match of text.matchAll(/([A-Za-z]+)\s*\(/g)) {
        const name = match[1].toLowerCase();
        if (COMFORT_KNOWN_FUNCTIONS.has(name)) continue;
        const suggestion = COMFORT_FUNCTION_SUGGESTIONS[name];
        if (suggestion) {
            return { key: "errFunctionSuggestion", name: match[1], suggestion };
        }
        return { key: "errUnknownFunction", name: match[1] };
    }
    return { key: "errGeneric" };
}
function mergeExpressionHistory(existing, expressions, cap = 8) {
    const clean = list => (Array.isArray(list) ? list : [])
        .filter(item => typeof item === "string" && item.trim() &&
            item.length <= 1024 && !/[\u0000-\u001F\u007F]/.test(item));
    let items = [...new Set(clean(existing))];
    const recent = clean(expressions);
    for (let i = recent.length - 1; i >= 0; i--) {
        items = items.filter(item => item !== recent[i]);
        items.unshift(recent[i]);
    }
    return items.slice(0, cap);
}
function sanitizeSavedState(raw) {
    if (!raw || typeof raw !== "object") return null;
    const cleanExpr = value => typeof value === "string" &&
        value.trim() && value.length <= 1024 &&
        !/[\u0000-\u001F\u007F]/.test(value) ? value.trim() : "";
    const f = cleanExpr(raw.f);
    const g = cleanExpr(raw.g);
    if (!f && !g) return null;
    const num = (value, fallback) => {
        const n = Number(value);
        return Number.isFinite(n) && Math.abs(n) <= 1e12 ? n : fallback;
    };
    let xmin = num(raw.xmin, -10);
    let xmax = num(raw.xmax, 10);
    if (!(xmin < xmax)) { xmin = -10; xmax = 10; }
    return {
        f, g, xmin, xmax,
        xval: num(raw.xval, 0),
        angle: raw.angle === "deg" ? "deg" : "rad"
    };
}
function chooseRestoreSource(hasShareParams, savedState) {
    if (hasShareParams) return "share";
    if (savedState) return "saved";
    return "none";
}
function formatDomainBound(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return "0";
    if (Math.abs(n) >= 1e7 || (n !== 0 && Math.abs(n) < 0.01)) {
        return n.toExponential(1).replace(/\.0e/, "e");
    }
    const rounded = Math.round(n * 100) / 100;
    return String(Object.is(rounded, -0) ? 0 : rounded);
}
function graphMostlyVisible(top, bottom, viewportHeight) {
    const height = bottom - top;
    if (!(height > 0) || !(viewportHeight > 0)) return false;
    const visible = Math.max(0,
        Math.min(bottom, viewportHeight) - Math.max(top, 0));
    // Compare against the smaller of the graph height and the
    // viewport: a graph taller than the screen counts as visible
    // when it fills most of the screen.
    return visible / Math.min(height, viewportHeight) >= 0.6;
}
function stickyPlotBarShouldShow(state) {
    // Plot must stay within reach while writing f(x), including
    // with the math keypad open (Abdelaziz 2026-12-18: the bar
    // was not seen). Only dialogs/fullscreen/sequence hide it.
    return Boolean(state && state.mobile && state.plotterInView &&
        state.functionMode && !state.dialogOpen &&
        !state.fullscreen);
}
function formatViewBound(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return "0";
    if (n === 0) return "0";
    if (Math.abs(n) >= 0.01 && Math.abs(n) < 1e7) {
        return String(Math.round(n * 10000) / 10000);
    }
    return String(Number(n.toPrecision(4)));
}
// COMFORT END

let loadingWakeTimer = 0;
function setLoading(isLoading) {
    canvasLoading.classList.toggle("is-visible", isLoading);
    [plotButton, stickyPlotButton].forEach(button => {
        if (!button) return;
        button.classList.toggle("is-loading", isLoading);
        button.setAttribute("aria-busy", String(isLoading));
    });
    const loadingText = canvasLoading.querySelector("[data-i18n]");
    clearTimeout(loadingWakeTimer);
    if (isLoading) {
        // A slow first plot is usually the free server waking up:
        // say so calmly instead of leaving a bare spinner.
        loadingWakeTimer = setTimeout(() => {
            if (loadingText) loadingText.textContent = t("serverWaking");
        }, 4000);
    } else if (loadingText) {
        loadingText.textContent = t("computingGraph");
    }
}

function setGraphActionStatus(message, isError = false) {
    graphActionStatus.textContent = message;
    graphActionStatus.classList.toggle("is-error", isError);
}

/* ---------- UX comfort: hint chips, inline errors, toasts,
   empty state, last-state memory ---------- */
const hintDismissedStorageKey = "cMathPlotter.hintDismissed";
const lastStateStorageKey = "cMathPlotter.lastState";
let hintDismissed = false;
try {
    hintDismissed = localStorage.getItem(hintDismissedStorageKey) === "1";
} catch (error) { /* private mode: show the hint this session */ }
let exprErrorState = null;

function renderExprErrorText() {
    if (!exprErrorState) return;
    const { hint } = exprErrorState;
    const value = t(hint.key);
    exprError.textContent = typeof value === "function"
        ? value(hint.name, hint.suggestion) : value;
}
function showExpressionError(input, expression) {
    exprErrorState = { input, hint: expressionErrorHint(expression) };
    renderExprErrorText();
    exprError.hidden = false;
    [exprInput, gExprInput].forEach(field =>
        field.setAttribute("aria-invalid", String(field === input)));
}
function clearExpressionError() {
    exprErrorState = null;
    exprError.hidden = true;
    exprError.textContent = "";
    [exprInput, gExprInput].forEach(field =>
        field.removeAttribute("aria-invalid"));
}
function showToast(message) {
    if (!toastRegion || !message) return;
    while (toastRegion.children.length >= 3) {
        toastRegion.firstElementChild.remove();
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    toastRegion.appendChild(toast);
    window.requestAnimationFrame(() =>
        toast.classList.add("is-visible"));
    window.setTimeout(() => {
        toast.classList.remove("is-visible");
        window.setTimeout(() => toast.remove(), 320);
    }, 2600);
}
function updateTryExamples() {
    if (!tryExamples) return;
    tryExamples.hidden = hintDismissed ||
        workspaceMode !== "function" ||
        Boolean(exprInput.value.trim()) || Boolean(currentData);
}
function dismissTryExamples() {
    hintDismissed = true;
    try {
        localStorage.setItem(hintDismissedStorageKey, "1");
    } catch (error) { /* private mode: session only */ }
    updateTryExamples();
}
function saveLastState() {
    try {
        localStorage.setItem(lastStateStorageKey, JSON.stringify({
            f: exprInput.value.trim(),
            g: gExpressionRow.hidden ? "" : gExprInput.value.trim(),
            xmin: Number(xminInput.value),
            xmax: Number(xmaxInput.value),
            xval: Number(xvalInput.value),
            angle: angleMode
        }));
    } catch (error) { /* private mode: nothing to restore */ }
}
function restoreLastState() {
    let saved = null;
    try {
        saved = sanitizeSavedState(JSON.parse(
            localStorage.getItem(lastStateStorageKey) || "null"));
    } catch (error) { saved = null; }
    const params = new URLSearchParams(window.location.search);
    const source = chooseRestoreSource(
        params.has("f") || params.has("g"), saved);
    if (source !== "saved") return false;
    // Abdelaziz: no function starts with the site. On entry the
    // expression fields stay EMPTY (placeholder only) and the
    // graph stays empty until the user writes his own f(x) and
    // plots it. The last expression is NOT restored into the
    // field (history chips remain available if he wants it back);
    // only the view bounds, x value and angle mode are restored.
    // (Share links still fill + plot: opening one is an explicit
    // request to see that function.)
    xminInput.value = String(saved.xmin);
    xmaxInput.value = String(saved.xmax);
    xvalInput.value = String(saved.xval);
    angleMode = saved.angle;
    updateAngleModeUI();
    updateParameterAvailability();
    updateGResultPending();
    return true;
}
function refreshComfortLanguage() {
    renderExprErrorText();
}
document.querySelectorAll("[data-try-fn]").forEach(chip => {
    chip.addEventListener("click", () => {
        exprInput.value = chip.dataset.tryFn;
        rememberExpressionSelection(exprInput);
        dismissTryExamples();
        clearExpressionError();
        fetchAndPlot();
        scrollToGraphOnMobile();
    });
});
if (tryExamplesDismiss) {
    tryExamplesDismiss.addEventListener("click", dismissTryExamples);
}


// Fade-edge hint on the fullscreen result strip: mask classes are
// toggled from real scroll geometry, so the fade only shows while
// Racines/Extrema content is actually hidden sideways. The mask is
// pure CSS (pointer-events unaffected); classes are harmless in
// normal mode where no mask rule applies.
let resultBarFadeQueued = false;
function updateResultBarFade() {
    if (resultBarFadeQueued) return;
    resultBarFadeQueued = true;
    window.requestAnimationFrame(() => {
        resultBarFadeQueued = false;
        const fade = stripFadeState(resultBar.scrollLeft,
            resultBar.scrollWidth, resultBar.clientWidth);
        resultBar.classList.toggle("fade-left", fade.left);
        resultBar.classList.toggle("fade-right", fade.right);
    });
}
resultBar.addEventListener("scroll", updateResultBarFade, { passive: true });

function updateResultBarVisibility() {
    const isSequenceMode = workspaceMode === "sequence";
    const hasGExpression = !gExpressionRow.hidden && Boolean(gExprInput.value.trim());
    functionResultsRow.hidden = isSequenceMode || !hasFunctionResults;
    sequenceResultsRow.hidden = !isSequenceMode || !hasSequenceResults;
    gResultsRow.hidden = isSequenceMode || !hasFunctionResults || !hasGExpression;
    resultBar.hidden = functionResultsRow.hidden &&
        sequenceResultsRow.hidden && gResultsRow.hidden &&
        graphModeSwitch.hidden && analysisSummary.hidden;
    resultBar.classList.toggle("has-results", !resultBar.hidden);
    updateResultBarFade();
    updateTryExamples();
}

function updateGResultPending() {
    const hasExpression = !gExpressionRow.hidden && Boolean(gExprInput.value.trim());
    gResultItem.classList.toggle("is-hidden", !hasExpression);
    gDerivativeResultItem.classList.toggle("is-hidden", !hasExpression);
    gIntegralResultItem.classList.toggle("is-hidden", !hasExpression);
    gResult.textContent = hasExpression ? "..." : "";
    gDerivativeResult.textContent = hasExpression ? "..." : "";
    gIntegralResult.textContent = hasExpression ? "..." : "";
    updateDisplayModeUI();
    updateResultBarVisibility();
}

function updateDisplayModeUI() {
    const hasGExpression = !gExpressionRow.hidden && Boolean(gExprInput.value.trim());
    graphModeSwitch.hidden = workspaceMode !== "function" || !hasGExpression;
    graphModeButtons.forEach(button => {
        const isActive = button.dataset.mode === displayMode;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    updateResultBarVisibility();
}

function updateWorkspaceModeUI() {
    const isSequenceMode = workspaceMode === "sequence";
    document.getElementById("inspectorModeTitle").textContent =
        isSequenceMode ? t("sequenceMode") : t("functionMode");
    functionModeContent.hidden = isSequenceMode;
    sequenceModeContent.hidden = !isSequenceMode;
    functionExamplesContent.hidden = isSequenceMode;
    sequenceExamplesContent.hidden = !isSequenceMode;
    resultBar.classList.toggle("is-sequence-mode", isSequenceMode);
    if (isSequenceMode) {
        updateAnalysisSummary({
            roots: null, extrema: null, intersections: null, areaBetween: null
        });
    }
    updateResultBarVisibility();
    graphTitle.textContent = isSequenceMode ? t("sequenceMode") : t("graph");
    sequenceLegend.hidden = !isSequenceMode;
    exportCsvButton.hidden = isSequenceMode;
    valuesTableButton.hidden = isSequenceMode;
    updateParameterAvailability();
    const keyboardSlot = isSequenceMode ? sequenceKeyboardSlot : functionKeyboardSlot;
    keyboardSlot.parentNode.insertBefore(mathKeyboard, keyboardSlot.nextSibling);
    updateSequenceVariableKey();
    workspaceModeButtons.forEach(button => {
        const isActive = button.dataset.workspaceMode === workspaceMode;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    updateDisplayModeUI();
}

function updateYAxisModeUI() {
    yAxisModeToggle.textContent = yAxisAuto ? "Auto" : t("manual");
    yAxisModeToggle.classList.toggle("is-active", yAxisAuto);
    yAxisModeToggle.setAttribute("aria-pressed", String(yAxisAuto));
    yAxisBounds.hidden = yAxisAuto;
    yminInput.disabled = yAxisAuto;
    ymaxInput.disabled = yAxisAuto;
}

function updateGraphToggle(button, isActive) {
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
}

function updateParameterAvailability() {
    const hadPlayingParameters = hasPlayingParameters();
    const expressions = workspaceMode === "function"
        ? [exprInput.value, !gExpressionRow.hidden ? gExprInput.value : ""]
        : [];
    const names = [...new Set(expressions.flatMap(getFreeParameterNames))];
    const namesChanged = names.length !== detectedParameterNames.length ||
        names.some((name, index) => name !== detectedParameterNames[index]);

    names.forEach(ensureParameterState);
    for (const [name, state] of parameterStates) {
        if (!names.includes(name) && state.playing) {
            state.playing = false;
        }
    }

    detectedParameterNames = names;
    parameterSection.hidden = names.length === 0;
    if (namesChanged) renderParameterControls();
    syncLegacyParameterValues();
    if (!names.length) {
        if (hadPlayingParameters) ++plotRequestId;
        stopParameterAnimations();
    } else if (!hasPlayingParameters()) {
        stopParameterAnimationFrame();
    }
}

function updateAnalysisActiveCount() {
    const activeCount = [
        showDerivativeInput,
        showGDerivativeInput,
        showConcavityInput,
        showKeyPointsInput,
        showTangentInput,
        showExtremaInput,
        showAreaBetweenInput
    ].filter(input => input.checked && !input.closest(".derivative-toggle").hidden).length;
    analysisActiveCount.textContent = String(activeCount);
    analysisActiveCount.hidden = activeCount === 0;
}

function updateAdvancedActiveCount() {
    const activeCount = Number(angleMode === "deg") +
        Number(!integrationAuto) + Number(!yAxisAuto);
    advancedActiveCount.textContent = String(activeCount);
    advancedActiveCount.hidden = activeCount === 0;
}

function typesetStaticMathLabels() {
    document.querySelectorAll(".preset").forEach(button => {
        const label = button.querySelector("span");
        if (!label || label.hasAttribute("data-i18n")) return;
        label.innerHTML =
            `<span class="math-typeset">${renderMathHTML(label.textContent)}</span>`;
    });
    document.querySelectorAll(".sequence-preset").forEach(button => {
        if (button.dataset.sequencePreset === "recursive") return;
        button.setAttribute("aria-label", button.textContent.trim());
        button.innerHTML =
            `<span class="math-typeset">${renderMathHTML(button.textContent)}</span>`;
    });
}

function renderExpressionHistory() {
    historyChips.replaceChildren();
    for (const expression of expressionHistoryItems) {
        const chip = document.createElement("button");
        chip.className = "history-chip";
        chip.type = "button";
        chip.innerHTML =
            `<span class="math-typeset">${renderMathHTML(expression)}</span>`;
        chip.title = expression;
        chip.setAttribute("aria-label", expression);
        chip.addEventListener("click", () => {
            exprInput.value = expression;
            gExprInput.value = "";
            gExpressionRow.hidden = true;
            gDerivativeToggle.hidden = true;
            areaBetweenToggle.hidden = true;
            addGButton.hidden = false;
            addGButton.setAttribute("aria-expanded", "false");
            showGDerivativeInput.checked = false;
            gData = null;
            displayMode = "both";
            updateParameterAvailability();
            updateGResultPending();
            fetchAndPlot();
        });
        historyChips.appendChild(chip);
    }
    expressionHistory.hidden = !expressionHistoryItems.length && !historyStatus.textContent;
    historyCount.textContent = String(expressionHistoryItems.length);
    historyCount.hidden = expressionHistoryItems.length === 0;
}

function loadExpressionHistory() {
    try {
        const saved = localStorage.getItem(expressionHistoryStorageKey);
        const parsed = saved ? JSON.parse(saved) : [];
        if (!Array.isArray(parsed)) {
            throw new TypeError("Saved expression history is not an array.");
        }
        expressionHistoryItems = mergeExpressionHistory(parsed, []);
    } catch (error) {
        historyStatus.textContent = t("historyLoadError");
        console.error("Unable to load expression history.", error);
    }
    renderExpressionHistory();
}

function saveExpressionHistory(expressions) {
    const recent = expressions.filter(expression =>
        typeof expression === "string" && expression.trim() &&
        isValidExpression(expression));
    // Zoom/pan/animation re-plots must not rewrite localStorage or
    // rebuild the chips when the history order is already correct.
    if (recent.length &&
        recent.every((expression, index) =>
            expressionHistoryItems[index] === expression)) {
        return;
    }
    expressionHistoryItems =
        mergeExpressionHistory(expressionHistoryItems, recent);
    try {
        localStorage.setItem(
            expressionHistoryStorageKey,
            JSON.stringify(expressionHistoryItems)
        );
        historyStatus.textContent = "";
    } catch (error) {
        historyStatus.textContent = t("historySaveError");
        console.error("Unable to save expression history.", error);
    }
    renderExpressionHistory();
}

function restoreSharedGraphState() {
    const params = new URLSearchParams(window.location.search);
    const hasFunction = params.has("f");
    const hasSecondFunction = params.has("g");
    if (!hasFunction && !hasSecondFunction) return;

    const sharedF = hasFunction
        ? params.get("f").trim().slice(0, MAX_EXPRESSION_LENGTH)
        : "";
    const sharedG = hasSecondFunction
        ? params.get("g").trim().slice(0, MAX_EXPRESSION_LENGTH)
        : "";
    exprInput.value = sharedF || (sharedG ? "0" : "");
    if (sharedG) {
        gExprInput.value = sharedG;
        gExpressionRow.hidden = false;
        gDerivativeToggle.hidden = false;
        areaBetweenToggle.hidden = false;
        addGButton.hidden = true;
        addGButton.setAttribute("aria-expanded", "true");
        displayMode = sharedF ? "both" : "g";
        showGDerivativeInput.checked = params.get("gDerivative") === "1";
    } else {
        showGDerivativeInput.checked = false;
    }
    if (sharedG && ["f", "g", "both"].includes(params.get("display"))) {
        displayMode = params.get("display");
    }

    const numericParams = [
        ["xmin", xminInput],
        ["xmax", xmaxInput],
        ["xval", xvalInput],
        ["a", parameterAInput],
        ["b", parameterBInput],
        ["ymin", yminInput],
        ["ymax", ymaxInput]
    ];
    for (const [name, input] of numericParams) {
        const value = params.get(name);
        if (value !== null && value.length <= 32 &&
            value.trim() !== "" && Number.isFinite(Number(value))) {
            input.value = value;
        }
    }
    if (params.get("angle") === "rad" || params.get("angle") === "deg") {
        angleMode = params.get("angle");
    }
    if (params.has("yauto")) yAxisAuto = params.get("yauto") !== "0";
    if (params.has("grid")) showGrid = params.get("grid") !== "0";
    if (params.has("integral")) showIntegralArea = params.get("integral") !== "0";
    if (params.has("derivative")) {
        showDerivativeInput.checked = params.get("derivative") !== "0";
    }
    if (params.has("concavity")) {
        showConcavityInput.checked = params.get("concavity") !== "0";
    }
    if (params.has("keypoints")) {
        showKeyPointsInput.checked = params.get("keypoints") !== "0";
    }
    if (params.has("tangent")) {
        showTangentInput.checked = params.get("tangent") !== "0";
    }
    if (params.has("extrema")) {
        showExtremaInput.checked = params.get("extrema") !== "0";
    }
    if (params.has("areaBetween")) {
        showAreaBetweenInput.checked = params.get("areaBetween") !== "0";
    }
    if (params.has("intAuto")) {
        integrationAuto = params.get("intAuto") !== "0";
        integrationAutoButton.classList.toggle("is-active", integrationAuto);
        integrationAutoButton.setAttribute("aria-pressed",
            String(integrationAuto));
        intMinInput.disabled = integrationAuto;
        intMaxInput.disabled = integrationAuto;
        if (!integrationAuto) {
            for (const [name, input] of
                [["intMin", intMinInput], ["intMax", intMaxInput]]) {
                const value = params.get(name);
                if (value !== null && value.length <= 32 &&
                    Number.isFinite(Number(value))) {
                    input.value = value;
                }
            }
        }
    }
    updateParameterAvailability();
    let sharedParameterCount = 0;
    for (const [key, value] of params) {
        if (!key.startsWith("param_")) continue;
        // A crafted share link must not spawn unbounded parameter
        // controls (DOM/memory DoS in the victim's tab).
        if (++sharedParameterCount > 20) break;
        const name = key.slice("param_".length);
        const numeric = Number(value);
        if (name.length > 32 || value.length > 32 ||
            !/^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ||
            !Number.isFinite(numeric)) continue;
        ensureParameterState(name);
        const state = parameterStates.get(name);
        state.value = numeric;
        state.min = Math.min(state.min, numeric);
        state.max = Math.max(state.max, numeric);
    }
    renderParameterControls();
    updateYAxisModeUI();
    updateGraphToggle(gridToggle, showGrid);
    updateGraphToggle(integralToggle, showIntegralArea);
    updateAngleModeUI();
    updateParameterAvailability();
    updateAnalysisActiveCount();
    updateAdvancedActiveCount();
    updateGResultPending();
    fetchAndPlot();
}

function setSequenceType(type) {
    sequenceType = type;
    sequenceTypeButtons.forEach(button => {
        const isActive = button.dataset.sequenceType === sequenceType;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    const isRecursive = sequenceType === "recursive";
    sequenceExpressionPrefix.textContent = isRecursive ? "uₙ₊₁ =" : "uₙ =";
    sequenceTypeDescription.textContent = isRecursive
        ? t("sequenceDescriptionRecursive")
        : t("sequenceDescriptionExplicit");
    sequenceNminGroup.hidden = isRecursive;
    sequenceU0Group.hidden = !isRecursive;
    sequenceEvalNInput.min = isRecursive ? "0" : "";
    updateSequenceVariableKey();
    if (isRecursive && Number(sequenceEvalNInput.value) > Number(sequenceNmaxInput.value)) {
        sequenceEvalNInput.value = sequenceNmaxInput.value;
    }
}

function updateSequenceVariableKey() {
    const variable = workspaceMode === "function"
        ? "x"
        : sequenceType === "recursive" ? "u" : "n";
    variableKey.textContent = variable;
    variableKey.setAttribute("aria-label", variable);
}

function setMathKeyboardExpanded(expanded) {
    keypadToggle.setAttribute("aria-expanded", String(expanded));
    sequenceKeypadToggle.setAttribute("aria-expanded", String(expanded));
    mathKeyboard.hidden = !expanded;
}

function fitSequenceView(terms) {
    if (!Array.isArray(terms) || !terms.length) return;
    const firstN = Number(terms[0].n);
    const lastN = Number(terms[terms.length - 1].n);
    if (!Number.isFinite(firstN) || !Number.isFinite(lastN)) return;
    const range = lastN - firstN;
    const padding = range > 0 ? Math.max(0.5, range * 0.04) : 0.5;
    setView(firstN - padding, lastN + padding);
}

function makeSequenceRequestUrl(nmin, nmax, evalN, u0) {
    const expression = normalizeMathExpression(sequenceExprInput.value.trim());
    if (!isValidExpression(expression)) {
        throw new TypeError("Invalid sequence expression");
    }
    const params = new URLSearchParams({
        expr: expression,
        type: sequenceType,
        nmin: normalizeMathExpression(String(nmin)),
        nmax: normalizeMathExpression(String(nmax)),
        evalN: normalizeMathExpression(String(evalN)),
        u0: normalizeMathExpression(String(u0)),
        a: normalizeMathExpression(parameterAInput.value),
        b: normalizeMathExpression(parameterBInput.value),
        angle: angleMode
    });
    return `${getApiBaseUrl()}/sequence?${params.toString()}`;
}

function renderSequenceTerms(terms) {
    sequenceTermsBody.replaceChildren();
    for (const term of terms) {
        const row = document.createElement("tr");
        const indexCell = document.createElement("td");
        const valueCell = document.createElement("td");
        indexCell.textContent = String(term.n);
        valueCell.textContent = formatNumber(term.u, 6);
        row.append(indexCell, valueCell);
        sequenceTermsBody.appendChild(row);
    }
    sequenceTermCount.textContent = `${terms.length} / 500`;
}

async function fetchSequenceAndPlot(fitView = false) {
    const requestId = ++plotRequestId;
    if (plotAbortController) plotAbortController.abort();
    plotAbortController = new AbortController();
    const expr = sequenceExprInput.value.trim();
    if (!expr) {
        hasSequenceResults = false;
        updateResultBarVisibility();
        sequenceData = null;
        plottedSequenceExpression = "";
        sequenceStatus.textContent = "";
        sequenceEvalValue.textContent = "—";
        sequenceLastValue.textContent = "—";
        sequenceTermsBody.replaceChildren();
        sequenceTermCount.textContent = "0";
        setLoading(false);
        drawGraph();
        return;
    }

    const nmin = sequenceType === "explicit" ? Number(sequenceNminInput.value) : 0;
    const nmax = Number(sequenceNmaxInput.value);
    const evalN = Number(sequenceEvalNInput.value);
    const u0 = Number(sequenceU0Input.value);
    const termCount = nmax - nmin + 1;
    const validIndex = value => Number.isSafeInteger(value) &&
        value >= -2147483648 && value <= 2147483647;
    const inputsPresent = sequenceNmaxInput.value.trim() !== "" &&
        sequenceEvalNInput.value.trim() !== "" &&
        (sequenceType !== "recursive" || sequenceU0Input.value.trim() !== "") &&
        (sequenceType !== "explicit" || sequenceNminInput.value.trim() !== "");
    const validIntegers = validIndex(nmin) && validIndex(nmax) && validIndex(evalN);
    if (!validIntegers || (sequenceType === "recursive" && !Number.isFinite(u0)) ||
        !inputsPresent ||
        (sequenceType === "explicit" && (nmax < nmin || termCount > 500)) ||
        (sequenceType === "recursive" &&
            (nmax < 0 || nmax > 499 || evalN < 0 || evalN > nmax))) {
        sequenceStatus.textContent = t("sequenceIndexError");
        setLoading(false);
        return;
    }

    sequenceStatus.textContent = "";
    setLoading(true);
    try {
        const result = await MathEngine.sequence({
            expression: expr,
            type: sequenceType,
            nmin,
            nmax,
            evalN,
            u0,
            a: Number(parameterAInput.value),
            b: Number(parameterBInput.value),
            angleDegrees: angleMode === "deg",
            signal: plotAbortController.signal
        });
        if (requestId !== plotRequestId) return;
        if (!Array.isArray(result.terms) || !result.terms.length) {
            throw new Error("Invalid sequence response");
        }
        sequenceData = result;
        hasSequenceResults = true;
        updateResultBarVisibility();
        plottedSequenceExpression = expr;
        sequenceEvalIndex.textContent = String(result.evalN);
        sequenceEvalValue.textContent = formatNumber(result.evalU, 6);
        sequenceLastValue.textContent = formatNumber(result.last, 6);
        sequenceLastLabel.textContent = `u(${result.terms[result.terms.length - 1].n})`;
        renderSequenceTerms(result.terms);
        if (fitView) fitSequenceView(result.terms);
        drawGraph();
    } catch (error) {
        if (requestId !== plotRequestId) return;
        hasSequenceResults = false;
        updateResultBarVisibility();
        sequenceData = null;
        sequenceStatus.textContent = t("sequenceCalculationError");
        sequenceEvalValue.textContent = "—";
        sequenceLastValue.textContent = "—";
        sequenceTermsBody.replaceChildren();
        sequenceTermCount.textContent = "0";
        drawGraph();
    } finally {
        if (requestId === plotRequestId) setLoading(false);
    }
}

function setWorkspaceMode(mode) {
    if (workspaceMode === mode) return Promise.resolve();
    workspaceMode = mode;
    clearTimeout(settingsPlotTimer);
    activeInput = mode === "sequence" ? sequenceExprInput : exprInput;
    setMathKeyboardExpanded(false);
    ++plotRequestId;
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    hoverPoint = null;
    tooltip.style.display = "none";
    updateWorkspaceModeUI();
    drawGraph();
    if (workspaceMode === "sequence") return fetchSequenceAndPlot(true);
    return fetchAndPlot();
}

function setDisplayMode(mode) {
    displayMode = mode;
    updateDisplayModeUI();
    hoverPoint = null;
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    tooltip.style.display = "none";
    drawGraph();
}

function setView(xmin, xmax) {
    const range = xmax - xmin;
    if (!Number.isFinite(xmin) || !Number.isFinite(xmax) ||
        !Number.isFinite(range) || range <= 0) return;
    view = { xmin, xmax };
    if (workspaceMode === "function") {
        // Never rewrite the field being typed in (typing "1." then
        // pausing must not turn the next digit into "15").
        if (document.activeElement !== xminInput) {
            xminInput.value = formatViewBound(xmin);
        }
        if (document.activeElement !== xmaxInput) {
            xmaxInput.value = formatViewBound(xmax);
        }
        if (integrationAuto) {
            intMinInput.value = xminInput.value;
            intMaxInput.value = xmaxInput.value;
        }
    }
    hoverPoint = null;
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    tooltip.style.display = "none";
}

function getIntegrationBounds() {
    return integrationAuto
        ? { min: view.xmin, max: view.xmax }
        : { min: Number(intMinInput.value), max: Number(intMaxInput.value) };
}

function updateAngleModeUI() {
    angleModeButtons.forEach(button => {
        const isActive = button.dataset.angle === angleMode;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

const BUILT_IN_IDENTIFIERS = new Set([
    "x", "e", "pi", "sin", "cos", "tan", "asin", "acos", "atan",
    "sinh", "cosh", "tanh", "sqrt", "log2", "log", "ln", "exp", "abs",
    "floor", "ceil", "round", "sign", "min", "max"
]);

function getFreeParameterNames(expression) {
    // Strip numeric literals first so the exponent of scientific notation
    // (the "e3" in "1e3*x") is not mistaken for a parameter named "e3".
    const identifiers = normalizeMathExpression(expression)
        .replace(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/gi, " ")
        .match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    return [...new Set(identifiers.filter(identifier =>
        !BUILT_IN_IDENTIFIERS.has(identifier.toLowerCase())
    ))];
}

function ensureParameterState(name) {
    if (parameterStates.has(name)) return;
    const legacyInput = name === "a" ? parameterAInput
        : name === "b" ? parameterBInput
            : null;
    const legacyValue = legacyInput ? Number(legacyInput.value) : 1;
    const value = Number.isFinite(legacyValue) ? legacyValue : 1;
    parameterStates.set(name, {
        value,
        min: Math.min(-5, value),
        max: Math.max(5, value),
        step: 0.1,
        playing: false,
        direction: 1
    });
}

function syncLegacyParameterValues() {
    for (const [name, input] of [["a", parameterAInput], ["b", parameterBInput]]) {
        const state = parameterStates.get(name);
        if (state && input.value !== String(state.value)) input.value = String(state.value);
    }
}

function localizedParameterLabel(key, name) {
    return t(key).replace("{name}", name);
}

function renderParameterControls() {
    parameterControls.replaceChildren();
    for (const name of detectedParameterNames) {
        const state = parameterStates.get(name);
        if (!state) continue;

        const row = document.createElement("div");
        row.className = "parameter-row";
        row.dataset.parameter = name;

        const playButton = document.createElement("button");
        playButton.className = "parameter-play-button";
        playButton.type = "button";
        playButton.setAttribute("aria-pressed", String(state.playing));

        const control = document.createElement("div");
        control.className = "parameter-control";

        const heading = document.createElement("div");
        heading.className = "parameter-control-heading";
        const parameterName = document.createElement("span");
        parameterName.className = "parameter-name";
        parameterName.textContent = `${name} =`;

        const valueInput = document.createElement("input");
        valueInput.className = "parameter-value";
        valueInput.type = "number";
        valueInput.step = "any";
        valueInput.value = String(state.value);
        valueInput.setAttribute("aria-label", localizedParameterLabel("parameterValue", name));
        heading.append(parameterName, valueInput);

        const slider = document.createElement("input");
        slider.className = "parameter-slider";
        slider.type = "range";
        slider.min = String(state.min);
        slider.max = String(state.max);
        slider.step = String(state.step);
        slider.value = String(state.value);
        slider.setAttribute("aria-label", localizedParameterLabel("parameterSlider", name));

        const bounds = document.createElement("div");
        bounds.className = "parameter-bounds";
        const minField = createParameterBoundField(
            name, state.min, "parameterMinimum", "Min"
        );
        const maxField = createParameterBoundField(
            name, state.max, "parameterMaximum", "Max"
        );
        bounds.append(minField.label, maxField.label);
        control.append(heading, slider, bounds);
        row.append(playButton, control);
        parameterControls.appendChild(row);

        const updatePlayButton = () => {
            const labelKey = state.playing ? "pauseParameter" : "animateParameter";
            const label = localizedParameterLabel(labelKey, name);
            playButton.textContent = state.playing ? "⏸" : "▶";
            playButton.setAttribute("aria-label", label);
            playButton.title = label;
            playButton.setAttribute("aria-pressed", String(state.playing));
        };
        updatePlayButton();
        playButton.addEventListener("click", () => {
            state.playing = !state.playing;
            updatePlayButton();
            if (state.playing) startParameterAnimation();
            else if (!hasPlayingParameters()) {
                stopParameterAnimationFrame();
                if (workspaceMode === "function") fetchAndPlot();
            }
        });

        const pauseWhileEditing = () => {
            if (!state.playing) return;
            state.playing = false;
            updatePlayButton();
            if (!hasPlayingParameters()) stopParameterAnimationFrame();
        };
        [valueInput, slider, minField.input, maxField.input].forEach(input => {
            input.addEventListener("focus", pauseWhileEditing);
        });

        valueInput.addEventListener("input", () => {
            const value = Number(valueInput.value);
            const isValid = valueInput.value.trim() !== "" &&
                Number.isFinite(value) && value >= state.min && value <= state.max;
            valueInput.setAttribute("aria-invalid", String(!isValid));
            valueInput.setCustomValidity(isValid ? "" : t("invalidParameterValue"));
            if (!isValid) return;
            state.value = value;
            slider.value = String(value);
            syncLegacyParameterValues();
            scheduleParameterPlot();
        });
        valueInput.addEventListener("change", () => {
            if (valueInput.validity.valid) valueInput.value = String(state.value);
        });
        slider.addEventListener("input", () => {
            state.value = Number(slider.value);
            valueInput.value = formatNumber(state.value, 2);
            valueInput.removeAttribute("aria-invalid");
            valueInput.setCustomValidity("");
            syncLegacyParameterValues();
            scheduleParameterPlot();
        });

        const updateBounds = () => {
            const min = parseNumericBound(minField.input.value);
            const max = parseNumericBound(maxField.input.value);
            const valid = min !== null && max !== null && min < max;
            [minField.input, maxField.input].forEach(input => {
                input.setAttribute("aria-invalid", String(!valid));
                input.setCustomValidity(valid ? "" : t("invalidParameterBounds"));
            });
            if (!valid) return false;
            state.min = min;
            state.max = max;
            state.value = Math.max(min, Math.min(max, state.value));
            slider.min = String(min);
            slider.max = String(max);
            slider.value = String(state.value);
            valueInput.value = formatNumber(state.value, 2);
            syncLegacyParameterValues();
            scheduleParameterPlot();
            return true;
        };
        [minField.input, maxField.input].forEach(input => {
            input.addEventListener("input", updateBounds);
            input.addEventListener("change", () => {
                if (!updateBounds()) input.reportValidity();
            });
        });
    }
}

function createParameterBoundField(name, value, labelKey, shortLabel) {
    const label = document.createElement("label");
    label.className = "parameter-bound";
    const text = document.createElement("span");
    text.textContent = shortLabel;
    const input = document.createElement("input");
    input.className = "parameter-bound-input";
    input.type = "text";
    input.inputMode = "decimal";
    input.value = String(value);
    input.setAttribute("aria-label", localizedParameterLabel(labelKey, name));
    label.append(text, input);
    return { label, input };
}

function parseNumericBound(raw) {
    const literal = raw.trim();
    if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(literal)) {
        const value = Number(literal);
        return Number.isFinite(value) ? value : null;
    }
    const expression = normalizeMathExpression(raw).toLowerCase();
    if (!expression) return null;
    const tokens = expression.match(
        /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|pi|e|[()+\-*/^]/g
    ) || [];
    if (tokens.join("") !== expression.replace(/\s+/g, "")) return null;

    let position = 0;
    const parsePrimary = () => {
        const token = tokens[position++];
        if (token === "(") {
            const value = parseExpression();
            if (tokens[position++] !== ")") throw new TypeError("Unclosed bound expression.");
            return value;
        }
        if (token === "pi") return Math.PI;
        if (token === "e") return Math.E;
        if (/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/.test(token || "")) {
            return Number(token);
        }
        throw new TypeError("Invalid bound expression.");
    };
    const parsePower = () => {
        const value = parsePrimary();
        return tokens[position] === "^"
            ? (position++, Math.pow(value, parseUnary()))
            : value;
    };
    const parseUnary = () => {
        if (tokens[position] === "+") {
            position++;
            return parseUnary();
        }
        if (tokens[position] === "-") {
            position++;
            return -parseUnary();
        }
        return parsePower();
    };
    const parseTerm = () => {
        let value = parseUnary();
        while (tokens[position] === "*" || tokens[position] === "/") {
            const operator = tokens[position++];
            const next = parseUnary();
            value = operator === "*" ? value * next : value / next;
        }
        return value;
    };
    const parseExpression = () => {
        let value = parseTerm();
        while (tokens[position] === "+" || tokens[position] === "-") {
            const operator = tokens[position++];
            const next = parseTerm();
            value = operator === "+" ? value + next : value - next;
        }
        return value;
    };

    try {
        const value = parseExpression();
        return position === tokens.length && Number.isFinite(value) ? value : null;
    } catch (error) {
        return null;
    }
}

function substituteParameters(expression) {
    // Match numeric literals (including scientific notation) first so an
    // exponent like the "e3" in "1e3" is never substituted as a parameter.
    return expression.replace(
        /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[A-Za-z_][A-Za-z0-9_]*/gi,
        token => {
            if (/^[\d.]/.test(token)) return token;
            const state = parameterStates.get(token);
            return state ? `(${String(state.value)})` : token;
        }
    );
}

function updateParameterRow(name, updateBounds = false) {
    const row = [...parameterControls.querySelectorAll(".parameter-row")]
        .find(candidate => candidate.dataset.parameter === name);
    const state = parameterStates.get(name);
    if (!row || !state) return;
    const slider = row.querySelector(".parameter-slider");
    const valueInput = row.querySelector(".parameter-value");
    slider.min = String(state.min);
    slider.max = String(state.max);
    slider.value = String(state.value);
    if (document.activeElement !== valueInput) {
        valueInput.value = formatNumber(state.value, 2);
        valueInput.removeAttribute("aria-invalid");
        valueInput.setCustomValidity("");
    }
    if (updateBounds) {
        const boundInputs = row.querySelectorAll(".parameter-bound-input");
        boundInputs[0].value = String(state.min);
        boundInputs[1].value = String(state.max);
    }
}

function hasPlayingParameters() {
    return detectedParameterNames.some(name => parameterStates.get(name)?.playing);
}

function scheduleParameterPlot() {
    clearTimeout(parameterPlotTimer);
    parameterPlotTimer = setTimeout(() => fetchAndPlot(), 60);
}

function startParameterAnimation() {
    if (document.hidden) {
        stopParameterAnimations();
        return;
    }
    if (parameterAnimationFrame) return;
    lastAnimationTimestamp = null;
    setLoading(false);
    parameterAnimationFrame = requestAnimationFrame(animateParameters);
}

function stopParameterAnimationFrame() {
    if (parameterAnimationFrame) cancelAnimationFrame(parameterAnimationFrame);
    parameterAnimationFrame = 0;
    lastAnimationTimestamp = null;
}

function stopParameterAnimations() {
    const wasPlaying = hasPlayingParameters();
    for (const [name, state] of parameterStates) {
        if (!state.playing) continue;
        state.playing = false;
        updateParameterRow(name);
        const row = [...parameterControls.querySelectorAll(".parameter-row")]
            .find(candidate => candidate.dataset.parameter === name);
        const button = row && row.querySelector(".parameter-play-button");
        if (button) {
            const label = localizedParameterLabel("animateParameter", name);
            button.textContent = "▶";
            button.setAttribute("aria-label", label);
            button.title = label;
            button.setAttribute("aria-pressed", "false");
        }
    }
    stopParameterAnimationFrame();
    if (wasPlaying && workspaceMode === "function" && !document.hidden) {
        fetchAndPlot();
    }
}

function animateParameters(timestamp) {
    parameterAnimationFrame = 0;
    if (document.hidden || !hasPlayingParameters()) return;
    const dt = lastAnimationTimestamp === null
        ? 0
        : Math.min(0.05, Math.max(0, (timestamp - lastAnimationTimestamp) / 1000));
    lastAnimationTimestamp = timestamp;

    detectedParameterNames.forEach(name => {
        const state = parameterStates.get(name);
        if (!state || !state.playing) return;
        const span = state.max - state.min;
        if (!(span > 0)) return;
        const phase = state.direction > 0
            ? state.value - state.min
            : 2 * span - (state.value - state.min);
        const speed = Math.min(Math.max(0.5, state.step * 12), span * 0.25);
        const nextPhase = (phase + dt * speed) % (2 * span);
        if (nextPhase <= span) {
            state.value = state.min + nextPhase;
            state.direction = 1;
        } else {
            state.value = state.max - (nextPhase - span);
            state.direction = -1;
        }
        updateParameterRow(name);
    });
    syncLegacyParameterValues();

    if (engineMode === "wasm") {
        fetchAndPlot({ animation: true });
    } else if (!serverAnimationInFlight &&
        timestamp - lastServerAnimationPlot >= 1000 / 15) {
        lastServerAnimationPlot = timestamp;
        serverAnimationInFlight = true;
        fetchAndPlot({ animation: true }).finally(() => {
            serverAnimationInFlight = false;
        });
    }
    parameterAnimationFrame = requestAnimationFrame(animateParameters);
}

function updateConcavityResult(value, clear = false) {
    if (clear) {
        secondDerivativeResult.textContent = "—";
        return;
    }

    secondDerivativeResult.textContent = formatNumber(value, 3);
}

function updateTangentResult() {
    const hasTangent = showTangentInput.checked && currentData &&
        Number.isFinite(currentData.xval) &&
        Number.isFinite(currentData.yval) &&
        Number.isFinite(currentData.derivative);
    const plain = hasTangent ? tangentEquationPlain(
        currentData.xval, currentData.yval, currentData.derivative) : "";
    tangentResultItem.classList.toggle("is-hidden", !plain);
    if (!plain) {
        tangentResult.textContent = "";
        return;
    }

    tangentResult.innerHTML =
        `<span class="math-typeset tangent-math">${renderMathHTML(plain)}</span>`;
}

function zoomByFactor(factor) {
    const oldRange = view.xmax - view.xmin;
    if (!Number.isFinite(oldRange) || oldRange <= 0 ||
        !Number.isFinite(factor) || factor <= 0) return;
    const center = view.xmin + oldRange / 2;
    const newRange = Math.max(1e-6, Math.min(1e6, oldRange * factor));
    setView(center - newRange / 2, center + newRange / 2);
    drawGraph();
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(fetchAndPlot, 120);
}

// Render stays the API fallback when the frontend is served from
// Cloudflare Pages (or a future custom domain). On Render itself the
// API is same-origin; local preview talks to the local C server.
const API_FALLBACK_ORIGIN = "https://c-math-plotter.onrender.com";
const API_FETCH_TIMEOUT_MS = 20000;
const WASM_READY_WAIT_MS = 2000;

function getApiBaseUrl() {
    const hostname = window.location.hostname.toLowerCase();
    const localHosts = ["localhost", "127.0.0.1", "::1", "[::1]"];
    const isLiveServer = localHosts.includes(hostname) &&
        ["5500", "5501"].includes(window.location.port);
    const localPreview = window.location.protocol === "file:" || isLiveServer;
    if (localPreview) return "http://localhost:8080";
    if (localHosts.includes(hostname) || hostname.endsWith(".onrender.com")) {
        return "";
    }
    return API_FALLBACK_ORIGIN;
}

async function fetchJsonWithTimeout(url, externalSignal = null,
                                    timeoutMs = API_FETCH_TIMEOUT_MS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
        if (externalSignal.aborted) controller.abort();
        else externalSignal.addEventListener("abort", onExternalAbort,
            { once: true });
    }
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        // Timer stays armed until the body is parsed, not just
        // until headers arrive.
        return await response.json();
    } finally {
        clearTimeout(timer);
        if (externalSignal) {
            externalSignal.removeEventListener("abort", onExternalAbort);
        }
    }
}

// Validate/cap server payloads before analysis/DOM work.
function sanitizePlotData(data) {
    if (!data || typeof data !== "object") {
        throw new Error("Invalid plot response");
    }
    const cleanPoints = points => Array.isArray(points)
        ? points.slice(0, 5000).map(point => ({
            x: point && Number.isFinite(point.x) ? point.x : NaN,
            y: point && Number.isFinite(point.y) ? point.y : null
        }))
        : [];
    const cleanNumber = value =>
        Number.isFinite(value) ? value : null;
    return {
        xval: cleanNumber(data.xval),
        yval: cleanNumber(data.yval),
        intMin: cleanNumber(data.intMin),
        intMax: cleanNumber(data.intMax),
        derivative: cleanNumber(data.derivative),
        secondDerivative: cleanNumber(data.secondDerivative),
        integral: cleanNumber(data.integral),
        points: cleanPoints(data.points),
        derivativePoints: cleanPoints(data.derivativePoints),
        secondDerivativePoints: cleanPoints(data.secondDerivativePoints)
    };
}

function invalidInputError(message, messageKey) {
    const error = new TypeError(message);
    error.invalidInput = true;
    if (messageKey) error.messageKey = messageKey;
    return error;
}

function makeRequestUrl(xmin, xmax, xval, valueOnly = false, expression = exprInput.value.trim()) {
    expression = normalizeMathExpression(expression);
    if (!isValidExpression(expression)) {
        throw new TypeError("Invalid function expression");
    }
    const integrationBounds = getIntegrationBounds();
    const params = new URLSearchParams({
        expr: expression,
        xmin: normalizeMathExpression(String(xmin)),
        xmax: normalizeMathExpression(String(xmax)),
        xval: normalizeMathExpression(String(xval)),
        angle: angleMode,
        intMin: normalizeMathExpression(String(integrationBounds.min)),
        intMax: normalizeMathExpression(String(integrationBounds.max)),
        a: normalizeMathExpression(parameterAInput.value),
        b: normalizeMathExpression(parameterBInput.value)
    });
    if (valueOnly) params.set("valueOnly", "1");
    return `${getApiBaseUrl()}/plot?${params.toString()}`;
}

const MathEngine = {
    mode: "server",
    wasmSettled: false,
    module: null,
    evalPoint: null,
    evalPointParams: null,
    evalBatchParams: null,
    expressionPointer: 0,
    expressionCapacity: 0,
    batchPointer: 0,
    batchCapacity: 0,

    initialize() {
        if (!window.mathWasmReady ||
            typeof window.mathWasmReady.then !== "function") {
            this.wasmSettled = true;
            return;
        }
        window.mathWasmReady.then(module => {
            this.wasmSettled = true;
            if (!module) return;
            try {
                if (typeof module._wasm_eval_point !== "function" ||
                    typeof module._wasm_eval_point_params !== "function" ||
                    typeof module._wasm_eval_batch_params !== "function" ||
                    typeof module._malloc !== "function" ||
                    typeof module._free !== "function" ||
                    typeof module.lengthBytesUTF8 !== "function" ||
                    typeof module.stringToUTF8 !== "function" ||
                    !(module.HEAPF64 instanceof Float64Array)) {
                    throw new TypeError("The C-WASM exports are incomplete.");
                }
                this.module = module;
                this.evalPoint = module._wasm_eval_point;
                this.evalPointParams = module._wasm_eval_point_params;
                this.evalBatchParams = module._wasm_eval_batch_params;
                this.mode = "wasm";
                engineMode = "wasm";
                // A shared-link plot attempted before WASM was ready may
                // have failed on the server; retry it now.
                if (workspaceMode === "function" && !currentData &&
                    exprInput.value.trim()) {
                    fetchAndPlot();
                } else if (workspaceMode === "sequence" && !sequenceData &&
                    sequenceExprInput.value.trim()) {
                    fetchSequenceAndPlot(true);
                }
            } catch (error) {
                this.disable(error);
            }
        }).catch(error => {
            this.wasmSettled = true;
            this.disable(error);
        });
    },

    disable(error) {
        this.wasmSettled = true;
        if (error) console.error("C-WASM engine failed; falling back to the C server.", error);
        this.releaseBuffers();
        this.module = null;
        this.evalPoint = null;
        this.evalPointParams = null;
        this.evalBatchParams = null;
        this.mode = "server";
        engineMode = "server";
    },

    releaseBuffers() {
        if (this.module) {
            try {
                if (this.expressionPointer) this.module._free(this.expressionPointer);
                if (this.batchPointer) this.module._free(this.batchPointer);
            } catch (error) {
                console.warn("Unable to release C-WASM buffers.", error);
            }
        }
        this.expressionPointer = 0;
        this.expressionCapacity = 0;
        this.batchPointer = 0;
        this.batchCapacity = 0;
    },

    getExpressionPointer(expression) {
        const module = this.module;
        const required = module.lengthBytesUTF8(expression) + 1;
        if (required > this.expressionCapacity) {
            const pointer = module._malloc(required);
            if (!pointer) throw new RangeError("Unable to allocate WASM expression memory.");
            if (this.expressionPointer) module._free(this.expressionPointer);
            this.expressionPointer = pointer;
            this.expressionCapacity = required;
        }
        module.stringToUTF8(expression, this.expressionPointer, this.expressionCapacity);
        return this.expressionPointer;
    },

    ensureBatchBuffer(count) {
        if (count <= this.batchCapacity) return;
        const pointer = this.module._malloc(count * Float64Array.BYTES_PER_ELEMENT);
        if (!pointer) throw new RangeError("Unable to allocate WASM sample memory.");
        if (this.batchPointer) this.module._free(this.batchPointer);
        this.batchPointer = pointer;
        this.batchCapacity = count;
    },

    evaluatePoint(expression, x, a, b, angleDegrees) {
        const pointer = this.getExpressionPointer(expression);
        if (a === 1 && b === 1) {
            return this.evalPoint(pointer, x, angleDegrees ? 1 : 0);
        }
        return this.evalPointParams(pointer, x, a, b, angleDegrees ? 1 : 0);
    },

    samplePoints(expression, xmin, xmax, count, a, b, angleDegrees) {
        if (!Number.isSafeInteger(count) || count < 1 || count > 65536) {
            throw new RangeError("Invalid WASM sample count.");
        }
        this.ensureBatchBuffer(count);
        const expressionPointer = this.getExpressionPointer(expression);
        this.evalBatchParams(
            expressionPointer, xmin, xmax, count, a, b,
            angleDegrees ? 1 : 0, this.batchPointer
        );
        const heap = this.module.HEAPF64;
        const offset = this.batchPointer / Float64Array.BYTES_PER_ELEMENT;
        const step = count > 1 ? (xmax - xmin) / (count - 1) : 0;
        return Array.from({ length: count }, (_, index) => {
            const y = heap[offset + index];
            return {
                x: count > 1 ? xmin + index * step : xmin,
                y: Number.isFinite(y) ? y : null
            };
        });
    },

    async waitForWasm() {
        if (this.mode === "wasm" || this.wasmSettled ||
            !window.mathWasmReady ||
            typeof window.mathWasmReady.then !== "function") {
            return;
        }
        let timer = 0;
        try {
            await Promise.race([
                window.mathWasmReady,
                new Promise(resolve => {
                    timer = setTimeout(resolve, WASM_READY_WAIT_MS);
                })
            ]);
        } catch (error) {
            // initialize()'s handler records the failure; fall through
            // to the server task below.
        } finally {
            clearTimeout(timer);
        }
    },

    async runWithFallback(wasmTask, serverTask) {
        await this.waitForWasm();
        if (this.mode === "wasm") {
            try {
                return wasmTask();
            } catch (error) {
                this.disable(error);
            }
        }
        return serverTask();
    },

    async fetchPlot(options) {
        const data = await fetchJsonWithTimeout(makeRequestUrl(
            options.xmin, options.xmax, options.xval,
            Boolean(options.valueOnly), options.expression
        ), options.signal || null);
        return options.valueOnly
            ? { xval: data && data.xval, yval: data && data.yval }
            : sanitizePlotData(data);
    },

    async plot(options) {
        const expression = normalizeMathExpression(
            substituteParameters(options.expression)
        );
        const values = [options.xmin, options.xmax, options.xval, options.a, options.b]
            .map(Number);
        const validBounds = Number.isFinite(values[0]) &&
            Number.isFinite(values[1]) &&
            Number.isFinite(values[1] - values[0]) &&
            values[0] < values[1];
        const validParameters = values.slice(2).every(Number.isFinite);
        const validIntegrationBounds = options.valueOnly ||
            (Number.isFinite(Number(options.intMin)) &&
                Number.isFinite(Number(options.intMax)));
        const serverTask = () => this.fetchPlot({ ...options, expression });
        if (!hasPlausibleSyntax(expression)) {
            throw invalidInputError("Invalid function expression syntax",
                "invalidExpression");
        }
        if (!isValidExpression(expression) || !validBounds ||
            !validParameters || !validIntegrationBounds) {
            // A typo must never wake the Render fallback.
            throw invalidInputError("Invalid function expression or parameters");
        }
        return this.runWithFallback(
            () => this.plotWasm({ ...options, expression }),
            serverTask
        );
    },

    plotWasm(options) {
        const expression = normalizeMathExpression(options.expression);
        if (!isValidExpression(expression)) throw new TypeError("Invalid function expression");
        const xmin = Number(options.xmin);
        const xmax = Number(options.xmax);
        const xval = Number(options.xval);
        const a = Number(options.a);
        const b = Number(options.b);
        const angleDegrees = Boolean(options.angleDegrees);
        if (!Number.isFinite(xmin) || !Number.isFinite(xmax) ||
            !Number.isFinite(xmax - xmin) || xmin >= xmax ||
            !Number.isFinite(xval) || !Number.isFinite(a) || !Number.isFinite(b)) {
            throw new TypeError("Invalid function parameters");
        }

        const yAt = x => this.evaluatePoint(expression, x, a, b, angleDegrees);
        const finiteOrNull = value => Number.isFinite(value) ? value : null;
        const yval = finiteOrNull(yAt(xval));
        if (options.valueOnly) return { xval, yval };

        const points = this.samplePoints(expression, xmin, xmax, 501, a, b, angleDegrees);
        // Undefined where f itself is undefined (e.g. 1/x at 0): the
        // central difference alone would report a huge bogus slope
        // across the pole. Mirrors the C derivative_function guard.
        // knownY reuses an already-sampled value when available.
        // Cusp/kink (abs(x) at 0): one-sided slopes keep opposite
        // signs under h refinement, unlike a smooth extremum.
        const isKink = (x, y) => {
            const h = 1e-5 * Math.max(1, Math.abs(x));
            const left = (y - yAt(x - h)) / h;
            const right = (yAt(x + h) - y) / h;
            if (!Number.isFinite(left) || !Number.isFinite(right) ||
                !((left < 0 && right > 0) || (left > 0 && right < 0))) {
                return false;
            }
            const h2 = h / 10;
            const left2 = (y - yAt(x - h2)) / h2;
            const right2 = (yAt(x + h2) - y) / h2;
            return Number.isFinite(left2) && Number.isFinite(right2) &&
                ((left2 < 0 && right2 > 0) || (left2 > 0 && right2 < 0)) &&
                Math.min(Math.abs(left2), Math.abs(right2)) >
                    0.5 * Math.min(Math.abs(left), Math.abs(right)) &&
                Math.min(Math.abs(left2), Math.abs(right2)) > 1e-6;
        };
        const derivativeAt = (x, knownY) => {
            const y = knownY === undefined ? yAt(x) : knownY;
            if (!Number.isFinite(y) || isKink(x, y)) return NaN;
            const h = 1e-5 * Math.max(1, Math.abs(x));
            return (yAt(x + h) - yAt(x - h)) / (2 * h);
        };
        const secondDerivativeAt = (x, knownY) => {
            const y = knownY === undefined ? yAt(x) : knownY;
            if (!Number.isFinite(y) || isKink(x, y)) return NaN;
            const h = 1e-4 * Math.max(1, Math.abs(x));
            return (yAt(x + h) - 2 * y + yAt(x - h)) / (h * h);
        };
        const derivative = finiteOrNull(derivativeAt(xval, yval));
        const secondDerivative = finiteOrNull(secondDerivativeAt(xval, yval));
        const intMin = Number(options.intMin);
        const intMax = Number(options.intMax);
        if (!options.valueOnly &&
            (!Number.isFinite(intMin) || !Number.isFinite(intMax))) {
            throw new TypeError("Invalid integration bounds");
        }
        const steps = 1000;
        const dx = (intMax - intMin) / steps;
        let integral = intMin === intMax ? 0 : NaN;
        if (Number.isFinite(dx) && dx !== 0) {
            const ys = [];
            let valid = true;
            for (let index = 0; index <= steps; index++) {
                const value = yAt(intMin + index * dx);
                if (!Number.isFinite(value)) {
                    valid = false;
                    break;
                }
                ys.push(value);
            }
            if (valid) {
                const magnitudes = ys.map(value => Math.abs(value))
                    .sort((a, b) => a - b);
                const medianAbs = magnitudes[Math.floor(steps / 2)];
                let sum = ys[0] + ys[steps];
                for (let index = 1; index < steps; index++) {
                    // Interior pole between samples: sign flip with
                    // magnitudes huge vs the median is an asymptote,
                    // not a root; Simpson would return a bogus value.
                    if (((ys[index - 1] < 0 && ys[index] > 0) ||
                         (ys[index - 1] > 0 && ys[index] < 0)) &&
                        Math.min(Math.abs(ys[index - 1]),
                            Math.abs(ys[index])) > 10 &&
                        Math.min(Math.abs(ys[index - 1]),
                            Math.abs(ys[index])) > 50 * medianAbs) {
                        valid = false;
                        break;
                    }
                    sum += (index % 2 ? 4 : 2) * ys[index];
                }
                if (valid) integral = sum * dx / 3;
            }
        }

        const derivativePoints = options.needDerivativePoints === false
            ? []
            : points.map(point => ({
                x: point.x,
                y: finiteOrNull(derivativeAt(point.x, point.y))
            }));
        const secondDerivativePoints =
            options.needSecondDerivativePoints === false
                ? []
                : points.map(point => ({
                    x: point.x,
                    y: finiteOrNull(secondDerivativeAt(point.x, point.y))
                }));
        return {
            xval,
            yval,
            intMin,
            intMax,
            derivative,
            secondDerivative,
            integral: finiteOrNull(integral),
            points,
            derivativePoints,
            secondDerivativePoints
        };
    },

    async value(expression, x, xmin, xmax, signal = null) {
        const options = {
            signal,
            expression,
            xval: x,
            xmin,
            xmax,
            valueOnly: true,
            a: Number(parameterAInput.value),
            b: Number(parameterBInput.value),
            angleDegrees: angleMode === "deg"
        };
        return this.plot(options);
    },

    async sequence(options) {
        const expression = normalizeMathExpression(options.expression);
        const serverTask = async () => {
            const data = await fetchJsonWithTimeout(makeSequenceRequestUrl(
                options.nmin, options.nmax, options.evalN, options.u0
            ), options.signal || null);
            if (!data || !Array.isArray(data.terms)) {
                throw new Error("Invalid sequence response");
            }
            data.terms = data.terms.slice(0, 500).map(term => ({
                n: term && Number.isFinite(term.n) ? term.n : NaN,
                u: term && Number.isFinite(term.u) ? term.u : null
            }));
            return data;
        };
        if (!hasPlausibleSyntax(expression)) {
            throw invalidInputError("Invalid sequence expression syntax",
                "invalidExpression");
        }
        if (!isValidExpression(expression) ||
            !Number.isFinite(Number(options.a)) ||
            !Number.isFinite(Number(options.b))) {
            throw invalidInputError("Invalid sequence expression or parameters");
        }
        return this.runWithFallback(
            () => this.sequenceWasm({ ...options, expression }),
            serverTask
        );
    },

    sequenceWasm(options) {
        const expression = normalizeMathExpression(options.expression);
        if (!isValidExpression(expression)) throw new TypeError("Invalid sequence expression");
        const a = Number(options.a);
        const b = Number(options.b);
        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            throw new TypeError("Invalid sequence parameters");
        }
        const angleDegrees = Boolean(options.angleDegrees);
        const evaluate = x =>
            this.evaluatePoint(expression, x, a, b, angleDegrees);
        const rawValues = [];
        let terms;
        let evalU;
        if (options.type === "explicit") {
            const count = options.nmax - options.nmin + 1;
            if (!Number.isSafeInteger(count) || count < 1 || count > 500) {
                throw new RangeError("Sequence range exceeds 500 terms.");
            }
            for (let index = 0; index < count; index++) {
                rawValues.push(evaluate(options.nmin + index));
            }
            terms = rawValues.map((value, index) => ({
                n: options.nmin + index,
                u: Number.isFinite(value) ? value : null
            }));
            evalU = evaluate(options.evalN);
        } else if (options.type === "recursive") {
            rawValues.push(Number(options.u0));
            for (let index = 1; index <= options.nmax; index++) {
                // Undefined stays undefined: 1/u with u0=0 must not
                // resurrect through 1/Infinity = 0.
                rawValues.push(Number.isFinite(rawValues[index - 1])
                    ? evaluate(rawValues[index - 1])
                    : NaN);
            }
            terms = rawValues.map((value, index) => ({
                n: index,
                u: Number.isFinite(value) ? value : null
            }));
            evalU = rawValues[options.evalN];
        } else {
            throw new TypeError("Invalid sequence type.");
        }
        const last = rawValues[rawValues.length - 1];
        return {
            type: options.type,
            terms,
            last: Number.isFinite(last) ? last : null,
            evalN: options.evalN,
            evalU: Number.isFinite(evalU) ? evalU : null
        };
    }
};

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
function cancelCurveReveal(redraw = true) {
    const wasRevealing = curveRevealFrame !== 0 ||
        curveRevealProgress < 1;
    if (curveRevealFrame) cancelAnimationFrame(curveRevealFrame);
    curveRevealFrame = 0;
    curveRevealProgress = 1;
    // A bare pointerdown/touchstart cancels the reveal without any
    // other redraw; repaint once so the curve is never left clipped.
    if (redraw && wasRevealing && currentData &&
        workspaceMode !== "sequence") drawGraph();
}
function startCurveReveal() {
    cancelCurveReveal(false);
    if (reducedMotionQuery.matches || workspaceMode === "sequence" || !currentData) {
        drawGraph();
        return;
    }
    const duration = 700;
    let startTime = null;
    curveRevealProgress = 0;
    const tick = now => {
        if (startTime === null) startTime = now;
        const t = Math.min(1, (now - startTime) / duration);
        curveRevealProgress = 1 - Math.pow(1 - t, 3);
        drawGraph();
        if (t < 1) {
            curveRevealFrame = requestAnimationFrame(tick);
        } else {
            curveRevealFrame = 0;
            curveRevealProgress = 1;
            drawGraph();
        }
    };
    curveRevealFrame = requestAnimationFrame(tick);
}

async function fetchAndPlot(options = null) {
    const isAnimationFrame = Boolean(options && options.animation);
    if (workspaceMode === "sequence") {
        return fetchSequenceAndPlot(Boolean(options && options.fitSequence));
    }

    const xmin = Number(xminInput.value);
    const xmax = Number(xmaxInput.value);
    const xval = Number(xvalInput.value);
    const intMin = integrationAuto ? xmin : Number(intMinInput.value);
    const intMax = integrationAuto ? xmax : Number(intMaxInput.value);
    if (!Number.isFinite(xmin) || !Number.isFinite(xmax) ||
        !Number.isFinite(xmax - xmin) || xmin >= xmax ||
        !Number.isFinite(xval) || !Number.isFinite(intMin) || !Number.isFinite(intMax)) {
        ++plotRequestId;
        ++hoverRequestId;
        if (plotAbortController) plotAbortController.abort();
        currentData = null;
        gData = null;
        plottedFunctionExpression = "";
        plottedSecondFunctionExpression = "";
        setLoading(false);
        fResult.textContent = t("invalidValues");
        derivativeResult.textContent = "—";
        integralResult.textContent = "—";
        updateConcavityResult(null, true);
        updateTangentResult();
        drawGraph();
        scheduleVariationRender();
        return;
    }

    if (!exprInput.value.trim()) {
        hasFunctionResults = false;
        updateResultBarVisibility();
        ++plotRequestId;
        setView(xmin, xmax);
        setGraphActionStatus("");
        currentData = null;
        gData = null;
        plottedFunctionExpression = "";
        plottedSecondFunctionExpression = "";
        fResult.textContent = "—";
        derivativeResult.textContent = "—";
        integralResult.textContent = "—";
        updateConcavityResult(null, true);
        updateTangentResult();
        updateGResultPending();
        gResultItem.classList.add("is-hidden");
        gDerivativeResultItem.classList.add("is-hidden");
        gIntegralResultItem.classList.add("is-hidden");
        gResult.textContent = "";
        gDerivativeResult.textContent = "";
        gIntegralResult.textContent = "";
        setLoading(false);
        drawGraph();
        scheduleVariationRender();
        return;
    }

    const functionExpression = exprInput.value.trim();
    const gExpression = gExpressionRow.hidden ? "" : gExprInput.value.trim();
    if (!isAnimationFrame) {
        updateGResultPending();
        setView(xmin, xmax);
    }
    const requestId = ++plotRequestId;
    if (plotAbortController) plotAbortController.abort();
    plotAbortController = new AbortController();
    const plotSignal = plotAbortController.signal;
    if (!isAnimationFrame) setLoading(true);
    try {
        const requests = [
            MathEngine.plot({
                expression: functionExpression,
                xmin,
                xmax,
                xval,
                intMin,
                intMax,
                a: Number(parameterAInput.value),
                b: Number(parameterBInput.value),
                angleDegrees: angleMode === "deg",
                signal: plotSignal,
                needDerivativePoints: showDerivativeInput.checked,
                needSecondDerivativePoints: showConcavityInput.checked
            })
        ];
        if (gExpression) {
            requests.push(MathEngine.plot({
                expression: gExpression,
                xmin,
                xmax,
                xval,
                intMin,
                intMax,
                a: Number(parameterAInput.value),
                b: Number(parameterBInput.value),
                angleDegrees: angleMode === "deg",
                signal: plotSignal,
                needDerivativePoints: showGDerivativeInput.checked,
                needSecondDerivativePoints: false
            }));
        }
        const settled = await Promise.allSettled(requests);
        if (requestId !== plotRequestId) return;
        if (settled[0].status === "rejected") throw settled[0].reason;
        const results = settled.map(entry =>
            entry.status === "fulfilled" ? entry.value : null);
        if (gExpression && settled[1] && settled[1].status === "rejected" &&
            !isAnimationFrame) {
            const gError = settled[1].reason;
            setGraphActionStatus(t(
                gError && gError.messageKey ? gError.messageKey :
                gError && gError.invalidInput ? "invalidExpression" :
                "serverError"), true);
            if (gError && (gError.invalidInput || gError.messageKey)) {
                showExpressionError(gExprInput, gExpression);
            }
        }

        currentData = results[0];
        plottedFunctionExpression = functionExpression;
        const currentGExpression = gExpressionRow.hidden ? "" : gExprInput.value.trim();
        gData = gExpression && currentGExpression === gExpression ? results[1] : null;
        plottedSecondFunctionExpression = gData ? gExpression : "";
        if (isAnimationFrame) {
            fResult.textContent =
                `f(${formatXValue(currentData.xval)}) = ${formatNumber(currentData.yval)}`;
            derivativeResult.textContent =
                formatNumber(currentData.derivative);
            integralResult.textContent = formatNumber(currentData.integral);
            updateConcavityResult(currentData.secondDerivative);
            updateTangentResult();
            cancelCurveReveal();
            if (gData) {
                gResult.textContent =
                    `g(${formatXValue(gData.xval)}) = ${formatNumber(gData.yval, 3)}`;
                gDerivativeResult.textContent =
                    formatNumber(gData.derivative, 3);
                gIntegralResult.textContent =
                    formatNumber(gData.integral, 3);
            }
            drawGraph();
            return;
        }
        const hasCurrentGExpression = Boolean(currentGExpression);
        gResultItem.classList.toggle("is-hidden", !hasCurrentGExpression);
        gDerivativeResultItem.classList.toggle("is-hidden", !hasCurrentGExpression);
        gIntegralResultItem.classList.toggle("is-hidden", !hasCurrentGExpression);
        gResult.textContent = !hasCurrentGExpression
            ? ""
            : gData
                ? `g(${formatXValue(gData.xval)}) = ${formatNumber(gData.yval, 3)}`
                : "...";
        gDerivativeResult.textContent = hasCurrentGExpression && gData
            ? formatNumber(gData.derivative, 3)
            : hasCurrentGExpression ? "..." : "";
        gIntegralResult.textContent = hasCurrentGExpression && gData
            ? formatNumber(gData.integral, 3)
            : hasCurrentGExpression ? "..." : "";
        hasFunctionResults = true;
        updateDisplayModeUI();
        updateResultBarVisibility();
        fResult.textContent = `f(${formatXValue(currentData.xval)}) = ${formatNumber(currentData.yval)}`;
        derivativeResult.textContent = formatNumber(currentData.derivative);
        integralResult.textContent = formatNumber(currentData.integral);
        updateConcavityResult(currentData.secondDerivative);
        updateTangentResult();
        if (!gExpression || gData) setGraphActionStatus("");
        saveExpressionHistory([
            functionExpression,
            gData ? gExpression : ""
        ]);
        clearExpressionError();
        saveLastState();
        graphLiveSummary.textContent =
            `${fResult.textContent}. ` +
            `${t("derivatives")} = ${derivativeResult.textContent}. ` +
            `${t("integrals")} = ${integralResult.textContent}.`;
        startCurveReveal();
        scheduleVariationRender();
    } catch (error) {
        if (requestId !== plotRequestId) return;
        if (isAnimationFrame) {
            console.error("Parameter animation plotting failed.", error);
            stopParameterAnimations();
            setGraphActionStatus(
                t(error && error.messageKey ? error.messageKey : error && error.invalidInput ? "invalidValues" : "serverError"),
                true);
            return;
        }
        updateResultBarVisibility();
        fResult.textContent = t(
            error && error.messageKey ? error.messageKey :
            error && error.invalidInput ? "invalidValues" : "serverError");
        if (error && error.messageKey) {
            setGraphActionStatus(t(error.messageKey), true);
        }
        if (error && (error.invalidInput || error.messageKey)) {
            showExpressionError(exprInput, functionExpression);
        }
        derivativeResult.textContent = "—";
        integralResult.textContent = "—";
        updateConcavityResult(null, true);
        currentData = null;
        plottedFunctionExpression = "";
        plottedSecondFunctionExpression = "";
        updateTangentResult();
        gData = null;
        const hasGExpression = !gExpressionRow.hidden && Boolean(gExprInput.value.trim());
        gResultItem.classList.toggle("is-hidden", !hasGExpression);
        gDerivativeResultItem.classList.toggle("is-hidden", !hasGExpression);
        gIntegralResultItem.classList.toggle("is-hidden", !hasGExpression);
        gResult.textContent = hasGExpression ? "—" : "";
        gDerivativeResult.textContent = hasGExpression ? "—" : "";
        gIntegralResult.textContent = hasGExpression ? "—" : "";
        updateDisplayModeUI();
        drawGraph();
        scheduleVariationRender();
    } finally {
        if (!isAnimationFrame && requestId === plotRequestId) setLoading(false);
    }
}

// TICKS START
// Adaptive "nice" tick steps (1, 2, 5 x 10^n) chosen from a target
// pixel spacing so the grid density stays constant at any zoom or
// canvas size: ~72px desktop / ~60px mobile between major ticks.
function niceStep(span, targetTicks = 8) {
    const roughStep = span / targetTicks;
    const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
    const normalized = roughStep / magnitude;
    const factor = normalized < 1.5 ? 1 : normalized < 3.5 ? 2 : normalized < 7.5 ? 5 : 10;
    return factor * magnitude;
}

function getTicks(min, max, targetTicks) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
        return { step: 0, ticks: [] };
    }
    const step = niceStep(max - min, targetTicks);
    if (!Number.isFinite(step) || step <= 0) return { step: 0, ticks: [] };
    const ticks = [];
    // Integer-index iteration with a hard cap: value += step can
    // freeze forever when step is below float spacing at min
    // (e.g. xmin=1e16, xmax=1e16+4, step=0.5).
    const first = Math.ceil(min / step);
    const count = Math.min(200, Math.floor((max - first * step) / step) + 1);
    for (let i = 0; i < count; i++) {
        const value = (first + i) * step;
        if (value > max + step * 1e-8) break;
        ticks.push(Math.abs(value) < step * 1e-9 ? 0 : value);
    }
    return { step, ticks };
}

function getIntegerTicks(min, max, targetTicks) {
    if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) {
        return { step: 0, ticks: [] };
    }
    const roughStep = (max - min) / targetTicks;
    const magnitude = Math.pow(10, Math.floor(Math.log10(Math.max(roughStep, 1))));
    const candidates = [1, 2, 5, 10].map(factor => factor * magnitude);
    const step = Math.max(1, candidates.find(candidate => candidate >= roughStep) || candidates[3]);
    const ticks = [];
    const first = Math.ceil(min / step);
    const count = Math.min(200, Math.floor((max - first * step) / step) + 1);
    for (let i = 0; i < count; i++) {
        const value = (first + i) * step;
        if (value > max + step * 1e-8) break;
        ticks.push(Math.round(value));
    }
    return { step, ticks };
}

function getTicksForPixels(min, max, plotPixels, targetSpacingPx) {
    if (!Number.isFinite(plotPixels) || plotPixels <= 0 ||
        !Number.isFinite(targetSpacingPx) || targetSpacingPx <= 0) {
        return { step: 0, ticks: [] };
    }
    return getTicks(min, max, Math.max(2, plotPixels / targetSpacingPx));
}

function getIntegerTicksForPixels(min, max, plotPixels, targetSpacingPx) {
    if (!Number.isFinite(plotPixels) || plotPixels <= 0 ||
        !Number.isFinite(targetSpacingPx) || targetSpacingPx <= 0) {
        return { step: 0, ticks: [] };
    }
    return getIntegerTicks(min, max, Math.max(2, plotPixels / targetSpacingPx));
}

// Minor subdivisions per major step; 0 means "hide minor gridlines"
// (too dense, or narrow/mobile canvas where they only add clutter).
function minorDivisions(majorStepPx, canvasWidth) {
    if (!Number.isFinite(majorStepPx) || majorStepPx <= 0) return 0;
    if (canvasWidth < 640) {
        return majorStepPx / 2 >= 22 ? 2 : 0;
    }
    if (majorStepPx / 5 >= 13) return 5;
    if (majorStepPx / 2 >= 16) return 2;
    return 0;
}
// Clamp a label pill (center cx/cy, size w/h) fully inside the canvas
// with a safety margin on every side, pill backdrop included, so edge
// labels (e.g. the right-edge "10") never clip at any canvas size.
function clampLabelBox(cx, cy, w, h, canvasWidth, canvasHeight, margin = 6) {
    const maxX = Math.max(margin, canvasWidth - w - margin);
    const maxY = Math.max(margin, canvasHeight - h - margin);
    return {
        x: Math.max(margin, Math.min(cx - w / 2, maxX)),
        y: Math.max(margin, Math.min(cy - h / 2, maxY))
    };
}

// Which fade edges a horizontally scrollable strip should show:
// right while more content is hidden that way, left once scrolled.
function stripFadeState(scrollLeft, scrollWidth, clientWidth) {
    const maxScroll = scrollWidth - clientWidth;
    if (!Number.isFinite(maxScroll) || maxScroll <= 4) {
        return { left: false, right: false };
    }
    return {
        left: scrollLeft > 4,
        right: scrollLeft < maxScroll - 4
    };
}
// Rectangle overlap with a clearance pad, for label placement.
function rectsOverlap(a, b, pad = 0) {
    return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x &&
        a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
}

// First candidate spot (in preference order) that collides with no
// already-placed label rect — tick labels included, so an analysis
// callout can never cover a tick label like the right-edge "10".
function chooseLabelSpot(candidates, width, height, placed, pad = 2) {
    for (const candidate of candidates) {
        const rect = { x: candidate.x, y: candidate.y, w: width, h: height };
        if (!placed.some(other => rectsOverlap(rect, other, pad))) {
            return candidate;
        }
    }
    return null;
}
// TICKS END

function getValidYValues(points) {
    if (!Array.isArray(points)) return [];
    return points
        .filter(point => point && Number.isFinite(point.x) &&
            point.y !== null && Number.isFinite(point.y) && Math.abs(point.y) < 1e6)
        .map(point => point.y);
}

function getMedianMagnitude(points, getValue = point => point && point.y) {
    if (!Array.isArray(points)) return 0;
    const magnitudes = [];
    for (const point of points) {
        const value = getValue(point);
        if (Number.isFinite(value) && Math.abs(value) < 1e6) {
            magnitudes.push(Math.abs(value));
        }
    }
    if (!magnitudes.length) return 0;
    magnitudes.sort((left, right) => left - right);
    return magnitudes[Math.floor(magnitudes.length / 2)];
}

// ANALYSIS START
// Pure sample-based analysis: roots, extrema, intersections, area
// between curves and tangent equation. Self-contained so it can be
// unit-tested in node (tests/analysis.test.js).
function analysisMedianMagnitude(values) {
    const magnitudes = values
        .filter(value => Number.isFinite(value) && Math.abs(value) < 1e6)
        .map(value => Math.abs(value))
        .sort((a, b) => a - b);
    return magnitudes.length
        ? magnitudes[Math.floor(magnitudes.length / 2)]
        : 0;
}

function analysisValidPoint(point) {
    return point && Number.isFinite(point.x) &&
        point.y !== null && Number.isFinite(point.y) &&
        Math.abs(point.y) < 1e6;
}

// Zero crossings of a sampled difference, refined by bisection on the
// piecewise-linear interpolant. Sign changes across a vertical
// asymptote (huge jump, e.g. 1/x at 0) are rejected by magnitude.
function findCrossingsFromSamples(samples) {
    // samples: [{x, y, diff}] with diff possibly NaN for gaps.
    const crossings = [];
    const typical = analysisMedianMagnitude(samples.map(s => s && s.diff));
    const tolerance = typical > 0 ? Math.min(1e-6, typical * 1e-3) : 1e-6;
    let previous = null;
    let inZeroRun = false;
    for (const sample of samples) {
        if (!sample || !Number.isFinite(sample.x) ||
            !Number.isFinite(sample.diff) || !Number.isFinite(sample.y)) {
            previous = null;
            inZeroRun = false;
            continue;
        }
        if (Math.abs(sample.diff) <= tolerance) {
            if (!inZeroRun) crossings.push({ x: sample.x, y: sample.y });
            inZeroRun = true;
            previous = sample;
            continue;
        }
        if (previous && !inZeroRun &&
            Math.sign(previous.diff) !== Math.sign(sample.diff)) {
            const jump = Math.abs(previous.diff) + Math.abs(sample.diff);
            const asymptote = typical > tolerance && jump > typical * 30;
            if (!asymptote) {
                // Bisection on the linear interpolant of diff.
                let lo = previous.x, hi = sample.x;
                let loDiff = previous.diff;
                for (let i = 0; i < 48; i++) {
                    const mid = (lo + hi) / 2;
                    const ratio = (mid - previous.x) / (sample.x - previous.x);
                    const midDiff = previous.diff +
                        (sample.diff - previous.diff) * ratio;
                    if (Math.sign(midDiff) === Math.sign(loDiff)) {
                        lo = mid; loDiff = midDiff;
                    } else {
                        hi = mid;
                    }
                }
                const x = (lo + hi) / 2;
                const ratio = (x - previous.x) / (sample.x - previous.x);
                crossings.push({
                    x,
                    y: previous.y + (sample.y - previous.y) * ratio
                });
            }
        }
        previous = sample;
        inZeroRun = false;
    }
    return crossings;
}

function findRootsFromSamples(points) {
    if (!Array.isArray(points)) return [];
    return findCrossingsFromSamples(points.map(point =>
        analysisValidPoint(point)
            ? { x: point.x, y: 0, diff: point.y }
            : null));
}

function findIntersectionsFromSamples(functionPoints, secondPoints) {
    if (!Array.isArray(functionPoints) || !Array.isArray(secondPoints)) {
        return [];
    }
    const length = Math.min(functionPoints.length, secondPoints.length);
    const samples = [];
    for (let i = 0; i < length; i++) {
        const f = functionPoints[i];
        const g = secondPoints[i];
        samples.push(analysisValidPoint(f) && analysisValidPoint(g) &&
            Math.abs(f.x - g.x) <= 1e-8
            ? { x: f.x, y: f.y, diff: f.y - g.y }
            : null);
    }
    return findCrossingsFromSamples(samples);
}

// Local minima/maxima from samples, refined by parabolic interpolation
// through the three points around each extremum.
function findExtremaFromSamples(points) {
    if (!Array.isArray(points) || points.length < 3) return [];
    const typical = analysisMedianMagnitude(
        points.map(point => point && point.y));
    const extrema = [];
    for (let i = 1; i < points.length - 1; i++) {
        const left = points[i - 1];
        const point = points[i];
        const right = points[i + 1];
        if (!analysisValidPoint(left) || !analysisValidPoint(point) ||
            !analysisValidPoint(right)) continue;
        const isMax = point.y > left.y && point.y >= right.y;
        const isMin = point.y < left.y && point.y <= right.y;
        if (!isMax && !isMin) continue;
        // Reject asymptote artefacts: neighbours wildly larger in
        // magnitude than the typical value.
        if (typical > 0 &&
            (Math.abs(left.y - point.y) > typical * 30 ||
             Math.abs(right.y - point.y) > typical * 30)) continue;
        // Parabolic refinement (uniform-ish spacing assumed locally).
        let x = point.x;
        let y = point.y;
        const denom = left.y - 2 * point.y + right.y;
        if (denom !== 0) {
            const offset = 0.5 * (left.y - right.y) / denom;
            if (Number.isFinite(offset) && Math.abs(offset) <= 1) {
                const step = (right.x - left.x) / 2;
                x = point.x + offset * step;
                y = point.y - 0.25 * (left.y - right.y) * offset;
            }
        }
        const kind = isMax ? "max" : "min";
        const last = extrema[extrema.length - 1];
        if (last && last.kind === kind &&
            Math.abs(last.x - x) <= Math.abs(right.x - left.x)) {
            if ((kind === "max" && y > last.y) ||
                (kind === "min" && y < last.y)) {
                last.x = x; last.y = y;
            }
            continue;
        }
        extrema.push({ x, y, kind });
    }
    return extrema;
}

// Exact integral of |f-g| for the piecewise-linear interpolants over
// [minX, maxX], with bound interpolation. Returns null on gaps.
function areaBetweenFromSamples(functionPoints, secondPoints, minX, maxX) {
    if (!Array.isArray(functionPoints) || !Array.isArray(secondPoints) ||
        !Number.isFinite(minX) || !Number.isFinite(maxX)) return null;
    const lo = Math.min(minX, maxX);
    const hi = Math.max(minX, maxX);
    if (hi === lo) return 0;
    if (hi < lo) return null;
    const length = Math.min(functionPoints.length, secondPoints.length);
    const diffAt = index => {
        const f = functionPoints[index];
        const g = secondPoints[index];
        return analysisValidPoint(f) && analysisValidPoint(g) &&
            Math.abs(f.x - g.x) <= 1e-8
            ? { x: f.x, diff: f.y - g.y }
            : null;
    };
    let area = 0;
    let covered = false;
    let coveredFrom = null;
    let coveredUpTo = lo;
    for (let i = 1; i < length; i++) {
        const a = diffAt(i - 1);
        const b = diffAt(i);
        if (b && b.x <= lo) continue;
        if (a && a.x >= hi) break;
        if (!a || !b) {
            // A gap (undefined/divergent segment) inside the
            // interval: the true area is not the partial sum.
            if (covered || (b && b.x > lo)) return null;
            continue;
        }
        const x0 = Math.max(a.x, lo);
        const x1 = Math.min(b.x, hi);
        if (x1 <= x0) continue;
        const span = b.x - a.x;
        const d0 = a.diff + (b.diff - a.diff) * ((x0 - a.x) / span);
        const d1 = a.diff + (b.diff - a.diff) * ((x1 - a.x) / span);
        const width = x1 - x0;
        if (d0 === 0 || d1 === 0 || Math.sign(d0) === Math.sign(d1)) {
            area += width * (Math.abs(d0) + Math.abs(d1)) / 2;
        } else {
            // Two triangles where the difference crosses zero.
            const total = Math.abs(d0) + Math.abs(d1);
            area += width * (d0 * d0 + d1 * d1) / (2 * total);
        }
        if (!covered) coveredFrom = x0;
        covered = true;
        coveredUpTo = Math.max(coveredUpTo, x1);
    }
    // Bounds beyond the sampled range would also be a partial area.
    const tolerance = 1e-9 * Math.max(1, Math.abs(lo), Math.abs(hi));
    return covered && coveredFrom <= lo + tolerance &&
        coveredUpTo >= hi - tolerance ? area : null;
}

// Plain-syntax tangent equation, e.g. "y=4*x-4", ready to typeset.
function tangentEquationPlain(x0, y0, slope) {
    if (![x0, y0, slope].every(Number.isFinite)) return "";
    // Near a singularity the slope/intercept explode toward
    // infinity; an equation like y=3.45e+308*x is meaningless,
    // so report no tangent (caller hides the row).
    if (Math.abs(slope) >= 1e15 ||
        Math.abs(y0 - slope * x0) >= 1e15) return "";
    const trim = value => {
        const rounded = Math.round(value * 1000) / 1000;
        return String(Object.is(rounded, -0) ? 0 : rounded);
    };
    const intercept = y0 - slope * x0;
    let linear = "";
    if (slope === 1) linear = "x";
    else if (slope === -1) linear = "-x";
    else if (Math.abs(slope) >= 5e-4) linear = `${trim(slope)}*x`;
    if (!linear) return `y=${trim(intercept)}`;
    if (Math.abs(intercept) < 5e-4) return `y=${linear}`;
    return intercept > 0
        ? `y=${linear}+${trim(intercept)}`
        : `y=${linear}-${trim(Math.abs(intercept))}`;
}
// How many root/extremum callouts to draw: dense functions (sin over
// [-10,10] = 7 roots + 6 extrema) get a lower cap so labels never
// crowd the curve; the analysis chips always list everything.
function analysisLabelCap(count, plotWidth) {
    if (plotWidth < 640) return Math.min(count, 6);
    return Math.min(count, count > 10 ? 8 : 14);
}
// ANALYSIS END

// VARIATION START
// Pure model builder for the textbook "tableau de variation" over
// the REAL domain of f: from -infinity to +infinity wherever f is
// defined, with domain exclusions / discontinuities as double bars
// and one-sided limits. It is numeric, not symbolic: f is sampled
// on a dense core plus decade tails out to +-2e6 (and far probes to
// +-1e12), critical points are refined by bisection / golden
// section, and limits are classified from geometric probe
// sequences. Periodic or very oscillatory functions have infinitely
// many critical points, so the table is capped at the 15 interior
// points closest to 0 and flagged truncated. Self-contained for
// node unit tests (tests/variation.test.js).
function variationGcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const r = a % b; a = b; b = r; }
    return a || 1;
}

// Clean textbook number: snaps floating-point dust to 0, detects
// nice pi fractions (pi/6, pi/2, 5pi/6, pi, 2pi...) and simple
// rationals (1/2, 5/2) within tolerance, else trimmed decimals.
function formatVariationNumber(value, tolerance = 6e-4) {
    if (value === null || value === undefined ||
        Number.isNaN(Number(value))) return "‖";
    const number = Number(value);
    // Same astronomical-magnitude rule as formatNumber: a huge
    // finite endpoint/extremum value is a limit toward infinity.
    if (!Number.isFinite(number) || Math.abs(number) >= 1e15) {
        return number > 0 ? "+∞" : "−∞";
    }
    if (Math.abs(number) <= 1e-9) return "0";
    const tol = Math.max(1e-9, tolerance);
    const rounded = Math.round(number);
    if (Math.abs(number - rounded) <= tol) {
        return String(rounded === 0 ? 0 : rounded).replace("-", "−");
    }
    // Pi fractions: smallest denominator first.
    const ratio = number / Math.PI;
    if (Math.abs(ratio) >= 1 / 24 && Math.abs(ratio) <= 60) {
        for (let q = 1; q <= 12; q++) {
            const p = Math.round(ratio * q);
            if (!p || Math.abs(number - p / q * Math.PI) > tol) continue;
            const g = variationGcd(p, q);
            const num = p / g, den = q / g;
            const sign = num < 0 ? "−" : "";
            const absNum = Math.abs(num);
            if (den === 1) return `${sign}${absNum === 1 ? "" : absNum}π`;
            return `${sign}${absNum === 1 ? "" : absNum}π/${den}`;
        }
    }
    // Simple rationals.
    for (let q = 2; q <= 12; q++) {
        const p = Math.round(number * q);
        if (!p || p % q === 0) continue;
        if (Math.abs(number - p / q) > tol) continue;
        const g = variationGcd(p, q);
        return `${p / g}/${q / g}`.replace("-", "−");
    }
    if (Math.abs(number) >= 10000 || Math.abs(number) < 0.001) {
        return number.toPrecision(4).replace(/\.?0+$/, "").replace("-", "−");
    }
    const text = number.toFixed(3).replace(/\.?0+$/, "");
    return (text === "-0" ? "0" : text).replace("-", "−");
}

// Classify a limit from values ordered as they approach it
// (geometric probes toward a boundary, or decade probes toward
// +-infinity). Returns { label, noLimit } where label is a
// textbook string: "+∞", "−∞", "0⁺", "0⁻", "π/2", "1", or "—"
// when the values oscillate without settling (sin at infinity).
function classifyVariationLimit(values) {
    const vals = (Array.isArray(values) ? values : [])
        .filter(v => v !== null && v !== undefined && !Number.isNaN(Number(v)))
        .map(Number);
    if (!vals.length) return { label: null, noLimit: false };
    const last = vals[vals.length - 1];
    if (!Number.isFinite(last)) {
        return { label: last > 0 ? "+∞" : "−∞", noLimit: false };
    }
    const finite = vals.filter(Number.isFinite);
    if (finite.length !== vals.length) {
        // An infinite probe followed by finite ones (overflow that
        // comes back, e.g. exp(x)-exp(2x) far out): trust the tail.
        return classifyVariationLimit(finite);
    }
    const n = finite.length;
    const diffs = [];
    for (let i = 1; i < n; i++) diffs.push(finite[i] - finite[i - 1]);
    const lastDiff = diffs.length ? diffs[diffs.length - 1] : 0;
    const prevDiff = diffs.length > 1 ? diffs[diffs.length - 2] : 0;

    // Divergence: magnitude keeps growing with non-decaying steps
    // (1/x near 0, x^2 and ln(x) at infinity, ln(x) near 0+).
    if (n >= 3) {
        const a = finite[n - 3], b = finite[n - 2], c = finite[n - 1];
        const growing = Math.abs(c) > Math.abs(b) &&
            Math.abs(b) > Math.abs(a) &&
            Math.sign(c) === Math.sign(b) && Math.sign(b) === Math.sign(a) &&
            Math.sign(c) !== 0;
        if (growing) {
            const fastGrowth = Math.abs(c) >= 20 &&
                Math.abs(c) >= 1.8 * Math.abs(a);
            const steadySteps = Math.abs(lastDiff) >= 0.15 &&
                Math.abs(lastDiff) >= 0.8 * Math.abs(prevDiff) &&
                Math.sign(lastDiff) === Math.sign(c) &&
                Math.abs(c) >= 2;
            if (fastGrowth || steadySteps) {
                return { label: c > 0 ? "+∞" : "−∞", noLimit: false };
            }
        }
    }
    // Oscillation without decay: no limit (sin/cos/tan at infinity).
    // Decade probes of a periodic function land at pseudo-random
    // phases, so the tail keeps a wide range with mixed-sign steps
    // instead of settling.
    if (n >= 5) {
        const tail = finite.slice(-5);
        const range = Math.max(...tail) - Math.min(...tail);
        const tailDiffs = diffs.slice(-4);
        const mixedSigns = tailDiffs.some(d => d > 0) &&
            tailDiffs.some(d => d < 0);
        const median = [...tail].sort((a, b) => a - b)[2];
        if (mixedSigns && Math.abs(lastDiff) > 0.02 &&
            range > Math.max(0.08, Math.abs(median) * 0.2)) {
            return { label: "—", noLimit: true };
        }
    }
    // Convergence: extrapolate a geometrically decaying tail.
    let estimate = last;
    if (prevDiff !== 0 && lastDiff !== 0 &&
        Math.sign(lastDiff) === Math.sign(prevDiff)) {
        const ratio = lastDiff / prevDiff;
        if (ratio >= 0 && ratio < 0.9) {
            estimate = last + lastDiff * ratio / (1 - ratio);
        }
    }
    if (Math.abs(estimate) < 5e-4 ||
        (Math.abs(last) < 0.05 && n >= 3 &&
            Math.abs(finite[n - 1]) < Math.abs(finite[n - 2]) &&
            Math.abs(finite[n - 2]) < Math.abs(finite[n - 3]) &&
            Math.abs(lastDiff) <= 0.7 * Math.abs(prevDiff))) {
        const signs = finite.filter(v => v !== 0).map(Math.sign);
        const approach = signs.length &&
            signs.every(s => s === signs[signs.length - 1])
            ? signs[signs.length - 1] : 0;
        return {
            label: approach > 0 ? "0⁺" : approach < 0 ? "0⁻" : "0",
            noLimit: false
        };
    }
    const tol = Math.max(6e-4,
        Math.min(0.01, Math.abs(estimate - last) * 2 + Math.abs(lastDiff)));
    return { label: formatVariationNumber(estimate, tol), noLimit: false };
}

// Sample abscissae covering the real line: dense core, decade
// tails, far probes. Sorted, deduplicated.
function variationSampleXs() {
    const xs = new Set();
    for (let i = -2000; i <= 2000; i++) xs.add(i / 100);
    const decades = [[20, 200, 0.5], [200, 2000, 5], [2000, 20000, 50],
        [20000, 200000, 500], [200000, 2000000, 5000]];
    for (const [lo, hi, step] of decades) {
        for (let x = lo; x <= hi; x += step) {
            xs.add(x); xs.add(-x);
        }
    }
    for (const x of [3e6, 1e7, 3e7, 1e8, 1e9, 1e10, 1e12]) {
        xs.add(x); xs.add(-x);
    }
    return [...xs].sort((a, b) => a - b);
}

// buildRealDomainVariationModel(evaluate, options)
//   evaluate(x) -> number (may be +-Infinity for overflow / pole,
//                  NaN or null where undefined), or null when
//                  options.samples is given instead (server
//                  fallback: [{x, y, dy}] over wide windows, y
//                  null where undefined/non-finite).
// Returns { nodes, intervals, truncated } or null when f is
// nowhere defined on the sampled real line.
function buildRealDomainVariationModel(evaluate, options = {}) {
    const hasEvaluate = typeof evaluate === "function";
    const rawCache = new Map();
    const raw = x => {
        if (!hasEvaluate) return NaN;
        if (rawCache.has(x)) return rawCache.get(x);
        let value;
        try {
            const y = evaluate(x);
            value = y === null || y === undefined ? NaN : Number(y);
        } catch (error) {
            value = NaN;
        }
        if (rawCache.size < 40000) rawCache.set(x, value);
        return value;
    };
    const isDefined = y => y !== null && y !== undefined && !Number.isNaN(y);

    // --- Samples -------------------------------------------------
    let samples;
    if (hasEvaluate) {
        samples = variationSampleXs().map(x => ({ x, y: raw(x), dy: null }));
    } else if (Array.isArray(options.samples) && options.samples.length >= 3) {
        const byX = new Map();
        for (const point of options.samples) {
            if (!point || !Number.isFinite(point.x)) continue;
            // Overlapping windows repeat nominal abscissae with
            // last-bit float differences; merge those duplicates.
            byX.set(point.x.toPrecision(12), {
                x: point.x,
                y: point.y === null || point.y === undefined
                    ? NaN : Number(point.y),
                dy: point.dy === null || point.dy === undefined
                    ? null : Number(point.dy)
            });
        }
        samples = [...byX.values()].sort((a, b) => a.x - b.x);
    } else {
        return null;
    }
    if (samples.length < 3) return null;

    // Server samples map overflow to null: a null run reached with
    // astronomically large finite values is overflow (defined,
    // |f| -> infinity), not a domain exclusion.
    for (let i = 0; i < samples.length;) {
        if (isDefined(samples[i].y)) { i++; continue; }
        let j = i;
        while (j < samples.length && !isDefined(samples[j].y)) j++;
        const left = i > 0 ? samples[i - 1] : null;
        const right = j < samples.length ? samples[j] : null;
        const huge = p => p && Number.isFinite(p.y) && Math.abs(p.y) > 1e50;
        if (huge(left) || huge(right)) {
            for (let k = i; k < j; k++) {
                const ref = huge(left) && huge(right)
                    ? (k - i < j - k ? left : right)
                    : huge(left) ? left : right;
                samples[k].y = Math.sign(ref.y) * Infinity;
            }
        }
        i = j;
    }

    const defined = samples.map(p => isDefined(p.y));
    if (!defined.some(Boolean)) return null;
    const finiteMagnitudes = samples
        .filter(p => Number.isFinite(p.y))
        .map(p => Math.abs(p.y)).sort((a, b) => a - b);
    const typical = finiteMagnitudes.length
        ? finiteMagnitudes[Math.floor(finiteMagnitudes.length / 2)] : 1;

    // --- Refinement helpers (evaluate path only) -----------------
    const bisectBoundary = (definedX, undefinedX) => {
        if (!hasEvaluate) return (definedX + undefinedX) / 2;
        let good = definedX, bad = undefinedX;
        for (let i = 0; i < 70; i++) {
            const mid = (good + bad) / 2;
            if (mid === good || mid === bad) break;
            if (isDefined(raw(mid))) good = mid; else bad = mid;
        }
        return good;
    };
    const goldenExtremum = (lo, hi, kind) => {
        // Returns {x, y} refined, or null when unusable.
        if (!hasEvaluate || !(hi > lo)) return null;
        const score = x => {
            const y = raw(x);
            if (!Number.isFinite(y)) return kind === "max" ? -Infinity : Infinity;
            return y;
        };
        const better = (a, b) => kind === "max" ? a > b : a < b;
        const invPhi = (Math.sqrt(5) - 1) / 2;
        let a = lo, b = hi;
        let c = b - invPhi * (b - a), d = a + invPhi * (b - a);
        let fc = score(c), fd = score(d);
        for (let i = 0; i < 90 && b - a > 1e-13 * Math.max(1, Math.abs(a), Math.abs(b)); i++) {
            if (better(fc, fd)) {
                b = d; d = c; fd = fc;
                c = b - invPhi * (b - a); fc = score(c);
            } else {
                a = c; c = d; fc = fd;
                d = a + invPhi * (b - a); fd = score(d);
            }
        }
        const x = (a + b) / 2;
        const y = raw(x);
        return Number.isFinite(y) ? { x, y } : null;
    };
    const locatePoleBySign = (a, b) => {
        // a, b finite samples of opposite sign straddling a pole.
        if (!hasEvaluate) return (a.x + b.x) / 2;
        let lo = a.x, hi = b.x;
        const loSign = Math.sign(a.y);
        for (let i = 0; i < 70; i++) {
            const mid = (lo + hi) / 2;
            if (mid === lo || mid === hi) break;
            const y = raw(mid);
            if (!Number.isFinite(y)) return mid;
            if (Math.sign(y) === loSign) lo = mid; else hi = mid;
        }
        return (lo + hi) / 2;
    };

    // --- Critical candidates -------------------------------------
    const criticals = []; // {x, y, kind, leftDefined, rightDefined}
    let truncated = false;

    // Undefined runs -> domain boundaries / merged discontinuity.
    for (let i = 0; i < samples.length;) {
        if (defined[i]) { i++; continue; }
        let j = i;
        while (j < samples.length && !defined[j]) j++;
        const left = i > 0 ? samples[i - 1] : null;
        const right = j < samples.length ? samples[j] : null;
        if (left && right) {
            const bL = bisectBoundary(left.x, samples[i].x);
            const bR = bisectBoundary(right.x, samples[j - 1].x);
            // Sampled boundaries are midpoints, so a one-sample
            // gap is as wide as the local spacing: merge those.
            const mergeTol = Math.max(0.005, Math.abs(bL) * 1e-9,
                hasEvaluate ? 0 : (right.x - left.x) * 0.75);
            if (bR - bL <= mergeTol) {
                criticals.push({
                    x: (bL + bR) / 2, y: null, kind: "discontinuity",
                    leftDefined: true, rightDefined: true
                });
            } else {
                criticals.push({
                    x: bL, y: null, kind: "domain",
                    leftDefined: true, rightDefined: false
                });
                criticals.push({
                    x: bR, y: null, kind: "domain",
                    leftDefined: false, rightDefined: true
                });
            }
        } else if (right) {
            criticals.push({
                x: bisectBoundary(right.x, samples[j - 1].x), y: null,
                kind: "domain", leftDefined: false, rightDefined: true,
                edge: "left"
            });
        } else if (left) {
            criticals.push({
                x: bisectBoundary(left.x, samples[i].x), y: null,
                kind: "domain", leftDefined: true, rightDefined: false,
                edge: "right"
            });
        }
        i = j;
    }

    // Infinite runs with finite samples on both sides: pole
    // (1/x^2 at 0). Runs reaching a sample edge are overflow.
    for (let i = 0; i < samples.length;) {
        if (Number.isFinite(samples[i].y) || !defined[i]) { i++; continue; }
        let j = i;
        while (j < samples.length && defined[j] &&
            !Number.isFinite(samples[j].y)) j++;
        const left = i > 0 ? samples[i - 1] : null;
        const right = j < samples.length ? samples[j] : null;
        if (left && right && Number.isFinite(left.y) &&
            Number.isFinite(right.y)) {
            criticals.push({
                x: (samples[i].x + samples[j - 1].x) / 2, y: null,
                kind: "discontinuity",
                leftDefined: true, rightDefined: true
            });
        }
        i = j;
    }

    // Poles between finite samples: huge sign flip (tan), or a
    // huge narrow spike (1/(x-a)^2 sampled near its pole).
    for (let i = 1; i < samples.length; i++) {
        const a = samples[i - 1], b = samples[i];
        if (!Number.isFinite(a.y) || !Number.isFinite(b.y)) continue;
        if (Math.sign(a.y) !== Math.sign(b.y) && a.y !== 0 && b.y !== 0) {
            const jump = Math.abs(a.y) + Math.abs(b.y);
            const hugeFlip = Math.min(Math.abs(a.y), Math.abs(b.y)) >
                    Math.max(10, typical * 5) &&
                jump > Math.max(50, typical * 20);
            // Moderate flip in a coarse tail step (tan pole between
            // samples 20 and 20.5): bisect on sign — near a pole
            // or jump the values stay large as the bracket shrinks,
            // near a root they shrink toward 0.
            let probedX = null;
            if (!hugeFlip && hasEvaluate &&
                jump > Math.max(1.5, typical * 3) &&
                Math.min(Math.abs(a.y), Math.abs(b.y)) >
                    Math.max(0.5, typical * 0.5)) {
                let lo = a.x, hi = b.x, loY = a.y, hiY = b.y;
                const loSign = Math.sign(a.y);
                for (let k = 0; k < 50; k++) {
                    const mid = (lo + hi) / 2;
                    if (mid === lo || mid === hi) break;
                    const y = raw(mid);
                    if (!Number.isFinite(y)) { probedX = mid; break; }
                    if (Math.sign(y) === loSign) { lo = mid; loY = y; }
                    else { hi = mid; hiY = y; }
                }
                if (probedX === null &&
                    Math.min(Math.abs(loY), Math.abs(hiY)) >
                        0.5 * Math.min(Math.abs(a.y), Math.abs(b.y))) {
                    probedX = (lo + hi) / 2;
                }
            }
            if (hugeFlip || probedX !== null) {
                criticals.push({
                    x: hugeFlip ? locatePoleBySign(a, b) : probedX,
                    y: null, kind: "discontinuity",
                    leftDefined: true, rightDefined: true
                });
            }
        }
    }
    const spikeIndexes = new Set();
    for (let i = 1; i < samples.length - 1; i++) {
        const p = samples[i], l = samples[i - 1], r = samples[i + 1];
        if (![p, l, r].every(q => Number.isFinite(q.y))) continue;
        if (Math.abs(p.y) > Math.max(2e4, typical * 1e4) &&
            Math.abs(p.y) > 50 * Math.max(Math.abs(l.y), Math.abs(r.y), 1)) {
            spikeIndexes.add(i);
            criticals.push({
                x: p.x, y: null, kind: "discontinuity",
                leftDefined: true, rightDefined: true
            });
        }
    }

    // Extrema from finite sample triples.
    const extremumCandidates = [];
    for (let i = 1; i < samples.length - 1; i++) {
        if (spikeIndexes.has(i)) continue;
        const l = samples[i - 1], p = samples[i], r = samples[i + 1];
        if (![l, p, r].every(q => Number.isFinite(q.y))) continue;
        // Strict on both sides (plateau equality allowed on one):
        // a monotone tail whose steps underflow to ~0 must not
        // read as a string of extrema.
        const eps = Math.abs(p.y) * 1e-13;
        // Significance is local: a global scale would hide the
        // minimum of x^4 (neighbour diff 1e-8) behind tail values.
        const sig = Math.max(Math.abs(p.y) * 1e-12, typical * 1e-15);
        const dL = p.y - l.y, dR = p.y - r.y;
        let kind = null;
        if (dL >= -eps && dR >= -eps && Math.max(dL, dR) > sig &&
            Math.min(dL, dR) > -sig) kind = "max";
        else if (dL <= eps && dR <= eps &&
            Math.max(-dL, -dR) > sig &&
            Math.min(-dL, -dR) > -sig) kind = "min";
        if (kind) {
            extremumCandidates.push({
                x: p.x, y: p.y, kind, lo: l.x, hi: r.x,
                leftDefined: true, rightDefined: true
            });
        }
    }
    // Dedupe plateau neighbours, then refine only the candidates
    // that can survive the cap (closest to 0).
    extremumCandidates.sort((a, b) => a.x - b.x);
    const dedupedExtrema = [];
    for (const candidate of extremumCandidates) {
        const last = dedupedExtrema[dedupedExtrema.length - 1];
        if (last && candidate.kind === last.kind &&
            candidate.x - last.x <= Math.max(0.02, Math.abs(candidate.x) * 1e-9)) {
            if ((candidate.kind === "max" && candidate.y > last.y) ||
                (candidate.kind === "min" && candidate.y < last.y)) {
                dedupedExtrema[dedupedExtrema.length - 1] = candidate;
            }
            continue;
        }
        dedupedExtrema.push(candidate);
    }
    if (dedupedExtrema.length > 15) truncated = true;
    const extremaToRefine = [...dedupedExtrema]
        .sort((a, b) => Math.abs(a.x) - Math.abs(b.x)).slice(0, 40);
    for (const candidate of extremaToRefine) {
        if (criticals.some(c => c.x > candidate.lo && c.x < candidate.hi)) {
            continue;
        }
        const refined = goldenExtremum(candidate.lo, candidate.hi, candidate.kind);
        if (refined &&
            Math.abs(refined.y) > Math.max(1e6, Math.abs(candidate.y) * 100 + 100)) {
            continue; // refinement ran toward a pole, not an extremum
        }
        if (refined) {
            candidate.x = refined.x;
            candidate.y = refined.y;
        }
        criticals.push(candidate);
    }
    if (dedupedExtrema.length > extremaToRefine.length) truncated = true;

    // Merge close criticals: discontinuity/domain beats extremum.
    criticals.sort((a, b) => a.x - b.x);
    const rank = kind => kind === "discontinuity" ? 3
        : kind === "domain" ? 2 : 1;
    const merged = [];
    for (const critical of criticals) {
        const last = merged[merged.length - 1];
        const closeTol = Math.max(0.015, Math.abs(critical.x) * 1e-9);
        if (last && critical.x - last.x <= closeTol) {
            if (rank(critical.kind) > rank(last.kind)) {
                merged[merged.length - 1] = critical;
            }
            continue;
        }
        merged.push(critical);
    }

    // --- Endpoints ------------------------------------------------
    // Leftmost/rightmost defined extent: -/+infinity when f is
    // defined at the far sample edge, else the outer domain
    // boundary (ln: 0, sqrt: 0, sqrt(4-x^2): -2 and 2).
    let leftNode, rightNode;
    const interior = [];
    for (const critical of merged) {
        if (critical.edge === "left" && !leftNode) leftNode = critical;
        else if (critical.edge === "right" && !rightNode) rightNode = critical;
        else interior.push(critical);
    }
    if (!leftNode) {
        leftNode = { x: -Infinity, y: null, kind: "endpoint",
            leftDefined: false, rightDefined: true };
    }
    if (!rightNode) {
        rightNode = { x: Infinity, y: null, kind: "endpoint",
            leftDefined: true, rightDefined: false };
    }
    // Snap boundary abscissae that bisection left a hair off a
    // nice value (sqrt boundary at -1e-24 is 0).
    const snapX = x => {
        if (!Number.isFinite(x)) return x;
        if (Math.abs(x) <= 1e-9) return 0;
        const tol = 1e-9 * Math.max(1, Math.abs(x));
        for (let q = 1; q <= 12; q++) {
            const p = Math.round(x * q);
            if (Math.abs(x - p / q) <= tol) return p / q;
        }
        const ratio = x / Math.PI;
        for (let q = 1; q <= 12; q++) {
            const p = Math.round(ratio * q);
            if (p && Math.abs(x - p / q * Math.PI) <= tol) {
                return p / q * Math.PI;
            }
        }
        return x;
    };
    for (const node of merged) {
        if (node.kind === "domain" || node.kind === "discontinuity") {
            node.x = snapX(node.x);
        }
    }
    // A finite outer boundary where f is actually defined (and
    // continuous from the defined side) is a plain endpoint
    // value, no double bar: sqrt(0) = 0, but ln(0) stays a bar.
    for (const node of [leftNode, rightNode]) {
        if (node.kind === "domain" && hasEvaluate) {
            const y = raw(node.x);
            if (!Number.isFinite(y)) continue;
            const direction = node.rightDefined ? 1 : -1;
            const scale = Math.max(1, Math.abs(node.x));
            const probes = [];
            for (let k = 0; k < 7; k++) {
                probes.push(raw(node.x + direction * scale * 1e-2 / 10 ** k));
            }
            const limit = classifyVariationLimit(probes);
            if (limit.label && limit.label !== "+∞" &&
                limit.label !== "−∞" && limit.label !== "—") {
                node.kind = "endpoint";
                node.y = y;
            }
        }
    }

    // Cap interior points: keep the 15 closest to 0.
    let keptInterior = interior;
    if (interior.length > 15) {
        truncated = true;
        keptInterior = [...interior]
            .sort((a, b) => Math.abs(a.x) - Math.abs(b.x))
            .slice(0, 15).sort((a, b) => a.x - b.x);
    }
    const nodes = [leftNode, ...keptInterior, rightNode];

    // --- Derivative sign per interval -----------------------------
    const derivativeAt = (x, maxH) => {
        const y = raw(x);
        if (!Number.isFinite(y)) return NaN;
        let h = 1e-6 * Math.max(1, Math.abs(x));
        if (maxH) h = Math.min(h, maxH);
        const yPlus = raw(x + h), yMinus = raw(x - h);
        if (Number.isFinite(yPlus) && Number.isFinite(yMinus)) {
            return (yPlus - yMinus) / (2 * h);
        }
        if (Number.isFinite(yPlus)) return (yPlus - y) / h;
        if (Number.isFinite(yMinus)) return (y - yMinus) / h;
        return NaN;
    };
    const intervalSign = (nodeA, nodeB) => {
        const a = nodeA.x, b = nodeB.x;
        if (hasEvaluate) {
            let probes;
            if (Number.isFinite(a) && Number.isFinite(b)) {
                const w = b - a;
                probes = [0.2, 0.35, 0.5, 0.65, 0.8].map(f => a + w * f);
                if (a < 0 && b > 0) probes.push(0);
            } else if (!Number.isFinite(a) && Number.isFinite(b)) {
                const scale = Math.max(1, Math.abs(b) * 0.01);
                probes = [0.25, 1, 4, 16, 64, 256, 4096, 65536]
                    .map(d => b - d * scale);
            } else if (Number.isFinite(a) && !Number.isFinite(b)) {
                const scale = Math.max(1, Math.abs(a) * 0.01);
                probes = [0.25, 1, 4, 16, 64, 256, 4096, 65536]
                    .map(d => a + d * scale);
            } else {
                probes = [-100, -10, -1, 0, 1, 10, 100];
            }
            const width = Number.isFinite(a) && Number.isFinite(b)
                ? b - a : null;
            const signs = [];
            const values = [];
            for (const x of probes) {
                const y = raw(x);
                if (Number.isFinite(y)) values.push(y);
                const dy = derivativeAt(x, width ? width / 100 : null);
                if (Number.isFinite(dy) && dy !== 0) signs.push(Math.sign(dy));
                else if (!Number.isFinite(dy) && dy !== 0 &&
                    !Number.isNaN(dy)) signs.push(Math.sign(dy));
            }
            if (!values.length && !signs.length) return null;
            if (!signs.length) return 0;
            const primary = Number.isFinite(a) && Number.isFinite(b)
                ? signs[Math.floor(signs.length / 2)] : signs[0];
            if (signs.some(s => s !== primary)) truncated = true;
            const range = values.length
                ? Math.max(...values) - Math.min(...values) : 0;
            const scale = values.length
                ? Math.max(...values.map(Math.abs)) : 0;
            if (range === 0 || range <= 1e-9 * scale) return 0;
            return primary;
        }
        // Server samples: median sampled derivative inside.
        const inside = samples.filter(p =>
            p.x > a && p.x < b && Number.isFinite(p.y));
        if (!inside.length) return null;
        const derivatives = inside
            .map(p => p.dy).filter(dy => dy !== null && Number.isFinite(dy) && dy !== 0)
            .sort((x, y) => x - y);
        const values = inside.map(p => p.y);
        const range = Math.max(...values) - Math.min(...values);
        const scale = Math.max(...values.map(Math.abs));
        if (range === 0 || range <= 1e-9 * scale) return 0;
        if (derivatives.length) {
            return Math.sign(derivatives[Math.floor(derivatives.length / 2)]);
        }
        const diff = values[values.length - 1] - values[0];
        return diff === 0 ? 0 : Math.sign(diff);
    };
    const intervals = [];
    for (let i = 0; i < nodes.length - 1; i++) {
        intervals.push({ sign: intervalSign(nodes[i], nodes[i + 1]) });
    }

    // --- Limits ---------------------------------------------------
    const boundaryLimit = (node, direction, neighbour) => {
        if (hasEvaluate) {
            const scale = Math.max(1, Math.abs(node.x));
            let start = scale * 1e-2;
            if (neighbour && Number.isFinite(neighbour.x)) {
                start = Math.min(start, Math.abs(neighbour.x - node.x) / 3);
            }
            const values = [];
            for (let k = 0; k < 7; k++) {
                values.push(raw(node.x + direction * start / 10 ** k));
            }
            return classifyVariationLimit(values);
        }
        const side = samples.filter(p =>
            direction > 0 ? p.x > node.x : p.x < node.x)
            .filter(p => isDefined(p.y));
        const nearest = (direction > 0 ? side.slice(0, 6)
            : side.slice(-6)).map(p => p.y);
        return classifyVariationLimit(
            direction > 0 ? nearest.reverse() : nearest);
    };
    const infinityLimit = direction => {
        if (hasEvaluate) {
            const values = [];
            for (let k = 2; k <= 10; k++) {
                values.push(raw(direction * 10 ** k));
            }
            return classifyVariationLimit(values);
        }
        const thresholds = [20, 200, 2000, 20000, 200000, 2000000];
        const values = [];
        for (const threshold of thresholds) {
            const side = samples.filter(p =>
                direction > 0 ? p.x >= threshold : p.x <= -threshold)
                .filter(p => isDefined(p.y));
            if (side.length) {
                values.push(direction > 0 ? side[0].y : side[side.length - 1].y);
            }
        }
        return classifyVariationLimit(values);
    };

    // --- Labels and placement --------------------------------------
    nodes.forEach((node, index) => {
        const leftSign = index > 0 ? intervals[index - 1].sign : null;
        const rightSign = index < intervals.length
            ? intervals[index].sign : null;
        node.xLabel = node.x === -Infinity ? "−∞"
            : node.x === Infinity ? "+∞"
            : formatVariationNumber(node.x,
                Math.max(6e-4, Math.abs(node.x) * 1e-9));
        node.undefined = node.kind === "discontinuity" ||
            node.kind === "domain";
        node.leftLabel = null;
        node.rightLabel = null;
        node.yLabel = null;
        const posFor = (label, isLeft) => {
            if (label === "+∞") return "top";
            if (label === "−∞") return "bottom";
            if (label === "—" || label === null) return "middle";
            const sign = isLeft ? leftSign : rightSign;
            if (sign > 0) return isLeft ? "top" : "bottom";
            if (sign < 0) return isLeft ? "bottom" : "top";
            return "middle";
        };
        if (node.kind === "discontinuity" || node.kind === "domain") {
            if (node.leftDefined) {
                node.leftLabel = boundaryLimit(
                    node, -1, nodes[index - 1]).label;
            }
            if (node.rightDefined) {
                node.rightLabel = boundaryLimit(
                    node, 1, nodes[index + 1]).label;
            }
            if (node.kind === "domain" && hasEvaluate) {
                const boundaryY = raw(node.x);
                if (Number.isFinite(boundaryY)) {
                    const plain = formatVariationNumber(boundaryY,
                        Math.max(6e-4, Math.abs(boundaryY) * 1e-9));
                    if (node.leftLabel && node.leftLabel !== "+∞" &&
                        node.leftLabel !== "−∞") node.leftLabel = plain;
                    if (node.rightLabel && node.rightLabel !== "+∞" &&
                        node.rightLabel !== "−∞") node.rightLabel = plain;
                }
            }
            node.leftPos = posFor(node.leftLabel, true);
            node.rightPos = posFor(node.rightLabel, false);
            node.pos = "middle";
            return;
        }
        if (node.kind === "min" || node.kind === "max") {
            node.yLabel = formatVariationNumber(node.y,
                Math.max(6e-4, Math.abs(node.y) * 1e-9));
            node.pos = node.kind === "min" ? "bottom" : "top";
            return;
        }
        // Endpoint: infinite (limit) or finite defined value.
        if (!Number.isFinite(node.x)) {
            const limit = infinityLimit(node.x > 0 ? 1 : -1);
            node.yLabel = limit.label;
            node.pos = posFor(node.yLabel, index !== 0);
            if (limit.noLimit) node.pos = "middle";
            return;
        }
        node.yLabel = formatVariationNumber(node.y,
            Math.max(6e-4, Math.abs(node.y) * 1e-9));
        node.pos = posFor(node.yLabel, index !== 0);
    });

    return { nodes, intervals, truncated, realDomain: true };
}
// VARIATION END

function getInflectionPoints(secondDerivativePoints, functionPoints) {
    if (!Array.isArray(secondDerivativePoints) || !Array.isArray(functionPoints)) return [];
    const points = [];
    const length = Math.min(secondDerivativePoints.length, functionPoints.length);
    const tolerance = 1e-6;
    const typicalSecond = getMedianMagnitude(secondDerivativePoints);
    const typicalFunction = getMedianMagnitude(functionPoints);
    const addInterpolated = (index, ratio) => {
        const secondLeft = secondDerivativePoints[index - 1];
        const secondRight = secondDerivativePoints[index];
        const functionLeft = functionPoints[index - 1];
        const functionRight = functionPoints[index];
        if (!functionLeft || !functionRight ||
            !Number.isFinite(functionLeft.y) || !Number.isFinite(functionRight.y)) return;
        points.push({
            x: secondLeft.x + (secondRight.x - secondLeft.x) * ratio,
            y: functionLeft.y + (functionRight.y - functionLeft.y) * ratio
        });
    };

    for (let i = 1; i < length; i++) {
        const left = secondDerivativePoints[i - 1];
        const right = secondDerivativePoints[i];
        if (!left || !right || !Number.isFinite(left.x) || !Number.isFinite(right.x) ||
            !Number.isFinite(left.y) || !Number.isFinite(right.y)) continue;
        const leftSign = Math.abs(left.y) <= tolerance ? 0 : Math.sign(left.y);
        const rightSign = Math.abs(right.y) <= tolerance ? 0 : Math.sign(right.y);
        if (leftSign * rightSign < 0) {
            // Reject sign flips across a vertical asymptote (1/x):
            // magnitudes jump by far more than the typical value.
            const functionLeft = functionPoints[i - 1];
            const functionRight = functionPoints[i];
            const asymptote =
                (typicalSecond > tolerance &&
                 Math.abs(left.y) + Math.abs(right.y) > typicalSecond * 30) ||
                (typicalFunction > 0 && functionLeft && functionRight &&
                 Number.isFinite(functionLeft.y) &&
                 Number.isFinite(functionRight.y) &&
                 Math.abs(functionLeft.y) + Math.abs(functionRight.y) >
                     typicalFunction * 30 &&
                 Math.sign(functionLeft.y) !== Math.sign(functionRight.y));
            if (!asymptote) {
                addInterpolated(i, -left.y / (right.y - left.y));
            }
        } else if (rightSign === 0 && i + 1 < length) {
            const next = secondDerivativePoints[i + 1];
            if (next && Number.isFinite(next.y) &&
                leftSign * (Math.abs(next.y) <= tolerance ? 0 : Math.sign(next.y)) < 0) {
                const functionPoint = functionPoints[i];
                if (functionPoint && Number.isFinite(functionPoint.y)) {
                    points.push({ x: right.x, y: functionPoint.y });
                }
            }
        }
    }
    return points.filter(point => Number.isFinite(point.x) && Number.isFinite(point.y));
}

function getZeroCrossings(points, getDifference, interpolateY = () => 0) {
    if (!Array.isArray(points)) return [];
    const crossings = [];
    const typicalMagnitude = getMedianMagnitude(
        points,
        point => point ? getDifference(point) : NaN
    );
    // Scale the zero tolerance so tiny functions (e.g. 1e-7) do not
    // report false roots everywhere.
    const tolerance = typicalMagnitude > 0
        ? Math.min(1e-6, typicalMagnitude * 1e-3)
        : 1e-6;
    let previous = null;
    let inZeroRun = false;

    for (const point of points) {
        const difference = point && Number.isFinite(point.x)
            ? getDifference(point)
            : NaN;
        if (!Number.isFinite(difference)) {
            previous = null;
            inZeroRun = false;
            continue;
        }

        if (Math.abs(difference) <= tolerance) {
            if (!inZeroRun) {
                const y = interpolateY(point, point, 0);
                if (Number.isFinite(y)) crossings.push({ x: point.x, y });
            }
            inZeroRun = true;
            previous = { point, difference };
            continue;
        }

        const isLargeSignJump = previous && typicalMagnitude > tolerance &&
            Math.sign(previous.difference) !== Math.sign(difference) &&
            Math.abs(previous.difference) + Math.abs(difference) > typicalMagnitude * 30;
        if (previous && !inZeroRun && !isLargeSignJump &&
            Math.sign(previous.difference) !== Math.sign(difference)) {
            const ratio = -previous.difference / (difference - previous.difference);
            const x = previous.point.x + (point.x - previous.point.x) * ratio;
            const y = interpolateY(previous.point, point, ratio);
            if (Number.isFinite(x) && Number.isFinite(y)) crossings.push({ x, y });
        }
        previous = { point, difference };
        inZeroRun = false;
    }

    return crossings;
}

function getYIntercept(points) {
    if (!Array.isArray(points) || !points.length) return null;
    const typicalMagnitude = getMedianMagnitude(points);
    let previous = null;

    for (const point of points) {
        if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) {
            previous = null;
            continue;
        }
        if (Math.abs(point.x) <= 1e-9) {
            if (typicalMagnitude > 1e-6 &&
                Math.abs(point.y) > typicalMagnitude * 30) return null;
            return { x: 0, y: point.y };
        }
        if (previous && previous.x < 0 && point.x > 0) {
            if (previous.y * point.y < 0 && typicalMagnitude > 1e-6 &&
                Math.abs(previous.y) + Math.abs(point.y) > typicalMagnitude * 30) {
                return null;
            }
            const ratio = -previous.x / (point.x - previous.x);
            return {
                x: 0,
                y: previous.y + (point.y - previous.y) * ratio
            };
        }
        previous = point;
    }
    return null;
}

function getFunctionIntersections(functionPoints, secondFunctionPoints) {
    if (!Array.isArray(functionPoints) || !Array.isArray(secondFunctionPoints)) return [];
    const length = Math.min(functionPoints.length, secondFunctionPoints.length);
    const pairedPoints = [];
    for (let index = 0; index < length; index++) {
        const functionPoint = functionPoints[index];
        const secondFunctionPoint = secondFunctionPoints[index];
        if (!functionPoint || !secondFunctionPoint ||
            !Number.isFinite(functionPoint.x) || !Number.isFinite(functionPoint.y) ||
            !Number.isFinite(secondFunctionPoint.x) || !Number.isFinite(secondFunctionPoint.y) ||
            Math.abs(functionPoint.x - secondFunctionPoint.x) > 1e-8) {
            pairedPoints.push(null);
            continue;
        }
        pairedPoints.push({
            x: functionPoint.x,
            y: functionPoint.y,
            difference: functionPoint.y - secondFunctionPoint.y
        });
    }

    return getZeroCrossings(
        pairedPoints,
        point => point.difference,
        (left, right, ratio) => left.y + (right.y - left.y) * ratio
    );
}

function drawKeyPointMarkers(roots, intersections, intercept, toX, toY, xAxisY, plotWidth, plotHeight) {
    const markers = [
        ...roots.map(point => ({ ...point, type: "root" })),
        ...intersections.map(point => ({ ...point, type: "intersection" }))
    ];
    if (intercept && !roots.some(point => Math.abs(point.x) <= 1e-6)) {
        markers.push({ ...intercept, type: "intercept" });
    }
    if (!markers.length) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    markers.forEach(point => {
        if (!Number.isFinite(point.x) || !Number.isFinite(point.y) ||
            point.x < view.xmin || point.x > view.xmax) return;
        const radius = point.type === "intersection" ? 5 : 4.5;
        const px = Math.max(
            plotBounds.left + radius,
            Math.min(toX(point.x), plotBounds.left + plotWidth - radius)
        );
        const rawY = point.type === "root" ? xAxisY : toY(point.y);
        const py = Math.max(
            plotBounds.top + radius,
            Math.min(rawY, plotBounds.top + plotHeight - radius)
        );
        if (!Number.isFinite(px) || !Number.isFinite(py)) return;

        ctx.beginPath();
        if (point.type === "root") {
            ctx.fillStyle = canvasPalette.green;
            ctx.strokeStyle = canvasPalette.text;
            ctx.lineWidth = 1.5;
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (point.type === "intercept") {
            ctx.fillStyle = canvasPalette.orange;
            ctx.strokeStyle = canvasPalette.text;
            ctx.lineWidth = 1.5;
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else {
            ctx.fillStyle = canvasPalette.canvas;
            ctx.strokeStyle = canvasPalette.blue;
            ctx.lineWidth = 2;
            ctx.arc(px, py, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    });
    ctx.restore();
}

function drawTangentLine(x0, y0, slope, toX, toY, plotWidth, plotHeight) {
    if (![x0, y0, slope].every(Number.isFinite)) return;
    const leftY = slope * (view.xmin - x0) + y0;
    const rightY = slope * (view.xmax - x0) + y0;
    if (!Number.isFinite(leftY) || !Number.isFinite(rightY)) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    ctx.strokeStyle = canvasPalette.blue;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(toX(view.xmin), toY(leftY));
    ctx.lineTo(toX(view.xmax), toY(rightY));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = canvasPalette.blue;
    ctx.beginPath();
    ctx.arc(toX(x0), toY(y0), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawInflectionPoints(points, toX, toY, plotWidth, plotHeight) {
    if (!Array.isArray(points) || !points.length) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    points.forEach(point => {
        const px = toX(point.x);
        const py = toY(point.y);
        if (!Number.isFinite(px) || !Number.isFinite(py)) return;
        ctx.fillStyle = canvasPalette.canvas;
        ctx.strokeStyle = canvasPalette.orange;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    });
    ctx.restore();
}

function drawMinorGrid(min, max, majorStep, toPixel, horizontal, plotWidth, plotHeight, divisions = 5) {
    if (!divisions || divisions < 2) return;
    const minorStep = majorStep / divisions;
    if (!Number.isFinite(minorStep) || minorStep <= 0) return;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    const firstMinor = Math.ceil(min / minorStep);
    const minorCount = Math.min(1000,
        Math.floor((max - firstMinor * minorStep) / minorStep) + 1);
    for (let minorIndex = 0; minorIndex < minorCount; minorIndex++) {
        const value = (firstMinor + minorIndex) * minorStep;
        if (value >= max) break;
        if (Math.abs(value / majorStep - Math.round(value / majorStep)) < 1e-7) continue;
        const pixel = toPixel(value);
        if (horizontal) {
            ctx.moveTo(plotBounds.left, pixel);
            ctx.lineTo(plotBounds.left + plotWidth, pixel);
        } else {
            ctx.moveTo(pixel, plotBounds.top);
            ctx.lineTo(pixel, plotBounds.top + plotHeight);
        }
    }
    ctx.stroke();
}

function drawAreaBetween(fPoints, gPoints, xmin, xmax, toX, toY, plotWidth, plotHeight) {
    const minX = Math.max(Math.min(xmin, xmax), view.xmin);
    const maxX = Math.min(Math.max(xmin, xmax), view.xmax);
    if (!(maxX > minX)) return;
    const length = Math.min(fPoints.length, gPoints.length);
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    ctx.fillStyle = "rgba(124, 58, 237, 0.14)";
    let segment = [];
    const fillSegment = () => {
        if (segment.length >= 2) {
            ctx.beginPath();
            ctx.moveTo(toX(segment[0].x), toY(segment[0].fy));
            for (const point of segment) ctx.lineTo(toX(point.x), toY(point.fy));
            for (let i = segment.length - 1; i >= 0; i--) {
                ctx.lineTo(toX(segment[i].x), toY(segment[i].gy));
            }
            ctx.closePath();
            ctx.fill();
        }
        segment = [];
    };
    for (let i = 0; i < length; i++) {
        const f = fPoints[i];
        const g = gPoints[i];
        if (!analysisValidPoint(f) || !analysisValidPoint(g) ||
            Math.abs(f.x - g.x) > 1e-8) {
            fillSegment();
            continue;
        }
        if (f.x < minX) continue;
        if (f.x > maxX) break;
        segment.push({ x: f.x, fy: f.y, gy: g.y });
    }
    fillSegment();
    ctx.restore();
}

function drawExtremaMarkers(extrema, toX, toY, plotWidth, plotHeight) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    for (const point of extrema) {
        const px = toX(point.x);
        const py = toY(point.y);
        if (!Number.isFinite(px) || !Number.isFinite(py)) continue;
        ctx.beginPath();
        ctx.moveTo(px, py - 6);
        ctx.lineTo(px + 6, py);
        ctx.lineTo(px, py + 6);
        ctx.lineTo(px - 6, py);
        ctx.closePath();
        ctx.fillStyle = point.kind === "max"
            ? canvasPalette.pink : canvasPalette.purple;
        ctx.strokeStyle = canvasPalette.canvas;
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
    }
    ctx.restore();
}

// Coordinate labels with simple overlap avoidance; capped so dense
// functions (sin over a wide view) stay readable.
function drawAnalysisLabels(items, toX, toY, xAxisY, plotWidth, plotHeight, avoidRects = []) {
    if (!items.length) return;
    const colors = {
        root: canvasPalette.green,
        intersection: canvasPalette.blue,
        min: canvasPalette.purple,
        max: canvasPalette.pink
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    const dense = items.length > 10 || plotWidth < 640;
    ctx.font = `600 ${dense ? 10 : 11}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textBaseline = "middle";
    // Tick-label pills are placed first: callouts flip side, nudge
    // sideways, or are skipped rather than covering a tick label.
    const placed = [...avoidRects];
    const cap = analysisLabelCap(items.length, plotWidth);
    let drawn = 0;
    let rootIndex = 0;
    for (const point of items) {
        if (drawn >= cap) break;
        if (!Number.isFinite(point.x) || !Number.isFinite(point.y) ||
            point.x < view.xmin || point.x > view.xmax) continue;
        // The origin callout only collides with the "0" tick label;
        // the analysis chips still list it.
        if (Math.abs(point.x) < 1e-9 && Math.abs(point.y) < 1e-9) continue;
        const label = point.type === "root"
            ? `(${formatNumber(point.x, 2)}, 0)`
            : `(${formatNumber(point.x, 2)}, ${formatNumber(point.y, 2)})`;
        const width = ctx.measureText(label).width + 10;
        const height = dense ? 16 : 18;
        const px = toX(point.x);
        const py = point.type === "root" ? xAxisY : toY(point.y);
        // Offset away from the curve: maxima label above the peak,
        // minima below the trough, roots alternate sides.
        const preferAbove = point.type === "max" ||
            point.type === "intersection" ||
            (point.type === "root" && rootIndex++ % 2 === 0);
        const clampX = x => Math.max(plotBounds.left + 5,
            Math.min(x, plotBounds.left + plotWidth - width - 5));
        const clampY = y => Math.max(plotBounds.top + 5,
            Math.min(y, plotBounds.top + plotHeight - height - 5));
        const candidates = [];
        for (const above of [preferAbove, !preferAbove]) {
            for (const dx of [0, -width / 2 - 6, width / 2 + 6,
                              -width - 10, width + 10]) {
                candidates.push({
                    x: clampX(px - width / 2 + dx),
                    y: clampY(above ? py - height - 12 : py + 12)
                });
            }
        }
        const spot = chooseLabelSpot(candidates, width, height, placed);
        if (!spot) continue;
        const { x: lx, y: ly } = spot;
        placed.push({ x: lx, y: ly, w: width, h: height });
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
            ctx.roundRect(lx, ly, width, height, 9);
        } else {
            ctx.rect(lx, ly, width, height);
        }
        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
        ctx.fill();
        ctx.strokeStyle = colors[point.type] || canvasPalette.muted;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = canvasPalette.text;
        ctx.textAlign = "center";
        ctx.fillText(label, lx + width / 2, ly + height / 2 + 0.5);
        drawn++;
    }
    ctx.restore();
}

let lastAnalysisSummaryKey = "";
function updateAnalysisSummary({ roots, extrema, intersections, areaBetween }) {
    const coord = point =>
        `(${formatNumber(point.x, 3)}, ${formatNumber(point.y, 3)})`;
    const cap = (list, format) => list.length > 8
        ? `${list.slice(0, 8).map(format).join("  ")}  … (+${list.length - 8})`
        : list.map(format).join("  ");
    const chips = [];
    if (roots && roots.length) {
        chips.push([t("rootsLabel"), cap(roots, p => `x = ${formatNumber(p.x, 3)}`)]);
    }
    if (extrema && extrema.length) {
        chips.push([t("extremaLabel"), cap(extrema,
            p => `${t(p.kind === "max" ? "localMax" : "localMin")} ${coord(p)}`)]);
    }
    if (intersections && intersections.length) {
        chips.push([t("intersectionsLabel"), cap(intersections, coord)]);
    }
    if (areaBetween !== null && areaBetween !== undefined) {
        chips.push([t("areaLabel"), formatNumber(areaBetween, 4)]);
    }
    const key = JSON.stringify(chips);
    if (key === lastAnalysisSummaryKey) return;
    lastAnalysisSummaryKey = key;
    analysisSummary.replaceChildren();
    for (const [label, value] of chips) {
        const chip = document.createElement("span");
        chip.className = "analysis-chip";
        const labelEl = document.createElement("span");
        labelEl.className = "result-label";
        labelEl.textContent = label;
        const valueEl = document.createElement("strong");
        valueEl.textContent = value;
        chip.append(labelEl, valueEl);
        analysisSummary.appendChild(chip);
    }
    analysisSummary.hidden = chips.length === 0;
    updateResultBarVisibility();
}

function drawIntegralArea(points, xmin, xmax, baselineY, toX, toY, plotWidth, plotHeight, fillColor) {
    if (!Array.isArray(points) || !Number.isFinite(xmin) || !Number.isFinite(xmax) ||
        !Number.isFinite(baselineY) || typeof toX !== "function" ||
        typeof toY !== "function" || !Number.isFinite(plotWidth) ||
        !Number.isFinite(plotHeight) || plotWidth <= 0 || plotHeight <= 0) return;
    const minX = Math.max(Math.min(xmin, xmax), view.xmin);
    const maxX = Math.min(Math.max(xmin, xmax), view.xmax);
    if (!Number.isFinite(minX) || !Number.isFinite(maxX) || maxX <= minX) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    ctx.fillStyle = fillColor;

    let segment = [];
    const fillSegment = () => {
        if (segment.length >= 2) {
            ctx.beginPath();
            ctx.moveTo(toX(segment[0].x), baselineY);
            for (const point of segment) ctx.lineTo(toX(point.x), toY(point.y));
            const lastPoint = segment[segment.length - 1];
            ctx.lineTo(toX(lastPoint.x), baselineY);
            ctx.closePath();
            ctx.fill();
        }
        segment = [];
    };

    for (const point of points) {
        if (!point || !Number.isFinite(point.x) || point.y === null ||
            !Number.isFinite(point.y) || Math.abs(point.y) > 1e6) {
            fillSegment();
            continue;
        }
        if (point.x < minX) continue;
        if (point.x > maxX) break;
        segment.push(point);
    }
    fillSegment();
    ctx.restore();
}

function drawIntegralBoundaries(xmin, xmax, toX, plotTop, plotBottom, color) {
    if (!Number.isFinite(xmin) || !Number.isFinite(xmax) ||
        !Number.isFinite(plotTop) || !Number.isFinite(plotBottom) ||
        typeof toX !== "function") return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    for (const value of [xmin, xmax]) {
        if (value < view.xmin || value > view.xmax) continue;
        const x = toX(value);
        ctx.moveTo(x, plotTop);
        ctx.lineTo(x, plotBottom);
    }
    ctx.stroke();
    ctx.restore();
}

function drawSeries(points, color, lineWidth, dashed = false) {
    if (!Array.isArray(points)) return;
    const width = canvasSize.width - plotBounds.left - plotBounds.right;
    const height = canvasSize.height - plotBounds.top - plotBounds.bottom;
    const xmin = view.xmin;
    const xmax = view.xmax;
    const ymin = drawGraph.ymin;
    const ymax = drawGraph.ymax;
    const typicalMagnitude = getMedianMagnitude(points);
    const toX = x => plotBounds.left + ((x - xmin) / (xmax - xmin)) * width;
    const toY = y => plotBounds.top + height - ((y - ymin) / (ymax - ymin)) * height;

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top,
        width * Math.max(0, Math.min(1, curveRevealProgress)), height);
    ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.setLineDash(Array.isArray(dashed) ? dashed : dashed ? [8, 6] : []);
    ctx.beginPath();
    let drawing = false;
    let previousY = null;
    let previousValue = null;

    for (const point of points) {
        if (!point || !Number.isFinite(point.x) || point.y === null ||
            !Number.isFinite(point.y) || Math.abs(point.y) > 1e6) {
            drawing = false;
            previousValue = null;
            continue;
        }
        const px = toX(point.x);
        const py = toY(point.y);
        const largeSignJump = drawing && typicalMagnitude > 1e-6 &&
            Math.sign(previousValue) !== Math.sign(point.y) &&
            Math.abs(previousValue) + Math.abs(point.y) > typicalMagnitude * 30;
        if (drawing && (Math.abs(py - previousY) > height * 0.6 || largeSignJump)) {
            drawing = false;
        }
        if (!drawing) {
            ctx.moveTo(px, py);
            drawing = true;
        } else {
            ctx.lineTo(px, py);
        }
        previousY = py;
        previousValue = point.y;
    }
    ctx.stroke();
    ctx.restore();
}


// Tick density/font by canvas width: desktop ~72px, mobile ~60px
// between major ticks, 11px labels on narrow screens.
function graphTickLayout(canvasWidth) {
    const mobile = canvasWidth < 640;
    return {
        mobile,
        fontSize: mobile ? 11 : 12,
        xSpacing: mobile ? 60 : 72,
        ySpacing: mobile ? 58 : 68
    };
}

function drawGridAndAxes({ xTicks, yTicks, xmin, xmax, ymin, ymax,
    toX, toY, xAxisY, yAxisX, plotWidth, plotHeight, canvasWidth }) {
    if (showGrid) {
        const xMajorPx = xTicks.step > 0
            ? plotWidth * xTicks.step / (xmax - xmin) : 0;
        const yMajorPx = yTicks.step > 0
            ? plotHeight * yTicks.step / (ymax - ymin) : 0;
        ctx.strokeStyle = canvasPalette.minorGrid;
        drawMinorGrid(xmin, xmax, xTicks.step, toX, false, plotWidth,
            plotHeight, minorDivisions(xMajorPx, canvasWidth));
        drawMinorGrid(ymin, ymax, yTicks.step, toY, true, plotWidth,
            plotHeight, minorDivisions(yMajorPx, canvasWidth));
        ctx.strokeStyle = canvasPalette.majorGrid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const tick of xTicks.ticks) {
            const px = toX(tick);
            ctx.moveTo(px, plotBounds.top);
            ctx.lineTo(px, plotBounds.top + plotHeight);
        }
        for (const tick of yTicks.ticks) {
            const py = toY(tick);
            ctx.moveTo(plotBounds.left, py);
            ctx.lineTo(plotBounds.left + plotWidth, py);
        }
        ctx.stroke();
    }
    // Tick marks, then the axes themselves on top of the grid.
    ctx.strokeStyle = canvasPalette.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of xTicks.ticks) {
        const px = toX(tick);
        ctx.moveTo(px, xAxisY - 4);
        ctx.lineTo(px, xAxisY + 4);
    }
    for (const tick of yTicks.ticks) {
        const py = toY(tick);
        ctx.moveTo(yAxisX - 4, py);
        ctx.lineTo(yAxisX + 4, py);
    }
    ctx.stroke();
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(plotBounds.left, xAxisY);
    ctx.lineTo(plotBounds.left + plotWidth, xAxisY);
    ctx.moveTo(yAxisX, plotBounds.top);
    ctx.lineTo(yAxisX, plotBounds.top + plotHeight);
    ctx.stroke();
}

// Axis tick labels drawn AFTER the curves, each on a subtle white
// pill so it stays crisp over gridlines/curves. A single "0" sits
// bottom-left of the origin, offset from both axis lines; edge
// labels are clamped inside the canvas instead of clipping.
function drawTickLabels({ xTicks, yTicks, toX, toY, xAxisY, yAxisX,
    width, height, plotWidth, plotHeight, fontSize, originVisible }) {
    ctx.save();
    ctx.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const pillH = fontSize + 5;
    const rects = [];
    const drawLabel = (text, cx, cy) => {
        const measured = ctx.measureText(text);
        const textW = Math.max(measured.width,
            (measured.actualBoundingBoxLeft || 0) +
            (measured.actualBoundingBoxRight || 0));
        const pillW = textW + 10;
        const { x, y } = clampLabelBox(cx, cy, pillW, pillH, width, height);
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
            ctx.roundRect(x, y, pillW, pillH, pillH / 2);
        } else {
            ctx.rect(x, y, pillW, pillH);
        }
        ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
        ctx.fill();
        ctx.fillStyle = canvasPalette.muted;
        ctx.fillText(text, x + pillW / 2, y + pillH / 2 + 0.5);
        rects.push({ x, y, w: pillW, h: pillH });
    };
    const formatTick = tick => Number(tick.toPrecision(5)).toString();

    let labelY = xAxisY + fontSize + 5;
    if (labelY > height - pillH / 2 - 6) labelY = xAxisY - fontSize - 5;
    for (const tick of xTicks.ticks) {
        if (originVisible && tick === 0) continue;
        const px = toX(tick);
        if (px < plotBounds.left - 1 ||
            px > plotBounds.left + plotWidth + 1) continue;
        drawLabel(formatTick(tick), px, labelY);
    }
    for (const tick of yTicks.ticks) {
        if (originVisible && tick === 0) continue;
        const py = toY(tick);
        if (py < plotBounds.top - 1 ||
            py > plotBounds.top + plotHeight + 1) continue;
        const text = formatTick(tick);
        const textW = ctx.measureText(text).width;
        drawLabel(text, yAxisX - 8 - textW / 2, py);
    }
    if (originVisible) {
        const textW = ctx.measureText("0").width;
        drawLabel("0",
            yAxisX - 6 - textW / 2,
            xAxisY + 5 + pillH / 2);
    }
    ctx.restore();
    return rects;
}

function drawSequenceGraph() {
    const width = canvasSize.width;
    const height = canvasSize.height;
    const terms = sequenceData && Array.isArray(sequenceData.terms)
        ? sequenceData.terms
        : [];
    const values = terms
        .filter(term => term && Number.isFinite(Number(term.n)) &&
            term.u !== null && Number.isFinite(Number(term.u)) && Math.abs(Number(term.u)) < 1e6)
        .map(term => Number(term.u));
    let ymin = values.length ? Math.min(0, ...values) : -1;
    let ymax = values.length ? Math.max(0, ...values) : 1;
    if (ymax - ymin < 1e-9) {
        const padding = Math.max(1, Math.abs(ymin) * 0.1);
        ymin -= padding;
        ymax += padding;
    } else {
        const padding = (ymax - ymin) * 0.12;
        ymin -= padding;
        ymax += padding;
    }
    drawSequenceGraph.ymin = ymin;
    drawSequenceGraph.ymax = ymax;

    const plotWidth = width - plotBounds.left - plotBounds.right;
    const plotHeight = height - plotBounds.top - plotBounds.bottom;
    const toX = n => plotBounds.left + ((n - view.xmin) / (view.xmax - view.xmin)) * plotWidth;
    const toY = value => plotBounds.top + plotHeight -
        ((value - ymin) / (ymax - ymin)) * plotHeight;
    const xAxisY = Math.max(plotBounds.top, Math.min(plotBounds.top + plotHeight, toY(0)));
    const yAxisX = view.xmin <= 0 && view.xmax >= 0 ? toX(0) : plotBounds.left;

    fLegend.classList.add("is-mode-hidden");
    fDerivativeLegend.classList.add("is-mode-hidden");
    gLegend.classList.add("is-mode-hidden");
    gDerivativeLegend.classList.add("is-mode-hidden");
    concavityLegend.classList.add("is-mode-hidden");
    sequenceLegend.hidden = false;

    const tickLayout = graphTickLayout(width);
    const xTicks = getIntegerTicksForPixels(
        view.xmin, view.xmax, plotWidth, tickLayout.xSpacing);
    const yTicks = getTicksForPixels(
        ymin, ymax, plotHeight, tickLayout.ySpacing);
    drawGridAndAxes({
        xTicks, yTicks, xmin: view.xmin, xmax: view.xmax, ymin, ymax,
        toX, toY, xAxisY, yAxisX, plotWidth, plotHeight, canvasWidth: width
    });

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
    ctx.clip();
    ctx.strokeStyle = canvasPalette.sequenceStem;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const term of terms) {
        if (!term) continue;
        const n = Number(term.n);
        const value = Number(term.u);
        if (!Number.isFinite(n) || n < view.xmin || n > view.xmax || term.u === null ||
            !Number.isFinite(value) || Math.abs(value) >= 1e6) {
            continue;
        }
        const px = toX(n);
        const py = toY(value);
        ctx.moveTo(px, toY(0));
        ctx.lineTo(px, py);
    }
    ctx.stroke();
    for (const term of terms) {
        const n = Number(term.n);
        const value = Number(term.u);
        if (!Number.isFinite(n) || n < view.xmin || n > view.xmax ||
            term.u === null || !Number.isFinite(value) || Math.abs(value) >= 1e6) continue;
        ctx.fillStyle = canvasPalette.green;
        ctx.beginPath();
        ctx.arc(toX(n), toY(value), 4, 0, Math.PI * 2);
        ctx.fill();
    }
    if (hoverPoint && Number.isFinite(hoverPoint.sequenceN) &&
        Number.isFinite(hoverPoint.sequenceU)) {
        const px = toX(hoverPoint.sequenceN);
        const py = toY(hoverPoint.sequenceU);
        ctx.strokeStyle = canvasPalette.crosshair;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(px, plotBounds.top);
        ctx.lineTo(px, plotBounds.top + plotHeight);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = canvasPalette.text;
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();

    drawTickLabels({
        xTicks, yTicks, toX, toY, xAxisY, yAxisX, width, height,
        plotWidth, plotHeight, fontSize: tickLayout.fontSize,
        originVisible: view.xmin <= 0 && view.xmax >= 0 &&
            ymin <= 0 && ymax >= 0
    });
    domainBanner.textContent =
        `n ∈ [${formatDomainBound(view.xmin)}, ${formatDomainBound(view.xmax)}]`;
}

function drawGraph() {
    const width = canvasSize.width;
    const height = canvasSize.height;
    if (!width || !height) {
        resizeCanvas();
        return;
    }
    ctx.clearRect(0, 0, width, height);
    if (!Number.isFinite(view.xmin) || !Number.isFinite(view.xmax) ||
        !Number.isFinite(view.xmax - view.xmin) || view.xmin >= view.xmax) return;
    if (workspaceMode === "sequence") {
        drawSequenceGraph();
        return;
    }

    const showF = displayMode !== "g";
    const showG = displayMode !== "f";
    const hasCurrentData = showF && currentData && Array.isArray(currentData.points);
    const hasGData = showG && gData && Array.isArray(gData.points);
    const hasFDerivative = showDerivativeInput.checked && hasCurrentData &&
        Array.isArray(currentData.derivativePoints);
    const hasGDerivative = showGDerivativeInput.checked && hasGData &&
        Array.isArray(gData.derivativePoints);
    const hasConcavity = showConcavityInput.checked && hasCurrentData &&
        Array.isArray(currentData.secondDerivativePoints);
    const hasKeyPoints = showKeyPointsInput.checked && hasCurrentData;
    const hasTangent = showTangentInput.checked && hasCurrentData &&
        Number.isFinite(currentData.xval) &&
        Number.isFinite(currentData.yval) &&
        Number.isFinite(currentData.derivative);
    const values = hasCurrentData ? getValidYValues(currentData.points) : [];
    if (hasGData) {
        values.push(...getValidYValues(gData.points));
    }
    if (hasFDerivative) {
        values.push(...getValidYValues(currentData.derivativePoints));
    }
    if (hasGDerivative) {
        values.push(...getValidYValues(gData.derivativePoints));
    }
    if (hasConcavity) {
        values.push(...getValidYValues(currentData.secondDerivativePoints));
    }
    const integrationBounds = getIntegrationBounds();
    // Cache sample analysis by data identity: pan/zoom/hover redraws
    // reuse it instead of recomputing roots/extrema/medians per frame.
    const analysisKey = [
        hasCurrentData ? currentData : null,
        hasGData ? gData : null,
        showKeyPointsInput.checked, showExtremaInput.checked,
        showAreaBetweenInput.checked, showConcavityInput.checked,
        integrationBounds.min, integrationBounds.max
    ];
    if (!analysisCache ||
        analysisKey.some((value, index) => value !== analysisCache.key[index])) {
        analysisCache = {
            key: analysisKey,
            inflectionPoints: hasConcavity
                ? getInflectionPoints(
                    currentData.secondDerivativePoints, currentData.points)
                : [],
            roots: hasKeyPoints
                ? findRootsFromSamples(currentData.points) : [],
            intercept: hasKeyPoints
                ? getYIntercept(currentData.points) : null,
            intersections: hasKeyPoints && hasGData
                ? findIntersectionsFromSamples(
                    currentData.points, gData.points) : [],
            extrema: showExtremaInput.checked && hasCurrentData
                ? findExtremaFromSamples(currentData.points) : [],
            areaBetween: showAreaBetweenInput.checked &&
                hasCurrentData && hasGData
                ? areaBetweenFromSamples(
                    currentData.points, gData.points,
                    integrationBounds.min, integrationBounds.max)
                : null
        };
    }
    const { inflectionPoints, roots, intercept, intersections,
        extrema, areaBetween } = analysisCache;
    updateAnalysisSummary({
        roots: hasKeyPoints ? roots : null,
        extrema: showExtremaInput.checked && hasCurrentData ? extrema : null,
        intersections: hasKeyPoints && hasGData ? intersections : null,
        areaBetween
    });
    fLegend.classList.toggle("is-mode-hidden", !hasCurrentData);
    fDerivativeLegend.classList.toggle("is-mode-hidden", !hasCurrentData);
    fDerivativeLegend.classList.toggle("is-hidden", !showDerivativeInput.checked);
    gLegend.classList.toggle("is-hidden", !hasGData);
    gDerivativeLegend.classList.toggle("is-mode-hidden", !hasGData);
    gDerivativeLegend.classList.toggle("is-hidden", !showGDerivativeInput.checked);
    concavityLegend.classList.toggle("is-mode-hidden", !hasCurrentData);
    concavityLegend.classList.toggle("is-hidden", !showConcavityInput.checked);
    let ymin = values.length ? Math.min(...values) : -10;
    let ymax = values.length ? Math.max(...values) : 10;
    const manualYmin = yminInput.value.trim() ? Number(yminInput.value) : NaN;
    const manualYmax = ymaxInput.value.trim() ? Number(ymaxInput.value) : NaN;
    const hasManualYBounds = !yAxisAuto && Number.isFinite(manualYmin) &&
        Number.isFinite(manualYmax) && manualYmin < manualYmax;
    if (hasManualYBounds) {
        ymin = manualYmin;
        ymax = manualYmax;
    } else if (ymax - ymin < 1e-9) {
        const padding = Math.max(1, Math.abs(ymin) * 0.1);
        ymin -= padding;
        ymax += padding;
    } else {
        const padding = (ymax - ymin) * 0.12;
        ymin -= padding;
        ymax += padding;
    }
    drawGraph.ymin = ymin;
    drawGraph.ymax = ymax;

    const plotWidth = width - plotBounds.left - plotBounds.right;
    const plotHeight = height - plotBounds.top - plotBounds.bottom;
    const toX = x => plotBounds.left + ((x - view.xmin) / (view.xmax - view.xmin)) * plotWidth;
    const toY = y => plotBounds.top + plotHeight - ((y - ymin) / (ymax - ymin)) * plotHeight;
    const xAxisY = Math.max(plotBounds.top, Math.min(plotBounds.top + plotHeight, toY(0)));
    const yAxisX = view.xmin <= 0 && view.xmax >= 0 ? toX(0) : plotBounds.left;

    ctx.textBaseline = "middle";
    ctx.lineWidth = 1;

    if (showIntegralArea && hasCurrentData && Number.isFinite(currentData.integral)) {
        drawIntegralArea(
            currentData.points, integrationBounds.min, integrationBounds.max, xAxisY, toX, toY,
            plotWidth, plotHeight, canvasPalette.blueFill
        );
    }
    if (showIntegralArea && hasGData && Number.isFinite(gData.integral)) {
        drawIntegralArea(
            gData.points, integrationBounds.min, integrationBounds.max, xAxisY, toX, toY,
            plotWidth, plotHeight, canvasPalette.greenFill
        );
    }

    const tickLayout = graphTickLayout(width);
    const xTicks = getTicksForPixels(
        view.xmin, view.xmax, plotWidth, tickLayout.xSpacing);
    const yTicks = getTicksForPixels(
        ymin, ymax, plotHeight, tickLayout.ySpacing);
    drawGridAndAxes({
        xTicks, yTicks, xmin: view.xmin, xmax: view.xmax, ymin, ymax,
        toX, toY, xAxisY, yAxisX, plotWidth, plotHeight, canvasWidth: width
    });

    if (showIntegralArea && hasCurrentData && Number.isFinite(currentData.integral)) {
        drawIntegralBoundaries(
            integrationBounds.min, integrationBounds.max, toX, plotBounds.top, plotBounds.top + plotHeight,
            canvasPalette.blueBoundary
        );
    }
    if (showIntegralArea && hasGData && Number.isFinite(gData.integral)) {
        drawIntegralBoundaries(
            integrationBounds.min, integrationBounds.max, toX, plotBounds.top, plotBounds.top + plotHeight,
            canvasPalette.greenBoundary
        );
    }

    if (areaBetween !== null) {
        drawAreaBetween(
            currentData.points, gData.points,
            integrationBounds.min, integrationBounds.max,
            toX, toY, plotWidth, plotHeight
        );
    }
    if (hasCurrentData) {
        drawSeries(currentData.points, canvasPalette.blue, 2.25);
    }
    if (hasGData) {
        drawSeries(gData.points, canvasPalette.green, 2.25);
    }
    if (hasFDerivative) {
        drawSeries(currentData.derivativePoints, canvasPalette.purple, 2, true);
    }
    if (hasGDerivative) {
        drawSeries(gData.derivativePoints, canvasPalette.pink, 2, true);
    }
    if (hasConcavity) {
        drawSeries(currentData.secondDerivativePoints, canvasPalette.orange, 2, [3, 4]);
        drawInflectionPoints(inflectionPoints, toX, toY, plotWidth, plotHeight);
    }
    if (hasTangent) {
        drawTangentLine(
            currentData.xval, currentData.yval, currentData.derivative,
            toX, toY, plotWidth, plotHeight
        );
    }
    if (hasKeyPoints) {
        drawKeyPointMarkers(
            roots, intersections, intercept, toX, toY, xAxisY, plotWidth, plotHeight
        );
    }
    if (extrema.length) {
        drawExtremaMarkers(extrema, toX, toY, plotWidth, plotHeight);
    }
    // Labels are decoration: a failure here must never blank the
    // grid/curve already drawn (mobile blank-graph guard).
    try {
        const tickLabelRects = drawTickLabels({
            xTicks, yTicks, toX, toY, xAxisY, yAxisX, width, height,
            plotWidth, plotHeight, fontSize: tickLayout.fontSize,
            originVisible: view.xmin <= 0 && view.xmax >= 0 &&
                ymin <= 0 && ymax >= 0
        });
        drawAnalysisLabels(
            [
                ...roots.map(point => ({ ...point, type: "root" })),
                ...extrema.map(point => ({ ...point, type: point.kind })),
                ...intersections.map(point => ({ ...point, type: "intersection" }))
            ],
            toX, toY, xAxisY, plotWidth, plotHeight, tickLabelRects
        );
    } catch (error) {
        console.error("Graph labels failed; grid/curve kept.", error);
    }

    if (hoverPoint && Number.isFinite(hoverPoint.x) &&
        hoverPoint.x >= view.xmin && hoverPoint.x <= view.xmax) {
        const px = toX(hoverPoint.x);
        ctx.save();
        ctx.beginPath();
        ctx.rect(plotBounds.left, plotBounds.top, plotWidth, plotHeight);
        ctx.clip();
        ctx.strokeStyle = canvasPalette.crosshair;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(px, plotBounds.top);
        ctx.lineTo(px, plotBounds.top + plotHeight);
        const hoverValues = [];
        if (showF && Number.isFinite(hoverPoint.fY)) {
            hoverValues.push({ y: hoverPoint.fY, color: canvasPalette.blue });
        }
        if (showG && Number.isFinite(hoverPoint.gY)) {
            hoverValues.push({ y: hoverPoint.gY, color: canvasPalette.green });
        }
        for (const point of hoverValues) {
            const py = toY(point.y);
            ctx.moveTo(plotBounds.left, py);
            ctx.lineTo(plotBounds.left + plotWidth, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        for (const point of hoverValues) {
            ctx.fillStyle = point.color;
            ctx.beginPath();
            ctx.arc(px, toY(point.y), 4, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    domainBanner.textContent =
        `x ∈ [${formatDomainBound(view.xmin)}, ${formatDomainBound(view.xmax)}]`;
}

// Canvas backing store always matches CSS size x devicePixelRatio
// (razor-sharp axes/text/curves); all drawing happens in CSS pixels
// via setTransform, reset on every resize so scaling never compounds.
// ResizeObserver on the wrapper drives this in normal + fullscreen
// layout; the wrapper's flex sizing is CSS-driven, and setting the
// backing store cannot change CSS size, so no observer loop.
let canvasResizeRetries = 0;
function resizeCanvas() {
    cancelCurveReveal();
    if (resizeScheduled) return;
    resizeScheduled = true;
    window.requestAnimationFrame(() => {
        resizeScheduled = false;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) {
            // Layout not ready yet (iOS Safari can report a zero
            // rect during load/rotation): retry instead of leaving
            // a permanently blank canvas with stale canvasSize.
            if (canvasResizeRetries < 20) {
                canvasResizeRetries++;
                window.setTimeout(resizeCanvas, 100);
            }
            return;
        }
        canvasResizeRetries = 0;
        canvasSize.width = rect.width;
        canvasSize.height = rect.height;
        // Tighter plot padding on narrow screens gives the grid room;
        // tighter still in fullscreen so no band under the grid reads
        // as dead white space.
        const mobile = rect.width < 640;
        const fullscreen = document.fullscreenElement === graphPanel ||
            cssFullscreen;
        plotBounds.left = mobile ? 48 : 58;
        plotBounds.right = mobile ? 12 : 18;
        plotBounds.top = fullscreen ? 28 : mobile ? 36 : 42;
        plotBounds.bottom = fullscreen ? 30 : mobile ? 36 : 42;
        pixelRatio = Math.max(1, window.devicePixelRatio || 1);
        // Cap the backing store: iOS Safari silently blanks canvases
        // whose backing dimensions exceed its limits, so a huge
        // wrapper x DPR 3 must degrade sharpness, never visibility.
        const maxBacking = 4096;
        pixelRatio = Math.min(pixelRatio,
            maxBacking / Math.max(rect.width, rect.height));
        const backingWidth = Math.max(1, Math.round(rect.width * pixelRatio));
        const backingHeight = Math.max(1, Math.round(rect.height * pixelRatio));
        if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
            canvas.width = backingWidth;
            canvas.height = backingHeight;
        }
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        drawGraph();
    });
}

let cssFullscreen = false;

// Scroll-momentum wheel events keep arriving after the fullscreen
// click; once the panel covers the viewport they would land on the
// canvas and zoom wildly (observed [-10,10] -> [-0.66,-0.43]).
// Ignore wheel briefly around every fullscreen transition so the
// view bounds are preserved exactly.
let fullscreenWheelGuardUntil = 0;
function guardFullscreenWheel() {
    fullscreenWheelGuardUntil = Date.now() + 900;
}

function resizeFullscreenCanvas() {
    window.requestAnimationFrame(() => {
        resizeCanvas();
        window.setTimeout(() => {
            resizeCanvas();
            drawGraph();
        }, 120);
    });
}

function syncFullscreenUI() {
    guardFullscreenWheel();
    const isFullscreen = document.fullscreenElement === graphPanel || cssFullscreen;
    fullscreenButton.setAttribute("aria-pressed", String(isFullscreen));
    const label = fullscreenButton.querySelector(".fullscreen-label");
    const text = isFullscreen ? t("exitFullscreen") : t("fullscreen");
    label.textContent = text;
    fullscreenButton.title = text;
    updateResultBarFade();
    window.setTimeout(updateResultBarFade, 150);
    resizeFullscreenCanvas();
}

function setCssFullscreen(force) {
    cssFullscreen = force;
    app.classList.toggle("is-fullscreen", force);
    graphPanel.classList.toggle("is-fullscreen", force);
    document.body.classList.toggle("graph-focus-mode", force);
    syncFullscreenUI();
}

function toggleGraphFullscreen() {
    guardFullscreenWheel();
    if (document.fullscreenElement === graphPanel) {
        document.exitFullscreen().catch(() => setCssFullscreen(false));
        return;
    }

    if (cssFullscreen) {
        setCssFullscreen(false);
        return;
    }

    if (typeof graphPanel.requestFullscreen !== "function") {
        setCssFullscreen(true);
        return;
    }

    try {
        const request = graphPanel.requestFullscreen();
        Promise.resolve(request).catch(() => setCssFullscreen(true));
    } catch {
        setCssFullscreen(true);
    }
}

function buildShareUrl() {
    const url = new URL(window.location.href);
    const params = new URLSearchParams();
    const expression = exprInput.value.trim();
    if (expression) params.set("f", expression);
    const secondExpression = !gExpressionRow.hidden ? gExprInput.value.trim() : "";
    if (secondExpression) params.set("g", secondExpression);
    for (const [key, input] of [
        ["xmin", xminInput],
        ["xmax", xmaxInput],
        ["xval", xvalInput],
        ["a", parameterAInput],
        ["b", parameterBInput]
    ]) {
        if (input.value.trim()) params.set(key, input.value.trim());
    }
    params.set("angle", angleMode);
    params.set("yauto", yAxisAuto ? "1" : "0");
    if (!yAxisAuto) {
        params.set("ymin", yminInput.value);
        params.set("ymax", ymaxInput.value);
    }
    params.set("grid", showGrid ? "1" : "0");
    params.set("integral", showIntegralArea ? "1" : "0");
    params.set("derivative", showDerivativeInput.checked ? "1" : "0");
    params.set("concavity", showConcavityInput.checked ? "1" : "0");
    params.set("keypoints", showKeyPointsInput.checked ? "1" : "0");
    params.set("tangent", showTangentInput.checked ? "1" : "0");
    params.set("extrema", showExtremaInput.checked ? "1" : "0");
    params.set("areaBetween", showAreaBetweenInput.checked ? "1" : "0");
    params.set("gDerivative", showGDerivativeInput.checked ? "1" : "0");
    params.set("display", displayMode);
    params.set("intAuto", integrationAuto ? "1" : "0");
    if (!integrationAuto) {
        params.set("intMin", intMinInput.value);
        params.set("intMax", intMaxInput.value);
    }
    for (const [name, state] of parameterStates) {
        if (name !== "a" && name !== "b" && Number.isFinite(state.value)) {
            params.set(`param_${name}`, String(state.value));
        }
    }
    url.search = params.toString();
    return url.toString();
}

async function copyShareUrl() {
    if (!exprInput.value.trim() &&
        (gExpressionRow.hidden || !gExprInput.value.trim())) {
        setGraphActionStatus(t("shareMissingExpression"), true);
        return;
    }
    try {
        clearTimeout(shareFeedbackTimer);
        const shareLabel = shareButton.querySelector("[data-i18n]") || shareButton;
        shareLabel.textContent = t("shareLink");
        await navigator.clipboard.writeText(buildShareUrl());
        shareLabel.textContent = t("copied");
        setGraphActionStatus("");
        showToast(t("linkCopied"));
        shareFeedbackTimer = setTimeout(() => {
            shareLabel.textContent = t("shareLink");
        }, 2000);
    } catch (error) {
        console.error("Unable to copy the share URL.", error);
        setGraphActionStatus(t("clipboardError"), true);
    }
}

async function exportCsv() {
    const gExpressionNow = !gExpressionRow.hidden
        ? gExprInput.value.trim() : "";
    if (exprInput.value.trim() !== plottedFunctionExpression ||
        gExpressionNow !== plottedSecondFunctionExpression) {
        // Never export stale samples for an edited expression.
        await fetchAndPlot();
    }
    if (!currentData || !Array.isArray(currentData.points)) {
        setGraphActionStatus(t("exportMissingData"), true);
        return;
    }
    const hasG = !gExpressionRow.hidden && Boolean(gExprInput.value.trim());
    const headers = ["x", "f(x)", "f'(x)"];
    if (hasG) headers.push("g(x)");
    const csvRows = [headers.join(",")];
    const derivativePoints = Array.isArray(currentData.derivativePoints)
        ? currentData.derivativePoints
        : [];
    for (let i = 0; i < currentData.points.length; i++) {
        const point = currentData.points[i];
        const derivative = derivativePoints[i];
        const row = [
            point && Number.isFinite(point.x) ? point.x : "",
            point && Number.isFinite(point.y) ? point.y : "",
            derivative && Number.isFinite(derivative.y) ? derivative.y : ""
        ];
        if (hasG) {
            const gPoint = gData && Array.isArray(gData.points) ? gData.points[i] : null;
            row.push(gPoint && Number.isFinite(gPoint.y) ? gPoint.y : "");
        }
        csvRows.push(row.join(","));
    }
    try {
        const blob = new Blob(["\uFEFF", csvRows.join("\r\n")], {
            type: "text/csv;charset=utf-8"
        });
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = "c-math-plotter-data.csv";
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        setGraphActionStatus(t("exportDone"));
        showToast(t("exportDone"));
    } catch (error) {
        console.error("Unable to export CSV data.", error);
        setGraphActionStatus(t("exportError"), true);
    }
}

function hasRenderableFunctionData(data) {
    if (!data || !Array.isArray(data.points) ||
        !Number.isFinite(drawGraph.ymin) || !Number.isFinite(drawGraph.ymax)) return false;
    let visiblePoints = 0;
    for (const point of data.points) {
        if (point && Number.isFinite(point.x) && Number.isFinite(point.y) &&
            point.x >= view.xmin && point.x <= view.xmax &&
            point.y >= drawGraph.ymin && point.y <= drawGraph.ymax) {
            visiblePoints++;
            if (visiblePoints >= 2) return true;
        }
    }
    return false;
}

function hasRenderablePlotData() {
    if (workspaceMode === "sequence") {
        return Boolean(sequenceData && Array.isArray(sequenceData.terms) &&
            sequenceData.terms.some(term => term &&
                Number.isFinite(Number(term.n)) &&
                Number(term.n) >= view.xmin && Number(term.n) <= view.xmax &&
                term.u !== null && Number.isFinite(Number(term.u)) &&
                Number(term.u) >= drawSequenceGraph.ymin &&
                Number(term.u) <= drawSequenceGraph.ymax));
    }
    const hasF = displayMode !== "g" && hasRenderableFunctionData(currentData);
    const hasG = displayMode !== "f" && hasRenderableFunctionData(gData);
    return hasF || hasG;
}

function exportPng() {
    cancelCurveReveal();
    if (hasRenderablePlotData()) drawGraph();
    if (!hasRenderablePlotData()) {
        setGraphActionStatus(t("exportPngMissing"), true);
        return;
    }

    try {
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;
        const exportContext = exportCanvas.getContext("2d");
        if (!exportContext) throw new Error("Unable to create the PNG canvas context.");
        exportContext.fillStyle = "#FFFFFF";
        exportContext.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        exportContext.drawImage(canvas, 0, 0);

        const equations = workspaceMode === "sequence"
            ? [`uₙ = ${plottedSequenceExpression}`]
            : [
                displayMode === "g" || !plottedFunctionExpression
                    ? ""
                    : `f(x) = ${plottedFunctionExpression}`,
                displayMode === "f" || !plottedSecondFunctionExpression
                    ? ""
                    : `g(x) = ${plottedSecondFunctionExpression}`
            ].filter(Boolean);
        const watermark = `C-Math Plotter • ${equations.join("  |  ")}`;
        const scale = Math.max(1, pixelRatio);
        const fontSize = Math.round(13 * scale);
        exportContext.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        exportContext.textAlign = "right";
        exportContext.textBaseline = "bottom";
        exportContext.fillStyle = "#475569";
        const maxWidth = exportCanvas.width - 24 * scale;
        const measuredWidth = exportContext.measureText(watermark).width;
        const label = measuredWidth > maxWidth
            ? `${watermark.slice(0, Math.max(12, Math.floor(watermark.length * maxWidth / measuredWidth)))}…`
            : watermark;
        exportContext.fillText(label, exportCanvas.width - 12 * scale, exportCanvas.height - 12 * scale);

        exportCanvas.toBlob(blob => {
            if (!blob) {
                setGraphActionStatus(t("exportPngError"), true);
                return;
            }
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.download = "c-math-plotter-graph.png";
            link.href = url;
            link.click();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
            setGraphActionStatus(t("exportPngDone"));
            showToast(t("exportPngDone"));
        }, "image/png");
    } catch (error) {
        console.error("Unable to export PNG data.", error);
        setGraphActionStatus(t("exportPngError"), true);
    }
}

function interpolateSampledValue(points, x) {
    if (!Array.isArray(points) || !points.length || !Number.isFinite(x)) return null;
    const tolerance = 1e-9 * Math.max(1, Math.abs(x));
    let low = 0;
    let high = points.length;
    while (low < high) {
        const middle = Math.floor((low + high) / 2);
        const point = points[middle];
        if (!point || !Number.isFinite(point.x)) return null;
        if (point.x < x) low = middle + 1;
        else high = middle;
    }

    const right = points[low];
    if (right && Math.abs(right.x - x) <= tolerance) {
        return Number.isFinite(right.y) ? right.y : null;
    }
    if (low === 0 || low >= points.length) return null;

    const left = points[low - 1];
    if (!left || !right || !Number.isFinite(left.x) || !Number.isFinite(right.x) ||
        !Number.isFinite(left.y) || !Number.isFinite(right.y) || right.x <= left.x) {
        return null;
    }
    const ratio = (x - left.x) / (right.x - left.x);
    return left.y + (right.y - left.y) * ratio;
}

function renderValuesTable(functionSamples, secondFunctionSamples, start, end, step, hasG) {
    const headers = ["x", "f(x)", "f'(x)"];
    if (hasG) headers.push("g(x)");

    const headerRow = document.createElement("tr");
    headers.forEach(label => {
        const cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    valuesTableHead.replaceChildren(headerRow);
    valuesTableBody.replaceChildren();

    const tsvRows = [headers.join("\t")];
    const derivativeSamples = functionSamples.derivativePoints;
    let rowCount = 0;
    for (let index = 0; index < 200; index++) {
        const x = start + index * step;
        if (x > end + step * 1e-10) break;
        const values = [
            x,
            interpolateSampledValue(functionSamples.points, x),
            interpolateSampledValue(derivativeSamples, x)
        ];
        if (hasG) {
            values.push(interpolateSampledValue(
                secondFunctionSamples && secondFunctionSamples.points,
                x
            ));
        }
        const formattedValues = values.map(value => formatNumber(value, 3));
        const row = document.createElement("tr");
        formattedValues.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        valuesTableBody.appendChild(row);
        tsvRows.push(formattedValues.join("\t"));
        rowCount++;
    }

    const truncated = rowCount === 200 && start + rowCount * step <= end + step * 1e-10;
    valuesTableTsv = rowCount ? tsvRows.join("\n") : "";
    copyValuesButton.disabled = !valuesTableTsv;
    valuesStatus.textContent = truncated
        ? t("valuesLimit")
        : t("valuesCount")(rowCount);
}

async function generateValuesTable() {
    const start = Number(valuesStartInput.value);
    const end = Number(valuesEndInput.value);
    const step = Number(valuesStepInput.value);
    const expression = exprInput.value.trim();
    const secondExpression = !gExpressionRow.hidden ? gExprInput.value.trim() : "";
    if (!valuesStartInput.value.trim() || !valuesEndInput.value.trim() ||
        !valuesStepInput.value.trim() || !Number.isFinite(start) ||
        !Number.isFinite(end) || start >= end ||
        !Number.isFinite(step) || step < 0.01 || !expression) {
        valuesTableHead.replaceChildren();
        valuesTableBody.replaceChildren();
        valuesTableTsv = "";
        copyValuesButton.disabled = true;
        valuesStatus.textContent = t("valuesInvalid");
        return;
    }

    const requestId = ++valuesTableRequestId;
    valuesGenerateButton.disabled = true;
    copyValuesButton.disabled = true;
    valuesTableHead.replaceChildren();
    valuesTableBody.replaceChildren();
    valuesTableTsv = "";
    valuesStatus.textContent = t("valuesLoading");

    try {
        const plotOptions = targetExpression => ({
            expression: targetExpression,
            xmin: start,
            xmax: end,
            xval: start,
            intMin: getIntegrationBounds().min,
            intMax: getIntegrationBounds().max,
            a: Number(parameterAInput.value),
            b: Number(parameterBInput.value),
            angleDegrees: angleMode === "deg"
        });
        const requests = [MathEngine.plot(plotOptions(expression))];
        if (secondExpression) {
            requests.push(MathEngine.plot(plotOptions(secondExpression)));
        }
        const samples = await Promise.all(requests);
        if (requestId !== valuesTableRequestId) return;
        renderValuesTable(
            samples[0], secondExpression ? samples[1] : null, start, end, step,
            Boolean(secondExpression)
        );
    } catch (error) {
        if (requestId !== valuesTableRequestId) return;
        console.error("Unable to generate the values table.", error);
        valuesStatus.textContent = t("valuesError");
    } finally {
        if (requestId === valuesTableRequestId) {
            valuesGenerateButton.disabled = false;
        }
    }
}

async function copyValuesTable() {
    if (!valuesTableTsv) return;
    try {
        await navigator.clipboard.writeText(valuesTableTsv);
        valuesStatus.textContent = t("valuesCopied");
    } catch (error) {
        console.error("Unable to copy the values table.", error);
        valuesStatus.textContent = t("clipboardError");
    }
}

// The dialog opens straight on the variation table: the former
// values-table tab is no longer exposed in the UI (its markup and
// generation code remain internal/unreachable).
function showVariationTable() {
    valuesPanel.hidden = true;
    variationPanel.hidden = false;
    document.getElementById("valuesTitle").textContent =
        t("variationTitle");
    renderVariationTable();
}

function variationArrowSvg(sign) {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("class", "variation-arrow");
    svg.setAttribute("aria-hidden", "true");
    const geometry = sign > 0
        ? { line: [4, 92, 92, 10], head: [[92, 10], [76, 11], [91, 26]] }
        : sign < 0
            ? { line: [4, 10, 92, 92], head: [[92, 92], [76, 91], [91, 76]] }
            : { line: [4, 50, 92, 50], head: [[92, 50], [77, 42], [77, 58]] };
    const addLine = (x1, y1, x2, y2) => {
        const line = document.createElementNS(NS, "line");
        line.setAttribute("x1", x1); line.setAttribute("y1", y1);
        line.setAttribute("x2", x2); line.setAttribute("y2", y2);
        line.setAttribute("vector-effect", "non-scaling-stroke");
        svg.appendChild(line);
    };
    addLine(...geometry.line);
    addLine(...geometry.head[0], ...geometry.head[1]);
    addLine(...geometry.head[0], ...geometry.head[2]);
    return svg;
}

// Server fallback (no WASM): sample wide windows through /plot
// and build the same real-domain model from those samples.
// Windows are fetched a few at a time to stay under the API's
// per-IP concurrency limit.
async function fetchServerVariationModel(expression) {
    const windows = [[-0.2, 0.2], [-2, 2], [-20, 20],
        [-200, -20], [20, 200],
        [-2000, -200], [200, 2000], [-20000, -2000], [2000, 20000],
        [-200000, -20000], [20000, 200000],
        [-2000000, -200000], [200000, 2000000]];
    const samples = [];
    for (let i = 0; i < windows.length; i += 3) {
        const batch = windows.slice(i, i + 3);
        const results = await Promise.all(batch.map(([xmin, xmax]) =>
            MathEngine.fetchPlot({
                expression, xmin, xmax, xval: 0, valueOnly: false
            })));
        for (const result of results) {
            const points = Array.isArray(result.points) ? result.points : [];
            const derivatives = Array.isArray(result.derivativePoints)
                ? result.derivativePoints : [];
            points.forEach((point, index) => {
                samples.push({
                    x: point.x, y: point.y,
                    dy: derivatives[index] ? derivatives[index].y : null
                });
            });
        }
    }
    return buildRealDomainVariationModel(null, { samples });
}

async function renderVariationTable() {
    const token = ++variationRenderToken;
    const points = currentData && Array.isArray(currentData.points)
        ? currentData.points : null;
    const hasFunction = workspaceMode !== "sequence" && points &&
        points.length >= 3 && plottedFunctionExpression &&
        exprInput.value.trim() === plottedFunctionExpression;
    const showEmpty = () => {
        currentVariationModel = null;
        variationModelCacheKey = "";
        variationInterval.textContent = "";
        const empty = document.createElement("p");
        empty.className = "variation-empty";
        empty.textContent = t("variationEmpty");
        variationTableScroll.replaceChildren(empty);
        variationStatus.textContent = "";
        exportVariationButton.disabled = true;
    };
    if (!hasFunction) {
        showEmpty();
        return;
    }
    // Real domain: the table no longer depends on the plotted
    // X min / X max or zoom, only on the function, its parameters
    // and the angle mode, so cache it across re-plots.
    const expression = normalizeMathExpression(
        substituteParameters(plottedFunctionExpression));
    // Key on the substituted expression so every free parameter
    // (a, b, and any slider like c) invalidates the cache.
    const cacheKey = [expression, angleMode, MathEngine.mode].join("|");
    let model = cacheKey === variationModelCacheKey
        ? currentVariationModel : null;
    if (!model) {
        if (MathEngine.mode === "wasm") {
            const a = Number(parameterAInput.value);
            const b = Number(parameterBInput.value);
            const angleDegrees = angleMode === "deg";
            try {
                model = buildRealDomainVariationModel(
                    x => MathEngine.evaluatePoint(
                        expression, x, a, b, angleDegrees));
            } catch (error) {
                MathEngine.disable(error);
                model = null;
            }
        }
        if (!model && MathEngine.mode !== "wasm") {
            variationStatus.textContent = t("variationLoading");
            try {
                model = await fetchServerVariationModel(expression);
            } catch (error) {
                console.error("Unable to sample the real domain.", error);
                model = null;
            }
            if (token !== variationRenderToken) return;
        }
        currentVariationModel = model;
        variationModelCacheKey = model ? cacheKey : "";
    }
    if (!model) {
        showEmpty();
        return;
    }
    variationInterval.textContent = t("variationInterval");

    const table = document.createElement("div");
    table.className = "variation-table";
    table.setAttribute("role", "table");
    table.setAttribute("aria-label", t("variationTitle"));
    const columns = ["64px"];
    let minWidth = 64;
    model.nodes.forEach((node, index) => {
        const nodeWidth = node.kind === "discontinuity" ||
            node.kind === "domain" ? 108 : 68;
        columns.push(`minmax(${nodeWidth}px, auto)`);
        minWidth += nodeWidth;
        if (index < model.intervals.length) {
            columns.push("minmax(92px, 1.2fr)");
            minWidth += 92;
        }
    });
    table.style.gridTemplateColumns = columns.join(" ");
    table.style.minWidth = `${minWidth}px`;

    const cell = (className, text = "") => {
        const element = document.createElement("div");
        element.className = className;
        if (text) element.textContent = text;
        table.appendChild(element);
        return element;
    };
    // Row x
    cell("variation-cell variation-head", "x");
    model.nodes.forEach((node, index) => {
        cell(`variation-cell variation-node-x${
            index === 0 ? " is-first" : index === model.nodes.length - 1
                ? " is-last" : ""}`, node.xLabel);
        if (index < model.intervals.length) {
            cell("variation-cell variation-interval-x");
        }
    });
    // Row f'(x)
    cell("variation-cell variation-head", "f′(x)");
    model.nodes.forEach((node, index) => {
        // Undefined nodes get the double bar spanning f'/f rows
        // (drawn from the f(x) cell), so no glyph needed here.
        cell(`variation-cell variation-node-sign${
            index === model.nodes.length - 1 ? " is-last" : ""}`,
            node.kind === "min" || node.kind === "max" ? "0" : "");
        if (index < model.intervals.length) {
            const sign = model.intervals[index].sign;
            cell("variation-cell variation-sign",
                sign === null ? "" : sign > 0 ? "+" : sign < 0 ? "−" : "0");
        }
    });
    // Row f(x)
    cell("variation-cell variation-head variation-last-row", "f(x)");
    model.nodes.forEach((node, index) => {
        const nodeCell = cell(`variation-cell variation-node-value${
            index === model.nodes.length - 1 ? " is-last" : ""}`);
        if (node.kind === "discontinuity" || node.kind === "domain") {
            if (node.leftLabel) {
                const left = document.createElement("span");
                left.className =
                    `variation-limit is-left pos-${node.leftPos}`;
                left.textContent = node.leftLabel;
                nodeCell.appendChild(left);
            }
            const bar = document.createElement("span");
            bar.className = "variation-double-bar";
            bar.setAttribute("aria-hidden", "true");
            nodeCell.appendChild(bar);
            if (node.rightLabel) {
                const right = document.createElement("span");
                right.className =
                    `variation-limit is-right pos-${node.rightPos}`;
                right.textContent = node.rightLabel;
                nodeCell.appendChild(right);
            }
        } else {
            const value = document.createElement("span");
            value.className = `variation-value pos-${node.pos}`;
            value.textContent = node.yLabel ?? "‖";
            nodeCell.appendChild(value);
            if (node.undefined) {
                const bar = document.createElement("span");
                bar.className = "variation-double-bar";
                bar.setAttribute("aria-hidden", "true");
                nodeCell.appendChild(bar);
            }
        }
        if (index < model.intervals.length) {
            const intervalCell =
                cell("variation-cell variation-interval-value");
            const sign = model.intervals[index].sign;
            if (sign !== null) {
                intervalCell.appendChild(variationArrowSvg(sign));
            }
        }
    });
    variationTableScroll.replaceChildren(table);
    variationStatus.textContent = model.truncated
        ? t("variationTruncated") : "";
    exportVariationButton.disabled = false;
}

// Recalculate after every plot while the variation dialog is
// open; the cache makes zoom/pan re-plots free because the real
// domain does not depend on the view.
function scheduleVariationRender() {
    if (!valuesDialog.open) return;
    clearTimeout(variationRenderTimer);
    variationRenderTimer = setTimeout(() => {
        renderVariationTable().catch(error =>
            console.error("Variation table render failed.", error));
    }, 120);
}

async function exportVariationPng() {
    try {
        if (!currentVariationModel) await renderVariationTable();
    } catch (error) {
        console.error("Variation table render failed.", error);
        setGraphActionStatus(t("variationExportError"), true);
        return;
    }
    const model = currentVariationModel;
    if (!model) return;
    try {
        const headerW = 72, intervalW = 124;
        const nodeWidths = model.nodes.map(node =>
            node.kind === "discontinuity" || node.kind === "domain"
                ? 116 : 80);
        const rowHeights = [52, 48, 140];
        const width = headerW +
            nodeWidths.reduce((a, b) => a + b, 0) +
            model.intervals.length * intervalW;
        const height = rowHeights.reduce((a, b) => a + b, 0);
        const scale = 2;
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = width * scale;
        exportCanvas.height = height * scale;
        const g = exportCanvas.getContext("2d");
        g.scale(scale, scale);
        g.fillStyle = "#ffffff";
        g.fillRect(0, 0, width, height);
        const columnX = [];
        let cursor = 0;
        const widths = [headerW];
        model.nodes.forEach((node, index) => {
            widths.push(nodeWidths[index]);
            if (index < model.intervals.length) widths.push(intervalW);
        });
        widths.forEach(w => { columnX.push(cursor); cursor += w; });
        const rowY = [0, rowHeights[0], rowHeights[0] + rowHeights[1]];
        // Grid lines
        g.strokeStyle = "#94a3b8";
        g.lineWidth = 1;
        for (let c = 1; c < widths.length; c++) {
            g.beginPath();
            g.moveTo(columnX[c], 0);
            g.lineTo(columnX[c], height);
            g.stroke();
        }
        rowY.slice(1).forEach(y => {
            g.beginPath(); g.moveTo(0, y); g.lineTo(width, y); g.stroke();
        });
        g.strokeStyle = "#111827";
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(headerW, 0); g.lineTo(headerW, height); g.stroke();
        g.strokeRect(1, 1, width - 2, height - 2);
        g.fillStyle = "#1e293b";
        g.textAlign = "center";
        g.textBaseline = "middle";
        const mathFont = "italic 600 19px Georgia, 'Times New Roman', serif";
        g.font = mathFont;
        ["x", "f′(x)", "f(x)"].forEach((label, row) => {
            g.fillText(label, headerW / 2, rowY[row] + rowHeights[row] / 2);
        });
        const nodeCenter = index =>
            columnX[1 + index * 2] + nodeWidths[index] / 2;
        const valueY = pos => pos === "top" ? rowY[2] + 24
            : pos === "bottom" ? height - 22 : rowY[2] + rowHeights[2] / 2;
        model.nodes.forEach((node, index) => {
            const cx = nodeCenter(index);
            g.font = mathFont;
            g.fillText(node.xLabel, cx, rowY[0] + rowHeights[0] / 2);
            g.font = "600 19px Georgia, 'Times New Roman', serif";
            const signText = node.kind === "min" || node.kind === "max"
                ? "0" : "";
            if (signText) {
                g.fillText(signText, cx, rowY[1] + rowHeights[1] / 2);
            }
            g.font = mathFont;
            if (node.kind === "discontinuity" || node.kind === "domain") {
                g.strokeStyle = "#1e293b";
                g.lineWidth = 1.6;
                [-3, 3].forEach(offset => {
                    g.beginPath();
                    g.moveTo(cx + offset, rowY[1]);
                    g.lineTo(cx + offset, height);
                    g.stroke();
                });
                if (node.leftLabel) {
                    g.textAlign = "right";
                    g.fillText(node.leftLabel, cx - 9, valueY(node.leftPos));
                }
                if (node.rightLabel) {
                    g.textAlign = "left";
                    g.fillText(node.rightLabel, cx + 9, valueY(node.rightPos));
                }
                g.textAlign = "center";
            } else {
                g.fillText(node.yLabel ?? "‖", cx, valueY(node.pos));
                if (node.undefined) {
                    g.strokeStyle = "#1e293b";
                    g.lineWidth = 1.6;
                    [-3, 3].forEach(offset => {
                        g.beginPath();
                        g.moveTo(cx + offset, rowY[1]);
                        g.lineTo(cx + offset, height);
                        g.stroke();
                    });
                }
            }
        });
        model.intervals.forEach((interval, index) => {
            const x0 = columnX[2 + index * 2];
            const cx = x0 + intervalW / 2;
            if (interval.sign !== null) {
                g.font = "600 21px Georgia, 'Times New Roman', serif";
                g.fillText(interval.sign > 0 ? "+"
                    : interval.sign < 0 ? "−" : "0",
                    cx, rowY[1] + rowHeights[1] / 2);
                const top = rowY[2] + 18, bottom = height - 18;
                const left = x0 + 14, right = x0 + intervalW - 14;
                const y1 = interval.sign > 0 ? bottom
                    : interval.sign < 0 ? top : (top + bottom) / 2;
                const y2 = interval.sign > 0 ? top
                    : interval.sign < 0 ? bottom : (top + bottom) / 2;
                g.strokeStyle = "#1e293b";
                g.lineWidth = 2;
                g.lineCap = "round";
                g.beginPath(); g.moveTo(left, y1); g.lineTo(right, y2);
                g.stroke();
                const angle = Math.atan2(y2 - y1, right - left);
                [angle + 2.65, angle - 2.65].forEach(headAngle => {
                    g.beginPath();
                    g.moveTo(right, y2);
                    g.lineTo(right + 13 * Math.cos(headAngle),
                        y2 + 13 * Math.sin(headAngle));
                    g.stroke();
                });
            }
        });
        exportCanvas.toBlob(blob => {
            if (!blob) {
                variationStatus.textContent = t("variationExportError");
                return;
            }
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = currentLanguage === "en"
                ? "variation-table.png" : "tableau-de-variation.png";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            variationStatus.textContent = t("variationExported");
        }, "image/png");
    } catch (error) {
        console.error("Unable to export the variation table.", error);
        variationStatus.textContent = t("variationExportError");
    }
}

function canvasPoint(event, touch = false) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        clientX: event.clientX,
        clientY: event.clientY,
        touch
    };
}

function showGraphTooltip(text, point) {
    const wrapper = canvas.parentElement;
    const wrapperRect = wrapper.getBoundingClientRect();
    tooltip.textContent = text;
    tooltip.style.display = "block";
    const tooltipRect = tooltip.getBoundingClientRect();
    const pointerX = point.clientX - wrapperRect.left;
    const pointerY = point.clientY - wrapperRect.top;
    const gap = 12;
    const margin = 6;
    let left = pointerX + gap;
    let top = pointerY + gap;
    if (left + tooltipRect.width > wrapperRect.width - margin) {
        left = pointerX - tooltipRect.width - gap;
    }
    if (top + tooltipRect.height > wrapperRect.height - margin) {
        top = pointerY - tooltipRect.height - gap;
    }
    tooltip.style.left = `${Math.max(margin, Math.min(left, wrapperRect.width - tooltipRect.width - margin))}px`;
    tooltip.style.top = `${Math.max(margin, Math.min(top, wrapperRect.height - tooltipRect.height - margin))}px`;
}

function findHoverSnap(point) {
    if (!canvasSize.width || !canvasSize.height) return null;
    const plotWidth = canvasSize.width - plotBounds.left - plotBounds.right;
    const plotHeight = canvasSize.height - plotBounds.top - plotBounds.bottom;
    const yRange = drawGraph.ymax - drawGraph.ymin;
    const xRange = view.xmax - view.xmin;
    if (plotWidth <= 0 || plotHeight <= 0 || !Number.isFinite(yRange) ||
        yRange <= 0 || !Number.isFinite(xRange) || xRange <= 0) return null;
    const toX = x => plotBounds.left + ((x - view.xmin) / xRange) * plotWidth;
    const toY = y => plotBounds.top + plotHeight -
        ((y - drawGraph.ymin) / yRange) * plotHeight;
    let closestKeyPoint = null;
    let closestCurvePoint = null;
    const showF = displayMode !== "g" && currentData &&
        Array.isArray(currentData.points);
    const showG = displayMode !== "f" && gData && Array.isArray(gData.points);
    const addCandidate = (candidate, series, keyPoint) => {
        if (!candidate || !Number.isFinite(candidate.x) || !Number.isFinite(candidate.y) ||
            candidate.x < view.xmin || candidate.x > view.xmax) return;
        const px = Math.max(
            plotBounds.left,
            Math.min(toX(candidate.x), plotBounds.left + plotWidth)
        );
        const py = Math.max(
            plotBounds.top,
            Math.min(toY(candidate.y), plotBounds.top + plotHeight)
        );
        const distance = Math.hypot(point.x - px, point.y - py);
        const closest = keyPoint ? closestKeyPoint : closestCurvePoint;
        if (!closest || distance < closest.distance) {
            const result = { x: candidate.x, y: candidate.y, series, keyPoint, distance };
            if (keyPoint) closestKeyPoint = result;
            else closestCurvePoint = result;
        }
    };

    if (showKeyPointsInput.checked && showF) {
        getZeroCrossings(currentData.points, sample => sample.y)
            .forEach(candidate => addCandidate({ x: candidate.x, y: 0 }, "f", true));
        const intercept = getYIntercept(currentData.points);
        if (intercept) addCandidate(intercept, "f", true);
        if (showG) {
            getFunctionIntersections(currentData.points, gData.points)
                .forEach(candidate => addCandidate(candidate, "f", true));
        }
    }
    if (showConcavityInput.checked && showF &&
        Array.isArray(currentData.secondDerivativePoints)) {
        getInflectionPoints(currentData.secondDerivativePoints, currentData.points)
            .forEach(candidate => addCandidate(candidate, "f", true));
    }

    const addSeries = (data, series) => {
        if (!data || !Array.isArray(data.points)) return;
        for (const sample of data.points) {
            if (!sample || !Number.isFinite(sample.x) || !Number.isFinite(sample.y) ||
                Math.abs(sample.y) >= 1e6 || sample.y < drawGraph.ymin ||
                sample.y > drawGraph.ymax) continue;
            addCandidate(sample, series, false);
        }
    };
    if (showF) addSeries(currentData, "f");
    if (showG) addSeries(gData, "g");

    const tolerance = point.touch ? 28 : 18;
    if (closestKeyPoint && closestKeyPoint.distance <= tolerance) return closestKeyPoint;
    return closestCurvePoint && closestCurvePoint.distance <= tolerance
        ? closestCurvePoint
        : null;
}

function requestSequenceHover(point) {
    const plotWidth = canvas.clientWidth - plotBounds.left - plotBounds.right;
    const plotHeight = canvas.clientHeight - plotBounds.top - plotBounds.bottom;
    if (plotWidth <= 0 || plotHeight <= 0) {
        hoverPoint = null;
        tooltip.style.display = "none";
        return;
    }
    const ratio = (point.x - plotBounds.left) / plotWidth;
    if (ratio < 0 || ratio > 1 || !sequenceData || !Array.isArray(sequenceData.terms)) {
        hoverPoint = null;
        tooltip.style.display = "none";
        drawGraph();
        return;
    }

    let nearest = null;
    let nearestDistance = Infinity;
    for (const candidate of sequenceData.terms) {
        const n = Number(candidate.n);
        const value = Number(candidate.u);
        if (!Number.isFinite(n) || n < view.xmin || n > view.xmax ||
            candidate.u === null || !Number.isFinite(value)) continue;
        const distance = Math.hypot(
            (n - view.xmin) / (view.xmax - view.xmin) * plotWidth -
                (point.x - plotBounds.left),
            (drawSequenceGraph.ymax - value) /
                (drawSequenceGraph.ymax - drawSequenceGraph.ymin) * plotHeight -
                (point.y - plotBounds.top)
        );
        if (distance < nearestDistance) {
            nearest = candidate;
            nearestDistance = distance;
        }
    }
    const term = nearestDistance <= 16 ? nearest : null;
    const n = term ? Number(term.n) : NaN;
    if (!term || term.u === null || !Number.isFinite(Number(term.u))) {
        hoverPoint = null;
        tooltip.style.display = "none";
        drawGraph();
        return;
    }
    hoverPoint = { sequenceN: n, sequenceU: Number(term.u) };
    showGraphTooltip(`(${n}, ${formatNumber(term.u, 6)})`, point);
    drawGraph();
}

function requestHover(point) {
    if (workspaceMode === "sequence") {
        requestSequenceHover(point);
        return;
    }
    clearTimeout(hoverTimer);
    const requestId = ++hoverRequestId;
    const plotWidth = canvas.clientWidth - plotBounds.left - plotBounds.right;
    const ratio = (point.x - plotBounds.left) / plotWidth;
    if (plotWidth <= 0 || !Number.isFinite(ratio) || ratio < 0 || ratio > 1) {
        hoverPoint = null;
        tooltip.style.display = "none";
        drawGraph();
        return;
    }
    const snap = findHoverSnap(point);
    if (snap) {
        hoverPoint = {
            x: snap.x,
            fY: snap.series === "f" ? snap.y : null,
            gY: snap.series === "g" ? snap.y : null
        };
        showGraphTooltip(
            `(${formatNumber(snap.x, 6)}, ${formatNumber(snap.y, 6)})`,
            point
        );
        drawGraph();
        return;
    }
    const x = view.xmin + ratio * (view.xmax - view.xmin);
    const modeAtRequest = displayMode;
    hoverTimer = setTimeout(async () => {
        try {
            if (hoverAbortController) hoverAbortController.abort();
            hoverAbortController = new AbortController();
            const fetchValue = expression =>
                MathEngine.value(expression, x, view.xmin, view.xmax,
                    hoverAbortController.signal);
            const requests = [];
            const requestTypes = [];
            const fExpression = plottedFunctionExpression;
            const gExpression = plottedSecondFunctionExpression;
            if (modeAtRequest !== "g" && fExpression) {
                requests.push(fetchValue(fExpression));
                requestTypes.push("f");
            }
            if (modeAtRequest !== "f" && gExpression) {
                requests.push(fetchValue(gExpression));
                requestTypes.push("g");
            }
            if (!requests.length) return;
            const results = await Promise.all(requests);
            if (requestId !== hoverRequestId || modeAtRequest !== displayMode || drag || touchGesture) return;
            const values = {};
            requestTypes.forEach((type, index) => {
                values[type] = results[index];
            });
            const available = Object.entries(values)
                .filter(([, value]) => Number.isFinite(value.xval) &&
                    Number.isFinite(value.yval));
            if (!available.length) return;
            const yRange = drawGraph.ymax - drawGraph.ymin;
            const plotHeight = canvas.clientHeight - plotBounds.top - plotBounds.bottom;
            const selected = available.reduce((best, candidate) => {
                if (!best) return candidate;
                const candidateDistance = Math.abs(
                    plotBounds.top + plotHeight -
                    ((candidate[1].yval - drawGraph.ymin) / yRange) * plotHeight -
                    point.y
                );
                const bestDistance = Math.abs(
                    plotBounds.top + plotHeight -
                    ((best[1].yval - drawGraph.ymin) / yRange) * plotHeight -
                    point.y
                );
                return candidateDistance < bestDistance ? candidate : best;
            }, null);
            const selectedType = selected[0];
            const selectedValue = selected[1];
            const xval = selectedValue.xval;
            hoverPoint = {
                x: xval,
                fY: selectedType === "f" ? selectedValue.yval : null,
                gY: selectedType === "g" ? selectedValue.yval : null
            };
            showGraphTooltip(
                `(${formatNumber(xval, 6)}, ${formatNumber(selectedValue.yval, 6)})`,
                point
            );
            drawGraph();
        } catch (error) {
            if (requestId === hoverRequestId) {
                hoverPoint = null;
                tooltip.style.display = "none";
                drawGraph();
            }
        }
    }, 45);
}

function rememberExpressionSelection(input = activeInput) {
    savedSelections.set(input, {
        start: input.selectionStart,
        end: input.selectionEnd
    });
}

function focusExpression(input = activeInput, restoreSelection = false) {
    activeInput = input;
    input.focus({ preventScroll: true });
    const selection = savedSelections.get(input);
    if (restoreSelection && selection && document.activeElement === input) {
        input.setSelectionRange(selection.start, selection.end);
    }
}

// KEYPAD START
// Pure insert plans for the math keypad: each returns the plain
// syntax to insert, where the caret lands inside it, and optionally
// the range it replaces. Plain syntax stays the source of truth
// (sin(), sqrt(), abs(), (x+1)/(x-1)); the editor typesets it.
const KEYPAD_TEMPLATES = {
    sin: { text: "sin()", caret: 4 },
    cos: { text: "cos()", caret: 4 },
    tan: { text: "tan()", caret: 4 },
    asin: { text: "asin()", caret: 5 },
    acos: { text: "acos()", caret: 5 },
    atan: { text: "atan()", caret: 5 },
    ln: { text: "ln()", caret: 3 },
    log: { text: "log()", caret: 4 },
    exp: { text: "exp()", caret: 4 },
    sqrt: { text: "sqrt()", caret: 5 },
    abs: { text: "abs()", caret: 4 },
    ePow: { text: "e^()", caret: 3 }
};

// Start of the term ending at caret (for wrapping it as a fraction
// numerator): scan back over balanced parentheses, stopping before
// a top-level + or - (a unary sign belongs to the term).
function keypadTermStart(value, caret) {
    let depth = 0;
    for (let i = caret - 1; i >= 0; i--) {
        const ch = value[i];
        if (ch === ")") depth++;
        else if (ch === "(") {
            if (depth === 0) return i + 1;
            depth--;
        } else if (depth === 0 && "+-=<>,".includes(ch)) {
            const unary = (ch === "+" || ch === "-") &&
                (i === 0 || "+-*/^(".includes(value[i - 1]));
            if (!unary) return i + 1;
        }
    }
    return 0;
}

function keypadEndsWithOperand(value, caret) {
    let i = caret - 1;
    while (i >= 0 && value[i] === " ") i--;
    return i >= 0 && /[0-9A-Za-z_π²)|]/.test(value[i]);
}

// ÷ key: build a stacked fraction. A selection or the term before
// the caret becomes the numerator and the caret lands in the empty
// denominator; with nothing before the caret, an empty fraction is
// inserted and the caret lands in the numerator. ArrowRight (or the
// keypad → key) jumps numerator -> denominator in one press.
function keypadFractionPlan(value, start, end) {
    if (start !== end) {
        const text = `(${value.slice(start, end)})/()`;
        return { text, caretOffset: text.length - 1,
            replaceStart: start, replaceEnd: end };
    }
    if (keypadEndsWithOperand(value, start)) {
        // Inside a bare exponent (x^2 with caret in the 2), keep the
        // fraction inside the exponent: x^((2)/()).
        const exponent = typeof mathEditorExponentAt === "function"
            ? mathEditorExponentAt(value, start) : null;
        if (exponent && !exponent.parenthesized &&
            start > exponent.contentStart && start <= exponent.end) {
            const inner = value.slice(exponent.contentStart, exponent.end);
            const text = `^((${inner})/())`;
            return { text, caretOffset: text.length - 2,
                replaceStart: exponent.start, replaceEnd: exponent.end };
        }
        const termStart = keypadTermStart(value, start);
        const text = `(${value.slice(termStart, start)})/()`;
        return { text, caretOffset: text.length - 1,
            replaceStart: termStart, replaceEnd: start };
    }
    return { text: "()/()", caretOffset: 1,
        replaceStart: start, replaceEnd: end };
}

// x² / x^y keys: apply to the selection or the operand before the
// caret; with neither, start from the variable (x², x^□).
function keypadPowerPlan(value, start, end, kind, variable = "x") {
    const suffix = kind === "square" ? "^2" : "^()";
    if (start !== end) {
        const text = `(${value.slice(start, end)})${suffix}`;
        return { text,
            caretOffset: kind === "square" ? text.length : text.length - 1,
            replaceStart: start, replaceEnd: end };
    }
    if (keypadEndsWithOperand(value, start)) {
        return { text: suffix,
            caretOffset: kind === "square" ? 2 : 2,
            replaceStart: start, replaceEnd: end };
    }
    const text = `${variable}${suffix}`;
    return { text,
        caretOffset: kind === "square" ? text.length : text.length - 1,
        replaceStart: start, replaceEnd: end };
}

// ⌫ key: like keyboard backspace, plus whole-template removal —
// backspacing inside an empty sin()/sqrt()/abs()… or ^() or ()/()
// removes the template instead of leaving "sin" or stray parens,
// and backspacing over "(" pair-deletes its matching ")".
function keypadBackspacePlan(value, start, end) {
    if (start !== end) {
        return { value: value.slice(0, start) + value.slice(end),
            caret: start };
    }
    if (start === 0) return null;
    const before = value.slice(0, start);
    const template = before.match(
        /(?:asin|acos|atan|sin|cos|tan|sqrt|abs|exp|ln|log)\($/);
    if (template && value[start] === ")") {
        const from = start - template[0].length;
        return { value: value.slice(0, from) + value.slice(start + 1),
            caret: from };
    }
    if (before.endsWith("^(") && value[start] === ")") {
        return { value: value.slice(0, start - 2) + value.slice(start + 1),
            caret: start - 2 };
    }
    if (before.endsWith("(") && value.slice(start) === ")/()") {
        return { value: value.slice(0, start - 1) + value.slice(start + 4),
            caret: start - 1 };
    }
    if (before.endsWith("()/(") && value[start] === ")") {
        return { value: value.slice(0, start - 4) + value.slice(start + 1),
            caret: start - 4 };
    }
    if (value[start - 1] === "(") {
        let depth = 1;
        let close = start;
        while (close < value.length && depth > 0) {
            if (value[close] === "(") depth++;
            else if (value[close] === ")") depth--;
            close++;
        }
        if (depth === 0) {
            return {
                value: value.slice(0, start - 1) +
                    value.slice(start, close - 1) + value.slice(close),
                caret: start - 1
            };
        }
    }
    return { value: value.slice(0, start - 1) + value.slice(start),
        caret: start - 1 };
}
// KEYPAD END

function insertAtExpressionSelection(text, caretOffset = text.length,
                                     replaceRange = null) {
    const input = activeInput;
    const savedSelection = savedSelections.get(input) || {
        start: input.value.length,
        end: input.value.length
    };
    const selection = replaceRange || (document.activeElement === input
        ? { start: input.selectionStart, end: input.selectionEnd }
        : savedSelection);
    const start = Math.max(0, Math.min(selection.start, input.value.length));
    const end = Math.max(start, Math.min(selection.end, input.value.length));
    if (input.maxLength > 0 &&
        input.value.length - (end - start) + text.length > input.maxLength) {
        focusExpression(input);
        input.setSelectionRange(start, end);
        fResult.textContent = t("characterLimit")(input.maxLength);
        rememberExpressionSelection(input);
        return;
    }
    input.setRangeText(text, start, end, "end");
    focusExpression(input);
    const caret = start + caretOffset;
    input.setSelectionRange(caret, caret);
    rememberExpressionSelection(input);
}

function activeExpressionSelection(input = activeInput) {
    const savedSelection = savedSelections.get(input) || {
        start: input.value.length,
        end: input.value.length
    };
    return document.activeElement === input
        ? { start: input.selectionStart, end: input.selectionEnd }
        : savedSelection;
}

function applyKeypadPlan(plan) {
    insertAtExpressionSelection(plan.text, plan.caretOffset,
        { start: plan.replaceStart, end: plan.replaceEnd });
}

function moveExpressionCaret(direction) {
    const input = activeInput;
    const { start, end } = activeExpressionSelection(input);
    const target = start !== end
        ? (direction < 0 ? start : end)
        : mathEditorNextCaret(input.value, start, direction);
    focusExpression(input);
    input.setSelectionRange(target, target);
    rememberExpressionSelection(input);
}

function backspaceExpression() {
    const input = activeInput;
    const { start, end } = activeExpressionSelection(input);
    const plan = keypadBackspacePlan(input.value, start, end);
    if (plan) {
        input.setRangeText(plan.value, 0, input.value.length, "start");
        focusExpression(input);
        input.setSelectionRange(plan.caret, plan.caret);
    } else {
        focusExpression(input);
        input.setSelectionRange(start, start);
    }
    rememberExpressionSelection(input);
}

function beginTouchGesture(touches) {
    const rect = canvas.getBoundingClientRect();
    if (touches.length >= 2) {
        const first = touches[0];
        const second = touches[1];
        touchGesture = {
            type: "pinch",
            centerX: (first.clientX + second.clientX) / 2 - rect.left,
            distance: Math.max(1, Math.hypot(
                second.clientX - first.clientX,
                second.clientY - first.clientY
            ))
        };
        return;
    }

    if (touches.length === 1) {
        touchGesture = {
            type: "pan",
            startX: touches[0].clientX - rect.left,
            startY: touches[0].clientY - rect.top,
            xmin: view.xmin,
            xmax: view.xmax
        };
    } else {
        touchGesture = null;
    }
}

function applyPendingTouchMove() {
    const touches = pendingTouchPoints;
    pendingTouchPoints = null;
    if (!touchGesture || !touches || !touches.length) return;

    const rect = canvas.getBoundingClientRect();
    const plotWidth = rect.width - plotBounds.left - plotBounds.right;
    if (plotWidth <= 0) return;

    if (touchGesture.type === "pan" && touches.length === 1) {
        const touchX = touches[0].clientX - rect.left;
        const shift = (touchX - touchGesture.startX) / plotWidth *
            (touchGesture.xmax - touchGesture.xmin);
        if (shift !== 0) {
            setView(touchGesture.xmin - shift, touchGesture.xmax - shift);
            touchViewChanged = true;
            drawGraph();
        }
        return;
    }

    if (touchGesture.type !== "pinch" || touches.length < 2) return;
    const first = touches[0];
    const second = touches[1];
    const centerX = (first.clientX + second.clientX) / 2 - rect.left;
    const distance = Math.max(1, Math.hypot(
        second.clientX - first.clientX,
        second.clientY - first.clientY
    ));
    const oldRange = view.xmax - view.xmin;
    const oldRatio = Math.max(0, Math.min(1,
        (touchGesture.centerX - plotBounds.left) / plotWidth));
    const anchorX = view.xmin + oldRatio * oldRange;
    const newRange = Math.max(1e-6, Math.min(1e6,
        oldRange * touchGesture.distance / distance));
    const newRatio = Math.max(0, Math.min(1,
        (centerX - plotBounds.left) / plotWidth));
    const newXmin = anchorX - newRatio * newRange;

    if (newRange !== oldRange || newXmin !== view.xmin) {
        setView(newXmin, newXmin + newRange);
        touchViewChanged = true;
        drawGraph();
    }
    touchGesture.centerX = centerX;
    touchGesture.distance = distance;
}

function flushPendingTouchMove() {
    if (touchFrameId) {
        window.cancelAnimationFrame(touchFrameId);
        touchFrameId = 0;
    }
    applyPendingTouchMove();
}

canvas.addEventListener("touchstart", event => {
    cancelCurveReveal();
    flushPendingTouchMove();
    if (!touchGesture) touchViewChanged = false;
    beginTouchGesture(event.touches);
    touchWasTap = event.touches.length === 1;
    drag = null;
    hoverPoint = null;
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    tooltip.style.display = "none";
}, { passive: false });

canvas.addEventListener("touchmove", event => {
    if (!touchGesture || !event.touches.length) return;
    if (touchGesture.type === "pan" && event.touches.length === 1) {
        const touch = event.touches[0];
        const deltaX = touch.clientX - (canvas.getBoundingClientRect().left + touchGesture.startX);
        const deltaY = touch.clientY - (canvas.getBoundingClientRect().top + touchGesture.startY);
        if (Math.abs(deltaY) > 8 && Math.abs(deltaY) > Math.abs(deltaX) * 1.15) {
            touchGesture.type = "page-scroll";
            touchWasTap = false;
            return;
        }
    }
    if (touchGesture.type === "page-scroll") return;
    event.preventDefault();
    if (event.touches.length > 1 || touchGesture?.type === "pinch") {
        touchWasTap = false;
    }
    pendingTouchPoints = Array.from(event.touches)
        .slice(0, 2)
        .map(touch => ({ clientX: touch.clientX, clientY: touch.clientY }));
    if (touchFrameId) return;
    touchFrameId = window.requestAnimationFrame(() => {
        touchFrameId = 0;
        applyPendingTouchMove();
    });
}, { passive: false });

canvas.addEventListener("touchend", event => {
    event.preventDefault();
    flushPendingTouchMove();
    if (event.touches.length) {
        beginTouchGesture(event.touches);
        return;
    }
    const wasTap = touchWasTap && touchGesture?.type === "pan" && !touchViewChanged;
    const tapPoint = wasTap && event.changedTouches.length
        ? canvasPoint(event.changedTouches[0], true)
        : null;
    touchGesture = null;
    touchWasTap = false;
    if (tapPoint) requestHover(tapPoint);
    if (touchViewChanged) fetchAndPlot();
    touchViewChanged = false;
}, { passive: false });

canvas.addEventListener("touchcancel", () => {
    flushPendingTouchMove();
    touchGesture = null;
    touchWasTap = false;
    if (touchViewChanged) fetchAndPlot();
    touchViewChanged = false;
});

canvas.addEventListener("wheel", event => {
    cancelCurveReveal();
    event.preventDefault();
    if (Date.now() < fullscreenWheelGuardUntil) return;
    const point = canvasPoint(event);
    const plotWidth = canvas.clientWidth - plotBounds.left - plotBounds.right;
    if (plotWidth <= 0) return;
    const ratio = Math.max(0, Math.min(1, (point.x - plotBounds.left) / plotWidth));
    if (!Number.isFinite(ratio)) return;
    const oldRange = view.xmax - view.xmin;
    const anchorX = view.xmin + ratio * oldRange;
    if (!event.deltaY) return;
    const delta = event.deltaMode === 1 ? event.deltaY * 33
        : event.deltaMode === 2 ? event.deltaY * 400 : event.deltaY;
    const factor = Math.exp(Math.max(-0.7, Math.min(0.7, delta * 0.0016)));
    const newRange = Math.max(1e-6, Math.min(1e6, oldRange * factor));
    setView(anchorX - ratio * newRange, anchorX + (1 - ratio) * newRange);
    drawGraph();
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(fetchAndPlot, 120);
}, { passive: false });

canvas.addEventListener("pointerdown", event => {
    cancelCurveReveal();
    if (event.pointerType === "touch" || event.button !== 0) return;
    const point = canvasPoint(event);
    drag = {
        startX: point.x,
        xmin: view.xmin,
        xmax: view.xmax
    };
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
    hoverPoint = null;
    tooltip.style.display = "none";
});

canvas.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const point = canvasPoint(event);
    if (drag) {
        const plotWidth = canvas.clientWidth - plotBounds.left - plotBounds.right;
        if (plotWidth <= 0) return;
        const shift = (point.x - drag.startX) / plotWidth * (drag.xmax - drag.xmin);
        setView(drag.xmin - shift, drag.xmax - shift);
        drawGraph();
        return;
    }
    requestHover(point);
});

function finishDrag(event) {
    if (event && event.pointerType === "touch") return;
    if (!drag) return;
    const moved = event &&
        Math.abs(canvasPoint(event).x - drag.startX) > 3;
    drag = null;
    canvas.style.cursor = "crosshair";
    if (moved) fetchAndPlot();
}

canvas.addEventListener("pointerup", finishDrag);
canvas.addEventListener("pointercancel", finishDrag);
canvas.addEventListener("pointerleave", event => {
    if (event.pointerType === "touch" || drag) return;
    clearTimeout(hoverTimer);
    ++hoverRequestId;
    hoverPoint = null;
    tooltip.style.display = "none";
    drawGraph();
});

document.getElementById("plotBtn").addEventListener("click", () => {
    fetchAndPlot();
    scrollToGraphOnMobile();
});
/* Sticky mobile plot bar: the Plot action stays within thumb
   reach while the plotter is on screen (Abdelaziz: plot close
   to the user, drawing appears right there in the graph). */
let plotterInView = false;
const plotterSectionEl = document.getElementById("plotter");
function computePlotterInView() {
    if (!plotterSectionEl) return plotterInView;
    const rect = plotterSectionEl.getBoundingClientRect();
    // Any part of the plotter on screen counts. Relying only on
    // IntersectionObserver meant the bar could stay hidden after
    // the Terms dialog closed (no new observer callback, and
    // dialog "close" was never listened to).
    return rect.bottom > 0 && rect.top < window.innerHeight;
}
function updateStickyPlotBar() {
    if (!stickyPlotBar) return;
    plotterInView = computePlotterInView();
    const show = stickyPlotBarShouldShow({
        mobile: window.matchMedia("(max-width: 640px)").matches,
        plotterInView,
        functionMode: workspaceMode === "function",
        dialogOpen: Boolean(document.querySelector("dialog[open]")),
        fullscreen: Boolean(document.fullscreenElement) ||
            document.body.classList.contains("graph-focus-mode") ||
            graphPanel.classList.contains("is-fullscreen")
    });
    if (show && stickyPlotBar.hidden) {
        stickyPlotBar.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() =>
            stickyPlotBar.classList.add("is-visible")));
    } else {
        stickyPlotBar.hidden = !show;
        stickyPlotBar.classList.toggle("is-visible", show);
    }
    document.body.classList.toggle("has-sticky-plot-bar", show);
    // Sit above the iOS native keyboard instead of behind it.
    const vv = window.visualViewport;
    if (show && vv) {
        const keyboard = Math.max(0,
            window.innerHeight - vv.height - vv.offsetTop);
        stickyPlotBar.style.bottom =
            keyboard > 60 ? `${Math.round(keyboard)}px` : "";
    } else {
        stickyPlotBar.style.bottom = "";
    }
}
if (stickyPlotButton) {
    stickyPlotButton.addEventListener("click", () => {
        fetchAndPlot();
        scrollToGraphOnMobile();
    });
}
const plotterSection = plotterSectionEl;
if (plotterSection && "IntersectionObserver" in window) {
    new IntersectionObserver(() => updateStickyPlotBar(),
        { rootMargin: "0px" }).observe(plotterSection);
} else {
    plotterInView = true;
}
let stickyBarFrame = 0;
function scheduleStickyPlotBar() {
    if (stickyBarFrame) return;
    stickyBarFrame = requestAnimationFrame(() => {
        stickyBarFrame = 0;
        updateStickyPlotBar();
    });
}
window.addEventListener("resize", scheduleStickyPlotBar);
window.addEventListener("scroll", scheduleStickyPlotBar,
    { passive: true });
window.addEventListener("orientationchange", scheduleStickyPlotBar);
document.addEventListener("toggle", scheduleStickyPlotBar, true);
document.addEventListener("close", scheduleStickyPlotBar, true);
document.addEventListener("fullscreenchange", scheduleStickyPlotBar);
document.addEventListener("focusin", scheduleStickyPlotBar);
document.addEventListener("focusout", () =>
    setTimeout(scheduleStickyPlotBar, 60));
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize",
        scheduleStickyPlotBar);
    window.visualViewport.addEventListener("scroll",
        scheduleStickyPlotBar);
}
if (keypadToggle) {
    keypadToggle.addEventListener("click", () =>
        requestAnimationFrame(updateStickyPlotBar));
}
workspaceModeButtons.forEach(button =>
    button.addEventListener("click", () =>
        requestAnimationFrame(updateStickyPlotBar)));
updateStickyPlotBar();
document.getElementById("resetBtn").addEventListener("click", () => {
    if (workspaceMode === "sequence") {
        fetchSequenceAndPlot(true);
        return;
    }
    setView(initialView.xmin, initialView.xmax);
    fetchAndPlot();
});
document.getElementById("exportBtn").addEventListener("click", () => {
    exportPng();
});
fullscreenButton.addEventListener("click", () => toggleGraphFullscreen());
document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement === graphPanel) {
        cssFullscreen = false;
        app.classList.remove("is-fullscreen");
        graphPanel.classList.remove("is-fullscreen");
        document.body.classList.add("graph-focus-mode");
    } else {
        document.body.classList.remove("graph-focus-mode");
    }
    syncFullscreenUI();
});
shareButton.addEventListener("click", copyShareUrl);
exportCsvButton.addEventListener("click", () => {
    exportCsv().catch(error => {
        console.error("Unable to export CSV data.", error);
        setGraphActionStatus(t("exportError"), true);
    });
});
valuesTableButton.addEventListener("click", () => {
    valuesDialog.showModal();
    showVariationTable();
});
exportVariationButton.addEventListener("click", exportVariationPng);
valuesCloseButton.addEventListener("click", () => valuesDialog.close());
valuesDialog.addEventListener("click", event => {
    if (event.target === valuesDialog) valuesDialog.close();
});
valuesDialog.addEventListener("close", () => {
    ++valuesTableRequestId;
    valuesGenerateButton.disabled = false;
    valuesTableButton.focus();
});
[valuesStartInput, valuesEndInput, valuesStepInput].forEach(input => {
    input.addEventListener("input", () => {
        ++valuesTableRequestId;
        valuesGenerateButton.disabled = false;
        valuesTableHead.replaceChildren();
        valuesTableBody.replaceChildren();
        valuesTableTsv = "";
        copyValuesButton.disabled = true;
        valuesStatus.textContent = t("valuesResetHint");
    });
});
valuesGenerateButton.addEventListener("click", generateValuesTable);
copyValuesButton.addEventListener("click", copyValuesTable);
gridToggle.addEventListener("click", () => {
    showGrid = !showGrid;
    updateGraphToggle(gridToggle, showGrid);
    drawGraph();
});
integralToggle.addEventListener("click", () => {
    showIntegralArea = !showIntegralArea;
    updateGraphToggle(integralToggle, showIntegralArea);
    drawGraph();
});
clearHistoryButton.addEventListener("click", () => {
    expressionHistoryItems = [];
    try {
        localStorage.removeItem(expressionHistoryStorageKey);
        historyStatus.textContent = "";
    } catch (error) {
        console.error("Unable to clear expression history.", error);
        historyStatus.textContent = t("historyClearError");
    }
    renderExpressionHistory();
});
zoomInButton.addEventListener("click", () => zoomByFactor(0.75));
canvas.addEventListener("keydown", event => {
    const range = view.xmax - view.xmin;
    if (!Number.isFinite(range) || range <= 0) return;
    const step = range * 0.1;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        const shift = event.key === "ArrowLeft" ? -step : step;
        setView(view.xmin + shift, view.xmax + shift);
        drawGraph();
        clearTimeout(zoomTimer);
        zoomTimer = setTimeout(fetchAndPlot, 120);
        event.preventDefault();
    } else if (event.key === "+" || event.key === "=") {
        zoomByFactor(0.75);
        event.preventDefault();
    } else if (event.key === "-" || event.key === "_") {
        zoomByFactor(1.3333333333333333);
        event.preventDefault();
    }
});
zoomOutButton.addEventListener("click", () => zoomByFactor(1.33));
addGButton.addEventListener("click", () => {
    gExpressionRow.style.removeProperty("display");
    gExpressionRow.hidden = false;
    gDerivativeToggle.hidden = false;
        areaBetweenToggle.hidden = false;
    addGButton.style.removeProperty("display");
    addGButton.hidden = true;
    addGButton.setAttribute("aria-expanded", "true");
    updateParameterAvailability();
    updateGResultPending();
    focusExpression(gExprInput, true);
});
removeGButton.addEventListener("click", () => {
    gExpressionRow.style.removeProperty("display");
    gExpressionRow.hidden = true;
    gDerivativeToggle.hidden = true;
            areaBetweenToggle.hidden = true;
    showGDerivativeInput.checked = false;
    addGButton.style.removeProperty("display");
    addGButton.hidden = false;
    addGButton.setAttribute("aria-expanded", "false");
    gExprInput.value = "";
    gData = null;
    displayMode = "both";
    updateParameterAvailability();
    updateGResultPending();
    updateAnalysisActiveCount();
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    tooltip.style.display = "none";
    activeInput = exprInput;
    focusExpression(exprInput, true);
    drawGraph();
    fetchAndPlot();
});
guideOpenButton.addEventListener("click", () => {
    guideDialog.showModal();
    guideScroll.scrollTop = 0;
});
guideCloseButton.addEventListener("click", () => guideDialog.close());
guideDialog.addEventListener("click", event => {
    if (event.target === guideDialog) guideDialog.close();
});
guideDialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        event.preventDefault();
        guideDialog.close();
    }
});
guideDialog.addEventListener("close", () => {
    guideScroll.scrollTop = 0;
    guideOpenButton.focus();
});
[showDerivativeInput, showGDerivativeInput, showConcavityInput, showKeyPointsInput,
 showExtremaInput, showAreaBetweenInput]
    .forEach(input => {
        input.addEventListener("change", () => {
            updateAnalysisActiveCount();
            const needsData =
                (input === showDerivativeInput && input.checked &&
                 currentData && !currentData.derivativePoints.length) ||
                (input === showGDerivativeInput && input.checked &&
                 gData && !gData.derivativePoints.length) ||
                (input === showConcavityInput && input.checked &&
                 currentData && !currentData.secondDerivativePoints.length);
            if (needsData) fetchAndPlot();
            else drawGraph();
        });
    });
showTangentInput.addEventListener("change", () => {
    updateAnalysisActiveCount();
    updateTangentResult();
    drawGraph();
});
workspaceModeButtons.forEach(button => {
    button.addEventListener("click", () => setWorkspaceMode(button.dataset.workspaceMode));
});
sequenceTypeButtons.forEach(button => {
    button.addEventListener("click", () => {
        setSequenceType(button.dataset.sequenceType);
        // Fit only the first time; edits keep the user's zoom.
        if (workspaceMode === "sequence") {
            fetchSequenceAndPlot(!sequenceData);
        }
    });
});
sequencePlotButton.addEventListener("click", () => {
    fetchSequenceAndPlot(true);
    scrollToGraphOnMobile();
});
angleModeButtons.forEach(button => {
    button.addEventListener("click", () => {
        angleMode = button.dataset.angle;
        updateAngleModeUI();
        updateAdvancedActiveCount();
        fetchAndPlot();
    });
});
integrationAutoButton.addEventListener("click", () => {
    integrationAuto = !integrationAuto;
    integrationAutoButton.classList.toggle("is-active", integrationAuto);
    integrationAutoButton.setAttribute("aria-pressed", String(integrationAuto));
    intMinInput.disabled = integrationAuto;
    intMaxInput.disabled = integrationAuto;
    updateAdvancedActiveCount();
    if (integrationAuto) setView(view.xmin, view.xmax);
    fetchAndPlot();
});
yAxisModeToggle.addEventListener("click", () => {
    yAxisAuto = !yAxisAuto;
    updateYAxisModeUI();
    updateAdvancedActiveCount();
    drawGraph();
});
[yminInput, ymaxInput].forEach(input => {
    input.addEventListener("input", drawGraph);
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") drawGraph();
    });
});
[intMinInput, intMaxInput].forEach(input => {
    input.addEventListener("input", () => {
        if (integrationAuto) return;
        clearTimeout(settingsPlotTimer);
        settingsPlotTimer = setTimeout(fetchAndPlot, 180);
    });
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") fetchAndPlot();
    });
});
graphModeButtons.forEach(button => {
    button.addEventListener("click", () => setDisplayMode(button.dataset.mode));
});
function toggleMathKeyboard(input) {
    if (input) activeInput = input;
    setMathKeyboardExpanded(mathKeyboard.hidden);
}

keypadToggle.addEventListener("click", () => toggleMathKeyboard(exprInput));
sequenceKeypadToggle.addEventListener("click", () => toggleMathKeyboard(sequenceExprInput));
mathKeyboard.querySelectorAll("button").forEach(button => {
    // Keep focus (and the caret) in the expression field on tap:
    // pointerdown preventDefault stops the focus steal on touch and
    // mouse alike, while the click still fires.
    button.addEventListener("pointerdown", event => event.preventDefault());
    button.addEventListener("mousedown", event => event.preventDefault());
    button.addEventListener("click", () => {
        const action = button.dataset.keyAction;
        if (action === "fraction" || action === "square" ||
            action === "power") {
            const { start, end } = activeExpressionSelection();
            const variable = workspaceMode === "sequence"
                ? sequenceType === "recursive" ? "u" : "n"
                : "x";
            applyKeypadPlan(action === "fraction"
                ? keypadFractionPlan(activeInput.value, start, end)
                : keypadPowerPlan(activeInput.value, start, end,
                    action, variable));
        } else if (action === "left" || action === "right") {
            moveExpressionCaret(action === "left" ? -1 : 1);
        } else if (action === "backspace") {
            backspaceExpression();
        } else if (action === "clear") {
            const input = activeInput;
            input.setRangeText("", 0, input.value.length, "start");
            focusExpression(input);
            input.setSelectionRange(0, 0);
            rememberExpressionSelection(input);
        } else if (action === "plot") {
            focusExpression(activeInput, true);
            fetchAndPlot();
            scrollToGraphOnMobile();
        } else {
            const text = button.hasAttribute("data-insert-variable")
                ? (workspaceMode === "sequence"
                    ? sequenceType === "recursive" ? "u" : "n"
                    : "x")
                : button.dataset.insert;
            insertAtExpressionSelection(
                text,
                Number(button.dataset.caret || text.length)
            );
        }
    });
});
document.querySelectorAll(".preset").forEach(button => {
    button.addEventListener("click", () => {
        exprInput.value = button.dataset.fn;
        rememberExpressionSelection(exprInput);
        fetchAndPlot();
        scrollToGraphOnMobile();
    });
});
document.querySelectorAll(".sequence-preset").forEach(button => {
    button.addEventListener("click", () => {
        const preset = button.dataset.sequencePreset;
        if (preset === "recursive") {
            setSequenceType("recursive");
            sequenceExprInput.value = "0.5u + 2";
            sequenceU0Input.value = "0";
        } else {
            setSequenceType("explicit");
            sequenceExprInput.value = preset === "alternating"
                ? "(−1)^n ÷ (n + 1)"
                : "1 ÷ (n + 1)";
        }
        sequenceNminInput.value = "0";
        sequenceNmaxInput.value = "20";
        sequenceEvalNInput.value = "5";
        rememberExpressionSelection(sequenceExprInput);
        if (workspaceMode === "sequence") fetchSequenceAndPlot(true);
        scrollToGraphOnMobile();
    });
});

[exprInput, gExprInput].forEach(input => {
    input.addEventListener("focus", () => {
        activeInput = input;
        rememberExpressionSelection(input);
    });
    ["click", "keyup", "select", "input", "blur"].forEach(eventName => {
        input.addEventListener(eventName, () => rememberExpressionSelection(input));
    });
});
gExprInput.addEventListener("input", () => {
    clearExpressionError();
    gData = null;
    if (!gExprInput.value.trim()) displayMode = "both";
    updateParameterAvailability();
    updateGResultPending();
    ++hoverRequestId;
    clearTimeout(hoverTimer);
    tooltip.style.display = "none";
    drawGraph();
    scheduleAutoPlot();
});
sequenceExprInput.addEventListener("focus", () => {
    activeInput = sequenceExprInput;
    rememberExpressionSelection(sequenceExprInput);
});
["click", "keyup", "select", "input", "blur"].forEach(eventName => {
    sequenceExprInput.addEventListener(eventName, () =>
        rememberExpressionSelection(sequenceExprInput));
});
function scheduleSequencePlot() {
    clearTimeout(settingsPlotTimer);
    settingsPlotTimer = setTimeout(() => {
        if (workspaceMode === "sequence") fetchSequenceAndPlot(true);
    }, 180);
}
[sequenceExprInput, sequenceNminInput, sequenceNmaxInput, sequenceEvalNInput, sequenceU0Input]
    .forEach(input => {
        input.addEventListener("input", () => {
            if (sequenceType === "recursive" &&
                input === sequenceNmaxInput &&
                Number(sequenceEvalNInput.value) > Number(sequenceNmaxInput.value)) {
                sequenceEvalNInput.value = sequenceNmaxInput.value;
            }
            if (input === sequenceExprInput && !sequenceExprInput.value.trim()) {
                hasSequenceResults = false;
                updateResultBarVisibility();
            }
            if (workspaceMode === "sequence") scheduleSequencePlot();
        });
        input.addEventListener("keydown", event => {
            if (event.key === "Enter" && workspaceMode === "sequence") {
                fetchSequenceAndPlot(true);
                scrollToGraphOnMobile();
            }
        });
    });
exprInput.addEventListener("input", () => {
    clearExpressionError();
    updateTryExamples();
    if (!exprInput.value.trim()) {
        hasFunctionResults = false;
        updateResultBarVisibility();
    }
    updateParameterAvailability();
    scheduleAutoPlot();
});
exprInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        fetchAndPlot();
        scrollToGraphOnMobile();
    }
});
[gExprInput, xminInput, xmaxInput, xvalInput].forEach(input => {
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            fetchAndPlot();
            scrollToGraphOnMobile();
        }
    });
});
[xminInput, xmaxInput, xvalInput].forEach(input => {
    input.addEventListener("input", scheduleAutoPlot);
});

sidebarToggleButton.addEventListener("click", () => {
    const isCollapsed = controlsPanel.classList.toggle("is-collapsed");
    sidebarToggleButton.setAttribute("aria-expanded", String(!isCollapsed));
    sidebarToggleButton.setAttribute(
        "aria-label",
        isCollapsed ? t("showInspector") : t("hideInspector")
    );
    window.requestAnimationFrame(resizeCanvas);
});

window.addEventListener("resize", () => { resizeCanvas(); updateResultBarFade(); });
window.addEventListener("orientationchange", () => {
    window.setTimeout(resizeCanvas, 60);
    window.setTimeout(resizeCanvas, 300);
});
if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resizeCanvas);
}
window.addEventListener("keydown", event => {
    if (event.key === "Escape" && cssFullscreen) {
        setCssFullscreen(false);
    }
});
document.addEventListener("click", event => {
    graphMenus.forEach(menu => {
        if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
});
document.addEventListener("keydown", event => {
    if (event.key === "/" && !event.metaKey && !event.ctrlKey &&
        !event.altKey) {
        const target = event.target;
        const typing = target && (target.isContentEditable ||
            ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
        if (!typing && !document.querySelector("dialog[open]")) {
            event.preventDefault();
            focusExpression(
                workspaceMode === "sequence" ? sequenceExprInput : exprInput,
                true);
        }
        return;
    }
    if (event.key !== "Escape") return;
    graphMenus.forEach(menu => {
        if (!menu.open) return;
        menu.open = false;
        if (!document.querySelector("dialog[open]")) {
            menu.querySelector("summary").focus();
        }
    });
});
if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
}
resizeCanvas();
updateAngleModeUI();
updateWorkspaceModeUI();
setSequenceType("explicit");
updateYAxisModeUI();
updateGraphToggle(gridToggle, showGrid);
updateGraphToggle(integralToggle, showIntegralArea);
updateAnalysisActiveCount();
updateAdvancedActiveCount();
typesetStaticMathLabels();
loadExpressionHistory();
restoreSharedGraphState();
restoreLastState();
updateTryExamples();
MathEngine.initialize();
window.addEventListener("pagehide", () => MathEngine.releaseBuffers());
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        // iOS may have discarded the canvas backing store while
        // backgrounded; force a resize + redraw on return.
        resizeCanvas();
        return;
    }
    const wasPlaying = hasPlayingParameters();
    stopParameterAnimations();
    if (wasPlaying) ++plotRequestId;
});
try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    if (savedLanguage === "fr" || savedLanguage === "en") {
        currentLanguage = savedLanguage;
    }
} catch (error) {
    console.error("Unable to load language preference.", error);
}
applyLanguage(currentLanguage);
langFrButton.addEventListener("click", () => setLanguage("fr"));
langEnButton.addEventListener("click", () => setLanguage("en"));

/* ---------- Conditions d'utilisation / Terms of Use ---------- */
(function initTerms() {
    const TERMS_VERSION = "2";
    const TERMS_KEY = "c-math-plotter-terms-accepted";
    const dialog = document.getElementById("termsDialog");
    const acceptButton = document.getElementById("termsAcceptButton");
    const closeButton = document.getElementById("termsCloseButton");
    const closeLink = document.getElementById("termsCloseLink");
    const footerButton = document.getElementById("footerTermsBtn");
    if (!dialog || !acceptButton) return;
    const hasAccepted = () => {
        try { return localStorage.getItem(TERMS_KEY) === TERMS_VERSION; }
        catch (error) { return false; }
    };
    const openTerms = () => {
        if (dialog.open) return;
        if (closeButton) closeButton.hidden = !hasAccepted();
        if (closeLink) closeLink.hidden = !hasAccepted();
        dialog.showModal();
        acceptButton.focus();
    };
    acceptButton.addEventListener("click", () => {
        try { localStorage.setItem(TERMS_KEY, TERMS_VERSION); } catch (error) { /* private mode: accept for this session */ }
        if (closeButton) closeButton.hidden = false;
        if (closeLink) closeLink.hidden = false;
        dialog.close();
    });
    if (closeButton) closeButton.addEventListener("click", () => { if (hasAccepted()) dialog.close(); });
    if (closeLink) closeLink.addEventListener("click", () => { if (hasAccepted()) dialog.close(); });
    // Esc / backdrop must not bypass the first acceptance.
    dialog.addEventListener("cancel", event => { if (!hasAccepted()) event.preventDefault(); });
    dialog.addEventListener("click", event => {
        if (event.target === dialog && hasAccepted()) dialog.close();
    });
    if (footerButton) footerButton.addEventListener("click", openTerms);
    if (!hasAccepted()) openTerms();
})();

/* ---------- Pied de page : boutons du footer ---------- */
(function initFooter() {
    const footerGuideButton = document.getElementById("footerGuideBtn");
    const footerValuesButton = document.getElementById("footerValuesBtn");
    const footerTopButton = document.getElementById("footerTopBtn");
    const dashboard = document.querySelector(".dashboard");
    const footerActionButtons = document.querySelectorAll("[data-footer-action]");
    document.querySelectorAll("[data-mobile-footer]").forEach(button => {
        button.addEventListener("click", () => {
            const target = button.dataset.mobileFooter;
            if (target === "guide") {
                if (guideDialog.open) return;
                guideDialog.showModal();
                guideScroll.scrollTop = 0;
                guideDialog.addEventListener("close", () => button.focus(), { once: true });
            } else if (target === "values") {
                if (valuesDialog.open) return;
                if (workspaceMode === "sequence") setWorkspaceMode("function");
                valuesTableButton.click();
                valuesDialog.addEventListener("close", () => button.focus(), { once: true });
            } else if (target === "terms") {
                const termsButton = document.getElementById("footerTermsBtn");
                if (termsButton) termsButton.click();
            }
        });
    });
    if (footerGuideButton) {
        footerGuideButton.addEventListener("click", () => {
            if (guideDialog.open) return;
            guideDialog.showModal();
            guideScroll.scrollTop = 0;
            // après fermeture, le focus revient sur le bouton du footer
            guideDialog.addEventListener("close", () => footerGuideButton.focus(), { once: true });
        });
    }

    if (footerValuesButton) {
        footerValuesButton.addEventListener("click", () => {
            if (valuesDialog.open) return;
            // le tableau de variation concerne les fonctions, pas les suites
            if (workspaceMode === "sequence") setWorkspaceMode("function");
            valuesTableButton.click();
            valuesDialog.addEventListener("close", () => footerValuesButton.focus(), { once: true });
        });
    }

    if (footerTopButton) {
        const syncTopButton = () => {
            footerTopButton.classList.toggle("is-visible", window.scrollY > 400);
        };
        window.addEventListener("scroll", syncTopButton, { passive: true });
        syncTopButton();
        footerTopButton.addEventListener("click", () => {
            const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
        });
    }

    footerActionButtons.forEach(button => {
        button.addEventListener("click", async () => {
            const action = button.dataset.footerAction;
            const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            dashboard.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });

            if (action === "function" || action === "sequence") {
                await setWorkspaceMode(action);
            } else if (action === "export-png") {
                document.getElementById("exportBtn").click();
            } else if (action === "export-csv") {
                if (workspaceMode === "sequence") await setWorkspaceMode("function");
                exportCsvButton.click();
            } else {
                if (workspaceMode === "sequence") await setWorkspaceMode("function");
                document.getElementById("analysisAccordion").open = true;
                if (action === "derivative" && !showDerivativeInput.checked) showDerivativeInput.click();
                if (action === "integral" && !showIntegralArea) integralToggle.click();
                if (action === "tangent" && !showTangentInput.checked) showTangentInput.click();
                if (action === "concavity" && !showConcavityInput.checked) showConcavityInput.click();
            }

        });
    });
})();

// ============================================================
// Outils bac & fac : étude complète, suites (analyse),
// nombres complexes, probabilités. Frontend only, numeric.
// ============================================================
// TOOLS START
function parseComplexRaw(text) {
    if (typeof text !== "string" || text.length > 64) return null;
    let s = text.trim().toLowerCase().replace(/\s+/g, "")
        .replace(/,/g, ".").replace(/−/g, "-");
    if (!s) return null;
    if (s === "i" || s === "+i") return { re: 0, im: 1 };
    if (s === "-i") return { re: 0, im: -1 };
    const num = "[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
    let m = s.match(new RegExp(`^(${num})$`));
    if (m) return { re: parseFloat(m[1]), im: 0 };
    m = s.match(new RegExp(`^(${num})?i$`));
    if (m) return { re: 0, im: m[1] === undefined || m[1] === "+" ? 1
        : m[1] === "-" ? -1 : parseFloat(m[1]) };
    m = s.match(new RegExp(`^(${num})([+-](?:\\d+(?:\\.\\d*)?|\\.\\d+)?)i$`));
    if (m) {
        const imPart = m[2] === "+" ? 1 : m[2] === "-" ? -1
            : parseFloat(m[2]);
        return { re: parseFloat(m[1]), im: imPart };
    }
    m = s.match(new RegExp(`^(${num})i([+-](?:\\d+(?:\\.\\d*)?|\\.\\d+))$`));
    if (m) return { re: parseFloat(m[2]), im: parseFloat(m[1]) };
    return null;
}
function parseComplex(text) {
    const z = parseComplexRaw(text);
    // Reject Infinity (huge digit strings) and magnitudes whose
    // products/squares would overflow in complexOps/complexInfo.
    if (!z || !Number.isFinite(z.re) || !Number.isFinite(z.im) ||
        Math.abs(z.re) > 1e150 || Math.abs(z.im) > 1e150) return null;
    return z;
}
function complexOps(z, w) {
    const add = { re: z.re + w.re, im: z.im + w.im };
    const sub = { re: z.re - w.re, im: z.im - w.im };
    const mul = { re: z.re * w.re - z.im * w.im,
        im: z.re * w.im + z.im * w.re };
    const den = w.re * w.re + w.im * w.im;
    const div = den === 0 ? null : {
        re: (z.re * w.re + z.im * w.im) / den,
        im: (z.im * w.re - z.re * w.im) / den
    };
    return { add, sub, mul, div };
}
function complexInfo(z) {
    const modulus = Math.hypot(z.re, z.im);
    const argument = modulus === 0 ? null : Math.atan2(z.im, z.re);
    const den = z.re * z.re + z.im * z.im;
    return {
        modulus,
        argument,
        conjugate: { re: z.re, im: -z.im },
        inverse: den === 0 ? null
            : { re: z.re / den, im: -z.im / den }
    };
}
function logGamma(x) {
    const c = [0.99999999999980993, 676.5203681218851,
        -1259.1392167224028, 771.32342877765313,
        -176.61502916214059, 12.507343278686905,
        -0.13857109526572012, 9.9843695780195716e-6,
        1.5056327351493116e-7];
    if (x < 0.5) {
        return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * x)) -
            logGamma(1 - x);
    }
    x -= 1;
    let a = c[0];
    const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += c[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) -
        t + Math.log(a);
}
function binomialPmf(n, p, k) {
    if (k < 0 || k > n) return 0;
    if (p === 0) return k === 0 ? 1 : 0;
    if (p === 1) return k === n ? 1 : 0;
    return Math.exp(logGamma(n + 1) - logGamma(k + 1) -
        logGamma(n - k + 1) + k * Math.log(p) +
        (n - k) * Math.log(1 - p));
}
function binomialCdf(n, p, k) {
    let s = 0;
    for (let i = 0; i <= Math.min(k, n); i++) s += binomialPmf(n, p, i);
    return Math.min(1, s);
}
function poissonPmf(lambda, k) {
    if (k < 0) return 0;
    return Math.exp(-lambda + k * Math.log(lambda) - logGamma(k + 1));
}
function poissonCdf(lambda, k) {
    let s = 0;
    // Cap the loop: an unbounded k (typed in the UI) froze the tab.
    // Past 10000 terms the tail is 0 for any UI lambda (<= 200).
    const last = Math.min(k, 10000);
    for (let i = 0; i <= last; i++) s += poissonPmf(lambda, i);
    return Math.min(1, s);
}
function erfApprox(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) +
        1.421413741) * t - 0.284496736) * t + 0.254829592) * t *
        Math.exp(-ax * ax);
    return sign * y;
}
function normalCdf(mu, sigma, x) {
    return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}
function normalPdf(mu, sigma, x) {
    const z = (x - mu) / sigma;
    return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}
function analyzeSequenceTerms(terms) {
    // terms: [{n, u}] finite values only are used.
    const vals = terms.filter(term => Number.isFinite(term.u));
    if (vals.length < 2) return null;
    let inc = true, dec = true, constant = true;
    for (let i = 1; i < vals.length; i++) {
        const d = vals[i].u - vals[i - 1].u;
        const eps = 1e-12 * Math.max(1, Math.abs(vals[i].u));
        if (d < -eps) inc = false;
        if (d > eps) dec = false;
        if (Math.abs(d) > eps) constant = false;
    }
    const sum = vals.reduce((acc, term) => acc + term.u, 0);
    const last = vals[vals.length - 1].u;
    const prev = vals[vals.length - 2].u;
    const tail = vals.slice(-6).map(term => term.u);
    const tailSpread = Math.max(...tail) - Math.min(...tail);
    let limit = null, diverges = false;
    if (Math.abs(last) > 1e6 && Math.abs(last) > Math.abs(prev)) {
        diverges = true;
    } else if (tailSpread < 1e-6 * Math.max(1, Math.abs(last)) ||
        (vals.length >= 8 &&
            Math.abs(last - prev) < 0.02 * Math.max(1e-9,
                Math.abs(vals[1].u - vals[0].u)) &&
            tailSpread < 0.05 * Math.max(1, Math.abs(last)))) {
        limit = last;
    } else if (Math.abs(last) > 100 &&
        Math.abs(last) > 1.5 * Math.abs(vals[Math.floor(vals.length / 2)].u)) {
        diverges = true;
    }
    return {
        monotonicity: constant ? "constant"
            : inc ? "increasing" : dec ? "decreasing" : "none",
        sum, limit, diverges, count: vals.length
    };
}
function studyParity(evaluate) {
    const points = [0.3, 0.7, 1.3, 2.1, 3.7];
    let even = true, odd = true, compared = 0;
    for (const x of points) {
        const fp = evaluate(x), fm = evaluate(-x);
        if (!Number.isFinite(fp) || !Number.isFinite(fm)) continue;
        compared++;
        const tol = 1e-6 * Math.max(1, Math.abs(fp), Math.abs(fm));
        if (Math.abs(fp - fm) > tol) even = false;
        if (Math.abs(fp + fm) > tol) odd = false;
    }
    if (!compared) return "unknown";
    if (even && !odd) return "even";
    if (odd && !even) return "odd";
    if (even && odd) return "even";
    return "neither";
}
function studyObliqueAsymptote(evaluate, side) {
    // side: +1 for x->+inf, -1 for x->-inf. Returns {a,b} or null.
    // Slope from a difference quotient (converges far faster than
    // f(x)/x for rational functions), intercept from f(x)-a*x.
    const slopeAt = X => (evaluate(2 * X) - evaluate(X)) / X;
    const X1 = side * 1e4, X2 = side * 1e5;
    const a1 = slopeAt(X1), a = slopeAt(X2);
    if (!Number.isFinite(a1) || !Number.isFinite(a)) return null;
    if (Math.abs(a) < 1e-9) return null;
    if (Math.abs(a - a1) > 1e-4 * Math.max(1, Math.abs(a))) return null;
    const b1 = evaluate(X1) - a * X1;
    const b = evaluate(X2) - a * X2;
    if (!Number.isFinite(b1) || !Number.isFinite(b)) return null;
    if (Math.abs(b - b1) > 1e-3 * Math.max(1, Math.abs(b))) return null;
    return { a, b };
}
function studyRoots(evaluate, lo = -50, hi = 50, steps = 4000) {
    // Returns an array of roots (closest to 0 first capped at 12,
    // displayed ascending), or null when f is 0 on a whole sampled
    // interval (e.g. f = 0) where listing points would be wrong.
    const roots = [];
    let zeroRun = 0, maxZeroRun = 0;
    let prevX = lo, prevY = evaluate(lo);
    for (let i = 1; i <= steps; i++) {
        const x = lo + (hi - lo) * i / steps;
        const y = evaluate(x);
        if (y === 0) { zeroRun++; maxZeroRun = Math.max(maxZeroRun, zeroRun); }
        else zeroRun = 0;
        if (Number.isFinite(prevY) && Number.isFinite(y) &&
            prevY !== 0 && Math.sign(prevY) !== Math.sign(y) &&
            Math.abs(prevY) < 1e6 && Math.abs(y) < 1e6) {
            let a = prevX, b = x, fa = prevY;
            for (let j = 0; j < 40; j++) {
                const mid = (a + b) / 2, fm = evaluate(mid);
                if (!Number.isFinite(fm)) break;
                if (Math.sign(fm) === Math.sign(fa)) { a = mid; fa = fm; }
                else b = mid;
            }
            const root = (a + b) / 2;
            const rootY = evaluate(root);
            if (Number.isFinite(rootY) && Math.abs(rootY) < 1e-4 &&
                !roots.some(r => Math.abs(r - root) < 1e-3)) {
                roots.push(root);
            }
        }
        if (y === 0 && Number.isFinite(y) &&
            !roots.some(r => Math.abs(r - x) < 1e-3)) roots.push(x);
        prevX = x; prevY = y;
    }
    if (maxZeroRun >= 5) return null;
    return roots
        .sort((a, b) => Math.abs(a) - Math.abs(b))
        .slice(0, 12)
        .sort((a, b) => a - b);
}
function studyInflections(evaluate, lo = -30, hi = 30, steps = 2400) {
    const second = x => {
        const h = 1e-3 * Math.max(1, Math.abs(x));
        const fp = evaluate(x + h), f0 = evaluate(x), fm = evaluate(x - h);
        if (![fp, f0, fm].every(Number.isFinite)) return NaN;
        return (fp - 2 * f0 + fm) / (h * h);
    };
    const points = [];
    let prevX = lo, prevY = second(lo);
    for (let i = 1; i <= steps; i++) {
        const x = lo + (hi - lo) * i / steps;
        const y = second(x);
        if (Number.isFinite(prevY) && Number.isFinite(y) &&
            Math.abs(prevY) > 1e-9 && Math.abs(y) > 1e-9 &&
            Math.sign(prevY) !== Math.sign(y) &&
            Math.abs(prevY) < 1e8 && Math.abs(y) < 1e8) {
            // Refine the f'' sign change by bisection, then reject
            // poles (tan): at a pole the refined point lands on the
            // singularity and f explodes on both sides, unlike a
            // genuine inflection where f stays continuous.
            let a = prevX, b = x, fa2 = prevY;
            for (let j = 0; j < 40; j++) {
                const m = (a + b) / 2, fm = second(m);
                if (!Number.isFinite(fm)) break;
                if (Math.sign(fm) === Math.sign(fa2)) { a = m; fa2 = fm; }
                else b = m;
            }
            const mid = (a + b) / 2;
            const fy = evaluate(mid);
            const d = 0.01;
            const fa = evaluate(mid - d), fb = evaluate(mid + d);
            const continuous = Number.isFinite(fa) &&
                Number.isFinite(fb) && Number.isFinite(fy) &&
                Math.abs(fa - fy) <= 10 + Math.abs(fy) &&
                Math.abs(fb - fy) <= 10 + Math.abs(fy);
            if (Number.isFinite(fy) && continuous &&
                !points.some(p => Math.abs(p.x - mid) < 0.05)) {
                points.push({ x: mid, y: fy });
            }
        }
        if (Number.isFinite(y) && Math.abs(y) > 1e-9) {
            prevX = x; prevY = y;
        }
    }
    return points
        .sort((a, b) => Math.abs(a.x) - Math.abs(b.x))
        .slice(0, 8)
        .sort((a, b) => a.x - b.x);
}
// TOOLS END

(function initBacFacTools() {
    const $ = id => document.getElementById(id);
    const fmt = (v, d = 4) => {
        if (v === null || v === undefined || Number.isNaN(v)) return "—";
        if (!Number.isFinite(v)) return v > 0 ? "+∞" : "−∞";
        return formatVariationNumber(v, 5e-5) ??
            String(Number(v.toFixed(d)));
    };
    const fmtPlain = (v, d = 6) => {
        if (!Number.isFinite(v)) return fmt(v);
        const r = Number(v.toFixed(d));
        return String(r).replace("-", "−");
    };
    const esc = s => String(s).replace(/[&<>"']/g,
        c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;",
            '"': "&quot;", "'": "&#39;" }[c]));

    // Dialog open/close (backdrop click + Esc is native).
    document.querySelectorAll("[data-close-dialog]").forEach(btn => {
        btn.addEventListener("click", () => {
            const dlg = $(btn.dataset.closeDialog);
            if (dlg && dlg.open) dlg.close();
        });
    });
    ["studyDialog", "complexDialog", "probaDialog"].forEach(id => {
        const dlg = $(id);
        if (!dlg) return;
        dlg.addEventListener("click", event => {
            const rect = dlg.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) {
                dlg.close();
            }
        });
    });
    const openDialog = id => {
        const dlg = $(id);
        if (dlg && !dlg.open) dlg.showModal();
    };

    // ---------- Suites : analyse sous le tableau des termes ----------
    const seqAnalysisEl = $("sequenceAnalysis");
    const renderSequenceAnalysis = () => {
        if (!seqAnalysisEl || typeof sequenceData === "undefined" ||
            !sequenceData || !Array.isArray(sequenceData.terms)) {
            if (seqAnalysisEl) seqAnalysisEl.hidden = true;
            return;
        }
        const analysis = analyzeSequenceTerms(sequenceData.terms);
        if (!analysis) { seqAnalysisEl.hidden = true; return; }
        const monoKey = {
            increasing: "seqIncreasing", decreasing: "seqDecreasing",
            constant: "seqConstant", none: "seqNotMonotone"
        }[analysis.monotonicity];
        const limitLine = analysis.diverges
            ? `<li>${esc(t("seqLimit"))} : ${esc(t("seqDiverges"))}</li>`
            : analysis.limit !== null
                ? `<li>${esc(t("seqLimit"))} : lim uₙ ≈ ${fmt(analysis.limit)}</li>`
                : "";
        seqAnalysisEl.innerHTML =
            `<h3>${esc(t("seqAnalysis"))}</h3><ul>` +
            `<li>${esc(t(monoKey))}</li>${limitLine}` +
            `<li>${esc(t("seqSum"))} S ≈ ${fmtPlain(analysis.sum)}</li></ul>`;
        seqAnalysisEl.hidden = false;
    };
    const termsBody = $("sequenceTermsBody");
    if (termsBody && window.MutationObserver) {
        new MutationObserver(renderSequenceAnalysis)
            .observe(termsBody, { childList: true });
    }
    const suitesBtn = $("openSuitesButton");
    if (suitesBtn) suitesBtn.addEventListener("click", async () => {
        if (workspaceMode !== "sequence") {
            await setWorkspaceMode("sequence");
        }
        document.querySelector(".dashboard")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        const input = $("sequenceExpr");
        if (input) input.focus();
    });

    // ---------- Étude complète ----------
    const formatLine = (slope, intercept) => {
        if (Math.abs(slope - Math.round(slope)) < 1e-6) {
            slope = Math.round(slope);
        }
        if (Math.abs(intercept - Math.round(intercept)) < 1e-6) {
            intercept = Math.round(intercept);
        }
        const slopeText = slope === 0 ? ""
            : slope === 1 ? "x"
            : slope === -1 ? "−x"
            : `${fmtPlain(slope, 4)}x`;
        if (!slopeText) return `y = ${fmtPlain(intercept, 4)}`;
        return `y = ${slopeText} ${intercept >= 0 ? "+" : "−"} ` +
            fmtPlain(Math.abs(intercept), 4);
    };
    const derivativeAt = (evaluate, x) => {
        const h = 1e-5 * Math.max(1, Math.abs(x));
        const fp = evaluate(x + h), fm = evaluate(x - h);
        if (!Number.isFinite(fp) || !Number.isFinite(fm)) return NaN;
        return (fp - fm) / (2 * h);
    };
    const renderStudy = () => {
        const content = $("studyContent");
        if (!content) return;
        const hasFunction = workspaceMode !== "sequence" &&
            plottedFunctionExpression &&
            exprInput.value.trim() === plottedFunctionExpression;
        if (!hasFunction || MathEngine.mode !== "wasm") {
            content.innerHTML =
                `<p class="study-note">${esc(t("studyEmpty"))}</p>`;
            return;
        }
        const expression = normalizeMathExpression(
            substituteParameters(plottedFunctionExpression));
        const a = Number(parameterAInput.value);
        const b = Number(parameterBInput.value);
        const angleDegrees = angleMode === "deg";
        const evaluate = x => {
            try {
                const y = MathEngine.evaluatePoint(
                    expression, x, a, b, angleDegrees);
                return y === null || y === undefined ? NaN : Number(y);
            } catch (error) { return NaN; }
        };
        let model = currentVariationModel;
        if (!model) {
            try { model = buildRealDomainVariationModel(evaluate); }
            catch (error) { model = null; }
        }
        if (!model) {
            content.innerHTML =
                `<p class="study-note">${esc(t("studyEmpty"))}</p>`;
            return;
        }
        const nodes = model.nodes;
        const section = (titleKey, items) =>
            `<div class="study-section"><h3>${esc(t(titleKey))}</h3>` +
            (items.length
                ? `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`
                : `<ul><li>${esc(t("studyNone"))}</li></ul>`) + "</div>";

        // Domaine
        const excluded = nodes.filter(n =>
            Number.isFinite(n.x) &&
            (n.kind === "discontinuity" || n.kind === "domain" ||
                n.undefined));
        const leftFinite = Number.isFinite(nodes[0].x);
        const rightFinite = Number.isFinite(nodes[nodes.length - 1].x);
        let domain = "D<sub>f</sub> = ℝ";
        if (leftFinite || rightFinite || excluded.length) {
            const lo = leftFinite ? fmt(nodes[0].x) : "−∞";
            const hi = rightFinite
                ? fmt(nodes[nodes.length - 1].x) : "+∞";
            const loExcluded = leftFinite && excluded.some(
                n => Math.abs(n.x - nodes[0].x) < 1e-9);
            const hiExcluded = rightFinite && excluded.some(
                n => Math.abs(n.x - nodes[nodes.length - 1].x) < 1e-9);
            const innerExcluded = excluded.filter(n =>
                (!leftFinite || Math.abs(n.x - nodes[0].x) >= 1e-9) &&
                (!rightFinite ||
                    Math.abs(n.x - nodes[nodes.length - 1].x) >= 1e-9));
            domain = `D<sub>f</sub> = ${loExcluded || !leftFinite ? "]" : "["}` +
                `${lo} ; ${hi}${hiExcluded || !rightFinite ? "[" : "]"}` +
                (innerExcluded.length
                    ? ` \\ {${innerExcluded.map(n => fmt(n.x)).join(" ; ")}}`
                    : "");
        }
        // Limites
        const limits = [];
        nodes.forEach((node, i) => {
            if (node.kind === "discontinuity" || node.kind === "domain") {
                if (node.leftLabel) limits.push(
                    `lim<sub>x→${fmt(node.x)}<sup>−</sup></sub> f(x) = ${esc(node.leftLabel)}`);
                if (node.rightLabel) limits.push(
                    `lim<sub>x→${fmt(node.x)}<sup>+</sup></sub> f(x) = ${esc(node.rightLabel)}`);
            } else if (i === 0 || i === nodes.length - 1) {
                limits.push(
                    `lim<sub>x→${esc(node.xLabel)}</sub> f(x) = ${esc(node.yLabel ?? "—")}`);
            }
        });
        // Parité / périodicité
        const parity = studyParity(evaluate);
        const parityItems = [esc(t(
            parity === "even" ? "studyEven"
                : parity === "odd" ? "studyOdd" : "studyNeither"))];
        if (/\b(sin|cos|tan)\b/.test(expression)) {
            let periodic = true, compared = 0;
            for (const x of [0.4, 1.1, 2.3]) {
                const f1 = evaluate(x), f2 = evaluate(x + 2 * Math.PI);
                if (!Number.isFinite(f1) || !Number.isFinite(f2)) continue;
                compared++;
                if (Math.abs(f1 - f2) >
                    1e-5 * Math.max(1, Math.abs(f1))) periodic = false;
            }
            if (periodic && compared) {
                parityItems.push(esc(t("studyPeriodic")));
            }
        }
        // Dérivée / variation
        const variationItems = model.intervals.map((interval, i) => {
            const from = nodes[i].xLabel, to = nodes[i + 1].xLabel;
            const arrow = interval.sign > 0 ? "↗"
                : interval.sign < 0 ? "↘" : "→";
            const sign = interval.sign > 0 ? "f′(x) &gt; 0"
                : interval.sign < 0 ? "f′(x) &lt; 0" : "f′(x) = 0";
            return `]${esc(from)} ; ${esc(to)}[ : ${sign}, f ${arrow}`;
        });
        // Asymptotes
        const asymptotes = [];
        excluded.forEach(node => {
            const infiniteSide = [node.leftLabel, node.rightLabel]
                .some(label => label && label.includes("∞"));
            if (infiniteSide) asymptotes.push(
                `${esc(t("studyVertical"))} : x = ${fmt(node.x)}`);
        });
        const firstNode = nodes[0], lastNode = nodes[nodes.length - 1];
        if (!Number.isFinite(firstNode.x) && firstNode.yLabel &&
            !firstNode.yLabel.includes("∞")) {
            asymptotes.push(
                `${esc(t("studyHorizontal"))} : y = ${esc(firstNode.yLabel)} (x → −∞)`);
        }
        if (!Number.isFinite(lastNode.x) && lastNode.yLabel &&
            !lastNode.yLabel.includes("∞")) {
            asymptotes.push(
                `${esc(t("studyHorizontal"))} : y = ${esc(lastNode.yLabel)} (x → +∞)`);
        }
        [[-1, "−∞"], [1, "+∞"]].forEach(([side, label]) => {
            const oblique = studyObliqueAsymptote(evaluate, side);
            if (oblique) asymptotes.push(
                `${esc(t("studyOblique"))} : ${formatLine(oblique.a, oblique.b)} (x → ${label})`);
        });
        // Extrema, racines, inflexions, tangentes
        const extrema = nodes
            .filter(n => n.kind === "min" || n.kind === "max")
            .map(n => `${esc(t(n.kind === "min"
                ? "studyMinimum" : "studyMaximum"))} : f(${fmt(n.x)}) = ${fmt(n.y)}`);
        const foundRoots = studyRoots(evaluate);
        const roots = foundRoots === null
            ? [esc(t("studyRootsAll"))]
            : foundRoots.map(r => `x ≈ ${fmt(r)}`);
        const inflections = studyInflections(evaluate)
            .map(p => `(${fmt(p.x)} ; ${fmt(p.y)})`);
        const tangentPoints = [];
        if (Number.isFinite(evaluate(0))) tangentPoints.push(0);
        nodes.filter(n => n.kind === "min" || n.kind === "max")
            .slice(0, 3).forEach(n => {
                if (!tangentPoints.some(x => Math.abs(x - n.x) < 1e-6)) {
                    tangentPoints.push(n.x);
                }
            });
        const tangents = tangentPoints.map(x0 => {
            const slope = derivativeAt(evaluate, x0);
            const y0 = evaluate(x0);
            if (!Number.isFinite(slope) || !Number.isFinite(y0)) return null;
            const intercept = y0 - slope * x0;
            return `${esc(t("studyTangentAt"))} x₀ = ${fmt(x0)} : ` +
                formatLine(slope, intercept);
        }).filter(Boolean);

        content.innerHTML =
            `<p class="study-expr">f(x) = ${esc(plottedFunctionExpression)}</p>` +
            section("studyDomain", [domain]) +
            section("studyLimits", limits) +
            section("studyParity", parityItems) +
            section("studyDerivative", variationItems) +
            section("studyAsymptotes", asymptotes) +
            section("studyExtrema", extrema) +
            section("studyRoots", roots) +
            section("studyInflection", inflections) +
            section("studyTangents", tangents) +
            `<p class="study-note">${esc(t("studyNumericNote"))}</p>`;
    };
    const studyBtn = $("openStudyButton");
    if (studyBtn) studyBtn.addEventListener("click", () => {
        renderStudy();
        openDialog("studyDialog");
    });
    const studyPrint = $("studyPrintButton");
    if (studyPrint) studyPrint.addEventListener("click",
        () => window.print());
    const studyVariation = $("studyVariationButton");
    if (studyVariation) studyVariation.addEventListener("click", () => {
        const dlg = $("studyDialog");
        if (dlg && dlg.open) dlg.close();
        const variationBtn = $("valuesTableBtn");
        if (variationBtn) variationBtn.click();
    });

    // ---------- Nombres complexes ----------
    const formatComplex = z => {
        const re = fmtPlain(z.re), im = fmtPlain(Math.abs(z.im));
        if (Math.abs(z.im) < 5e-13) return re;
        if (Math.abs(z.re) < 5e-13) {
            return `${z.im < 0 ? "−" : ""}${im === "1" ? "" : im}i`;
        }
        return `${re} ${z.im >= 0 ? "+" : "−"} ${im === "1" ? "" : im}i`;
    };
    const piFraction = angle => {
        if (angle === null) return "";
        const ratio = angle / Math.PI;
        for (let den = 1; den <= 12; den++) {
            const num = Math.round(ratio * den);
            if (Math.abs(ratio - num / den) < 1e-9 && num !== 0) {
                const sign = num < 0 ? "−" : "";
                const absNum = Math.abs(num);
                const numText = absNum === 1 ? "π" : `${absNum}π`;
                return den === 1 ? `${sign}${numText}`
                    : `${sign}${numText}/${den}`;
            }
        }
        return Math.abs(angle) < 1e-12 ? "0" : "";
    };
    const drawComplexPlane = (z, w) => {
        const canvas = $("complexCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);
        const pts = [z, w].filter(Boolean);
        const range = Math.max(2,
            ...pts.map(p => Math.max(Math.abs(p.re), Math.abs(p.im)) * 1.3));
        const sx = v => W / 2 + v / range * (W / 2 - 24);
        const sy = v => H / 2 - v / range * (H / 2 - 24);
        ctx.strokeStyle = "#e8e8ed"; ctx.lineWidth = 1;
        // Adaptive grid step: a huge |z| made range huge and the
        // unit-step loop froze the tab.
        const gridStep = Math.pow(10,
            Math.max(0, Math.floor(Math.log10(range))));
        for (let g = -Math.floor(range / gridStep) * gridStep;
            g <= range; g += gridStep) {
            ctx.beginPath(); ctx.moveTo(sx(g), 0); ctx.lineTo(sx(g), H); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, sy(g)); ctx.lineTo(W, sy(g)); ctx.stroke();
        }
        ctx.strokeStyle = "#86868b"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(0, sy(0)); ctx.lineTo(W, sy(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx(0), 0); ctx.lineTo(sx(0), H); ctx.stroke();
        ctx.fillStyle = "#6e6e73"; ctx.font = "13px -apple-system, sans-serif";
        ctx.fillText("Re", W - 30, sy(0) - 8);
        ctx.fillText("Im", sx(0) + 8, 18);
        const drawPoint = (p, color, label) => {
            ctx.strokeStyle = color; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(sx(0), sy(0));
            ctx.lineTo(sx(p.re), sy(p.im)); ctx.stroke();
            ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(sx(p.re), sy(p.im));
            ctx.lineTo(sx(p.re), sy(0)); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(sx(p.re), sy(p.im));
            ctx.lineTo(sx(0), sy(p.im)); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(sx(p.re), sy(p.im), 5, 0, 7); ctx.fill();
            ctx.font = "600 14px Georgia, serif";
            ctx.fillText(label, sx(p.re) + 9, sy(p.im) - 9);
        };
        if (w) drawPoint(w, "#ff9500", "z₂");
        drawPoint(z, "#0071e3", "z");
    };
    const renderComplex = () => {
        const z = parseComplex($("complexZ").value);
        const wText = $("complexZ2").value.trim();
        const w = wText ? parseComplex(wText) : null;
        const errorEl = $("complexError");
        if (!z || (wText && !w)) {
            errorEl.textContent = t("complexError");
            errorEl.hidden = false;
            return;
        }
        errorEl.hidden = true;
        const info = complexInfo(z);
        const argText = info.argument === null ? "—"
            : `${fmtPlain(info.argument)} rad` +
              (piFraction(info.argument)
                  ? ` = ${piFraction(info.argument)}` : "") +
              ` (${fmtPlain(info.argument * 180 / Math.PI, 2)}°)`;
        const rows = [
            ["z", formatComplex(z)],
            [t("complexModulus") + " |z|", fmtPlain(info.modulus)],
            [t("complexArgument") + " arg(z)", argText],
            [t("complexConjugate") + " z̄", formatComplex(info.conjugate)],
            [t("complexInverse"),
                info.inverse ? formatComplex(info.inverse) : "—"],
            [t("complexTrigForm"),
                info.argument === null ? "0"
                    : `${fmtPlain(info.modulus)}(cos θ + i sin θ), θ = ${fmtPlain(info.argument)}`],
            [t("complexExpForm"),
                info.argument === null ? "0"
                    : `${fmtPlain(info.modulus)}·e^{i·${fmtPlain(info.argument)}}`]
        ];
        if (w) {
            const ops = complexOps(z, w);
            rows.push(
                ["z + z₂", formatComplex(ops.add)],
                ["z − z₂", formatComplex(ops.sub)],
                ["z × z₂", formatComplex(ops.mul)],
                ["z ÷ z₂", ops.div ? formatComplex(ops.div) : "—"]);
        }
        $("complexResults").innerHTML =
            `<table class="tool-results-table"><tbody>` +
            rows.map(([k, v]) =>
                `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`
            ).join("") + "</tbody></table>";
        drawComplexPlane(z, w);
    };
    const complexBtn = $("openComplexButton");
    if (complexBtn) complexBtn.addEventListener("click", () => {
        openDialog("complexDialog");
        renderComplex();
    });
    const complexCompute = $("complexComputeButton");
    if (complexCompute) complexCompute.addEventListener("click", renderComplex);
    ["complexZ", "complexZ2"].forEach(id => {
        const input = $(id);
        if (input) input.addEventListener("keydown", event => {
            if (event.key === "Enter") renderComplex();
        });
    });

    // ---------- Probabilités ----------
    const probaParamDefs = {
        binomial: [["n", "n", 10], ["p", "p", 0.5], ["k", "k", 5]],
        normal: [["mu", "μ", 0], ["sigma", "σ", 1],
            ["pa", "a", -1], ["pb", "b", 1]],
        poisson: [["lambda", "λ", 3], ["k", "k", 2]],
        uniform: [["ua", "a", 0], ["ub", "b", 1],
            ["pa", "P(a ≤ X ≤ …) a", 0.25], ["pb", "… b", 0.75]]
    };
    const renderProbaParams = () => {
        const law = $("probaLawSelect").value;
        $("probaParams").innerHTML = probaParamDefs[law].map(
            ([id, label, value]) =>
                `<div class="input-group"><label for="proba-${id}">${esc(label)}</label>` +
                `<input type="number" step="any" id="proba-${id}" value="${value}"></div>`
        ).join("");
    };
    const probaValue = id => Number($(`proba-${id}`)?.value);
    const drawBars = (labels, values, highlight) => {
        const canvas = $("probaCanvas");
        const ctx = canvas.getContext("2d");
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);
        const maxV = Math.max(...values, 1e-9);
        const padL = 36, padB = 28, padT = 14;
        const bw = (W - padL - 12) / values.length;
        ctx.strokeStyle = "#86868b"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, padT);
        ctx.lineTo(padL, H - padB); ctx.lineTo(W - 8, H - padB); ctx.stroke();
        values.forEach((v, i) => {
            const h = v / maxV * (H - padB - padT);
            ctx.fillStyle = i === highlight ? "#ff9500" : "#0071e3";
            ctx.fillRect(padL + i * bw + 2, H - padB - h,
                Math.max(2, bw - 4), h);
            ctx.fillStyle = "#6e6e73";
            ctx.font = "11px -apple-system, sans-serif";
            ctx.textAlign = "center";
            if (values.length <= 31 || i % 2 === 0) {
                ctx.fillText(String(labels[i]),
                    padL + i * bw + bw / 2, H - padB + 16);
            }
        });
        ctx.textAlign = "left";
    };
    const drawDensity = (pdf, lo, hi, shadeLo, shadeHi) => {
        const canvas = $("probaCanvas");
        const ctx = canvas.getContext("2d");
        const W = canvas.width, H = canvas.height;
        ctx.clearRect(0, 0, W, H);
        const padL = 36, padB = 28, padT = 14;
        let maxV = 0;
        for (let i = 0; i <= 200; i++) {
            maxV = Math.max(maxV, pdf(lo + (hi - lo) * i / 200));
        }
        const sx = x => padL + (x - lo) / (hi - lo) * (W - padL - 12);
        const sy = y => H - padB - y / (maxV * 1.1) * (H - padB - padT);
        ctx.fillStyle = "rgba(0,113,227,.25)";
        ctx.beginPath();
        ctx.moveTo(sx(Math.max(lo, shadeLo)), sy(0));
        for (let i = 0; i <= 200; i++) {
            const x = Math.max(lo, shadeLo) +
                (Math.min(hi, shadeHi) - Math.max(lo, shadeLo)) * i / 200;
            ctx.lineTo(sx(x), sy(pdf(x)));
        }
        ctx.lineTo(sx(Math.min(hi, shadeHi)), sy(0));
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#0071e3"; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 300; i++) {
            const x = lo + (hi - lo) * i / 300;
            if (i === 0) ctx.moveTo(sx(x), sy(pdf(x)));
            else ctx.lineTo(sx(x), sy(pdf(x)));
        }
        ctx.stroke();
        ctx.strokeStyle = "#86868b"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, H - padB);
        ctx.lineTo(W - 8, H - padB); ctx.stroke();
        ctx.fillStyle = "#6e6e73";
        ctx.font = "11px -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(fmtPlain(lo, 2), sx(lo), H - padB + 16);
        ctx.fillText(fmtPlain(hi, 2), sx(hi), H - padB + 16);
        ctx.textAlign = "left";
    };
    const renderProba = () => {
        const law = $("probaLawSelect").value;
        const errorEl = $("probaError");
        const fail = () => {
            errorEl.textContent = t("probaError");
            errorEl.hidden = false;
        };
        errorEl.hidden = true;
        const rows = [];
        const addRow = (k, v) => rows.push([k, v]);
        if (law === "binomial") {
            const n = probaValue("n"), p = probaValue("p"),
                k = probaValue("k");
            if (!Number.isInteger(n) || n < 1 || n > 500 ||
                !(p >= 0 && p <= 1) || !Number.isInteger(k) ||
                k < 0 || k > n) return fail();
            addRow(t("probaExpectation"), fmtPlain(n * p));
            addRow(t("probaVariance"), fmtPlain(n * p * (1 - p)));
            addRow(t("probaStd"), fmtPlain(Math.sqrt(n * p * (1 - p))));
            addRow(`P(X = ${k})`, fmtPlain(binomialPmf(n, p, k)));
            addRow(`P(X ≤ ${k})`, fmtPlain(binomialCdf(n, p, k)));
            addRow(`P(X ≥ ${k})`,
                fmtPlain(1 - binomialCdf(n, p, k - 1)));
            const labels = [], values = [];
            for (let i = 0; i <= n; i++) {
                labels.push(i); values.push(binomialPmf(n, p, i));
            }
            drawBars(labels, values, k);
        } else if (law === "poisson") {
            const lambda = probaValue("lambda"), k = probaValue("k");
            if (!(lambda > 0) || lambda > 200 ||
                !Number.isInteger(k) || k < 0 || k > 1000) return fail();
            addRow(t("probaExpectation"), fmtPlain(lambda));
            addRow(t("probaVariance"), fmtPlain(lambda));
            addRow(t("probaStd"), fmtPlain(Math.sqrt(lambda)));
            addRow(`P(X = ${k})`, fmtPlain(poissonPmf(lambda, k)));
            addRow(`P(X ≤ ${k})`, fmtPlain(poissonCdf(lambda, k)));
            const maxK = Math.max(k, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
            const labels = [], values = [];
            for (let i = 0; i <= maxK; i++) {
                labels.push(i); values.push(poissonPmf(lambda, i));
            }
            drawBars(labels, values, k);
        } else if (law === "normal") {
            const mu = probaValue("mu"), sigma = probaValue("sigma");
            const pa = probaValue("pa"), pb = probaValue("pb");
            if (!Number.isFinite(mu) || Math.abs(mu) > 1e6 ||
                !(sigma >= 1e-6) || sigma > 1e6 ||
                !Number.isFinite(pa) || !Number.isFinite(pb) ||
                Math.abs(pa) > 1e7 || Math.abs(pb) > 1e7 ||
                pa > pb) return fail();
            addRow(t("probaExpectation"), fmtPlain(mu));
            addRow(t("probaVariance"), fmtPlain(sigma * sigma));
            addRow(t("probaStd"), fmtPlain(sigma));
            addRow(`P(${fmtPlain(pa)} < X < ${fmtPlain(pb)})`,
                fmtPlain(normalCdf(mu, sigma, pb) -
                    normalCdf(mu, sigma, pa)));
            addRow(`P(X ≤ ${fmtPlain(pb)})`,
                fmtPlain(normalCdf(mu, sigma, pb)));
            drawDensity(x => normalPdf(mu, sigma, x),
                mu - 4 * sigma, mu + 4 * sigma, pa, pb);
        } else {
            const ua = probaValue("ua"), ub = probaValue("ub");
            const pa = probaValue("pa"), pb = probaValue("pb");
            if (!Number.isFinite(ua) || !Number.isFinite(ub) ||
                Math.abs(ua) > 1e6 || Math.abs(ub) > 1e6 ||
                ua >= ub || !Number.isFinite(pa) ||
                !Number.isFinite(pb) || Math.abs(pa) > 1e7 ||
                Math.abs(pb) > 1e7 || pa > pb) return fail();
            addRow(t("probaExpectation"), fmtPlain((ua + ub) / 2));
            addRow(t("probaVariance"),
                fmtPlain((ub - ua) ** 2 / 12));
            addRow(t("probaStd"),
                fmtPlain((ub - ua) / Math.sqrt(12)));
            const prob = Math.max(0,
                Math.min(ub, pb) - Math.max(ua, pa)) / (ub - ua);
            addRow(`P(${fmtPlain(pa)} ≤ X ≤ ${fmtPlain(pb)})`,
                fmtPlain(prob));
            drawDensity(x => (x >= ua && x <= ub ? 1 / (ub - ua) : 0),
                ua - (ub - ua) * 0.15, ub + (ub - ua) * 0.15, pa, pb);
        }
        $("probaResults").innerHTML =
            `<table class="tool-results-table"><tbody>` +
            rows.map(([k, v]) =>
                `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`
            ).join("") + "</tbody></table>";
    };
    const probaBtn = $("openProbaButton");
    if (probaBtn) probaBtn.addEventListener("click", () => {
        openDialog("probaDialog");
        renderProbaParams();
        renderProba();
    });
    const probaSelect = $("probaLawSelect");
    if (probaSelect) probaSelect.addEventListener("change", () => {
        renderProbaParams();
        renderProba();
    });
    const probaCompute = $("probaComputeButton");
    if (probaCompute) probaCompute.addEventListener("click", renderProba);
})();
