const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M5_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Solve $3(2x -$ $1) -$ $2(x +$ $4) = 5$.",
    "options": [
      "$x = 3$",
      "$x = 5$",
      "$x = 4$",
      "$x = \\frac{13}{4}$",
      "$x = 2$"
    ],
    "answer": 2,
    "explanation": "Expand: $6x - 3 - 2x - 8 = 5$, so $4x = 16$ and $x = 4$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Find the value of $27^{2/3} \\times 16^{-\\frac{1}{4}}$.",
    "options": [
      "$18$",
      "$\\frac{9}{4}$",
      "$\\frac{3}{2}$",
      "$\\frac{9}{2}$",
      "$\\frac{2}{9}$"
    ],
    "answer": 3,
    "explanation": "$27^{2/3} = 3^2 = 9$ and $16^{-\\frac{1}{4}} = \\frac{1}{2}$, so the product is $\\frac{9}{2}$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Find all $x$ for which $x^2 - 5x - 14 \\ge 0$.",
    "options": [
      "$-2 \\le x \\le 7$",
      "$x \\le -2 or x \\ge 7$",
      "$x \\le 2 or x \\ge 7$",
      "$-7 \\le x \\le 2$",
      "$x \\ge 7 \\text{only}$"
    ],
    "answer": 1,
    "explanation": "$x^2 - 5x - 14 = (x -$ $7)(x +$ 2). The upward parabola is $\\ge 0$ outside its roots: $x \\le -2$ or $x \\ge 7$.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "An arithmetic series has first term 3 and common difference 4. Find the sum of its first 20 terms.",
    "options": [
      "$800$",
      "$840$",
      "$820$",
      "$410$",
      "$1640$"
    ],
    "answer": 2,
    "explanation": "$S_{20} = (\\frac{20}{2})[2(3) +$ 19(4)] $= 10 \\times 82 = 820$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Find the constant term in the expansion of $(x^2 + \\frac{1}{x})^6$.",
    "options": [
      "$20$",
      "$60$",
      "$6$",
      "$15$",
      "$30$"
    ],
    "answer": 3,
    "explanation": "The general term is $C(6,k)(x^2)^{6-k}(\\frac{1}{x})^k = C(6,k)x^{12-3k}$. The exponent is 0 when $k = 4$, giving C(6,4) $= 15$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Solve $2^{x+1} + 2^x = 24$.",
    "options": [
      "$x = 3$",
      "$x = 4$",
      "$x = 2$",
      "$x = 8$",
      "$x = 12$"
    ],
    "answer": 0,
    "explanation": "$2^{x+1} + 2^x = 3 \\times 2^x = 24$, so $2^x = 8$ and $x = 3$.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "An infinite geometric series has a sum to infinity equal to 8 times its second term. Find the sum of all possible values of the common ratio $r$.",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{1}{8}$",
      "$8$",
      "$1$",
      "$-1$"
    ],
    "answer": 3,
    "explanation": "a/(1 $-$ $r) = 8ar$ gives $1 =$ $8r(1 -$ r), i.e. $8r^2 - 8r + 1 = 0$. The roots $\\frac{2 \\pm \\sqrt{2}}{4}$ both satisfy $|r| < 1$, so both are valid. Their sum is $\\frac{8}{8} = 1$.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The remainder when $x^{10} - 2x + 3$ is divided by $x^2 - 1$ is",
    "options": [
      "$2x + 4$",
      "$-2x + 2$",
      "$-2x + 4$",
      "$4x - 2$",
      "$-x + 3$"
    ],
    "answer": 2,
    "explanation": "Remainder is $ax + b$. At $x = 1$: $a + b = 1 - 2 + 3 = 2$. At $x = -1$: $-a + b = 1 + 2 + 3 = 6$. So $b = 4$, $a = -2$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M5_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Solve $\\log_2(x -$ $1) + \\log_2(x +$ $1) = 3$.",
    "options": [
      "$x = 3$",
      "$x = \\pm 3$",
      "$x = \\sqrt{10}$",
      "$x = 4$",
      "$x = 9$"
    ],
    "answer": 0,
    "explanation": "$\\log_2(x^2 -$ $1) = 3$ so $x^2 = 9$. The logarithms need $x > 1$, so $x = -3$ is rejected and $x = 3$.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Easy",
    "question": "The exact value of $\\cos 150^\\circ$ is",
    "options": [
      "$\\sqrt{3}/2$",
      "$-\\frac{1}{2}$",
      "$\\frac{1}{2}$",
      "$-\\sqrt{2}/2$",
      "$-\\sqrt{3}/2$"
    ],
    "answer": 4,
    "explanation": "$150^\\circ$ is in the second quadrant (cos negative) with reference angle $30^\\circ$, so $\\cos 150^\\circ = -\\cos 30^\\circ = -\\sqrt{3}/2$.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A triangle has two sides of length 7 cm and 8 cm enclosing an angle of $150^\\circ$. Its area is",
    "options": [
      "$28 \\text{cm}^2$",
      "$14 \\text{cm}^2$",
      "$14\\sqrt{3} \\text{cm}^2$",
      "$7 \\text{cm}^2$",
      "$28\\sqrt{3} \\text{cm}^2$"
    ],
    "answer": 1,
    "explanation": "$Area =$ ½ $\\times 7 \\times 8 \\times \\sin 150^\\circ = 28 \\times$ ½ $= 14 cm^2$.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "How many solutions does $\\sin 2x = \\sin x$ have for $0 \\le x < 2\\pi$?",
    "options": [
      "$2$",
      "$4$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "2 $\\sin x \\cos x - \\sin x = 0$ gives $\\sin$ x(2cos $x -$ $1) = 0$. $\\sin x = 0$: $x = 0$, $\\pi$. $\\cos x = \\frac{1}{2}$: $x = \\pi /3$, $\\frac{5\\pi}{3}$. Total 4.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The line $y = x + 1$ meets the circle $x^2 + y^2 = 25$ at A and $B$. The length AB is",
    "options": [
      "$7$",
      "$14$",
      "$5\\sqrt{2}$",
      "$10$",
      "$7\\sqrt{2}$"
    ],
    "answer": 4,
    "explanation": "$x^2 + (x + 1)^2 = 25$ gives $x^2 + x - 12 = 0$, so $x = 3$ or $-4$. Points (3, 4) and $(-4$, $-3)$. $AB = \\sqrt{7^2 + 7^2} = 7\\sqrt{2}$.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "In triangle ABC, $a = 7$, $b = 8$ and $c = 9$. Find $\\cos$ A.",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{11}{21}$",
      "$\\frac{2}{7}$",
      "$\\frac{1}{3}$",
      "$\\frac{3}{4}$"
    ],
    "answer": 0,
    "explanation": "$\\cos$ $A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{64 + 81 - 49}{144} = \\frac{96}{144} = \\frac{2}{3}$.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The point P(7, 1) lies outside the circle $x^2 + y^2 - 6x + 2y + 6 = 0$. The length of a tangent from $P$ to the circle is",
    "options": [
      "$2$",
      "$4$",
      "$8$",
      "$2\\sqrt{5}$",
      "$16$"
    ],
    "answer": 1,
    "explanation": "The circle has centre (3, $-1)$ and $r^2 = 9 + 1 - 6 = 4$. $PC^2 = 4^2 + 2^2 = 20$. $Tangent^2 = PC^2 - r^2 = 16$, so the length is 4. (Equivalently, substitute $P$ into the circle's left side: $49 + 1 - 42 + 2 + 6 =$ 16.)",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "Given that $\\sin x - \\cos x = \\frac{1}{2}$, find $\\sin 2x$.",
    "options": [
      "$\\frac{1}{4}$",
      "$-\\frac{3}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{4}$",
      "$\\frac{3}{4}$"
    ],
    "answer": 4,
    "explanation": "Square both sides: $\\sin^2x - 2 \\sin x \\cos x + \\cos^2x = \\frac{1}{4}$, so $1 - \\sin 2x = \\frac{1}{4}$ and $\\sin 2x = \\frac{3}{4}$.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "In triangle ABC, $AB = 10$, $AC = 7$ and angle $ABC = 30^\\circ$. How many different triangles satisfy these conditions?",
    "options": [
      "$2$",
      "$0$",
      "$1$",
      "$3$",
      "Infinitely many"
    ],
    "answer": 0,
    "explanation": "Sine rule: $\\sin$ $C = 10 \\sin 30^\\frac{\\circ}{7} = \\frac{5}{7} < 1$. Since AC $(7) < AB$ (10) but $AC > AB \\sin 30^\\circ$ (5), C can be acute or obtuse $(\\arcsin(\\frac{5}{7})$ or $180^\\circ - \\arcsin(\\frac{5}{7}))$, and both give valid triangles.",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_T_M5_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A chord subtends an angle of $60^\\circ$ at the centre of a circle of radius 6 cm. The area of the minor segment cut off by the chord is",
    "options": [
      "$6\\pi + 9\\sqrt{3} \\text{cm}^2$",
      "$6\\pi - 9 \\text{cm}^2$",
      "$18\\pi - 9\\sqrt{3} \\text{cm}^2$",
      "$6\\pi - 9\\sqrt{3} \\text{cm}^2$",
      "$6\\pi - 9\\sqrt{3}/2 \\text{cm}^2$"
    ],
    "answer": 3,
    "explanation": "Sector $= (\\frac{60}{360})\\pi (6^2) = 6\\pi$. Triangle $= ½(6^2) \\sin 60^\\circ = 9\\sqrt{3}$. Segment $= sector - triangle = 6\\pi - 9\\sqrt{3}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Find $\\, \\frac{dy}{\\}, dx$ at $x = 2$ when $y = 5x^3 - \\frac{2}{x}$.",
    "options": [
      "$59.5$",
      "$59$",
      "$60.5$",
      "$62$",
      "$60$"
    ],
    "answer": 2,
    "explanation": "$y = 5x^3 - 2x^{-1}$ so $\\, \\frac{dy}{\\}, dx = 15x^2 + 2x^{-2}$. At $x = 2$: $60 + 0.5 = 60.5$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Evaluate $\\int_{0}^{2} (3x^2 - 2x) \\, dx$.",
    "options": [
      "$12$",
      "$8$",
      "$2$",
      "$0$",
      "$4$"
    ],
    "answer": 4,
    "explanation": "$[x^3 - x^2]$ from 0 to $2 = 8 - 4 = 4$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The local minimum point of $y = x^3 - 3x^2$ is",
    "options": [
      "(0, 0)",
      "(1, $-2)$",
      "(2, $-4)$",
      "(2, 4)",
      "$(-2$, $-20)$"
    ],
    "answer": 2,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 3x^2 - 6x = 0$ gives $x = 0$ or 2. $\\frac{d^2y}{\\}, dx^2 = 6x - 6$ is positive at $x = 2$ (minimum), where $y = 8 - 12 = -4$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The normal to $y = x^2$ at the point (2, 4) has equation",
    "options": [
      "$4x - y = 4$",
      "$x + 4y = 18$",
      "$x - 4y = -14$",
      "$4x + y = 12$",
      "$x + 4y = 16$"
    ],
    "answer": 1,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 2x = 4$ at $x = 2$, so the normal gradient is $-\\frac{1}{4}$. $y - 4 = -\\frac{x - 2}{4}$ gives $4y - 16 = -x + 2$, i.e. $x + 4y = 18$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "Find the area enclosed between the curve $y =$ $x(4 -$ x) and the x-axis.",
    "options": [
      "$\\frac{32}{3}$",
      "$\\frac{16}{3}$",
      "$\\frac{64}{3}$",
      "$8$",
      "$16$"
    ],
    "answer": 0,
    "explanation": "The curve meets the axis at $x = 0$ and 4. $Area =$ $\\int _0^4 (4x - x^2) \\, dx$ $= [2x^2 - \\frac{x^3}{3}] = 32 - \\frac{64}{3} = \\frac{32}{3}$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "Two fair dice are thrown. The probability that the sum is a prime number is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{4}{9}$",
      "$\\frac{11}{36}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{12}$"
    ],
    "answer": 4,
    "explanation": "Primes 2, 3, 5, 7, 11 occur in $1 + 2 + 4 + 6 + 2 = 15$ of 36 outcomes. $\\frac{15}{36} = \\frac{5}{12}$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "$P(A) = 0.6$, $P(B |$ $A) = 0.5$ and $P(B |$ $A') = 0.25$. Find $P(A |$ B).",
    "options": [
      "$\\frac{1}{2}$",
      "$\\frac{3}{4}$",
      "$\\frac{3}{5}$",
      "$\\frac{3}{10}$",
      "$\\frac{2}{3}$"
    ],
    "answer": 1,
    "explanation": "$P(A \\cap$ $B) = 0.6 \\times 0.5 = 0.3$. $P(A' \\cap$ $B) = 0.4 \\times 0.25 = 0.1$. $P(B) = 0.4$. $P(A |$ $B) = \\frac{0.3}{0.4} = \\frac{3}{4}$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "A closed cylinder has volume $54\\pi cm^3$. Its minimum possible total surface area is",
    "options": [
      "$54\\pi \\text{cm}^2$",
      "$36\\pi \\text{cm}^2$",
      "$72\\pi \\text{cm}^2$",
      "$108\\pi \\text{cm}^2$",
      "$18\\pi \\text{cm}^2$"
    ],
    "answer": 0,
    "explanation": "$V = \\pi r^2h = 54\\pi$ so $h = \\frac{54}{r^2}$. $S = 2\\pi r^2 + \\frac{108\\pi}{r}$. $S' = 4\\pi r - \\frac{108\\pi}{r^2} = 0$ gives $r^3 = 27$, $r = 3$, $h = 6$. $S = 18\\pi + 36\\pi = 54\\pi$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M5_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "The curve $y = x^3 - 6x^2 + 9x + k$ meets the x-axis at exactly two distinct points. The sum of all possible values of $k$ is",
    "options": [
      "$0$",
      "$4$",
      "$-8$",
      "$-4$",
      "$8$"
    ],
    "answer": 3,
    "explanation": "$y' = 3x^2 - 12x + 9 =$ $3(x -$ $1)(x -$ 3), so the stationary points are at $x = 1$ $(y = 4 +$ k) and $x = 3$ $(y =$ k). Exactly two roots means a stationary point lies on the axis: $k = -4$ or $k = 0$. $Sum = -4$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Easy",
    "question": "Evaluate $\\int from 0 to \\ln 2 of e^{3x} \\, dx$.",
    "options": [
      "$\\frac{8}{3}$",
      "$7$",
      "$\\frac{7}{6}$",
      "$\\frac{7}{3}$",
      "$\\frac{1}{3}$"
    ],
    "answer": 3,
    "explanation": "$[e^{3x}/3]$ from 0 to $\\ln$ $2 = \\frac{8 - 1}{3} = \\frac{7}{3}$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Find $\\frac{d}{\\}, dx [x/(x^2 +$ 1)] at $x = 2$.",
    "options": [
      "$\\frac{3}{25}$",
      "$-\\frac{3}{25}$",
      "$-\\frac{3}{5}$",
      "$\\frac{2}{5}$",
      "$-\\frac{1}{25}$"
    ],
    "answer": 1,
    "explanation": "Quotient rule: $[(x^2 +$ $1) - 2x^2]/(x^2 + 1)^2 = \\frac{1 - x^2}{x^2 + 1}^2$. At $x = 2$: $-\\frac{3}{25}$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{\\pi /2} x \\cos x \\, dx$.",
    "options": [
      "$\\pi /2 + 1$",
      "$\\pi /2 - 1$",
      "$1 - \\pi /2$",
      "$\\pi /2$",
      "$1$"
    ],
    "answer": 1,
    "explanation": "By parts: $\\int x \\cos x \\, dx$ $= x \\sin x + \\cos x$. From 0 to $\\pi /2$: $(\\pi /2 +$ $0) - (0 +$ $1) = \\pi /2 - 1$.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{1} \\frac{2x}{1 + x^2} \\, dx$.",
    "options": [
      "$1$",
      "$\\ln$ 2",
      "2 $\\ln$ 2",
      "½ $\\ln$ 2",
      "$\\pi /4$"
    ],
    "answer": 1,
    "explanation": "The numerator is the derivative of the denominator: [ln(1 $+ x^2)]$ from 0 to $1 = \\ln$ 2.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "A curve satisfies $x^2 + xy + y^2 = 7$. Find $\\, \\frac{dy}{\\}, dx$ at the point (1, 2).",
    "options": [
      "$-\\frac{5}{4}$",
      "$\\frac{4}{5}$",
      "$-1$",
      "$-\\frac{2}{3}$",
      "$-\\frac{4}{5}$"
    ],
    "answer": 4,
    "explanation": "Differentiate: $2x + y + x(\\, \\frac{dy}{\\}, dx) + 2y(\\, \\frac{dy}{\\}, dx) = 0$. At (1, 2): $4 + 5(\\, \\frac{dy}{\\}, dx) = 0$, so $\\, \\frac{dy}{\\}, dx = -\\frac{4}{5}$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "The region under $y = e^x$ between $x = 0$ and $x = 1$ is rotated $2\\pi$ about the x-axis. The volume generated is",
    "options": [
      "$\\pi (e^2 - 1)$",
      "$\\pi (e - 1)$",
      "$\\pi \\frac{e^2}{2}$",
      "$\\pi \\frac{e^2 - 1}{2}$",
      "$\\frac{e^2 - 1}{2}$"
    ],
    "answer": 3,
    "explanation": "$V =$ π$\\int _0^1 e^{2x} \\, dx$ $= \\pi [e^{2x}/2] = \\pi \\frac{e^2 - 1}{2}$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "In the binomial (Maclaurin) expansion of $(1 + x)^{1/2}$, the coefficient of $x^3$ is",
    "options": [
      "$-\\frac{1}{16}$",
      "$\\frac{1}{8}$",
      "$\\frac{1}{48}$",
      "$\\frac{1}{16}$",
      "$\\frac{3}{8}$"
    ],
    "answer": 3,
    "explanation": "Coefficient $= (½)(-½)\\frac{-\\frac{3}{2}{3}}$! $= \\frac{3/8}{6} = \\frac{1}{16}$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{1}^{2} 1/[x(x + 1)] \\, dx$.",
    "options": [
      "$\\ln(\\frac{4}{3})$",
      "$\\ln(\\frac{2}{3})$",
      "$\\ln(\\frac{3}{2})$",
      "$\\ln(\\frac{3}{4})$",
      "$\\ln$ 2"
    ],
    "answer": 0,
    "explanation": "1/[x(x $+$ 1)] $= \\frac{1}{x} -$ 1/(x $+$ 1), so the integral is [ln(x/(x $+$ 1))] from 1 to $2 = \\ln(\\frac{2}{3}) - \\ln(\\frac{1}{2}) = \\ln(\\frac{4}{3})$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M5_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "$\\, \\frac{dy}{\\}, dx = 2xy$ and $y = 3$ when $x = 0$. Find $y$ when $x = 1$.",
    "options": [
      "$3e$",
      "$e^3$",
      "$3e^2$",
      "$6e$",
      "$3 + e$"
    ],
    "answer": 0,
    "explanation": "Separate: $\\int \\, \\frac{dy}{y} = \\int 2x \\, dx$ gives $\\ln y = x^2 + c$. $y(0) = 3$ so $y = 3e^{x^2}$. At $x = 1$, $y = 3e$.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The magnitude of the vector (2, $-3$, 6) is",
    "options": [
      "$11$",
      "$49$",
      "$5$",
      "$3$",
      "$7$"
    ],
    "answer": 4,
    "explanation": "$√(4 + 9 +$ $36) = \\sqrt{49} = 7$.",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The vectors $(\\lambda$, 2, $-1)$ and (3, 1, 4) are perpendicular. Find $\\lambda$.",
    "options": [
      "$\\frac{2}{3}$",
      "$-\\frac{2}{3}$",
      "$2$",
      "$-2$",
      "$\\frac{1}{3}$"
    ],
    "answer": 0,
    "explanation": "Dot product zero: $3\\lambda + 2 - 4 = 0$, so $\\lambda = \\frac{2}{3}$.",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The shortest distance from the point (1, 1, 1) to the line $r =$ t(1, 2, 2) is",
    "options": [
      "$\\sqrt{2}$",
      "$2\\sqrt{2}/3$",
      "$\\frac{1}{3}$",
      "$\\sqrt{3}/3$",
      "$\\sqrt{2}/3$"
    ],
    "answer": 4,
    "explanation": "Distance $= |p \\times d|/|d|$. $p \\times d =$ (1,1,1) $\\times$ (1,2,2) $= (0$, $-1$, 1), magnitude $\\sqrt{2}$. $|d| = 3$. Distance $= \\sqrt{2}/3$.",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "Find $\\cos \\theta$, where $\\theta$ is the angle between the vectors (1, 2, 2) and (3, 0, 4).",
    "options": [
      "$\\frac{11}{45}$",
      "$\\frac{11}{25}$",
      "$\\frac{7}{15}$",
      "$\\frac{4}{5}$",
      "$\\frac{11}{15}$"
    ],
    "answer": 4,
    "explanation": "Dot product $= 3 + 0 + 8 = 11$. Magnitudes 3 and 5. $\\cos \\theta = \\frac{11}{15}$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "A plane passes through (1, 2, 3) and has normal vector (2, $-1$, 2). It meets the x-axis at $x =$",
    "options": [
      "$1$",
      "$2$",
      "$6$",
      "$3$",
      "$-3$"
    ],
    "answer": 3,
    "explanation": "Plane: $2x - y + 2z = 2 - 2 + 6 = 6$. On the x-axis $(y = z =$ 0): $2x = 6$, so $x = 3$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The area of the parallelogram with adjacent sides $a = (1$, 0, 2) and $b = (0$, 3, 1) is",
    "options": [
      "$\\sqrt{26}$",
      "$6$",
      "$\\sqrt{46}$",
      "$7$",
      "$\\sqrt{10}$"
    ],
    "answer": 2,
    "explanation": "$a \\times b = (0 \\cdot 1 - 2 \\cdot 3$, $2 \\cdot 0 - 1 \\cdot 1$, $1 \\cdot 3 - 0 \\cdot 0) = (-6$, $-1$, 3). Magnitude $√(36 + 1 +$ $9) = \\sqrt{46}$.",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The lines $r = (1$, 0, $0) +$ s(1, 1, 0) and $r = (0$, 0, $2) +$ t(0, 1, 1) are skew. The shortest distance between them is",
    "options": [
      "$0$",
      "$1$",
      "$\\frac{1}{\\sqrt{3}}$",
      "$\\sqrt{3}$",
      "$\\frac{2}{\\sqrt{3}}$"
    ],
    "answer": 2,
    "explanation": "$d_1 \\times d_2 = (1$, 1, $0) \\times (0$, 1, $1) = (1$, $-1$, 1), magnitude $\\sqrt{3}$. The vector between the points is $(-1$, 0, 2); its dot product with (1, $-1$, 1) is 1. Distance $= \\frac{1}{\\sqrt{3}}$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The reflection of the point (1, 2, 3) in the plane $x + y + z = 3$ is",
    "options": [
      "(0, 1, 2)",
      "(2, 3, 4)",
      "$(-1$, $-2$, 0)",
      "(1, 2, 3)",
      "$(-1$, 0, 1)"
    ],
    "answer": 4,
    "explanation": "Signed distance factor: $\\frac{1 + 2 + 3 - 3}{3} = 1$ along the unit-less normal (1, 1, 1). The foot is (0, 1, 2); the reflection is (1, 2, $3) -$ 2(1, 1, $1) = (-1$, 0, 1).",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M5_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The line $r = (1$, 1, $1) +$ t(1, $-1$, 2) meets the plane $2x + y - z = 5$ at the point",
    "options": [
      "(4, $-2$, 7)",
      "$(-1$, 3, $-3)$",
      "$(-2$, 4, $-5)$",
      "(2, 0, 3)",
      "(0, 2, $-1)$"
    ],
    "answer": 2,
    "explanation": "Substitute: $2(1 +$ $t) + (1 -$ $t) - (1 +$ $2t) = 2 - t = 5$, so $t = -3$. The point is $(1 - 3$, $1 + 3$, $1 -$ $6) = (-2$, 4, $-5)$.",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Easy",
    "question": "Simplify $(3 +$ i)/(1 $-$ i).",
    "options": [
      "$1 - 2i$",
      "$1 + 2i$",
      "$2 + 4i$",
      "$2 + i$",
      "$1 + i$"
    ],
    "answer": 1,
    "explanation": "Multiply top and bottom by $(1 +$ i): $(3 +$ $i)\\frac{1 + i}{2} = \\frac{3 + 3i + i - 1}{2} = \\frac{2 + 4i}{2} = 1 + 2i$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "Find the determinant of the matrix with rows (1, 2, 0), (0, 3, 1), (2, 0, 1).",
    "options": [
      "$7$",
      "$-7$",
      "$1$",
      "$5$",
      "$3$"
    ],
    "answer": 0,
    "explanation": "Expand along row 1: $1(3 \\cdot 1 - 1 \\cdot 0) - 2(0 \\cdot 1 - 1 \\cdot 2) + 0 = 3 + 4 = 7$.",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The roots of $z^2 - 2z + 5 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha ^2 + \\beta ^2$.",
    "options": [
      "$6$",
      "$14$",
      "$-6$",
      "$-4$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "$\\alpha + \\beta = 2$ and $\\alpha \\beta = 5$. $\\alpha ^2 + \\beta ^2 = 4 - 10 = -6$. (Check: the roots are $1 \\pm 2i$ and $(1 + 2i)^2 + (1 - 2i)^2 = (-3 +$ $4i) + (-3 -$ $4i) = -6.)$",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The top-right entry of $\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$⁶ is",
    "options": [
      "$12$",
      "$6$",
      "$2$",
      "$64$",
      "$36$"
    ],
    "answer": 0,
    "explanation": "$\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ⁿ $=$ $\\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$. For $n = 6$ the entry is 12.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The smaller eigenvalue of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ is",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$10$"
    ],
    "answer": 1,
    "explanation": "$(4 - \\lambda )(3 - \\lambda ) - 2 = \\lambda ^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda -$ $5) = 0$, so the eigenvalues are 2 and 5.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "One cube root of $8i$ is $\\sqrt{3} + i$. The other two cube roots are",
    "options": [
      "$-\\sqrt{3} - i and 2i$",
      "$\\sqrt{3} - i and -2i$",
      "$-\\sqrt{3} + i and -2i$",
      "$-\\sqrt{3} + i and 2i$",
      "$-\\sqrt{3} - i and -2i$"
    ],
    "answer": 2,
    "explanation": "The roots are $2cis(30^\\circ)$, $2cis(150^\\circ)$ and $2cis(270^\\circ)$: $\\sqrt{3} + i$, $-\\sqrt{3} + i$ and $-2i$.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The locus of points $z$ in the Argand diagram satisfying $|z - 2| = 2|z + 1|$ is",
    "options": [
      "a circle, centre $(-2$, 0), radius 2",
      "a circle, centre (2, 0), radius 2",
      "a circle, centre $(-2$, 0), radius 4",
      "$the line x = 0$",
      "a circle, centre (0, $-2)$, radius 2"
    ],
    "answer": 0,
    "explanation": "$(x - 2)^2 + y^2 =$ 4[(x $+ 1)^2 + y^2]$ gives $3x^2 + 12x + 3y^2 = 0$, i.e. $(x + 2)^2 + y^2 = 4$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "A rotation of $90^\\circ$ anticlockwise about the origin is followed by a reflection in the x-axis. The combined transformation is",
    "options": [
      "a reflection in the line $y = x$",
      "a reflection in the line $y = -x$",
      "a rotation of $90^\\circ$ clockwise",
      "$a rotation of 180^\\circ$",
      "a reflection in the y-axis"
    ],
    "answer": 1,
    "explanation": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ $\\times$ $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ $=$ $\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$, which is the matrix for reflection in $y = -x$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M5_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The system $x + y + z = 6$, $x + 2y + 3z = 14$, $x + 3y + 5z = c$ has infinitely many solutions when $c =$",
    "options": [
      "$20$",
      "$18$",
      "$24$",
      "$22$",
      "$26$"
    ],
    "answer": 3,
    "explanation": "Equation 3 is 2(eq $2) - (eq$ 1) on the left, so consistency needs $c =$ 2(14) $- 6 = 22$. The coefficient determinant is zero, so for $c = 22$ there are infinitely many solutions.",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A ball is dropped from rest from a height of 20 m. Ignoring air resistance, the time taken to reach the ground is",
    "options": [
      "1 s",
      "2 s",
      "4 s",
      "$\\sqrt{2} s$",
      "2.5 s"
    ],
    "answer": 1,
    "explanation": "$s = ½gt^2$: $20 = 5t^2$, so $t^2 = 4$ and $t = 2$ s.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A 0.5 kg ball hits a wall at 12 $m/s$ and rebounds along the same line at 8 $m/s$. The magnitude of the impulse on the ball is",
    "options": [
      "2 N s",
      "4 N s",
      "6 N s",
      "20 N s",
      "10 N s"
    ],
    "answer": 4,
    "explanation": "Change in velocity $= 12 + 8 = 20 m/s$ (direction reverses). Impulse $= 0.5 \\times 20 = 10$ N s.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A car of mass 1200 kg travels at a constant 20 $m/s$ with the engine delivering 24 kW. The total resistive force is",
    "options": [
      "1200 N",
      "120 N",
      "600 N",
      "2400 N",
      "480 000 N"
    ],
    "answer": 0,
    "explanation": "At constant speed the driving force equals the resistance: $F = \\frac{P}{v} = 24 \\frac{000}{20} = 1200$ N.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "Masses of 3 kg and 5 kg hang from the ends of a light string over a smooth light pulley. The tension in the string is",
    "options": [
      "37.5 N",
      "30 N",
      "40 N",
      "50 N",
      "25 N"
    ],
    "answer": 0,
    "explanation": "$a = (5 -$ 3)g/(5 $+$ $3) = 2.5 m/s^2$. For the 3 kg mass: $T - 30 = 3 \\times 2.5$, so $T = 37.5$ N.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A block slides down a rough $30^\\circ$ incline at constant speed. The coefficient of kinetic friction is",
    "options": [
      "$\\frac{1}{2}$",
      "$\\sqrt{3}/2$",
      "$\\frac{1}{\\sqrt{3}}$",
      "$\\sqrt{3}$",
      "$\\frac{1}{\\sqrt{2}}$"
    ],
    "answer": 2,
    "explanation": "Constant speed: mg $\\sin \\theta = \\mu mg \\cos \\theta$, so $\\mu = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A spring of constant 200 $N/m$ is compressed by 0.10 m and used to launch a 0.50 kg mass from rest on a smooth horizontal surface. The launch speed is",
    "options": [
      "$1 m/s$",
      "$4 m/s$",
      "$20 m/s$",
      "$\\sqrt{8} m/s$",
      "$2 m/s$"
    ],
    "answer": 4,
    "explanation": "Elastic energy $= ½kx^2 =$ ½ $\\times 200 \\times 0.01 = 1$ J. $½mv^2 = 1$ gives $v^2 = 4$, so $v = 2 m/s$.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A stone is thrown horizontally at 10 $m/s$ from the top of a 45 m cliff. Ignoring air resistance, its speed on hitting the sea is",
    "options": [
      "$30 m/s$",
      "$40 m/s$",
      "$10\\sqrt{8} m/s$",
      "$10\\sqrt{10} m/s$",
      "$20 m/s$"
    ],
    "answer": 3,
    "explanation": "Vertical speed: $v_y = √(2 \\times 10 \\times$ $45) = 30 m/s$. Horizontal speed stays 10 $m/s$. Speed $= √(100 +$ $900) = 10\\sqrt{10} \\approx 31.6 m/s$.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 0.5 kg ball on a 1.0 m light string is released from rest with the string horizontal. The tension in the string at the lowest point of the swing is",
    "options": [
      "5 N",
      "15 N",
      "10 N",
      "20 N",
      "7.5 N"
    ],
    "answer": 1,
    "explanation": "Energy: $v^2 = 2gL = 20$. At the bottom $T - mg = mv^2/L$, so $T = 5 + 0.5 \\times \\frac{20}{1} = 15$ N $(=$ 3mg).",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M5_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A uniform ladder of length 5 m and mass 20 kg rests with its top against a smooth vertical wall. Its foot is on rough ground 3 m from the wall. The friction force at the foot is",
    "options": [
      "50 N",
      "75 N",
      "100 N",
      "150 N",
      "120 N"
    ],
    "answer": 1,
    "explanation": "The ladder reaches 4 m up the wall $(3-4-5$ triangle). Moments about the foot: wall force $\\times 4 = 200 \\times 1.5$, so the wall force is 75 N. Horizontal balance: friction $= 75$ N.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Easy",
    "question": "A lamp is labelled 12 V, 36 W. Its resistance when working normally is",
    "options": [
      "3 Ω",
      "12 Ω",
      "0.25 Ω",
      "4 Ω",
      "48 Ω"
    ],
    "answer": 3,
    "explanation": "$R = \\frac{V^2}{P} = \\frac{144}{36} = 4$ Ω.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A 6 Ω resistor and a 3 Ω resistor are connected in series across a 12 V supply of negligible internal resistance. The power dissipated in the 3 Ω resistor is",
    "options": [
      "8 W",
      "12 W",
      "$\\frac{16}{3} W (about 5.3 W)$",
      "16 W",
      "48 W"
    ],
    "answer": 2,
    "explanation": "$I =$ 12/(6 $+$ $3) = \\frac{4}{3}$ A. $P = I^2R = (\\frac{16}{9}) \\times 3 = \\frac{16}{3}$ W.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "An ideal transformer has 1000 turns on its primary coil and 50 turns on its secondary. The primary is connected to a 230 V a.c. supply. The secondary voltage is",
    "options": [
      "4600 V",
      "23 V",
      "11.5 V",
      "46 V",
      "5.75 V"
    ],
    "answer": 2,
    "explanation": "$V_s = V_p \\times (N_\\frac{s}{N}_p) = 230 \\times \\frac{50}{1000} = 11.5$ V.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "Light travels from glass of refractive index 1.5 towards a glass–air boundary. The sine of the critical angle is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{2}$",
      "$\\sqrt{3}/2$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "$\\sin$ $C = n_\\frac{air}{n}_glass = \\frac{1}{1.5} = \\frac{2}{3}$.",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A pipe of length 0.85 m is closed at one end and open at the other. Taking the speed of sound as 340 $m/s$, the fundamental frequency is",
    "options": [
      "200 Hz",
      "100 Hz",
      "50 Hz",
      "400 Hz",
      "300 Hz"
    ],
    "answer": 1,
    "explanation": "A closed pipe has a node at the closed end and an antinode at the open end: $L = \\lambda /4$, so $\\lambda = 3.4$ m and $f = \\frac{340}{3.4} = 100$ Hz.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 100 μF capacitor charged to 12 V discharges through a 10 kΩ resistor. Taking $e \\approx 2.7$, the voltage across the capacitor 1.0 s after discharge begins is approximately",
    "options": [
      "1.6 V",
      "7.6 V",
      "6.0 V",
      "8.0 V",
      "4.4 V"
    ],
    "answer": 4,
    "explanation": "τ $= RC = 10^4 \\times 10^{-4} = 1.0$ s. $V = V_0e^{-t/τ} = \\frac{12}{e} \\approx \\frac{12}{2.7} \\approx 4.4$ V.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Two identical cells, each of emf 6 V and internal resistance 1 Ω, are connected in parallel across a 2 Ω resistor. The current in the resistor is",
    "options": [
      "2.4 A",
      "2.0 A",
      "3.0 A",
      "1.5 A",
      "1.2 A"
    ],
    "answer": 0,
    "explanation": "Two identical cells in parallel give emf 6 V with internal resistance 0.5 Ω. $I =$ 6/(2 $+$ 0.5) $= 2.4$ A.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A flat coil of 200 turns and area 0.010 $m^2$ has its plane perpendicular to a magnetic field. The field falls uniformly from 0.50 T to zero in 0.050 s. The average induced emf is",
    "options": [
      "20 V",
      "0.1 V",
      "2 V",
      "5 V",
      "100 V"
    ],
    "answer": 0,
    "explanation": "Flux change per $turn = 0.50 \\times 0.010 =$ $5.0 \\times 10^{-3}$ Wb. $emf = N(\\Delta Φ/\\Delta t) = 200 \\times$ $5.0 \\times 10^{-3}$/0.050 $= 20$ V.",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M5_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "An ambulance siren emits 800 Hz. The ambulance moves directly towards a stationary observer at 20 $m/s$. Taking the speed of sound as 340 $m/s$, the frequency heard is",
    "options": [
      "755 Hz",
      "800 Hz",
      "850 Hz",
      "847 Hz",
      "860 Hz"
    ],
    "answer": 2,
    "explanation": "$f' = f \\times$ v/(v $- v_s) = 800 \\times \\frac{340}{320} = 850$ Hz. (755 Hz would be heard if it were moving away.)",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q73",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Easy",
    "question": "A 0.50 kg metal block is heated by 2.0 kJ and its temperature rises by 8.0 K. Its specific heat capacity is",
    "options": [
      "$500 J \\text{kg}^{-1} K^{-1}$",
      "$250 J \\text{kg}^{-1} K^{-1}$",
      "$2000 J \\text{kg}^{-1} K^{-1}$",
      "$32 J \\text{kg}^{-1} K^{-1}$",
      "$125 J \\text{kg}^{-1} K^{-1}$"
    ],
    "answer": 0,
    "explanation": "$c = \\frac{Q}{m\\Delta T} =$ 2000/(0.50 $\\times$ 8.0) $= 500$ J $kg^{-1} K^{-1}$.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q74",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The temperature of an ideal gas rises from 300 K to 1200 K. The r.m.s. speed of its molecules is multiplied by",
    "options": [
      "$4$",
      "$\\sqrt{2}$",
      "$\\frac{1}{2}$",
      "$2$",
      "$16$"
    ],
    "answer": 3,
    "explanation": "$v_rms \\propto \\sqrt{T}$. The temperature is multiplied by 4, so the speed is multiplied by $\\sqrt{4} = 2$.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q75",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "Planet $X$ has 4 times the mass of Earth but the same radius. Compared with the escape speed from Earth, its escape speed is",
    "options": [
      "4 times larger",
      "$\\sqrt{2} times larger$",
      "16 times larger",
      "the same",
      "2 times larger"
    ],
    "answer": 4,
    "explanation": "$v_esc = \\sqrt{2GM/R} \\propto \\sqrt{M}$ at fixed $R$. Four times the mass gives twice the speed.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q76",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A fixed mass of gas at 27 $^\\circC$ and $1.0 \\times 10^5$ Pa is heated at constant volume to 127 $^\\circC$. The final pressure is",
    "options": [
      "$4.7 \\times 10^5 \\text{Pa}$",
      "$7.5 \\times 10^4 \\text{Pa}$",
      "$1.3 \\times 10^5 \\text{Pa}$",
      "$1.0 \\times 10^5 \\text{Pa}$",
      "$5.3 \\times 10^4 \\text{Pa}$"
    ],
    "answer": 2,
    "explanation": "At constant volume $p \\propto T$ (in kelvin). T rises from 300 K to 400 K, so $p =$ $1.0 \\times 10^5$ $\\times \\frac{400}{300} \\approx$ $1.3 \\times 10^5$ Pa.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q77",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "How much energy is needed to turn 0.20 kg of ice at 0 $^\\circC$ into water at 20 $^\\circC$? (Specific latent heat of fusion of $ice =$ $3.3 \\times 10^5$ $J/kg$; specific heat capacity of water $= 4200 J/kg/K)$",
    "options": [
      "82 800 J",
      "66 000 J",
      "16 800 J",
      "49 200 J",
      "165 000 J"
    ],
    "answer": 0,
    "explanation": "Melting: 0.20 $\\times$ $3.3 \\times 10^5$ $= 66$ 000 J. Warming: 0.20 $\\times 4200 \\times 20 = 16$ 800 J. Total $= 82$ 800 J.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q78",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The activity of a radioactive sample falls from 800 Bq to 100 Bq in 15 minutes. Its half-life is",
    "options": [
      "3.75 min",
      "7.5 min",
      "2.5 min",
      "15 min",
      "5 min"
    ],
    "answer": 4,
    "explanation": "$800 \\to 400 \\to 200 \\to 100$ is three halvings. 15 $min = 3$ half-lives, so the half-life is 5 min.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q79",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "A fixed amount of ideal monatomic gas expands at constant pressure, doing 200 J of work. The heat supplied to the gas is",
    "options": [
      "200 J",
      "500 J",
      "300 J",
      "700 J",
      "1000 J"
    ],
    "answer": 1,
    "explanation": "For a monatomic gas $\\Delta U = (\\frac{3}{2})nR\\Delta T$ and $W = p\\Delta V = nR\\Delta T = 200$ J, so $\\Delta U = 300$ J. $Q = \\Delta U + W = 500$ J.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q80",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "Satellite A orbits a planet at a radius four times that of satellite $B$. The orbital period of A compared with $B$ is",
    "options": [
      "4 times longer",
      "2 times longer",
      "16 times longer",
      "8 times longer",
      "64 times longer"
    ],
    "answer": 3,
    "explanation": "Kepler's third law: $T^2 \\propto r^3$, so $T \\propto r^{3/2} = 4^{3/2} = 8$.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_FI_M5_Q81",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "Point charges $+Q$ and $+4Q$ are 3.0 m apart. The electric field is zero at a point on the line between them, at a distance from $+Q$ of",
    "options": [
      "1.5 m",
      "2.0 m",
      "0.75 m",
      "1.0 m",
      "0.5 m"
    ],
    "answer": 3,
    "explanation": "$\\frac{kQ}{x^2} =$ 4kQ/(3 $- x)^2$, so $(3 -$ $x) = 2x$ and $x = 1.0$ m.",
    "number": 81
  }
];
