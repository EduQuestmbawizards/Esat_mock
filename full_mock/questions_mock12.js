const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M12_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Find the sum of all real solutions of $|x^2 -$ 4| $=$ 3x.",
    "options": [
      "$5$",
      "$3$",
      "$4$",
      "$1$",
      "$-5$"
    ],
    "answer": 0,
    "explanation": "Need $x \\ge 0. x^2 - 4 =$ 3x $\\to x = 4$ (or −1, rejected). 4 $- x^2 =$ 3x $\\to x = 1$ (or −4, rejected). Sum $= 5$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Evaluate $\\Sigma (n = 1$ to $\\infty ) n(n + 1)/4^n$.",
    "options": [
      "$\\frac{16}{9}$",
      "$\\frac{4}{3}$",
      "$\\frac{8}{3}$",
      "$\\frac{32}{27}$",
      "$\\frac{3}{2}$"
    ],
    "answer": 3,
    "explanation": "$\\Sigma n(n + 1)x^n =$ 2x/(1 $- x)^3$. At $x = \\frac{1}{4}$: (1/2)/(27/64) $= \\frac{32}{27}$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The remainder when $x^{50}$ is divided by (x $+ 1)^2$ is",
    "options": [
      "$-50x + 49$",
      "$-50x - 49$",
      "$50x + 49$",
      "$-49x - 50$",
      "$-x - 1$"
    ],
    "answer": 1,
    "explanation": "p(−1) $= 1 =$ −a $+ b; p'(-1) = 50 \\times (-1)^{49} =$ −50 $= a$. So a $=$ −50, $b =$ −49.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "How many ordered triples (x, y, z) of positive integers satisfy $x + y + z = 12$ with each of x, y, z at most 6?",
    "options": [
      "$55$",
      "$30$",
      "$20$",
      "$15$",
      "$25$"
    ],
    "answer": 4,
    "explanation": "Positive solutions: $C(11, 2) = 55$. Exclude a variable $\\ge 7: 3 \\times C(5, 2) = 30. 55 - 30 = 25$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "If $2^a = 3^b = 6^c (a, b, c \\ne 0)$, then c equals",
    "options": [
      "$a + b$",
      "$ab/(a - b)$",
      "$ab/(a + b)$",
      "(a $+ b)/ab$",
      "1/(ab)"
    ],
    "answer": 2,
    "explanation": "With $2^a = 3^b = 6^c =$ K: 1/a $+$ 1/b $=$ 1/c, so $c = ab/(a + b)$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The roots of $x^2 -$ 3x $+ 1 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha ^5 + \\beta ^5$.",
    "options": [
      "$123$",
      "$81$",
      "$105$",
      "$141$",
      "$147$"
    ],
    "answer": 0,
    "explanation": "$S_n = 3S_{n-1} - S_{n-2}: S_1 = 3, S_2 = 7, S_3 = 18, S_4 = 47, S_5 = 123.$",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "How many integers x satisfy $(x^2 - 9)/(x^2 -$ 4x $+ 3) < 0$?",
    "options": [
      "$1$",
      "$2$",
      "$4$",
      "$3$",
      "$5$"
    ],
    "answer": 3,
    "explanation": "Simplifies to (x $+$ 3)/(x $- 1) < 0$ for $x \\ne 1, 3$: −3 $< x < 1$. Integers −2, −1, 0: 3.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "A sequence has $u_1 = 4$ and $u_{n+1} = 3u_n - 2$. Find $u_1 + u_2 +$ … $+ u_6$.",
    "options": [
      "$1092$",
      "$1086$",
      "$1098$",
      "$1104$",
      "$1100$"
    ],
    "answer": 2,
    "explanation": "$u_n = 3^n + 1$. Sum $= (3 + 9 + 27 + 81 + 243 + 729) + 6 = 1098$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M12_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The roots of $x^2 +$ 4x $+ k = 0$ differ by 6. Find k.",
    "options": [
      "$5$",
      "$-5$",
      "$-7$",
      "$7$",
      "$-3$"
    ],
    "answer": 1,
    "explanation": "$(\\alpha - \\beta )^2 = 16 - 4k = 36 \\to k = -5.$",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "How many solutions does tan 2x $= 3$ tan x have in the interval 0 $\\le x < 2\\pi$ (where both sides are defined)?",
    "options": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": 4,
    "explanation": "2t/(1 $- t^2) =$ 3t $\\to t = 0 (x = 0, \\pi )$ or $t^2 = \\frac{1}{3} (x = \\frac{\\pi}{6}, 5\\pi /6, 7\\pi /6, 11\\pi /6)$. Six solutions.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A triangle has sides 5, 5 and 6. The distance between its circumcentre and incentre is",
    "options": [
      "$\\frac{5}{8}$",
      "$\\frac{3}{8}$",
      "$\\frac{1}{2}$",
      "$\\frac{25}{64}$",
      "$\\frac{7}{8}$"
    ],
    "answer": 0,
    "explanation": "Area 12, $s = 8, r = \\frac{3}{2}, R = \\frac{150}{48} = 25/8. d^2 = R(R -$ 2r) $= \\frac{25}{8} \\times \\frac{1}{8} \\to d = \\frac{5}{8}$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "Two tangents are drawn from the point (0, 10) to the circle $x^2 + y^2 = 25$. The angle between the tangents is",
    "options": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$",
      "$120^\\circ$"
    ],
    "answer": 2,
    "explanation": "$\\sin(\\theta /2) = \\frac{5}{10} \\to \\theta /2 = 30^\\circ$, so $\\theta = 60^\\circ$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "A point P moves so that PA $=$ 2PB, where A $= (0, 0)$ and $B = (3, 0)$. The locus of P is a circle of radius",
    "options": [
      "$1$",
      "$3$",
      "$4$",
      "$2$",
      "$6$"
    ],
    "answer": 3,
    "explanation": "$x^2 + y^2 =$ 4[(x $- 3)^2 + y^2] \\to x^2 + y^2 -$ 8x $+ 12 = 0$: centre (4, 0), radius 2.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The maximum value of $3cos^2x + 4$ sin x is",
    "options": [
      "$4$",
      "$\\frac{13}{3}$",
      "$5$",
      "$3$",
      "$7$"
    ],
    "answer": 1,
    "explanation": "3 $- 3s^2 +$ 4s with $s =$ sin x: maximum at $s = \\frac{2}{3}: 3 - \\frac{4}{3} + \\frac{8}{3} = \\frac{13}{3}$.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The exact value of tan $15^\\circ +$ cot $15^\\circ$ is",
    "options": [
      "$2$",
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$8$",
      "$4$"
    ],
    "answer": 4,
    "explanation": "tan $15^\\circ = 2 - \\sqrt{3}$, cot $15^\\circ = 2 + \\sqrt{3}$. Sum 4.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "In triangle ABC, AB $= 7$, AC $= 9$ and angle A $= 60^\\circ$. The length of the median from A to BC is",
    "options": [
      "$7$",
      "$\\sqrt{193}$",
      "$\\frac{\\sqrt{193}}{2}$",
      "$\\frac{\\sqrt{67}}{2}$",
      "$\\sqrt{67}$"
    ],
    "answer": 2,
    "explanation": "$a^2 = 49 + 81 - 63 = 67. m^2 = (2 \\times 81 + 2 \\times 49 - 67)/4 = 193/4.$",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "In triangle ABC, angle A $= 60^\\circ, b = 8$ and $c = 5$. Then sin B equals",
    "options": [
      "$4\\sqrt{3}/7$",
      "$3\\sqrt{3}/7$",
      "$\\frac{8}{7}$",
      "$\\frac{4}{7}$",
      "$\\frac{\\sqrt{3}}{2}$"
    ],
    "answer": 0,
    "explanation": "$a^2 = 64 + 25 - 40 = 49, a = 7. \\sin B = 8 \\sin 60^\\circ/7 = 4\\sqrt{3}/7.$",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_TRIGONOMETRY_M12_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trigonometry",
    "difficulty": "Hard",
    "question": "The quadrilateral with vertices (0, 0), (4, 0), (5, 3) and (1, 4) has area",
    "options": [
      "$12$",
      "$13$",
      "$15$",
      "$\\frac{29}{2}$",
      "$14$"
    ],
    "answer": 3,
    "explanation": "Shoelace: $\\frac{1}{2}|0 + 12 + 17 +$ 0| $= \\frac{29}{2}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\frac{\\pi}{6}$ of sin 3x cos x dx.",
    "options": [
      "$\\frac{3}{16}$",
      "$\\frac{5}{16}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{8}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "$\\frac{1}{2}∫(\\sin 4x + \\sin 2x)dx = \\frac{1}{2}[-\\cos 4x/4 - \\cos 2x/2] = 5/16.$",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "A wire of length 24 m is cut into two pieces. One is bent into a square and the other into a circle. The minimum possible total area is",
    "options": [
      "$\\frac{144}{\\pi}$",
      "$72/(4 + \\pi )$",
      "$576/(4 + \\pi )$",
      "$36$",
      "$144/(4 + \\pi )$"
    ],
    "answer": 4,
    "explanation": "Side $\\frac{a}{4}$, circle radius $\\frac{b}{2}\\pi$: A $= \\frac{a^2}{16} + \\frac{b^2}{4}\\pi$. Minimum of $x^2/\\alpha + y^2/\\beta$ with $x + y =$ L is $L^2/(\\alpha + \\beta ) =$ 576/(16 $+ 4\\pi ) =$ 144/(4 $+ \\pi )$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The line $y = 6 - x$ and the curve $y = x^2$ enclose a region of area",
    "options": [
      "$\\frac{125}{6}$",
      "$\\frac{125}{3}$",
      "$\\frac{64}{3}$",
      "$\\frac{25}{2}$",
      "$\\frac{27}{2}$"
    ],
    "answer": 0,
    "explanation": "$x^2 + x - 6 = 0 \\to x =$ −3, 2. Area $= (5)^\\frac{3}{6} = \\frac{125}{6}$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Bag A has 3 red and 2 blue balls; bag B has 1 red and 4 blue. A fair die is rolled: on 1 or 2 a ball is drawn from A, otherwise from B. Given that the ball is red, the probability it came from A is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{4}$"
    ],
    "answer": 2,
    "explanation": "$P(R) = (\\frac{1}{3})(\\frac{3}{5}) + (\\frac{2}{3})(\\frac{1}{5}) = 1/3. P(A | R) = \\frac{\\frac{1}{5}}{\\frac{1}{3}} = 3/5.$",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "X is binomial with $n = 8$ and $p = 1/2. P(X \\ge 6)$ equals",
    "options": [
      "$\\frac{7}{128}$",
      "$\\frac{29}{256}$",
      "$\\frac{1}{4}$",
      "$\\frac{37}{256}$",
      "$\\frac{5}{32}$"
    ],
    "answer": 3,
    "explanation": "$(28 + 8 + 1)/256 = 37/256.$",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The surface area of a sphere increases at $8\\pi cm^2 s^{-1}$. When $r = 2$ cm, the volume is increasing at",
    "options": [
      "$4\\pi cm^3 s^{-1}$",
      "$8\\pi cm^3 s^{-1}$",
      "$16\\pi cm^3 s^{-1}$",
      "$32\\pi /3 cm^3 s^{-1}$",
      "$2\\pi cm^3 s^{-1}$"
    ],
    "answer": 1,
    "explanation": "$dS/dt = 8\\pi r dr/dt \\to dr/dt = 1/2. dV/dt = 4\\pi r^2 dr/dt = 16\\pi \\times \\frac{1}{2} = 8\\pi$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to 1 of $\\frac{x^2}{\\sqrt{1 - x^2}}$ dx.",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{\\pi}{2}$",
      "$1$",
      "$\\frac{\\pi}{8}$",
      "$\\frac{\\pi}{4}$"
    ],
    "answer": 4,
    "explanation": "$x = \\sin \\theta : ∫_0^(\\frac{\\pi}{2}) \\sin^2\\theta d\\theta = \\pi /4.$",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "For $f(x) = x^3 - 3x^2 -$ 9x $+ 5$, the local maximum value minus the local minimum value is",
    "options": [
      "$32$",
      "$22$",
      "$10$",
      "$16$",
      "$64$"
    ],
    "answer": 0,
    "explanation": "$f' =$ 3(x $-$ 3)(x $+ 1)$. f(−1) $= 10$ (max); $f(3) =$ −22 (min). Difference 32.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_PROBABILITY_M12_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Probability",
    "difficulty": "Hard",
    "question": "The trapezium rule with 3 equal strips is used to estimate ∫ from 0 to 3 of $2^x$ dx. The estimate is",
    "options": [
      "$9.5$",
      "$11.0$",
      "$10.5$",
      "$7$",
      "$12$"
    ],
    "answer": 2,
    "explanation": "$h = 1: \\frac{1}{2}(1 + 8) + 2 + 4 = 10.5.$",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q1",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\frac{\\pi}{2}$ of (sin x cos $x)/(1 + \\sin^2x)$ dx.",
    "options": [
      "$\\ln 2$",
      "$\\frac{1}{2} \\ln 2$",
      "$\\frac{1}{4} \\ln 2$",
      "$\\frac{1}{2}$",
      "$2 \\ln 2$"
    ],
    "answer": 1,
    "explanation": "$u = \\sin^2x: \\frac{1}{2}∫_0^1 du/(1 + u) = \\frac{1}{2} \\ln 2.$",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q2",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\infty$ of $x^2e^{-x}$ dx.",
    "options": [
      "$1$",
      "$\\frac{1}{2}$",
      "$6$",
      "$2$",
      "$4$"
    ],
    "answer": 3,
    "explanation": "$\\Gamma (3) = 2! = 2.$",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q3",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The coefficient of $x^4$ in the Maclaurin expansion of sec x is",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{24}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{6}$",
      "$\\frac{5}{24}$"
    ],
    "answer": 4,
    "explanation": "$\\sec x = 1 + \\frac{x^2}{2} + 5x^\\frac{4}{24} + …$",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q4",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "$y'' - 3y' +$ 2y $= 0$ with $y(0) = 1$ and $y'(0) = 0$. Find $y(\\ln 2)$.",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$-1$",
      "$4$"
    ],
    "answer": 0,
    "explanation": "$y = Ae^x + Be^{2x}$ with A $+ B = 1$, A $+$ 2B $= 0 \\to$ A $= 2, B =$ −1. $y(\\ln 2) = 4 - 4 = 0$.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q5",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 2 to 3 of $1/(x^2 - 1)$ dx.",
    "options": [
      "$\\ln(\\frac{3}{2})$",
      "$\\frac{1}{2} \\ln 2$",
      "$\\frac{1}{2} \\ln(\\frac{3}{2})$",
      "$\\frac{1}{4} \\ln(\\frac{3}{2})$",
      "$\\ln 3$"
    ],
    "answer": 2,
    "explanation": "$∫ = \\frac{1}{2} \\ln(\\frac{x - 1}{x + 1}): \\frac{1}{2}[\\ln(\\frac{1}{2}) - \\ln(\\frac{1}{3})] = \\frac{1}{2} \\ln(\\frac{3}{2}).$",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q6",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region between $y = x(2 - x)$ and the $x-axis$ is rotated through $2\\pi$ about the $y-axis$. The volume is",
    "options": [
      "$4\\pi /3$",
      "$16\\pi /3$",
      "$2\\pi /3$",
      "$8\\pi /3$",
      "$8\\pi$"
    ],
    "answer": 3,
    "explanation": "Shells: $V = 2\\pi ∫_0^2x \\cdot x(2 - x)dx = 2\\pi (\\frac{16}{3} - 4) = 8\\pi /3$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q7",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Find $d/dx (x^x)$ at $x = 2$.",
    "options": [
      "$4 \\ln 2$",
      "$4(1 + \\ln 2)$",
      "$2(1 + \\ln 2)$",
      "$4 + \\ln 2$",
      "$4$"
    ],
    "answer": 1,
    "explanation": "$(x^x)' = x^x(1 + \\ln x) = 4(1 + \\ln 2).$",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q8",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate the limit as $x \\to \\infty$ of $x(\\sqrt{x^2 + 1} - x)$.",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "no limit",
      "$\\frac{1}{2}$"
    ],
    "answer": 4,
    "explanation": "$x(\\sqrt{x^2 + 1} - x) = x/(\\sqrt{x^2 + 1} + x) \\to 1/2.$",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_CALCULUS_M12_Q9",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate the limit as $x \\to 0$ of $(\\ln(1 + x) - x + \\frac{x^2}{2})/x^3$.",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{1}{6}$",
      "$1$",
      "$0$"
    ],
    "answer": 0,
    "explanation": "$\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} -$ …, so the limit is 1/3.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q10",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "Line $L_1: r = s(1, 2, 0)$. Line $L_2: r = (0, 0, 3) + t(1, 0, 1)$. The shortest distance between them is",
    "options": [
      "$1$",
      "$3$",
      "$2$",
      "$6$",
      "$\\frac{2}{3}$"
    ],
    "answer": 2,
    "explanation": "$d_1 \\times d_2 = (2$, −1, −2), magnitude 3. Connecting vector (0, 0, 3): |dot| $= 6$, distance 2.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q11",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance between the parallel planes 2x $-$ 2y $+ z = 3$ and 2x $-$ 2y $+ z = 12$ is",
    "options": [
      "$1$",
      "$9$",
      "$4$",
      "$\\frac{3}{2}$",
      "$3$"
    ],
    "answer": 4,
    "explanation": "$|12 - 3|/\\sqrt{4 + 4 + 1} = 3.$",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q12",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The planes $x + y + z = 6$, 2x $- y + z = 3$ and $x +$ 2y $- z = 2$ meet at a single point (x, y, z). The value of $x +$ 2y $+$ 3z is",
    "options": [
      "$11$",
      "$14$",
      "$12$",
      "$6$",
      "$10$"
    ],
    "answer": 1,
    "explanation": "Solving gives (1, 2, 3): 1 $+ 4 + 9 = 14$.",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q13",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The area of the parallelogram with edges (1, 2, −1) and (2, −1, 3) is",
    "options": [
      "$5\\sqrt{3}$",
      "$5\\sqrt{2}$",
      "$15$",
      "$25$",
      "$5$"
    ],
    "answer": 0,
    "explanation": "Cross product (5, −5, −5), magnitude $5\\sqrt{3}$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q14",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "In a cube, the cosine of the angle between a space diagonal and a face diagonal that share a vertex is",
    "options": [
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{\\sqrt{2}}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{\\sqrt{6}}{3}$",
      "$\\frac{1}{3}$"
    ],
    "answer": 3,
    "explanation": "$(1, 1, 1) \\cdot (1, 1, 0) = 2; \\cos \\theta = 2/(\\sqrt{3}\\sqrt{2}) = \\sqrt{6}/3.$",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q15",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The line $r = (1, 0, 0) + s(0, 3, 4)$ meets the sphere $x^2 + y^2 + z^2 = 4$ at two points. The distance between them is",
    "options": [
      "$3$",
      "$\\sqrt{3}$",
      "$2\\sqrt{3}$",
      "$4$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "Points (1, 3s, 4s): 1 $+ 25s^2 = 4 \\to s = \\pm \\frac{\\sqrt{3}}{5}$. Distance $= 2(\\frac{\\sqrt{3}}{5})(5) = 2\\sqrt{3}$.",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q16",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The tetrahedron with vertices (0, 0, 0), (2, 0, 0), (0, 3, 0) and (1, 1, 4) has volume",
    "options": [
      "$2$",
      "$3$",
      "$6$",
      "$12$",
      "$4$"
    ],
    "answer": 4,
    "explanation": "$V =$ (1/6)|det| $=$ (1/6)(2 $\\times 3 \\times 4) = 4$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q17",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from (1, 1, 1) to the plane through (1, 0, 0), (0, 1, 0) and (0, 0, 1) is",
    "options": [
      "$\\frac{2}{3}$",
      "$2\\sqrt{3}/3$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$2$",
      "$\\frac{4}{3}$"
    ],
    "answer": 1,
    "explanation": "Plane $x + y + z = 1$. Distance $=$ |3 $- 1|/\\sqrt{3} = 2\\sqrt{3}/3$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M12_Q18",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from the point (1, 2, −1) to the plane 3x $- y +$ 2z $= 4$ is",
    "options": [
      "$\\frac{5}{\\sqrt{14}}$",
      "$\\frac{5}{14}$",
      "$\\frac{25}{14}$",
      "$\\frac{10}{\\sqrt{14}}$",
      "$\\frac{1}{\\sqrt{14}}$"
    ],
    "answer": 0,
    "explanation": "$|3 - 2 - 2 - 4|/\\sqrt{14} = 5/\\sqrt{14}.$",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q19",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The square roots of −5 $+$ 12i are",
    "options": [
      "$\\pm (3 + 2i)$",
      "$\\pm (1 + 6i)$",
      "$\\pm (5 + 12i)$",
      "$\\pm (2 + 3i)$",
      "$\\pm (3 - 2i)$"
    ],
    "answer": 3,
    "explanation": "$(2 + 3i)^2 = 4 - 9 + 12i = -5 + 12i.$",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q20",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Express cos $5\\theta$ in terms of $c =$ cos $\\theta$. The coefficient of $c^3$ is",
    "options": [
      "$16$",
      "$5$",
      "$-20$",
      "$20$",
      "$-5$"
    ],
    "answer": 2,
    "explanation": "$\\cos 5\\theta = 16c^5 - 20c^3 + 5c.$",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q21",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "A $=$ [[0, 1], [−1, 0]]. Then $A^{2027}$ equals",
    "options": [
      "I",
      "−I",
      "$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$"
    ],
    "answer": 4,
    "explanation": "$A^2 =$ −I and $A^4 =$ I. 2027 $\\equiv 3$ (mod 4): $A^3 =$ −A $=$ [[0, −1], [1, 0]].",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q22",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The matrix [[k, 1, 1], [1, k, 1], [1, 1, k]] is singular for certain values of k. The sum of those values is",
    "options": [
      "$-1$",
      "$1$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": 0,
    "explanation": "det $= (k - 1)^2(k + 2)$. Zeros at $k = 1$ and $k =$ −2: sum −1.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q23",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The matrix representing reflection in the line through the origin at $30^\\circ$ to the $x-axis$ maps (2, 0) to",
    "options": [
      "$(1, -\\sqrt{3})$",
      "$(1, \\sqrt{3})$",
      "$(\\sqrt{3}, 1)$",
      "$(2, 0)$",
      "$(\\frac{1}{2}, \\frac{\\sqrt{3}}{2})$"
    ],
    "answer": 1,
    "explanation": "Reflection matrix [[cos $60^\\circ$, sin $60^\\circ]$, [sin $60^\\circ$, −cos $60^\\circ]]: (2, 0) \\to (1, \\sqrt{3})$.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q24",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "A $=$ [[2, 1, 0], [1, 2, 0], [0, 0, 5]]. The sum of the eigenvalues of $A^2$ is",
    "options": [
      "$15$",
      "$25$",
      "$45$",
      "$35$",
      "$9$"
    ],
    "answer": 3,
    "explanation": "Eigenvalues of A are 1, 3, 5; of $A^2$ are 1, 9, 25. Sum 35.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q25",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "The locus |z $-$ 3| $=$ 2|z| is a circle. The greatest value of |z| on it is",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$\\sqrt{5}$"
    ],
    "answer": 2,
    "explanation": "$x^2 + y^2 +$ 2x $- 3 = 0$: centre (−1, 0), radius 2. Greatest |z| $= 1 + 2 = 3$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q26",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "Let $\\omega = e^(2\\pi \\frac{i}{7})$. Evaluate $\\Sigma (k = 0$ to 6) |1 $- \\omega ^k|^2$.",
    "options": [
      "$14$",
      "$7$",
      "$12$",
      "$49$",
      "$0$"
    ],
    "answer": 0,
    "explanation": "|1 $- \\omega ^k|^2 = 2 - 2 \\cos(2\\pi \\frac{k}{7})$. Summing over k: 14 $- 0 = 14$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_COMPLEX_NUMBERS_M12_Q27",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex Numbers",
    "difficulty": "Hard",
    "question": "If $z = e^(i\\pi /3)$, then (1 $+ z)/(1 - z)$ equals",
    "options": [
      "$\\sqrt{3}$",
      "$-i\\sqrt{3}$",
      "$\\frac{i}{\\sqrt{3}}$",
      "i",
      "$i\\sqrt{3}$"
    ],
    "answer": 4,
    "explanation": "$(1 + e^(i\\theta ))/(1 - e^(i\\theta )) = i \\cot(\\theta /2) = i \\cot 30^\\circ = i\\sqrt{3}.$",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q1",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A ball is thrown horizontally at 15 $m s^{-1}$ from a point on a plane inclined at $30^\\circ$ to the horizontal (it lands on the downhill slope). The distance along the slope from the launch point to the landing point is",
    "options": [
      "$15 m$",
      "$20 m$",
      "$25 m$",
      "$30 m$",
      "$45 m$"
    ],
    "answer": 3,
    "explanation": "tan $30^\\circ = \\frac{\\frac{1}{2}gt^2}{vt} \\to t = \\sqrt{3}$ s. $x = 15\\sqrt{3}, y = 15$. Distance $= \\sqrt{675 + 225} = 30 m$.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q2",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "Masses of 3.0 kg and 5.0 kg hang from a light string over a smooth light pulley. The tension in the string is",
    "options": [
      "$18.8 N$",
      "$30 N$",
      "$37.5 N$",
      "$50 N$",
      "$75 N$"
    ],
    "answer": 2,
    "explanation": "$T = 2m_1m_2g/(m_1 + m_2) = 2 \\times 15 \\times \\frac{10}{8} = 37.5 N.$",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q3",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.50 kg block is launched along a rough horizontal surface $(\\mu = 0.20)$ by a spring of constant 200 $N m^{-1}$ compressed by 0.10 m. After leaving the spring the block slides a distance of",
    "options": [
      "$0.5 m$",
      "$1.0 m$",
      "$2.0 m$",
      "$0.1 m$",
      "$4.0 m$"
    ],
    "answer": 1,
    "explanation": "Spring energy $\\frac{1}{2} \\times 200 \\times 0.01 = 1.0$ J. Friction $\\mu mg d = 1.0 d \\to d = 1.0 m$.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q4",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 2.0 kg mass moving east at 3.0 $m s^{-1}$ collides and sticks to a 1.0 kg mass moving north at 6.0 $m s^{-1}$. The kinetic energy lost is",
    "options": [
      "$9 J$",
      "$12 J$",
      "$27 J$",
      "$6 J$",
      "$15 J$"
    ],
    "answer": 4,
    "explanation": "Final velocity: (2, 2) $m s^{-1}$, KE $= \\frac{1}{2} \\times 3 \\times 8 = 12$ J. Initial KE $= 9 + 18 = 27$ J. Lost 15 J.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q5",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A conical pendulum has a string of length 1.0 m making $60^\\circ$ with the vertical. The period of revolution is",
    "options": [
      "$1.4 s$",
      "$2.0 s$",
      "$0.7 s$",
      "$2.8 s$",
      "$1.0 s$"
    ],
    "answer": 0,
    "explanation": "$T = 2\\pi \\sqrt{L \\cos \\theta /g} = 2\\pi \\sqrt{0.5/10} = 1.4 s.$",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q6",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A satellite orbits just above the surface of a planet with period 84 minutes. Another satellite orbits at 4 times that radius. Its period is",
    "options": [
      "5.6 hours",
      "11.2 hours",
      "22.4 hours",
      "8.0 hours",
      "14.0 hours"
    ],
    "answer": 1,
    "explanation": "$T \\propto r^(\\frac{3}{2}): 4^(\\frac{3}{2}) = 8. 84 \\times 8 = 672 min = 11.2 h.$",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q7",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A wire of length 2.0 m and diameter 0.80 mm extends by 1.0 mm under a load of 40 N. Its Young modulus is about",
    "options": [
      "8.0 $\\times 10^{10}$ Pa",
      "3.2 $\\times 10^{11}$ Pa",
      "1.6 $\\times 10^{10}$ Pa",
      "1.6 $\\times 10^{11}$ Pa",
      "4.0 $\\times 10^{11}$ Pa"
    ],
    "answer": 3,
    "explanation": "$E = FL/(A\\Delta L) = 40 \\times$ 2/(5.03 $\\times 10^{-7} \\times 10^{-3}) = 1.6 \\times 10^{11}$ Pa.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q8",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A falling object has air resistance proportional to $v^2$. Its mass is quadrupled (same shape and size). Its terminal speed changes by a factor of",
    "options": [
      "$\\sqrt{2}$",
      "$4$",
      "$2$",
      "$1$",
      "$\\frac{1}{2}$"
    ],
    "answer": 2,
    "explanation": "mg $= kv^2$, so v $\\propto \\sqrt{m}$: ×2.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M12_Q9",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "What force parallel to the slope is needed to push a 10 kg block up a $30^\\circ$ incline at constant speed, if $\\mu = 0.20? (g = 10 m s^{-2})$",
    "options": [
      "$50 N$",
      "$57 N$",
      "$87 N$",
      "$100 N$",
      "$67 N$"
    ],
    "answer": 4,
    "explanation": "$F = mg(\\sin 30^\\circ + \\mu$ cos $30^\\circ) =$ 100(0.5 $+ 0.173) = 67$ N.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q10",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Two cells are connected in parallel (like poles together) across a 3.0 $\\Omega$ resistor: cell 1 has e.m.f. 12 V and internal resistance 1.0 $\\Omega$; cell 2 has e.m.f. 6.0 V and internal resistance 2.0 $\\Omega$. The potential difference across the 3.0 $\\Omega$ resistor is",
    "options": [
      "$8.2 V$",
      "$9.0 V$",
      "$6.0 V$",
      "$10.5 V$",
      "$12 V$"
    ],
    "answer": 0,
    "explanation": "Node voltage V: (12 $- V)/1 + (6 - V)/2 = \\frac{V}{3} \\to 15 =$ 11V/6 $\\to V = 8.2$ V.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q11",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 5.0 $\\mu F$ capacitor charges through a 2.0 $M\\Omega$ resistor from a 100 V supply. The time taken to reach 80 V is",
    "options": [
      "$7 s$",
      "$16 s$",
      "$10 s$",
      "$23 s$",
      "$50 s$"
    ],
    "answer": 1,
    "explanation": "80 V is 80%: $t =$ RC ln 5 $= 10 \\times 1.61 = 16$ s.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q12",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A series circuit has inductance 0.10 H and capacitance 10 $\\mu F$. Its resonant frequency is",
    "options": [
      "$16 Hz$",
      "$1590 Hz$",
      "$159 Hz$",
      "$1000 Hz$",
      "$318 Hz$"
    ],
    "answer": 2,
    "explanation": "$f = 1/(2\\pi \\sqrt{LC}) = 1/(2\\pi \\times 10^{-3}) = 159$ Hz.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q13",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Singly charged ions (q $= 1.6 \\times 10^{-19}$ C, $m = 1.67 \\times 10^{-27}$ kg) pass through a velocity selector with $E = 2000 V m^{-1}$ and $B = 0.010$ T, then enter a field of 0.20 T. The radius of their circular path is about",
    "options": [
      "$0.5 cm$",
      "$2.0 cm$",
      "$4.0 cm$",
      "$10 cm$",
      "$1.0 cm$"
    ],
    "answer": 4,
    "explanation": "$v = \\frac{E}{B} = 2 \\times 10^5 m s^{-1}. r = mv/qB = 3.34 \\times 10^{-22}/3.2 \\times 10^{-20} = 1.0$ cm.",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q14",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "An $ideal-looking$ transformer is 80% efficient. It runs a 60 W lamp from a 240 V supply. The current drawn from the supply is",
    "options": [
      "$0.25 A$",
      "$0.28 A$",
      "$0.50 A$",
      "$0.31 A$",
      "$0.38 A$"
    ],
    "answer": 3,
    "explanation": "Input power $=$ 60/0.8 $= 75$ W. I $= \\frac{75}{240} = 0.31$ A.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q15",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A soap film (n $= 1.33)$ is viewed in reflection in air. For light of wavelength 532 nm, the minimum film thickness giving constructive reflection is",
    "options": [
      "$100 nm$",
      "$200 nm$",
      "$50 nm$",
      "$133 nm$",
      "$400 nm$"
    ],
    "answer": 0,
    "explanation": "One phase change at reflection: 2nt $= \\lambda /2 \\to t = \\lambda /4n = 100$ nm.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q16",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A string fixed at both ends has a fundamental frequency of 200 Hz. Its tension is quadrupled and its length doubled. The new fundamental frequency is",
    "options": [
      "$100 Hz$",
      "$141 Hz$",
      "$200 Hz$",
      "$400 Hz$",
      "$283 Hz$"
    ],
    "answer": 2,
    "explanation": "f $\\propto \\frac{\\sqrt{T}}{L}: \\frac{\\sqrt{4}}{2} = 1$. Still 200 Hz.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q17",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Light is incident at $45^\\circ$ on a glass prism (apex angle $60^\\circ, n = \\sqrt{2})$. The total deviation is",
    "options": [
      "$15^\\circ$",
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$75^\\circ$"
    ],
    "answer": 1,
    "explanation": "Refraction at first face: $30^\\circ$. Internal angle at second $= 30^\\circ$, emerges at $45^\\circ$. Deviation $= 45 + 45 - 60 = 30^\\circ$.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICITY_WAVES_M12_Q18",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "One loudspeaker produces a sound level of 60 dB at a point. Three identical, incoherent speakers produce at the same point a level of about",
    "options": [
      "63 dB",
      "62 dB",
      "66 dB",
      "90 dB",
      "65 dB"
    ],
    "answer": 4,
    "explanation": "10 log 3 $= 4.8$ dB: about 65 dB.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q19",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A monatomic ideal gas is compressed adiabatically to $one-eighth$ of its volume. Its pressure increases by a factor of",
    "options": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": 3,
    "explanation": "$pV^\\gamma =$ constant, $\\gamma = \\frac{5}{3}: 8^(\\frac{5}{3}) = 32$.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q20",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A heat engine works between 600 K and 300 K and achieves 60% of the Carnot efficiency. If it takes in 2000 J per cycle, the work output per cycle is",
    "options": [
      "$600 J$",
      "$1000 J$",
      "$1200 J$",
      "$300 J$",
      "$800 J$"
    ],
    "answer": 0,
    "explanation": "Carnot $=$ 50%, actual 30%: 600 J.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q21",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A star's radius doubles and its surface temperature halves. Its luminosity changes by a factor of",
    "options": [
      "$\\frac{1}{16}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$4$",
      "$\\frac{1}{8}$"
    ],
    "answer": 1,
    "explanation": "$L \\propto R^2T^4: 4 \\times \\frac{1}{16} = 1/4.$",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q22",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A rock contains a radioactive isotope $(half-life 4.5 \\times 10^9$ years) and its stable daughter in the ratio 3 : 1 (daughter : parent). Assuming no daughter initially, the age of the rock is",
    "options": [
      "4.5 $\\times 10^9$ years",
      "6.8 $\\times 10^9$ years",
      "9.0 $\\times 10^9$ years",
      "1.35 $\\times 10^{10}$ years",
      "1.8 $\\times 10^{10}$ years"
    ],
    "answer": 2,
    "explanation": "Parent fraction 1/4 $\\to$ two $half-lives = 9.0 \\times 10^9$ years.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q23",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "Four charges of +1.0 $\\mu C$ are at the corners of a square with diagonal 2.0 m. (k $= 9 \\times 10^9 N m^2 C^{-2}.)$ The potential at the centre is",
    "options": [
      "$9.0 kV$",
      "$18 kV$",
      "$27 kV$",
      "$72 kV$",
      "$36 kV$"
    ],
    "answer": 4,
    "explanation": "$r = 1.0 m. V = 4kq/r = 4 \\times 9 \\times 10^9 \\times 10^{-6} = 36 kV.$",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q24",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "(g $= 10 m s^{-2}, R = 6.4 \\times 10^6 m.)$ The minimum extra energy needed to free a 100 kg satellite from a circular orbit of radius 2R around the Earth is",
    "options": [
      "$1.6 \\times 10^9 J$",
      "$3.2 \\times 10^9 J$",
      "$6.4 \\times 10^9 J$",
      "$8.0 \\times 10^8 J$",
      "$4.8 \\times 10^9 J$"
    ],
    "answer": 0,
    "explanation": "Total energy at 2R $=$ −GMm/4R. Needed $= GMm/4R = mgR/4 = 1.6 \\times 10^9$ J.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q25",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "A 3.0 W laser beam of wavelength 600 nm is completely absorbed by a target. The force on the target is",
    "options": [
      "$3.0 \\times 10^{-9} N$",
      "$6.0 \\times 10^{-9} N$",
      "$3.0 \\times 10^{-8} N$",
      "$1.0 \\times 10^{-8} N$",
      "$2.0 \\times 10^{-8} N$"
    ],
    "answer": 3,
    "explanation": "$F = \\frac{P}{c} = 3.0/(3 \\times 10^8) = 1.0 \\times 10^{-8} N.$",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q26",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "An electron is accelerated from rest through 150 V. $(\\lambda = h/\\sqrt{2meV}.)$ Its de Broglie wavelength is about",
    "options": [
      "$0.050 nm$",
      "$0.10 nm$",
      "$0.20 nm$",
      "$0.39 nm$",
      "$1.2 nm$"
    ],
    "answer": 1,
    "explanation": "$\\lambda = 1.226/\\sqrt{150} nm = 0.10 nm.$",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_PHYSICS_FIELDS_NUCLEAR_M12_Q27",
    "module": "Physics",
    "topic": "Thermal Physics, Fields & Nuclear",
    "difficulty": "Hard",
    "question": "In the hydrogen atom $(E_n = -13.6/n^2$ eV, hc $= 1240$ eV nm), the wavelength of the photon emitted in the $n = 3 \\to n = 2$ transition is",
    "options": [
      "$486 nm$",
      "$434 nm$",
      "$656 nm$",
      "$410 nm$",
      "$1875 nm$"
    ],
    "answer": 2,
    "explanation": "$\\Delta E = 13.6(\\frac{1}{4} - \\frac{1}{9}) = 1.89 eV. \\lambda = 1240/1.89 = 656 nm.$",
    "number": 81
  }
];
