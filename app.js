// **تنبيه: يجب استبدال هذا المفتاح بمفتاح Gemini API الخاص بك**
const API_KEY = "AIzaSyBpSnoVhgpT1eWd_gbFRKk7jwN2aGFfkCs"; 
// الموديل النهائي المعتمد: gemini-2.5-flash
const GENERATE_URL_FLASH = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY;
const GENERATE_URL_PRO = GENERATE_URL_FLASH; // الآن كلا المتغيرين يشيران إلى flash

const { jsPDF } = window.jspdf;


// #############################################
// تعريفات اللغات (LANGUAGES)
// #############################################
const LANGUAGES = {
    ar: {
        dir: 'rtl',
        appName: 'منصة Allino التعليمية 📚',
        headerSubtitle: 'أدوات تعليمية متقدمة.',
        toolQuiz: 'اختبار AI الذكي 🧠', 
        toolPlant: 'خبير النباتات 🌿',
        toolGame: 'مُصمم الألعاب 🎮', 
        toolMathGame: 'لعبة جدول الضرب ✖️', 
        
        quizMakerTitle: 'اختبار AI الذكي 🧠', 
        quizMakerSubtitle: 'أدخل الموضوع الذي تريد إجراء اختبار عليه. سيقوم الذكاء الاصطناعي بتحديد عدد الأسئلة ومستوى الصعوبة بشكل آلي.',
        quizPlaceholder: 'أدخل موضوع الاختبار هنا (مثال: الذرّة، تاريخ الدولة العباسية، الدوال المثلثية)...',
        
        quizTypeLabel: 'نوع الأسئلة:',
        quizTypeMCQ: 'اختيار من متعدد (MCQ)',
        quizTypeWriting: 'كتابة إجابة (يتطلب 3+ دقائق)',
        
        quizDurationLabel: 'مدة الاختبار:',
        quizDurationMinutes: (min) => `${min} دقائق`,
        quizDurationSeconds: (sec) => `${sec} ثانية`,

        generateQuizBtn: 'بدء الاختبار',
        quizStatusGenerating: 'جاري تحليل الموضوع وتوليد الأسئلة... الرجاء الانتظار.',
        quizTimeDisplay: (time) => `الوقت المتبقي: ${time}`,
        submitWritingAnswerBtn: 'إجابة السؤال التالي',
        
        finalScoreTitle: '🎉 تقييمك النهائي 🎉',
        finalScoreOutput: (score, total, level) => `لقد حققت: ${score} من ${total} إجابات صحيحة. مستوى أدائك: **${level}**`,
        mistakesTitle: 'تحليل الأخطاء:',
        mistakesMCQ: (user, correct) => `اختيارك: ${user} | الإجابة الصحيحة: ${correct}`,
        mistakesWriting: (user, correct, feedback) => `الإجابة الصحيحة: ${correct}<br>ملاحظات الذكاء الاصطناعي: ${feedback}<br>إجابتك: <blockquote>${user}</blockquote>`,
        
        levelExcellent: 'ممتاز',
        levelGood: 'جيد',
        levelNeedsImprovement: 'يحتاج لتحسين',
        
        startNewQuizBtn: 'بدء اختبار جديد',
        errorQuizGenerate: 'فشل توليد الاختبار. تأكد من أن المفتاح صحيح والمحتوى كافٍ. الخطأ: ',
        errorDurationWriting: 'يجب أن لا تقل مدة اختبار الكتابة عن 3 دقائق.',
        
        mathGameSubtitle: 'تدرب على جدول الضرب بسرعة ودقة.',
        mathMaxLabel: 'الحد الأقصى للرقم:',
        mathDurationLabel: 'مدة اللعبة:',
        startMathGameBtn: 'بدء اللعبة',
        mathNextBtn: 'السؤال التالي',
        mathStopBtn: 'إنهاء اللعبة',
        mathTimer: (time) => `الوقت: ${time}`,
        mathScore: (score) => `النقاط: ${score}`,
        mathFinalTitle: 'نتيجة جدول الضرب النهائية',
        mathFinalScore: (correct, total, max) => `أجبت على ${correct} سؤال صحيح من أصل ${total}. أعلى رقم تم التدريب عليه: ${max}.`,
        mathResultCorrect: 'صحيح! ✅',
        mathResultIncorrect: 'خطأ. ❌',
        
        plantKnowerTitle: 'خبير النباتات 🌿',
        plantKnowerSubtitle: 'أدخل معلومات النبات للحصول على تحليل ونصائح.',
        plantPlaceholder: 'اكتب اسم النبات الذي تريد معلومات عنه (مثال: شجرة الزيتون)...',
        plantGenerateBtn: 'توليد معلومات النبات',
        plantStatus: (topic) => `تم توليد معلومات حول: **${topic}** (محتوى وهمي)`,
        
        
        
        gameDesignerTitle: 'مُصمم الألعاب التعليمية 🎮',
        gameDesignerSubtitle: 'أدخل المادة التعليمية والفئة العمرية لتصميم اللعبة.',
        gamePlaceholder: 'اكتب المادة التعليمية والفئة العمرية لتصميم اللعبة (مثال: أساسيات الجاذبية للصف الخامس)...',
        gameGenerateBtn: 'توليد تصميم اللعبة',
        gameStatus: (topic) => `تم توليد تصميم لعبة لموضوع: **${topic}** (محتوى وهمي)`,
        
        errorAPIKey: 'الرجاء التأكد من وضع مفتاح Gemini API في ملف app.js.',
    },
    en: {
        dir: 'ltr',
        appName: 'Allino Educational Platform 📚',
        headerSubtitle: 'Advanced educational tools.',
        toolQuiz: 'Smart AI Quiz 🧠', 
        toolPlant: 'Plant Knower 🌿',
        toolPresentation: 'Presentation Maker 🖥️', 
        toolGame: 'Educational Game Designer 🎮', 
        toolMathGame: 'Multiplication Game ✖️', 
        
        quizMakerTitle: 'Smart AI Quiz 🧠', 
        quizMakerSubtitle: 'Enter the topic for your quiz. The AI will automatically determine the number of questions and difficulty level.',
        quizPlaceholder: 'Enter the quiz topic here (e.g., Atom, History of the Abbasid State, Trigonometric Functions)...',
        
        quizTypeLabel: 'Question Type:',
        quizTypeMCQ: 'Multiple Choice (MCQ)',
        quizTypeWriting: 'Answer Writing (Requires 3+ Minutes)',
        
        quizDurationLabel: 'Quiz Duration:',
        quizDurationMinutes: (min) => `${min} Minutes`,
        quizDurationSeconds: (sec) => `${sec} Seconds`,

        generateQuizBtn: 'Start Quiz',
        quizStatusGenerating: 'Analyzing topic and generating questions... Please wait.',
        quizTimeDisplay: (time) => `Time Remaining: ${time}`,
        submitWritingAnswerBtn: 'Submit & Next Question',

        finalScoreTitle: '🎉 Your Final Assessment 🎉',
        finalScoreOutput: (score, total, level) => `You scored: ${score} out of ${total} correct answers. Your performance level: **${level}**`,
        mistakesTitle: 'Mistakes Analysis:',
        mistakesMCQ: (user, correct) => `Your choice: ${user} | Correct Answer: ${correct}`,
        mistakesWriting: (user, correct, feedback) => `Correct Answer: ${correct}<br>AI Feedback: ${feedback}<br>Your Answer: <blockquote>${user}</blockquote>`,
        
        levelExcellent: 'Excellent',
        levelGood: 'Good',
        levelNeedsImprovement: 'Needs Improvement',
        
        startNewQuizBtn: 'Start New Quiz',
        errorQuizGenerate: 'Failed to generate the quiz. Ensure the API key is correct. Error: ',
        errorDurationWriting: 'Writing quiz duration must be at least 3 minutes.',
        
        mathGameSubtitle: 'Practice multiplication tables quickly and accurately.',
        mathMaxLabel: 'Max Number:',
        mathDurationLabel: 'Game Duration:',
        startMathGameBtn: 'Start Game',
        mathNextBtn: 'Next Question',
        mathStopBtn: 'Stop Game',
        mathTimer: (time) => `Time: ${time}`,
        mathScore: (score) => `Score: ${score}`,
        mathFinalTitle: 'Final Multiplication Score',
        mathFinalScore: (correct, total, max) => `You answered ${correct} correct questions out of ${total}. Max number used: ${max}.`,
        mathResultCorrect: 'Correct! ✅',
        mathResultIncorrect: 'Incorrect. ❌',
        
        plantKnowerTitle: 'Plant Knower 🌿',
        plantKnowerSubtitle: 'Enter plant information for analysis and tips.',
        plantPlaceholder: 'Write the name of the plant you want information about (e.g., Olive Tree)...',
        plantGenerateBtn: 'Generate Plant Info',
        plantStatus: (topic) => `Information generated for: **${topic}** (Dummy content)`,
        
        presentationMakerTitle: 'Presentation Maker 🖥️',
        presentationMakerSubtitle: 'Enter the topic and required slides to generate the outline.',
        presentationPlaceholder: 'Write the required presentation topic (e.g., Introduction to AI)...',
        presentationGenerateBtn: 'Generate Presentation Outline',
        presentationStatus: (topic) => `Outline generated for topic: **${topic}** (Dummy content)`,
        
        gameDesignerTitle: 'Educational Game Designer 🎮',
        gameDesignerSubtitle: 'Enter the subject matter and age group to design the game.',
        gamePlaceholder: 'Write the subject matter and age group for the game design (e.g., Basics of Gravity for 5th Grade)...',
        gameGenerateBtn: 'Generate Game Design',
        gameStatus: (topic) => `Game design generated for topic: **${topic}** (Dummy content)`,
        
        errorAPIKey: 'Please make sure to set your Gemini API key in app.js.',
    }
};

let currentLang = localStorage.getItem('appLang') || 'ar';
let lang = LANGUAGES[currentLang];

// #############################################
// المتغيرات الرئيسية وعناصر DOM
// #############################################

// General
const appName = document.getElementById('app-name');
const headerSubtitle = document.getElementById('header-subtitle');
const body = document.body;

// Navigation
const navQuiz = document.getElementById('nav-quiz');
const navPlant = document.getElementById('nav-plant');
const navPresentation = document.getElementById('nav-presentation');
const navGame = document.getElementById('nav-game');
const navMathGame = document.getElementById('nav-math-game');

// Tool Sections
const quizMakerTool = document.getElementById('quiz-maker-tool');
const plantKnowerTool = document.getElementById('plant-knower-tool');
const presentationMakerTool = document.getElementById('presentation-maker-tool');
const gameDesignerTool = document.getElementById('game-designer-tool');
const mathGameTool = document.getElementById('math-game-tool');


// --- صانع الاختبارات (Quiz Maker) ---
const quizInputText = document.getElementById('quiz-input-text');
const quizTypeSelect = document.getElementById('quiz-type'); 
const quizDurationSelect = document.getElementById('quiz-duration'); 
const generateQuizBtn = document.getElementById('generate-quiz-btn');
const quizResultSection = document.getElementById('quiz-result-section');
const loadingSpinnerQuiz = document.getElementById('loading-spinner-quiz');
const quizContainer = document.getElementById('quiz-container');
const quizStatusTitle = document.getElementById('quiz-status-title');
const quizTimerDisplay = document.getElementById('quiz-timer-display'); 
const startNewQuizBtn = document.getElementById('start-new-quiz-btn');

const writingInputArea = document.getElementById('writing-input-area'); 
const writingAnswerInput = document.getElementById('writing-answer-input'); 
const submitWritingAnswerBtn = document.getElementById('submit-writing-answer-btn'); 

const quizFinalResult = document.getElementById('quiz-final-result'); 
const finalScoreTitle = document.getElementById('final-score-title'); 
const finalScoreOutput = document.getElementById('final-score-output'); 
const mistakesTitle = document.getElementById('mistakes-title'); 
const mistakesContainer = document.getElementById('mistakes-container'); 

let quizData = [];
let currentQuestionIndex = 0;
let score = 0;
let quizTimer;
let quizDurationSeconds = 0; 
let timerInterval;

// --- أدوات وهمية (Dummy Tool Elements) ---
const plantInput = document.getElementById('plant-input');
const plantResultSection = document.getElementById('plant-result-section');
const loadingSpinnerPlant = document.getElementById('loading-spinner-plant');
const plantStatusTitle = document.getElementById('plant-status-title');
const plantOutputContent = document.getElementById('plant-output-content');

const presentationInput = document.getElementById('presentation-input');
const slideCountInput = document.getElementById('slide-count');
const presentationResultSection = document.getElementById('presentation-result-section');
const loadingSpinnerPresentation = document.getElementById('loading-spinner-presentation');
const presentationStatusTitle = document.getElementById('presentation-status-title');
const presentationOutputContent = document.getElementById('presentation-output-content');

const gameInput = document.getElementById('game-input');
const gameResultSection = document.getElementById('game-result-section');
const loadingSpinnerGame = document.getElementById('loading-spinner-game');
const gameStatusTitle = document.getElementById('game-status-title');
const gameOutputContent = document.getElementById('game-output-content');


// --- لعبة جدول الضرب (Math Game) ---
const mathGameControlsContainer = document.getElementById('math-game-controls-container');
const mathMaxNumberInput = document.getElementById('math-max-number');
const mathDurationSelect = document.getElementById('math-duration');
const startMathGameBtn = document.getElementById('start-math-game-btn');
const mathGameArea = document.getElementById('math-game-area');
const mathTimerDisplay = document.getElementById('math-timer-display');
const mathScoreDisplay = document.getElementById('math-score-display');
const mathQuestionDisplay = document.getElementById('math-question-display');
const mathAnswerInput = document.getElementById('math-answer-input');
const mathResultMessage = document.getElementById('math-result-message');
const mathNextBtn = document.getElementById('math-next-btn');
const mathStopBtn = document.getElementById('math-stop-btn');
const mathFinalResult = document.getElementById('math-final-result');
const mathFinalScore = document.getElementById('math-final-score');
const mathStartNewBtn = document.getElementById('math-start-new-btn');

let mathGameScore = 0;
let mathGameTotalQuestions = 0;
let mathGameTimer;
let mathGameInterval;
let currentMathAnswer = 0;


// #############################################
// وظائف المساعدة العامة (Utility Functions)
// #############################################

async function callGeminiAPI(prompt, url, imageBase64 = null) {
    if (API_KEY === "ضع_مفتاح_API_الخاص_بك_هنا") {
        alert(lang.errorAPIKey);
        throw new Error(lang.errorAPIKey);
    }
    
    const parts = [{ text: prompt }];
    if (imageBase64) {
        parts.push({
            inlineData: {
                data: imageBase64,
                mimeType: "image/jpeg"
            }
        });
    }

    // الإعدادات التي يتم تمريرها في generationConfig
    const generationSettings = {
        temperature: 0.8, 
        maxOutputTokens: 2048
    };

    // بناء جسم الطلب JSON
    const requestBody = {
        contents: [{ parts: parts }],
        generationConfig: generationSettings, 
    };
    
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Gemini API Full Error:", errorText);
        throw new Error(`HTTP error! status: ${response.status}. Check console for details or try a simpler topic.`);
    }

    const jsonResponse = await response.json();
    
    if (jsonResponse.candidates && jsonResponse.candidates.length > 0) {
        if (jsonResponse.candidates[0].finishReason === 'SAFETY') {
            throw new Error("API request blocked due to safety settings. Try a different topic.");
        }

        const responseText = jsonResponse.candidates[0].content.parts[0].text;
    
        // محاولة استخلاص كود JSON من داخل أي ترميز markdown (مثل ```json ... ```)
        const jsonMatch = responseText.match(/```json\s*([\s\S]*?)\s*```/);
        
        // إذا وجدنا ترميز JSON، نستخدم المحتوى داخله، وإلا نستخدم النص الخام
        let cleanedJson = jsonMatch ? jsonMatch[1].trim() : responseText.trim();
        
        return cleanedJson;
    } else if (jsonResponse.promptFeedback && jsonResponse.promptFeedback.blockReason) {
        throw new Error(`Prompt blocked due to: ${jsonResponse.promptFeedback.blockReason}`);
    } else {
        throw new Error("API returned an empty or unreadable response.");
    }
}


function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// #############################################
// منطق اللغة (Language Logic)
// #############################################

function switchTool(tool) {
    // إخفاء جميع الأقسام
    quizMakerTool.classList.add('hidden');
    plantKnowerTool.classList.add('hidden');
    presentationMakerTool.classList.add('hidden');
    gameDesignerTool.classList.add('hidden');
    mathGameTool.classList.add('hidden');
    
    // إزالة تفعيل الأزرار
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    // إيقاف أي مؤقتات نشطة عند التبديل
    clearInterval(timerInterval); 
    clearInterval(mathGameInterval); 
    
    // عرض القسم المطلوب وتفعيل الزر
    switch (tool) {
        case 'quiz':
            quizMakerTool.classList.remove('hidden');
            navQuiz.classList.add('active');
            // إعادة ضبط الإعدادات عند العودة لصفحة الإعدادات
            if (!quizResultSection.classList.contains('hidden')) {
                startNewQuizBtn.click();
            }
            break;
        case 'plant':
            plantKnowerTool.classList.remove('hidden');
            navPlant.classList.add('active');
            // إخفاء النتائج عند التبديل
            plantResultSection.classList.add('hidden');
            break;
        case 'presentation':
            presentationMakerTool.classList.remove('hidden');
            navPresentation.classList.add('active');
            presentationResultSection.classList.add('hidden');
            break;
        case 'game':
            gameDesignerTool.classList.remove('hidden');
            navGame.classList.add('active');
            gameResultSection.classList.add('hidden');
            break;
        case 'math-game':
            mathGameTool.classList.remove('hidden');
            navMathGame.classList.add('active');
            // إعادة ضبط لعبة جدول الضرب عند التبديل
            stopMathGame(false); 
            break;
    }
}

function updateUIForLanguage(newLangKey) {
    currentLang = newLangKey;
    lang = LANGUAGES[currentLang];
    body.dir = lang.dir;
    
    // General
    appName.textContent = lang.appName;
    headerSubtitle.textContent = lang.headerSubtitle;
    navQuiz.textContent = lang.toolQuiz;
    navPlant.textContent = lang.toolPlant;
    navPresentation.textContent = lang.toolPresentation;
    navGame.textContent = lang.toolGame;
    navMathGame.textContent = lang.toolMathGame;

    // Quiz Maker
    document.getElementById('quiz-maker-title').textContent = lang.quizMakerTitle;
    document.getElementById('quiz-maker-subtitle').textContent = lang.quizMakerSubtitle;
    quizInputText.placeholder = lang.quizPlaceholder;
    generateQuizBtn.textContent = lang.generateQuizBtn;
    startNewQuizBtn.textContent = lang.startNewQuizBtn;
    
    // نوع الأسئلة
    document.getElementById('quiz-type-label').textContent = lang.quizTypeLabel;
    document.getElementById('quiz-type-mcq').textContent = lang.quizTypeMCQ;
    document.getElementById('quiz-type-writing').textContent = lang.quizTypeWriting;
    
    // مدة الاختبار
    document.getElementById('quiz-duration-label').textContent = lang.quizDurationLabel;
    
    // تحديث خيارات المدة
    Array.from(quizDurationSelect.options).forEach(option => {
        const value = parseFloat(option.value);
        if (value < 1) {
            option.textContent = lang.quizDurationSeconds(value * 60);
        } else {
            option.textContent = lang.quizDurationMinutes(value);
        }
    });
    
    // زر إجابة الكتابة
    submitWritingAnswerBtn.textContent = lang.submitWritingAnswerBtn;
    
    // تحديث نصوص النتيجة
    finalScoreTitle.textContent = lang.finalScoreTitle;
    mistakesTitle.textContent = lang.mistakesTitle;
    
    // Math Game
    document.getElementById('math-game-title').textContent = lang.toolMathGame;
    document.getElementById('math-game-subtitle').textContent = lang.mathGameSubtitle;
    document.getElementById('math-max-label').textContent = lang.mathMaxLabel;
    document.getElementById('math-duration-label').textContent = lang.mathDurationLabel;
    startMathGameBtn.textContent = lang.startMathGameBtn;
    mathNextBtn.textContent = lang.mathNextBtn;
    mathStopBtn.textContent = lang.mathStopBtn;
    mathStartNewBtn.textContent = lang.startNewQuizBtn;
    document.getElementById('math-final-title').textContent = lang.mathFinalTitle;
    
    // Tool placeholders (تفعيل النصوص لتبدو كأنها تعمل)
    document.getElementById('plant-knower-title').textContent = lang.plantKnowerTitle;
    document.getElementById('plant-knower-subtitle').textContent = lang.plantKnowerSubtitle;
    plantInput.placeholder = lang.plantPlaceholder;
    document.getElementById('generate-plant-btn').textContent = lang.plantGenerateBtn;
    
    document.getElementById('presentation-maker-title').textContent = lang.presentationMakerTitle;
    document.getElementById('presentation-maker-subtitle').textContent = lang.presentationMakerSubtitle;
    presentationInput.placeholder = lang.presentationPlaceholder;
    document.getElementById('generate-presentation-btn').textContent = lang.presentationGenerateBtn;
    document.getElementById('slide-count-label').textContent = lang.slideCountLabel || 'عدد الشرائح:'; // Fallback
    
    document.getElementById('game-designer-title').textContent = lang.gameDesignerTitle;
    document.getElementById('game-designer-subtitle').textContent = lang.gameDesignerSubtitle;
    gameInput.placeholder = lang.gamePlaceholder;
    document.getElementById('generate-game-btn').textContent = lang.gameGenerateBtn;
    
    // Tool status titles (Dummy)
    if (plantStatusTitle.textContent) plantStatusTitle.textContent = lang.plantStatus(plantInput.value.trim());
    if (presentationStatusTitle.textContent) presentationStatusTitle.textContent = lang.plantStatus(presentationInput.value.trim());
    if (gameStatusTitle.textContent) gameStatusTitle.textContent = lang.gameStatus(gameInput.value.trim());
}

function toggleLanguage(newLangKey) {
    localStorage.setItem('appLang', newLangKey);
    updateUIForLanguage(newLangKey);
}


// #############################################
// منطق صانع الاختبارات (Smart AI Quiz Logic)
// #############################################

quizTypeSelect.addEventListener('change', (e) => {
    if (e.target.value === 'writing') {
        Array.from(quizDurationSelect.options).forEach(option => {
            if (parseFloat(option.value) < 3) {
                option.disabled = true;
            } else {
                option.disabled = false;
            }
        });
        if (parseFloat(quizDurationSelect.value) < 3) {
            quizDurationSelect.value = '3';
        }
    } else {
        Array.from(quizDurationSelect.options).forEach(option => {
            option.disabled = false;
        });
    }
});


async function generateQuiz() {
    const topic = quizInputText.value.trim();
    const quizType = quizTypeSelect.value;
    const durationMinutes = parseFloat(quizDurationSelect.value);
    
    if (!topic) {
        alert(lang.quizPlaceholder);
        return;
    }
    
    if (quizType === 'writing' && durationMinutes < 3) {
        alert(lang.errorDurationWriting);
        return;
    }

    quizDurationSeconds = durationMinutes * 60;

    // تهيئة الواجهة
    quizResultSection.classList.remove('hidden');
    quizContainer.innerHTML = '';
    writingInputArea.classList.add('hidden');
    quizFinalResult.classList.add('hidden');
    loadingSpinnerQuiz.classList.remove('hidden');
    generateQuizBtn.disabled = true;
    startNewQuizBtn.classList.add('hidden');
    
    quizData = [];
    currentQuestionIndex = 0;
    score = 0;
    
    const typePrompt = quizType === 'mcq' ? 'سؤال اختيار من متعدد (MCQ) بأربعة خيارات' : 'سؤال كتابي مفتوح يتطلب إجابة تفصيلية قصيرة';
    
    // **الحل النهائي المُلزم لتكييف اللغة: يجب أن تكون هذه أول تعليمات يراها النموذج.**
    const languageInstruction = `إلزامياً: يجب عليك توليد جميع الأسئلة، الإجابات، الخيارات، والمحتوى النصي في JSON بنفس لغة الموضوع المُدخل "${topic}". إذا كان الموضوع بالإنجليزية، الإجابة إنجليزية. إذا كان الموضوع بالعربية، الإجابة عربية.`;

    // البرومبت الآن يبدأ بالتعليمات المُلزمة للنموذج
    const prompt = `${languageInstruction} 
أنت مُنشئ ومُصحح اختبارات ذكي وخبير. الإجابة يجب أن تكون بصيغة JSON فقط، دون أي مقدمات أو شروحات، مع استخدام الصيغة التالية بالضبط.

مهمتك الأولى: إنشاء اختبار حول الموضوع "${topic}".

1.  يجب أن تكون جميع الأسئلة من نوع: ${typePrompt}.
2.  مدة الاختبار المتاحة للطالب هي: ${durationMinutes} دقائق.
3.  قم بتقدير صعوبة الموضوع (من 1 إلى 10).
4.  قرر عدد الأسئلة المناسب.
5.  مهمتك الثانية: تحديد معيار التقييم النهائي بناءً على صعوبة الموضوع (من 10) وعدد الأسئلة النهائي.

صيغة JSON المطلوبة هي:
{
  "quiz_language": "اللغة التي استخدمتها لتوليد الأسئلة (ar أو en)",
  "difficulty_rating": "صعوبة الموضوع من 1 إلى 10",
  "number_of_questions": "العدد النهائي للأسئلة التي قررت توليدها",
  "grading_scale": {
    "excellent_threshold": "الحد الأدنى للدرجة (كنسبة مئوية) المطلوبة للحصول على مستوى ممتاز (مثال: 85%)",
    "good_threshold": "الحد الأدنى للدرجة المطلوبة للحصول على مستوى جيد (مثال: 65%)"
  },
  "questions": [
    {
      "question_number": 1,
      "question": "نص السؤال الأول",
      "correct_answer": "الإجابة الصحيحة الكاملة (لأسئلة الكتابة) أو نص الخيار الصحيح (لـ MCQ)",
      ${quizType === 'mcq' ? '"options": ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],' : ''}
      "user_answer": null,
      "is_correct": null,
      "feedback": null 
    },
    // أضف العدد المناسب من الأسئلة هنا بناءً على المدة والصعوبة
  ]
}`;

    try {
        quizStatusTitle.textContent = lang.quizStatusGenerating;
        // استخدام GENERATE_URL_FLASH
        const responseText = await callGeminiAPI(prompt, GENERATE_URL_FLASH);
        
        // استخدام responseText مباشرة الذي تم تنظيفه مسبقاً في الدالة
        const quizResponse = JSON.parse(responseText); 
        
        quizData = quizResponse.questions.map(q => ({
            ...q,
            quizType: quizType 
        }));
        
        quizData.gradingScale = quizResponse.grading_scale;
        quizData.difficulty = quizResponse.difficulty_rating;
        
        if (quizData.length > 0) {
            currentQuestionIndex = 0;
            startQuizTimer();
            displayQuestion(currentQuestionIndex);
        } else {
            quizStatusTitle.textContent = "لم يتم توليد أي أسئلة. حاول تعديل الموضوع.";
        }

    } catch (error) {
        quizStatusTitle.textContent = lang.errorQuizGenerate + error.message;
        console.error("Quiz Generation Error:", error);
    } finally {
        loadingSpinnerQuiz.classList.add('hidden');
        generateQuizBtn.disabled = false;
        quizStatusTitle.classList.remove('hidden');
    }
}

function startQuizTimer() {
    quizTimer = quizDurationSeconds;
    quizTimerDisplay.textContent = lang.quizTimeDisplay(formatTime(quizTimer));
    
    timerInterval = setInterval(() => {
        quizTimer--;
        quizTimerDisplay.textContent = lang.quizTimeDisplay(formatTime(quizTimer));
        
        if (quizTimer <= 0) {
            clearInterval(timerInterval);
            // إذا انتهى الوقت، نعتبر باقي الأسئلة غير مجاب عليها
            if (currentQuestionIndex < quizData.length) {
                while (currentQuestionIndex < quizData.length) {
                    quizData[currentQuestionIndex].user_answer = null; 
                    currentQuestionIndex++;
                }
            }
            finishQuiz();
        }
    }, 1000);
}

function displayQuestion(index) {
    if (index >= quizData.length) {
        finishQuiz();
        return;
    }

    const question = quizData[index];
    quizStatusTitle.textContent = `السؤال رقم ${index + 1} من ${quizData.length}`;
    
    quizContainer.innerHTML = '';
    writingInputArea.classList.add('hidden');

    if (question.quizType === 'mcq') {
        quizContainer.innerHTML = `
            <div class="quiz-question-card" data-index="${index}">
                <h4>${question.question}</h4>
                ${question.options.map((option) => `
                    <div class="quiz-option" data-option="${option}">
                        ${option}
                    </div>
                `).join('')}
            </div>
        `;
        document.querySelectorAll('.quiz-option').forEach(optionDiv => {
            optionDiv.addEventListener('click', handleMCQAnswer);
        });
        
    } else if (question.quizType === 'writing') {
        quizContainer.innerHTML = `
            <div class="quiz-question-card">
                <h4>${question.question}</h4>
            </div>
        `;
        writingInputArea.classList.remove('hidden');
        writingAnswerInput.value = '';
        writingAnswerInput.focus();
    }
}

function handleMCQAnswer(event) {
    const selectedOption = event.target;
    const card = selectedOption.closest('.quiz-question-card');
    const index = parseInt(card.dataset.index);
    const question = quizData[index];
    
    question.user_answer = selectedOption.dataset.option;
    
    // تعطيل النقر بعد اختيار الإجابة
    document.querySelectorAll('.quiz-option').forEach(opt => opt.style.pointerEvents = 'none');
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        setTimeout(() => displayQuestion(currentQuestionIndex), 500);
    } else {
        finishQuiz();
    }
}

function handleSubmitWritingAnswer() {
    const userAnswer = writingAnswerInput.value.trim();
    const index = currentQuestionIndex;
    const question = quizData[index];

    if (!userAnswer) {
        alert("الرجاء كتابة إجابتك أولاً.");
        return;
    }
    
    question.user_answer = userAnswer;
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        displayQuestion(currentQuestionIndex);
    } else {
        finishQuiz();
    }
}

async function finishQuiz() {
    clearInterval(timerInterval);
    
    quizContainer.innerHTML = '';
    writingInputArea.classList.add('hidden');
    quizStatusTitle.textContent = "جاري تصحيح الاختبار وتحليل النتائج...";
    loadingSpinnerQuiz.classList.remove('hidden');
    startNewQuizBtn.classList.remove('hidden');
    
    const writingQuestionsToCorrect = quizData.filter(q => q.quizType === 'writing' && q.user_answer !== null);
    
    if (writingQuestionsToCorrect.length > 0) {
        // **تعليمات تصحيح اللغة: تطلب من النموذج التصحيح والملاحظات بنفس لغة الأسئلة.**
        const correctionPrompt = `أنت مصحح اختبارات خبير. الإجابة يجب أن تكون بصيغة JSON فقط، دون أي مقدمات. مهمتك هي تقييم مجموعة إجابات الطالب التالية.
        يجب أن تكون جميع إجاباتك وملاحظاتك بنفس لغة السؤال.
        لكل إجابة، يجب أن تحدد ما إذا كانت 'صحيحة' أو 'خاطئة' وإذا كانت خاطئة، قدم شرحاً موجزاً وواضحاً لسبب الخطأ والإجابة الصحيحة.
        
        صيغة JSON المطلوبة هي مصفوفة تحتوي على العناصر التالية لكل سؤال:
        [
          {
            "question_number": 1,
            "is_correct": true/false, 
            "feedback": "شرح سبب الخطأ أو تأكيد الإجابة الصحيحة."
          },
          // ...
        ]
        
        الأسئلة والإجابات للتصحيح:
        ${JSON.stringify(writingQuestionsToCorrect.map(q => ({
            "question_number": q.question_number, 
            "question": q.question, 
            "correct_answer": q.correct_answer,
            "user_answer": q.user_answer
        })))}`;
        
        try {
            // استخدام GENERATE_URL_FLASH للتصحيح أيضاً
            const correctionResponseText = await callGeminiAPI(correctionPrompt, GENERATE_URL_FLASH);
            
            const corrections = JSON.parse(correctionResponseText);
            
            // تحديث بيانات الاختبار بناءً على التصحيحات
            corrections.forEach(corr => {
                const qIndex = quizData.findIndex(q => q.question_number === corr.question_number);
                if (qIndex !== -1) {
                    quizData[qIndex].is_correct = corr.is_correct;
                    quizData[qIndex].feedback = corr.feedback;
                }
            });
            
        } catch (error) {
            console.error("Correction API Error:", error);
             writingQuestionsToCorrect.forEach(q => {
                 q.is_correct = false;
                 q.feedback = "فشل في التصحيح التلقائي. يرجى المراجعة اليدوية.";
             });
        }
    }
    
    // حساب النتيجة النهائية وتحديد الأخطاء في أسئلة الاختيار من متعدد
    score = 0;
    quizData.forEach(q => {
        if (q.quizType === 'mcq') {
            q.is_correct = (q.user_answer !== null && q.user_answer === q.correct_answer);
        } else {
             if (q.user_answer === null) {
                 q.is_correct = false;
                 q.feedback = "لم يتم الإجابة على هذا السؤال بسبب انتهاء الوقت.";
             } else if (q.is_correct === null) {
                 // إذا لم يتم تصحيحه بواسطة API لسبب ما
                 q.is_correct = false;
                 q.feedback = "تصحيح تلقائي غير مكتمل.";
             }
        }
        if (q.is_correct) {
            score++;
        }
    });

    loadingSpinnerQuiz.classList.add('hidden');
    displayFinalResult();
}


function displayFinalResult() {
    quizFinalResult.classList.remove('hidden');
    quizStatusTitle.textContent = lang.finalScoreTitle;
    
    const totalQuestions = quizData.length;
    const finalPercentage = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
    
    const grading = quizData.gradingScale;
    let level = lang.levelNeedsImprovement;

    // التأكد من أن قيم التقييم موجودة وصحيحة قبل المقارنة
    // (يتم إزالة رمز النسبة المئوية إذا كان موجودًا)
    const excellentThreshold = parseFloat(grading.excellent_threshold ? grading.excellent_threshold.replace('%', '') : 85);
    const goodThreshold = parseFloat(grading.good_threshold ? grading.good_threshold.replace('%', '') : 65);

    if (finalPercentage >= excellentThreshold) {
        level = lang.levelExcellent;
    } else if (finalPercentage >= goodThreshold) {
        level = lang.levelGood;
    }

    // هنا يتم استخدام نصوص الواجهة (العربية أو الإنجليزية) لعرض النتيجة والتقييم
    finalScoreOutput.innerHTML = lang.finalScoreOutput(score, totalQuestions, level);

    mistakesContainer.innerHTML = '';
    let mistakesFound = false;
    
    quizData.forEach((q, index) => {
        if (!q.is_correct) {
            mistakesFound = true;
            let feedbackContent;
            
            if (q.quizType === 'mcq') {
                // نصوص الواجهة
                feedbackContent = lang.mistakesMCQ(q.user_answer || 'لم يتم الإجابة', q.correct_answer);
            } else {
                // نصوص الواجهة
                feedbackContent = lang.mistakesWriting(q.user_answer || 'لم يتم الإجابة', q.correct_answer, q.feedback);
            }
            
            mistakesContainer.innerHTML += `
                <div class="quiz-question-card" style="border: 2px solid var(--danger-color); margin-bottom: 15px;">
                    <h4>السؤال ${index + 1}: ${q.question}</h4>
                    <p style="color: var(--danger-color); font-weight: bold;">❌ ${lang.levelNeedsImprovement}:</p>
                    <p>${feedbackContent}</p>
                </div>
            `;
        }
    });
    
    if (!mistakesFound) {
        mistakesContainer.innerHTML = `<p style="text-align: center; color: var(--success-color); font-weight: bold;">أحسنت! لم ترتكب أي أخطاء.</p>`;
    }
}


// #############################################
// منطق الأدوات الوهمية المتقدم (Advanced Dummy Logic)
// #############################################

function showDummyResult(topic, statusElement, outputElement, resultSection, statusText, delay = 1000) {
    const loadingSpinner = resultSection.querySelector('.spinner');
    
    // إظهار منطقة النتائج وبدء المؤشر
    resultSection.classList.remove('hidden');
    loadingSpinner.classList.remove('hidden');
    statusElement.textContent = "جاري التوليد... الرجاء الانتظار.";

    setTimeout(() => {
        // إخفاء المؤشر وعرض النتيجة الوهمية
        loadingSpinner.classList.add('hidden');
        statusElement.textContent = statusText(topic);
        outputElement.innerHTML = `
            <h4>🎉 تم التوليد بنجاح (محتوى وهمي)</h4>
            <pre>هنا سيظهر المحتوى الكامل الذي يولده الذكاء الاصطناعي حول: ${topic}.
            البرمجة الحالية تُظهر محتوى وهمي لتأكيد عمل الواجهة بشكل كامل.
            
            1. **مقدمة:** ${topic}.
            2. **نقاط رئيسية:** يتم توليدها بواسطة الذكاء الاصطناعي.
            3. **خلاصة:** إنهاء المهمة.</pre>
        `;
    }, delay);
}

// *** Plant Knower Logic ***
function generatePlantKnower() {
    const topic = plantInput.value.trim();
    if (!topic) {
        alert("الرجاء إدخال اسم النبات.");
        return;
    }
    showDummyResult(topic, plantStatusTitle, plantOutputContent, plantResultSection, lang.plantStatus);
}

// *** Presentation Maker Logic ***
function generatePresentation() {
    const topic = presentationInput.value.trim();
    const slides = slideCountInput.value;
    if (!topic) {
        alert("الرجاء إدخال موضوع العرض.");
        return;
    }
    const fullTopic = `${topic} (${slides} شرائح)`;
    showDummyResult(fullTopic, presentationStatusTitle, presentationOutputContent, presentationResultSection, lang.presentationStatus);
}

// *** Game Designer Logic ***
function generateGame() {
    const topic = gameInput.value.trim();
    if (!topic) {
        alert("الرجاء إدخال المادة والفئة العمرية.");
        return;
    }
    showDummyResult(topic, gameStatusTitle, gameOutputContent, gameResultSection, lang.gameStatus);
}


// #############################################
// منطق لعبة جدول الضرب (Math Game Logic)
// #############################################

function startMathGame() {
    const maxNumber = parseInt(mathMaxNumberInput.value);
    const duration = parseInt(mathDurationSelect.value);

    if (isNaN(maxNumber) || maxNumber < 2 || maxNumber > 100 || isNaN(duration) || duration < 30) {
        alert("الرجاء إدخال أرقام صحيحة لتبدأ اللعبة.");
        return;
    }

    mathGameScore = 0;
    mathGameTotalQuestions = 0;
    mathGameTimer = duration;
    
    // تهيئة الواجهة
    mathGameControlsContainer.classList.add('hidden');
    mathGameArea.classList.remove('hidden');
    mathFinalResult.classList.add('hidden');
    mathAnswerInput.value = '';
    mathResultMessage.classList.add('hidden');
    
    updateMathDisplay();
    generateNewMathQuestion(maxNumber);
    
    // بدء المؤقت
    mathGameInterval = setInterval(() => {
        mathGameTimer--;
        updateMathDisplay();
        if (mathGameTimer <= 0) {
            stopMathGame(true);
        }
    }, 1000);
}

function updateMathDisplay() {
    mathTimerDisplay.textContent = lang.mathTimer(formatTime(mathGameTimer));
    mathScoreDisplay.textContent = lang.mathScore(mathGameScore);
}

function generateNewMathQuestion(max) {
    const num1 = Math.floor(Math.random() * max) + 1;
    const num2 = Math.floor(Math.random() * max) + 1;
    currentMathAnswer = num1 * num2;
    mathQuestionDisplay.textContent = `${num1} × ${num2} = ?`;
    mathAnswerInput.value = '';
    mathAnswerInput.focus();
}

function checkMathAnswer() {
    const userAnswer = parseInt(mathAnswerInput.value);
    const maxNumber = parseInt(mathMaxNumberInput.value);

    if (isNaN(userAnswer)) {
        mathResultMessage.textContent = "الرجاء إدخال رقم.";
        mathResultMessage.classList.remove('hidden');
        mathResultMessage.className = 'math-result-message';
        return;
    }

    mathGameTotalQuestions++;

    if (userAnswer === currentMathAnswer) {
        mathGameScore++;
        mathResultMessage.textContent = lang.mathResultCorrect;
        mathResultMessage.className = 'math-result-message correct';
    } else {
        mathResultMessage.textContent = lang.mathResultIncorrect;
        mathResultMessage.className = 'math-result-message incorrect';
    }

    mathResultMessage.classList.remove('hidden');
    
    // توليد السؤال التالي بعد فترة قصيرة
    setTimeout(() => {
        if (mathGameTimer > 0) {
            generateNewMathQuestion(maxNumber);
            mathResultMessage.classList.add('hidden');
        }
    }, 500);
}

function stopMathGame(showResult) {
    clearInterval(mathGameInterval);
    
    mathGameArea.classList.add('hidden');
    mathGameControlsContainer.classList.remove('hidden');

    if (showResult) {
        // عرض النتيجة النهائية
        mathFinalResult.classList.remove('hidden');
        const maxNum = parseInt(mathMaxNumberInput.value);
        mathFinalScore.textContent = lang.mathFinalScore(mathGameScore, mathGameTotalQuestions, maxNum);
    } else {
        mathFinalResult.classList.add('hidden');
    }
}

// #############################################
// ربط الأحداث الرئيسية
// #############################################

// Quiz Maker Events
generateQuizBtn.addEventListener('click', generateQuiz);
submitWritingAnswerBtn.addEventListener('click', handleSubmitWritingAnswer);

startNewQuizBtn.addEventListener('click', () => {
    quizInputText.value = '';
    quizResultSection.classList.add('hidden');
    quizContainer.innerHTML = '';
    quizFinalResult.classList.add('hidden');
    clearInterval(timerInterval);
    quizTimerDisplay.textContent = lang.quizTimeDisplay(formatTime(0));
});


// Math Game Events
startMathGameBtn.addEventListener('click', startMathGame);
mathAnswerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkMathAnswer();
    }
});
mathNextBtn.addEventListener('click', checkMathAnswer);
mathStopBtn.addEventListener('click', () => stopMathGame(true));
mathStartNewBtn.addEventListener('click', () => {
    mathFinalResult.classList.add('hidden');
    mathGameControlsContainer.classList.remove('hidden');
});


// #############################################
// بدء التطبيق (Initialization)
// #############################################

document.addEventListener('DOMContentLoaded', () => {
    updateUIForLanguage(currentLang);
    // البدء على أداة الاختبار الذكي
    switchTool('quiz');

    // إعداد رفع صورة النبات والمعالجة
    const plantFileInput = document.getElementById('plant-file-input');
    const plantPreview = document.getElementById('plant-preview');
    const identifyPlantBtn = document.getElementById('identify-plant-btn');

    function fileToDataUrl(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    function showPreview(file) {
        if (!file) return;
        fileToDataUrl(file).then(dataUrl => {
            plantPreview.src = dataUrl;
            plantPreview.classList.remove('hidden');
        }).catch(err => console.error('Preview error', err));
    }

    if (plantFileInput) {
        plantFileInput.addEventListener('change', (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) {
                showPreview(file);
                identifyPlantBtn.disabled = false;
            }
        });
    }

    if (identifyPlantBtn) {
        identifyPlantBtn.addEventListener('click', async () => {
            // عرض الواجهة
            plantResultSection.classList.remove('hidden');
            loadingSpinnerPlant.classList.remove('hidden');
            plantStatusTitle.textContent = 'جاري تحليل الصورة...';
            plantOutputContent.innerHTML = '';

            try {
                // إذا كانت هناك صورة مرفوعة
                const file = plantFileInput && plantFileInput.files && plantFileInput.files[0];
                let identification = null;

                if (file) {
                    // هنا نستخدم حل محاكاة محلي (بدون مفتاح خارجي)
                    // اقرأ اسم الملف وحاول استنتاج نوع نباتي بسيط كدليل.
                    const name = file.name.toLowerCase();

                    // بعض قواعد بسيطة للتجربة المحلية
                    if (name.includes('rose') || name.includes('وردة') ) {
                        identification = {
                            common_name: 'وردة (Rose)',
                            scientific_name: 'Rosa spp.',
                            family: 'Rosaceae',
                            description: 'نبات زينة شهير بأزهاره العطرية والجميلة.',
                            tips: 'مقاومة جيدة مع تربة جيدة التصريف وري معتدل.'
                        };
                    } else if (name.includes('olive') || name.includes('زيتون')) {
                        identification = {
                            common_name: 'شجرة الزيتون (Olive)',
                            scientific_name: 'Olea europaea',
                            family: 'Oleaceae',
                            description: 'شجرة معمرة تنتج ثمار الزيتون والزيت.',
                            tips: 'تحب التربة الجافة نسبياً والتعرض للشمس.'
                        };
                    } else if (name.includes('cactus') || name.includes('صبار')) {
                        identification = {
                            common_name: 'صبار (Cactus)',
                            scientific_name: 'Cactaceae spp.',
                            family: 'Cactaceae',
                            description: 'نبات صحراوي يتحمل الجفاف.',
                            tips: 'قليل من الماء وإضاءة جيدة.'
                        };
                    }

                    // محاكاة التحليل: إذا لم نتعرف من الاسم، نقول أننا عثرنا على نتيجة عامة
                    if (!identification) {
                        identification = {
                            common_name: 'نبات غير محدد (Unknown plant)',
                            scientific_name: 'N/A',
                            family: 'غير معروف',
                            description: 'لم يتم التعرف بدقة على النبات من الصورة في الوضع المحاكى.',
                            tips: 'حاول رفع صورة أوضح لأوراق أو أزهار النبات، أو أدخل اسم النبات يدوياً.'
                        };
                    }

                    // عرض النتيجة
                    plantStatusTitle.textContent = `النتيجة المحلّلة: ${identification.common_name}`;
                    plantOutputContent.innerHTML = `
                        <strong>الاسم العلمي:</strong> ${identification.scientific_name}<br>
                        <strong>العائلة:</strong> ${identification.family}<br>
                        <p><strong>وصف:</strong> ${identification.description}</p>
                        <p><strong>نصائح للعناية:</strong> ${identification.tips}</p>
                    `;

                } else if (plantInput && plantInput.value.trim()) {
                    // في حال المستخدم أدخل اسم النبات يدوياً، نعرض نتيجة وهمية مبنية على النص
                    const topic = plantInput.value.trim();
                    showDummyResult(topic, plantStatusTitle, plantOutputContent, plantResultSection, lang.plantStatus, 700);
                } else {
                    alert('الرجاء رفع صورة أو كتابة اسم النبات.');
                }

            } catch (err) {
                console.error('Plant ID error', err);
                plantOutputContent.textContent = 'فشل تحليل الصورة. حاول مرة أخرى.';
            } finally {
                loadingSpinnerPlant.classList.add('hidden');
            }
        });
    }
});