import React, { useState, useEffect } from 'react';

const VOCABULARY = {
  foods: [
    { en: 'chocolate', he: 'שוקולד', sound: 'ch', img: '🍫' },
    { en: 'coffee', he: 'קפה', sound: null, img: '☕' },
    { en: 'cookie', he: 'עוגיה', sound: null, img: '🍪' },
    { en: 'jam', he: 'ריבה', sound: null, img: '🫙' },
    { en: 'juice', he: 'מיץ', sound: null, img: '🧃' },
    { en: 'salad', he: 'סלט', sound: null, img: '🥗' },
    { en: 'sandwich', he: 'סנדוויץ׳', sound: 'ch', img: '🥪' },
    { en: 'tea', he: 'תה', sound: null, img: '🍵' },
    { en: 'water', he: 'מים', sound: null, img: '💧' },
    { en: 'bread', he: 'לחם', sound: null, img: '🍞' },
    { en: 'fish', he: 'דג', sound: 'sh', img: '🐟' },
    { en: 'meat', he: 'בשר', sound: null, img: '🥩' },
    { en: 'cheese', he: 'גבינה', sound: 'ch', img: '🧀' },
    { en: 'chicken', he: 'עוף', sound: 'ch', img: '🍗' },
    { en: 'chips', he: 'צ׳יפס', sound: 'ch', img: '🍟' },
    { en: 'spinach', he: 'תרד', sound: 'ch', img: '🥬' },
  ],
  vegetables: [
    { en: 'onion', he: 'בצל', sound: null, img: '🧅' },
    { en: 'carrot', he: 'גזר', sound: null, img: '🥕' },
    { en: 'tomato', he: 'עגבנייה', sound: null, img: '🍅' },
    { en: 'peppers', he: 'פלפלים', sound: null, img: '🫑' },
    { en: 'fruit', he: 'פירות', sound: null, img: '🍎' },
    { en: 'vegetables', he: 'ירקות', sound: null, img: '🥦' },
  ],
  numbers: [
    { en: 'one', he: 'אחת', sound: null, img: '1️⃣' },
    { en: 'two', he: 'שתיים', sound: null, img: '2️⃣' },
    { en: 'three', he: 'שלוש', sound: 'th', img: '3️⃣' },
    { en: 'four', he: 'ארבע', sound: null, img: '4️⃣' },
    { en: 'five', he: 'חמש', sound: null, img: '5️⃣' },
    { en: 'six', he: 'שש', sound: null, img: '6️⃣' },
    { en: 'seven', he: 'שבע', sound: null, img: '7️⃣' },
    { en: 'eight', he: 'שמונה', sound: null, img: '8️⃣' },
    { en: 'nine', he: 'תשע', sound: null, img: '9️⃣' },
    { en: 'ten', he: 'עשר', sound: null, img: '🔟' },
  ],
  days: [
    { en: 'Sunday', he: 'יום ראשון', sound: null, img: '☀️' },
    { en: 'Monday', he: 'יום שני', sound: null, img: '🌙' },
    { en: 'Tuesday', he: 'יום שלישי', sound: null, img: '🌟' },
    { en: 'Wednesday', he: 'יום רביעי', sound: null, img: '💫' },
    { en: 'Thursday', he: 'יום חמישי', sound: 'th', img: '⭐' },
    { en: 'Friday', he: 'יום שישי', sound: null, img: '🌈' },
    { en: 'Saturday', he: 'שבת', sound: null, img: '✨' },
  ],
  chWords: [
    { en: 'chocolate', he: 'שוקולד', img: '🍫' },
    { en: 'cheese', he: 'גבינה', img: '🧀' },
    { en: 'chicken', he: 'עוף', img: '🍗' },
    { en: 'children', he: 'ילדים', img: '👧👦' },
    { en: 'chips', he: 'צ׳יפס', img: '🍟' },
    { en: 'kitchen', he: 'מטבח', img: '🍳' },
    { en: 'spinach', he: 'תרד', img: '🥬' },
    { en: 'chair', he: 'כיסא', img: '🪑' },
    { en: 'teacher', he: 'מורה', img: '👩‍🏫' },
    { en: 'sandwich', he: 'סנדוויץ׳', img: '🥪' },
  ],
  shWords: [
    { en: 'ship', he: 'ספינה', img: '🚢' },
    { en: 'shop', he: 'חנות', img: '🏪' },
    { en: 'fish', he: 'דג', img: '🐟' },
    { en: 'dish', he: 'צלחת', img: '🍽️' },
    { en: 'she', he: 'היא', img: '👩' },
    { en: 'shirt', he: 'חולצה', img: '👕' },
    { en: 'shoes', he: 'נעליים', img: '👟' },
    { en: 'sheep', he: 'כבשה', img: '🐑' },
    { en: 'shell', he: 'צדף', img: '🐚' },
    { en: 'shower', he: 'מקלחת', img: '🚿' },
  ],
  thWords: [
    { en: 'birthday', he: 'יום הולדת', img: '🎂' },
    { en: 'thank you', he: 'תודה', img: '🙏' },
    { en: 'father', he: 'אבא', img: '👨' },
    { en: 'mother', he: 'אמא', img: '👩' },
    { en: 'mouth', he: 'פה', img: '👄' },
    { en: 'teeth', he: 'שיניים', img: '🦷' },
    { en: 'thirsty', he: 'צמא', img: '🥤' },
    { en: 'three', he: 'שלוש', img: '3️⃣' },
    { en: 'Thursday', he: 'יום חמישי', img: '⭐' },
  ],
  other: [
    { en: 'table', he: 'שולחן', img: '🪑' },
    { en: 'restaurant', he: 'מסעדה', img: '🍽️' },
    { en: 'hungry', he: 'רעב', img: '😋' },
  ],
  phrases: [
    { en: 'I like', he: 'אני אוהב/ת' },
    { en: "I don't like", he: 'אני לא אוהב/ת' },
    { en: 'I want', he: 'אני רוצה' },
    { en: 'I see', he: 'אני רואה' },
  ],
};

const SENTENCES_EXERCISE = [
  { sentence: 'I drink ___ every day.', options: ['onion', 'water'], correct: 'water' },
  { sentence: 'I eat ___ for breakfast.', options: ['bread', 'table'], correct: 'bread' },
  { sentence: 'The ___ is orange.', options: ['carrot', 'water'], correct: 'carrot' },
  { sentence: 'I like ___ on my sandwich.', options: ['cheese', 'chair'], correct: 'cheese' },
  { sentence: 'My favorite fruit is ___.', options: ['chicken', 'apple'], correct: 'apple' },
  { sentence: 'I am ___, I want to eat.', options: ['hungry', 'thirsty'], correct: 'hungry' },
  { sentence: 'I am ___, I want to drink.', options: ['hungry', 'thirsty'], correct: 'thirsty' },
  { sentence: 'We eat dinner at the ___.', options: ['restaurant', 'shower'], correct: 'restaurant' },
  { sentence: 'Put the food on the ___.', options: ['table', 'ship'], correct: 'table' },
  { sentence: 'The ___ is red and round.', options: ['tomato', 'carrot'], correct: 'tomato' },
  { sentence: 'I drink ___ in the morning.', options: ['coffee', 'fish'], correct: 'coffee' },
  { sentence: 'The ___ swims in water.', options: ['fish', 'chicken'], correct: 'fish' },
  { sentence: 'I sit on a ___.', options: ['chair', 'cheese'], correct: 'chair' },
  { sentence: 'My ___ teaches me English.', options: ['teacher', 'kitchen'], correct: 'teacher' },
  { sentence: 'I wash in the ___.', options: ['shower', 'shop'], correct: 'shower' },
];

const READING_TEXTS = [
  {
    title: 'At the Restaurant',
    text: `My name is Dan. Today is Thursday. I go to a restaurant with my mother and father. I am very hungry! I want chicken and chips. My mother wants fish and salad. My father wants a sandwich and juice. We all drink water. The food is very good. I like this restaurant!`,
    questions: [
      { q: 'Dan goes to a restaurant on Thursday.', a: true },
      { q: 'Dan is thirsty.', a: false },
      { q: 'Dan wants fish.', a: false },
      { q: 'Dan wants chicken and chips.', a: true },
      { q: "Dan's mother wants salad.", a: true },
      { q: "Dan's father drinks coffee.", a: false },
      { q: 'They all drink water.', a: true },
      { q: 'Dan likes the restaurant.', a: true },
    ],
  },
  {
    title: 'My Kitchen',
    text: `I have a big kitchen. In the kitchen there is a table and four chairs. On the table I see bread, cheese, and jam. I also see three tomatoes and two onions. My mother makes a salad with vegetables. I am hungry! I want a sandwich with cheese. My mother says "Thank you for helping!" I love my kitchen.`,
    questions: [
      { q: 'The kitchen is small.', a: false },
      { q: 'There are four chairs in the kitchen.', a: true },
      { q: 'There is chocolate on the table.', a: false },
      { q: 'There are three tomatoes.', a: true },
      { q: 'Mother makes a salad.', a: true },
      { q: 'The child wants a sandwich.', a: true },
      { q: 'The sandwich has fish.', a: false },
      { q: 'Mother says "Thank you".', a: true },
    ],
  },
];

const I_SEE_ITEMS = [
  { item: 'ball', img: '⚽' },
  { item: 'book', img: '📚' },
  { item: 'apple', img: '🍎' },
  { item: 'cat', img: '🐱' },
  { item: 'dog', img: '🐕' },
  { item: 'fish', img: '🐟' },
  { item: 'bird', img: '🐦' },
  { item: 'flower', img: '🌸' },
  { item: 'tree', img: '🌳' },
  { item: 'car', img: '🚗' },
  { item: 'chair', img: '🪑' },
  { item: 'table', img: '🪑' },
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    fontFamily: "'Fredoka', 'Varela Round', sans-serif",
    padding: '20px',
    direction: 'rtl',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '30px',
    padding: '30px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  title: {
    fontSize: '2.5rem',
    textAlign: 'center',
    color: '#5a4fcf',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    color: '#888',
    marginBottom: '30px',
  },
  navGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px',
    marginBottom: '30px',
  },
  navBtn: {
    padding: '20px 15px',
    fontSize: '1.1rem',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: 'bold',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  navEmoji: {
    fontSize: '2.5rem',
  },
  moduleTitle: {
    fontSize: '2rem',
    color: '#5a4fcf',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  backBtn: {
    background: '#e0e0e0',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '15px',
    cursor: 'pointer',
    fontSize: '1rem',
    marginBottom: '20px',
  },
  card: {
    background: 'linear-gradient(145deg, #fff, #f0f0f0)',
    borderRadius: '20px',
    padding: '20px',
    margin: '10px',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    minWidth: '120px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  cardEmoji: {
    fontSize: '3rem',
    marginBottom: '10px',
  },
  cardEn: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#333',
    direction: 'ltr',
  },
  cardHe: {
    fontSize: '1rem',
    color: '#666',
    marginTop: '5px',
  },
  soundBadge: {
    background: '#ff6b6b',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '10px',
    fontSize: '0.8rem',
    marginTop: '8px',
    fontWeight: 'bold',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '10px',
  },
  section: {
    marginBottom: '30px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: '#764ba2',
    marginBottom: '15px',
    borderBottom: '3px solid #f093fb',
    paddingBottom: '10px',
  },
  exerciseBox: {
    background: '#f8f9ff',
    borderRadius: '20px',
    padding: '25px',
    marginBottom: '20px',
    border: '3px solid #e0e5ff',
  },
  sentence: {
    fontSize: '1.4rem',
    marginBottom: '15px',
    direction: 'ltr',
    textAlign: 'left',
  },
  optionBtn: {
    padding: '12px 25px',
    fontSize: '1.2rem',
    margin: '5px',
    borderRadius: '15px',
    border: '3px solid #ddd',
    background: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  correct: {
    background: '#4ade80',
    borderColor: '#22c55e',
    color: 'white',
    transform: 'scale(1.05)',
  },
  wrong: {
    background: '#f87171',
    borderColor: '#ef4444',
    color: 'white',
  },
  readingText: {
    background: '#fffbeb',
    padding: '25px',
    borderRadius: '20px',
    fontSize: '1.3rem',
    lineHeight: '2',
    direction: 'ltr',
    textAlign: 'left',
    marginBottom: '25px',
    border: '3px solid #fcd34d',
  },
  questionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    background: '#f0fdf4',
    borderRadius: '15px',
    marginBottom: '10px',
    direction: 'ltr',
  },
  yesNoBtn: {
    padding: '10px 20px',
    fontSize: '1.1rem',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  sortContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginTop: '20px',
  },
  sortColumn: {
    background: '#f0f9ff',
    borderRadius: '20px',
    padding: '20px',
    minHeight: '300px',
    border: '3px dashed #60a5fa',
  },
  sortTitle: {
    textAlign: 'center',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#1d4ed8',
  },
  wordPool: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '30px',
    padding: '20px',
    background: '#fef3c7',
    borderRadius: '20px',
  },
  draggableWord: {
    padding: '10px 18px',
    background: 'white',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1.1rem',
    border: '2px solid #d1d5db',
    transition: 'all 0.2s',
    direction: 'ltr',
  },
  sortedWord: {
    padding: '8px 15px',
    background: '#dbeafe',
    borderRadius: '10px',
    margin: '5px',
    display: 'inline-block',
    direction: 'ltr',
  },
  progressBar: {
    width: '100%',
    height: '20px',
    background: '#e5e7eb',
    borderRadius: '10px',
    overflow: 'hidden',
    marginBottom: '20px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #4ade80, #22c55e)',
    transition: 'width 0.5s ease',
    borderRadius: '10px',
  },
  scoreDisplay: {
    textAlign: 'center',
    fontSize: '2rem',
    color: '#5a4fcf',
    marginBottom: '20px',
  },
  starContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '20px',
  },
  star: {
    fontSize: '3rem',
    transition: 'all 0.3s ease',
  },
  testSection: {
    background: '#fef2f2',
    borderRadius: '20px',
    padding: '25px',
    marginBottom: '25px',
    border: '3px solid #fca5a5',
  },
  testTitle: {
    fontSize: '1.4rem',
    color: '#dc2626',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  writeBox: {
    background: 'white',
    borderRadius: '15px',
    padding: '20px',
    marginBottom: '15px',
    border: '2px solid #e5e7eb',
  },
  writePrompt: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '15px',
  },
  bigEmoji: {
    fontSize: '4rem',
  },
  input: {
    width: '100%',
    padding: '15px',
    fontSize: '1.2rem',
    borderRadius: '12px',
    border: '3px solid #d1d5db',
    direction: 'ltr',
    textAlign: 'left',
  },
  helpTable: {
    background: '#ecfdf5',
    borderRadius: '15px',
    padding: '20px',
    marginBottom: '20px',
  },
  helpRow: {
    display: 'flex',
    gap: '20px',
    marginBottom: '10px',
    alignItems: 'center',
  },
  helpCell: {
    background: 'white',
    padding: '10px 20px',
    borderRadius: '10px',
    direction: 'ltr',
  },
  soundExercise: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px',
    background: '#f0fdf4',
    borderRadius: '15px',
    marginBottom: '15px',
  },
  soundOptions: {
    display: 'flex',
    gap: '10px',
  },
  soundBtn: {
    padding: '15px 30px',
    fontSize: '1.3rem',
    borderRadius: '15px',
    border: '3px solid #d1d5db',
    background: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.2s',
  },
  confetti: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 1000,
  },
};

const colors = [
  { bg: '#fef3c7', hover: '#fcd34d', text: '#92400e' },
  { bg: '#dbeafe', hover: '#60a5fa', text: '#1e40af' },
  { bg: '#dcfce7', hover: '#4ade80', text: '#166534' },
  { bg: '#fce7f3', hover: '#f472b6', text: '#9d174d' },
  { bg: '#e0e7ff', hover: '#818cf8', text: '#3730a3' },
  { bg: '#ccfbf1', hover: '#2dd4bf', text: '#115e59' },
  { bg: '#fee2e2', hover: '#f87171', text: '#991b1b' },
  { bg: '#fef9c3', hover: '#facc15', text: '#854d0e' },
];

function VocabularyModule({ category, title, emoji }) {
  const [flipped, setFlipped] = useState({});
  const words = VOCABULARY[category] || [];

  const toggleFlip = (idx) => {
    setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div>
      <h2 style={styles.sectionTitle}>
        {emoji} {title}
      </h2>
      <div style={styles.grid}>
        {words.map((word, idx) => (
          <div
            key={idx}
            style={{
              ...styles.card,
              background: flipped[idx]
                ? 'linear-gradient(145deg, #dcfce7, #bbf7d0)'
                : 'linear-gradient(145deg, #fff, #f0f0f0)',
              transform: flipped[idx] ? 'scale(1.05)' : 'scale(1)',
            }}
            onClick={() => toggleFlip(idx)}
          >
            <div style={styles.cardEmoji}>{word.img}</div>
            <div style={styles.cardEn}>{word.en}</div>
            {flipped[idx] && <div style={styles.cardHe}>{word.he}</div>}
            {word.sound && <div style={styles.soundBadge}>{word.sound}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function SoundsModule() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);

  const allSoundWords = [
    ...VOCABULARY.chWords.map((w) => ({ ...w, correctSound: 'ch' })),
    ...VOCABULARY.shWords.map((w) => ({ ...w, correctSound: 'sh' })),
    ...VOCABULARY.thWords.map((w) => ({ ...w, correctSound: 'th' })),
  ];

  const [shuffledWords] = useState(() => shuffle(allSoundWords).slice(0, 15));

  const handleAnswer = (idx, sound) => {
    if (answers[idx]) return;
    const isCorrect = shuffledWords[idx].correctSound === sound;
    setAnswers((prev) => ({ ...prev, [idx]: { sound, isCorrect } }));
    if (isCorrect) setScore((s) => s + 1);
  };

  return (
    <div>
      <h2 style={styles.sectionTitle}>🔊 תרגול צלילים - ch / sh / th</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        לחץ על הצליל הנכון עבור כל מילה
      </p>

      <div style={styles.scoreDisplay}>
        ⭐ {score} / {shuffledWords.length}
      </div>

      {shuffledWords.map((word, idx) => (
        <div key={idx} style={styles.soundExercise}>
          <div style={{ fontSize: '2.5rem', minWidth: '60px' }}>{word.img}</div>
          <div
            style={{ fontSize: '1.5rem', fontWeight: 'bold', minWidth: '120px', direction: 'ltr' }}
          >
            {word.en}
          </div>
          <div style={styles.soundOptions}>
            {['ch', 'sh', 'th'].map((sound) => (
              <button
                key={sound}
                style={{
                  ...styles.soundBtn,
                  ...(answers[idx]?.sound === sound
                    ? answers[idx].isCorrect
                      ? styles.correct
                      : styles.wrong
                    : {}),
                  ...(answers[idx] && answers[idx].sound !== sound && word.correctSound === sound
                    ? { background: '#4ade80', borderColor: '#22c55e' }
                    : {}),
                }}
                onClick={() => handleAnswer(idx, sound)}
                disabled={!!answers[idx]}
              >
                {sound}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SortingModule() {
  const [sorted, setSorted] = useState({ numbers: [], days: [], foods: [] });
  const [pool, setPool] = useState([]);

  useEffect(() => {
    const nums = VOCABULARY.numbers.slice(0, 5).map((w) => ({ ...w, cat: 'numbers' }));
    const days = VOCABULARY.days.slice(0, 5).map((w) => ({ ...w, cat: 'days' }));
    const foods = VOCABULARY.foods.slice(0, 5).map((w) => ({ ...w, cat: 'foods' }));
    setPool(shuffle([...nums, ...days, ...foods]));
  }, []);

  const handleSort = (word, targetCat) => {
    const isCorrect = word.cat === targetCat;
    if (isCorrect) {
      setSorted((prev) => ({
        ...prev,
        [targetCat]: [...prev[targetCat], word],
      }));
      setPool((prev) => prev.filter((w) => w.en !== word.en));
    }
  };

  const [selectedWord, setSelectedWord] = useState(null);

  return (
    <div>
      <h2 style={styles.sectionTitle}>📦 מיון מילים לקטגוריות</h2>
      <p style={{ marginBottom: '20px', color: '#666' }}>
        לחץ על מילה ואז על הקטגוריה המתאימה
      </p>

      <div style={styles.wordPool}>
        {pool.map((word, idx) => (
          <div
            key={idx}
            style={{
              ...styles.draggableWord,
              background: selectedWord?.en === word.en ? '#fcd34d' : 'white',
              transform: selectedWord?.en === word.en ? 'scale(1.1)' : 'scale(1)',
            }}
            onClick={() => setSelectedWord(word)}
          >
            {word.img} {word.en}
          </div>
        ))}
      </div>

      {pool.length === 0 && (
        <div style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '20px' }}>
          🎉 כל הכבוד! מיינת את כל המילים! 🎉
        </div>
      )}

      <div style={styles.sortContainer}>
        <div
          style={{
            ...styles.sortColumn,
            background: selectedWord ? '#dbeafe' : '#f0f9ff',
            cursor: selectedWord ? 'pointer' : 'default',
          }}
          onClick={() => selectedWord && handleSort(selectedWord, 'numbers')}
        >
          <div style={styles.sortTitle}>🔢 מספרים</div>
          {sorted.numbers.map((w, i) => (
            <span key={i} style={styles.sortedWord}>
              {w.img} {w.en}
            </span>
          ))}
        </div>

        <div
          style={{
            ...styles.sortColumn,
            background: selectedWord ? '#dcfce7' : '#f0f9ff',
            cursor: selectedWord ? 'pointer' : 'default',
          }}
          onClick={() => selectedWord && handleSort(selectedWord, 'days')}
        >
          <div style={styles.sortTitle}>📅 ימים</div>
          {sorted.days.map((w, i) => (
            <span key={i} style={styles.sortedWord}>
              {w.img} {w.en}
            </span>
          ))}
        </div>

        <div
          style={{
            ...styles.sortColumn,
            background: selectedWord ? '#fce7f3' : '#f0f9ff',
            cursor: selectedWord ? 'pointer' : 'default',
          }}
          onClick={() => selectedWord && handleSort(selectedWord, 'foods')}
        >
          <div style={styles.sortTitle}>🍽️ מאכלים</div>
          {sorted.foods.map((w, i) => (
            <span key={i} style={styles.sortedWord}>
              {w.img} {w.en}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SentencesModule() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);

  const handleAnswer = (idx, option) => {
    if (answers[idx]) return;
    const isCorrect = SENTENCES_EXERCISE[idx].correct === option;
    setAnswers((prev) => ({ ...prev, [idx]: { option, isCorrect } }));
    if (isCorrect) setScore((s) => s + 1);
  };

  return (
    <div>
      <h2 style={styles.sectionTitle}>✏️ בחירת מילה נכונה במשפט</h2>
      <div style={styles.scoreDisplay}>
        ⭐ {score} / {SENTENCES_EXERCISE.length}
      </div>

      {SENTENCES_EXERCISE.map((item, idx) => (
        <div key={idx} style={styles.exerciseBox}>
          <div style={styles.sentence}>{item.sentence}</div>
          <div>
            {item.options.map((opt) => (
              <button
                key={opt}
                style={{
                  ...styles.optionBtn,
                  ...(answers[idx]?.option === opt
                    ? answers[idx].isCorrect
                      ? styles.correct
                      : styles.wrong
                    : {}),
                  ...(answers[idx] && answers[idx].option !== opt && item.correct === opt
                    ? styles.correct
                    : {}),
                }}
                onClick={() => handleAnswer(idx, opt)}
                disabled={!!answers[idx]}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ReadingModule() {
  const [textIdx, setTextIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);

  const currentText = READING_TEXTS[textIdx];

  const handleAnswer = (qIdx, answer) => {
    const key = `${textIdx}-${qIdx}`;
    if (answers[key]) return;
    const isCorrect = currentText.questions[qIdx].a === answer;
    setAnswers((prev) => ({ ...prev, [key]: { answer, isCorrect } }));
    if (isCorrect) setScore((s) => s + 1);
  };

  return (
    <div>
      <h2 style={styles.sectionTitle}>📖 הבנת הנקרא</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {READING_TEXTS.map((t, i) => (
          <button
            key={i}
            style={{
              ...styles.optionBtn,
              background: textIdx === i ? '#818cf8' : 'white',
              color: textIdx === i ? 'white' : '#333',
            }}
            onClick={() => setTextIdx(i)}
          >
            טקסט {i + 1}: {t.title}
          </button>
        ))}
      </div>

      <div style={styles.readingText}>{currentText.text}</div>

      <h3 style={{ marginBottom: '15px' }}>ענה Yes או No:</h3>

      {currentText.questions.map((q, qIdx) => {
        const key = `${textIdx}-${qIdx}`;
        return (
          <div key={qIdx} style={styles.questionRow}>
            <span style={{ flex: 1, fontSize: '1.1rem' }}>{q.q}</span>
            <button
              style={{
                ...styles.yesNoBtn,
                background:
                  answers[key]?.answer === true
                    ? answers[key].isCorrect
                      ? '#4ade80'
                      : '#f87171'
                    : '#dcfce7',
                color: answers[key]?.answer === true ? 'white' : '#166534',
              }}
              onClick={() => handleAnswer(qIdx, true)}
              disabled={!!answers[key]}
            >
              Yes ✓
            </button>
            <button
              style={{
                ...styles.yesNoBtn,
                background:
                  answers[key]?.answer === false
                    ? answers[key].isCorrect
                      ? '#4ade80'
                      : '#f87171'
                    : '#fee2e2',
                color: answers[key]?.answer === false ? 'white' : '#991b1b',
              }}
              onClick={() => handleAnswer(qIdx, false)}
              disabled={!!answers[key]}
            >
              No ✗
            </button>
            {answers[key] && !answers[key].isCorrect && (
              <span style={{ color: '#4ade80', fontWeight: 'bold' }}>
                → {q.a ? 'Yes' : 'No'}
              </span>
            )}
          </div>
        );
      })}

      <div style={{ ...styles.scoreDisplay, marginTop: '20px' }}>ניקוד: ⭐ {score}</div>
    </div>
  );
}

function WritingModule() {
  const [items] = useState(() => shuffle(I_SEE_ITEMS).slice(0, 6));
  const [answers, setAnswers] = useState({});

  const numbers = ['one', 'two', 'three', 'four', 'five'];

  return (
    <div>
      <h2 style={styles.sectionTitle}>✍️ כתיבת משפטים לפי תמונה</h2>

      <div style={styles.helpTable}>
        <h3 style={{ marginBottom: '15px' }}>עזרה - השתמש בטבלה:</h3>
        <div style={styles.helpRow}>
          <div style={styles.helpCell}>
            <strong>I see</strong>
          </div>
          <div style={styles.helpCell}>one / two / three / four / five</div>
          <div style={styles.helpCell}>+ שם החפץ</div>
        </div>
        <div style={{ marginTop: '10px', color: '#666' }}>
          דוגמה: I see two balls / I see one cat
        </div>
      </div>

      {items.map((item, idx) => {
        const count = (idx % 5) + 1;
        return (
          <div key={idx} style={styles.writeBox}>
            <div style={styles.writePrompt}>
              <div style={styles.bigEmoji}>
                {Array(count)
                  .fill(item.img)
                  .map((e, i) => (
                    <span key={i}>{e}</span>
                  ))}
              </div>
              <div style={{ color: '#666' }}>
                ({count} {item.item}
                {count > 1 ? 's' : ''})
              </div>
            </div>
            <input
              type="text"
              style={{
                ...styles.input,
                borderColor: answers[idx]?.correct ? '#4ade80' : '#d1d5db',
                background: answers[idx]?.correct ? '#dcfce7' : 'white',
              }}
              placeholder="I see..."
              onChange={(e) => {
                const val = e.target.value.toLowerCase().trim();
                const expected = `i see ${numbers[count - 1]} ${item.item}${count > 1 ? 's' : ''}`;
                const altExpected = `i see ${numbers[count - 1]} ${item.item}`;
                setAnswers((prev) => ({
                  ...prev,
                  [idx]: {
                    value: val,
                    correct: val === expected || val === altExpected,
                  },
                }));
              }}
            />
            {answers[idx]?.correct && (
              <div style={{ color: '#4ade80', marginTop: '10px', fontSize: '1.2rem' }}>
                ✓ מצוין!
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function TestModule() {
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const testSounds = shuffle([
    ...VOCABULARY.chWords.slice(0, 3).map((w) => ({ ...w, correctSound: 'ch' })),
    ...VOCABULARY.shWords.slice(0, 3).map((w) => ({ ...w, correctSound: 'sh' })),
    ...VOCABULARY.thWords.slice(0, 2).map((w) => ({ ...w, correctSound: 'th' })),
  ]);

  const testSortWords = shuffle([
    ...VOCABULARY.numbers.slice(0, 3).map((w) => ({ ...w, cat: 'numbers' })),
    ...VOCABULARY.days.slice(0, 3).map((w) => ({ ...w, cat: 'days' })),
    ...VOCABULARY.foods.slice(0, 3).map((w) => ({ ...w, cat: 'foods' })),
  ]);

  const testSentences = shuffle(SENTENCES_EXERCISE).slice(0, 5);

  const testReading = READING_TEXTS[0];
  const testQuestions = testReading.questions.slice(0, 5);

  const testWriteItems = shuffle(I_SEE_ITEMS).slice(0, 3);

  const calculateScore = () => {
    let score = 0;
    let total = 0;

    testSounds.forEach((w, i) => {
      total += 10;
      if (answers[`sound-${i}`] === w.correctSound) score += 10;
    });

    testSortWords.forEach((w, i) => {
      total += 10;
      if (answers[`sort-${i}`] === w.cat) score += 10;
    });

    testSentences.forEach((s, i) => {
      total += 10;
      if (answers[`sent-${i}`] === s.correct) score += 10;
    });

    testQuestions.forEach((q, i) => {
      total += 10;
      if (answers[`read-${i}`] === q.a) score += 10;
    });

    return Math.round((score / total) * 100);
  };

  const handleSubmit = () => {
    const score = calculateScore();
    setTotalScore(score);
    setSubmitted(true);
  };

  const getStars = (score) => {
    if (score >= 90) return 5;
    if (score >= 80) return 4;
    if (score >= 70) return 3;
    if (score >= 60) return 2;
    return 1;
  };

  if (submitted) {
    const stars = getStars(totalScore);
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h1 style={{ fontSize: '3rem', color: '#5a4fcf', marginBottom: '20px' }}>
          🎉 סיימת את המבחן! 🎉
        </h1>

        <div style={styles.starContainer}>
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              style={{
                ...styles.star,
                color: s <= stars ? '#fbbf24' : '#d1d5db',
                transform: s <= stars ? 'scale(1.2)' : 'scale(1)',
              }}
            >
              ⭐
            </span>
          ))}
        </div>

        <div style={{ fontSize: '4rem', fontWeight: 'bold', color: '#5a4fcf', marginBottom: '20px' }}>
          {totalScore}%
        </div>

        <div style={{ fontSize: '1.5rem', color: '#666' }}>
          {totalScore >= 90 && 'מעולה! אתה מוכן למבחן! 🚀'}
          {totalScore >= 70 && totalScore < 90 && 'יופי! כדאי לחזור על החומר עוד קצת 📚'}
          {totalScore < 70 && 'בוא נתרגל עוד קצת, אתה יכול! 💪'}
        </div>

        <button
          style={{
            ...styles.optionBtn,
            background: '#818cf8',
            color: 'white',
            marginTop: '30px',
            padding: '15px 40px',
            fontSize: '1.3rem',
          }}
          onClick={() => {
            setSubmitted(false);
            setAnswers({});
            setCurrentSection(0);
          }}
        >
          נסה שוב
        </button>
      </div>
    );
  }

  const sections = [
    {
      title: '🔊 חלק א׳ - צלילים',
      content: (
        <>
          <p style={{ marginBottom: '20px' }}>בחר את הצליל הנכון לכל מילה:</p>
          {testSounds.map((word, idx) => (
            <div key={idx} style={styles.soundExercise}>
              <div style={{ fontSize: '2.5rem', minWidth: '60px' }}>{word.img}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', minWidth: '120px', direction: 'ltr' }}>
                {word.en}
              </div>
              <div style={styles.soundOptions}>
                {['ch', 'sh', 'th'].map((sound) => (
                  <button
                    key={sound}
                    style={{
                      ...styles.soundBtn,
                      background: answers[`sound-${idx}`] === sound ? '#818cf8' : 'white',
                      color: answers[`sound-${idx}`] === sound ? 'white' : '#333',
                    }}
                    onClick={() => setAnswers((p) => ({ ...p, [`sound-${idx}`]: sound }))}
                  >
                    {sound}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      ),
    },
    {
      title: '📦 חלק ב׳ - מיון מילים',
      content: (
        <>
          <p style={{ marginBottom: '20px' }}>בחר את הקטגוריה הנכונה לכל מילה:</p>
          {testSortWords.map((word, idx) => (
            <div key={idx} style={{ ...styles.exerciseBox, display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '2rem', minWidth: '50px' }}>{word.img}</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', minWidth: '100px', direction: 'ltr' }}>
                {word.en}
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { key: 'numbers', label: '🔢 מספרים' },
                  { key: 'days', label: '📅 ימים' },
                  { key: 'foods', label: '🍽️ מאכלים' },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    style={{
                      ...styles.optionBtn,
                      background: answers[`sort-${idx}`] === cat.key ? '#818cf8' : 'white',
                      color: answers[`sort-${idx}`] === cat.key ? 'white' : '#333',
                    }}
                    onClick={() => setAnswers((p) => ({ ...p, [`sort-${idx}`]: cat.key }))}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      ),
    },
    {
      title: '✏️ חלק ג׳ - השלמת משפטים',
      content: (
        <>
          <p style={{ marginBottom: '20px' }}>בחר את המילה הנכונה:</p>
          {testSentences.map((item, idx) => (
            <div key={idx} style={styles.exerciseBox}>
              <div style={styles.sentence}>{item.sentence}</div>
              <div>
                {item.options.map((opt) => (
                  <button
                    key={opt}
                    style={{
                      ...styles.optionBtn,
                      background: answers[`sent-${idx}`] === opt ? '#818cf8' : 'white',
                      color: answers[`sent-${idx}`] === opt ? 'white' : '#333',
                    }}
                    onClick={() => setAnswers((p) => ({ ...p, [`sent-${idx}`]: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      ),
    },
    {
      title: '📖 חלק ד׳ - הבנת הנקרא',
      content: (
        <>
          <div style={styles.readingText}>{testReading.text}</div>
          <h3 style={{ marginBottom: '15px' }}>ענה Yes או No:</h3>
          {testQuestions.map((q, qIdx) => (
            <div key={qIdx} style={styles.questionRow}>
              <span style={{ flex: 1, fontSize: '1.1rem' }}>{q.q}</span>
              <button
                style={{
                  ...styles.yesNoBtn,
                  background: answers[`read-${qIdx}`] === true ? '#818cf8' : '#dcfce7',
                  color: answers[`read-${qIdx}`] === true ? 'white' : '#166534',
                }}
                onClick={() => setAnswers((p) => ({ ...p, [`read-${qIdx}`]: true }))}
              >
                Yes ✓
              </button>
              <button
                style={{
                  ...styles.yesNoBtn,
                  background: answers[`read-${qIdx}`] === false ? '#818cf8' : '#fee2e2',
                  color: answers[`read-${qIdx}`] === false ? 'white' : '#991b1b',
                }}
                onClick={() => setAnswers((p) => ({ ...p, [`read-${qIdx}`]: false }))}
              >
                No ✗
              </button>
            </div>
          ))}
        </>
      ),
    },
    {
      title: '✍️ חלק ה׳ - כתיבת משפטים',
      content: (
        <>
          <div style={styles.helpTable}>
            <div style={styles.helpRow}>
              <div style={styles.helpCell}>
                <strong>I see</strong>
              </div>
              <div style={styles.helpCell}>one / two / three / four / five</div>
              <div style={styles.helpCell}>+ שם החפץ</div>
            </div>
          </div>
          {testWriteItems.map((item, idx) => {
            const count = idx + 1;
            return (
              <div key={idx} style={styles.writeBox}>
                <div style={styles.writePrompt}>
                  <div style={styles.bigEmoji}>
                    {Array(count)
                      .fill(item.img)
                      .map((e, i) => (
                        <span key={i}>{e}</span>
                      ))}
                  </div>
                </div>
                <input
                  type="text"
                  style={styles.input}
                  placeholder="I see..."
                  onChange={(e) =>
                    setAnswers((p) => ({ ...p, [`write-${idx}`]: e.target.value }))
                  }
                />
              </div>
            );
          })}
        </>
      ),
    },
  ];

  return (
    <div>
      <h2 style={styles.sectionTitle}>📝 מבחן לדוגמה</h2>

      <div style={styles.progressBar}>
        <div
          style={{ ...styles.progressFill, width: `${((currentSection + 1) / sections.length) * 100}%` }}
        />
      </div>

      <div style={styles.testSection}>
        <h3 style={styles.testTitle}>{sections[currentSection].title}</h3>
        {sections[currentSection].content}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
        <button
          style={{
            ...styles.optionBtn,
            opacity: currentSection === 0 ? 0.5 : 1,
          }}
          onClick={() => setCurrentSection((s) => Math.max(0, s - 1))}
          disabled={currentSection === 0}
        >
          ← הקודם
        </button>

        {currentSection < sections.length - 1 ? (
          <button
            style={{
              ...styles.optionBtn,
              background: '#818cf8',
              color: 'white',
            }}
            onClick={() => setCurrentSection((s) => s + 1)}
          >
            הבא →
          </button>
        ) : (
          <button
            style={{
              ...styles.optionBtn,
              background: '#4ade80',
              color: 'white',
              fontSize: '1.2rem',
            }}
            onClick={handleSubmit}
          >
            🎯 סיים מבחן
          </button>
        )}
      </div>
    </div>
  );
}

export default function EnglishTestPrep() {
  const [currentModule, setCurrentModule] = useState('home');

  const modules = [
    { id: 'vocab-foods', title: 'מאכלים', emoji: '🍽️', color: colors[0] },
    { id: 'vocab-vegetables', title: 'ירקות ופירות', emoji: '🥕', color: colors[1] },
    { id: 'vocab-numbers', title: 'מספרים', emoji: '🔢', color: colors[2] },
    { id: 'vocab-days', title: 'ימות השבוע', emoji: '📅', color: colors[3] },
    { id: 'sounds', title: 'צלילים', emoji: '🔊', color: colors[4] },
    { id: 'sorting', title: 'מיון מילים', emoji: '📦', color: colors[5] },
    { id: 'sentences', title: 'השלמת משפטים', emoji: '✏️', color: colors[6] },
    { id: 'reading', title: 'הבנת הנקרא', emoji: '📖', color: colors[7] },
    { id: 'writing', title: 'כתיבת משפטים', emoji: '✍️', color: colors[0] },
    { id: 'test', title: 'מבחן!', emoji: '📝', color: colors[6] },
  ];

  const renderModule = () => {
    switch (currentModule) {
      case 'vocab-foods':
        return <VocabularyModule category="foods" title="מאכלים ומשקאות" emoji="🍽️" />;
      case 'vocab-vegetables':
        return <VocabularyModule category="vegetables" title="ירקות ופירות" emoji="🥕" />;
      case 'vocab-numbers':
        return <VocabularyModule category="numbers" title="מספרים" emoji="🔢" />;
      case 'vocab-days':
        return <VocabularyModule category="days" title="ימות השבוע" emoji="📅" />;
      case 'sounds':
        return <SoundsModule />;
      case 'sorting':
        return <SortingModule />;
      case 'sentences':
        return <SentencesModule />;
      case 'reading':
        return <ReadingModule />;
      case 'writing':
        return <WritingModule />;
      case 'test':
        return <TestModule />;
      default:
        return null;
    }
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎓 הכנה למבחן אנגלית</h1>
        <p style={styles.subtitle}>כיתה ד׳ - עמודים 26-75</p>

        {currentModule === 'home' ? (
          <>
            <div style={styles.navGrid}>
              {modules.map((mod) => (
                <button
                  key={mod.id}
                  style={{
                    ...styles.navBtn,
                    background: mod.color.bg,
                    color: mod.color.text,
                  }}
                  onClick={() => setCurrentModule(mod.id)}
                  onMouseOver={(e) => (e.target.style.background = mod.color.hover)}
                  onMouseOut={(e) => (e.target.style.background = mod.color.bg)}
                >
                  <span style={styles.navEmoji}>{mod.emoji}</span>
                  {mod.title}
                </button>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '30px', color: '#888' }}>
              <p>💡 טיפ: התחל מלימוד אוצר המילים, אחר כך תרגול, ולבסוף המבחן!</p>
            </div>
          </>
        ) : (
          <>
            <button style={styles.backBtn} onClick={() => setCurrentModule('home')}>
              ← חזור לתפריט הראשי
            </button>
            {renderModule()}
          </>
        )}
      </div>
    </div>
  );
}
