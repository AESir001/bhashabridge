
/*
=================================================
BHASHABRIDGE
Multilingual Customer Communication Toolkit

Created by: Ashik Elahi
Project collection: AE Lab Notes
=================================================
*/


// 1. MULTILINGUAL PHRASE DATABASE

const phrases = [

    {
        id: 1,
        category: "greetings",
        tone: "formal",
        title: "Welcoming a customer",

        english: "Welcome! How may I assist you?",
        bangla: "স্বাগতম। আমি আপনাকে কীভাবে সহযোগিতা করতে পারি?",
        hindi: "आपका स्वागत है। बताइए, मैं आपकी कैसे सहायता करूँ?"
    },

    {
        id: 2,
        category: "greetings",
        tone: "conversational",
        title: "Starting a conversation",

        english: "Hello! How can I help you today?",
        bangla: "হ্যালো! আজ কীভাবে আপনাকে সাহায্য করতে পারি?",
        hindi: "नमस्कार! आज मैं आपकी कैसे मदद करूँ?"
    },

    {
        id: 3,
        category: "customer-support",
        tone: "formal",
        title: "Acknowledging a concern",

        english: "Thank you for bringing this to our attention.",
        bangla: "বিষয়টি আমাদের নজরে আনার জন্য ধন্যবাদ।",
        hindi: "इस बात को हमारे ध्यान में लाने के लिए धन्यवाद।"
    },

    {
        id: 4,
        category: "customer-support",
        tone: "conversational",
        title: "Understanding a problem",

        english: "I understand your concern. Let me check this for you.",
        bangla: "আপনার উদ্বেগটি বুঝতে পারছি। বিষয়টি আমি যাচাই করে দেখছি।",
        hindi: "आपकी बात समझ में आई। कृपया मुझे इसे जाँचने दें।"
    },

    {
        id: 5,
        category: "scheduling",
        tone: "formal",
        title: "Confirming a suitable time",

        english: "Would this time be convenient for you?",
        bangla: "এই সময়টি কি আপনার জন্য সুবিধাজনক হবে?",
        hindi: "क्या यह समय आपके लिए सुविधाजनक रहेगा?"
    },

    {
        id: 6,
        category: "scheduling",
        tone: "conversational",
        title: "Changing an appointment",

        english: "Your appointment time has been changed.",
        bangla: "আপনার অ্যাপয়েন্টমেন্টের সময় পরিবর্তন করা হয়েছে।",
        hindi: "आपकी अपॉइंटमेंट का समय बदल दिया गया है।"
    },

    {
        id: 7,
        category: "education",
        tone: "formal",
        title: "Offering further explanation",

        english: "Please let me know if you need further clarification.",
        bangla: "আরও ব্যাখ্যার প্রয়োজন হলে অনুগ্রহ করে আমাকে জানাবেন।",
        hindi: "यदि आपको और स्पष्टीकरण चाहिए, तो कृपया मुझे बताएं।"
    },

    {
        id: 8,
        category: "education",
        tone: "conversational",
        title: "Explaining a concept",

        english: "Let's work through this step by step.",
        bangla: "চলুন, ধাপে ধাপে বিষয়টি বুঝে নিই।",
        hindi: "आइए, इसे चरण-दर-चरण समझते हैं।"
    },

    {
        id: 9,
        category: "feedback",
        tone: "formal",
        title: "Appreciating feedback",

        english: "We appreciate your feedback.",
        bangla: "আপনার মতামতের জন্য আমরা কৃতজ্ঞ।",
        hindi: "हम आपकी प्रतिक्रिया की सराहना करते हैं।"
    },

    {
        id: 10,
        category: "feedback",
        tone: "conversational",
        title: "Thanking someone for patience",

        english: "Thank you for your patience.",
        bangla: "ধৈর্য ধরার জন্য আপনাকে ধন্যবাদ।",
        hindi: "धैर्य रखने के लिए आपका धन्यवाद।"
    }

];


// 2. CONNECT HTML ELEMENTS

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const toneFilter = document.getElementById("toneFilter");

const phraseGrid = document.getElementById("phraseGrid");

const resultsSummary = document.getElementById("resultsSummary");


// 3. CATEGORY DISPLAY NAMES

const categoryNames = {

    greetings: "Greetings",

    "customer-support": "Customer Support",

    scheduling: "Scheduling",

    education: "Education",

    feedback: "Feedback"

};


// 4. CREATE A PHRASE CARD

function createPhraseCard(phrase) {

    const card = document.createElement("article");

    card.className = "phrase-card";


    // Category

    const category = document.createElement("p");

    category.className = "phrase-category";

    category.textContent =
        categoryNames[phrase.category] || phrase.category;


    // Phrase title

    const title = document.createElement("h3");

    title.textContent = phrase.title;


    // Communication style

    const tone = document.createElement("p");

    tone.className = "phrase-category";

    tone.textContent =
        phrase.tone === "formal"
            ? "Formal"
            : "Conversational";


    // Individual language entries

    const languages = [

        {
            name: "English",
            text: phrase.english
        },

        {
            name: "বাংলা · Bangla",
            text: phrase.bangla
        },

        {
            name: "हिन्दी · Hindi",
            text: phrase.hindi
        }

    ];


    const languageContainer = document.createElement("div");


    languages.forEach(language => {

        const entry = document.createElement("div");

        entry.className = "phrase-entry";


        const label = document.createElement("strong");

        label.textContent = language.name;


        const content = document.createElement("p");

        content.textContent = language.text;


        entry.append(label, content);

        languageContainer.appendChild(entry);

    });


    // Copy button

    const copyButton = document.createElement("button");

    copyButton.className = "phrase-copy";

    copyButton.type = "button";

    copyButton.textContent = "Copy all phrases";


    copyButton.addEventListener("click", async () => {

        const copyText = [

            phrase.title,

            "English: " + phrase.english,

            "Bangla: " + phrase.bangla,

            "Hindi: " + phrase.hindi

        ].join("\n");


        try {

            if (!navigator.clipboard) {
                throw new Error("Clipboard unavailable");
            }

            await navigator.clipboard.writeText(copyText);

            copyButton.textContent = "Copied! ✓";

        } catch (error) {

            copyButton.textContent = "Unable to copy";

            console.error("Copy failed:", error);

        }


        setTimeout(() => {

            copyButton.textContent = "Copy all phrases";

        }, 1800);

    });


    // Assemble card

    card.append(

        category,

        title,

        tone,

        languageContainer,

        copyButton

    );


    return card;

}


// 5. FILTER AND SEARCH PHRASES

function filterPhrases() {

    const searchTerm =
        searchInput.value.trim().toLocaleLowerCase();

    const selectedCategory = categoryFilter.value;

    const selectedTone = toneFilter.value;


    const filteredPhrases = phrases.filter(phrase => {

        const searchableText = [

            phrase.title,

            phrase.english,

            phrase.bangla,

            phrase.hindi,

            categoryNames[phrase.category]

        ].join(" ").toLocaleLowerCase();


        const matchesSearch =
            searchableText.includes(searchTerm);


        const matchesCategory =
            selectedCategory === "all" ||
            phrase.category === selectedCategory;


        const matchesTone =
            selectedTone === "all" ||
            phrase.tone === selectedTone;


        return (
            matchesSearch &&
            matchesCategory &&
            matchesTone
        );

    });


    // Display matching cards

    phraseGrid.replaceChildren();


    if (filteredPhrases.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No matching phrases found. Try another search.";

        phraseGrid.appendChild(message);

    } else {

        filteredPhrases.forEach(phrase => {

            phraseGrid.appendChild(
                createPhraseCard(phrase)
            );

        });

    }


    // Update result count

    resultsSummary.textContent =

        filteredPhrases.length +
        (filteredPhrases.length === 1
            ? " phrase found"
            : " phrases found");

}


// 6. CONNECT SEARCH AND FILTER EVENTS

searchInput.addEventListener(
    "input",
    filterPhrases
);

categoryFilter.addEventListener(
    "change",
    filterPhrases
);

toneFilter.addEventListener(
    "change",
    filterPhrases
);


// 7. INITIALIZE BHASHABRIDGE

filterPhrases();

console.log("BhashaBridge initialized successfully.");
console.log("Created by Ashik Elahi | AE Lab Notes");
