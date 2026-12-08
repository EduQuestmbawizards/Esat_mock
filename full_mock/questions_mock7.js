const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M7_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Simplify $(3x^2y)(4xy^3) \\div (6xy^2)$.",
    "options": [
      "$12x^2y^2$",
      "$2x^2y^2$",
      "$2x^2y^4$",
      "$2xy^2$",
      "$x^2y^2$"
    ],
    "answer": 1,
    "explanation": "Numerator: $12x^3y^4$. Dividing by $6xy^2$ gives $2x^2y^2$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Solve $(x +$ 1)/(x $-$ $2) = 3$.",
    "options": [
      "$x = \\frac{5}{2}$",
      "$x = 4$",
      "$x = 7$",
      "$x = 3$",
      "$x = \\frac{7}{2}$"
    ],
    "answer": 4,
    "explanation": "$x + 1 =$ $3(x -$ $2) = 3x - 6$, so $2x = 7$ and $x = \\frac{7}{2}$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The sum of the first $n$ terms of an arithmetic series is Sₙ $= 3n^2 + 2n$. Find the 10th term.",
    "options": [
      "$54$",
      "$65$",
      "$62$",
      "$320$",
      "$59$"
    ],
    "answer": 4,
    "explanation": "$u_{10} = S_{10} - S_9 = (300 +$ $20) - (243 +$ $18) = 320 - 261 = 59$.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Find the coefficient of $x^2$ in the expansion of $(2 - x)^5$.",
    "options": [
      "$-80$",
      "$40$",
      "$80$",
      "$160$",
      "$10$"
    ],
    "answer": 2,
    "explanation": "The $x^2$ term is $C(5,2)(2)^3(-x)^2 = 10 \\times 8 \\times x^2 = 80x^2$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The line $y = 2x - 1$ meets the curve $y = x^2 - 4x + 4$ at two points. The sum of their y-coordinates is",
    "options": [
      "$6$",
      "$14$",
      "$10$",
      "$12$",
      "$8$"
    ],
    "answer": 2,
    "explanation": "$x^2 - 4x + 4 = 2x - 1$ gives $x^2 - 6x + 5 = 0$, so $x = 1$ or 5. The points are (1, 1) and (5, 9), and $1 + 9 = 10$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "How many integers $x$ satisfy $x^2 < 20$?",
    "options": [
      "$8$",
      "$10$",
      "$9$",
      "$11$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "$-\\sqrt{20} < x < \\sqrt{20}$, i.e. about $-4.47 < x < 4.47$. The integers are $-4$, $-3$, …, 4: nine values.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Evaluate the sum of $(3r +$ 2) for $r = 1$ to 10.",
    "options": [
      "$185$",
      "$165$",
      "$175$",
      "$200$",
      "$335$"
    ],
    "answer": 0,
    "explanation": "$\\Sigma 3r = 3 \\times 55 = 165$ and $\\Sigma 2 = 20$, so the total is 185.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "A polynomial p(x) leaves remainder 5 when divided by $(x -$ 1) and remainder $-3$ when divided by $(x +$ 2). The remainder when p(x) is divided by $(x -$ $1)(x +$ 2) is",
    "options": [
      "$\\frac{7x + 8}{3}$",
      "$\\frac{8x - 7}{3}$",
      "$3x + 2$",
      "$\\frac{8x + 7}{3}$",
      "$\\frac{5x + 7}{3}$"
    ],
    "answer": 3,
    "explanation": "The remainder is $ax + b$. $p(1) = 5$ gives $a + b = 5$; $p(-2) = -3$ gives $-2a + b = -3$. Subtract: $3a = 8$, so $a = \\frac{8}{3}$ and $b = \\frac{7}{3}$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M7_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Solve $\\log_2(3x +$ $1) - \\log_2(x -$ $1) = 2$.",
    "options": [
      "$x = 3$",
      "$x = 1$",
      "$x = 4$",
      "$x = 5$",
      "$x = 7$"
    ],
    "answer": 3,
    "explanation": "$(3x +$ 1)/(x $-$ $1) = 4$, so $3x + 1 = 4x - 4$ and $x = 5$. Check: $\\log_216 - \\log_24 = 2$.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Easy",
    "question": "The exact value of $\\sin 45^\\circ \\cos 45^\\circ$ is",
    "options": [
      "$\\frac{1}{2}$",
      "$\\sqrt{2}/2$",
      "$1$",
      "$\\frac{1}{4}$",
      "$\\sqrt{2}/4$"
    ],
    "answer": 0,
    "explanation": "$(\\sqrt{2}/2)(\\sqrt{2}/2) = \\frac{2}{4} = \\frac{1}{2}$.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A sector has radius 6 cm and angle 2 radians. Its area is",
    "options": [
      "$12 \\text{cm}^2$",
      "$72 \\text{cm}^2$",
      "$36 \\text{cm}^2$",
      "$18 \\text{cm}^2$",
      "$6 \\text{cm}^2$"
    ],
    "answer": 2,
    "explanation": "$Area = ½r^2\\theta =$ ½ $\\times 36 \\times 2 = 36 cm^2$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "Find the sum of all solutions of $\\cos x = \\sqrt{3}/2$ in the range $0 \\le x < 2\\pi$.",
    "options": [
      "$\\pi$",
      "$3\\pi$",
      "$\\frac{4\\pi}{3}$",
      "$\\frac{7\\pi}{6}$",
      "$2\\pi$"
    ],
    "answer": 4,
    "explanation": "The solutions are $x = \\pi /6$ and $x = \\frac{11\\pi}{6}$. Their sum is $\\frac{12\\pi}{6} = 2\\pi$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The perpendicular distance from the point (4, 1) to the line $3x - 4y + 5 = 0$ is",
    "options": [
      "$13$",
      "$\\frac{13}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{1}{5}$",
      "$\\frac{5}{13}$"
    ],
    "answer": 1,
    "explanation": "$d = |3(4) -$ $4(1) + 5|/√(9 +$ $16) = \\frac{13}{5}$.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The radius of the circle $x^2 + y^2 + 4x - 6y - 3 = 0$ is",
    "options": [
      "$16$",
      "$5$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "Complete the square: $(x + 2)^2 + (y - 3)^2 = 3 + 4 + 9 = 16$, so the radius is 4.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The tangent to the circle $x^2 + y^2 = 25$ at the point $(-3$, 4) has equation",
    "options": [
      "$-3x + 4y = 25$",
      "$3x - 4y = 25$",
      "$3x + 4y = 25$",
      "$4x + 3y = 25$",
      "$-3x + 4y = 5$"
    ],
    "answer": 0,
    "explanation": "The tangent at $(x_1$, $y_1)$ is $xx_1 + yy_1 = 25$, giving $-3x + 4y = 25$. (Check: gradient of radius $= -\\frac{4}{3}$, so tangent gradient $= \\frac{3}{4}.)$",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A triangle has two sides of length 8 and 10 and an area of 20. The possible values of the included angle are",
    "options": [
      "$30^\\circ \\text{only}$",
      "$30^\\circ or 150^\\circ$",
      "$60^\\circ or 120^\\circ$",
      "$45^\\circ or 135^\\circ$",
      "$150^\\circ \\text{only}$"
    ],
    "answer": 1,
    "explanation": "$Area =$ ½(8)(10) $\\sin \\theta = 20$ gives $\\sin \\theta = \\frac{1}{2}$, so $\\theta = 30^\\circ$ or $150^\\circ$.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "$\\frac{1 - \\cos 2x}{\\sin} 2x$ simplifies to",
    "options": [
      "cot $x$",
      "2 $\\tan x$",
      "$\\sin x$",
      "$\\tan 2x$",
      "$\\tan x$"
    ],
    "answer": 4,
    "explanation": "Numerator $= 2\\sin^2x$ and denominator $= 2 \\sin x \\cos x$. The ratio is $\\sin \\frac{x}{\\cos} x = \\tan x$.",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_T_M7_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A triangle has sides 5, 6 and 7. The cosine of its largest angle is",
    "options": [
      "$\\frac{5}{7}$",
      "$\\frac{1}{5}$",
      "$\\frac{19}{35}$",
      "$\\frac{1}{7}$",
      "$\\frac{3}{5}$"
    ],
    "answer": 1,
    "explanation": "The largest angle is opposite the side of length 7: $\\cos = (25 + 36 -$ 49)/(2 $\\times 5 \\times$ $6) = \\frac{12}{60} = \\frac{1}{5}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Evaluate $\\int_{1}^{2} x^{-2} \\, dx$.",
    "options": [
      "$1$",
      "$\\frac{3}{2}$",
      "$-\\frac{1}{2}$",
      "$\\frac{1}{2}$",
      "$2$"
    ],
    "answer": 3,
    "explanation": "$[-\\frac{1}{x}]$ from 1 to $2 = -\\frac{1}{2} + 1 = \\frac{1}{2}$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Find $\\, \\frac{dy}{\\}, dx$ at $x = 0$ when $y = (2x + 1)^4$.",
    "options": [
      "$8$",
      "$4$",
      "$2$",
      "$16$",
      "$1$"
    ],
    "answer": 0,
    "explanation": "$\\, \\frac{dy}{\\}, dx =$ $4(2x + 1)^3 \\times 2 =$ $8(2x + 1)^3$. At $x = 0$: 8.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "For $x > 0$, the minimum value of $y = x + \\frac{4}{x}$ is",
    "options": [
      "$2$",
      "$5$",
      "$8$",
      "$4$",
      "$0$"
    ],
    "answer": 3,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 1 - \\frac{4}{x^2} = 0$ gives $x = 2$. $\\frac{d^2y}{\\}, dx^2 = \\frac{8}{x^3} > 0$ so it is a minimum: $y = 2 + 2 = 4$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "Find the area under $y = \\sqrt{x}$ between $x = 1$ and $x = 4$.",
    "options": [
      "$\\frac{16}{3}$",
      "$\\frac{7}{3}$",
      "$\\frac{2}{3}$",
      "$3$",
      "$\\frac{14}{3}$"
    ],
    "answer": 4,
    "explanation": "$\\int x^{1/2} \\, dx$ $= (\\frac{2}{3})x^{3/2}$. From 1 to 4: $(\\frac{2}{3})(8 -$ $1) = \\frac{14}{3}$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The tangent to $y = \\frac{1}{x}$ at the point where $x = 2$ has equation",
    "options": [
      "$x - 4y = 0$",
      "$x + 4y = 4$",
      "$4x + y = 5$",
      "$x + 2y = 3$",
      "$4y - x = 0$"
    ],
    "answer": 1,
    "explanation": "$y' = -\\frac{1}{x^2} = -\\frac{1}{4}$ at $x = 2$, and $y = \\frac{1}{2}$. $y - \\frac{1}{2} = -\\frac{x - 2}{4}$ gives $4y - 2 = -x + 2$, i.e. $x + 4y = 4$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "A and $B$ are independent events with $P(A) = 0.3$ and $P(B) = 0.5$. Find $P(A \\cup$ B).",
    "options": [
      "$0.65$",
      "$0.8$",
      "$0.15$",
      "$0.35$",
      "$0.5$"
    ],
    "answer": 0,
    "explanation": "$P(A \\cap$ $B) = 0.3 \\times 0.5 = 0.15$. $P(A \\cup$ $B) = 0.3 + 0.5 - 0.15 = 0.65$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "A committee of 3 people is chosen at random from 5 boys and 4 girls. The probability that it contains at least one girl is",
    "options": [
      "$\\frac{5}{42}$",
      "$\\frac{2}{3}$",
      "$\\frac{37}{42}$",
      "$\\frac{11}{12}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 2,
    "explanation": "P(no girls) $= C\\frac{5,3}{C}(9,3) = \\frac{10}{84} = \\frac{5}{42}$. So P(at least one girl) $= 1 - \\frac{5}{42} = \\frac{37}{42}$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x\\sqrt{1 + x^2} \\, dx$.",
    "options": [
      "$\\frac{2\\sqrt{2} - 1}{3}$",
      "$2\\sqrt{2}/3$",
      "$\\frac{\\sqrt{2} - 1}{3}$",
      "$\\frac{2\\sqrt{2} + 1}{3}$",
      "$\\frac{7}{3}$"
    ],
    "answer": 0,
    "explanation": "With $u = 1 + x^2$: ∫ $= (\\frac{1}{3})[(1 + x^2)^{3/2}]$ from 0 to $1 = (\\frac{1}{3})(2\\sqrt{2} -$ 1).",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M7_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "The shortest distance from the point (0, 3) to the curve $y = x^2$ is",
    "options": [
      "$\\frac{11}{4}$",
      "$\\sqrt{11}/2$",
      "$\\sqrt{11}$",
      "$\\frac{3}{2}$",
      "$\\sqrt{5}/2$"
    ],
    "answer": 1,
    "explanation": "$d^2 = x^2 + (x^2 - 3)^2 = x^4 - 5x^2 + 9$. Setting the derivative $4x^3 - 10x = 0$ gives $x^2 = \\frac{5}{2}$. Then $d^2 = \\frac{25}{4} - \\frac{25}{2} + 9 = \\frac{11}{4}$, so $d = \\sqrt{11}/2$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Easy",
    "question": "Find $\\frac{d}{\\}, dx$ (tan x) at $x = \\pi /4$.",
    "options": [
      "$1$",
      "$\\sqrt{2}$",
      "$\\frac{1}{2}$",
      "$2$",
      "$2\\sqrt{2}$"
    ],
    "answer": 3,
    "explanation": "$\\frac{d}{\\}, dx \\tan x = \\sec^2x$. At $\\pi /4$, $\\sec^2(\\pi /4) = \\frac{1}{\\cos^2}(\\pi /4) = 2$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{1} \\frac{1}{2x + 1} \\, dx$.",
    "options": [
      "$\\ln$ 3",
      "½ $\\ln$ 3",
      "⅓ $\\ln$ 3",
      "2 $\\ln$ 3",
      "½ $\\ln$ 2"
    ],
    "answer": 1,
    "explanation": "$\\int \\frac{1}{2x + 1} \\, dx$ $=$ ½ ln(2x $+$ 1). From 0 to 1: ½ $\\ln$ 3.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{2} \\frac{x}{x^2 + 4} \\, dx$.",
    "options": [
      "$\\ln$ 2",
      "¼ $\\ln$ 2",
      "½ $\\ln$ 8",
      "$\\ln$ 8",
      "½ $\\ln$ 2"
    ],
    "answer": 4,
    "explanation": "$\\int \\frac{x}{x^2 + 4} \\, dx$ $=$ ½ $\\ln(x^2 +$ 4). From 0 to 2: ½(ln $8 - \\ln$ $4) =$ ½ $\\ln$ 2.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Find $\\frac{d}{\\}, dx$ (sin $x$ / x) at $x = \\pi$.",
    "options": [
      "$-\\frac{1}{\\pi}$",
      "$\\frac{1}{\\pi}$",
      "$-\\frac{1}{\\pi} ^2$",
      "$0$",
      "$-\\pi$"
    ],
    "answer": 0,
    "explanation": "Quotient rule: (x $\\cos x - \\sin x)/x^2$. At $x = \\pi$: $\\frac{-\\pi - 0}{\\pi} ^2 = -\\frac{1}{\\pi}$.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "The maximum value of $y = x e^{-x}$ is",
    "options": [
      "$\\frac{1}{e}$",
      "$e$",
      "$1$",
      "$\\frac{1}{e^2}$",
      "$\\frac{2}{e}$"
    ],
    "answer": 0,
    "explanation": "$\\, \\frac{dy}{\\}, dx = e^{-x}(1 -$ $x) = 0$ gives $x = 1$. The sign changes from $+ to -$, so it is a maximum: $y = \\frac{1}{e}$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{\\pi /2} \\sin^3x \\, dx$.",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$",
      "$1$",
      "$\\pi /4$"
    ],
    "answer": 1,
    "explanation": "$\\sin^3x = \\sin$ $x(1 - \\cos^2x)$. With $u = \\cos x$: ∫ $= [-\\cos x + \\cos^\\frac{3x}{3}]$ from 0 to $\\pi /2 = 0 - (-1 + \\frac{1}{3}) = \\frac{2}{3}$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "In the Maclaurin expansion of $\\ln(1 +$ 2x), the coefficient of $x^3$ is",
    "options": [
      "$\\frac{4}{3}$",
      "$\\frac{2}{3}$",
      "$-\\frac{8}{3}$",
      "$2$",
      "$\\frac{8}{3}$"
    ],
    "answer": 4,
    "explanation": "$\\ln(1 +$ $u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} -$ …. With $u = 2x$ the $x^3$ term is $(2x)^\\frac{3}{3} = \\frac{8x^3}{3}$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x^2e^x \\, dx$.",
    "options": [
      "$e - 1$",
      "$2 - e$",
      "$\\frac{e}{3}$",
      "$e - 2$",
      "$e + 2$"
    ],
    "answer": 3,
    "explanation": "By parts twice: $\\int x^2e^x \\, dx$ $= e^x(x^2 - 2x +$ 2). From 0 to 1: $e(1) - 2 = e - 2$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M7_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region under $y = \\sin x$ between $x = 0$ and $x = \\pi$ is rotated through $2\\pi$ about the x-axis. The volume generated is",
    "options": [
      "$\\pi ^2$",
      "$\\pi ^\\frac{2}{2}$",
      "$\\pi /2$",
      "$2\\pi$",
      "$\\pi ^\\frac{2}{4}$"
    ],
    "answer": 1,
    "explanation": "$V =$ π$\\int _0^\\pi \\sin^2x \\, dx$ $= \\pi \\times (\\pi /2) = \\pi ^\\frac{2}{2}$.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The magnitude of the vector (1, $-2$, 2) is",
    "options": [
      "$1$",
      "$5$",
      "$3$",
      "$9$",
      "$\\sqrt{5}$"
    ],
    "answer": 2,
    "explanation": "$√(1 + 4 +$ $4) = 3$.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The unit vector in the direction of (3, 0, 4) is",
    "options": [
      "(3, 0, 4)",
      "$(\\frac{1}{3}, 0, \\frac{1}{4})$",
      "$(\\frac{3}{7}, 0, \\frac{4}{7})$",
      "$(\\frac{3}{5}, 0, \\frac{4}{5})$",
      "$(\\frac{4}{5}, 0, \\frac{3}{5})$"
    ],
    "answer": 3,
    "explanation": "$|(3$, 0, $4)| = 5$, so divide each component by 5.",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The angle between the vectors (1, 1, 0) and (0, 1, 0) is",
    "options": [
      "$45^\\circ$",
      "$30^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$",
      "$135^\\circ$"
    ],
    "answer": 0,
    "explanation": "$\\cos \\theta = 1/(\\sqrt{2} \\times$ $1) = \\frac{1}{\\sqrt{2}}$, so $\\theta = 45^\\circ$.",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The line $r = (1$, 2, $3) +$ t(2, $-1$, 1) passes through the point (5, 0, k). Find $k$.",
    "options": [
      "$4$",
      "$6$",
      "$5$",
      "$3$",
      "$7$"
    ],
    "answer": 2,
    "explanation": "$x$: $1 + 2t = 5$ gives $t = 2$. Check $y$: $2 - 2 = 0$. $z$: $3 + 2 = 5$, so $k = 5$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The plane through (1, 1, 1), (2, 1, 0) and (1, 3, 2) has equation",
    "options": [
      "$2x + y + 2z = 5$",
      "$x - y + z = 1$",
      "$2x - y + 2z = 3$",
      "$2x - y - 2z = -1$",
      "$x + 2y + z = 4$"
    ],
    "answer": 2,
    "explanation": "$AB = (1$, 0, $-1)$ and $AC = (0$, 2, 1). $AB \\times AC = (2$, $-1$, 2). The plane is $2x - y + 2z = 2 - 1 + 2 = 3$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The triangle with vertices (0, 0, 0), (2, 0, 0) and (0, 3, 4) has area",
    "options": [
      "$10$",
      "$5$",
      "$\\frac{5}{2}$",
      "$7$",
      "$5\\sqrt{2}$"
    ],
    "answer": 1,
    "explanation": "(2, 0, $0) \\times (0$, 3, $4) = (0$, $-8$, 6), with magnitude 10. $Area =$ ½ $\\times 10 = 5$.",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The sine of the angle between the line $r =$ t(1, 2, 2) and the plane $z = 0$ is",
    "options": [
      "$\\sqrt{5}/3$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{\\sqrt{5}}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{2}$"
    ],
    "answer": 3,
    "explanation": "The plane's normal is (0, 0, 1). $\\sin \\theta = |d \\cdot n|/(|d||n|) =$ 2/(3 $\\times$ $1) = \\frac{2}{3}$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The shortest distance between the lines $r =$ s(1, 0, 1) and $r = (1$, 1, $0) +$ t(0, 1, 1) is",
    "options": [
      "$\\frac{2}{\\sqrt{3}}$",
      "$\\frac{2}{3}$",
      "$\\frac{1}{\\sqrt{3}}$",
      "$2$",
      "$\\sqrt{3}/2$"
    ],
    "answer": 0,
    "explanation": "(1, 0, $1) \\times (0$, 1, $1) = (-1$, $-1$, 1), with magnitude $\\sqrt{3}$. The vector between points (1, 1, 0) has dot product $-2$ with it. Distance $= \\frac{2}{\\sqrt{3}}$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M7_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The distance from the origin to the line $r = (2$, 1, $0) +$ t(1, 1, 1) is",
    "options": [
      "$\\sqrt{2}$",
      "$\\sqrt{5}$",
      "$1$",
      "$\\sqrt{3}$",
      "$\\sqrt{2}/2$"
    ],
    "answer": 0,
    "explanation": "A point $F = (2 + t$, $1 + t$, t) has OF $\\cdot (1$, 1, $1) = 3 + 3t = 0$, so $t = -1$ and $F = (1$, 0, $-1)$. $|OF| = \\sqrt{2}$.",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Easy",
    "question": "Simplify $(1 +$ 2i)(3 $-$ i).",
    "options": [
      "$5 - 5i$",
      "$1 + 5i$",
      "$5 + 5i$",
      "$3 + i$",
      "$5 + i$"
    ],
    "answer": 2,
    "explanation": "$3 - i + 6i - 2i^2 = 3 + 5i + 2 = 5 + 5i$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The inverse of the matrix $\\begin{pmatrix} 3 & 2 \\\\ 1 & 1 \\end{pmatrix}$ is",
    "options": [
      "$\\begin{pmatrix} 3 & -2 \\\\ -1 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ 1 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} -1 & 2 \\\\ 1 & -3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -1 \\\\ -2 & 3 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -2 \\\\ -1 & 3 \\end{pmatrix}$"
    ],
    "answer": 4,
    "explanation": "$det = 3 - 2 = 1$. The inverse is $\\begin{pmatrix} 1 & -2 \\\\ -1 & 3 \\end{pmatrix}$.",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "$(1 - i\\sqrt{3})^3$ equals",
    "options": [
      "$8$",
      "$-8i$",
      "$8i$",
      "$2$",
      "$-8$"
    ],
    "answer": 4,
    "explanation": "$1 - i\\sqrt{3} = 2cis(-\\pi /3)$. Cubing: $8cis(-\\pi ) = -8$.",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The eigenvalues of $\\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ are $\\lambda _1 > \\lambda _2$. Find $\\lambda _1 - \\lambda _2$.",
    "options": [
      "$4$",
      "$2$",
      "$3$",
      "$1$",
      "$5$"
    ],
    "answer": 0,
    "explanation": "$(1 - \\lambda )^2 - 4 = 0$ gives $\\lambda = 3$ or $-1$. The difference is $3 - (-1) = 4$.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The roots of $z^2 - 4z + 13 = 0$ each have modulus",
    "options": [
      "$13$",
      "$\\sqrt{13}$",
      "$\\sqrt{5}$",
      "$3$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "$z = 2 \\pm 3i$, so $|z| = √(4 +$ $9) = \\sqrt{13}$. (Also, $\\alpha \\beta = |z|^2 =$ 13.)",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "Given $A =$ $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$, find the column vector $X$ such that $AX = (5$, 11)ᵀ.",
    "options": [
      "(2, 1)ᵀ",
      "$(-2$, $-4)ᵀ$",
      "(1, 1)ᵀ",
      "(1, 2)ᵀ",
      "(3, $-1)ᵀ$"
    ],
    "answer": 3,
    "explanation": "$A^{-1} =$ (1/−2)$\\begin{pmatrix} 4 & -2 \\\\ -3 & 1 \\end{pmatrix}$. $A^{-1}(5$, 11)ᵀ $= (1/-2)(20 - 22$, $-15 +$ 11)ᵀ $= (1$, 2)ᵀ. Check: $1 + 4 = 5$ and $3 + 8 = 11$.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "$(1 + i\\sqrt{3})^9$ equals",
    "options": [
      "$512$",
      "$-512i$",
      "$-512$",
      "$512i$",
      "$-256$"
    ],
    "answer": 2,
    "explanation": "$1 + i\\sqrt{3} = 2cis(\\pi /3)$. Ninth power: $2^9cis(3\\pi ) = 512 \\times (-1) = -512$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The matrix $\\begin{pmatrix} k & 2 \\\\ 3 & k + 1 \\end{pmatrix}$ is singular for",
    "options": [
      "$k = 2 or k = 3$",
      "$k = 2 or k = -3$",
      "$k = -2 or k = 3$",
      "$k = 6 \\text{only}$",
      "$k = -2 or k = -3$"
    ],
    "answer": 1,
    "explanation": "$det =$ $k(k +$ $1) - 6 = k^2 + k - 6 = (k -$ $2)(k +$ $3) = 0$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M7_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The locus of points $z$ satisfying arg(z $-$ $1) = \\pi /4$ is",
    "options": [
      "the full line $y = x - 1$",
      "a circle with centre (1, 0)",
      "the half-line $y = x - 1$ with $x < 1$",
      "$the line y = x + 1$",
      "the half-line from (1, 0) at $45^\\circ$ to the positive x-axis"
    ],
    "answer": 4,
    "explanation": "$z - 1$ has argument $\\pi /4$ so $z$ lies on a ray from 1 in the direction $45^\\circ$: $y = x - 1$ with $x > 1$. The endpoint (1, 0) is excluded.",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A 2 kg block is pulled across a rough floor by a 10 N horizontal force. Friction is 4 N. Its acceleration is",
    "options": [
      "$3 m/s^2$",
      "$5 m/s^2$",
      "$7 m/s^2$",
      "$2 m/s^2$",
      "$1.5 m/s^2$"
    ],
    "answer": 0,
    "explanation": "Resultant $= 10 - 4 = 6$ N. $a = F/m = \\frac{6}{2} = 3 m/s^2$.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A 0.2 kg ball moves at 5 $m/s$. Its kinetic energy is",
    "options": [
      "5 J",
      "1 J",
      "0.5 J",
      "2.5 J",
      "25 J"
    ],
    "answer": 3,
    "explanation": "$KE = ½mv^2 =$ ½ $\\times 0.2 \\times 25 = 2.5$ J.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A stone is thrown vertically upwards at 20 $m/s$. Ignoring air resistance, its maximum height is",
    "options": [
      "40 m",
      "10 m",
      "20 m",
      "2 m",
      "200 m"
    ],
    "answer": 2,
    "explanation": "$h = \\frac{v^2}{2g} = \\frac{400}{20} = 20$ m.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 60 kg skater at rest on frictionless ice throws a 2 kg ball horizontally at 12 $m/s$. The skater's recoil speed is",
    "options": [
      "$0.2 m/s$",
      "$4 m/s$",
      "$0.4 m/s$",
      "$6 m/s$",
      "$0.04 m/s$"
    ],
    "answer": 2,
    "explanation": "Momentum is conserved: $60v = 2 \\times 12$, so $v = 0.4 m/s$.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A spring extends by 5.0 cm when a 2.0 kg mass hangs from it at rest. The energy stored in the spring is",
    "options": [
      "1.0 J",
      "0.5 J",
      "0.25 J",
      "2.0 J",
      "5.0 J"
    ],
    "answer": 1,
    "explanation": "$F = 20$ N so $k = \\frac{20}{0.050} = 400 N/m$. $E = ½kx^2 =$ ½ $\\times 400 \\times 0.0025 = 0.5$ J.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A uniform plank is balanced on a central pivot. A 6 kg mass sits 0.40 m from the pivot on one side. A 4 kg mass is placed on the other side. For balance it must be at a distance of",
    "options": [
      "0.27 m",
      "0.80 m",
      "1.0 m",
      "0.60 m",
      "0.40 m"
    ],
    "answer": 3,
    "explanation": "Moments balance: $6 \\times 0.40 = 4 \\times x$, so $x = 0.60$ m.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 2 kg block is released from rest and slides 5.0 m down a $30^\\circ$ incline against a constant friction force of 3 N. Its speed at the bottom is",
    "options": [
      "$\\sqrt{70} m/s$",
      "$\\sqrt{50} m/s$",
      "$7 m/s$",
      "$\\sqrt{15} m/s$",
      "$\\sqrt{35} m/s$"
    ],
    "answer": 4,
    "explanation": "Component of weight down the slope $= 20 \\sin 30^\\circ = 10$ N. Net force $= 7$ N. $Work = 7 \\times 5 = 35$ $J =$ ½ $\\times 2 \\times v^2$, so $v = \\sqrt{35} \\approx 5.9 m/s$.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A small mass moves round a vertical $loop-the-loop$ track of radius 0.80 m and only just stays in contact with the track at the top. Its speed at the bottom is",
    "options": [
      "$\\sqrt{8} m/s$",
      "$4 m/s$",
      "$\\sqrt{24} m/s$",
      "$8 m/s$",
      "$2\\sqrt{10} m/s$"
    ],
    "answer": 4,
    "explanation": "At the top $v^2 = gr = 8$. Energy: $v_b^2 = v_t^2 + 4gr = 8 + 32 = 40$, so $v_b = \\sqrt{40} = 2\\sqrt{10} m/s (= \\sqrt{5gr})$.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M7_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A force on a 0.5 kg ball, initially at rest, rises uniformly from 0 to 100 N and falls back uniformly to 0 over a total of 0.20 s (a triangular pulse). The final speed of the ball is",
    "options": [
      "$10 m/s$",
      "$40 m/s$",
      "$100 m/s$",
      "$20 m/s$",
      "$5 m/s$"
    ],
    "answer": 3,
    "explanation": "Impulse $= area$ under the graph $=$ ½ $\\times 100 \\times 0.20 = 10$ N s. $v = impulse/m = \\frac{10}{0.5} = 20 m/s$.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Easy",
    "question": "A current of 3.0 A flows for 2.0 minutes. The charge that passes is",
    "options": [
      "6 C",
      "60 C",
      "120 C",
      "360 C",
      "720 C"
    ],
    "answer": 3,
    "explanation": "$Q = It = 3.0 \\times 120 = 360$ C.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "An appliance is rated 1.2 kW at 230 V. Fuses of 3 A, 5 A and 13 A are available. The most suitable fuse is",
    "options": [
      "13 A",
      "3 A",
      "5 A",
      "1 A",
      "30 A"
    ],
    "answer": 0,
    "explanation": "$I = \\frac{P}{V} = \\frac{1200}{230} \\approx 5.2$ A. This is above 5 A, so the 13 A fuse is the lowest rated that will not blow in normal use.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A radio wave has frequency 100 MHz. Taking the speed of electromagnetic waves as $3.0 \\times 10^8$ $m/s$, its wavelength is",
    "options": [
      "0.33 m",
      "30 m",
      "3 m",
      "300 m",
      "$3 \\times 10^6 m$"
    ],
    "answer": 2,
    "explanation": "$\\lambda = \\frac{c}{f} =$ $3.0 \\times 10^8$/$1.0 \\times 10^8$ $= 3$ m.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "Light passes from air into a medium of refractive index $\\frac{4}{3}$. The angle of incidence $i$ has $\\sin i = 0.80$. The sine of the angle of refraction is",
    "options": [
      "$0.60$",
      "$0.80$",
      "$1.07$",
      "$0.30$",
      "$0.45$"
    ],
    "answer": 0,
    "explanation": "$n = \\sin \\frac{i}{\\sin} r$, so $\\sin r = 0.\\frac{80}{4/3} = 0.60$.",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A string of length 1.2 m is fixed at both ends and vibrates in its third harmonic. The wavelength is",
    "options": [
      "0.40 m",
      "0.80 m",
      "1.2 m",
      "2.4 m",
      "3.6 m"
    ],
    "answer": 1,
    "explanation": "In the nth harmonic $L = n\\lambda /2$. For $n = 3$: $\\lambda = \\frac{2L}{3} = 0.80$ m.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A flat coil of 100 turns and area 0.020 $m^2$ rotates at 50 revolutions per second in a uniform field of 0.50 T. The peak emf is approximately",
    "options": [
      "31.4 V",
      "314 V",
      "628 V",
      "3.14 V",
      "100 V"
    ],
    "answer": 1,
    "explanation": "$\\omega = 2\\pi \\times 50 = 100\\pi rad/s$. $\\varepsilon _0 = NBA\\omega = 100 \\times 0.50 \\times 0.020 \\times 100\\pi = 100\\pi \\approx 314$ V.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 5.0 μF capacitor discharges through a 2.0 MΩ resistor. (ln $2 =$ 0.69.) The time for the charge to fall to half its initial value is approximately",
    "options": [
      "10 s",
      "14 s",
      "6.9 s",
      "3.5 s",
      "0.69 s"
    ],
    "answer": 2,
    "explanation": "τ $= RC =$ $2.0 \\times 10^6$ $\\times$ $5.0 \\times 10^{-6}$ $= 10$ s. t½ $=$ τ $\\ln$ $2 = 6.9$ s.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Two coherent sources oscillate in phase with wavelength 2.0 cm. A point is 13 cm from one source and 9 cm from the other. At this point the interference is",
    "options": [
      "constructive $(second-order$ maximum)",
      "destructive (second minimum)",
      "constructive $(first-order$ maximum)",
      "destructive (first minimum)",
      "neither, since the sources are in phase"
    ],
    "answer": 0,
    "explanation": "Path difference $= 4$ $cm = 2\\lambda$, a whole number of wavelengths, so the waves arrive in phase: constructive, the second-order maximum.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M7_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A thin converging lens of focal length 10 cm is placed in contact with a thin diverging lens of focal length 20 cm. The combination has focal length",
    "options": [
      "30 cm (converging)",
      "6.7 cm (converging)",
      "20 cm (diverging)",
      "10 cm (converging)",
      "20 cm (converging)"
    ],
    "answer": 4,
    "explanation": "Powers add: $\\frac{1}{0.10} + \\frac{1}{-0.20} = 10 - 5 =$ +5 D, so $f = \\frac{1}{5} = 0.20$ $m = 20$ cm, converging.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q73",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Easy",
    "question": "A 500 W heater warms 2.0 kg of water by 10 K with no heat loss. $(c = 4200$ J $kg^{-1} K^{-1}.)$ The time taken is",
    "options": [
      "84 s",
      "336 s",
      "42 s",
      "168 s",
      "1680 s"
    ],
    "answer": 3,
    "explanation": "Energy $= mc\\Delta T = 2 \\times 4200 \\times 10 = 84$ 000 J. $t = \\frac{E}{P} = 84 \\frac{000}{500} = 168$ s.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q74",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A fixed mass of gas at $1.0 \\times 10^5$ Pa and volume 3.0 $dm^3$ is compressed isothermally to 1.0 $dm^3$. The final pressure is",
    "options": [
      "$3.0 \\times 10^5 \\text{Pa}$",
      "$3.3 \\times 10^4 \\text{Pa}$",
      "$1.0 \\times 10^5 \\text{Pa}$",
      "$9.0 \\times 10^5 \\text{Pa}$",
      "$6.0 \\times 10^5 \\text{Pa}$"
    ],
    "answer": 0,
    "explanation": "Boyle's law: $p_1V_1 = p_2V_2$, so $p_2 =$ $1.0 \\times 10^5$ $\\times \\frac{3.0}{1.0} =$ $3.0 \\times 10^5$ Pa.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q75",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The gravitational field strength at the Earth's surface is g. At a point 3R from the centre of the Earth $(R =$ Earth's radius), the field strength is",
    "options": [
      "$\\frac{g}{3}$",
      "$\\frac{g}{6}$",
      "$\\frac{g}{4}$",
      "$\\frac{g}{16}$",
      "$\\frac{g}{9}$"
    ],
    "answer": 4,
    "explanation": "Field $\\propto \\frac{1}{r^2}$. At 3R it is $\\frac{g}{3^2} = \\frac{g}{9}$.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q76",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A point charge of 4.0 nC is in air. The electric field strength 0.20 m from it is $(k =$ $9 \\times 10^9$ N $m^2 C^{-2})$",
    "options": [
      "$90 N/C$",
      "$900 N/C$",
      "$9000 N/C$",
      "$180 N/C$",
      "$450 N/C$"
    ],
    "answer": 1,
    "explanation": "$E = \\frac{kq}{r^2} =$ $9 \\times 10^9$ $\\times$ $4.0 \\times 10^{-9}$/0.040 $= \\frac{36}{0.040} = 900 N/C$.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q77",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A radioactive sample has $5.0 \\times 10^5$ undecayed nuclei and a decay constant of 0.020 $s^{-1}$. Its activity is",
    "options": [
      "$2.5 \\times 10^7 \\text{Bq}$",
      "$1.0 \\times 10^2 \\text{Bq}$",
      "$1.0 \\times 10^4 \\text{Bq}$",
      "$1.0 \\times 10^6 \\text{Bq}$",
      "$2.0 \\times 10^4 \\text{Bq}$"
    ],
    "answer": 2,
    "explanation": "$A = \\lambda N = 0.020 \\times$ $5.0 \\times 10^5$ $=$ $1.0 \\times 10^4$ Bq.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q78",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The specific latent heat of vaporisation of water is $2.26 \\times 10^6$ $J/kg$. The energy needed to boil away 0.050 kg of water already at 100 $^\\circC$ is",
    "options": [
      "$2.26 \\times 10^6 J$",
      "$1.13 \\times 10^6 J$",
      "$1.13 \\times 10^4 J$",
      "$2.1 \\times 10^4 J$",
      "$1.13 \\times 10^5 J$"
    ],
    "answer": 4,
    "explanation": "$Q = mL = 0.050 \\times$ $2.26 \\times 10^6$ $=$ $1.13 \\times 10^5$ J.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q79",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "In the fusion reaction $^2H + ^3H \\to ^4He + n$ the masses are $^2H$ 2.01410 u, $^3H$ 3.01605 u, $^4He$ 4.00260 u and $n$ 1.00866 u. (1 $u = 931.5$ MeV.) The energy released is approximately",
    "options": [
      "17.6 MeV",
      "1.76 MeV",
      "176 MeV",
      "8.8 MeV",
      "0.019 MeV"
    ],
    "answer": 0,
    "explanation": "Mass before $= 5.03015$ u; after $= 5.01126$ u. Mass defect $= 0.01889$ u. Energy $= 0.01889 \\times 931.5 \\approx 17.6$ MeV.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q80",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "Use $g = 10$ m $s^{-2}$ at the surface and $R =$ $6.4 \\times 10^6$ m. How much does the gravitational potential energy of a 1000 kg satellite increase when it is raised from the surface to a height $R$ above the surface?",
    "options": [
      "$6.4 \\times 10^{10} J$",
      "$3.2 \\times 10^{10} J$",
      "$1.6 \\times 10^{10} J$",
      "$6.4 \\times 10^9 J$",
      "$3.2 \\times 10^9 J$"
    ],
    "answer": 1,
    "explanation": "$\\Delta U = GMm(\\frac{1}{R} - \\frac{1}{2R}) = \\frac{GMm}{2R} = \\frac{mgR}{2}$ (since $GM = gR^2) = 1000 \\times 10 \\times$ $6.4 \\times 10^6$/2 $=$ $3.2 \\times 10^{10}$ J.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_FI_M7_Q81",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "A gas goes round a rectangular p–V cycle with pressures $2 \\times 10^5$ Pa and $4 \\times 10^5$ Pa and volumes 1 $dm^3$ and 3 $dm^3$. The net work done by the gas in one cycle is",
    "options": [
      "800 J",
      "400 J",
      "200 J",
      "600 J",
      "1200 J"
    ],
    "answer": 1,
    "explanation": "Net $work = area$ of the $loop = \\Delta p \\times \\Delta V =$ ($2 \\times 10^5$)($2 \\times 10^{-3}$) $= 400$ J.",
    "number": 81
  }
];
