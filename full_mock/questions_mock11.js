const QUESTIONS = [
  {
    "type_tag": "M1_M11_Q1",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The sum of the first n terms of a sequence is $S_n = 3n^2 -$ 2n. The 20th term is",
    "options": [
      "$118$",
      "$120$",
      "$115$",
      "$112$",
      "$1160$"
    ],
    "answer": 2,
    "explanation": "$a_n = S_n - S_{n-1} =$ 3(2n $- 1) - 2 =$ 6n $- 5$, so $a_{20} = 115$.",
    "number": 1
  },
  {
    "type_tag": "M1_M11_Q2",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "How many distinct real solutions does $x^4 - 4x^3 + 4x^2 - 1 = 0$ have?",
    "options": [
      "$1$",
      "$3$",
      "$2$",
      "$4$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "$x^4 - 4x^3 + 4x^2 = (x^2 - 2x)^2$, so $(x^2 -$ 2x $- 1)(x^2 -$ 2x $+ 1) = 0$ gives $x = 1 \\pm \\sqrt{2}$ and $x = 1$ (repeated). 3 distinct roots.",
    "number": 2
  },
  {
    "type_tag": "M1_M11_Q3",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The coefficient of $x^3$ in the expansion of (2 $-$ 3x)(1 $+ x)^6$ is",
    "options": [
      "$85$",
      "$-85$",
      "$5$",
      "$35$",
      "$-5$"
    ],
    "answer": 4,
    "explanation": "(1 $+ x)^6$ has $x^2$ and $x^3$ coefficients 15 and 20. 2(20) $-$ 3(15) $=$ −5.",
    "number": 3
  },
  {
    "type_tag": "M1_M11_Q4",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The roots of $x^2 -$ 6x $+ 4 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha ^3 + \\beta ^3$.",
    "options": [
      "$144$",
      "$216$",
      "$72$",
      "$120$",
      "$192$"
    ],
    "answer": 0,
    "explanation": "$\\alpha + \\beta = 6, \\alpha \\beta = 4. \\alpha ^3 + \\beta ^3 = 6^3 - 3(4)(6) = 216 - 72 = 144.$",
    "number": 4
  },
  {
    "type_tag": "M1_M11_Q5",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "$f(x) = x^3 + ax^2 +$ bx $- 6$ leaves remainder −4 when divided by (x $- 1)$, and (x $+ 1)$ is a factor of $f(x)$. Find ab.",
    "options": [
      "$12$",
      "$1$",
      "$-7$",
      "$-12$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "$f(1) =$ −4 gives a $+ b = 1$. f(−1) $= 0$ gives a $- b = 7$. So a $= 4, b =$ −3 and ab $=$ −12.",
    "number": 5
  },
  {
    "type_tag": "M1_M11_Q6",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "Solve (x $-$ 1)/(x $+ 2) \\ge 2$.",
    "options": [
      "$x \\le -5 or x > -2$",
      "$-5 \\le x < -2$",
      "$-5 \\le x \\le -2$",
      "$-2 < x \\le 5$",
      "$x \\ge -5$"
    ],
    "answer": 1,
    "explanation": "(x $-$ 1)/(x $+ 2) - 2 \\ge 0$ gives (x $+$ 5)/(x $+ 2) \\le 0$, so −5 $\\le x <$ −2.",
    "number": 6
  },
  {
    "type_tag": "M1_M11_Q7",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A geometric series with all terms positive has sum to infinity 12, and the sum of its first two terms is 9. Its third term is",
    "options": [
      "$3$",
      "$\\frac{9}{2}$",
      "$\\frac{3}{2}$",
      "$\\frac{3}{4}$",
      "$6$"
    ],
    "answer": 2,
    "explanation": "$a/(1 - r) = 12$ and $a(1 + r) = 9$ give 1 $- r^2 = \\frac{3}{4}$, so $r = \\frac{1}{2}$ (positive terms) and a $= 6$. Third term $= \\frac{6}{4} = \\frac{3}{2}$.",
    "number": 7
  },
  {
    "type_tag": "M1_M11_Q8",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "How many solutions does $2cos^2x +$ sin $x = 2$ have for 0 $\\le x \\le 2\\pi$?",
    "options": [
      "$5$",
      "$4$",
      "$3$",
      "$6$",
      "$2$"
    ],
    "answer": 0,
    "explanation": "2(1 $- \\sin^2x) +$ sin $x = 2$ gives sin $x(1 - 2$ sin x) $= 0$. sin $x = 0$ gives 0, $\\pi , 2\\pi$. sin $x = \\frac{1}{2}$ gives $\\frac{\\pi}{6}, 5\\pi /6$. Total 5.",
    "number": 8
  },
  {
    "type_tag": "M1_M11_Q9",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The exact value of cos $75^\\circ$ cos $15^\\circ$ is",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{3}}{4}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{4}$"
    ],
    "answer": 4,
    "explanation": "cos $75^\\circ =$ sin $15^\\circ$, so the product is sin $15^\\circ$ cos $15^\\circ = \\frac{1}{2}$ sin $30^\\circ = \\frac{1}{4}$.",
    "number": 9
  },
  {
    "type_tag": "M1_M11_Q10",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The maximum value of 1/(7 $+ 3$ sin $x + 4$ cos x) is",
    "options": [
      "$\\frac{1}{12}$",
      "$\\frac{1}{7}$",
      "$\\frac{1}{5}$",
      "$\\frac{1}{2}$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "3 sin $x + 4$ cos x ranges from −5 to 5, so the denominator's minimum is 2 and the maximum value is 1/2.",
    "number": 10
  },
  {
    "type_tag": "M1_M11_Q11",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The line $y = x + c$ is a tangent to the circle $x^2 + y^2 -$ 6x $-$ 2y $+ 5 = 0$. The sum of all possible values of c is",
    "options": [
      "$4$",
      "$-4$",
      "$2$",
      "$-2$",
      "$0$"
    ],
    "answer": 1,
    "explanation": "Centre (3, 1), radius $\\sqrt{5}$. |3 $- 1 + c|/\\sqrt{2} = \\sqrt{5}$ gives $c =$ −2 $\\pm \\sqrt{10}$. Sum $=$ −4.",
    "number": 11
  },
  {
    "type_tag": "M1_M11_Q12",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The circumradius of the triangle with vertices (0, 0), (6, 0) and (2, 4) is",
    "options": [
      "$\\sqrt{10}$",
      "$\\sqrt{5}$",
      "$5$",
      "$3$",
      "$\\sqrt{13}$"
    ],
    "answer": 0,
    "explanation": "The circumcentre lies on $x = 3$. Equal distance from (0,0) and (2,4) gives $y = 1. R^2 = 9 + 1 = 10$.",
    "number": 12
  },
  {
    "type_tag": "M1_M11_Q13",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A chord of length 6 cm is drawn in a circle of radius 6 cm. The area of the minor segment cut off by the chord is",
    "options": [
      "$6\\pi + 9\\sqrt{3} cm^2$",
      "$3\\pi - 9\\sqrt{3} cm^2$",
      "$6\\pi - 9\\sqrt{3} cm^2$",
      "$12\\pi - 9\\sqrt{3} cm^2$",
      "$6\\pi - 18\\sqrt{3} cm^2$"
    ],
    "answer": 2,
    "explanation": "Chord $=$ radius, so $\\theta = \\frac{\\pi}{3}$. Area $= \\frac{1}{2}r^2(\\theta -$ sin $\\theta ) = 18(\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}) = 6\\pi - 9\\sqrt{3}$.",
    "number": 13
  },
  {
    "type_tag": "M1_M11_Q14",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A triangle has sides 7, 8 and 9. Its area is",
    "options": [
      "$6\\sqrt{5}$",
      "$24\\sqrt{5}$",
      "$12\\sqrt{15}$",
      "$60$",
      "$12\\sqrt{5}$"
    ],
    "answer": 4,
    "explanation": "$s = 12$, area $= \\sqrt{12 \\cdot 5 \\cdot 4 \\cdot 3} = \\sqrt{720} = 12\\sqrt{5}$.",
    "number": 14
  },
  {
    "type_tag": "M1_M11_Q15",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The maximum value of $y = x^2e^(-x)$ for $x > 0$ is",
    "options": [
      "$\\frac{2}{e}$",
      "$\\frac{4}{e}$",
      "$\\frac{1}{e}$",
      "$\\frac{4}{e^2}$",
      "$\\frac{2}{e^2}$"
    ],
    "answer": 3,
    "explanation": "$y' = e^(-x)(2x - x^2) = 0$ gives $x = 2$, so $y = 4e^{-2}$.",
    "number": 15
  },
  {
    "type_tag": "M1_M11_Q16",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The curve $y = x^3 - 6x^2 +$ 9x passes through the origin and touches the $x-axis$ at (3, 0). The area enclosed between the curve and the $x-axis$ is",
    "options": [
      "$\\frac{9}{2}$",
      "$\\frac{27}{4}$",
      "$\\frac{27}{2}$",
      "$9$",
      "$\\frac{81}{4}$"
    ],
    "answer": 1,
    "explanation": "$∫_0^3 (x^3 - 6x^2 + 9x) dx = [\\frac{x^4}{4} - 2x^3 + 9x^\\frac{2}{2}] = \\frac{81}{4} - 54 + \\frac{81}{2} = 27/4.$",
    "number": 16
  },
  {
    "type_tag": "M1_M11_Q17",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The normal to the curve $y = x^2$ at the point (1, 1) meets the curve again at",
    "options": [
      "$(-\\frac{3}{2}, \\frac{9}{4})$",
      "$(-2, 4)$",
      "$(-\\frac{1}{2}, \\frac{1}{4})$",
      "$(\\frac{3}{2}, \\frac{9}{4})$",
      "$(-1, 1)$"
    ],
    "answer": 0,
    "explanation": "The normal has gradient −1/2: $y = 1 - (x -$ 1)/2. Then $x^2 = (3 - x)/2$, so $2x^2 + x - 3 = 0$ and $x = 1$ or −3/2. The point is (−3/2, 9/4).",
    "number": 17
  },
  {
    "type_tag": "M1_M11_Q18",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A closed cylinder has volume $54\\pi cm^3$. The minimum possible total surface area is",
    "options": [
      "$27\\pi cm^2$",
      "$36\\pi cm^2$",
      "$54\\pi cm^2$",
      "$72\\pi cm^2$",
      "$108\\pi cm^2$"
    ],
    "answer": 2,
    "explanation": "$h = \\frac{54}{r^2}, S = 2\\pi r^2 + 108\\pi /r. S' = 0$ gives $r = 3, h = 6. S = 18\\pi + 36\\pi = 54\\pi$.",
    "number": 18
  },
  {
    "type_tag": "M1_M11_Q19",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "$P(A) = 0.5, P(B) = 0.4$ and $P(A$ | B) $= 0.6$. Find $P(A$ ∪ B).",
    "options": [
      "$0.7$",
      "$0.9$",
      "$0.76$",
      "$0.56$",
      "$0.66$"
    ],
    "answer": 4,
    "explanation": "$P(A ∩ B) = 0.6 \\times 0.4 = 0.24. P(A ∪ B) = 0.9 - 0.24 = 0.66.$",
    "number": 19
  },
  {
    "type_tag": "M1_M11_Q20",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A fair die is rolled 4 times. The probability of obtaining at least two sixes is",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{25}{144}$",
      "$\\frac{5}{36}$",
      "$\\frac{19}{144}$",
      "$\\frac{125}{1296}$"
    ],
    "answer": 3,
    "explanation": "$1 - (\\frac{5}{6})^4 - 4(\\frac{1}{6})(\\frac{5}{6})^3 = 1 - \\frac{1125}{1296} = \\frac{171}{1296} = 19/144.$",
    "number": 20
  },
  {
    "type_tag": "M1_M11_Q21",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "A bag contains 5 red and 3 blue balls. Two balls are drawn without replacement. Given that at least one is red, the probability that both are red is",
    "options": [
      "$\\frac{5}{14}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{5}$",
      "$\\frac{4}{5}$"
    ],
    "answer": 1,
    "explanation": "$P(both$ red) $= 5/14. P(at$ least one red) $= 1 - \\frac{3}{28} = \\frac{25}{28}$. Ratio $= \\frac{2}{5}$.",
    "number": 21
  },
  {
    "type_tag": "M1_M11_Q22",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "If $3^(x+1) = 5^x$, then x equals",
    "options": [
      "$\\ln 3 / \\ln(\\frac{5}{3})$",
      "$\\ln 3 / \\ln 5$",
      "$\\ln 5 / \\ln 3$",
      "$\\ln 3 / (\\ln 5 + \\ln 3)$",
      "$1 / \\ln(\\frac{5}{3})$"
    ],
    "answer": 0,
    "explanation": "(x $+ 1)$ ln 3 $= x$ ln 5, so $x =$ ln 3/(ln 5 $-$ ln 3).",
    "number": 22
  },
  {
    "type_tag": "M1_M11_Q23",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "$f(x) =$ 2x $+ 1$ and $g(x) = x^2 - 3$. The equation $fg(x) = gf(x)$ has",
    "options": [
      "$x =$ −1 only",
      "$x =$ −1/2 and $x =$ −3/2",
      "no real solutions",
      "$x = 1$ and $x =$ −3",
      "$x = \\frac{3}{2}$ only"
    ],
    "answer": 2,
    "explanation": "fg $= 2x^2 - 5$ and gf $= 4x^2 +$ 4x $- 2$. Equating: $2x^2 +$ 4x $+ 3 = 0$, discriminant 16 $- 24 < 0$.",
    "number": 23
  },
  {
    "type_tag": "M1_M11_Q24",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "$u_1 = 3$ and $u_{n+1} = 3u_n - 2$. Find $u_1 + u_2 + u_3 + u_4 + u_5$.",
    "options": [
      "$245$",
      "$163$",
      "$240$",
      "$247$",
      "$250$"
    ],
    "answer": 3,
    "explanation": "Terms are 3, 7, 19, 55, 163. Sum $= 247$.",
    "number": 24
  },
  {
    "type_tag": "M1_M11_Q25",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "The curve $x^2 +$ xy $+ y^2 = 7$ passes through (1, 2). At this point $dy/dx$ equals",
    "options": [
      "$\\frac{4}{5}$",
      "$-\\frac{5}{4}$",
      "$-1$",
      "$-\\frac{2}{5}$",
      "$-\\frac{4}{5}$"
    ],
    "answer": 4,
    "explanation": "2x $+ y + (x + 2y)y' = 0$. At (1, 2): 4 $+ 5y' = 0$, so $y' =$ −4/5.",
    "number": 25
  },
  {
    "type_tag": "M1_M11_Q26",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "Evaluate the sum of $r(r + 1)$ for $r = 1$ to 20.",
    "options": [
      "$3080$",
      "$2870$",
      "$3010$",
      "$3150$",
      "$9240$"
    ],
    "answer": 0,
    "explanation": "$\\Sigma r(r + 1) = n(n + 1)(n + 2)/3 = 20 \\cdot 21 \\cdot \\frac{22}{3} = 3080.$",
    "number": 26
  },
  {
    "type_tag": "M1_M11_Q27",
    "module": "Mathematics 1",
    "topic": "Mathematics 1",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to 3 of $\\frac{x}{\\sqrt{x + 1}}$ dx.",
    "options": [
      "$\\frac{4}{3}$",
      "$\\frac{8}{3}$",
      "$\\frac{16}{3}$",
      "$2$",
      "$\\frac{10}{3}$"
    ],
    "answer": 1,
    "explanation": "Let $u = x + 1: ∫_1^4 (u^(\\frac{1}{2}) - u^(-\\frac{1}{2}))$ du $= [2u^(\\frac{3}{2})/3 - 2u^(\\frac{1}{2})] = (\\frac{16}{3} - 4) - (\\frac{2}{3} - 2) = \\frac{8}{3}$.",
    "number": 27
  },
  {
    "type_tag": "M2_M11_Q1",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\pi$ of $x^2$ sin x dx.",
    "options": [
      "$\\pi ^2 + 4$",
      "$\\pi ^2$",
      "$\\pi ^2 - 4$",
      "$2\\pi$",
      "$\\pi ^2 - 2$"
    ],
    "answer": 2,
    "explanation": "By parts twice: $[-x^2$ cos $x +$ 2x sin $x + 2$ cos x] from 0 to $\\pi = (\\pi ^2 - 2) - 2 = \\pi ^2 - 4$.",
    "number": 28
  },
  {
    "type_tag": "M2_M11_Q2",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 0 to $\\frac{\\pi}{2}$ of $e^(2x)$ cos x dx.",
    "options": [
      "$(e^\\pi + 2)/5$",
      "$(e^\\pi - 2)/5$",
      "$(e^\\pi - 1)/5$",
      "$(e^\\pi - 2)/3$",
      "$e^\\frac{\\pi}{5}$"
    ],
    "answer": 1,
    "explanation": "Antiderivative is $e^(2x)(2$ cos $x +$ sin $x)/5$. Value $= (e^\\pi -$ 2)/5.",
    "number": 29
  },
  {
    "type_tag": "M2_M11_Q3",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 2 to 3 of $1/(x^2 - 1)$ dx.",
    "options": [
      "$\\ln(\\frac{3}{2})$",
      "$\\frac{1}{2} \\ln 3$",
      "$\\frac{1}{2} \\ln(\\frac{2}{3})$",
      "$\\ln 3$",
      "$\\frac{1}{2} \\ln(\\frac{3}{2})$"
    ],
    "answer": 4,
    "explanation": "$\\frac{1}{2} \\ln|\\frac{x - 1}{x + 1}|: \\frac{1}{2}[\\ln(\\frac{1}{2}) - \\ln(\\frac{1}{3})] = \\frac{1}{2} \\ln(\\frac{3}{2}).$",
    "number": 30
  },
  {
    "type_tag": "M2_M11_Q4",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "$dy/dx = xy^2$ with $y = 1$ when $x = 0$. The value of y when $x = 1$ is",
    "options": [
      "$2$",
      "$1$",
      "$\\frac{1}{2}$",
      "$4$",
      "$\\sqrt{2}$"
    ],
    "answer": 0,
    "explanation": "$∫dy/y^2 =$ ∫x dx gives −1/y $= \\frac{x^2}{2} - 1$, so $y =$ 2/(2 $- x^2). y(1) = 2$.",
    "number": 31
  },
  {
    "type_tag": "M2_M11_Q5",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "In the binomial expansion of (1 $+ x)^(-\\frac{1}{2})$, the coefficient of $x^3$ is",
    "options": [
      "$\\frac{5}{16}$",
      "$-\\frac{1}{16}$",
      "$-\\frac{5}{16}$",
      "$\\frac{5}{8}$",
      "$-\\frac{5}{8}$"
    ],
    "answer": 2,
    "explanation": "$C(-\\frac{1}{2}, 3) = (-\\frac{1}{2})(-\\frac{3}{2})(-\\frac{5}{2})/3! = -5/16.$",
    "number": 32
  },
  {
    "type_tag": "M2_M11_Q6",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Evaluate the limit as $x \\to 0$ of (sin $x - x$ cos $x)/x^3$.",
    "options": [
      "$\\frac{1}{6}$",
      "$\\frac{1}{2}$",
      "$0$",
      "$\\frac{1}{3}$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "sin $x - x$ cos $x = (x - \\frac{x^3}{6}) - (x - \\frac{x^3}{2}) +$ … $= \\frac{x^3}{3} +$ …, so the limit is 1/3.",
    "number": 33
  },
  {
    "type_tag": "M2_M11_Q7",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "A curve is given by $x = t^2, y = t^3 -$ 3t. At $t = 1, d^2y/dx^2$ equals",
    "options": [
      "$\\frac{3}{4}$",
      "$3$",
      "$0$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{2}$"
    ],
    "answer": 4,
    "explanation": "$dy/dx = (3t^2 -$ 3)/(2t). Differentiating w.r.t. t gives $\\frac{6t^2 + 6}{4t^2} = 3$ at $t = 1$. Divide by $dx/dt = 2: \\frac{3}{2}$.",
    "number": 34
  },
  {
    "type_tag": "M2_M11_Q8",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The region under $y =$ sin x between $x = 0$ and $x = \\pi$ is rotated through $2\\pi$ about the $x-axis$. The volume generated is",
    "options": [
      "$\\pi ^2$",
      "$\\pi ^\\frac{2}{2}$",
      "$\\frac{\\pi}{2}$",
      "$2\\pi$",
      "$\\pi ^\\frac{2}{4}$"
    ],
    "answer": 1,
    "explanation": "$V = \\pi ∫_0^\\pi \\sin^2x dx = \\pi \\cdot \\frac{\\pi}{2} = \\pi ^2/2.$",
    "number": 35
  },
  {
    "type_tag": "M2_M11_Q9",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Evaluate ∫ from 1 to $\\infty$ of (ln $x)/x^2$ dx.",
    "options": [
      "$0$",
      "$2$",
      "$1$",
      "e",
      "the integral diverges"
    ],
    "answer": 2,
    "explanation": "∫ $=$ [−ln $\\frac{x}{x} -$ 1/x] from 1 to $\\infty = 0 -$ (−1) $= 1$.",
    "number": 36
  },
  {
    "type_tag": "M2_M11_Q10",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The shortest distance between the lines $r = (1, 0, 0) + s(1, 1, 0)$ and $r = (0, 0, 2) + t(0, 1, 1)$ is",
    "options": [
      "$\\frac{1}{\\sqrt{3}}$",
      "$1$",
      "$\\sqrt{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{\\sqrt{3}}$"
    ],
    "answer": 0,
    "explanation": "$n = d_1 \\times d_2 = (1$, −1, 1). Vector between the points $=$ (−1, 0, 2). |n $\\cdot$ v|/|n| $= \\frac{1}{\\sqrt{3}}$.",
    "number": 37
  },
  {
    "type_tag": "M2_M11_Q11",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The acute angle $\\varphi$ between the line $r = t(1, 2, 2)$ and the plane 2x $- y +$ 2z $= 5$ is",
    "options": [
      "$\\arccos(\\frac{4}{9})$",
      "$\\arcsin(\\frac{2}{9})$",
      "$\\arccos(\\frac{2}{3})$",
      "$\\arcsin(\\frac{2}{3})$",
      "$\\arcsin(\\frac{4}{9})$"
    ],
    "answer": 4,
    "explanation": "$\\sin \\varphi = |d \\cdot n|/(|d||n|) = 4/(3 \\times 3) = 4/9.$",
    "number": 38
  },
  {
    "type_tag": "M2_M11_Q12",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The reflection of the point (1, 2, 3) in the plane $x + y + z = 3$ is",
    "options": [
      "$(0, 1, 2)$",
      "$(2, 3, 4)$",
      "$(-2, -1, 0)$",
      "$(-1, 0, 1)$",
      "$(1, 0, -1)$"
    ],
    "answer": 3,
    "explanation": "The foot of the perpendicular is (0, 1, 2). Reflection $=$ 2(foot) $- P =$ (−1, 0, 1).",
    "number": 39
  },
  {
    "type_tag": "M2_M11_Q13",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The area of the parallelogram with sides a $= (2, 1$, −1) and $b = (1$, −1, 2) is",
    "options": [
      "$\\sqrt{11}$",
      "$\\sqrt{35}$",
      "$35$",
      "$\\sqrt{41}$",
      "$\\sqrt{21}$"
    ],
    "answer": 1,
    "explanation": "a $\\times b = (1$, −5, −3), magnitude $\\sqrt{35}$.",
    "number": 40
  },
  {
    "type_tag": "M2_M11_Q14",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The vectors (k, 2, −1) and (k, k, 3) are perpendicular. The product of all possible values of k is",
    "options": [
      "$3$",
      "$-2$",
      "$2$",
      "$1$",
      "$-3$"
    ],
    "answer": 4,
    "explanation": "$k^2 +$ 2k $- 3 = 0$ gives $k = 1$ or −3. Product $=$ −3.",
    "number": 41
  },
  {
    "type_tag": "M2_M11_Q15",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The line $r = (1, 2, 3) + t(2$, −1, 1) meets the plane $x +$ 2y $- z = 8$ at the point",
    "options": [
      "$(13, -4, 9)$",
      "$(-11, 8, -3)$",
      "$(3, 0, 5)$",
      "$(1, 2, 3)$",
      "$(-5, 5, 0)$"
    ],
    "answer": 1,
    "explanation": "(1 $+$ 2t) $+$ 2(2 $- t) - (3 + t) = 2 - t = 8$ gives $t =$ −6, so the point is (−11, 8, −3).",
    "number": 42
  },
  {
    "type_tag": "M2_M11_Q16",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Which of the following is a direction vector of the line of intersection of the planes $x + y + z = 3$ and $x - y +$ 2z $= 4$?",
    "options": [
      "$(3, 1, 2)$",
      "$(1, -1, 2)$",
      "$(3, -1, -2)$",
      "$(2, -1, -3)$",
      "$(3, 1, -2)$"
    ],
    "answer": 2,
    "explanation": "$n_1 \\times n_2 = (1, 1, 1) \\times (1, -1, 2) = (3, -1, -2).$",
    "number": 43
  },
  {
    "type_tag": "M2_M11_Q17",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The tetrahedron has vertices $O(0, 0, 0), A(1, 2, 3), B(2, 0, 1)$ and $C(0, 1, 4)$. Its volume is",
    "options": [
      "$11$",
      "$\\frac{11}{3}$",
      "$\\frac{11}{2}$",
      "$\\frac{5}{6}$",
      "$\\frac{11}{6}$"
    ],
    "answer": 4,
    "explanation": "$b \\times c =$ (−1, −8, 2), a $\\cdot (b \\times c) =$ −11. Volume $= \\frac{11}{6}$.",
    "number": 44
  },
  {
    "type_tag": "M2_M11_Q18",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The perpendicular distance from the point (3, 0, 0) to the line $r = t(1, 2, 2)$ is",
    "options": [
      "$3$",
      "$\\sqrt{6}$",
      "$2\\sqrt{2}$",
      "$2$",
      "$6\\sqrt{2}$"
    ],
    "answer": 2,
    "explanation": "|p × d|/|d| = |(0, −6, 6)|/3 = 2√2.",
    "number": 45
  },
  {
    "type_tag": "M2_M11_Q19",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The determinant of the matrix [[1, 2, 0], [0, 1, 3], [2, 0, 1]] is",
    "options": [
      "$11$",
      "$-13$",
      "$1$",
      "$13$",
      "$7$"
    ],
    "answer": 3,
    "explanation": "$1(1) - 2(-6) + 0 = 13.$",
    "number": 46
  },
  {
    "type_tag": "M2_M11_Q20",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "A $=$ [[4, 1], [2, 3]]. The trace of $A^3$ is",
    "options": [
      "$127$",
      "$343$",
      "$117$",
      "$49$",
      "$133$"
    ],
    "answer": 4,
    "explanation": "Eigenvalues satisfy $\\lambda ^2 - 7\\lambda + 10 = 0$, so 2 and 5. Trace $A^3 = 8 + 125 = 133$.",
    "number": 47
  },
  {
    "type_tag": "M2_M11_Q21",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "If $z = 1 + i\\sqrt{3}$, then $z^{10}$ equals",
    "options": [
      "$-512 - 512\\sqrt{3} i$",
      "$-512 + 512\\sqrt{3} i$",
      "$512 - 512\\sqrt{3} i$",
      "$1024$",
      "$-1024$"
    ],
    "answer": 0,
    "explanation": "Modulus $2^{10} = 1024$, argument 10 $\\times 60^\\circ = 600^\\circ \\equiv 240^\\circ$. So 1024(−1/2 $- i\\sqrt{3}/2)$.",
    "number": 48
  },
  {
    "type_tag": "M2_M11_Q22",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "Which of the following is a root of $z^3 =$ 8i?",
    "options": [
      "$2i$",
      "$1 + i\\sqrt{3}$",
      "$\\sqrt{3} + i$",
      "$-2$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "$\\sqrt{3} + i = 2e^(i\\pi /6)$. Cubing gives $8e^(i\\pi /2) =$ 8i.",
    "number": 49
  },
  {
    "type_tag": "M2_M11_Q23",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The complex number z satisfies |z $- 3 -$ 4i| $= 2$. The greatest possible value of |z| is",
    "options": [
      "$5$",
      "$9$",
      "$3$",
      "$7$",
      "$2$"
    ],
    "answer": 3,
    "explanation": "The centre is 5 from the origin and the radius is 2, so the maximum |z| is 7.",
    "number": 50
  },
  {
    "type_tag": "M2_M11_Q24",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "$\\sin^4\\theta$ can be written as",
    "options": [
      "$(3 + 4cos 2\\theta + \\cos 4\\theta )/8$",
      "$(3 - 4cos 2\\theta - \\cos 4\\theta )/8$",
      "$(3 - 4cos 2\\theta + \\cos 4\\theta )/8$",
      "$(1 - \\cos 4\\theta )/4$",
      "$(3 - 4cos 2\\theta + \\cos 4\\theta )/4$"
    ],
    "answer": 2,
    "explanation": "$\\sin^2\\theta = (1 -$ cos $2\\theta )/2$. Squaring and using $\\cos^22\\theta = (1 +$ cos $4\\theta )/2$ gives (3 $-$ 4cos $2\\theta +$ cos $4\\theta )/8$.",
    "number": 51
  },
  {
    "type_tag": "M2_M11_Q25",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The cubic $z^3 + az^2 +$ bz $+ c = 0$ has real coefficients and roots 1 and 2 $+$ 3i. Find c.",
    "options": [
      "$-13$",
      "$13$",
      "$-5$",
      "$5$",
      "$4$"
    ],
    "answer": 0,
    "explanation": "Roots 1, 2 $\\pm$ 3i. Product $= 13 =$ −c, so $c =$ −13.",
    "number": 52
  },
  {
    "type_tag": "M2_M11_Q26",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The matrix of reflection in the line $y = \\frac{x}{\\sqrt{3}}$ maps the point (0, 2) to",
    "options": [
      "$(-\\sqrt{3}, 1)$",
      "$(1, \\sqrt{3})$",
      "$(\\sqrt{3}, -1)$",
      "$(-1, \\sqrt{3})$",
      "$(\\sqrt{3}, 1)$"
    ],
    "answer": 2,
    "explanation": "Reflection in a line at $30^\\circ$ is $\\begin{pmatrix} \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\\\ \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} \\end{pmatrix}. (0, 2)$ maps to $(\\sqrt{3}$, −1).",
    "number": 53
  },
  {
    "type_tag": "M2_M11_Q27",
    "module": "Mathematics 2",
    "topic": "Mathematics 2",
    "difficulty": "Hard",
    "question": "The system $x + y + z = 1, x +$ 2y $+$ 3z $= 4, x +$ 3y $+$ kz $= 6$ has no solution for",
    "options": [
      "$k = 1$",
      "$k = 3$",
      "$k = -5$",
      "$k = 0$",
      "$k = 5$"
    ],
    "answer": 4,
    "explanation": "Row reduction gives (k $-$ 5)z $=$ −1, which has no solution when $k = 5$.",
    "number": 54
  },
  {
    "type_tag": "PHY_M11_Q1",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 3.0 kg block on a rough horizontal table $(\\mu = 0.20)$ is joined by a light string over a smooth pulley to a 2.0 kg mass hanging freely. Once released, the tension in the string is",
    "options": [
      "$12 N$",
      "$20 N$",
      "$14.4 N$",
      "$8.4 N$",
      "$6 N$"
    ],
    "answer": 2,
    "explanation": "Friction $= 6$ N, a $= (20 -$ 6)/5 $= 2.8 m s^{-2}. T =$ 2(10 $- 2.8) = 14.4$ N.",
    "number": 55
  },
  {
    "type_tag": "PHY_M11_Q2",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 2.0 kg trolley moving at 6.0 $m s^{-1}$ collides with a stationary 4.0 kg trolley and the two stick together. The kinetic energy lost in the collision is",
    "options": [
      "$12 J$",
      "$24 J$",
      "$36 J$",
      "$18 J$",
      "$6 J$"
    ],
    "answer": 1,
    "explanation": "$v = \\frac{12}{6} = 2 m s^{-1}$. KE falls from 36 J to 12 J, so 24 J is lost.",
    "number": 56
  },
  {
    "type_tag": "PHY_M11_Q3",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A car travels at 20 $m s^{-1}$ round a frictionless banked circular track of radius 40 m. For no sideslip the banking angle must be",
    "options": [
      "$30^\\circ$",
      "$60^\\circ$",
      "$26.6^\\circ$",
      "$63.4^\\circ$",
      "$45^\\circ$"
    ],
    "answer": 4,
    "explanation": "tan $\\theta = v^2/(rg) = \\frac{400}{400} = 1$, so $\\theta = 45^\\circ$.",
    "number": 57
  },
  {
    "type_tag": "PHY_M11_Q4",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A uniform horizontal beam of mass 20 kg and length 4.0 m rests on supports at its two ends. A 30 kg load is placed 1.0 m from the left end. The reaction at the $right-hand$ support is",
    "options": [
      "$175 N$",
      "$125 N$",
      "$250 N$",
      "$225 N$",
      "$200 N$"
    ],
    "answer": 0,
    "explanation": "Moments about the left end: 4R $= 200 \\times 2 + 300 \\times 1 = 700$, so $R = 175$ N.",
    "number": 58
  },
  {
    "type_tag": "PHY_M11_Q5",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 0.50 kg mass on a spring of constant 200 $N m^{-1}$ oscillates with amplitude 0.10 m. Its maximum speed is",
    "options": [
      "$0.2 m s^{-1}$",
      "$20 m s^{-1}$",
      "$2 m s^{-1}$",
      "$4 m s^{-1}$",
      "$1 m s^{-1}$"
    ],
    "answer": 2,
    "explanation": "$\\omega = \\sqrt{200/0.5} = 20$ rad $s^{-1}. v_max = A\\omega = 2 m s^{-1}$.",
    "number": 59
  },
  {
    "type_tag": "PHY_M11_Q6",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 0.20 kg ball is dropped from 5.0 m and rebounds to 3.2 m. The magnitude of the impulse the floor exerts on the ball is",
    "options": [
      "$0.4 N s$",
      "$1.6 N s$",
      "$2.0 N s$",
      "$3.6 N s$",
      "$18 N s$"
    ],
    "answer": 3,
    "explanation": "Speed before $= 10 m s^{-1}$, after $= 8 m s^{-1}$. Impulse $=$ 0.2(10 $+ 8) = 3.6$ N s.",
    "number": 60
  },
  {
    "type_tag": "PHY_M11_Q7",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "An 800 kg car climbs a slope of 1 in 20 (sin $\\theta = 0.05)$ at a steady 15 $m s^{-1}$ against a constant resistive force of 300 N. The power delivered to the wheels is",
    "options": [
      "$4.5 kW$",
      "$6.0 kW$",
      "$12 kW$",
      "$7.0 kW$",
      "$10.5 kW$"
    ],
    "answer": 4,
    "explanation": "$F = 300 + 800 \\times 10 \\times 0.05 = 700 N. P = 700 \\times 15 = 10.5 kW.$",
    "number": 61
  },
  {
    "type_tag": "PHY_M11_Q8",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "Planet X has 8 times the mass and twice the radius of the Earth. The ratio (escape speed from $X)/(escape$ speed from Earth) is",
    "options": [
      "$2$",
      "$4$",
      "$\\sqrt{2}$",
      "$2\\sqrt{2}$",
      "$8$"
    ],
    "answer": 0,
    "explanation": "$v_esc \\propto \\sqrt{\\frac{M}{R}} = \\sqrt{\\frac{8}{2}} = 2.$",
    "number": 62
  },
  {
    "type_tag": "PHY_M11_Q9",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "Satellite A orbits a planet at radius r with period T. Satellite B orbits the same planet at radius 4r. The period of B is",
    "options": [
      "$4T$",
      "$8T$",
      "$16T$",
      "$2T$",
      "$64T$"
    ],
    "answer": 1,
    "explanation": "$T^2 \\propto r^3$, so T $\\propto 4^(\\frac{3}{2}) = 8$.",
    "number": 63
  },
  {
    "type_tag": "PHY_M11_Q10",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 6.0 V battery of negligible internal resistance is connected to a 4.0 $\\Omega$ resistor in series with a parallel pair of 6.0 $\\Omega$ and 3.0 $\\Omega$ resistors. The current through the 6.0 $\\Omega$ resistor is",
    "options": [
      "$\\frac{2}{3} A$",
      "$1 A$",
      "$\\frac{1}{3} A$",
      "$0.5 A$",
      "$\\frac{1}{6} A$"
    ],
    "answer": 2,
    "explanation": "The parallel pair is 2 $\\Omega$, total 6 $\\Omega$, I $= 1$ A. The pd across the pair is 2 V, so $I(6 \\Omega ) = \\frac{1}{3}$ A.",
    "number": 64
  },
  {
    "type_tag": "PHY_M11_Q11",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 100 $\\mu F$ capacitor charged to 12 V discharges through a 50 $k\\Omega$ resistor. $(e^{-1} = 0.37)$ The potential difference across it after 5.0 s is",
    "options": [
      "$6.0 V$",
      "$8.8 V$",
      "$1.6 V$",
      "$4.4 V$",
      "$0 V$"
    ],
    "answer": 3,
    "explanation": "$\\tau =$ RC $= 5$ s. $V = 12e^{-1} \\approx 4.4$ V.",
    "number": 65
  },
  {
    "type_tag": "PHY_M11_Q12",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A flat coil of 200 turns and area 0.010 $m^2$ has its plane perpendicular to a uniform field that falls steadily from 0.50 T to zero in 0.050 s. The average induced emf is",
    "options": [
      "$2 V$",
      "$100 V$",
      "$0.5 V$",
      "$10 V$",
      "$20 V$"
    ],
    "answer": 4,
    "explanation": "$\\varepsilon = NA\\Delta B/\\Delta t = 200 \\times 0.010 \\times 0.50/0.050 = 20 V.$",
    "number": 66
  },
  {
    "type_tag": "PHY_M11_Q13",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "An ideal transformer has 1150 turns on its primary, connected to 230 V a.c., and its secondary delivers 2.0 A at 12 V. The primary current is",
    "options": [
      "$0.10 A$",
      "$2.0 A$",
      "$38 A$",
      "$0.26 A$",
      "$10 A$"
    ],
    "answer": 0,
    "explanation": "Output power 24 $W =$ input power. I $= \\frac{24}{230} \\approx 0.10$ A.",
    "number": 67
  },
  {
    "type_tag": "PHY_M11_Q14",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A string of length 1.2 m fixed at both ends vibrates in its third harmonic at 150 Hz. The speed of waves on the string is",
    "options": [
      "$180 m s^{-1}$",
      "$120 m s^{-1}$",
      "$360 m s^{-1}$",
      "$80 m s^{-1}$",
      "$240 m s^{-1}$"
    ],
    "answer": 1,
    "explanation": "$\\lambda = 2L/3 = 0.80 m. v = f\\lambda = 120 m s^{-1}.$",
    "number": 68
  },
  {
    "type_tag": "PHY_M11_Q15",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "Light of wavelength 600 nm is incident normally on a diffraction grating with 500 lines per mm. The total number of bright maxima seen (including the central one) is",
    "options": [
      "$6$",
      "$5$",
      "$7$",
      "$3$",
      "$9$"
    ],
    "answer": 2,
    "explanation": "$d = 2000$ nm and $n \\le \\frac{2000}{600} = 3.3$, so orders 0, $\\pm 1, \\pm 2, \\pm 3: 7$ maxima.",
    "number": 69
  },
  {
    "type_tag": "PHY_M11_Q16",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A metal has threshold wavelength 620 nm and is illuminated with light of wavelength 310 nm. The maximum kinetic energy of the photoelectrons is",
    "options": [
      "$4.0 eV$",
      "$2.0 eV$",
      "$6.0 eV$",
      "$1.0 eV$",
      "$0.5 eV$"
    ],
    "answer": 1,
    "explanation": "The photon has 1240/310 $= 4.0$ eV and $\\varphi = \\frac{1240}{620} = 2.0$ eV, so KE $= 2.0$ eV.",
    "number": 70
  },
  {
    "type_tag": "PHY_M11_Q17",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "An electron travels at 2.0 $\\times 10^6 m s^{-1}$ perpendicular to a uniform magnetic field of 1.0 mT. The radius of its circular path is approximately",
    "options": [
      "$11 cm$",
      "$0.11 cm$",
      "$2.3 cm$",
      "$1.1 cm$",
      "$5.7 cm$"
    ],
    "answer": 3,
    "explanation": "$r = mv/(eB) = \\frac{9.1 \\times 10^{-31} \\times 2 \\times 10^6}{1.6 \\times 10^{-19} \\times 10^{-3}} \\approx 0.011 m$.",
    "number": 71
  },
  {
    "type_tag": "PHY_M11_Q18",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A uniform wire of resistance 5.0 $\\Omega$ is drawn out to three times its original length with no change in volume or resistivity. Its new resistance is",
    "options": [
      "$15 \\Omega$",
      "$30 \\Omega$",
      "$\\frac{5}{3} \\Omega$",
      "$25 \\Omega$",
      "$45 \\Omega$"
    ],
    "answer": 4,
    "explanation": "R $\\propto L^2$ at constant volume, so $R = 9 \\times 5 = 45 \\Omega$.",
    "number": 72
  },
  {
    "type_tag": "PHY_M11_Q19",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 0.020 $m^3$ container holds an ideal gas at 3.0 $\\times 10^5$ Pa and 300 K. The number of molecules is approximately",
    "options": [
      "$1.4 \\times 10^{24}$",
      "$1.4 \\times 10^{22}$",
      "$2.4 \\times 10^{24}$",
      "$6.0 \\times 10^{23}$",
      "$1.4 \\times 10^{26}$"
    ],
    "answer": 0,
    "explanation": "$N = pV/(kT) = (3.0 \\times 10^5 \\times$ 0.020)/(1.38 $\\times 10^{-23} \\times 300) \\approx 1.4 \\times 10^{24}$.",
    "number": 73
  },
  {
    "type_tag": "PHY_M11_Q20",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "0.10 kg of ice at 0 $^\\circC$ is added to 0.50 kg of water at 40 $^\\circC$ in an insulated container. (Specific heat capacity of water $= 4200 J kg^{-1} K^{-1}$; specific latent heat of fusion of ice $= 3.34 \\times 10^5 J kg^{-1}.)$ The final temperature is approximately",
    "options": [
      "$24 ^\\circC$",
      "$20 ^\\circC$",
      "$16 ^\\circC$",
      "$28 ^\\circC$",
      "$12 ^\\circC$"
    ],
    "answer": 1,
    "explanation": "0.50 $\\times 4200 \\times (40 -$ T) $= 0.10 \\times 3.34 \\times 10^5 + 0.10 \\times 4200 \\times$ T gives T $\\approx 20 ^\\circC$.",
    "number": 74
  },
  {
    "type_tag": "PHY_M11_Q21",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "The r.m.s. speed of nitrogen molecules (molar mass 0.028 kg $mol^{-1})$ at 300 K is approximately",
    "options": [
      "$370 m s^{-1}$",
      "$730 m s^{-1}$",
      "$520 m s^{-1}$",
      "$5200 m s^{-1}$",
      "$1030 m s^{-1}$"
    ],
    "answer": 2,
    "explanation": "$v = \\sqrt{3RT/M} = \\sqrt{3 \\times 8.31 \\times 300/0.028} \\approx 520 m s^{-1}.$",
    "number": 75
  },
  {
    "type_tag": "PHY_M11_Q22",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "Charges of +2.0 $\\mu C$ and −2.0 $\\mu C$ are 0.20 m apart. The electric field strength at the midpoint between them is",
    "options": [
      "$1.8 \\times 10^6 N C^{-1}$",
      "$0$",
      "$7.2 \\times 10^6 N C^{-1}$",
      "$3.6 \\times 10^6 N C^{-1}$",
      "$3.6 \\times 10^5 N C^{-1}$"
    ],
    "answer": 3,
    "explanation": "Each charge gives (9 $\\times 10^9 \\times 2 \\times 10^{-6})/0.1^2 = 1.8 \\times 10^6 N C^{-1}$, and both fields point the same way: 3.6 $\\times 10^6$.",
    "number": 76
  },
  {
    "type_tag": "PHY_M11_Q23",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A sample initially contains 1.0 $\\times 10^{12}$ nuclei of an isotope with $half-life 10$ minutes. The activity after 30 minutes is approximately",
    "options": [
      "$1.2 \\times 10^9 Bq$",
      "$3.9 \\times 10^8 Bq$",
      "$1.9 \\times 10^7 Bq$",
      "$5.8 \\times 10^8 Bq$",
      "$1.4 \\times 10^8 Bq$"
    ],
    "answer": 4,
    "explanation": "$A_0 = \\lambda N = (0.693/600) \\times 10^{12} \\approx 1.16 \\times 10^9$ Bq. After 3 $half-lives, \\div 8 \\approx 1.4 \\times 10^8$ Bq.",
    "number": 77
  },
  {
    "type_tag": "PHY_M11_Q24",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "The mass defect of a $helium-4$ nucleus is 0.0304 u. The binding energy per nucleon is approximately",
    "options": [
      "$7.1 MeV$",
      "$28.3 MeV$",
      "$14.2 MeV$",
      "$3.5 MeV$",
      "$0.0076 MeV$"
    ],
    "answer": 0,
    "explanation": "BE $= 0.0304 \\times 931.5 = 28.3$ MeV. Per nucleon $= 28.3/4 \\approx 7.1$ MeV.",
    "number": 78
  },
  {
    "type_tag": "PHY_M11_Q25",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A 1000 kg satellite is raised from the Earth's surface to a circular orbit of radius twice the Earth's radius. (Surface $g = 10 N kg^{-1}, R = 6.4 \\times 10^6 m.)$ The increase in its gravitational potential energy is",
    "options": [
      "$6.4 \\times 10^{10} J$",
      "$3.2 \\times 10^{10} J$",
      "$1.6 \\times 10^{10} J$",
      "$6.4 \\times 10^9 J$",
      "$3.2 \\times 10^9 J$"
    ],
    "answer": 1,
    "explanation": "$\\Delta E = GMm/(2R) = gRm/2 = 10 \\times 6.4 \\times 10^6 \\times \\frac{1000}{2} = 3.2 \\times 10^{10}$ J.",
    "number": 79
  },
  {
    "type_tag": "PHY_M11_Q26",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "A gas expands at a constant pressure of 2.0 $\\times 10^5$ Pa from 1.0 L to 4.0 L while absorbing 900 J of heat. The change in its internal energy is",
    "options": [
      "$900 J$",
      "$1500 J$",
      "$300 J$",
      "$600 J$",
      "$-300 J$"
    ],
    "answer": 2,
    "explanation": "$W = p\\Delta V = 2 \\times 10^5 \\times 3 \\times 10^{-3} = 600 J. \\Delta U = 900 - 600 = 300 J.$",
    "number": 80
  },
  {
    "type_tag": "PHY_M11_Q27",
    "module": "Physics",
    "topic": "Physics",
    "difficulty": "Hard",
    "question": "Star B has half the radius and twice the surface temperature of star A. The ratio of luminosities $L_B/L_A$ is",
    "options": [
      "$8$",
      "$16$",
      "$2$",
      "$4$",
      "$1$"
    ],
    "answer": 3,
    "explanation": "$L \\propto R^2T^4 = (\\frac{1}{2})^2 \\times 2^4 = 4.$",
    "number": 81
  }
];
