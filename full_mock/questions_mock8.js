const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M8_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the product of all solutions of $\\log_2x +$ logₓ2 $= \\frac{5}{2}$.",
    "options": [
      "$8$",
      "$4\\sqrt{2}$",
      "$4$",
      "$2\\sqrt{2}$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "Let $t = \\log_2x$: $t + \\frac{1}{t} = \\frac{5}{2} \\to t = 2$ or $\\frac{1}{2} \\to x = 4$ or $\\sqrt{2}$. Product $= 4\\sqrt{2}$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The remainder when $x^{101}$ is divided by $x^2 - 3x + 2$ is",
    "options": [
      "$(2^{101} - 1)x + (2 - 2^{101})$",
      "$(2^{100} - 1)x + (2 - 2^{100})$",
      "$2^{101}x - 2^{101}$",
      "$(2^{101} - 2)x + 1$",
      "$2x - 1$"
    ],
    "answer": 0,
    "explanation": "Remainder $ax + b$. $p(1) = 1 =$ $a + b$; $p(2) = 2^{101} = 2a + b \\to$ $a = 2^{101} - 1$, $b = 2 - 2^{101}$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Evaluate the sum $S = \\Sigma$ $(n = 1$ to ∞) $\\frac{n^2}{2}^n$.",
    "options": [
      "$4$",
      "$3$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": 2,
    "explanation": "$\\Sigma n^2x^n =$ $x(1 +$ x)/(1 $- x)^3$. At $x = \\frac{1}{2}$: 0.5 $\\times \\frac{1.5}{0.125} = 6$.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "How many integers $x$ satisfy $|x - 3| + |x + 2| \\le 9$?",
    "options": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": 3,
    "explanation": "For $-2 \\le x \\le 3$ the sum is 5. For $x > 3$: $2x - 1 \\le 9 \\to x \\le 5$. For $x < -2$: $1 - 2x \\le 9 \\to x \\ge -4$. Integers $-4$ to $5 = 10$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "How many ordered pairs (x, y) of positive integers satisfy $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{12}$?",
    "options": [
      "$12$",
      "$13$",
      "$14$",
      "$16$",
      "$15$"
    ],
    "answer": 4,
    "explanation": "$(x -$ 12)(y $-$ $12) = 144$ with both factors positive (negative pairs are impossible). 144 has 15 divisors $\\to 15$ ordered pairs.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the coefficient of $x^4$ in the expansion of $(1 + x + x^2)^6$.",
    "options": [
      "$60$",
      "$90$",
      "$75$",
      "$120$",
      "$105$"
    ],
    "answer": 1,
    "explanation": "Cases: (four $x$, two 1s) 15; (two $x$, one $x^2$, three 1s) 60; (two $x^2$, four 1s) 15. Total 90.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "A function satisfies $f(x) + 2f(\\frac{1}{x}) = 3x$ for all $x \\ne 0$. Find f(2).",
    "options": [
      "$-1$",
      "$1$",
      "$2$",
      "$-2$",
      "$\\frac{3}{2}$"
    ],
    "answer": 0,
    "explanation": "$f(2) +$ 2f(½) $= 6$ and f(½) $+$ 2f(2) $= \\frac{3}{2}$. Eliminate f(½): $-3f(2) = 3 \\to$ $f(2) = -1$.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The roots of $x^3 - 3x^2 + 5x - 2 = 0$ are $\\alpha$, $\\beta$, $\\gamma$. Find $\\alpha ^3 + \\beta ^3 + \\gamma ^3$.",
    "options": [
      "$12$",
      "$-3$",
      "$27$",
      "$-12$",
      "$-27$"
    ],
    "answer": 3,
    "explanation": "$e_1 = 3$, $e_2 = 5$, $e_3 = 2$. $\\Sigma \\alpha ^3 = e_1^3 - 3e_1e_2 + 3e_3 = 27 - 45 + 6 = -12$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M8_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The complete set of real $x$ satisfying $x^2 - 5x + 6 < |x - 2|$ is",
    "options": [
      "$x < 4$",
      "$1 < x < 4$",
      "$2 < x < 4$",
      "$2 < x < 3$",
      "$3 < x < 4$"
    ],
    "answer": 2,
    "explanation": "For $x > 2$: $(x -$ $2)(x -$ $3) < x - 2 \\to x < 4$, so $2 < x < 4$. For $x < 2$: $(x - 2)^2 < 0$, impossible. $x = 2$ gives $0 < 0$, false.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "Find the sum of all solutions of $\\cos 3x = \\cos 2x$ in the interval $0 \\le x < 2\\pi$.",
    "options": [
      "$2\\pi$",
      "$3\\pi$",
      "$\\frac{18\\pi}{5}$",
      "$5\\pi$",
      "$4\\pi$"
    ],
    "answer": 4,
    "explanation": "$3x = 2x + 2\\pi k \\to x = 0$. $3x = -2x + 2\\pi k \\to x = 2\\pi \\frac{k}{5}$. Solutions: 0, $\\frac{2\\pi}{5}$, $\\frac{4\\pi}{5}$, $\\frac{6\\pi}{5}$, $\\frac{8\\pi}{5}$. $Sum = \\frac{20\\pi}{5} = 4\\pi$.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A triangle has sides 7, 8 and 9. The ratio (circumradius) : (inradius) is",
    "options": [
      "7 : 5",
      "21 : 10",
      "3 : 2",
      "9 : 5",
      "63 : 50"
    ],
    "answer": 1,
    "explanation": "$s = 12$, $area = \\sqrt{12 \\cdot 5 \\cdot 4 \\cdot 3} = 12\\sqrt{5}$. $r = A/s = \\sqrt{5}$, $R = \\frac{abc}{4A} = \\frac{504}{48\\sqrt{5}}$. $\\frac{R}{r} = \\frac{21}{10}$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The length of the tangent from the point (8, 6) to the circle $x^2 + y^2 - 4x + 2y - 20 = 0$ is",
    "options": [
      "$2\\sqrt{10}$",
      "$4\\sqrt{5}$",
      "$6$",
      "$2\\sqrt{15}$",
      "$60$"
    ],
    "answer": 3,
    "explanation": "Centre (2, $-1)$, power of the point $= 64 + 36 - 32 + 12 - 20 = 60$, so tangent length $= \\sqrt{60} = 2\\sqrt{15}$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The line $2x - y + c = 0$ is tangent to the circle $(x - 1)^2 + (y + 2)^2 = 5$. The sum of the two possible values of $c$ is",
    "options": [
      "$-8$",
      "$-10$",
      "$1$",
      "$8$",
      "$10$"
    ],
    "answer": 0,
    "explanation": "Centre (1, $-2)$, $r = \\sqrt{5}$. $|2 + 2 + c|/\\sqrt{5} = \\sqrt{5} \\to |c + 4| = 5 \\to c = 1$ or $-9$. $Sum = -8$.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "If $\\sin x + \\cos x = \\frac{1}{2}$, then $\\sin^3x + \\cos^3x$ equals",
    "options": [
      "$\\frac{9}{16}$",
      "$\\frac{7}{8}$",
      "$\\frac{11}{16}$",
      "$\\frac{5}{8}$",
      "$\\frac{13}{16}$"
    ],
    "answer": 2,
    "explanation": "$s = \\frac{1}{2}$: $1 + 2sc = \\frac{1}{4} \\to sc = -\\frac{3}{8}$. $s^3 + c^3 = (s + c)^3 -$ 3sc(s $+$ $c) = \\frac{1}{8} + \\frac{9}{16} = \\frac{11}{16}$.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The exact value of $\\cos 36^\\circ - \\cos 72^\\circ$ is",
    "options": [
      "$\\sqrt{5}/4$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{4}$",
      "$\\sqrt{3}/2$",
      "$\\frac{1}{2}$"
    ],
    "answer": 4,
    "explanation": "$\\cos 36^\\circ = \\frac{1 + \\sqrt{5}}{4}$ and $\\cos 72^\\circ = \\frac{\\sqrt{5} - 1}{4}$. Difference $= \\frac{1}{2}$.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A chord of a circle of radius 6 cm has length 6 cm. The area of the minor segment cut off by the chord is",
    "options": [
      "$3\\pi - 9\\sqrt{3}/2$",
      "$6\\pi - 9\\sqrt{3}$",
      "$6\\pi - 9\\sqrt{3}/2$",
      "$12\\pi - 18\\sqrt{3}$",
      "$9\\pi - 9\\sqrt{3}$"
    ],
    "answer": 1,
    "explanation": "Chord $= radius \\to central$ angle $\\pi /3$. Segment $= ½r^2(\\theta - \\sin \\theta ) = 18(\\pi /3 - \\sqrt{3}/2) = 6\\pi - 9\\sqrt{3}$.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M8_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "In triangle ABC, $a = 7$, $b = 10$ and angle $A = 30^\\circ$. There are two possible triangles. The sum of the two possible values of $c$ is",
    "options": [
      "$10$",
      "$5\\sqrt{3}$",
      "$4\\sqrt{6}$",
      "$10\\sqrt{3}$",
      "$10\\sqrt{6}$"
    ],
    "answer": 3,
    "explanation": "$c = b \\cos$ $A \\pm \\sqrt{a^2 - b^2 \\sin^2A} = 5\\sqrt{3} \\pm \\sqrt{24} = 5\\sqrt{3} \\pm 2\\sqrt{6}$. $Sum = 10\\sqrt{3}$.",
    "number": 17
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q18",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{\\pi /2} \\sin \\frac{x}{\\sin x + \\cos x} \\, dx$.",
    "options": [
      "$\\pi /2$",
      "$\\pi /3$",
      "$\\pi /4$",
      "$1$",
      "$\\pi /8$"
    ],
    "answer": 2,
    "explanation": "$I =$ ∫ sin/(sin $+$ cos); by symmetry $(x \\frac{\\to \\pi}{2} -$ x) $I =$ ∫ cos/(sin $+$ cos). $2I = \\pi /2$, so $I = \\pi /4$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A closed cylinder has volume $54\\pi cm^3$. Its minimum possible total surface area is",
    "options": [
      "$54\\pi \\text{cm}^2$",
      "$36\\pi \\text{cm}^2$",
      "$27\\pi \\text{cm}^2$",
      "$72\\pi \\text{cm}^2$",
      "$18\\pi \\text{cm}^2$"
    ],
    "answer": 0,
    "explanation": "$h = \\frac{54}{r^2}$. $S = 2\\pi r^2 + \\frac{108\\pi}{r}$. $S' = 0 \\to r = 3$, $h = 6$. $S = 18\\pi + 36\\pi = 54\\pi$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The curves $y =$ $x(4 -$ x) and $y = x$ enclose a region of area",
    "options": [
      "$9$",
      "$\\frac{9}{2}$",
      "$\\frac{27}{2}$",
      "$\\frac{27}{4}$",
      "$3$"
    ],
    "answer": 1,
    "explanation": "Intersect at $x = 0$ and 3. $\\int _0^3(3x - x^2)\\, dx$ $= \\frac{27}{2} - 9 = \\frac{9}{2}$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "For how many integer values of $k$ does $x^3 - 12x + k = 0$ have three distinct real roots?",
    "options": [
      "$30$",
      "$32$",
      "$33$",
      "$15$",
      "$31$"
    ],
    "answer": 4,
    "explanation": "Local max at $x = -2$ is $16 + k$; local min at $x = 2$ is $k - 16$. Need $k - 16 < 0 < k + 16 \\to -16 < k < 16$: 31 integers.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A fair six-sided die is rolled four times. The probability that the product of the four scores is divisible by 4 is",
    "options": [
      "$\\frac{11}{48}$",
      "$\\frac{25}{36}$",
      "$\\frac{37}{48}$",
      "$\\frac{5}{6}$",
      "$\\frac{7}{9}$"
    ],
    "answer": 2,
    "explanation": "P(not divisible by 4): all odd $3^4 = 81$, or exactly one of {2, 6} with three odd: $4 \\cdot 2 \\cdot 27 = 216$. $\\frac{297}{1296} = \\frac{11}{48}$. Answer $1 - \\frac{11}{48} = \\frac{37}{48}$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A fair coin is tossed 5 times. Given that at least one head occurs, the probability of at least two heads is",
    "options": [
      "$\\frac{13}{16}$",
      "$\\frac{31}{32}$",
      "$\\frac{25}{31}$",
      "$\\frac{26}{31}$",
      "$\\frac{15}{31}$"
    ],
    "answer": 3,
    "explanation": "$P( \\ge 2$ heads) $= 1 - \\frac{6}{32} = \\frac{26}{32}$. $P( \\ge$ $1) = \\frac{31}{32}$. Ratio $= \\frac{26}{31}$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A 10 m ladder rests against a vertical wall. Its foot slides away from the wall at 0.5 m $s^{-1}$. When the foot is 6 m from the wall, the top of the ladder is sliding down at",
    "options": [
      "$\\frac{3}{8} m s^{-1}$",
      "$\\frac{4}{3} m s^{-1}$",
      "$\\frac{3}{4} m s^{-1}$",
      "$\\frac{1}{3} m s^{-1}$",
      "$\\frac{8}{3} m s^{-1}$"
    ],
    "answer": 0,
    "explanation": "$x^2 + y^2 = 100$, $y = 8$. $x \\cdot \\, \\frac{dx}{\\}, dt = -y \\cdot \\, \\frac{dy}{\\}, dt \\to$ 6(0.5) $= -8 \\cdot \\, \\frac{dy}{\\}, dt \\to \\, \\frac{dy}{\\}, dt = -\\frac{3}{8}$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{1}^{5} \\frac{x}{\\sqrt{x} - 1} \\, dx$.",
    "options": [
      "$\\frac{16}{3}$",
      "$\\frac{28}{3}$",
      "$8$",
      "$\\frac{20}{3}$",
      "$\\frac{32}{3}$"
    ],
    "answer": 1,
    "explanation": "$u = x - 1$: $\\int _0^4\\frac{u + 1}{\\sqrt{u}}$ $du = [2u^{3/2}/3 + 2u^{1/2}]_0^4 = \\frac{16}{3} + 4 = \\frac{28}{3}$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A curve has $\\, \\frac{dy}{\\}, dx = 3x^2 - 6x$ and passes through (1, 0). Its local minimum value is",
    "options": [
      "$-4$",
      "$0$",
      "$-1$",
      "$2$",
      "$-2$"
    ],
    "answer": 4,
    "explanation": "$y = x^3 - 3x^2 + C$, $C = 2$. Minimum at $x = 2$: $8 - 12 + 2 = -2$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M8_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The curve $y = ax^2 + bx$ has a stationary point at (2, 8). The area enclosed between the curve and the x-axis is",
    "options": [
      "$\\frac{32}{3}$",
      "$16$",
      "$\\frac{64}{3}$",
      "$\\frac{128}{3}$",
      "$32$"
    ],
    "answer": 2,
    "explanation": "$y' = 2ax + b = 0$ at $x = 2 \\to b = -4a$. $4a + 2b = 8 \\to$ $a = -2$, $b = 8$. $Area =$ $\\int _0^4(-2x^2 + 8x)\\, dx$ $= \\frac{64}{3}$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x^2e^x \\, dx$.",
    "options": [
      "$e$",
      "$e - 1$",
      "$1$",
      "$e - 2$",
      "$2$"
    ],
    "answer": 3,
    "explanation": "By parts twice: $[e^x(x^2 - 2x + 2)]_0^1 = e - 2$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{\\pi /2} e^x \\cos x \\, dx$.",
    "options": [
      "$\\frac{e^{\\pi /2} - 1}{2}$",
      "$\\frac{e^{\\pi /2} + 1}{2}$",
      "$e^{\\pi /2} - 1$",
      "$e^{\\pi /2}/2$",
      "$\\frac{1 - e^{\\pi /2}}{2}$"
    ],
    "answer": 0,
    "explanation": "$\\int e^x \\cos x \\, dx$ $= e^x\\frac{\\sin x + \\cos x}{2}$. From 0 to $\\pi /2$: $\\frac{e^{\\pi /2} - 1}{2}$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Find $\\, \\frac{dy}{\\}, dx$ at the point (1, 2) on the curve $x^2 + xy + y^2 = 7$.",
    "options": [
      "$\\frac{4}{5}$",
      "$\\frac{2}{5}$",
      "$-\\frac{4}{5}$",
      "$-\\frac{5}{4}$",
      "$-\\frac{2}{5}$"
    ],
    "answer": 2,
    "explanation": "$2x + y + xy' + 2yy' = 0 \\to 4 + 5y' = 0 \\to y' = -\\frac{4}{5}$.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The coefficient of $x^4$ in the Maclaurin expansion of $e^x \\cos x$ is",
    "options": [
      "$\\frac{1}{6}$",
      "$-\\frac{1}{6}$",
      "$\\frac{1}{24}$",
      "$-\\frac{1}{24}$",
      "$\\frac{1}{3}$"
    ],
    "answer": 1,
    "explanation": "Coefficient $= \\frac{1}{24} - \\frac{1}{4} + \\frac{1}{24} = -\\frac{1}{6}$. (Check: $Re(1 + i)^\\frac{4}{24} = -\\frac{4}{24}.)$",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate the limit as $x \\to 0$ of (sin $x - x \\cos x)/x^3$.",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{12}$",
      "$1$",
      "$\\frac{1}{3}$"
    ],
    "answer": 4,
    "explanation": "$\\sin x - x \\cos x = x^3(-\\frac{1}{6} + \\frac{1}{2}) +$ … $= \\frac{x^3}{3}$. Limit $\\frac{1}{3}$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x/((x + 1)(x + 2)) \\, dx$.",
    "options": [
      "$\\ln(\\frac{9}{8})$",
      "$\\ln(\\frac{3}{2})$",
      "$\\ln$ 2",
      "$\\ln(\\frac{9}{4})$",
      "$\\ln(\\frac{8}{9})$"
    ],
    "answer": 0,
    "explanation": "Partial fractions: $-1/(x +$ $1) +$ 2/(x $+$ 2). Integral $= 2 \\ln$ $3 - 3 \\ln$ $2 = \\ln(\\frac{9}{8})$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region between $y = x$ and $y = x^2$ is rotated through $2\\pi$ about the x-axis. The volume generated is",
    "options": [
      "$\\pi /6$",
      "$\\pi /30$",
      "$\\frac{2\\pi}{3}$",
      "$\\frac{2\\pi}{15}$",
      "$\\pi /15$"
    ],
    "answer": 3,
    "explanation": "$V =$ π$\\int _0^1(x^2 - x^4)\\, dx$ $= \\pi (\\frac{1}{3} - \\frac{1}{5}) = \\frac{2\\pi}{15}$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Solve $\\, \\frac{dy}{\\}, dx + 2y = e^{-2x}$ with $y = 3$ when $x = 0$. The value of $y$ when $x = 1$ is",
    "options": [
      "$4e^{-1}$",
      "$4e^{-2}$",
      "$3e^{-2}$",
      "$4e^2$",
      "$3e^{-1}$"
    ],
    "answer": 1,
    "explanation": "Integrating factor $e^{2x}$: $(ye^{2x})' = 1 \\to y = (x + 3)e^{-2x}$. $y(1) = 4e^{-2}$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M8_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "A curve has $x = t^2$, $y = t^3 - 3t$. Find $\\frac{d^2y}{\\}, dx^2$ at $t = 2$.",
    "options": [
      "$\\frac{3}{16}$",
      "$\\frac{3}{8}$",
      "$\\frac{15}{32}$",
      "$\\frac{5}{16}$",
      "$\\frac{15}{16}$"
    ],
    "answer": 2,
    "explanation": "$\\, \\frac{dy}{\\}, dx = \\frac{3t^2 - 3}{2t} = (\\frac{3}{2})(t - \\frac{1}{t})$. $\\frac{d^2y}{\\}, dx^2 = (\\frac{3}{2})\\frac{1 + \\frac{1}{t^2}}{2t} = \\frac{15}{32}$ at $t = 2$.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "Line $L_1$: $r = (1$, 0, $0) +$ s(1, 1, 0). Line $L_2$: $r = (0$, 0, $2) +$ t(0, 1, 1). The shortest distance between $L_1$ and $L_2$ is",
    "options": [
      "$\\frac{1}{3}$",
      "$1$",
      "$\\sqrt{3}$",
      "$\\frac{1}{\\sqrt{2}}$",
      "$\\sqrt{3}/3$"
    ],
    "answer": 4,
    "explanation": "$d_1 \\times d_2 = (1$, $-1$, 1). Connecting vector $(-1$, 0, 2): $dot = 1$. Distance $= \\frac{1}{\\sqrt{3}}$.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The sine of the angle between the line with direction (1, 2, 2) and the plane $2x + 3y + 6z = 5$ is",
    "options": [
      "$\\frac{20}{21}$",
      "$\\frac{6}{7}$",
      "$\\frac{1}{21}$",
      "$\\frac{17}{21}$",
      "$\\frac{20}{7}$"
    ],
    "answer": 0,
    "explanation": "$\\sin \\theta = |d \\cdot n|/(|d||n|) =$ 20/(3 $\\times$ $7) = \\frac{20}{21}$.",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The reflection of the point (1, 2, 3) in the plane $x + y + z = 3$ is",
    "options": [
      "(0, 1, 2)",
      "(2, 3, 4)",
      "(1, 2, 3)",
      "$(-1$, 0, 1)",
      "$(-2$, $-1$, 0)"
    ],
    "answer": 3,
    "explanation": "Foot of perpendicular: $t = -1 \\to (0$, 1, 2). Image $=$ 2(0, 1, $2) - (1$, 2, $3) = (-1$, 0, 1).",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The triangle with vertices A(1, 0, 2), B(2, 1, 0), C(0, 3, 1) has area",
    "options": [
      "$5\\sqrt{2}$",
      "$5\\sqrt{2}/2$",
      "$\\frac{5}{2}$",
      "$5\\sqrt{3}/2$",
      "$\\frac{25}{2}$"
    ],
    "answer": 1,
    "explanation": "$AB \\times AC = (5$, 3, 4), magnitude $\\sqrt{50}$. $Area = 5\\sqrt{2}/2$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The plane through (1, 0, 0), (0, 2, 0) and (0, 0, 3) is at what distance from the origin?",
    "options": [
      "$6$",
      "$\\frac{7}{6}$",
      "$\\frac{6}{7}$",
      "$\\frac{1}{7}$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "$x + \\frac{y}{2} + \\frac{z}{3} = 1 \\to 6x + 3y + 2z = 6$. Distance $= \\frac{6}{7}$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "|a| = 3, |b| = 4 and the angle between a and b is 60°. Then |2a − b| equals",
    "options": [
      "$2\\sqrt{13}$",
      "$4\\sqrt{3}$",
      "$6$",
      "$2\\sqrt{10}$",
      "$2\\sqrt{7}$"
    ],
    "answer": 4,
    "explanation": "$a \\cdot b = 6$. $|2a - b|^2 = 36 + 16 - 24 = 28 \\to 2\\sqrt{7}$.",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The lines $r = (1$, 2, $3) +$ t(1, $k$, 2) and $r = (0$, 1, $2) +$ s(2, 1, 1) intersect. Find $k$.",
    "options": [
      "$2$",
      "$1$",
      "$3$",
      "$4$",
      "$-2$"
    ],
    "answer": 0,
    "explanation": "From $x$ and $z$: $t = -\\frac{1}{3}$, $s = \\frac{1}{3}$. $y$: $2 - \\frac{k}{3} = \\frac{4}{3} \\to k = 2$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The sphere $x^2 + y^2 + z^2 - 4x + 6y - 2z - 11 = 0$ is touched by the plane $x + 2y + 2z = k$ for two values of $k$. Their sum is",
    "options": [
      "$-17$",
      "$13$",
      "$30$",
      "$-4$",
      "$4$"
    ],
    "answer": 3,
    "explanation": "Centre (2, $-3$, 1), $r = 5$. $|-2 - k|/3 = 5 \\to k = 13$ or $-17$. $Sum = -4$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M8_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The plane containing the origin and the line $r = (1$, 1, $1) +$ t(1, 2, 3) has equation",
    "options": [
      "$x + 2y + z = 0$",
      "$x - 2y + z = 0$",
      "$x + y + z = 3$",
      "$2x - y + z = 1$",
      "$x - 2y - z = 0$"
    ],
    "answer": 1,
    "explanation": "Normal $= (1$, 1, $1) \\times (1$, 2, $3) = (1$, $-2$, 1). Plane $x - 2y + z = 0$.",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "If $|z - 3 - 4i| = 5$, the greatest value of $|z + 1|$ is",
    "options": [
      "$5$",
      "$9$",
      "$5 + 4\\sqrt{2}$",
      "$10$",
      "$4\\sqrt{2}$"
    ],
    "answer": 2,
    "explanation": "Centre (3, 4) radius 5. Distance to $(-1$, $0) = 4\\sqrt{2}$. $Max = 5 + 4\\sqrt{2}$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The four roots of $z^4 = -16$ are plotted in the Argand diagram. The area of the quadrilateral they form is",
    "options": [
      "$8$",
      "$4$",
      "$16$",
      "$4\\sqrt{2}$",
      "$8\\sqrt{2}$"
    ],
    "answer": 0,
    "explanation": "Roots $2e^{i(\\pi /4 + \\frac{k\\pi}{2}})$ form a square of diagonal 4: $area = \\frac{4^2}{2} = 8$.",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The real part of $(\\sqrt{3} + i)^{10}$ is",
    "options": [
      "$1024$",
      "$-512$",
      "$256$",
      "$1024\\sqrt{3}$",
      "$512$"
    ],
    "answer": 4,
    "explanation": "$(\\sqrt{3} +$ $i) = 2e^{i\\pi /6}$. Power 10: 1024 $\\cos(\\frac{5\\pi}{3}) = 512$.",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Let $B =$ $\\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$. The top-left entry of $B^5$ is",
    "options": [
      "$31$",
      "$93$",
      "$95$",
      "$63$",
      "$64$"
    ],
    "answer": 3,
    "explanation": "Characteristic equation $\\lambda ^2 - 3\\lambda + 2 = 0$. $B^5 = 31B - 30I$, top-left $= 93 - 30 = 63$.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The determinant of $\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 4 \\\\ 1 & 4 & 16 \\end{pmatrix}$ is",
    "options": [
      "$8$",
      "$6$",
      "$12$",
      "$3$",
      "$24$"
    ],
    "answer": 1,
    "explanation": "Vandermonde: $(2 -$ $1)(4 -$ $1)(4 -$ $2) = 6$.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The system $x + 2y + z = 4$, $2x + y + 3z = 5$, $3x + 3y + kz = m$ has infinitely many solutions when",
    "options": [
      "$k = 3, m = 9$",
      "$k = 4, m = 8$",
      "$k = 4, m = 9$",
      "$k = 3, m = 8$",
      "$k = 5, m = 9$"
    ],
    "answer": 2,
    "explanation": "Row $1 + Row$ $2 = 3x + 3y + 4z = 9$. So $k = 4$, $m = 9$ gives dependent equations.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The matrix $A =$ $\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 1 \\\\ 0 & 1 & 3 \\end{pmatrix}$ has eigenvalues $\\lambda _1$, $\\lambda _2$, $\\lambda _3$. Find $\\lambda _1^2 + \\lambda _2^2 + \\lambda _3^2$.",
    "options": [
      "$24$",
      "$20$",
      "$22$",
      "$16$",
      "$36$"
    ],
    "answer": 0,
    "explanation": "Eigenvalues 2, 2, 4. Squares: $4 + 4 + 16 = 24$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "A rotation of $90^\\circ$ anticlockwise about the origin is followed by the stretch $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$. The image of (1, 1) is",
    "options": [
      "(2, 3)",
      "(3, $-2)$",
      "$(-2$, $-3)$",
      "$(-3$, 2)",
      "$(-2$, 3)"
    ],
    "answer": 4,
    "explanation": "Combined matrix $=$ $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ $=$ $\\begin{pmatrix} 0 & -2 \\\\ 3 & 0 \\end{pmatrix}$. (1, $1) \\to (-2$, 3).",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M8_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "If $z + \\frac{1}{z} = 1$, then $z^{100} + \\frac{1}{z}^{100}$ equals",
    "options": [
      "$1$",
      "$-2$",
      "$2$",
      "$-1$",
      "$0$"
    ],
    "answer": 3,
    "explanation": "$z = e^{ \\pm \\frac{i\\pi}{3}}$. $z^{100}$: angle $\\frac{100\\pi}{3}$ ≡ $\\frac{4\\pi}{3}$. $2\\cos(\\frac{4\\pi}{3}) = -1$.",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A ball is thrown at 20 m $s^{-1}$ at $30^\\circ$ above the horizontal from the top of a 40 m cliff. Ignoring air resistance, the horizontal distance from the foot of the cliff at which it lands is about",
    "options": [
      "56 m",
      "69 m",
      "80 m",
      "40 m",
      "35 m"
    ],
    "answer": 1,
    "explanation": "$-40 = 10t - 5t^2 \\to t = 4$ s. Range $= 20\\cos30^\\circ \\times 4 = 69$ m.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A block is projected up a rough $30^\\circ$ incline at 6.0 m $s^{-1}$. The coefficient of friction is $\\mu = 0.2\\sqrt{3}$. Taking $g = 10$ m $s^{-2}$, the distance it travels up the slope before stopping is",
    "options": [
      "1.5 m",
      "1.8 m",
      "3.6 m",
      "2.25 m",
      "4.5 m"
    ],
    "answer": 3,
    "explanation": "$a = g(\\sin30^\\circ + \\mu \\cos30^\\circ) =$ 10(0.5 $+$ 0.3) $= 8$ m $s^{-2}$. $d = \\frac{36}{16} = 2.25$ m.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A mass on a string of length 0.80 m moves in a vertical circle. The minimum speed it must have at the bottom to just complete the circle with the string taut is",
    "options": [
      "$6.3 m s^{-1}$",
      "$4.0 m s^{-1}$",
      "$8.9 m s^{-1}$",
      "$5.0 m s^{-1}$",
      "$2.8 m s^{-1}$"
    ],
    "answer": 0,
    "explanation": "$v^2 = 5gL = 40 \\to v = 6.3$ m $s^{-1}$.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 2.0 kg mass moving at 6.0 m $s^{-1}$ collides head-on and elastically with a stationary 4.0 kg mass. The kinetic energy gained by the 4.0 kg mass is",
    "options": [
      "36 J",
      "24 J",
      "32 J",
      "16 J",
      "18 J"
    ],
    "answer": 2,
    "explanation": "$v_2 = 2m_\\frac{1u}{m_1 + m_2} = 4$ m $s^{-1}$. $KE =$ ½ $\\times 4 \\times 16 = 32$ J.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "Two light springs of force constants 100 N $m^{-1}$ and 300 N $m^{-1}$ are joined end to end (in series). A 3.0 kg mass attached to the combination oscillates with period",
    "options": [
      "0.63 s",
      "3.1 s",
      "2.5 s",
      "0.31 s",
      "1.3 s"
    ],
    "answer": 4,
    "explanation": "$k = 100 \\times \\frac{300}{400} = 75$ N $m^{-1}$. $T = 2\\pi \\sqrt{3/75} = 1.26$ s.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A rocket of mass 800 kg expels exhaust gas at 2000 m $s^{-1}$ relative to the rocket at a rate of 5.0 kg $s^{-1}$. Taking $g = 10$ m $s^{-2}$ and ignoring the mass lost, its initial upward acceleration is",
    "options": [
      "$2.0 m s^{-2}$",
      "$2.5 m s^{-2}$",
      "$3.0 m s^{-2}$",
      "$1.25 m s^{-2}$",
      "$5.0 m s^{-2}$"
    ],
    "answer": 1,
    "explanation": "Thrust $= 5 \\times 2000 = 10$ 000 N. $Net = 10$ $000 - 8000 = 2000$ $N \\to$ $a = 2.5$ m $s^{-2}$.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A uniform plank of length 6.0 m and mass 30 kg rests on two supports, each 1.0 m from an end. A 60 kg person stands 0.50 m from the right-hand end. The force on the right-hand support is",
    "options": [
      "825 N",
      "900 N",
      "750 N",
      "600 N",
      "75 N"
    ],
    "answer": 0,
    "explanation": "Moments about left support $(x =$ 1): plank $300 \\times 2 = 600$; person $600 \\times 4.5 = 2700$; $R \\times 4 = 3300 \\to R = 825$ N.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.20 kg ball dropped from 5.0 m rebounds to 3.2 m. Taking $g = 10$ m $s^{-2}$ and ignoring air resistance, the impulse on the ball from the floor is",
    "options": [
      "1.8 N s",
      "0.72 N s",
      "2.0 N s",
      "3.6 N s",
      "7.2 N s"
    ],
    "answer": 3,
    "explanation": "$v$ before $= 10$ m $s^{-1}$ down, after $= 8$ m $s^{-1}$ up. $\\Delta p = 0.2 \\times 18 = 3.6$ N s.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M8_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 1000 kg satellite is moved from a circular orbit of radius $R$ (just above the surface) to one of radius 2R. Take $g = 10$ m $s^{-2}$ at the surface and $R =$ $6.4 \\times 10^6$ m. The increase in its total energy is",
    "options": [
      "$3.2 \\times 10^{10} J$",
      "$6.4 \\times 10^9 J$",
      "$1.6 \\times 10^{10} J$",
      "$4.8 \\times 10^{10} J$",
      "$8.0 \\times 10^9 J$"
    ],
    "answer": 2,
    "explanation": "$E = -\\frac{GMm}{2r}$, so $\\Delta E = \\frac{GMm}{4R} = \\frac{mgR}{4} =$ $1.6 \\times 10^{10}$ J.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A cell of e.m.f. 12 V and internal resistance 1.0 Ω is connected to a 5.0 Ω and a 20 Ω resistor in parallel. The power dissipated in the 20 Ω resistor is",
    "options": [
      "18 W",
      "9.6 W",
      "2.4 W",
      "7.2 W",
      "4.6 W"
    ],
    "answer": 4,
    "explanation": "$5 \\parallel 20 = 4$ Ω, total 5 Ω, $I = 2.4$ A, terminal $pd = 9.6$ V. $P = 9.6^\\frac{2}{20} = 4.6$ W.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 200 μF capacitor discharges through a 50 kΩ resistor. The time taken for the stored energy to fall to one quarter of its initial value is",
    "options": [
      "3.5 s",
      "6.9 s",
      "10 s",
      "13.9 s",
      "2.0 s"
    ],
    "answer": 1,
    "explanation": "Energy $\\propto V^2$, so V halves: $t = RC$ $\\ln2 = 10 \\times 0.693 = 6.9$ s.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "An electron moves at $2.0 \\times 10^6$ m $s^{-1}$ perpendicular to a uniform magnetic field of 0.50 mT. $(m =$ $9.11 \\times 10^{-31}$ kg, $e =$ $1.60 \\times 10^{-19}$ C.) The radius of its circular path is",
    "options": [
      "2.3 cm",
      "4.6 cm",
      "1.1 cm",
      "23 cm",
      "0.23 cm"
    ],
    "answer": 0,
    "explanation": "$r = \\frac{mv}{eB} = 9.11e-31 \\times \\frac{2e6}{1.6e-19 \\times 5e-4} = 2.3$ cm.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "100 kW is transmitted through a cable of total resistance 5.0 Ω at 2.0 kV. The percentage of power lost in the cable is",
    "options": [
      "0.5%",
      "6.25%",
      "25%",
      "12.5%",
      "50%"
    ],
    "answer": 3,
    "explanation": "$I = 100 \\frac{000}{2000} = 50$ A. $Loss = 50^2 \\times 5 = 12.5$ $kW = 12.5%$.",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "In a double-slit experiment in air, light of wavelength 600 nm and slits 0.30 mm apart give fringes on a screen 2.0 m away. The whole apparatus is then immersed in a liquid of refractive index 1.5. The new fringe spacing is",
    "options": [
      "4.0 mm",
      "6.0 mm",
      "2.7 mm",
      "1.8 mm",
      "3.0 mm"
    ],
    "answer": 2,
    "explanation": "Fringe spacing in $air = \\lambda \\frac{D}{d} = 4.0$ mm. In liquid $\\lambda$ is divided by 1.5 $\\to 2.7$ mm.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A pipe closed at one end has length 0.85 m. The speed of sound is 340 m $s^{-1}$. The frequency of its second overtone is",
    "options": [
      "300 Hz",
      "500 Hz",
      "400 Hz",
      "700 Hz",
      "200 Hz"
    ],
    "answer": 1,
    "explanation": "$f_1 = \\frac{v}{4L} = 100$ Hz. Odd harmonics only: 100, 300, 500. Second overtone $= 500$ Hz.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Light passes from glass $(n =$ 1.50) into water $(n =$ 1.33). The critical angle is closest to",
    "options": [
      "$41^\\circ$",
      "$48^\\circ$",
      "$53^\\circ$",
      "$75^\\circ$",
      "$62^\\circ$"
    ],
    "answer": 4,
    "explanation": "$\\sin$ $C = \\frac{1.33}{1.50} = 0.887 \\to C \\approx 62^\\circ$.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A source emitting 500 Hz moves towards a stationary observer at 20 m $s^{-1}$. The speed of sound is 340 m $s^{-1}$. The frequency heard is",
    "options": [
      "531 Hz",
      "500 Hz",
      "472 Hz",
      "560 Hz",
      "1000 Hz"
    ],
    "answer": 0,
    "explanation": "$f' = 500 \\times \\frac{340}{320} = 531$ Hz.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M8_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A rod of length 0.50 m slides at 4.0 m $s^{-1}$ perpendicular to a field of 0.20 T along rails joined to a total resistance of 0.80 Ω. The force needed to keep it moving at constant speed is",
    "options": [
      "0.40 N",
      "0.10 N",
      "0.05 N",
      "0.20 N",
      "0.025 N"
    ],
    "answer": 2,
    "explanation": "ε $= BLv = 0.4$ V, $I = 0.5$ A, $F = BIL = 0.2 \\times 0.5 \\times 0.5 = 0.05$ N.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q73",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "1.0 mol of an ideal gas at 300 K is compressed isothermally to half its volume. $(R = 8.3$ J $mol^{-1} K^{-1}.)$ The work done on the gas is about",
    "options": [
      "0.58 kJ",
      "1.2 kJ",
      "3.5 kJ",
      "1.7 kJ",
      "2.5 kJ"
    ],
    "answer": 3,
    "explanation": "$W = nRT$ $\\ln2 = 8.3 \\times 300 \\times 0.693 \\approx 1.7$ kJ.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q74",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "The ratio (r.m.s. speed of helium, $M =$ 4) : (r.m.s. speed of oxygen, $M =$ 32) at the same temperature is",
    "options": [
      "$8$",
      "$2\\sqrt{2}$",
      "$\\frac{1}{2\\sqrt{2}}$",
      "$4$",
      "$\\sqrt{2}$"
    ],
    "answer": 1,
    "explanation": "$c \\propto \\frac{1}{\\sqrt{M}}$, so ratio $= \\sqrt{32/4} = \\sqrt{8} = 2\\sqrt{2}$.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q75",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A 0.50 kg metal block (specific heat capacity 400 J $kg^{-1} K^{-1})$ at 200 $^\\circC$ is dropped into 1.0 kg of water at 20 $^\\circC$. (c for water $= 4200$ J $kg^{-1} K^{-1}.)$ The final temperature is about",
    "options": [
      "$22 ^\\circC$",
      "$25 ^\\circC$",
      "$30 ^\\circC$",
      "$36 ^\\circC$",
      "$28 ^\\circC$"
    ],
    "answer": 4,
    "explanation": "200(200 $-$ $T) =$ 4200(T $-$ $20) \\to T = 124 \\frac{000}{4400} = 28 ^\\circC$.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q76",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A radioactive sample has $N_0$ nuclei and a half-life of 10 s. The fraction of $N_0$ that decays between $t = 10$ s and $t = 30$ s is",
    "options": [
      "$\\frac{3}{8}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
      "$\\frac{1}{8}$"
    ],
    "answer": 0,
    "explanation": "At 10 s: $N_\\frac{0}{2}$. At 30 s: $N_\\frac{0}{8}$. Decayed $= \\frac{1}{2} - \\frac{1}{8} = \\frac{3}{8}$.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q77",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "The Moon has surface gravity 1.6 m $s^{-2}$ and radius $1.7 \\times 10^6$ m. Its escape speed is about",
    "options": [
      "$1.6 \\text{km} s^{-1}$",
      "$4.6 \\text{km} s^{-1}$",
      "$2.3 \\text{km} s^{-1}$",
      "$3.3 \\text{km} s^{-1}$",
      "$5.4 \\text{km} s^{-1}$"
    ],
    "answer": 2,
    "explanation": "$v = \\sqrt{2gR} = √(2 \\times 1.6 \\times$ 1.7e6) $= 2.3$ km $s^{-1}$.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q78",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "Planet $X$ orbits a star at $\\frac{9}{4}$ times the orbital radius of planet $Y$. The ratio (period of X) : (period of Y) is",
    "options": [
      "9 : 4",
      "3 : 2",
      "81 : 16",
      "27 : 8",
      "8 : 27"
    ],
    "answer": 3,
    "explanation": "$T^2 \\propto r^3 \\to T \\propto r^{3/2}$. Ratio $= (\\frac{9}{4})^{3/2} = \\frac{27}{8}$.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q79",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "Charges +4.0 μC and +1.0 μC are 0.60 m apart. The point on the line joining them where the net electric field is zero is how far from the 4.0 μC charge?",
    "options": [
      "0.2 m",
      "0.4 m",
      "0.3 m",
      "0.5 m",
      "0.35 m"
    ],
    "answer": 1,
    "explanation": "$k \\cdot \\frac{4}{x^2} = k \\cdot \\frac{1}{0.6 - x}^2 \\to$ (0.6 $- x)/x = \\frac{1}{2} \\to x = 0.4$ m.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q80",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A 5.0 μF capacitor is charged to 100 V and isolated. The plate separation is then doubled. The increase in stored energy is",
    "options": [
      "50 mJ",
      "12.5 mJ",
      "100 mJ",
      "75 mJ",
      "25 mJ"
    ],
    "answer": 4,
    "explanation": "$U_1 = ½CV^2 = 0.025$ J. $Q$ fixed, C halves: $U_2 = \\frac{Q^2}{2C}' = 0.050$ J. Increase 25 mJ.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_PH_M8_Q81",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "The nuclear mass of $^4_2He$ is 4.0015 u. (Proton mass 1.0073 u, neutron mass 1.0087 u, 1 $u = 931.5$ MeV.) The binding energy per nucleon is about",
    "options": [
      "7.1 MeV",
      "6.8 MeV",
      "28 MeV",
      "3.6 MeV",
      "8.0 MeV"
    ],
    "answer": 0,
    "explanation": "Mass of constituents $=$ 2(1.0073 $+$ 1.0087) $= 4.0320$ u. Defect $= 0.0305$ $u = 28.4$ MeV. Per nucleon $= 7.1$ MeV.",
    "number": 81
  }
];
