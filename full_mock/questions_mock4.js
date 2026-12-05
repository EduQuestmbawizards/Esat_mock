const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M4_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Solve $5^{2x} = 125 \\times 5^x$.",
    "options": [
      "$x = 5$",
      "$x = 1$",
      "$x = 25$",
      "$x = 2$",
      "$x = 3$"
    ],
    "answer": 4,
    "explanation": "Write $125 = 5^3$. Then $5^{2x} = 5^{x+3}$, so $2x = x + 3$ and $x = 3$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The equation $2x^2 - kx + 8 = 0$ has exactly one (repeated) real root. Find the positive value of $k$.",
    "options": [
      "$4$",
      "$16$",
      "$2$",
      "$32$",
      "$8$"
    ],
    "answer": 4,
    "explanation": "A repeated root needs discriminant 0: $k^2 -$ 4(2)(8) $= 0$, so $k^2 = 64$ and the positive value is $k = 8$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The minimum value of $f(x) = x^2 - 4x + 7$ is",
    "options": [
      "$2$",
      "$-3$",
      "$3$",
      "$7$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "Complete the square: $f(x) = (x - 2)^2 + 3$, which has minimum value 3 at $x = 2$.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Solve $|x - 2| < 3x$.",
    "options": [
      "$x > \\frac{1}{2}$",
      "$x > 2$",
      "$x < \\frac{1}{2}$",
      "$x > -1$",
      "$-1 < x < \\frac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "If $x \\ge 2$: $x - 2 < 3x$ is true for $x > -1$, so all $x \\ge 2$ work. If $x < 2$: $2 - x < 3x$ gives $x > \\frac{1}{2}$, so $\\frac{1}{2} < x < 2$ works. Together: $x > \\frac{1}{2}$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The cubic $p(x) = x^3 + ax^2 + bx - 6$ is divisible by $(x -$ 1) and leaves remainder 12 when divided by $(x +$ 1). Find ab.",
    "options": [
      "$19$",
      "$-84$",
      "$-35$",
      "$84$",
      "$35$"
    ],
    "answer": 1,
    "explanation": "$p(1) = 0$ gives $a + b = 5$. $p(-1) = 12$ gives $-1 +$ $a - b - 6 = 12$, so $a - b = 19$. Hence $a = 12$, $b = -7$ and $ab = -84$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "If $\\log_2 x + \\log_4 x = 6$, then $x =$",
    "options": [
      "$16$",
      "$8$",
      "$64$",
      "$4$",
      "$32$"
    ],
    "answer": 0,
    "explanation": "$\\log_4 x = \\frac{\\log_2 x}{2}$, so $(\\frac{3}{2}) \\log_2 x = 6$, $\\log_2 x = 4$ and $x = 16$.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the sum of all real solutions of $9^x - 4 \\cdot 3^{x+1} + 27 = 0$.",
    "options": [
      "$12$",
      "$2$",
      "$3$",
      "$9$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "Let $y = 3^x$: $y^2 - 12y + 27 = 0$, so $y = 3$ or 9, giving $x = 1$ or 2. The sum is 3.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The roots of $x^2 - 6x + 4 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha ^2 + \\beta ^2$.",
    "options": [
      "$28$",
      "$40$",
      "$36$",
      "$32$",
      "$20$"
    ],
    "answer": 0,
    "explanation": "$\\alpha + \\beta = 6$ and $\\alpha \\beta = 4$. Then $\\alpha ^2 + \\beta ^2 = (\\alpha + \\beta )^2 - 2\\alpha \\beta = 36 - 8 = 28$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M4_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "For which values of $k$ does $x^2 + kx + k + 3 = 0$ have no real roots?",
    "options": [
      "$-2 < k < 6$",
      "$2 < k < 6$",
      "$k < 2$",
      "$-6 < k < 2$",
      "$k < -2 or k > 6$"
    ],
    "answer": 0,
    "explanation": "No real roots means $k^2 -$ $4(k +$ $3) < 0$, i.e. $k^2 - 4k - 12 < 0$, so $(k -$ $6)(k +$ $2) < 0$ and $-2 < k < 6$.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Easy",
    "question": "A sector has radius 8 cm and angle $\\frac{3\\pi}{4}$ radians. Its arc length is",
    "options": [
      "$12\\pi \\text{cm}$",
      "$3\\pi \\text{cm}$",
      "$24\\pi \\text{cm}$",
      "6 cm",
      "$6\\pi \\text{cm}$"
    ],
    "answer": 4,
    "explanation": "$s = r\\theta = 8 \\times \\frac{3\\pi}{4} = 6\\pi$ cm.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A(2, 1) and B(8, 5) are points in the plane. The perpendicular bisector of AB has equation",
    "options": [
      "$3x - 2y = 9$",
      "$2x + 3y = 19$",
      "$3x + 2y = 19$",
      "$3x + 2y = 21$",
      "$2x - 3y = 1$"
    ],
    "answer": 3,
    "explanation": "Midpoint (5, 3). Gradient of $AB = \\frac{4}{6} = \\frac{2}{3}$, so the perpendicular gradient is $-\\frac{3}{2}$. $y - 3 = -(\\frac{3}{2})(x -$ 5) gives $3x + 2y = 21$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The exact value of $\\sin 75^\\circ$ is",
    "options": [
      "$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$",
      "$\\frac{\\sqrt{3} + 1}{2}$",
      "$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$",
      "$\\sqrt{3}/2$",
      "$\\frac{\\sqrt{3} + 1}{4}$"
    ],
    "answer": 2,
    "explanation": "$\\sin(45^\\circ + 30^\\circ) = \\sin45$ cos30 $+ \\cos45$ sin30 $= (\\sqrt{2}/2)(\\sqrt{3}/2) + (\\sqrt{2}/2)(\\frac{1}{2}) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "How many solutions has $2\\cos^2x + 3 \\sin x = 3$ for $0 \\le x < 2\\pi$?",
    "options": [
      "$4$",
      "$3$",
      "$5$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "Use $\\cos^2x = 1 - \\sin^2x$: $2\\sin^2x - 3 \\sin x + 1 = 0$, so $\\sin x = 1$ or $\\frac{1}{2}$. That gives $x = \\pi /2$, $\\pi /6$, $\\frac{5\\pi}{6}$: three solutions.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The line $3x + 4y = 24$ meets the axes at A and $B$. Find the radius of the circle through $O$, A and $B$ (O is the origin).",
    "options": [
      "$4.8$",
      "$10$",
      "$7$",
      "$2.5$",
      "$5$"
    ],
    "answer": 4,
    "explanation": "$A = (8$, 0), $B = (0$, 6). The angle at $O$ is $90^\\circ$, so AB is a diameter. $AB = √(64 +$ $36) = 10$, so the radius is 5.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The circle $x^2 + y^2 - 4x + 6y - 3 = 0$ meets the line $y = x - 4$ in a chord. Find the length of the chord.",
    "options": [
      "$\\sqrt{31}$",
      "$\\sqrt{62}$",
      "$\\sqrt{30}$",
      "$2\\sqrt{15}$",
      "$8$"
    ],
    "answer": 1,
    "explanation": "Centre (2, $-3)$, $radius^2 = 3 + 4 + 9 = 16$. Distance from centre to $x - y - 4 = 0$ is $|2 + 3 - 4|/\\sqrt{2} = \\frac{1}{\\sqrt{2}}$. Chord $= 2\\sqrt{16 - \\frac{1}{2}} = 2\\sqrt{31/2} = \\sqrt{62}$.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A triangle has sides 13, 14 and 15. The radius of its inscribed circle is",
    "options": [
      "$4.5$",
      "$4$",
      "$5$",
      "$3$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "$s = 21$ and $area = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$ (Heron). Inradius $r = area/s = \\frac{84}{21} = 4$.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "Angle $\\theta$ is in the third quadrant and $\\tan \\theta = \\frac{3}{4}$. Find $\\sin \\theta + \\cos \\theta$.",
    "options": [
      "$-1$",
      "$-\\frac{7}{5}$",
      "$\\frac{7}{5}$",
      "$\\frac{1}{5}$",
      "$-\\frac{1}{5}$"
    ],
    "answer": 1,
    "explanation": "A $3-4-5$ triangle with both sine and cosine negative: $\\sin \\theta = -\\frac{3}{5}$, $\\cos \\theta = -\\frac{4}{5}$, so the sum is $-\\frac{7}{5}$.",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_T_M4_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A circle passes through (0, 0), (6, 0) and (0, 8). Its equation is",
    "options": [
      "$x^2 + y^2 + 6x + 8y = 0$",
      "$x^2 + y^2 - 12x - 16y = 0$",
      "$x^2 + y^2 - 6x - 8y = 0$",
      "$x^2 + y^2 - 6x - 8y + 25 = 0$",
      "$(x - 3)^2 + (y - 4)^2 = 10$"
    ],
    "answer": 2,
    "explanation": "The angle at the origin is $90^\\circ$, so the hypotenuse from (6, 0) to (0, 8) is a diameter: centre (3, 4), radius 5. $(x - 3)^2 + (y - 4)^2 = 25$ expands to $x^2 + y^2 - 6x - 8y = 0$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Find $\\, \\frac{dy}{\\}, dx$ at $x = 1$ when $y = 3x^4 - 5x^2 + 7$.",
    "options": [
      "$0$",
      "$14$",
      "$2$",
      "$-2$",
      "$5$"
    ],
    "answer": 2,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 12x^3 - 10x$, which equals $12 - 10 = 2$ at $x = 1$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{1}^{4} \\frac{2}{\\sqrt{x}} \\, dx$.",
    "options": [
      "$6$",
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "$\\int 2x^{-\\frac{1}{2}} \\, dx$ $= 4\\sqrt{x}$. From 1 to 4: $4(2 -$ $1) = 4$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The tangent to $y = x^3 - 2x$ at $x = 1$ meets the y-axis at $y =$",
    "options": [
      "$0$",
      "$2$",
      "$-1$",
      "$-2$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "$y(1) = -1$ and y′(1) $= 3 - 2 = 1$. Tangent: $y + 1 = x - 1$, so $y = x - 2$ and the intercept is $-2$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The curve $y = x^3 - 12x + 5$ has a local minimum. What is the value of $y$ there?",
    "options": [
      "$-19$",
      "$-11$",
      "$21$",
      "$11$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "$y' = 3x^2 - 12 = 0$ gives $x = \\pm 2$. y″ $= 6x$ is positive at $x = 2$, so it is a minimum: $y = 8 - 24 + 5 = -11$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "Find the area enclosed between $y = x^2$ and $y = 6 - x$.",
    "options": [
      "$\\frac{25}{6}$",
      "$\\frac{65}{6}$",
      "$20$",
      "$\\frac{125}{3}$",
      "$\\frac{125}{6}$"
    ],
    "answer": 4,
    "explanation": "They meet where $x^2 + x - 6 = 0$, at $x = -3$ and 2. $Area =$ $\\int_{-3}^{2} (6 - x - x^2) \\, dx$ $= [6x - \\frac{x^2}{2} - \\frac{x^3}{3}] = (12 - 2 - \\frac{8}{3}) - (-18 - \\frac{9}{2} +$ $9) = \\frac{125}{6}$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "$P(A) = 0.5$, $P(B) = 0.4$ and $P(A \\cup$ $B) = 0.7$. Find $P(A |$ B′).",
    "options": [
      "$0.3$",
      "$0.6$",
      "$0.75$",
      "$0.5$",
      "$0.25$"
    ],
    "answer": 3,
    "explanation": "$P(A \\cap$ $B) = 0.5 + 0.4 - 0.7 = 0.2$. $P(A \\cap$ $B') = 0.5 - 0.2 = 0.3$ and P(B′) $= 0.6$, so $P(A |$ $B') = \\frac{0.3}{0.6} = 0.5$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "An open-topped box has a square base and volume 32 $cm^3$. Its minimum possible surface area is",
    "options": [
      "$40 \\text{cm}^2$",
      "$96 \\text{cm}^2$",
      "$64 \\text{cm}^2$",
      "$48 \\text{cm}^2$",
      "$32 \\text{cm}^2$"
    ],
    "answer": 3,
    "explanation": "Base side $x$, height $\\frac{32}{x^2}$. $S = x^2 + 4x(\\frac{32}{x^2}) = x^2 + \\frac{128}{x}$. $S' = 2x - \\frac{128}{x^2} = 0$ gives $x^3 = 64$, $x = 4$, so $S = 16 + 32 = 48$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "A fair coin is tossed 5 times. The probability of exactly 2 heads is",
    "options": [
      "$\\frac{5}{16}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{32}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{8}$"
    ],
    "answer": 0,
    "explanation": "$P = C(5,2)(\\frac{1}{2})^5 = \\frac{10}{32} = \\frac{5}{16}$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M4_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "A bag has 3 red and 2 blue counters. Two are drawn without replacement. Given that the second counter is red, the probability that the first was red is",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{10}$",
      "$\\frac{2}{5}$"
    ],
    "answer": 0,
    "explanation": "P(RR) $= \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$. P(second $red) = \\frac{3}{5}$. Conditional probability $= \\frac{3/10}{3/5} = \\frac{1}{2}$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Easy",
    "question": "Find $\\int (4x^3 + \\frac{1}{x}) \\, dx$.",
    "options": [
      "$x^4 - \\ln|x| + C$",
      "$4x^4 + \\ln|x| + C$",
      "$x^4 + \\frac{1}{x^2} + C$",
      "$x^4 + \\ln|x| + C$",
      "$12x^2 + \\ln|x| + C$"
    ],
    "answer": 3,
    "explanation": "$\\int 4x^3 \\, dx$ $= x^4$ and $\\int \\frac{1}{x} \\, dx$ $= \\ln|x|$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Find $\\frac{d}{\\}, dx [\\ln(x^2 +$ 1)] at $x = 1$.",
    "options": [
      "$0$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$2$",
      "$1$"
    ],
    "answer": 4,
    "explanation": "By the chain rule the derivative is $2x/(x^2 +$ 1), which equals $\\frac{2}{2} = 1$ at $x = 1$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{\\pi /4} \\cos 2x \\, dx$.",
    "options": [
      "$0$",
      "$1$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{4}$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "$\\int \\cos 2x \\, dx$ $= \\frac{\\sin 2x}{2}$. From 0 to $\\pi /4$: $(\\sin(\\pi /2) - 0)/2 = \\frac{1}{2}$.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "If $y = x^2e^{2x}$, then $\\, \\frac{dy}{\\}, dx$ at $x = 1$ equals",
    "options": [
      "$4e^2$",
      "$3e^2$",
      "$e^2$",
      "$4e$",
      "$2e^2$"
    ],
    "answer": 0,
    "explanation": "Product rule: $\\, \\frac{dy}{\\}, dx = 2x e^{2x} + 2x^2 e^{2x}$. At $x = 1$: $2e^2 + 2e^2 = 4e^2$.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x e^{-x} \\, dx$.",
    "options": [
      "$1 - \\frac{1}{e}$",
      "$1 - \\frac{2}{e}$",
      "$\\frac{1}{e} - 1$",
      "$1 + \\frac{2}{e}$",
      "$\\frac{2}{e}$"
    ],
    "answer": 1,
    "explanation": "By parts: $\\int x e^{-x} \\, dx$ $= -x e^{-x} - e^{-x}$. From 0 to 1: $(-\\frac{1}{e} - \\frac{1}{e}) - (0 -$ $1) = 1 - \\frac{2}{e}$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "A curve has $x = t^2 + 1$ and $y = t^3 - 3t$. Find $\\frac{d^2y}{\\}, dx^2$ at $t = 1$.",
    "options": [
      "$\\frac{3}{4}$",
      "$3$",
      "$6$",
      "$0$",
      "$\\frac{3}{2}$"
    ],
    "answer": 4,
    "explanation": "$\\, \\frac{dy}{\\}, dx = (3t^2 -$ 3)/(2t). $\\frac{d}{\\}, dt$ of this is $\\frac{6t^2 + 6}{4t^2}$. Divide by $\\, \\frac{dx}{\\}, dt = 2t$: $\\frac{6t^2 + 6}{8t^3}$. At $t = 1$: $\\frac{12}{8} = \\frac{3}{2}$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{2}^{3} \\frac{1}{x^2 - 1} \\, dx$.",
    "options": [
      "$½ \\ln(\\frac{3}{2})$",
      "½ $\\ln$ 3",
      "$\\ln$ 2",
      "$½ \\ln(\\frac{2}{3})$",
      "$\\ln(\\frac{3}{2})$"
    ],
    "answer": 0,
    "explanation": "$1/(x^2 -$ $1) =$ ½[1/(x $-$ $1) -$ 1/(x $+$ 1)], so the integral is ½ ln((x $-$ 1)/(x $+$ 1)). From 2 to 3: $½[\\ln(\\frac{1}{2}) - \\ln(\\frac{1}{3})] =$ ½ $\\ln(\\frac{3}{2})$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "In the Maclaurin expansion of $e^x \\cos x$, the coefficient of $x^2$ is",
    "options": [
      "$0$",
      "$1$",
      "$\\frac{1}{4}$",
      "$-\\frac{1}{2}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "$e^x = 1 + x + \\frac{x^2}{2} +$ … and $\\cos x = 1 - \\frac{x^2}{2} +$ …. The $x^2$ terms: $\\frac{1}{2} - \\frac{1}{2} +$ (x)(0) $= 0$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M4_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "The region under $y = \\sqrt{x}$ between $x = 0$ and $x = 4$ is rotated about the x-axis. The volume generated is",
    "options": [
      "$2\\pi$",
      "$16\\pi$",
      "$\\frac{32\\pi}{3}$",
      "$4\\pi$",
      "$8\\pi$"
    ],
    "answer": 4,
    "explanation": "$V =$ π$\\int y^2 \\, dx$ $=$ π$\\int_{0}^{4} x \\, dx$ $= \\pi [\\frac{x^2}{2}] = 8\\pi$.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "$a = (1$, 2, 3) and $b = (4$, $-1$, 2). Find $a \\cdot b$.",
    "options": [
      "$-8$",
      "$12$",
      "$4$",
      "$0$",
      "$8$"
    ],
    "answer": 4,
    "explanation": "$a \\cdot b = 4 - 2 + 6 = 8$.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The angle between the vectors (1, 0, 1) and (0, 1, 1) is",
    "options": [
      "$30^\\circ$",
      "$120^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$"
    ],
    "answer": 3,
    "explanation": "$\\cos \\theta = \\frac{0 + 0 + 1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$, so $\\theta = 60^\\circ$.",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The line $r = (1$, 2, $0) +$ t(2, $-1$, 1) passes through the point with $x = 5$. How far is that point from the origin?",
    "options": [
      "$\\sqrt{27}$",
      "$5$",
      "$\\sqrt{29}$",
      "$\\sqrt{25}$",
      "$\\sqrt{31}$"
    ],
    "answer": 2,
    "explanation": "$x = 1 + 2t = 5$ gives $t = 2$, so the point is (5, 0, 2). Distance $= √(25 + 0 +$ $4) = \\sqrt{29}$.",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The plane through (1, 0, 0), (0, 2, 0) and (0, 0, 3) has equation",
    "options": [
      "$x + 2y + 3z = 6$",
      "$3x + 2y + z = 6$",
      "$6x + 3y + 2z = 1$",
      "$6x + 3y + 2z = 6$",
      "$2x + 3y + 6z = 6$"
    ],
    "answer": 3,
    "explanation": "Intercept form $\\frac{x}{1} + \\frac{y}{2} + \\frac{z}{3} = 1$; multiply by 6 to get $6x + 3y + 2z = 6$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The shortest distance from (1, 2, 3) to the plane $2x - 2y + z = 3$ is",
    "options": [
      "$\\frac{1}{3}$",
      "$2$",
      "$\\frac{2}{3}$",
      "$\\frac{4}{3}$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "$d = |2(1) -$ $2(2) + 3 - 3|/√(4 + 4 +$ $1) = |-2|/3 = \\frac{2}{3}$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "$a = (1$, 2, 0) and $b = (0$, 1, 3). Find $a \\times b$.",
    "options": [
      "(6, $-3$, $-1)$",
      "(2, 3, 1)",
      "(6, 3, 1)",
      "$(-6$, 3, $-1)$",
      "(6, $-3$, 1)"
    ],
    "answer": 4,
    "explanation": "$a \\times b = (2 \\cdot 3 - 0 \\cdot 1$, $0 \\cdot 0 - 1 \\cdot 3$, $1 \\cdot 1 - 2 \\cdot 0) = (6$, $-3$, 1).",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The lines $r = (1$, 0, $2) +$ s(1, 1, 0) and $r = (2$, 1, $k) +$ t(0, 1, 1) intersect. Find $k$.",
    "options": [
      "$0$",
      "$2$",
      "$3$",
      "$1$",
      "$-2$"
    ],
    "answer": 1,
    "explanation": "$x$: $1 + s = 2$ so $s = 1$. $y$: $s = 1 + t$ so $t = 0$. $z$: $2 = k + t = k$, so $k = 2$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The triangle with vertices A(1, 0, 0), B(0, 2, 0) and C(0, 0, 3) has area",
    "options": [
      "$\\frac{49}{2}$",
      "$\\frac{7}{2}$",
      "$7$",
      "$\\frac{7}{4}$",
      "$\\sqrt{14}$"
    ],
    "answer": 1,
    "explanation": "$AB = (-1$, 2, 0), $AC = (-1$, 0, 3). $AB \\times AC = (6$, 3, 2), magnitude 7. $Area =$ ½ $\\times 7 = \\frac{7}{2}$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M4_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The acute angle between the planes $x + y + z = 1$ and $x - y + z = 2$ is",
    "options": [
      "$\\cos^{-1}(\\frac{1}{3})$",
      "$\\cos^{-1}(\\frac{1}{\\sqrt{3}})$",
      "$90^\\circ$",
      "$\\cos^{-1}(\\frac{2}{3})$",
      "$\\cos^{-1}(\\frac{1}{2})$"
    ],
    "answer": 0,
    "explanation": "Normals (1, 1, 1) and (1, $-1$, 1): $\\cos \\theta = \\frac{1 - 1 + 1}{\\sqrt{3} \\cdot \\sqrt{3}} = \\frac{1}{3}$.",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Easy",
    "question": "Simplify $(2 +$ 3i)(1 $-$ i).",
    "options": [
      "$5 - i$",
      "$5 + 5i$",
      "$5 + i$",
      "$2 + 3i$",
      "$-1 + i$"
    ],
    "answer": 2,
    "explanation": "$2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The modulus of $(1 + i)^4$ is",
    "options": [
      "$\\sqrt{2}$",
      "$4$",
      "$8$",
      "$16$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "$|1 + i| = \\sqrt{2}$, so $|(1 + i)^4| = (\\sqrt{2})^4 = 4$.",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "$A =$ $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$. Then $A^2$ equals",
    "options": [
      "$\\begin{pmatrix} 7 & 10 \\\\ 15 & 22 \\end{pmatrix}$",
      "$\\begin{pmatrix} 7 & 10 \\\\ 10 & 22 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 4 \\\\ 9 & 16 \\end{pmatrix}$",
      "$\\begin{pmatrix} 5 & 6 \\\\ 11 & 16 \\end{pmatrix}$",
      "$\\begin{pmatrix} 7 & 6 \\\\ 15 & 22 \\end{pmatrix}$"
    ],
    "answer": 0,
    "explanation": "Row by column: $(1 \\cdot 1 + 2 \\cdot 3$, $1 \\cdot 2 + 2 \\cdot 4$; $3 \\cdot 1 + 4 \\cdot 3$, $3 \\cdot 2 + 4 \\cdot 4) = (7$, 10; 15, 22).",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The inverse of $\\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$ is",
    "options": [
      "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
      "$\\begin{pmatrix} \\frac{1}{2} & 1 \\\\ \\frac{1}{5} & \\frac{1}{3} \\end{pmatrix}$"
    ],
    "answer": 2,
    "explanation": "$det = 6 - 5 = 1$. The inverse is (1/det)$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "For which values of $k$ is $\\begin{pmatrix} k & 1 \\\\ 2 & k \\end{pmatrix}$ singular?",
    "options": [
      "$k = \\pm 2$",
      "$k = \\pm 1$",
      "$k = 2$",
      "$k = \\pm \\sqrt{2}$",
      "$k = 0$"
    ],
    "answer": 3,
    "explanation": "Singular means $det = 0$: $k^2 - 2 = 0$, so $k = \\pm \\sqrt{2}$.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The largest eigenvalue of $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ is",
    "options": [
      "$5$",
      "$3$",
      "$4$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "Eigenvalues satisfy $(2 - \\lambda )^2 - 1 = 0$, so $\\lambda = 1$ or 3. The largest is 3.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The solutions of $z^2 = -3 + 4i$ are",
    "options": [
      "$z = \\pm (1 + 2i)$",
      "$z = \\pm (1 - 2i)$",
      "$z = \\pm (-1 + 2i)$",
      "$z = \\pm (2 + i)$",
      "$z = \\pm (2 - i)$"
    ],
    "answer": 0,
    "explanation": "$(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$, so $z = \\pm (1 +$ 2i). The others square to $3 + 4i$, $-3 - 4i$ and $3 - 4i$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The argument of $(1 + i\\sqrt{3})/(1 -$ i) is",
    "options": [
      "$\\pi /3$",
      "$\\pi /4$",
      "$\\pi /12$",
      "$\\frac{7\\pi}{12}$",
      "$\\frac{5\\pi}{12}$"
    ],
    "answer": 3,
    "explanation": "arg(1 $+ i\\sqrt{3}) = \\pi /3$ and arg(1 $-$ $i) = -\\pi /4$. Subtract: $\\pi /3 + \\pi /4 = \\frac{7\\pi}{12}$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M4_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "$\\omega$ is a non-real cube root of unity. Find $\\omega ^{100} + \\omega ^{200}$.",
    "options": [
      "$0$",
      "$-1$",
      "$\\omega$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "$\\omega ^3 = 1$, so $\\omega ^{100} = \\omega$ and $\\omega ^{200} = \\omega ^2$ (100 ≡ 1 and 200 ≡ 2 $mod$ 3). Since $1 + \\omega + \\omega ^2 = 0$, $\\omega + \\omega ^2 = -1$.",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A car brakes uniformly from 20 $m/s$ and stops in 40 m. Its deceleration is",
    "options": [
      "$0.5 m/s^2$",
      "$5 m/s^2$",
      "$2.5 m/s^2$",
      "$20 m/s^2$",
      "$10 m/s^2$"
    ],
    "answer": 1,
    "explanation": "$v^2 = u^2 + 2as$ gives $0 = 400 - 80a$, so $a = 5 m/s^2$.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A block slides down a smooth $30^\\circ$ incline. Its acceleration is",
    "options": [
      "$2.5 m/s^2$",
      "$5 m/s^2$",
      "$8.7 m/s^2$",
      "$10 m/s^2$",
      "$15 m/s^2$"
    ],
    "answer": 1,
    "explanation": "$a = g \\sin 30^\\circ = 10 \\times 0.5 = 5 m/s^2$.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A projectile is launched at 30 $m/s$ at $30^\\circ$ above the horizontal. Its maximum height is",
    "options": [
      "45 m",
      "22.5 m",
      "15 m",
      "7.5 m",
      "11.25 m"
    ],
    "answer": 4,
    "explanation": "Vertical speed 30 $\\sin 30^\\circ = 15 m/s$. $H = \\frac{v^2}{2g} = \\frac{225}{20} = 11.25$ m.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 4 kg block is pushed 6 m across a rough horizontal surface from rest by a 20 N force. Friction is 8 N. Its final kinetic energy is",
    "options": [
      "12 J",
      "168 J",
      "72 J",
      "120 J",
      "48 J"
    ],
    "answer": 2,
    "explanation": "Work-energy: $KE = (20 -$ $8) \\times 6 = 72$ J.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.2 kg mass moves in a vertical circle on a light string of length 0.5 m. The minimum speed at the top for the string to stay taut is",
    "options": [
      "$5 m/s$",
      "$2.5 m/s$",
      "$\\sqrt{2}.5 m/s$",
      "$\\sqrt{5} m/s$",
      "$\\sqrt{10} m/s$"
    ],
    "answer": 3,
    "explanation": "At the top, $mg = \\frac{mv^2}{r}$ gives $v^2 = gr = 10 \\times 0.5 = 5$, so $v = \\sqrt{5} m/s$.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 3 kg mass moving at 4 $m/s$ collides elastically head-on with a stationary 1 kg mass. The speed of the 1 kg mass afterwards is",
    "options": [
      "$8 m/s$",
      "$4 m/s$",
      "$6 m/s$",
      "$3 m/s$",
      "$12 m/s$"
    ],
    "answer": 2,
    "explanation": "$v_2 = 2m_\\frac{1u}{m_1 + m_2} = 2 \\times 3 \\times \\frac{4}{4} = 6 m/s$.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A uniform 4 m beam of mass 10 kg is pivoted 1 m from its left end. What downward force at the left end holds it horizontal?",
    "options": [
      "50 N",
      "25 N",
      "100 N",
      "300 N",
      "200 N"
    ],
    "answer": 2,
    "explanation": "The weight (100 N) acts at the centre, 1 m from the pivot. Moments: $F \\times 1 = 100 \\times 1$, so $F = 100$ N.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A satellite orbits at 2R from the centre of the Earth, where $R$ is Earth's radius. Compared with the orbital speed $v_0$ just above the surface (radius R), its speed is",
    "options": [
      "$v_\\frac{0}{2}$",
      "$v_0\\sqrt{2}$",
      "$2v_0$",
      "$v_\\frac{0}{4}$",
      "$v_\\frac{0}{\\sqrt{2}}$"
    ],
    "answer": 4,
    "explanation": "For circular orbits $v = \\sqrt{GM/r}$, so $v \\propto \\frac{1}{\\sqrt{r}}$. Doubling $r$ gives $v_\\frac{0}{\\sqrt{2}}$.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M4_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A simple pendulum has length 2.5 m. Its period is",
    "options": [
      "$\\pi /2 s$",
      "$2\\pi s$",
      "$4\\pi s$",
      "2 s",
      "$\\pi s$"
    ],
    "answer": 4,
    "explanation": "$T = 2\\pi \\sqrt{L/g} = 2\\pi \\sqrt{0}.25 = 2\\pi \\times 0.5 = \\pi$ s.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Easy",
    "question": "Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel. The total resistance is",
    "options": [
      "1 Ω",
      "11 Ω",
      "0.5 Ω",
      "2 Ω",
      "3 Ω"
    ],
    "answer": 0,
    "explanation": "$\\frac{1}{R} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$, so $R = 1$ Ω.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A 12 V cell of internal resistance 1 Ω drives a 5 Ω resistor. The terminal voltage is",
    "options": [
      "6 V",
      "12 V",
      "11 V",
      "10 V",
      "2 V"
    ],
    "answer": 3,
    "explanation": "$I = \\frac{12}{6} = 2$ A. Terminal voltage $= IR = 2 \\times 5 = 10$ V.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A 500 Hz sound wave passes from air (speed 340 $m/s)$ into water (speed 1500 $m/s)$. Its wavelength in water is",
    "options": [
      "1.5 m",
      "0.68 m",
      "300 m",
      "3 m",
      "0.33 m"
    ],
    "answer": 3,
    "explanation": "Frequency does not change at a boundary. $\\lambda = \\frac{v}{f} = \\frac{1500}{500} = 3$ m.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A 4 μF capacitor is charged to 10 V. The energy stored is",
    "options": [
      "$4 \\times 10^{-4} J$",
      "$4 \\times 10^{-5} J$",
      "$2 \\times 10^{-4} J$",
      "$2 \\times 10^{-5} J$",
      "$2 \\times 10^{-3} J$"
    ],
    "answer": 2,
    "explanation": "$E = ½CV^2 =$ ½ $\\times$ $4 \\times 10^{-6}$ $\\times 100 =$ $2 \\times 10^{-4}$ J.",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A string of length 0.8 m is fixed at both ends and the wave speed on it is 160 $m/s$. The frequency of the second overtone is",
    "options": [
      "300 Hz",
      "200 Hz",
      "100 Hz",
      "150 Hz",
      "400 Hz"
    ],
    "answer": 0,
    "explanation": "Fundamental $f_1 = \\frac{v}{2L} = \\frac{160}{1.6} = 100$ Hz. The second overtone is the third harmonic: $3 \\times 100 = 300$ Hz.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "In a double-slit experiment the slit separation is 0.5 mm, the screen is 2 m away and $\\lambda = 600$ nm. The fringe spacing is",
    "options": [
      "0.24 mm",
      "2.4 mm",
      "1.2 mm",
      "6.0 mm",
      "4.8 mm"
    ],
    "answer": 1,
    "explanation": "Fringe spacing $= \\lambda \\frac{D}{d} =$ ($600 \\times 10^{-9}$ $\\times$ 2)/($0.5 \\times 10^{-3}$) $=$ $2.4 \\times 10^{-3}$ m.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A charged particle moving at $4 \\times 10^5$ $m/s$ perpendicular to a uniform 0.2 T field follows a circle of radius 5 cm. Its $charge-to-mass$ ratio $q/m$ is",
    "options": [
      "$4 \\times 10^7 C/\\text{kg}$",
      "$4 \\times 10^8 C/\\text{kg}$",
      "$4 \\times 10^6 C/\\text{kg}$",
      "$2 \\times 10^7 C/\\text{kg}$",
      "$1 \\times 10^7 C/\\text{kg}$"
    ],
    "answer": 0,
    "explanation": "Magnetic force provides the centripetal force: $qvB = \\frac{mv^2}{r}$, so $q/m =$ v/(Br) $=$ $4 \\times 10^5$/(0.2 $\\times$ 0.05) $=$ $4 \\times 10^7$ $C/kg$.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "An object is 30 cm from a converging lens of focal length 10 cm. The image distance is",
    "options": [
      "$-15$ cm",
      "7.5 cm",
      "15 cm",
      "20 cm",
      "30 cm"
    ],
    "answer": 2,
    "explanation": "$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}$, so $v = 15$ cm (real image).",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M4_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A diffraction grating has 500 lines per mm and is lit with light of wavelength 500 nm at normal incidence. The maximum number of orders on each side of the centre is",
    "options": [
      "$6$",
      "$4$",
      "$5$",
      "$3$",
      "$2$"
    ],
    "answer": 3,
    "explanation": "$d = \\frac{1}{500}$ $mm = 2$ μm. $n_max < \\frac{d}{\\lambda} = 4$, and the 4th order would be exactly at $90^\\circ$, so it is not observed. Only orders 1, 2 and 3 appear.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q73",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Easy",
    "question": "How much energy raises the temperature of 2 kg of water by 10 K? $(c = 4200 J/kg/K)$",
    "options": [
      "42 000 J",
      "84 000 J",
      "4200 J",
      "840 000 J",
      "8400 J"
    ],
    "answer": 1,
    "explanation": "$Q = mc\\Delta T = 2 \\times 4200 \\times 10 = 84$ 000 J.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q74",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "2.0 mol of ideal gas at 300 K occupies 0.05 $m^3$. Take $R = 8.3 J/mol/K$. Its pressure is approximately",
    "options": [
      "$5.0 \\times 10^4 \\text{Pa}$",
      "$1.0 \\times 10^5 \\text{Pa}$",
      "$2.0 \\times 10^5 \\text{Pa}$",
      "$1.0 \\times 10^6 \\text{Pa}$",
      "$5.0 \\times 10^3 \\text{Pa}$"
    ],
    "answer": 1,
    "explanation": "$p = \\frac{nRT}{V} = \\frac{2 \\times 8.3 \\times 300}{0}.05 \\approx$ $9.96 \\times 10^4$ $\\approx$ $1.0 \\times 10^5$ Pa.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q75",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "At a height equal to Earth's radius above the surface, the gravitational field strength is",
    "options": [
      "$\\frac{g}{4}$",
      "$\\frac{g}{\\sqrt{2}}$",
      "$\\frac{g}{8}$",
      "$\\frac{g}{2}$",
      "g"
    ],
    "answer": 0,
    "explanation": "The distance from the centre is 2R, and $g \\propto \\frac{1}{r^2}$, so the field is $\\frac{g}{4}$.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q76",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A point charge of 2 μC sits in air. The electric field 3 m away is $(k =$ $9 \\times 10^9$ N $\\frac{m^2}{C^2})$",
    "options": [
      "$6 N/C$",
      "$18 000 N/C$",
      "$6000 N/C$",
      "$667 N/C$",
      "$2000 N/C$"
    ],
    "answer": 4,
    "explanation": "$E = \\frac{kq}{r^2} =$ $9 \\times 10^9$ $\\times$ $2 \\times 10^{-6}$ / $9 = 2000 N/C$.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q77",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "One mole of ideal gas expands isothermally at temperature T until its volume doubles. The work done by the gas is",
    "options": [
      "RT $\\ln$ 2",
      "RT $\\ln$ 3",
      "2RT",
      "RT",
      "$\\frac{RT}{2}$"
    ],
    "answer": 0,
    "explanation": "$W =$ ∫ $p$ $dV = nRT \\ln(V_\\frac{2}{V}_1) = RT \\ln$ 2.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q78",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "An electron is released from rest at the negative plate of a pair of plates held at 400 V. Its kinetic energy on reaching the positive plate is",
    "options": [
      "800 eV",
      "4 eV",
      "20 eV",
      "400 eV",
      "200 eV"
    ],
    "answer": 3,
    "explanation": "Energy gained $= qV = e \\times 400$ $V = 400$ eV, independent of the plate separation.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q79",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "A Carnot engine works between 600 K and 300 K and absorbs 1200 J per cycle. The work done per cycle is",
    "options": [
      "400 J",
      "900 J",
      "1200 J",
      "300 J",
      "600 J"
    ],
    "answer": 4,
    "explanation": "Efficiency $= 1 - \\frac{300}{600} = 0.5$, so $W = 0.5 \\times 1200 = 600$ J.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q80",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A radioactive isotope has a half-life of 3 days. The fraction remaining after 9 days is",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{9}$"
    ],
    "answer": 1,
    "explanation": "9 days is 3 half-lives: $(\\frac{1}{2})^3 = \\frac{1}{8}$.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_FI_M4_Q81",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A planet has the same average density as Earth but twice Earth's radius. Its surface gravitational field is",
    "options": [
      "2g",
      "8g",
      "g",
      "$\\frac{g}{2}$",
      "4g"
    ],
    "answer": 0,
    "explanation": "$g = (\\frac{4}{3})\\pi G\\rho R$ for constant density, so $g \\propto R$. Doubling $R$ doubles g.",
    "number": 81
  }
];
