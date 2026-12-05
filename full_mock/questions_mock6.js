const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M6_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Solve $4^x = 32$.",
    "options": [
      "$x = 3$",
      "$x = 8$",
      "$x = \\frac{5}{2}$",
      "$x = 5$",
      "$x = \\frac{4}{5}$"
    ],
    "answer": 2,
    "explanation": "$4^x = 2^{2x} = 2^5$, so $2x = 5$ and $x = \\frac{5}{2}$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The roots of $x^2 - 7x + k = 0$ differ by 3. Find $k$.",
    "options": [
      "$12$",
      "$14$",
      "$6$",
      "$10$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "Roots $\\alpha$ and $\\alpha + 3$ sum to 7, so $\\alpha = 2$ and the roots are 2 and 5. $k = 2 \\times 5 = 10$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Find the sum of all solutions of $|2x - 3| = x + 3$.",
    "options": [
      "$0$",
      "$3$",
      "$9$",
      "$6$",
      "$12$"
    ],
    "answer": 3,
    "explanation": "$2x - 3 = x + 3$ gives $x = 6$. $2x - 3 = -(x +$ 3) gives $x = 0$. Both satisfy the equation, so the sum is 6.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The geometric sequence 3, 6, 12, … has its first 8 terms added. The sum is",
    "options": [
      "$768$",
      "$765$",
      "$381$",
      "$1533$",
      "$255$"
    ],
    "answer": 1,
    "explanation": "$S_8 = 3(2^8 -$ 1)/(2 $-$ $1) = 3 \\times 255 = 765$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "$(x -$ 1) and $(x +$ 3) are both factors of $x^3 + ax^2 + bx - 3$. Find ab.",
    "options": [
      "$3$",
      "$-3$",
      "$2$",
      "$-2$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "$p(1) = 0$ gives $a + b = 2$. $p(-3) = 0$ gives $-27 + 9a - 3b - 3 = 0$, so $3a - b = 10$. Adding: $4a = 12$, so $a = 3$ and $b = -1$. $ab = -3$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Solve 2 $\\log_3 x = \\log_3(x +$ 6).",
    "options": [
      "$x = 3 or x = -2$",
      "$x = 3$",
      "$x = 2$",
      "$x = 6$",
      "$x = 9$"
    ],
    "answer": 1,
    "explanation": "$x^2 = x + 6$, so $(x -$ $3)(x +$ $2) = 0$. The logarithm of a negative number is undefined, so $x = -2$ is rejected.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the sum of all integers from 1 to 100 inclusive that are not divisible by 3.",
    "options": [
      "$5050$",
      "$1683$",
      "$3333$",
      "$3350$",
      "$3367$"
    ],
    "answer": 4,
    "explanation": "Sum of all $= 5050$. Multiples of 3: $3 + 6 +$ … $+ 99 =$ $3(1 +$ … $+$ $33) = 3 \\times 561 = 1683$. Difference $= 3367$.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Given $x^2 + y^2 = 10$ and $x + y = 4$, find $x^3 + y^3$.",
    "options": [
      "$64$",
      "$40$",
      "$52$",
      "$28$",
      "$20$"
    ],
    "answer": 3,
    "explanation": "$(x + y)^2 = 16$ gives $2xy = 6$, so $xy = 3$. $x^3 + y^3 = (x + y)^3 -$ 3xy(x $+$ $y) = 64 - 36 = 28$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M6_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "For how many integer values of $k$ with $-10 \\le k \\le 10$ does $x^2 + kx + 9 = 0$ have two distinct real roots?",
    "options": [
      "$4$",
      "$10$",
      "$14$",
      "$8$",
      "$15$"
    ],
    "answer": 3,
    "explanation": "Need $k^2 - 36 > 0$, so $|k| > 6$. The integers are $\\pm 7$, $\\pm 8$, $\\pm 9$, $\\pm 10$: 8 values.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Easy",
    "question": "An angle of $150^\\circ$ expressed in radians is",
    "options": [
      "$\\frac{5\\pi}{6}$",
      "$\\frac{2\\pi}{3}$",
      "$\\frac{3\\pi}{4}$",
      "$\\frac{5\\pi}{3}$",
      "$\\frac{7\\pi}{6}$"
    ],
    "answer": 0,
    "explanation": "$150 \\frac{\\times \\pi}{180} = \\frac{5\\pi}{6}$.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A triangle has sides 5 cm and 7 cm enclosing an angle of $60^\\circ$. The third side is",
    "options": [
      "$\\sqrt{74} \\text{cm}$",
      "$\\sqrt{39} \\text{cm}$",
      "$\\sqrt{109} \\text{cm}$",
      "6 cm",
      "$\\sqrt{19} \\text{cm}$"
    ],
    "answer": 1,
    "explanation": "$c^2 = 25 + 49 -$ 2(5)(7)cos $60^\\circ = 74 - 35 = 39$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "Find the sum of all solutions of $\\tan x = -1$ in the interval $0 \\le x < 2\\pi$.",
    "options": [
      "$3\\pi$",
      "$2\\pi$",
      "$\\frac{7\\pi}{2}$",
      "$\\frac{3\\pi}{2}$",
      "$\\frac{5\\pi}{2}$"
    ],
    "answer": 4,
    "explanation": "The solutions are $x = \\frac{3\\pi}{4}$ and $\\frac{7\\pi}{4}$. Their sum is $\\frac{10\\pi}{4} = \\frac{5\\pi}{2}$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A circle has centre $(-1$, 2) and passes through (2, 6). Its equation is",
    "options": [
      "$(x - 1)^2 + (y + 2)^2 = 25$",
      "$(x + 1)^2 + (y - 2)^2 = 25$",
      "$(x + 1)^2 + (y - 2)^2 = 5$",
      "$(x + 1)^2 + (y - 2)^2 = 49$",
      "$(x - 2)^2 + (y - 6)^2 = 25$"
    ],
    "answer": 1,
    "explanation": "$r^2 = (2 + 1)^2 + (6 - 2)^2 = 9 + 16 = 25$.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The line through (1, 2) perpendicular to $2x - 3y = 6$ has equation",
    "options": [
      "$3x + 2y = 7$",
      "$2x - 3y = -4$",
      "$3x - 2y = -1$",
      "$2x + 3y = 8$",
      "$3x + 2y = 1$"
    ],
    "answer": 0,
    "explanation": "$2x - 3y = 6$ has gradient $\\frac{2}{3}$, so the perpendicular has gradient $-\\frac{3}{2}$: $y - 2 = -(\\frac{3}{2})(x -$ 1), which gives $3x + 2y = 7$.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A triangle has vertices (1, 1), (5, 2) and (3, 6). Its area is",
    "options": [
      "$18$",
      "$8$",
      "$12$",
      "$4.5$",
      "$9$"
    ],
    "answer": 4,
    "explanation": "$Area = ½|1(2 -$ $6) +$ $5(6 -$ $1) +$ $3(1 - 2)| = ½|-4 + 25 - 3| = 9$.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A and $B$ are acute angles with $\\sin$ $A = \\frac{3}{5}$ and $\\cos B = \\frac{5}{13}$. Find cos(A $+$ B).",
    "options": [
      "$\\frac{16}{65}$",
      "$\\frac{56}{65}$",
      "$-\\frac{16}{65}$",
      "$-\\frac{56}{65}$",
      "$\\frac{33}{65}$"
    ],
    "answer": 2,
    "explanation": "$\\cos$ $A = \\frac{4}{5}$ and $\\sin B = \\frac{12}{13}$. cos(A $+$ $B) = (\\frac{4}{5})(\\frac{5}{13}) - (\\frac{3}{5})(\\frac{12}{13}) = \\frac{20 - 36}{65} = -\\frac{16}{65}$.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The circles $x^2 + y^2 = 4$ and $x^2 + y^2 - 6x - 8y + k = 0$ touch externally. Find $k$.",
    "options": [
      "$9$",
      "$16$",
      "$25$",
      "$7$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "The second circle has centre (3, 4) and radius $√(25 -$ k). The centres are 5 apart. External contact: $2 + √(25 -$ $k) = 5$, so $√(25 -$ $k) = 3$ and $k = 16$.",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_T_M6_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "In triangle ABC, $a = 6$, angle $A = 30^\\circ$ and angle $B = 45^\\circ$. Side $b$ equals",
    "options": [
      "$3\\sqrt{2}$",
      "$12$",
      "$6$",
      "$3\\sqrt{3}$",
      "$6\\sqrt{2}$"
    ],
    "answer": 4,
    "explanation": "Sine rule: $b =$ a $\\sin \\frac{B}{\\sin}$ $A = 6\\frac{\\sqrt{2}/2}{1/2} = 6\\sqrt{2}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Find $\\, \\frac{dy}{\\}, dx$ at $x = 4$ when $y = 4\\sqrt{x} - x^2$.",
    "options": [
      "$-8$",
      "$-9$",
      "$-7$",
      "$9$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 2x^{-\\frac{1}{2}} - 2x = \\frac{2}{\\sqrt{x}} - 2x$. At $x = 4$: $1 - 8 = -7$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Evaluate $\\int_{1}^{2} (6x^2 - 4x + 1) \\, dx$.",
    "options": [
      "$9$",
      "$10$",
      "$8$",
      "$11$",
      "$7$"
    ],
    "answer": 0,
    "explanation": "$[2x^3 - 2x^2 +$ x] from 1 to $2 = (16 - 8 +$ $2) - (2 - 2 +$ $1) = 10 - 1 = 9$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The tangent to $y = x^3 - 3x$ at the point where $x = 2$ meets the x-axis at $x =$",
    "options": [
      "$\\frac{20}{9}$",
      "$\\frac{2}{9}$",
      "$\\frac{16}{9}$",
      "$\\frac{4}{9}$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "$y(2) = 2$ and y′(2) $= 9$. Tangent: $y - 2 =$ $9(x -$ 2). Put $y = 0$: $x = 2 - \\frac{2}{9} = \\frac{16}{9}$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The local maximum value of $y = 12x - x^3$ is",
    "options": [
      "$16$",
      "$-16$",
      "$8$",
      "$24$",
      "$2$"
    ],
    "answer": 0,
    "explanation": "$y' = 12 - 3x^2 = 0$ gives $x = \\pm 2$. y″ $= -6x < 0$ at $x = 2$, so it is a maximum: $y = 24 - 8 = 16$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The area enclosed between $y = x^2$ and $y = x$ is",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{12}$",
      "$\\frac{1}{4}$"
    ],
    "answer": 0,
    "explanation": "They meet at $x = 0$ and 1. $Area =$ $\\int _0^1 (x - x^2) \\, dx$ $= \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "A bag contains 4 red and 6 blue counters. Two are drawn without replacement. The probability that they are the same colour is",
    "options": [
      "$\\frac{7}{15}$",
      "$\\frac{8}{15}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{5}$",
      "$\\frac{4}{9}$"
    ],
    "answer": 0,
    "explanation": "P(RR) $= (\\frac{4}{10})(\\frac{3}{9}) = \\frac{12}{90}$. P(BB) $= (\\frac{6}{10})(\\frac{5}{9}) = \\frac{30}{90}$. Total $= \\frac{42}{90} = \\frac{7}{15}$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "The volume of a spherical balloon increases at $100\\pi cm^3/s$. The rate of increase of its radius when $r = 5$ cm is",
    "options": [
      "$4 \\text{cm}/s$",
      "$\\frac{1}{4} \\text{cm}/s$",
      "$1 \\text{cm}/s$",
      "$2 \\text{cm}/s$",
      "$5 \\text{cm}/s$"
    ],
    "answer": 2,
    "explanation": "$V = (\\frac{4}{3})\\pi r^3$ so $\\frac{dV}{\\}, dt = 4\\pi r^2 (\\frac{dr}{\\}, dt)$. $100\\pi = 4\\pi (25)(\\frac{dr}{\\}, dt)$, so $\\frac{dr}{\\}, dt = 1 cm/s$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{1}^{4} \\frac{x - 1}{\\sqrt{x}} \\, dx$.",
    "options": [
      "$\\frac{4}{3}$",
      "$4$",
      "$\\frac{16}{3}$",
      "$2$",
      "$\\frac{8}{3}$"
    ],
    "answer": 4,
    "explanation": "$\\frac{x - 1}{\\sqrt{x}} = x^{1/2} - x^{-\\frac{1}{2}}$. The integral is $[(\\frac{2}{3})x^{3/2} - 2x^{1/2}]$ from 1 to $4 = (\\frac{16}{3} -$ $4) - (\\frac{2}{3} -$ $2) = \\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M6_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "A and $B$ are independent events with $P(A \\cup$ $B) = 0.7$ and $P(A \\cap$ $B') = 0.2$. Find P(A).",
    "options": [
      "$0.2$",
      "$0.5$",
      "$0.3$",
      "$0.4$",
      "$0.6$"
    ],
    "answer": 3,
    "explanation": "Let $P(A) =$ a and $P(B) = b$. $a(1 -$ $b) = 0.2$ and $a + b - ab = 0.7$. Subtracting: $b = 0.5$. Then 0.5a $= 0.2$ so $a = 0.4$. Check: 0.4 $+ 0.5 - 0.2 = 0.7$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Easy",
    "question": "Find $\\frac{d}{\\}, dx (e^{x^2})$ at $x = 1$.",
    "options": [
      "$e$",
      "$2e$",
      "$2e^2$",
      "$e^2$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "By the chain rule $\\frac{d}{\\}, dx e^{x^2} = 2x e^{x^2}$. At $x = 1$: $2e$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{\\pi } \\sin^2x \\, dx$.",
    "options": [
      "$\\pi$",
      "$1$",
      "$\\pi /2$",
      "$\\pi /4$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "$\\sin^2x = \\frac{1 - \\cos 2x}{2}$. The integral is $[\\frac{x}{2} - \\sin \\frac{2x}{4}]$ from 0 to $\\pi = \\pi /2$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{1} x e^{x^2} \\, dx$.",
    "options": [
      "$e - 1$",
      "$\\frac{e + 1}{2}$",
      "$\\frac{e}{2}$",
      "$\\frac{1}{2}$",
      "$\\frac{e - 1}{2}$"
    ],
    "answer": 4,
    "explanation": "Let $u = x^2$: the integral is $½[e^{x^2}]$ from 0 to $1 = \\frac{e - 1}{2}$.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "The tangent to $y = \\ln x$ at $x = e$ meets the y-axis at $y =$",
    "options": [
      "$1$",
      "$0$",
      "$-1$",
      "$e$",
      "$\\frac{1}{e}$"
    ],
    "answer": 1,
    "explanation": "Gradient $= \\frac{1}{e}$ and $y(e) = 1$. Tangent: $y - 1 = \\frac{x - e}{e}$. At $x = 0$: $y = 1 - 1 = 0$.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "A curve has $x = 2 \\cos t$ and $y = \\sin t$. Find $\\, \\frac{dy}{\\}, dx$ at $t = \\pi /3$.",
    "options": [
      "$\\sqrt{3}/6$",
      "$-\\sqrt{3}/2$",
      "$-\\sqrt{3}/6$",
      "$-\\frac{1}{2}$",
      "$-\\frac{2}{\\sqrt{3}}$"
    ],
    "answer": 2,
    "explanation": "$\\, \\frac{dy}{\\}, dx = (\\cos t)/(-2 \\sin$ t). At $t = \\pi /3$: $\\frac{1/2}{-\\sqrt{3}} = -\\frac{1}{2\\sqrt{3}} = -\\sqrt{3}/6$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{1}^{e} x \\ln x \\, dx$.",
    "options": [
      "$\\frac{e^2 + 1}{4}$",
      "$\\frac{e^2 - 1}{4}$",
      "$\\frac{e^2}{2}$",
      "$\\frac{e^2 + 1}{2}$",
      "$\\frac{e^2 - 1}{2}$"
    ],
    "answer": 0,
    "explanation": "By parts: $\\int x \\ln x \\, dx$ $= (\\frac{x^2}{2}) \\ln x - \\frac{x^2}{4}$. From 1 to $e$: $(\\frac{e^2}{2} - \\frac{e^2}{4}) - (0 - \\frac{1}{4}) = \\frac{e^2}{4} + \\frac{1}{4}$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "In the Maclaurin expansion of $e^x \\sin x$, the coefficient of $x^3$ is",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{3}$",
      "$-\\frac{1}{6}$"
    ],
    "answer": 3,
    "explanation": "$e^x = 1 + x + \\frac{x^2}{2} +$ … and $\\sin x = x - \\frac{x^3}{6} +$ …. The $x^3$ terms: $1 \\cdot (-\\frac{1}{6}) + (\\frac{x^2}{2})(x) = -\\frac{1}{6} + \\frac{1}{2} = \\frac{1}{3}$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region bounded by $y = x^2$, the y-axis and the line $y = 4$ is rotated through $2\\pi$ about the y-axis. The volume generated is",
    "options": [
      "$16\\pi$",
      "$\\frac{32\\pi}{5}$",
      "$4\\pi$",
      "$\\frac{64\\pi}{3}$",
      "$8\\pi$"
    ],
    "answer": 4,
    "explanation": "$V =$ π$\\int x^2 \\, dy$ $=$ π$\\int _0^4 y \\, dy$ $= \\pi [\\frac{y^2}{2}] = 8\\pi$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M6_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "$\\, \\frac{dy}{\\}, dx = e^(x -$ y) and $y = \\ln$ 2 when $x = 0$. Find $y$ when $x = 1$.",
    "options": [
      "$1 + \\ln 2$",
      "$\\ln(e + 2)$",
      "$\\ln(e + 1)$",
      "ln(2e)",
      "$e + 1$"
    ],
    "answer": 2,
    "explanation": "Separate: $e^y \\, dy = e^x \\, dx$, so $e^y = e^x + C$. At $x = 0$: $2 = 1 + C$ so $C = 1$. At $x = 1$: $e^y = e + 1$, so $y =$ $\\ln(e +$ 1).",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "$a = (3$, 1, 2) and $b = (1$, $-1$, 0). Find $|a - b|$.",
    "options": [
      "$6$",
      "$4$",
      "$2\\sqrt{2}$",
      "$2\\sqrt{3}$",
      "$3\\sqrt{2}$"
    ],
    "answer": 3,
    "explanation": "$a - b = (2$, 2, 2), with magnitude $\\sqrt{12} = 2\\sqrt{3}$.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The midpoint of A(2, 4, $-2)$ and B(6, 0, 4) is",
    "options": [
      "(4, 2, 1)",
      "(8, 4, 2)",
      "(2, $-2$, 3)",
      "(4, 2, 3)",
      "$(-2$, 2, $-3)$"
    ],
    "answer": 0,
    "explanation": "Average the coordinates: $(\\frac{2 + 6}{2}$, $\\frac{4 + 0}{2}$, $\\frac{-2 + 4}{2}) = (4$, 2, 1).",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The line $r = (1$, 0, $2) +$ t(2, 2, $-1)$ meets the plane $z = 0$ at the point",
    "options": [
      "(3, 2, 1)",
      "$(-1$, $-2$, 4)",
      "(1, 0, 0)",
      "(5, 4, 0)",
      "(7, 6, $-2)$"
    ],
    "answer": 3,
    "explanation": "$z = 2 - t = 0$ gives $t = 2$. The point is $(1 + 4$, $0 + 4$, $0) = (5$, 4, 0).",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The distance from the origin to the plane $2x + 3y + 6z = 14$ is",
    "options": [
      "$14$",
      "$2$",
      "$7$",
      "$\\frac{2}{7}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "Distance $= 14/√(4 + 9 +$ $36) = \\frac{14}{7} = 2$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The scalar projection of (3, 4, 0) onto (1, 2, 2) is",
    "options": [
      "$11$",
      "$\\frac{11}{9}$",
      "$\\frac{11}{5}$",
      "$\\frac{11}{3}$",
      "$3$"
    ],
    "answer": 3,
    "explanation": "Scalar projection $= a \\cdot b/|b| = \\frac{3 + 8 + 0}{3} = \\frac{11}{3}$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "Find (2, 1, $-1) \\times (1$, 3, 2).",
    "options": [
      "$(-5$, 5, $-5)$",
      "(5, 5, 5)",
      "(1, $-5$, 5)",
      "(5, $-5$, $-5)$",
      "(5, $-5$, 5)"
    ],
    "answer": 4,
    "explanation": "$(1 \\cdot 2 - (-1) \\cdot 3$, $(-1) \\cdot 1 - 2 \\cdot 2$, $2 \\cdot 3 - 1 \\cdot 1) = (5$, $-5$, 5).",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The planes $x + y + z = 6$ and $x - y + 2z = 5$ meet in a line. A direction vector of the line is",
    "options": [
      "(3, 1, $-2)$",
      "(1, $-1$, 2)",
      "(3, 1, 2)",
      "(2, $-1$, 1)",
      "(3, $-1$, $-2)$"
    ],
    "answer": 4,
    "explanation": "The direction is the cross product of the normals: (1, 1, $1) \\times (1$, $-1$, $2) = (1 \\cdot 2 - 1 \\cdot (-1)$, $1 \\cdot 1 - 1 \\cdot 2$, $1 \\cdot (-1) - 1 \\cdot 1) = (3$, $-1$, $-2)$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "A tetrahedron has vertices $O$ (the origin) and A, $B$, C with position vectors $a = (1$, 2, 0), $b = (0$, 1, 2) and $c = (2$, 0, 1). Its volume is",
    "options": [
      "$\\frac{3}{2}$",
      "$9$",
      "$3$",
      "$\\frac{9}{2}$",
      "$\\frac{3}{4}$"
    ],
    "answer": 0,
    "explanation": "$b \\times c = (1$, 4, $-2)$. $a \\cdot (b \\times$ $c) = 1 + 8 + 0 = 9$. Volume $= |9|/6 = \\frac{3}{2}$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M6_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from the point P(3, 0, 1) to the line $r = (1$, 2, $3) +$ t(1, 1, 1) is",
    "options": [
      "$4\\sqrt{6}/3$",
      "$2\\sqrt{6}/3$",
      "$\\frac{8}{3}$",
      "$4\\sqrt{3}/3$",
      "$\\frac{4}{3}$"
    ],
    "answer": 0,
    "explanation": "For a point $F = (1 + t$, $2 + t$, $3 +$ t), $PF = (t - 2$, $t + 2$, $t +$ 2). $PF \\cdot (1$, 1, $1) = 3t + 2 = 0$ gives $t = -\\frac{2}{3}$, so $PF = (-\\frac{8}{3}$, $\\frac{4}{3}$, $\\frac{4}{3})$, with magnitude $\\sqrt{96}/3 = 4\\sqrt{6}/3$.",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Easy",
    "question": "Simplify $(2 - i)^2$.",
    "options": [
      "$3 + 4i$",
      "$3 - 4i$",
      "$5 - 4i$",
      "$4 - i$",
      "$3 - i$"
    ],
    "answer": 1,
    "explanation": "$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The inverse of the matrix $\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ is",
    "options": [
      "$\\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 2 & -1 \\\\ -1 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -1 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} -1 & 1 \\\\ 1 & -2 \\end{pmatrix}$"
    ],
    "answer": 1,
    "explanation": "$det = 2 - 1 = 1$. The inverse is $\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$.",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The determinant of the matrix with rows (2, $-1$, 0), (1, 3, 2), (0, 1, 1) is",
    "options": [
      "$5$",
      "$1$",
      "$-3$",
      "$7$",
      "$3$"
    ],
    "answer": 4,
    "explanation": "$2(3 \\cdot 1 - 2 \\cdot 1) - (-1)(1 \\cdot 1 - 2 \\cdot 0) + 0 = 2 + 1 = 3$.",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The principal argument of $-1 - i$ is",
    "options": [
      "$\\frac{3\\pi}{4}$",
      "$-\\pi /4$",
      "$-\\frac{3\\pi}{4}$",
      "$\\pi /4$",
      "$-\\pi /2$"
    ],
    "answer": 2,
    "explanation": "$-1 - i$ lies in the third quadrant with reference angle $\\pi /4$, so the principal argument is $-(\\pi - \\pi /4) = -\\frac{3\\pi}{4}$.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "If $z =$ 2(cos $\\pi /6 + i \\frac{\\sin \\pi}{6})$, then $z^3$ equals",
    "options": [
      "$8$",
      "$6i$",
      "$8i$",
      "$8(\\frac{\\cos \\pi}{6} + i \\frac{\\sin \\pi}{6})$",
      "$-8i$"
    ],
    "answer": 2,
    "explanation": "De Moivre: $z^3 =$ 8(cos $\\pi /2 + i \\frac{\\sin \\pi}{2}) = 8i$.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The matrix $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 4 \\\\ 0 & 4 & -3 \\end{pmatrix}$ has a determinant of",
    "options": [
      "$50$",
      "$-50$",
      "$-25$",
      "$6$",
      "$150$"
    ],
    "answer": 1,
    "explanation": "Expand along the first row: $2 \\times (3 \\cdot (-3) - 4 \\cdot 4) = 2 \\times (-25) = -50$.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "An eigenvector of $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$ corresponding to its smaller eigenvalue is",
    "options": [
      "(1, $-1)$",
      "(1, 1)",
      "(2, 1)",
      "(1, 2)",
      "(1, 0)"
    ],
    "answer": 0,
    "explanation": "$(3 - \\lambda )^2 - 1 = 0$ gives $\\lambda = 2$ or 4. For $\\lambda = 2$: $x + y = 0$, so an eigenvector is (1, $-1)$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The matrix $\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ maps the point (x, y) to (4, 3). Find (x, y).",
    "options": [
      "(2, 0)",
      "(1, 1)",
      "(3, 1)",
      "(1, 2)",
      "(2, 1)"
    ],
    "answer": 3,
    "explanation": "$2x + y = 4$ and $x + y = 3$. Subtract: $x = 1$, so $y = 2$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M6_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "Using $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos \\theta$, find $\\cos 3\\theta$ when $\\cos \\theta = \\frac{1}{2}$.",
    "options": [
      "$-1$",
      "$1$",
      "$0$",
      "$-\\frac{1}{2}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "$4(\\frac{1}{8}) - 3(\\frac{1}{2}) = \\frac{1}{2} - \\frac{3}{2} = -1$. (Check: $\\theta = 60^\\circ$, $3\\theta = 180^\\circ.)$",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A car moving at 5 $m/s$ accelerates uniformly at 2 $m/s^2$ for 6 s. The distance travelled in this time is",
    "options": [
      "60 m",
      "36 m",
      "72 m",
      "30 m",
      "66 m"
    ],
    "answer": 4,
    "explanation": "$s = ut + ½at^2 = 5 \\times 6 +$ ½ $\\times 2 \\times 36 = 30 + 36 = 66$ m.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A 50 N force acts at $60^\\circ$ to the horizontal and drags a block 4.0 m along a horizontal floor. The work done by the force is",
    "options": [
      "200 J",
      "173 J",
      "100 J",
      "50 J",
      "10 J"
    ],
    "answer": 2,
    "explanation": "$W = Fs \\cos \\theta = 50 \\times 4 \\times \\cos 60^\\circ = 100$ J.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A car rounds a flat circular bend of radius 50 m at 10 $m/s$ without skidding. The minimum coefficient of friction needed is",
    "options": [
      "$0.2$",
      "$0.02$",
      "$0.5$",
      "$0.1$",
      "$2.0$"
    ],
    "answer": 0,
    "explanation": "Friction provides the centripetal force: $\\mu mg = \\frac{mv^2}{r}$, so $\\mu = v^\\frac{2}{rg} =$ 100/(50 $\\times$ $10) = 0.2$.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 0.020 kg bullet moving at 300 $m/s$ embeds in a 1.98 kg block hanging on a light string. The block and bullet then rise through a height of",
    "options": [
      "0.45 m",
      "4.5 m",
      "0.045 m",
      "0.9 m",
      "45 m"
    ],
    "answer": 0,
    "explanation": "Momentum: $v = 0.020 \\times \\frac{300}{2.0} = 3.0 m/s$. Energy: $h = \\frac{v^2}{2g} = \\frac{9}{20} = 0.45$ m.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A lift of mass 500 kg is raised at a constant 2.0 $m/s$. The minimum power needed is",
    "options": [
      "1 kW",
      "10 kW",
      "5 kW",
      "20 kW",
      "100 kW"
    ],
    "answer": 1,
    "explanation": "$P = Fv = mgv = 500 \\times 10 \\times 2 = 10$ 000 W.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A ball is thrown from the ground at 20 $m/s$ at $30^\\circ$ above the horizontal. Ignoring air resistance, the time of flight is",
    "options": [
      "1 s",
      "2 s",
      "4 s",
      "3.5 s",
      "1.7 s"
    ],
    "answer": 1,
    "explanation": "Vertical speed $= 20 \\sin 30^\\circ = 10 m/s$. Time of flight $= 2 \\times \\frac{10}{10} = 2$ s.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 2 kg block on a rough horizontal table $(\\mu =$ 0.2) is joined by a light string over a smooth pulley to a 3 kg mass hanging freely. The acceleration of the system is",
    "options": [
      "$6.0 m/s^2$",
      "$4.0 m/s^2$",
      "$5.0 m/s^2$",
      "$3.0 m/s^2$",
      "$5.2 m/s^2$"
    ],
    "answer": 4,
    "explanation": "Friction $= 0.2 \\times 20 = 4$ N. Net force $= 30 - 4 = 26$ N on a total mass of 5 kg, so $a = 5.2 m/s^2$.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 1 kg mass moving at 6 $m/s$ collides with a stationary 2 kg mass and they stick together. The kinetic energy lost is",
    "options": [
      "12 J",
      "6 J",
      "18 J",
      "24 J",
      "9 J"
    ],
    "answer": 0,
    "explanation": "Common speed $= \\frac{6}{3} = 2 m/s$. KE before $= 18$ J; after $=$ ½ $\\times 3 \\times 4 = 6$ J. $Loss = 12$ J.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M6_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.5 kg bob moves in a horizontal circle on a 1.0 m string, with the string at $60^\\circ$ to the vertical. The tension in the string is",
    "options": [
      "5 N",
      "10 N",
      "8.7 N",
      "2.5 N",
      "20 N"
    ],
    "answer": 1,
    "explanation": "Vertical balance: T $\\cos 60^\\circ = mg$, so $T = \\frac{5}{0.5} = 10$ N.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Easy",
    "question": "A 4 Ω and a 6 Ω resistor are in series across a 20 V supply. The current is",
    "options": [
      "5 A",
      "0.5 A",
      "4 A",
      "10 A",
      "2 A"
    ],
    "answer": 4,
    "explanation": "$I = \\frac{V}{R} = \\frac{20}{10} = 2$ A.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A wire of resistivity $1.0 \\times 10^{-6}$ Ω m, length 2.0 m and cross-sectional area 0.50 $mm^2$ has resistance",
    "options": [
      "1 Ω",
      "4 Ω",
      "16 Ω",
      "0.25 Ω",
      "2 Ω"
    ],
    "answer": 1,
    "explanation": "$R = \\rho \\frac{L}{A} =$ ($1.0 \\times 10^{-6}$ $\\times$ 2.0)/($0.50 \\times 10^{-6}$) $= 4$ Ω.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A sinusoidal alternating current has a peak value of 4.0 A. Its r.m.s. value is",
    "options": [
      "$2\\sqrt{2} A$",
      "4 A",
      "2 A",
      "$4\\sqrt{2} A$",
      "$\\sqrt{2} A$"
    ],
    "answer": 0,
    "explanation": "$I_rms = I_\\frac{0}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$ $A \\approx 2.8$ A.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A converging lens has focal length 20 cm. An object is placed 60 cm from it. The linear magnification is",
    "options": [
      "$2$",
      "$\\frac{1}{3}$",
      "$3$",
      "$\\frac{1}{2}$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "$\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{60} = \\frac{2}{60}$, so $v = 30$ cm. $m = \\frac{v}{u} = \\frac{30}{60} = \\frac{1}{2}$ (real, inverted image).",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A string under a tension of 100 N has mass per unit length 0.010 $kg/m$. The speed of transverse waves on it is",
    "options": [
      "$10 m/s$",
      "$1000 m/s$",
      "$50 m/s$",
      "$100 m/s$",
      "$10 000 m/s$"
    ],
    "answer": 3,
    "explanation": "$v = \\sqrt{T/\\mu } = \\sqrt{100/0.010} = \\sqrt{10}^4 = 100 m/s$.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 6 μF and a 3 μF capacitor are connected in series across a 12 V supply. The potential difference across the 3 μF capacitor is",
    "options": [
      "4 V",
      "6 V",
      "8 V",
      "12 V",
      "2 V"
    ],
    "answer": 2,
    "explanation": "Series capacitance $= (6 \\times$ 3)/(6 $+$ $3) = 2$ μF. $Q = 2 \\times 12 = 24$ μC on each. $V = \\frac{Q}{C} = \\frac{24}{3} = 8$ V.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 6 Ω and a 3 Ω resistor in parallel are connected in series with a 4 Ω resistor across a 12 V supply of negligible internal resistance. The power dissipated in the 4 Ω resistor is",
    "options": [
      "8 W",
      "16 W",
      "4 W",
      "24 W",
      "32 W"
    ],
    "answer": 1,
    "explanation": "6 Ω $\\parallel 3$ Ω $= 2$ Ω. Total $R = 6$ Ω, so $I = 2$ A. $P = I^2R = 4 \\times 4 = 16$ W.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A diffraction grating has 300 lines per mm. It is illuminated at normal incidence with light of wavelength 600 nm. The total number of orders seen on each side of the central maximum is",
    "options": [
      "$3$",
      "$4$",
      "$6$",
      "$5$",
      "$10$"
    ],
    "answer": 3,
    "explanation": "$d = \\frac{1}{300}$ $mm = 3.33$ μm. $n < \\frac{d}{\\lambda} = \\frac{3.33}{0.6} = 5.56$, so orders 1 to 5 are visible.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M6_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "An optical fibre has a core of refractive index 1.5 and a cladding of refractive index 1.4. The sine of the critical angle at the core–cladding boundary is",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{14}{15}$",
      "$\\frac{1}{15}$",
      "$\\frac{3}{5}$",
      "$\\frac{7}{10}$"
    ],
    "answer": 1,
    "explanation": "$\\sin$ $C = n_\\frac{cladding}{n}_core = \\frac{1.4}{1.5} = \\frac{14}{15}$.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q73",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Easy",
    "question": "An engine takes in 500 J of heat and does 150 J of useful work. Its efficiency is",
    "options": [
      "70%",
      "15%",
      "30%",
      "33%",
      "3.3%"
    ],
    "answer": 2,
    "explanation": "Efficiency $= useful \\frac{output}{input} = \\frac{150}{500} = 30%$.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q74",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "0.50 mol of an ideal gas at 400 K occupies 0.010 $m^3$. $(R = 8.3$ J $mol^{-1} K^{-1}.)$ The pressure is approximately",
    "options": [
      "$1.7 \\times 10^4 \\text{Pa}$",
      "$3.3 \\times 10^5 \\text{Pa}$",
      "$8.3 \\times 10^4 \\text{Pa}$",
      "$1.7 \\times 10^6 \\text{Pa}$",
      "$1.7 \\times 10^5 \\text{Pa}$"
    ],
    "answer": 4,
    "explanation": "$p = \\frac{nRT}{V} =$ (0.50 $\\times 8.3 \\times 400)/0.010 =$ $1.66 \\times 10^5$ Pa.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q75",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The orbital speed of a satellite just above the Earth's surface (radius R) is $v_0$. A satellite at a height of 3R above the surface moves at a speed of",
    "options": [
      "$v_\\frac{0}{2}$",
      "$v_\\frac{0}{4}$",
      "$v_\\frac{0}{\\sqrt{2}}$",
      "$2v_0$",
      "$v_\\frac{0}{16}$"
    ],
    "answer": 0,
    "explanation": "Its orbital radius is 4R. $v \\propto \\frac{1}{\\sqrt{r}}$, so $v = v_\\frac{0}{\\sqrt{4}} = v_\\frac{0}{2}$.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q76",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "Point charges of 2.0 μC and 3.0 μC are 0.30 m apart in air. $(k =$ $9 \\times 10^9$ N $m^2 C^{-2}.)$ The force between them is",
    "options": [
      "0.06 N",
      "6 N",
      "0.6 N",
      "0.18 N",
      "1.8 N"
    ],
    "answer": 2,
    "explanation": "$F = kq_1q_\\frac{2}{r^2} =$ $9 \\times 10^9$ $\\times$ $2 \\times 10^{-6}$ $\\times$ $3 \\times 10^{-6}$/0.09 $= \\frac{0.054}{0.09} = 0.6$ N.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q77",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "0.20 kg of water at 80 $^\\circC$ is mixed with 0.30 kg of water at 20 $^\\circC$. Ignoring heat losses, the final temperature is",
    "options": [
      "$50 ^\\circC$",
      "$40 ^\\circC$",
      "$44 ^\\circC$",
      "$55 ^\\circC$",
      "$46 ^\\circC$"
    ],
    "answer": 2,
    "explanation": "0.20(80 $-$ $T) =$ 0.30(T $-$ 20), so $16 -$ 0.2T $=$ 0.3T $- 6$ and $T = \\frac{22}{0.5} = 44 ^\\circC$.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q78",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A radioactive source has an initial activity of 1600 Bq and a half-life of 2.0 hours. Its activity after 6.0 hours is",
    "options": [
      "400 Bq",
      "100 Bq",
      "50 Bq",
      "200 Bq",
      "800 Bq"
    ],
    "answer": 3,
    "explanation": "6 hours is 3 half-lives: $1600 \\to 800 \\to 400 \\to 200$ Bq.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q79",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "Light of wavelength 400 nm falls on a metal of work function 2.0 eV. $(hc = 1240$ eV nm.) The maximum kinetic energy of the emitted electrons is",
    "options": [
      "0.9 eV",
      "2.1 eV",
      "3.1 eV",
      "1.1 eV",
      "5.1 eV"
    ],
    "answer": 3,
    "explanation": "Photon energy $= \\frac{1240}{400} = 3.1$ eV. $E_k(max) = 3.1 - 2.0 = 1.1$ eV.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q80",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "Take $g = 10$ m $s^{-2}$ at the Earth's surface and Earth's radius $R =$ $6.4 \\times 10^6$ m. The minimum kinetic energy needed for a 100 kg satellite to escape the Earth's gravity from the surface is approximately",
    "options": [
      "$6.4 \\times 10^9 J$",
      "$6.4 \\times 10^7 J$",
      "$3.2 \\times 10^9 J$",
      "$1.28 \\times 10^{10} J$",
      "$6.4 \\times 10^8 J$"
    ],
    "answer": 0,
    "explanation": "Escape energy $= \\frac{GMm}{R} = mgR$ (since $GM = gR^2) = 100 \\times 10 \\times$ $6.4 \\times 10^6$ $=$ $6.4 \\times 10^9$ J.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_FI_M6_Q81",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "$A$ +3.0 μC charge is moved from 2.0 m to 1.0 m from a fixed +6.0 μC point charge. $(k =$ $9 \\times 10^9$ N $m^2 C^{-2}.)$ The increase in electric potential energy is",
    "options": [
      "0.162 J",
      "0.054 J",
      "0.027 J",
      "0.243 J",
      "0.081 J"
    ],
    "answer": 4,
    "explanation": "$\\Delta U = kQq(\\frac{1}{r}_2 - \\frac{1}{r}_1) =$ $9 \\times 10^9$ $\\times$ $6 \\times 10^{-6}$ $\\times$ $3 \\times 10^{-6}$ $\\times (1 -$ 0.5) $= 0.162 \\times 0.5 = 0.081$ J.",
    "number": 81
  }
];
