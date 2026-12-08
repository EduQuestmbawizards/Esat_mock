const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M10_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the sum of all real solutions of $2^x + 2^{3-x} = 9$.",
    "options": [
      "$0$",
      "$1$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": 2,
    "explanation": "Let $t = 2^x$: $t + \\frac{8}{t} = 9 \\to t^2 - 9t + 8 = 0 \\to t = 1, 8 \\to x = 0, 3$. Sum $= 3$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The sum of the first n terms of a sequence is $S_n = 3n^2 +$ 2n. The tenth term is",
    "options": [
      "$57$",
      "$61$",
      "$54$",
      "$63$",
      "$59$"
    ],
    "answer": 4,
    "explanation": "$a_{10} = S_{10} - S_9 = 320 - 261 = 59.$",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "When $p(x) = x^3 +$ ax $+ b$ is divided by (x $- 2)$ the remainder is 5, and when divided by (x $+ 1)$ the remainder is −4. Find $p(3)$.",
    "options": [
      "$24$",
      "$27$",
      "$21$",
      "$30$",
      "$18$"
    ],
    "answer": 0,
    "explanation": "$8 + 2a + b = 5 and -1 - a + b = -4 \\to b = a - 3, so 3a = 0: a = 0, b = -3. p(3) = 27 - 3 = 24.$",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "For how many integers n with 1 $\\le n \\le 20$ is $2^n > n^3$?",
    "options": [
      "$11$",
      "$12$",
      "$13$",
      "$10$",
      "$9$"
    ],
    "answer": 1,
    "explanation": "$n = 1$ works; $n = 2$ to 9 fail (e.g. $2^9 = 512 < 729)$; from $n = 10 (1024 > 1000)$ onward all work: 1 $+ 11 = 12$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Given $log_62 = p$, express $log_{12}18$ in terms of p.",
    "options": [
      "$\\frac{1 + p}{2 - p}$",
      "$(2 - p)/p$",
      "$\\frac{2 + p}{1 + p}$",
      "$\\frac{2 - p}{1 + p}$",
      "$2/(1 + p)$"
    ],
    "answer": 3,
    "explanation": "$log_612 = 1 + p; log_618 = 1 + log_63 = 2 - p$. Ratio (2 $- p)/(1 + p)$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Evaluate $\\Sigma (r = 1$ to 20) 1/(r(r $+ 2))$.",
    "options": [
      "$\\frac{325}{231}$",
      "$\\frac{163}{231}$",
      "$\\frac{325}{462}$",
      "$\\frac{7}{12}$",
      "$\\frac{650}{231}$"
    ],
    "answer": 2,
    "explanation": "Telescoping: ½(1 $+$ ½ $- \\frac{1}{21} - \\frac{1}{22}) =$ ½(650/462) $= \\frac{325}{462}$.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the coefficient of $x^3$ in the expansion of (2x $- \\frac{1}{x})^9$.",
    "options": [
      "$-5376$",
      "$5376$",
      "$-2688$",
      "$672$",
      "$-1344$"
    ],
    "answer": 0,
    "explanation": "$k = 3: C(9,3)(2x)^6(-\\frac{1}{x})^3 = 84 \\times 64 \\times (-1) = -5376.$",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The roots of $x^2 -$ 4x $+ 1 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha ^4 + \\beta ^4$.",
    "options": [
      "$196$",
      "$192$",
      "$14$",
      "$210$",
      "$194$"
    ],
    "answer": 4,
    "explanation": "$\\alpha ^2 + \\beta ^2 = 16 - 2 = 14; \\alpha ^4 + \\beta ^4 = 196 - 2 = 194.$",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M10_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "For how many integer values of k is $x^2 -$ 2kx $+ k + 6 > 0$ for every real x?",
    "options": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "Need $4k^2 -$ 4(k $+ 6) < 0 \\to k^2 - k - 6 < 0 \\to$ −2 $< k < 3$. Integers −1, 0, 1, 2: 4.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "How many solutions does sin 2x $=$ cos 3x have in the interval 0 $\\le x < 2\\pi$?",
    "options": [
      "$4$",
      "$5$",
      "$8$",
      "$6$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "sin 2x $= \\sin(\\frac{\\pi}{2} -$ 3x). So $x = \\frac{\\pi}{10} + 2\\pi \\frac{k}{5} (5$ values: $\\frac{\\pi}{10}, \\frac{\\pi}{2}, 9\\pi /10, 13\\pi /10, 17\\pi /10)$ or $x = 3\\pi /2$. Total 6.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A triangle has sides 13, 14 and 15. The length of its shortest altitude is",
    "options": [
      "$\\frac{56}{5}$",
      "$12$",
      "$\\frac{28}{5}$",
      "$15$",
      "$\\frac{84}{13}$"
    ],
    "answer": 0,
    "explanation": "Area 84. Shortest altitude is to the longest side: 2 $\\times \\frac{84}{15} = \\frac{56}{5}$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The circles $x^2 + y^2 = 25$ and $x^2 + y^2 -$ 6x $-$ 8y $= 0$ intersect at two points. The length of their common chord is",
    "options": [
      "$10$",
      "$5$",
      "$5\\sqrt{3}$",
      "$5\\sqrt{2}$",
      "$5\\sqrt{3}/2$"
    ],
    "answer": 2,
    "explanation": "Subtracting gives 6x $+$ 8y $= 25$, at distance 2.5 from the origin. $Half-chord = \\sqrt{25 - 6.25} = 5\\sqrt{3}/2$, chord $= 5\\sqrt{3}$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The acute angle $\\theta$ between the lines 2x $- y = 3$ and $x +$ 3y $= 1$ satisfies tan $\\theta =$",
    "options": [
      "$\\frac{1}{7}$",
      "$\\frac{5}{7}$",
      "$\\frac{3}{5}$",
      "$5$",
      "$7$"
    ],
    "answer": 4,
    "explanation": "$m_1 = 2, m_2 = -\\frac{1}{3}: \\tan \\theta = \\frac{\\frac{7}{3}}{1 - \\frac{2}{3}} = 7.$",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "If tan $x = \\frac{1}{2}$, then sin 2x $+$ cos 2x equals",
    "options": [
      "$1$",
      "$\\frac{7}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{6}{5}$"
    ],
    "answer": 1,
    "explanation": "$\\sin 2x = 2t/(1 + t^2) = \\frac{4}{5}; \\cos 2x = \\frac{1 - t^2}{1 + t^2} = \\frac{3}{5}. Sum \\frac{7}{5}.$",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The exact value of cos $20^\\circ$ cos $40^\\circ$ cos $80^\\circ$ is",
    "options": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{16}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{8}$",
      "$\\frac{\\sqrt{3}}{8}$"
    ],
    "answer": 3,
    "explanation": "Multiply by sin $20^\\circ$: sin $20^\\circ$ cos $20^\\circ$ cos $40^\\circ$ cos $80^\\circ \\to$ sin $160^\\circ/8$ sin $20^\\circ = \\frac{1}{8}$.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A triangle has sides 3, 5 and 7. Its largest angle is",
    "options": [
      "$5\\pi /6$",
      "$\\frac{\\pi}{2}$",
      "$2\\pi /3$",
      "$3\\pi /4$",
      "$5\\pi /4$"
    ],
    "answer": 2,
    "explanation": "$\\cos C = (9 + 25 - 49)/30 = -\\frac{1}{2} \\to 2\\pi /3.$",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A sector of a circle has perimeter 20 cm. The maximum possible area of the sector is",
    "options": [
      "$25 cm^2$",
      "$50 cm^2$",
      "$20 cm^2$",
      "$100 cm^2$",
      "$10 cm^2$"
    ],
    "answer": 0,
    "explanation": "2r $+ r\\theta = 20$; area $= ½r^2\\theta =$ 10r $- r^2$. Maximum at $r = 5: 25 cm^2$.",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M10_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The circle passing through (0, 0), (4, 0) and (0, 6) has radius",
    "options": [
      "$13$",
      "$5$",
      "$2\\sqrt{3}$",
      "$2\\sqrt{13}$",
      "$\\sqrt{13}$"
    ],
    "answer": 4,
    "explanation": "Right angle at the origin, so the hypotenuse (4, 0)–(0, 6) is a diameter: $\\frac{\\sqrt{52}}{2} = \\sqrt{13}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\frac{\\pi}{4}$ of $\\tan^2x$ dx.",
    "options": [
      "$\\frac{\\pi}{4}$",
      "$1 - \\frac{\\pi}{4}$",
      "$\\frac{\\pi}{4} - 1$",
      "$1$",
      "$1 + \\frac{\\pi}{4}$"
    ],
    "answer": 1,
    "explanation": "$\\tan^2x = \\sec^2x - 1: [\\tan x - x]_0^(\\frac{\\pi}{4}) = 1 - \\frac{\\pi}{4}.$",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "For $x > 1$, the minimum value of $(x^2 +$ 1)/(x $- 1)$ is",
    "options": [
      "$4$",
      "$2\\sqrt{2}$",
      "$2 + \\sqrt{2}$",
      "$2 + 2\\sqrt{2}$",
      "$3 + 2\\sqrt{2}$"
    ],
    "answer": 3,
    "explanation": "$(x^2 +$ 1)/(x $- 1) = x + 1 +$ 2/(x $- 1) = (u +$ 2/u) $+ 2$ with $u = x - 1$. Minimum $2\\sqrt{2} + 2$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The region enclosed by $y = \\sqrt{x}$ and $y = \\frac{x}{2}$ has area",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{8}{3}$",
      "$\\frac{4}{3}$",
      "$\\frac{16}{3}$",
      "$\\frac{1}{3}$"
    ],
    "answer": 2,
    "explanation": "Intersect at $x = 0, 4. ∫_0^4(\\sqrt{x} - \\frac{x}{2})dx = \\frac{16}{3} - 4 = \\frac{4}{3}$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Two cards are drawn without replacement from a set of 5 red and 3 blue cards. Given that at least one is red, the probability that both are red is",
    "options": [
      "$\\frac{2}{5}$",
      "$\\frac{5}{14}$",
      "$\\frac{25}{28}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{10}$"
    ],
    "answer": 0,
    "explanation": "$P(RR) =$ (5/8)(4/7) $= \\frac{5}{14}. P( \\ge 1$ red) $= 1 -$ (3/8)(2/7) $= \\frac{25}{28}$. Ratio $= \\frac{2}{5}$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "$P(A) = 0.6, P(B$ | A) $= 0.5$ and $P(B$ | A′) $= 0.25$. Find $P(A$ | B).",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{6}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$"
    ],
    "answer": 4,
    "explanation": "$P(B) = 0.3 + 0.1 = 0.4. P(A | B) = 0.\\frac{3}{0}.4 = \\frac{3}{4}.$",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A rectangle has its base on the $x-axis$ and its two upper vertices on $y = 12 - x^2$, symmetrically about the $y-axis$. The maximum area is",
    "options": [
      "$16$",
      "$32$",
      "$48$",
      "$24$",
      "$64$"
    ],
    "answer": 1,
    "explanation": "Area $=$ 2x(12 $- x^2). dA/dx = 24 - 6x^2 = 0 \\to x = 2$: A $= 4 \\times 8 = 32$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to 1 of $x(1 - x)^5$ dx.",
    "options": [
      "$\\frac{1}{30}$",
      "$\\frac{1}{21}$",
      "$\\frac{1}{56}$",
      "$\\frac{1}{42}$",
      "$\\frac{1}{36}$"
    ],
    "answer": 3,
    "explanation": "$B(2, 6) = 1! 5!/7! = \\frac{1}{42}.$",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A particle has velocity $v = 3t^2 -$ 12t $+ 9 (m s^{-1})$ along a line. The total distance travelled between $t = 0$ and $t = 4$ is",
    "options": [
      "$12 m$",
      "$8 m$",
      "$4 m$",
      "$16 m$",
      "$20 m$"
    ],
    "answer": 0,
    "explanation": "$v =$ 3(t $-$ 1)(t $- 3). s = t^3 - 6t^2 +$ 9t: $s(1) = 4, s(3) = 0, s(4) = 4$. Distance $= 4 + 4 + 4 = 12$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M10_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The normal to $y = x^3$ at the point (2, 8) meets the $x-axis$ at $x =$",
    "options": [
      "$14$",
      "$50$",
      "$98$",
      "$24$",
      "$74$"
    ],
    "answer": 2,
    "explanation": "Gradient 12, normal gradient −1/12: 0 $- 8 =$ −(x $-$ 2)/12 $\\to x = 98$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q1",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\frac{\\pi}{2}$ of x cos x dx.",
    "options": [
      "$\\frac{\\pi}{2}$",
      "$\\frac{\\pi}{2} + 1$",
      "$1 - \\frac{\\pi}{2}$",
      "$\\pi - 1$",
      "$\\frac{\\pi}{2} - 1$"
    ],
    "answer": 4,
    "explanation": "By parts: [x sin $x +$ cos $x]_0^(\\frac{\\pi}{2}) = \\frac{\\pi}{2} - 1$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q2",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from −1 to 1 of $1/(x^2 +$ 2x $+ 5)$ dx.",
    "options": [
      "$\\frac{\\pi}{4}$",
      "$\\frac{\\pi}{16}$",
      "$\\frac{\\pi}{8}$",
      "$\\frac{\\pi}{2}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 2,
    "explanation": "Complete the square: (x $+ 1)^2 + 4$. Integral $=$ ½[arctan((x $+$ 1)/2)] $=$ ½ $\\times \\frac{\\pi}{4} = \\frac{\\pi}{8}$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q3",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate the limit as $x \\to 0$ of $(e^(x^2) -$ cos $x)/x^2$.",
    "options": [
      "$1$",
      "$\\frac{3}{2}$",
      "$\\frac{1}{2}$",
      "$2$",
      "$\\frac{5}{2}$"
    ],
    "answer": 1,
    "explanation": "$e^(x^2) \\approx 1 + x^2$, cos x $\\approx 1 - \\frac{x^2}{2}$: difference $\\approx 3x^\\frac{2}{2}$. Limit 3/2.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q4",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The coefficient of $x^3$ in the Maclaurin expansion of $\\ln\\frac{1 + x}{1 - x}$ is",
    "options": [
      "$\\frac{5}{6}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{3}$",
      "$\\frac{7}{6}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "(x $- \\frac{x^2}{2} + \\frac{x^3}{3})(1 + x + x^2): x^3$ coefficient $= \\frac{1}{3} - \\frac{1}{2} + 1 = \\frac{5}{6}$.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q5",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region under $y =$ sin x between $x = 0$ and $x = \\frac{\\pi}{2}$ is rotated through $2\\pi$ about the $x-axis$. The volume is",
    "options": [
      "$\\pi ^\\frac{2}{2}$",
      "$\\frac{\\pi}{2}$",
      "$\\pi ^\\frac{2}{8}$",
      "$\\pi ^\\frac{2}{4}$",
      "$\\frac{\\pi}{4}$"
    ],
    "answer": 3,
    "explanation": "$V = \\pi ∫_0^(\\frac{\\pi}{2}) \\sin^2x dx = \\pi \\times \\frac{\\pi}{4} = \\pi ^\\frac{2}{4}.$",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q6",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Solve $dy/dx = xy^2$ with $y = 1$ when $x = 0$. The value of y when $x = 1$ is",
    "options": [
      "$1$",
      "$\\frac{3}{2}$",
      "e",
      "$\\frac{1}{2}$",
      "$2$"
    ],
    "answer": 4,
    "explanation": "$∫dy/y^2 = ∫x dx \\to -\\frac{1}{y} = \\frac{x^2}{2} - 1 \\to y = 2/(2 - x^2). y(1) = 2.$",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q7",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 1 to e of $x^2$ ln x dx.",
    "options": [
      "$(2e^3 - 1)/9$",
      "$(2e^3 + 1)/9$",
      "$(e^3 + 1)/9$",
      "$(e^3 - 1)/3$",
      "$2e^\\frac{3}{9}$"
    ],
    "answer": 1,
    "explanation": "$[x^3 \\ln \\frac{x}{3} - \\frac{x^3}{9}]_1^e = (\\frac{e^3}{3} - \\frac{e^3}{9}) + \\frac{1}{9} = (2e^3 + 1)/9.$",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q8",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The maximum value of $f(x) = x^2e^{-x}$ for $x \\ge 0$ is",
    "options": [
      "$\\frac{2}{e^2}$",
      "$\\frac{2}{e}$",
      "$\\frac{4}{e^2}$",
      "$\\frac{4}{e}$",
      "$\\frac{1}{e^2}$"
    ],
    "answer": 2,
    "explanation": "$f′ = e^{-x}(2x - x^2) = 0 \\to x = 2: f = 4e^{-2}.$",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M10_Q9",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The Newton–Raphson method is applied to $f(x) = x^3 -$ 2x $- 5$ with $x_0 = 2$. The value of $x_1$ is",
    "options": [
      "$2.1$",
      "$2.2$",
      "$2.0$",
      "$2.25$",
      "$1.9$"
    ],
    "answer": 0,
    "explanation": "$f(2) = -1, f′(2) = 10: x_1 = 2 + 0.1 = 2.1.$",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q10",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "a $= (2, 1$, −2) and $b = (1$, −4, 8). The cosine of the angle between a and b is",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{1}{3}$",
      "$-\\frac{1}{3}$",
      "$-\\frac{2}{3}$",
      "$-\\frac{1}{9}$"
    ],
    "answer": 3,
    "explanation": "$a \\cdot b = 2 - 4 - 16 = -18; |a| = 3, |b| = 9. \\cos \\theta = -\\frac{18}{27} = -\\frac{2}{3}.$",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q11",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from the point (2, 3, −1) to the plane 2x $-$ 2y $+ z = 5$ is",
    "options": [
      "$3$",
      "$\\frac{5}{3}$",
      "$\\frac{8}{3}$",
      "$\\frac{11}{3}$",
      "$\\frac{8}{9}$"
    ],
    "answer": 2,
    "explanation": "$|4 - 6 - 1 - 5|/3 = \\frac{8}{3}.$",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q12",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The line $r = (2$, −1, 3) $+ t(1, 2$, −1) meets the plane 2x $+ y +$ 3z $= 15$ at the point",
    "options": [
      "$(4, 3, 1)$",
      "$(5, 5, 0)$",
      "$(2, -1, 3)$",
      "$(3, 1, 2)$",
      "$(6, 7, -1)$"
    ],
    "answer": 1,
    "explanation": "$2(2 + t) + (-1 + 2t) + 3(3 - t) = 12 + t = 15 \\to t = 3: (5, 5, 0).$",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q13",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "Find the volume of the parallelepiped with edges a $= (1, 2, 3), b = (0, 1, 4), c = (5, 6, 0)$.",
    "options": [
      "$24$",
      "$10$",
      "$6$",
      "$0$",
      "$1$"
    ],
    "answer": 4,
    "explanation": "$det = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = 1.$",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q14",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from the point (1, 1, 1) to the line $r = t(1, 2, 2)$ is",
    "options": [
      "$\\frac{\\sqrt{2}}{3}$",
      "$\\frac{2}{9}$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\sqrt{2}$",
      "$2\\sqrt{2}/3$"
    ],
    "answer": 0,
    "explanation": "$|P|^2 = 3; projection^2 = \\frac{25}{9}. Distance^2 = \\frac{2}{9} \\to \\frac{\\sqrt{2}}{3}.$",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q15",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The plane through $A(1, 0, 0), B(1, 1, 1)$ and $C(2, 1, 0)$ has equation",
    "options": [
      "$x + y + z = 1$",
      "$x - y - z = 1$",
      "$x + y - z = 1$",
      "$x - y + z = 1$",
      "$-x - y + z = 1$"
    ],
    "answer": 3,
    "explanation": "AB $\\times$ AC $= (0, 1, 1) \\times (1, 1, 0) =$ (−1, 1, −1). Plane $x - y + z = 1$ (check B and C).",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q16",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The planes 2x $- y +$ 2z $= 3$ and $x +$ 2y $-$ 2z $= 5$ meet at an acute angle $\\theta$. Then cos $\\theta =$",
    "options": [
      "$\\frac{2}{9}$",
      "$\\frac{1}{3}$",
      "$\\frac{4}{9}$",
      "$\\frac{2}{3}$",
      "$\\frac{8}{9}$"
    ],
    "answer": 2,
    "explanation": "$n_1 \\cdot n_2 = 2 - 2 - 4 =$ −4; $|n_1||n_2| = 9$. Acute angle: cos $\\theta = \\frac{4}{9}$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q17",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The sphere with centre (1, 2, 3) and radius 3 is cut by the plane $z = 1$. The area of the circle of intersection is",
    "options": [
      "$9\\pi$",
      "$5\\pi$",
      "$4\\pi$",
      "$3\\pi$",
      "$\\sqrt{5}\\pi$"
    ],
    "answer": 1,
    "explanation": "Distance from centre to plane $= 2. Radius^2 = 9 - 4 = 5$. Area $5\\pi$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M10_Q18",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The lines $r = (1, 1, 0) + t(1, 0, 1)$ and $r = (0, 2, k) + s(0, 1, 1)$ intersect. Find k.",
    "options": [
      "$0$",
      "$1$",
      "$-1$",
      "$2$",
      "$-2$"
    ],
    "answer": 0,
    "explanation": "$x: 1 + t = 0 \\to t = -1; y: 1 = 2 + s \\to s = -1; z: t = k + s \\to k = 0.$",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q19",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The roots of $z^3 =$ 8i are plotted in the Argand diagram. The root with a negative imaginary part is",
    "options": [
      "$\\sqrt{3} + i$",
      "$-\\sqrt{3} + i$",
      "$2$",
      "$2i$",
      "$-2i$"
    ],
    "answer": 4,
    "explanation": "$z = 2e^(i(\\frac{\\pi}{6} + 2\\pi \\frac{k}{3})): \\sqrt{3} + i, -\\sqrt{3} + i, -2i.$",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q20",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Find 1/(1 $+ i)^6$.",
    "options": [
      "$-\\frac{i}{8}$",
      "$\\frac{1}{8}$",
      "$-8i$",
      "$\\frac{i}{8}$",
      "$8i$"
    ],
    "answer": 3,
    "explanation": "$(1 + i)^6 = (2i)^3 = -8i. 1/(-8i) = \\frac{i}{8}.$",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q21",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "For $M =$ [[2, 1], [1, 2]], the $top-right$ entry of $M^4$ is",
    "options": [
      "$41$",
      "$39$",
      "$40$",
      "$80$",
      "$82$"
    ],
    "answer": 2,
    "explanation": "Eigenvalues 3 and 1: $M^n = ½\\begin{pmatrix} 3^n + 1 & 3^n - 1 \\\\ 3^n - 1 & 3^n + 1 \\end{pmatrix}$. For $n = 4$: ½(81 $- 1) = 40$.",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q22",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The determinant of [[1, 2, 3], [2, 3, 4], [3, 4, 6]] is",
    "options": [
      "$1$",
      "$-1$",
      "$2$",
      "$0$",
      "$-2$"
    ],
    "answer": 1,
    "explanation": "$1(18 - 16) - 2(12 - 12) + 3(8 - 9) = 2 - 0 - 3 = -1.$",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q23",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "A $=$ [[1, 2], [3, 4]] satisfies $A^2 =$ 5A $+$ 2I. The sum of all four entries of $A^3$ is",
    "options": [
      "$290$",
      "$280$",
      "$300$",
      "$189$",
      "$118$"
    ],
    "answer": 0,
    "explanation": "$A^3 = 27A + 10I = \\begin{pmatrix} 37 & 54 \\\\ 81 & 118 \\end{pmatrix}. Sum = 290.$",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q24",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The matrix [[3, 1], [2, 4]] transforms a triangle of area 6. The area of the image is",
    "options": [
      "$10$",
      "$20$",
      "$30$",
      "$36$",
      "$60$"
    ],
    "answer": 4,
    "explanation": "det $= 12 - 2 = 10$. Area $= 6 \\times 10 = 60$.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q25",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "An eigenvector of [[5, −2], [4, −1]] corresponding to its larger eigenvalue is",
    "options": [
      "$(1, -1)$",
      "$(1, 2)$",
      "$(2, 1)$",
      "$(1, 1)$",
      "$(1, 0)$"
    ],
    "answer": 3,
    "explanation": "Trace 4, det 3 $\\to \\lambda = 1, 3$. For $\\lambda = 3$: 2x $-$ 2y $= 0 \\to (1, 1)$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q26",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Let $\\omega = e^(2\\pi \\frac{i}{5})$. Evaluate |1 $- \\omega |$ · |1 $- \\omega ^2|$ · |1 $- \\omega ^3|$ · |1 $- \\omega ^4|$.",
    "options": [
      "$4$",
      "$6$",
      "$5$",
      "$1$",
      "$24$"
    ],
    "answer": 2,
    "explanation": "The product is $(z^5 -$ 1)/(z $- 1)$ evaluated at $z = 1$, which is 5.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M10_Q27",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Find |1 $+ e^(2\\pi \\frac{i}{3})|$.",
    "options": [
      "$0$",
      "$1$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "$|1 + e^(i\\theta )| = 2|\\cos(\\theta /2)| = 2 \\cos(\\frac{\\pi}{3}) = 1.$",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q1",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 1000 kg car has a constant engine power of 20 kW. The total resistive force is 500 N. At a speed of 10 $m s^{-1}$ its acceleration is",
    "options": [
      "$1.5 m s^{-2}$",
      "$2.0 m s^{-2}$",
      "$4.0 m s^{-2}$",
      "$1.0 m s^{-2}$",
      "$3.0 m s^{-2}$"
    ],
    "answer": 0,
    "explanation": "$F = \\frac{P}{v} = 2000 N. Net = 1500 N, a = 1.5 m s^{-2}.$",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q2",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 3.0 kg block slides from rest down a smooth curved track, falling through 5.0 m, and then moves onto a rough horizontal surface $(\\mu = 0.25)$. The distance it slides on the rough surface before stopping is",
    "options": [
      "$5.0 m$",
      "$12.5 m$",
      "$20 m$",
      "$15 m$",
      "$25 m$"
    ],
    "answer": 2,
    "explanation": "$mgh = \\mu mg d \\to d = h/\\mu = \\frac{5}{0}.25 = 20 m.$",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q3",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A car rounds a frictionless banked curve of radius 40 m at 20 $m s^{-1}$ without any sideways force from friction. The angle of banking is",
    "options": [
      "$20^\\circ$",
      "$30^\\circ$",
      "$60^\\circ$",
      "$53^\\circ$",
      "$45^\\circ$"
    ],
    "answer": 4,
    "explanation": "$\\tan \\theta = v^2/(rg) = \\frac{400}{400} = 1 \\to 45^\\circ.$",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q4",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.50 kg ball strikes a wall perpendicularly at 4.0 $m s^{-1}$ and rebounds at 3.0 $m s^{-1}$. The contact time is 0.020 s. The average force on the ball is",
    "options": [
      "$125 N$",
      "$175 N$",
      "$25 N$",
      "$87.5 N$",
      "$350 N$"
    ],
    "answer": 1,
    "explanation": "$\\Delta p = 0.5 \\times 7 = 3.5 N s; F = 3.\\frac{5}{0}.02 = 175 N.$",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q5",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A simple pendulum has period 2.0 s on Earth (g $= 10 m s^{-2})$. On the Moon (g $= 1.6 m s^{-2})$ its period would be",
    "options": [
      "$0.8 s$",
      "$1.25 s$",
      "$12.5 s$",
      "$5.0 s$",
      "$3.2 s$"
    ],
    "answer": 3,
    "explanation": "$T \\propto \\frac{1}{\\sqrt{g}}: 2 \\times \\sqrt{\\frac{10}{1}.6} = 2 \\times 2.5 = 5.0 s.$",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q6",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A stone is thrown horizontally at 12 $m s^{-1}$ from the top of a 45 m cliff. The speed with which it hits the ground is about",
    "options": [
      "$12 m s^{-1}$",
      "$30 m s^{-1}$",
      "$32 m s^{-1}$",
      "$36 m s^{-1}$",
      "$42 m s^{-1}$"
    ],
    "answer": 2,
    "explanation": "$t = 3 s, v_y = 30 m s^{-1}: v = \\sqrt{144 + 900} \\approx 32 m s^{-1}.$",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q7",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 40 N weight hangs from two light strings that make angles of $30^\\circ$ and $60^\\circ$ with the horizontal ceiling on opposite sides. The tension in the string at $60^\\circ$ to the horizontal is about",
    "options": [
      "$35 N$",
      "$20 N$",
      "$40 N$",
      "$23 N$",
      "$69 N$"
    ],
    "answer": 0,
    "explanation": "$T_1cos30^\\circ = T_2cos60^\\circ \\to T_2 = \\sqrt{3} T_1 (T_1$ is the string at $30^\\circ)$. Vertical: $T_1/2 + (\\sqrt{3T}_1)(\\frac{\\sqrt{3}}{2}) = 2T_1 = 40 \\to T_1 = 20, T_2 = 20\\sqrt{3} \\approx 35$ N.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q8",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 6.0 kg shell at rest explodes into two fragments of mass 2.0 kg and 4.0 kg. The total kinetic energy released is 300 J. The speed of the 2.0 kg fragment is",
    "options": [
      "$7.1 m s^{-1}$",
      "$10 m s^{-1}$",
      "$20 m s^{-1}$",
      "$28 m s^{-1}$",
      "$14 m s^{-1}$"
    ],
    "answer": 4,
    "explanation": "$2v_1 = 4v_2 \\to v_1 = 2v_2. KE: ½(2)(4v_2^2) + ½(4)v_2^2 = 6v_2^2 = 300 \\to v_2^2 = 50, v_1 = \\sqrt{200} \\approx 14 m s^{-1}.$",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M10_Q9",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "(g $= 10 m s^{-2}, R = 6.4 \\times 10^6 m.)$ The increase in gravitational potential energy of a 2.0 kg mass raised from the Earth's surface to a height R above the surface is",
    "options": [
      "$3.2 \\times 10^7 J$",
      "$6.4 \\times 10^7 J$",
      "$1.28 \\times 10^8 J$",
      "$6.4 \\times 10^6 J$",
      "$1.6 \\times 10^7 J$"
    ],
    "answer": 1,
    "explanation": "$\\Delta U = GMm/2R = mgR/2 = 2 \\times 10 \\times 6.4e6/2 = 6.4 \\times 10^7 J.$",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q10",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 6 $k\\Omega$ and a 12 $k\\Omega$ resistor are in series across a 24 V supply (negligible internal resistance). A voltmeter of resistance 12 $k\\Omega$ is connected across the 12 $k\\Omega$ resistor. It reads",
    "options": [
      "$8 V$",
      "$10 V$",
      "$14 V$",
      "$12 V$",
      "$16 V$"
    ],
    "answer": 3,
    "explanation": "12 $k\\Omega$ ∥ 12 $k\\Omega = 6 k\\Omega$; total 12 $k\\Omega$; I $= 2$ mA; $V = 2$ mA $\\times 6 k\\Omega = 12$ V.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q11",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 4.0 $\\mu F$ capacitor charged to 90 V is connected across an uncharged 2.0 $\\mu F$ capacitor. The energy lost is",
    "options": [
      "$2.7 mJ$",
      "$10.8 mJ$",
      "$5.4 mJ$",
      "$16.2 mJ$",
      "$8.1 mJ$"
    ],
    "answer": 2,
    "explanation": "$Q = 360 \\mu C$. Final $V = \\frac{360}{6} = 60$ V. Energy: 16.2 mJ $- 10.8$ mJ $= 5.4$ mJ.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q12",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A coil of 200 turns and area 50 $cm^2$ rotates at 50 Hz in a uniform field of 0.20 T. The peak e.m.f. is",
    "options": [
      "$63 V$",
      "$31 V$",
      "$10 V$",
      "$126 V$",
      "$200 V$"
    ],
    "answer": 0,
    "explanation": "$\\varepsilon _0 = NBA\\omega = 200 \\times 0.20 \\times 5.0 \\times 10^{-3} \\times 314 \\approx 63 V.$",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q13",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 0.40 m wire carries 5.0 A at $30^\\circ$ to a uniform field of 0.20 T. The force on the wire is",
    "options": [
      "$0.10 N$",
      "$0.20 N$",
      "$0.35 N$",
      "$0.40 N$",
      "$0.17 N$"
    ],
    "answer": 1,
    "explanation": "$F = BIL \\sin \\theta = 0.20 \\times 5.0 \\times 0.40 \\times 0.5 = 0.20 N.$",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q14",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A wire of resistance 2.0 $\\Omega$ is stretched uniformly to twice its original length (constant volume and resistivity). Its new resistance is",
    "options": [
      "$2.0 \\Omega$",
      "$4.0 \\Omega$",
      "$6.0 \\Omega$",
      "$16 \\Omega$",
      "$8.0 \\Omega$"
    ],
    "answer": 4,
    "explanation": "L doubles and A halves, so R $\\propto L^2$: ×4 $= 8.0 \\Omega$.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q15",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A diffraction grating has 500 lines per mm. Light of wavelength 550 nm falls on it at normal incidence. The angle of the $second-order$ maximum is",
    "options": [
      "$20^\\circ$",
      "$27^\\circ$",
      "$41^\\circ$",
      "$33^\\circ$",
      "$66^\\circ$"
    ],
    "answer": 3,
    "explanation": "$d = 2.0 \\mu m. \\sin \\theta = 2 \\times 0.\\frac{55}{2}.0 = 0.55 \\to 33^\\circ.$",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q16",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Two identical $in-phase$ sources are 3.0 m apart and emit waves of wavelength 1.0 m. How many points of destructive interference lie on the straight line segment between the sources?",
    "options": [
      "$3$",
      "$4$",
      "$6$",
      "$5$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "Path difference $\\Delta =$ |2x $-$ 3| takes every value from 0 to 3. Destructive at $\\Delta = 0.5, 1.5, 2.5$, each at two positions: 6 points.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q17",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Light is completely $plane-polarised$ on reflection from a glass surface of refractive index 1.73 (in air). The angle of incidence is about",
    "options": [
      "$60^\\circ$",
      "$30^\\circ$",
      "$54^\\circ$",
      "$45^\\circ$",
      "$73^\\circ$"
    ],
    "answer": 0,
    "explanation": "Brewster: tan $\\theta = 1.73 \\to \\theta = 60^\\circ$.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M10_Q18",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A diverging lens has focal length 30 cm. A real object is 15 cm from the lens. The linear magnification is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{2}$",
      "$3$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "$\\frac{1}{v} = -\\frac{1}{30} - \\frac{1}{15} \\to v = -10 cm. m = \\frac{10}{15} = \\frac{2}{3}.$",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q19",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "2.0 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 400 K. (R $= 8.3 J mol^{-1} K^{-1}.)$ The heat supplied is about",
    "options": [
      "$1.7 kJ$",
      "$2.5 kJ$",
      "$3.3 kJ$",
      "$6.6 kJ$",
      "$4.2 kJ$"
    ],
    "answer": 4,
    "explanation": "$Q = nC_p\\Delta T = 2 \\times (\\frac{5}{2})(8.3) \\times 100 = 4150 J.$",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q20",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "50 g of ice at 0 $^\\circC$ is added to 200 g of water at 40 $^\\circC$ in an insulated container. (Specific latent heat of fusion 334 kJ $kg^{-1}; c = 4200 J kg^{-1} K^{-1}.)$ The final temperature is about",
    "options": [
      "$8 ^\\circC$",
      "$12 ^\\circC$",
      "$20 ^\\circC$",
      "$16 ^\\circC$",
      "$24 ^\\circC$"
    ],
    "answer": 3,
    "explanation": "Melting needs 16.7 kJ. 0.2 $\\times 4200 \\times (40 -$ T) $= 16 700 + 0.05 \\times 4200 \\times T \\to$ T $\\approx 16 ^\\circC$.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q21",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A radioactive source has an activity of 8000 Bq after 6.0 hours. Its $half-life$ is 2.0 hours. Its initial activity was",
    "options": [
      "$32 000 Bq$",
      "$16 000 Bq$",
      "$64 000 Bq$",
      "$24 000 Bq$",
      "$48 000 Bq$"
    ],
    "answer": 2,
    "explanation": "6 $h = 3 half-lives$: initial $= 8000 \\times 8 = 64 000$ Bq.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q22",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "(k $= 1.38 \\times 10^{-23} J K^{-1}.)$ The temperature at which the mean translational kinetic energy of a gas molecule is 1.0 $\\times 10^{-20}$ J is about",
    "options": [
      "$480 K$",
      "$320 K$",
      "$970 K$",
      "$240 K$",
      "$720 K$"
    ],
    "answer": 0,
    "explanation": "$T = 2E/3k = 2 \\times 10^{-20}/(3 \\times 1.38 \\times 10^{-23}) \\approx 480 K.$",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q23",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "An electron is accelerated from rest through a potential difference of 2.5 kV. (e $= 1.60 \\times 10^{-19}$ C, $m = 9.11 \\times 10^{-31}$ kg.) Its final speed is about",
    "options": [
      "$1.5 \\times 10^7 m s^{-1}$",
      "$3.0 \\times 10^7 m s^{-1}$",
      "$6.0 \\times 10^7 m s^{-1}$",
      "$9.4 \\times 10^6 m s^{-1}$",
      "$2.1 \\times 10^7 m s^{-1}$"
    ],
    "answer": 1,
    "explanation": "$v = \\sqrt{2eV/m} = \\sqrt{8.0 \\times 10^{-16}/9.11 \\times 10^{-31}} \\approx 3.0 \\times 10^7 m s^{-1}.$",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q24",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "Light of wavelength 400 nm falls on a metal of work function 2.48 eV. (hc $= 1240$ eV nm.) The stopping potential is",
    "options": [
      "$0.31 V$",
      "$1.55 V$",
      "$0.80 V$",
      "$0.62 V$",
      "$3.1 V$"
    ],
    "answer": 3,
    "explanation": "Photon $= \\frac{1240}{400} = 3.10$ eV. Stopping potential $= 3.10 - 2.48 = 0.62$ V.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q25",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "In the fusion $^2H + ^3H \\to ^4He + n$ the masses are $^2H 2.0141 u, ^3H 3.0160 u, ^4He 4.0026 u$ and n 1.0087 u. (1 $u = 931.5$ MeV.) The energy released is about",
    "options": [
      "$3.5 MeV$",
      "$28.4 MeV$",
      "$5.0 MeV$",
      "$11.2 MeV$",
      "$17.5 MeV$"
    ],
    "answer": 4,
    "explanation": "$\\Delta m = 5.0301 - 5.0113 = 0.0188 u \\to 17.5 MeV.$",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q26",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A 2.0 kW heater supplies energy only to boil 0.50 kg of water already at 100 $^\\circC$. (Specific latent heat of vaporisation $= 2.26 \\times 10^6 J kg^{-1}.)$ The time taken is",
    "options": [
      "$113 s$",
      "$1130 s$",
      "$565 s$",
      "$282 s$",
      "$226 s$"
    ],
    "answer": 2,
    "explanation": "$E = 0.5 \\times 2.26 \\times 10^6 = 1.13 \\times 10^6 J. t = 1.13 \\times 10^\\frac{6}{2000} = 565 s.$",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M10_Q27",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A tiny oil drop of mass 1.28 $\\times 10^{-15}$ kg is held stationary between horizontal plates 5.0 cm apart with 400 V across them. The charge on the drop is how many multiples of e (1.60 $\\times 10^{-19}$ C)? (g $= 10 m s^{-2}.)$",
    "options": [
      "$10$",
      "$5$",
      "$20$",
      "$8$",
      "$12$"
    ],
    "answer": 0,
    "explanation": "$E = \\frac{400}{0}.05 = 8000 V m^{-1}. q = mg/E = 1.28 \\times 10^{-14}/8000 = 1.6 \\times 10^{-18} C = 10e.$",
    "number": 81
  }
];
