const questions = [
  {
    "number": 1,
    "question": "○ △ ○ △ ○ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 2,
    "question": "□ □ ○ □ □ ○ □ □ ?",
    "options": [
      "□",
      "△",
      "○",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 3,
    "question": "△ ○ □ △ ○ □ △ ?",
    "options": [
      "○",
      "□",
      "△",
      "☆"
    ],
    "correctAnswer": 0
  },
  {
    "number": 4,
    "question": "☆ ★ ☆ ★ ☆ ?",
    "options": [
      "☆",
      "★",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 5,
    "question": "○ ○ △ ○ ○ △ ○ ○ ?",
    "options": [
      "△",
      "○",
      "□",
      "☆"
    ],
    "correctAnswer": 0
  },
  {
    "number": 6,
    "question": "↑ → ↓ ← ↑ ?",
    "options": [
      "↓",
      "←",
      "→",
      "↑"
    ],
    "correctAnswer": 2
  },
  {
    "number": 7,
    "question": "◇ ◆ ◇ ◆ ◇ ?",
    "options": [
      "◇",
      "◆",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 8,
    "question": "□ △ ○ □ △ ○ □ ?",
    "options": [
      "□",
      "○",
      "△",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 9,
    "question": "● ○ ● ○ ● ?",
    "options": [
      "○",
      "●",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 10,
    "question": "△ △ □ △ △ □ △ △ ?",
    "options": [
      "△",
      "○",
      "□",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 11,
    "question": "↑ ↑ → ↑ ↑ → ↑ ↑ ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 1
  },
  {
    "number": 12,
    "question": "○ □ □ ○ □ □ ○ ?",
    "options": [
      "○",
      "□",
      "△",
      "☆"
    ],
    "correctAnswer": 0
  },
  {
    "number": 13,
    "question": "★ ☆ ☆ ★ ☆ ☆ ★ ?",
    "options": [
      "★",
      "☆",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 14,
    "question": "◀ ▲ ▶ ▼ ◀ ▲ ?",
    "options": [
      "◀",
      "▼",
      "▶",
      "▲"
    ],
    "correctAnswer": 2
  },
  {
    "number": 15,
    "question": "□ ○ △ □ ○ △ □ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 0
  },
  {
    "number": 16,
    "question": "● ● ○ ● ● ○ ● ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 17,
    "question": "◆ ◇ ◇ ◆ ◇ ◇ ◆ ?",
    "options": [
      "◆",
      "◇",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 18,
    "question": "↑ ↓ ↑ ↓ ↑ ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 2
  },
  {
    "number": 19,
    "question": "○ △ □ ☆ ○ △ □ ?",
    "options": [
      "☆",
      "○",
      "△",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 20,
    "question": "□ ○ □ ○ □ ?",
    "options": [
      "□",
      "△",
      "○",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 21,
    "question": "○ △ □ | ○ △ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 22,
    "question": "↑ → ↓ | → ↓ ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 3
  },
  {
    "number": 23,
    "question": "● ○ ● | ○ ● ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 24,
    "question": "☆ ★ ☆ | ★ ☆ ?",
    "options": [
      "☆",
      "★",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 25,
    "question": "□ △ □ | △ □ ?",
    "options": [
      "□",
      "△",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 26,
    "question": "◀ ▶ ◀ | ▶ ◀ ?",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 1
  },
  {
    "number": 27,
    "question": "○ ○ △ | ○ ○ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 28,
    "question": "◆ ◇ ◆ | ◇ ◆ ?",
    "options": [
      "◆",
      "◇",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 29,
    "question": "▲ ▼ ▲ | ▼ ▲ ?",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 1
  },
  {
    "number": 30,
    "question": "□ ○ △ | □ ○ ?",
    "options": [
      "□",
      "○",
      "△",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 31,
    "question": "Mirror image of → is:",
    "options": [
      "→",
      "←",
      "↑",
      "↓"
    ],
    "correctAnswer": 1
  },
  {
    "number": 32,
    "question": "Mirror image of ← is:",
    "options": [
      "→",
      "←",
      "↑",
      "↓"
    ],
    "correctAnswer": 0
  },
  {
    "number": 33,
    "question": "Mirror image of ↑ is:",
    "options": [
      "↑",
      "↓",
      "←",
      "→"
    ],
    "correctAnswer": 1
  },
  {
    "number": 34,
    "question": "Mirror image of ↓ is:",
    "options": [
      "↑",
      "↓",
      "←",
      "→"
    ],
    "correctAnswer": 0
  },
  {
    "number": 35,
    "question": "Mirror image of ◀ is:",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 1
  },
  {
    "number": 36,
    "question": "Mirror image of ▶ is:",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 0
  },
  {
    "number": 37,
    "question": "Mirror image of ↗ is:",
    "options": [
      "↖",
      "↘",
      "↙",
      "↗"
    ],
    "correctAnswer": 0
  },
  {
    "number": 38,
    "question": "Mirror image of ↘ is:",
    "options": [
      "↗",
      "↖",
      "↙",
      "↘"
    ],
    "correctAnswer": 2
  },
  {
    "number": 39,
    "question": "Mirror image of ↙ is:",
    "options": [
      "↗",
      "↖",
      "↘",
      "↙"
    ],
    "correctAnswer": 2
  },
  {
    "number": 40,
    "question": "Mirror image of ↖ is:",
    "options": [
      "↗",
      "↘",
      "↙",
      "↖"
    ],
    "correctAnswer": 0
  },
  {
    "number": 41,
    "question": "Water image of ↑ is:",
    "options": [
      "↑",
      "↓",
      "←",
      "→"
    ],
    "correctAnswer": 1
  },
  {
    "number": 42,
    "question": "Water image of ↓ is:",
    "options": [
      "↑",
      "↓",
      "←",
      "→"
    ],
    "correctAnswer": 0
  },
  {
    "number": 43,
    "question": "Water image of → is:",
    "options": [
      "→",
      "←",
      "↑",
      "↓"
    ],
    "correctAnswer": 0
  },
  {
    "number": 44,
    "question": "Water image of ← is:",
    "options": [
      "→",
      "←",
      "↑",
      "↓"
    ],
    "correctAnswer": 1
  },
  {
    "number": 45,
    "question": "Water image of ▲ is:",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 1
  },
  {
    "number": 46,
    "question": "Water image of ▼ is:",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 0
  },
  {
    "number": 47,
    "question": "Water image of ↗ is:",
    "options": [
      "↘",
      "↖",
      "↙",
      "↗"
    ],
    "correctAnswer": 0
  },
  {
    "number": 48,
    "question": "Water image of ↘ is:",
    "options": [
      "↗",
      "↖",
      "↙",
      "↘"
    ],
    "correctAnswer": 0
  },
  {
    "number": 49,
    "question": "Water image of ↙ is:",
    "options": [
      "↗",
      "↖",
      "↘",
      "↙"
    ],
    "correctAnswer": 1
  },
  {
    "number": 50,
    "question": "Water image of ↖ is:",
    "options": [
      "↗",
      "↘",
      "↙",
      "↖"
    ],
    "correctAnswer": 2
  },
  {
    "number": 51,
    "question": "Find the odd figure:",
    "options": [
      "○",
      "△",
      "□",
      "7"
    ],
    "correctAnswer": 3
  },
  {
    "number": 52,
    "question": "Find the odd figure:",
    "options": [
      "↑",
      "↓",
      "→",
      "○"
    ],
    "correctAnswer": 3
  },
  {
    "number": 53,
    "question": "Find the odd figure:",
    "options": [
      "★",
      "☆",
      "★",
      "□"
    ],
    "correctAnswer": 3
  },
  {
    "number": 54,
    "question": "Find the odd figure:",
    "options": [
      "◀",
      "▶",
      "▲",
      "○"
    ],
    "correctAnswer": 3
  },
  {
    "number": 55,
    "question": "Find the odd figure:",
    "options": [
      "□",
      "▭",
      "◇",
      "9"
    ],
    "correctAnswer": 3
  },
  {
    "number": 56,
    "question": "Find the odd figure:",
    "options": [
      "●",
      "○",
      "◎",
      "△"
    ],
    "correctAnswer": 3
  },
  {
    "number": 57,
    "question": "Find the odd figure:",
    "options": [
      "↑",
      "→",
      "↓",
      "★"
    ],
    "correctAnswer": 3
  },
  {
    "number": 58,
    "question": "Find the odd figure:",
    "options": [
      "△",
      "▽",
      "▲",
      "○"
    ],
    "correctAnswer": 3
  },
  {
    "number": 59,
    "question": "Find the odd figure:",
    "options": [
      "◆",
      "◇",
      "■",
      "5"
    ],
    "correctAnswer": 3
  },
  {
    "number": 60,
    "question": "Find the odd figure:",
    "options": [
      "○",
      "●",
      "◎",
      "□"
    ],
    "correctAnswer": 3
  },
  {
    "number": 61,
    "question": "If ↑ is rotated 90° clockwise, it becomes:",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 1
  },
  {
    "number": 62,
    "question": "If → is rotated 90° clockwise, it becomes:",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 2
  },
  {
    "number": 63,
    "question": "If ↓ is rotated 90° clockwise, it becomes:",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 3
  },
  {
    "number": 64,
    "question": "If ← is rotated 90° clockwise, it becomes:",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 0
  },
  {
    "number": 65,
    "question": "If ▲ is rotated 180°, it becomes:",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 1
  },
  {
    "number": 66,
    "question": "If ◀ is rotated 180°, it becomes:",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 0
  },
  {
    "number": 67,
    "question": "If ↗ is rotated 180°, it becomes:",
    "options": [
      "↗",
      "↘",
      "↙",
      "↖"
    ],
    "correctAnswer": 2
  },
  {
    "number": 68,
    "question": "If ↙ is rotated 90° clockwise, it becomes:",
    "options": [
      "↖",
      "↗",
      "↘",
      "↙"
    ],
    "correctAnswer": 0
  },
  {
    "number": 69,
    "question": "If ↑ is rotated 270° clockwise, it becomes:",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 3
  },
  {
    "number": 70,
    "question": "If ▶ is rotated 90° clockwise, it becomes:",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 1
  },
  {
    "number": 71,
    "question": "How many sides does a triangle have?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 1
  },
  {
    "number": 72,
    "question": "How many sides does a square have?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 1
  },
  {
    "number": 73,
    "question": "How many sides does a pentagon have?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 1
  },
  {
    "number": 74,
    "question": "How many sides does a hexagon have?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 1
  },
  {
    "number": 75,
    "question": "How many corners does a rectangle have?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 2
  },
  {
    "number": 76,
    "question": "How many diagonals does a square have?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1
  },
  {
    "number": 77,
    "question": "How many sides does an octagon have?",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correctAnswer": 2
  },
  {
    "number": 78,
    "question": "How many sides does a heptagon have?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 79,
    "question": "How many angles does a triangle have?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 1
  },
  {
    "number": 80,
    "question": "How many equal sides does an equilateral triangle have?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2
  },
  {
    "number": 81,
    "question": "○ : ● :: □ : ?",
    "options": [
      "△",
      "■",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 82,
    "question": "△ : ▽ :: ↑ : ?",
    "options": [
      "→",
      "←",
      "↓",
      "↑"
    ],
    "correctAnswer": 2
  },
  {
    "number": 83,
    "question": "◀ : ▶ :: ▲ : ?",
    "options": [
      "▼",
      "▲",
      "◀",
      "▶"
    ],
    "correctAnswer": 0
  },
  {
    "number": 84,
    "question": "□ : ▭ :: ○ : ?",
    "options": [
      "◯",
      "▭",
      "◇",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 85,
    "question": "☆ : ★ :: ◇ : ?",
    "options": [
      "◆",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 86,
    "question": "↑ : → :: ← : ?",
    "options": [
      "↑",
      "↓",
      "→",
      "←"
    ],
    "correctAnswer": 0
  },
  {
    "number": 87,
    "question": "△ : 3 :: □ : ?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 2
  },
  {
    "number": 88,
    "question": "Pentagon : 5 :: Hexagon : ?",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctAnswer": 2
  },
  {
    "number": 89,
    "question": "Circle : 0 corners :: Triangle : ?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2
  },
  {
    "number": 90,
    "question": "Square : 4 sides :: Octagon : ?",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correctAnswer": 2
  },
  {
    "number": 91,
    "question": "○ △ △ ○ △ △ ○ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 92,
    "question": "↑ → → ↓ ↓ ↓ ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 0
  },
  {
    "number": 93,
    "question": "□ ○ ○ □ ○ ○ □ ?",
    "options": [
      "□",
      "○",
      "△",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 94,
    "question": "★ ★ ☆ ★ ★ ☆ ★ ?",
    "options": [
      "★",
      "☆",
      "○",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 95,
    "question": "▲ ▼ ▼ ▲ ▼ ▼ ▲ ?",
    "options": [
      "▲",
      "▼",
      "◀",
      "▶"
    ],
    "correctAnswer": 1
  },
  {
    "number": 96,
    "question": "○ □ △ ○ □ △ ○ ?",
    "options": [
      "○",
      "□",
      "△",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 97,
    "question": "◇ ◆ ◆ ◇ ◆ ◆ ◇ ?",
    "options": [
      "◇",
      "◆",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 98,
    "question": "← ← ↑ ← ← ↑ ← ?",
    "options": [
      "←",
      "↑",
      "↓",
      "→"
    ],
    "correctAnswer": 0
  },
  {
    "number": 99,
    "question": "● ○ ○ ● ○ ○ ● ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 1
  },
  {
    "number": 100,
    "question": "△ □ □ △ □ □ △ ?",
    "options": [
      "△",
      "□",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 101,
    "question": "A person faces North and turns right. Which direction is he facing?",
    "options": [
      "South",
      "East",
      "West",
      "North"
    ],
    "correctAnswer": 1
  },
  {
    "number": 102,
    "question": "A person faces South and turns left. Which direction is he facing?",
    "options": [
      "East",
      "West",
      "North",
      "South"
    ],
    "correctAnswer": 0
  },
  {
    "number": 103,
    "question": "A person faces East and turns 180°. Which direction is he facing?",
    "options": [
      "North",
      "South",
      "East",
      "West"
    ],
    "correctAnswer": 1
  },
  {
    "number": 104,
    "question": "A person faces West and turns right. Which direction is he facing?",
    "options": [
      "North",
      "South",
      "East",
      "West"
    ],
    "correctAnswer": 0
  },
  {
    "number": 105,
    "question": "If you turn 90° clockwise from South, which direction do you face?",
    "options": [
      "East",
      "West",
      "North",
      "South"
    ],
    "correctAnswer": 1
  },
  {
    "number": 106,
    "question": "If you turn 270° clockwise from North, which direction do you face?",
    "options": [
      "East",
      "West",
      "North",
      "South"
    ],
    "correctAnswer": 1
  },
  {
    "number": 107,
    "question": "Which direction is opposite to North-East?",
    "options": [
      "South-East",
      "South-West",
      "North-West",
      "East"
    ],
    "correctAnswer": 1
  },
  {
    "number": 108,
    "question": "Which direction is opposite to South-East?",
    "options": [
      "North-East",
      "North-West",
      "South-West",
      "West"
    ],
    "correctAnswer": 1
  },
  {
    "number": 109,
    "question": "Which direction lies between North and East?",
    "options": [
      "North-West",
      "South-East",
      "North-East",
      "South-West"
    ],
    "correctAnswer": 2
  },
  {
    "number": 110,
    "question": "Which direction lies between South and West?",
    "options": [
      "North-West",
      "South-West",
      "South-East",
      "North-East"
    ],
    "correctAnswer": 1
  },
  {
    "number": 111,
    "question": "A square paper is folded once vertically. How many layers are formed?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1
  },
  {
    "number": 112,
    "question": "A paper is folded twice. How many layers are formed?",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 113,
    "question": "A paper is folded three times. How many layers are formed?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 2
  },
  {
    "number": 114,
    "question": "A paper folded once is cut on the folded edge. When opened, the cut will appear:",
    "options": [
      "Once",
      "Twice",
      "Three times",
      "Four times"
    ],
    "correctAnswer": 1
  },
  {
    "number": 115,
    "question": "A paper folded twice is opened. A hole punched through all layers will appear:",
    "options": [
      "1 time",
      "2 times",
      "4 times",
      "8 times"
    ],
    "correctAnswer": 2
  },
  {
    "number": 116,
    "question": "A square folded diagonally forms which shape?",
    "options": [
      "Rectangle",
      "Triangle",
      "Circle",
      "Pentagon"
    ],
    "correctAnswer": 1
  },
  {
    "number": 117,
    "question": "A rectangle folded in half along its longer side forms:",
    "options": [
      "A smaller rectangle",
      "A circle",
      "A triangle",
      "A pentagon"
    ],
    "correctAnswer": 0
  },
  {
    "number": 118,
    "question": "If a paper is folded four times, how many layers are formed?",
    "options": [
      "4",
      "8",
      "12",
      "16"
    ],
    "correctAnswer": 3
  },
  {
    "number": 119,
    "question": "A paper folded once horizontally and once vertically forms how many sections?",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 120,
    "question": "A square folded along both diagonals forms how many triangular sections?",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 121,
    "question": "Complete the pattern: ○ △ ○ △ ○ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 122,
    "question": "Complete the pattern: ↑ ↓ ↑ ↓ ↑ ?",
    "options": [
      "↑",
      "↓",
      "→",
      "←"
    ],
    "correctAnswer": 1
  },
  {
    "number": 123,
    "question": "Complete the pattern: □ ■ □ ■ □ ?",
    "options": [
      "□",
      "■",
      "○",
      "△"
    ],
    "correctAnswer": 1
  },
  {
    "number": 124,
    "question": "Complete the pattern: ◀ ▶ ◀ ▶ ◀ ?",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 1
  },
  {
    "number": 125,
    "question": "Complete the pattern: ☆ ★ ★ ☆ ★ ★ ☆ ?",
    "options": [
      "☆",
      "★",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 126,
    "question": "Complete the pattern: ● ○ ● ○ ● ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 1
  },
  {
    "number": 127,
    "question": "Complete the pattern: △ □ ○ △ □ ?",
    "options": [
      "△",
      "□",
      "○",
      "☆"
    ],
    "correctAnswer": 2
  },
  {
    "number": 128,
    "question": "Complete the pattern: ◆ ◇ ◆ ◇ ◆ ?",
    "options": [
      "◆",
      "◇",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 129,
    "question": "Complete the pattern: ↑ → ↓ ← ↑ ?",
    "options": [
      "→",
      "↓",
      "←",
      "↑"
    ],
    "correctAnswer": 0
  },
  {
    "number": 130,
    "question": "Complete the pattern: □ □ △ □ □ △ □ ?",
    "options": [
      "□",
      "△",
      "○",
      "☆"
    ],
    "correctAnswer": 0
  },
  {
    "number": 131,
    "question": "A cube has how many faces?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 1
  },
  {
    "number": 132,
    "question": "A cube has how many edges?",
    "options": [
      "6",
      "8",
      "12",
      "16"
    ],
    "correctAnswer": 2
  },
  {
    "number": 133,
    "question": "A cube has how many vertices?",
    "options": [
      "6",
      "8",
      "10",
      "12"
    ],
    "correctAnswer": 1
  },
  {
    "number": 134,
    "question": "How many faces meet at one corner of a cube?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 1
  },
  {
    "number": 135,
    "question": "How many opposite face pairs are there on a cube?",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "correctAnswer": 1
  },
  {
    "number": 136,
    "question": "If a standard die shows 1 on top, what number is at the bottom?",
    "options": [
      "2",
      "3",
      "5",
      "6"
    ],
    "correctAnswer": 3
  },
  {
    "number": 137,
    "question": "If opposite faces of a standard die add up to 7, what is opposite to 2?",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 2
  },
  {
    "number": 138,
    "question": "What is opposite to 3 on a standard die?",
    "options": [
      "2",
      "4",
      "5",
      "6"
    ],
    "correctAnswer": 1
  },
  {
    "number": 139,
    "question": "How many small cubes are formed when a cube is divided into 2 equal parts along each dimension?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 2
  },
  {
    "number": 140,
    "question": "A cube is painted on all sides and divided into 27 equal small cubes. How many small cubes have paint on three faces?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 2
  },
  {
    "number": 141,
    "question": "A cube is rotated so that its top face becomes the front face. Which face moves to the bottom?",
    "options": [
      "Front face",
      "Back face",
      "Left face",
      "Right face"
    ],
    "correctAnswer": 0
  },
  {
    "number": 142,
    "question": "If a cube is turned to the right, which side becomes the front?",
    "options": [
      "Left",
      "Right",
      "Top",
      "Bottom"
    ],
    "correctAnswer": 1
  },
  {
    "number": 143,
    "question": "A square is rotated 45°. What shape does it remain?",
    "options": [
      "Triangle",
      "Rectangle",
      "Square",
      "Circle"
    ],
    "correctAnswer": 2
  },
  {
    "number": 144,
    "question": "A circle is rotated 90°. What shape does it become?",
    "options": [
      "Oval",
      "Circle",
      "Triangle",
      "Square"
    ],
    "correctAnswer": 1
  },
  {
    "number": 145,
    "question": "A rectangle is rotated 180°. What happens to its shape?",
    "options": [
      "It becomes a triangle",
      "It remains a rectangle",
      "It becomes a circle",
      "It becomes a square"
    ],
    "correctAnswer": 1
  },
  {
    "number": 146,
    "question": "Which figure has rotational symmetry of order 4?",
    "options": [
      "Square",
      "Triangle",
      "Rectangle",
      "Semicircle"
    ],
    "correctAnswer": 0
  },
  {
    "number": 147,
    "question": "Which figure has rotational symmetry of order 2?",
    "options": [
      "Equilateral triangle",
      "Rectangle",
      "Semicircle",
      "Letter L"
    ],
    "correctAnswer": 1
  },
  {
    "number": 148,
    "question": "Which figure has no line of symmetry?",
    "options": [
      "Square",
      "Circle",
      "Scalene triangle",
      "Rectangle"
    ],
    "correctAnswer": 2
  },
  {
    "number": 149,
    "question": "How many lines of symmetry does a square have?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 2
  },
  {
    "number": 150,
    "question": "How many lines of symmetry does an equilateral triangle have?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2
  },
  {
    "number": 151,
    "question": "○ △ □ | △ □ ○ | □ ○ ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 152,
    "question": "↑ → ↓ | → ↓ ← | ↓ ← ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 0
  },
  {
    "number": 153,
    "question": "● ○ ○ | ○ ● ○ | ○ ○ ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 154,
    "question": "★ ☆ ☆ | ☆ ★ ☆ | ☆ ☆ ?",
    "options": [
      "★",
      "☆",
      "○",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 155,
    "question": "△ □ ○ | □ ○ △ | ○ △ ?",
    "options": [
      "△",
      "□",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 156,
    "question": "◀ ▲ ▶ | ▲ ▶ ▼ | ▶ ▼ ?",
    "options": [
      "◀",
      "▲",
      "▼",
      "◀"
    ],
    "correctAnswer": 0
  },
  {
    "number": 157,
    "question": "□ △ ○ ☆ | △ ○ ☆ □ | ○ ☆ □ ?",
    "options": [
      "△",
      "□",
      "☆",
      "○"
    ],
    "correctAnswer": 0
  },
  {
    "number": 158,
    "question": "↑ ↑ → | ↑ → → | → → ↓ | ?",
    "options": [
      "↓ ↓",
      "↑ ↑",
      "→ →",
      "← ←"
    ],
    "correctAnswer": 0
  },
  {
    "number": 159,
    "question": "○ ● ● | ● ○ ● | ● ● ?",
    "options": [
      "○",
      "●",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 160,
    "question": "◇ ◆ ◇ | ◆ ◇ ◆ | ◇ ◆ ?",
    "options": [
      "◇",
      "◆",
      "○",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 161,
    "question": "If ○ = 1, △ = 2, and □ = 3, then ○ + △ + □ = ?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 1
  },
  {
    "number": 162,
    "question": "If ★ = 5 and ☆ = 2, then ★ + ☆ = ?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 163,
    "question": "If △ = 3 and □ = 4, then △ × □ = ?",
    "options": [
      "7",
      "10",
      "12",
      "14"
    ],
    "correctAnswer": 2
  },
  {
    "number": 164,
    "question": "If ○ = 0, □ = 4, and △ = 3, then □ + △ − ○ = ?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 165,
    "question": "If ▲ = 6 and ▼ = 2, then ▲ − ▼ = ?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 2
  },
  {
    "number": 166,
    "question": "If ◆ = 4, ◇ = 2, and ○ = 1, then ◆ + ◇ + ○ = ?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctAnswer": 2
  },
  {
    "number": 167,
    "question": "If □ = 5, △ = 3, then □ − △ = ?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1
  },
  {
    "number": 168,
    "question": "If ● = 2, ○ = 1, then ● × ○ = ?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1
  },
  {
    "number": 169,
    "question": "If ☆ = 3, ★ = 6, then ★ ÷ ☆ = ?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 1
  },
  {
    "number": 170,
    "question": "If △ = 4, □ = 2, and ○ = 3, then △ + □ × ○ = ?",
    "options": [
      "10",
      "12",
      "14",
      "18"
    ],
    "correctAnswer": 0
  },
  {
    "number": 171,
    "question": "↑, →, ↓, ←, ↑, →, ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 2
  },
  {
    "number": 172,
    "question": "○, △, □, ○, △, □, ○, ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 173,
    "question": "◀, ▲, ▶, ▼, ◀, ▲, ?",
    "options": [
      "◀",
      "▲",
      "▶",
      "▼"
    ],
    "correctAnswer": 2
  },
  {
    "number": 174,
    "question": "□, ■, □, ■, □, ?",
    "options": [
      "□",
      "■",
      "○",
      "△"
    ],
    "correctAnswer": 1
  },
  {
    "number": 175,
    "question": "★, ☆, ☆, ★, ☆, ☆, ★, ?",
    "options": [
      "★",
      "☆",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 176,
    "question": "●, ○, ○, ●, ○, ○, ●, ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 1
  },
  {
    "number": 177,
    "question": "△, △, □, △, △, □, △, △, ?",
    "options": [
      "△",
      "□",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 178,
    "question": "↗, ↘, ↙, ↖, ↗, ?",
    "options": [
      "↗",
      "↘",
      "↙",
      "↖"
    ],
    "correctAnswer": 2
  },
  {
    "number": 179,
    "question": "◆, ◇, ◇, ◆, ◇, ◇, ◆, ?",
    "options": [
      "◆",
      "◇",
      "○",
      "□"
    ],
    "correctAnswer": 1
  },
  {
    "number": 180,
    "question": "○, □, △, ☆, ○, □, △, ?",
    "options": [
      "○",
      "□",
      "△",
      "☆"
    ],
    "correctAnswer": 3
  },
  {
    "number": 181,
    "question": "A square is divided into 4 equal smaller squares. How many total squares are present, including the large square?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "correctAnswer": 1
  },
  {
    "number": 182,
    "question": "A 3 × 3 grid contains how many small squares?",
    "options": [
      "6",
      "8",
      "9",
      "12"
    ],
    "correctAnswer": 2
  },
  {
    "number": 183,
    "question": "A 2 × 2 grid contains how many total squares, including the large square?",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "correctAnswer": 1
  },
  {
    "number": 184,
    "question": "How many rectangles are present in a 2 × 2 grid?",
    "options": [
      "4",
      "6",
      "8",
      "9"
    ],
    "correctAnswer": 3
  },
  {
    "number": 185,
    "question": "A triangle is divided by one line from its top vertex to the midpoint of its base. How many smaller triangles are formed?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctAnswer": 0
  },
  {
    "number": 186,
    "question": "A square has both diagonals drawn. How many small triangles are formed?",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "correctAnswer": 1
  },
  {
    "number": 187,
    "question": "How many faces are visible when viewing a cube from one corner?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2
  },
  {
    "number": 188,
    "question": "A cube is painted on all six faces and cut into 64 equal small cubes. How many small cubes have paint on three faces?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correctAnswer": 2
  },
  {
    "number": 189,
    "question": "A cube is painted on all six faces and cut into 27 equal small cubes. How many small cubes have paint on exactly two faces?",
    "options": [
      "8",
      "12",
      "16",
      "20"
    ],
    "correctAnswer": 1
  },
  {
    "number": 190,
    "question": "A cube is painted on all six faces and cut into 27 equal small cubes. How many small cubes have no paint?",
    "options": [
      "1",
      "4",
      "6",
      "8"
    ],
    "correctAnswer": 0
  },
  {
    "number": 191,
    "question": "○, △, □, △, ○, △, □, ?",
    "options": [
      "○",
      "△",
      "□",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 192,
    "question": "↑, →, ↓, →, ↑, →, ↓, ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 1
  },
  {
    "number": 193,
    "question": "□, ○, △, □, ○, △, □, ?",
    "options": [
      "□",
      "○",
      "△",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 194,
    "question": "★, ☆, ★, ★, ☆, ★, ★, ☆, ?",
    "options": [
      "★",
      "☆",
      "○",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 195,
    "question": "◀, ▶, ▶, ◀, ▶, ▶, ◀, ?",
    "options": [
      "◀",
      "▶",
      "▲",
      "▼"
    ],
    "correctAnswer": 1
  },
  {
    "number": 196,
    "question": "△, □, □, △, □, □, △, ?",
    "options": [
      "△",
      "□",
      "○",
      "☆"
    ],
    "correctAnswer": 1
  },
  {
    "number": 197,
    "question": "↗, ↘, ↙, ↖, ↗, ↘, ?",
    "options": [
      "↗",
      "↘",
      "↙",
      "↖"
    ],
    "correctAnswer": 2
  },
  {
    "number": 198,
    "question": "●, ○, ●, ●, ○, ●, ●, ○, ?",
    "options": [
      "●",
      "○",
      "□",
      "△"
    ],
    "correctAnswer": 0
  },
  {
    "number": 199,
    "question": "◆, ◇, ◆, ◇, ◇, ◆, ◇, ◇, ?",
    "options": [
      "◆",
      "◇",
      "○",
      "□"
    ],
    "correctAnswer": 0
  },
  {
    "number": 200,
    "question": "↑, →, ↓, ←, ↓, →, ↑, ?",
    "options": [
      "↑",
      "→",
      "↓",
      "←"
    ],
    "correctAnswer": 3
  }
];

export default questions;
