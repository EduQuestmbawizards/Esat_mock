const QUESTIONS = [
  {
    "type_tag": "M1_ALGEBRA_M9_Q1",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Easy",
    "question": "Solve $5x - 3 > 2x + 9$.",
    "options": [
      "$x < 4$",
      "$x > 2$",
      "$x > \\frac{12}{7}$",
      "$x > 3$",
      "$x > 4$"
    ],
    "answer": 4,
    "explanation": "Subtract $2x$ and add 3: $3x > 12$, so $x > 4$.",
    "number": 1
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q2",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Simplify $\\sqrt{48} + \\sqrt{27} - \\sqrt{12}$.",
    "options": [
      "$4\\sqrt{3}$",
      "$6\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$7\\sqrt{3}$",
      "$5\\sqrt{6}$"
    ],
    "answer": 2,
    "explanation": "$\\sqrt{48} = 4\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$ and $\\sqrt{12} = 2\\sqrt{3}$. Total $= (4 + 3 - 2)\\sqrt{3} = 5\\sqrt{3}$.",
    "number": 2
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q3",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The roots of $2x^2 - 5x + 1 = 0$ are $\\alpha$ and $\\beta$. Find $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$.",
    "options": [
      "$\\frac{5}{2}$",
      "$\\frac{2}{5}$",
      "$5$",
      "$\\frac{1}{5}$",
      "$10$"
    ],
    "answer": 2,
    "explanation": "$\\alpha + \\beta = \\frac{5}{2}$ and $\\alpha \\beta = \\frac{1}{2}$. $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta }{\\alpha \\beta } = \\frac{5/2}{1/2} = 5$.",
    "number": 3
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q4",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "An infinite geometric series has first term 4 and common ratio $\\frac{1}{5}$. Its sum to infinity is",
    "options": [
      "$\\frac{4}{5}$",
      "$5$",
      "$\\frac{5}{4}$",
      "$20$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "S∞ $=$ a/(1 $-$ $r) = \\frac{4}{4/5} = 5$.",
    "number": 4
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q5",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "The coefficient of $x^2$ in the expansion of $(1 + x)^n$ is 45. Find $n$.",
    "options": [
      "$9$",
      "$11$",
      "$10$",
      "$45$",
      "$90$"
    ],
    "answer": 2,
    "explanation": "C(n, $2) =$ $n\\frac{n - 1}{2} = 45$, so $n(n -$ $1) = 90$ and $n = 10$.",
    "number": 5
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q6",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Medium",
    "question": "Find the sum of the squares of all the real solutions of $x^4 - 5x^2 + 4 = 0$.",
    "options": [
      "$5$",
      "$10$",
      "$20$",
      "$4$",
      "$8$"
    ],
    "answer": 1,
    "explanation": "$(x^2 - 1)(x^2 -$ $4) = 0$, so $x = \\pm 1$ and $\\pm 2$. Sum of squares $= 1 + 1 + 4 + 4 = 10$.",
    "number": 6
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q7",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Given that $2^x \\times 4^y = 32$ and $3^x \\div 9^y = 27$, find xy.",
    "options": [
      "$4$",
      "$\\frac{1}{2}$",
      "$8$",
      "$\\frac{5}{2}$",
      "$2$"
    ],
    "answer": 4,
    "explanation": "$2^(x +$ $2y) = 2^5$ gives $x + 2y = 5$. $3^(x -$ $2y) = 3^3$ gives $x - 2y = 3$. Adding: $x = 4$, so $y = \\frac{1}{2}$ and $xy = 2$.",
    "number": 7
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q8",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "Solve $|x - 1| + |x + 2| < 5$.",
    "options": [
      "$-3 < x < 2$",
      "$-2 < x < 1$",
      "$-2 < x < 3$",
      "$x < -3 or x > 2$",
      "$-3 < x < 1$"
    ],
    "answer": 0,
    "explanation": "For $-2 \\le x \\le 1$ the sum is 3, always $< 5$. For $x > 1$: $2x + 1 < 5$ gives $x < 2$. For $x < -2$: $-2x - 1 < 5$ gives $x > -3$. Together: $-3 < x < 2$.",
    "number": 8
  },
  {
    "type_tag": "M1_ALGEBRA_M9_Q9",
    "module": "Mathematics 1",
    "topic": "Algebra",
    "difficulty": "Hard",
    "question": "The 3rd term of an arithmetic sequence is 11 and the 8th term is 31. The sum of the first 15 terms is",
    "options": [
      "$455$",
      "$480$",
      "$930$",
      "$465$",
      "$233$"
    ],
    "answer": 3,
    "explanation": "$5d = 20$ so $d = 4$ and $a = 11 - 8 = 3$. $S_{15} = (\\frac{15}{2})(2 \\times 3 + 14 \\times$ $4) = 7.5 \\times 62 = 465$.",
    "number": 9
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q10",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Easy",
    "question": "The exact value of $\\sin 120^\\circ$ is",
    "options": [
      "$-\\sqrt{3}/2$",
      "$\\frac{1}{2}$",
      "$-\\frac{1}{2}$",
      "$\\sqrt{3}/2$",
      "$\\sqrt{2}/2$"
    ],
    "answer": 3,
    "explanation": "$\\sin 120^\\circ = \\sin(180^\\circ - 120^\\circ) = \\sin 60^\\circ = \\sqrt{3}/2$.",
    "number": 10
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q11",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A sector of a circle of radius 5 cm has area 20 $cm^2$. Its arc length is",
    "options": [
      "4 cm",
      "10 cm",
      "16 cm",
      "8 cm",
      "32 cm"
    ],
    "answer": 3,
    "explanation": "$Area = ½r^2\\theta$ gives $20 = 12.5\\theta$, so $\\theta = 1.6$ rad. Arc length $= r\\theta = 5 \\times 1.6 = 8$ cm.",
    "number": 11
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q12",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "Find the sum of all solutions of $\\cos 2x = \\frac{1}{2}$ in the range $0 \\le x < \\pi$.",
    "options": [
      "$\\pi /2$",
      "$\\pi$",
      "$2\\pi$",
      "$\\frac{7\\pi}{6}$",
      "$\\frac{3\\pi}{2}$"
    ],
    "answer": 1,
    "explanation": "$0 \\le 2x < 2\\pi$ gives $2x = \\pi /3$ or $\\frac{5\\pi}{3}$, so $x = \\pi /6$ or $\\frac{5\\pi}{6}$. Their sum is $\\pi$.",
    "number": 12
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q13",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "The line through $(-1$, 3) with gradient 2 meets the x-axis at $x =$",
    "options": [
      "$\\frac{5}{2}$",
      "$-\\frac{5}{2}$",
      "$-\\frac{1}{2}$",
      "$-5$",
      "$\\frac{3}{2}$"
    ],
    "answer": 1,
    "explanation": "$y - 3 =$ $2(x +$ 1) gives $y = 2x + 5$. Setting $y = 0$: $x = -\\frac{5}{2}$.",
    "number": 13
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q14",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Medium",
    "question": "A circle has a diameter with end points (1, 2) and (7, 10). Its equation is",
    "options": [
      "$(x - 4)^2 + (y - 6)^2 = 100$",
      "$(x + 4)^2 + (y + 6)^2 = 25$",
      "$(x - 4)^2 + (y - 6)^2 = 25$",
      "$(x - 4)^2 + (y - 6)^2 = 5$",
      "$(x - 8)^2 + (y - 12)^2 = 25$"
    ],
    "answer": 2,
    "explanation": "The centre is the midpoint (4, 6). The diameter is $√(36 +$ $64) = 10$, so the radius is 5 and $r^2 = 25$.",
    "number": 14
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q15",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "Solve sin(x $+ 30^\\circ) = \\cos x$ for $0^\\circ \\le x < 360^\\circ$.",
    "options": [
      "$x = 30^\\circ and x = 150^\\circ$",
      "$x = 60^\\circ and x = 240^\\circ$",
      "$x = 150^\\circ and x = 330^\\circ$",
      "$x = 30^\\circ \\text{only}$",
      "$x = 30^\\circ and x = 210^\\circ$"
    ],
    "answer": 4,
    "explanation": "$(\\sqrt{3}/2) \\sin x + (\\frac{1}{2}) \\cos x = \\cos x$ gives $(\\sqrt{3}/2) \\sin x = (\\frac{1}{2}) \\cos x$, so $\\tan x = \\frac{1}{\\sqrt{3}}$. Solutions: $30^\\circ$ and $210^\\circ$.",
    "number": 15
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q16",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "A ship sails 12 km on a bearing of $060^\\circ$ and then 5 km on a bearing of $150^\\circ$. Its distance from the start is",
    "options": [
      "7 km",
      "17 km",
      "13 km",
      "60 km",
      "$\\sqrt{119} \\text{km}$"
    ],
    "answer": 2,
    "explanation": "The bearings differ by $90^\\circ$, so the two legs are perpendicular. Distance $= \\sqrt{12^2 + 5^2} = 13$ km.",
    "number": 16
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q17",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The circles $x^2 + y^2 = 25$ and $(x - 8)^2 + y^2 = 9$ touch externally. The point of contact is",
    "options": [
      "(5, 0)",
      "(4, 0)",
      "(8, 0)",
      "(3, 0)",
      "(5, 3)"
    ],
    "answer": 0,
    "explanation": "The centres are (0, 0) and (8, 0), 8 apart, and the radii are 5 and 3. The contact point lies 5 from the first centre along the line of centres: (5, 0).",
    "number": 17
  },
  {
    "type_tag": "M1_GEOMETRY_T_M9_Q18",
    "module": "Mathematics 1",
    "topic": "Geometry & Trig",
    "difficulty": "Hard",
    "question": "The angle $\\theta$ is obtuse and $\\cos \\theta = -\\frac{5}{13}$. Find $\\tan 2\\theta$.",
    "options": [
      "$-\\frac{120}{119}$",
      "$\\frac{119}{120}$",
      "$-\\frac{119}{120}$",
      "$\\frac{24}{5}$",
      "$\\frac{120}{119}$"
    ],
    "answer": 4,
    "explanation": "$\\sin \\theta = \\frac{12}{13}$, so $\\tan \\theta = -\\frac{12}{5}$. $\\tan 2\\theta = 2\\tan \\theta /(1 - \\tan^2\\theta ) = \\frac{-\\frac{24}{5}{1} - \\frac{144}{25}} = \\frac{-\\frac{24}{5}{}-\\frac{119}{25}} = \\frac{120}{119}$.",
    "number": 18
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q19",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Find the gradient of $y = 3x^2 - 4x$ at $x = 2$.",
    "options": [
      "$12$",
      "$4$",
      "$16$",
      "$6$",
      "$8$"
    ],
    "answer": 4,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 6x - 4$. At $x = 2$: $12 - 4 = 8$.",
    "number": 19
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q20",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Easy",
    "question": "Evaluate $\\int_{0}^{3} (2x + 1) \\, dx$.",
    "options": [
      "$12$",
      "$9$",
      "$15$",
      "$10$",
      "$8$"
    ],
    "answer": 0,
    "explanation": "$[x^2 +$ x] from 0 to $3 = 9 + 3 = 12$.",
    "number": 20
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q21",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The function $y = x^3 - 12x$ is decreasing when",
    "options": [
      "$x < -2 or x > 2$",
      "$-2 < x < 2$",
      "$x < 2$",
      "$-4 < x < 4$",
      "$x > 0$"
    ],
    "answer": 1,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 3x^2 - 12 =$ $3(x -$ $2)(x +$ $2) < 0$ when $-2 < x < 2$.",
    "number": 21
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q22",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "The area enclosed between $y = 4 - x^2$ and $y = x + 2$ is",
    "options": [
      "$9$",
      "$\\frac{3}{2}$",
      "$\\frac{7}{2}$",
      "$\\frac{9}{2}$",
      "$\\frac{27}{2}$"
    ],
    "answer": 3,
    "explanation": "$4 - x^2 = x + 2$ gives $x = -2$ or 1. $Area =$ $\\int_{-2}^{1} (2 - x - x^2) \\, dx$ $= [2x - \\frac{x^2}{2} - \\frac{x^3}{3}] = (2 - \\frac{1}{2} - \\frac{1}{3}) - (-4 - 2 + \\frac{8}{3}) = \\frac{7}{6} + \\frac{10}{3} = \\frac{9}{2}$.",
    "number": 22
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q23",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "In a class of 40 students, 25 study mathematics, 18 study physics and 8 study neither. A student is chosen at random. The probability that the student studies both is",
    "options": [
      "$\\frac{7}{40}$",
      "$\\frac{11}{40}$",
      "$\\frac{1}{4}$",
      "$\\frac{3}{10}$",
      "$\\frac{9}{20}$"
    ],
    "answer": 1,
    "explanation": "32 study at least one subject. Both $= 25 + 18 - 32 = 11$. Probability $= \\frac{11}{40}$.",
    "number": 23
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q24",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Medium",
    "question": "A biased coin has P(heads) $= 0.6$. It is tossed 3 times. The probability of exactly 2 heads is",
    "options": [
      "$0.432$",
      "$0.36$",
      "$0.288$",
      "$0.216$",
      "$0.648$"
    ],
    "answer": 0,
    "explanation": "$C(3,2)(0.6)^2(0.4) = 3 \\times 0.36 \\times 0.4 = 0.432$.",
    "number": 24
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q25",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "A 5 m ladder leans against a vertical wall. The foot of the ladder slides away from the wall at 0.3 $m/s$. When the foot is 3 m from the wall, the top of the ladder is sliding down the wall at",
    "options": [
      "$0.225 m/s$",
      "$0.4 m/s$",
      "$0.16 m/s$",
      "$0.3 m/s$",
      "$0.5 m/s$"
    ],
    "answer": 0,
    "explanation": "$x^2 + y^2 = 25$, so $2x(\\, \\frac{dx}{\\}, dt) + 2y(\\, \\frac{dy}{\\}, dt) = 0$. With $x = 3$, $y = 4$: $\\, \\frac{dy}{\\}, dt = -3\\frac{0.3}{4} = -0.225 m/s$.",
    "number": 25
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q26",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "The minimum value of $y = x^4 - 4x^3$ is",
    "options": [
      "$-27$",
      "$27$",
      "$0$",
      "$-81$",
      "$-108$"
    ],
    "answer": 0,
    "explanation": "$\\, \\frac{dy}{\\}, dx = 4x^2(x -$ $3) = 0$ gives $x = 0$ or 3. At $x = 0$ the gradient does not change sign (not a turning point). At $x = 3$ it changes from $- to +$, so it is a minimum: $y = 81 - 108 = -27$.",
    "number": 26
  },
  {
    "type_tag": "M1_CALCULUS_P_M9_Q27",
    "module": "Mathematics 1",
    "topic": "Calculus & Prob",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{1} x(1 - x)^3 \\, dx$.",
    "options": [
      "$\\frac{1}{12}$",
      "$\\frac{1}{30}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{20}$",
      "$\\frac{1}{5}$"
    ],
    "answer": 3,
    "explanation": "Let $u = 1 - x$: $\\int _0^1$ $(1 - u)u^3$ $du = [\\frac{u^4}{4} - \\frac{u^5}{5}] = \\frac{1}{4} - \\frac{1}{5} = \\frac{1}{20}$.",
    "number": 27
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q28",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Easy",
    "question": "Evaluate $\\int_{0}^{\\pi } \\sin x \\, dx$.",
    "options": [
      "$0$",
      "$1$",
      "$\\pi$",
      "$2$",
      "$-2$"
    ],
    "answer": 3,
    "explanation": "$[-\\cos$ x] from 0 to $\\pi = 1 + 1 = 2$.",
    "number": 28
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q29",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{\\pi /2} \\sin x \\cos x \\, dx$.",
    "options": [
      "$1$",
      "$\\frac{1}{4}$",
      "$\\pi /4$",
      "$0$",
      "$\\frac{1}{2}$"
    ],
    "answer": 4,
    "explanation": "Let $u = \\sin x$: ∫ u $du = \\frac{u^2}{2}$. From 0 to $\\pi /2$: $\\frac{1}{2} - 0 = \\frac{1}{2}$.",
    "number": 29
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q30",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Find $\\frac{d}{\\}, dx$ [ln(sec x)] at $x = \\pi /4$.",
    "options": [
      "$\\sqrt{2}$",
      "$1$",
      "$\\frac{1}{2}$",
      "$0$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "$\\frac{d}{\\}, dx$ ln(sec $x) = \\tan x$. At $\\pi /4$, $\\tan x = 1$.",
    "number": 30
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q31",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "If $y = e^{2x} + x^3$, find $\\frac{d^2y}{\\}, dx^2$ at $x = 0$.",
    "options": [
      "$2$",
      "$6$",
      "$8$",
      "$0$",
      "$4$"
    ],
    "answer": 4,
    "explanation": "$y' = 2e^{2x} + 3x^2$, y″ $= 4e^{2x} + 6x$. At $x = 0$: 4.",
    "number": 31
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q32",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Medium",
    "question": "Evaluate $\\int_{0}^{1} \\frac{1}{1 + x^2} \\, dx$.",
    "options": [
      "$\\pi /2$",
      "$\\frac{1}{2}$",
      "$\\ln$ 2",
      "$\\pi /8$",
      "$\\pi /4$"
    ],
    "answer": 4,
    "explanation": "$\\int \\frac{1}{1 + x^2} \\, dx$ $= \\arctan x$. From 0 to 1: $\\pi /4$.",
    "number": 32
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q33",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{0}^{\\pi /4} \\tan^2x \\, dx$.",
    "options": [
      "$\\pi /4 - 1$",
      "$1 - \\pi /4$",
      "$1 + \\pi /4$",
      "$\\pi /4$",
      "$\\frac{1}{2}$"
    ],
    "answer": 1,
    "explanation": "$\\tan^2x = \\sec^2x - 1$. The integral is [tan $x -$ x] from 0 to $\\pi /4 = (1 - \\pi /4) - 0$.",
    "number": 33
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q34",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "In the Maclaurin expansion of $\\cos^2x$, the coefficient of $x^4$ is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{12}$",
      "$\\frac{2}{3}$",
      "$-\\frac{1}{3}$"
    ],
    "answer": 0,
    "explanation": "$\\cos^2x = \\frac{1 + \\cos 2x}{2}$. $\\cos 2x$ has $x^4$ term $(2x)^\\frac{4}{24} = (\\frac{2}{3})x^4$. Halving: $\\frac{1}{3}$.",
    "number": 34
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q35",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "Evaluate $\\int_{1}^{e} (\\ln x)^2 \\, dx$.",
    "options": [
      "$e - 2$",
      "$e - 1$",
      "$2 - e$",
      "$e + 2$",
      "$1$"
    ],
    "answer": 0,
    "explanation": "By parts twice: $\\int (\\ln x)^2 \\, dx$ $=$ x(ln $x)^2 - 2x \\ln x + 2x$. From 1 to $e$: $(e - 2e +$ $2e) - (0 - 0 +$ $2) = e - 2$.",
    "number": 35
  },
  {
    "type_tag": "M2_ADVANCED_C_M9_Q36",
    "module": "Mathematics 2",
    "topic": "Advanced Calculus",
    "difficulty": "Hard",
    "question": "$\\, \\frac{dy}{\\}, dx + y = e^{-x}$ and $y = 2$ when $x = 0$. Find $y$ when $x = 1$.",
    "options": [
      "$\\frac{3}{e}$",
      "$\\frac{2}{e}$",
      "$\\frac{1}{e}$",
      "$3e$",
      "$2 + e$"
    ],
    "answer": 0,
    "explanation": "The integrating factor is $e^x$: $d\\frac{ye^x}{\\}, dx = 1$, so $ye^x = x + C$. $y(0) = 2$ gives $C = 2$, so $y = (x + 2)e^{-x}$. At $x = 1$: $\\frac{3}{e}$.",
    "number": 36
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q37",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "$a = (1$, 2, $-1)$ and $b = (3$, 0, 2). Find $a + 2b$.",
    "options": [
      "(7, 2, 3)",
      "(5, 2, 1)",
      "(4, 2, 1)",
      "$(-5$, 2, $-5)$",
      "(7, 2, $-3)$"
    ],
    "answer": 0,
    "explanation": "$2b = (6$, 0, 4). Adding a gives (7, 2, 3).",
    "number": 37
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q38",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Easy",
    "question": "The distance between A(1, 2, 3) and B(4, 6, 3) is",
    "options": [
      "$7$",
      "$5$",
      "$25$",
      "$\\sqrt{7}$",
      "$3$"
    ],
    "answer": 1,
    "explanation": "$AB = (3$, 4, 0), with magnitude $√(9 +$ $16) = 5$.",
    "number": 38
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q39",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The line $r = (0$, 1, $2) +$ t(1, 1, $-1)$ passes through the point with $y = 4$. That point is",
    "options": [
      "(1, 2, 1)",
      "(2, 3, 0)",
      "(4, 5, $-2)$",
      "(3, 3, $-1)$",
      "(3, 4, $-1)$"
    ],
    "answer": 4,
    "explanation": "$1 + t = 4$ gives $t = 3$, so the point is (3, 4, $2 -$ $3) = (3$, 4, $-1)$.",
    "number": 39
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q40",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "Find the cosine of the angle between the vectors (2, $-2$, 1) and (2, 3, 6).",
    "options": [
      "$\\frac{4}{7}$",
      "$\\frac{4}{9}$",
      "$\\frac{2}{21}$",
      "$\\frac{4}{21}$",
      "$\\frac{1}{21}$"
    ],
    "answer": 3,
    "explanation": "Dot product $= 4 - 6 + 6 = 4$. Magnitudes 3 and 7. $\\cos \\theta = \\frac{4}{21}$.",
    "number": 40
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q41",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The perpendicular distance from the point (1, 1, 1) to the plane $x + 2y - 2z = 9$ is",
    "options": [
      "$\\frac{1}{3}$",
      "$\\frac{8}{9}$",
      "$\\frac{8}{3}$",
      "$8$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "Distance $= |1 + 2 - 2 - 9|/√(1 + 4 +$ $4) = \\frac{8}{3}$.",
    "number": 41
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q42",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Medium",
    "question": "The triangle with vertices A(1, 0, 1), B(2, 2, 1) and C(1, 3, 3) has area",
    "options": [
      "$\\sqrt{29}$",
      "$\\sqrt{29}/2$",
      "$\\sqrt{13}/2$",
      "$\\frac{29}{2}$",
      "$\\sqrt{58}$"
    ],
    "answer": 1,
    "explanation": "$AB = (1$, 2, 0), $AC = (0$, 3, 2). $AB \\times AC = (4$, $-2$, 3), magnitude $\\sqrt{29}$. $Area = \\sqrt{29}/2$.",
    "number": 42
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q43",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The point on the line $r = (1$, 0, $2) +$ t(1, 2, $-1)$ that is closest to P(3, 2, 0) is",
    "options": [
      "(1, 0, 2)",
      "$(\\frac{7}{3}, \\frac{8}{3}, \\frac{2}{3})$",
      "(2, 2, 1)",
      "(3, 4, 0)",
      "$(\\frac{5}{3}, \\frac{4}{3}, \\frac{4}{3})$"
    ],
    "answer": 1,
    "explanation": "For $F = (1 + t$, $2t$, $2 -$ t), $PF = (t - 2$, $2t - 2$, $2 -$ t). $PF \\cdot (1$, 2, $-1) = 6t - 8 = 0$, so $t = \\frac{4}{3}$ and $F = (\\frac{7}{3}$, $\\frac{8}{3}$, $\\frac{2}{3})$.",
    "number": 43
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q44",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The volume of the parallelepiped with edges $a = (1$, 1, 0), $b = (0$, 1, 1) and $c = (1$, 0, 1) is",
    "options": [
      "$1$",
      "$3$",
      "$2$",
      "$0$",
      "$4$"
    ],
    "answer": 2,
    "explanation": "$b \\times c = (1$, 1, $-1)$. $a \\cdot (b \\times$ $c) = 1 + 1 + 0 = 2$.",
    "number": 44
  },
  {
    "type_tag": "M2_VECTORS_3D_M9_Q45",
    "module": "Mathematics 2",
    "topic": "Vectors & 3D",
    "difficulty": "Hard",
    "question": "The plane containing the point (1, 0, 0) and the line $r = (0$, 1, $0) +$ t(1, 1, 1) has equation",
    "options": [
      "$x + y - 2z = 1$",
      "$x + y + 2z = 1$",
      "$x - y - 2z = 1$",
      "$x + y - 2z = 0$",
      "$2x + y - z = 2$"
    ],
    "answer": 0,
    "explanation": "The direction is (1, 1, 1) and a second vector in the plane is (0, 1, $0) - (1$, 0, $0) = (-1$, 1, 0). The normal is (1, 1, $1) \\times (-1$, 1, $0) = (-1$, $-1$, 2). The plane is $x + y - 2z = 1$ (check: (1, 0, 0) and (0, 1, 0) both give 1).",
    "number": 45
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q46",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Easy",
    "question": "Simplify $i^{47}$.",
    "options": [
      "$i$",
      "$1$",
      "$-i$",
      "$-1$",
      "$47i$"
    ],
    "answer": 2,
    "explanation": "$i^4 = 1$, so $i^{47} = i^{44} \\times i^3 = i^3 = -i$.",
    "number": 46
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q47",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "If $A =$ $\\begin{pmatrix} 2 & 3 \\\\ 1 & 2 \\end{pmatrix}$, then $A^2$ is",
    "options": [
      "$\\begin{pmatrix} 4 & 9 \\\\ 1 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 7 & 12 \\\\ 4 & 8 \\end{pmatrix}$",
      "$\\begin{pmatrix} 5 & 6 \\\\ 2 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 7 & 12 \\\\ 4 & 7 \\end{pmatrix}$",
      "$\\begin{pmatrix} 4 & 6 \\\\ 2 & 4 \\end{pmatrix}$"
    ],
    "answer": 3,
    "explanation": "$Row \\times column$: $(2 \\cdot 2 + 3 \\cdot 1$, $2 \\cdot 3 + 3 \\cdot 2$; $1 \\cdot 2 + 2 \\cdot 1$, $1 \\cdot 3 + 2 \\cdot 2) = (7$, 12; 4, 7).",
    "number": 47
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q48",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "The solutions of $z^2 + 2z + 10 = 0$ are",
    "options": [
      "$1 \\pm 3i$",
      "$-1 \\pm 9i$",
      "$-1 \\pm i\\sqrt{11}$",
      "$-2 \\pm 3i$",
      "$-1 \\pm 3i$"
    ],
    "answer": 4,
    "explanation": "$(z + 1)^2 = -9$, so $z + 1 = \\pm 3i$ and $z = -1 \\pm 3i$.",
    "number": 48
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q49",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "Simplify $(5 +$ 5i)/(1 $+$ 2i).",
    "options": [
      "$3 + i$",
      "$1 - i$",
      "$3 - i$",
      "$3 - 5i$",
      "$15 - 5i$"
    ],
    "answer": 2,
    "explanation": "Multiply top and bottom by $(1 -$ 2i): $(5 +$ 5i)(1 $- 2i)/5 = \\frac{5 - 10i + 5i + 10}{5} = \\frac{15 - 5i}{5} = 3 - i$.",
    "number": 49
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q50",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Medium",
    "question": "If $z = 3 + 4i$, then $z^2$ equals",
    "options": [
      "$7 + 24i$",
      "$-7 - 24i$",
      "$9 + 16i$",
      "$-7 + 24i$",
      "$25$"
    ],
    "answer": 3,
    "explanation": "$(3 + 4i)^2 = 9 + 24i + 16i^2 = -7 + 24i$.",
    "number": 50
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q51",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The matrix $\\begin{pmatrix} 3 & k \\\\ 1 & 4 \\end{pmatrix}$ has an eigenvalue 5. Find $k$.",
    "options": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$6$"
    ],
    "answer": 1,
    "explanation": "det(A $-$ $5I) = (3 -$ $5)(4 -$ $5) - k = 2 - k = 0$, so $k = 2$.",
    "number": 51
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q52",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "One root of $z^4 = -4$ is $1 + i$. The other three roots are",
    "options": [
      "$1 - i, -1 + i and -1 - i$",
      "$-1 - i$, $2i$ and $-2i$",
      "$1 - i, i\\sqrt{2} and -i\\sqrt{2}$",
      "$-1 + i, -1 - i and 2$",
      "$1 - i, 1 + 2i and -1$"
    ],
    "answer": 0,
    "explanation": "$(1 + i)^2 = 2i$ and $(2i)^2 = -4$. The four roots are equally spaced by $90^\\circ$ on a circle of radius $\\sqrt{2}$: $1 + i$, $-1 + i$, $-1 - i$, $1 - i$.",
    "number": 52
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q53",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "$M =$ $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ represents a rotation of $90^\\circ$ anticlockwise. $M^{2026}$ equals",
    "options": [
      "I",
      "$M$",
      "$-I$",
      "$-M$",
      "$0$"
    ],
    "answer": 2,
    "explanation": "$M^4 =$ I. $2026 = 4 \\times 506 + 2$, so $M^{2026} = M^2 =$ $\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ $= -I$.",
    "number": 53
  },
  {
    "type_tag": "M2_MATRICES_C_M9_Q54",
    "module": "Mathematics 2",
    "topic": "Matrices & Complex",
    "difficulty": "Hard",
    "question": "The matrix $\\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}$ has an inverse. The entry in row 1, column 3 of the inverse is",
    "options": [
      "$2$",
      "$-1$",
      "$1$",
      "$-2$",
      "$0$"
    ],
    "answer": 3,
    "explanation": "Solving $A \\cdot B =$ I for the unit upper triangular matrix gives $B =$ $\\begin{pmatrix} 1 & 0 & -2 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}$. The (1, 3) entry is $-2$.",
    "number": 54
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q55",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "A car travels at 72 $km/h$. Its speed in $m/s$ is",
    "options": [
      "$72 m/s$",
      "$20 m/s$",
      "$259 m/s$",
      "$7.2 m/s$",
      "$2 m/s$"
    ],
    "answer": 1,
    "explanation": "72 $km/h = 72$ 000 $m/3600$ $s = 20 m/s$.",
    "number": 55
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q56",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Easy",
    "question": "The gravitational field strength on the Moon is 1.6 $N/kg$. The weight of a 60 kg astronaut there is",
    "options": [
      "600 N",
      "96 N",
      "60 N",
      "9.6 N",
      "37.5 N"
    ],
    "answer": 1,
    "explanation": "$W = mg = 60 \\times 1.6 = 96$ N.",
    "number": 56
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q57",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 5 kg object falls freely through 8 m from rest. Its kinetic energy at the end is",
    "options": [
      "400 J",
      "40 J",
      "200 J",
      "800 J",
      "4000 J"
    ],
    "answer": 0,
    "explanation": "Gain in $KE = loss$ in $GPE = mgh = 5 \\times 10 \\times 8 = 400$ J.",
    "number": 57
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q58",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 10 kg block rests on a smooth $30^\\circ$ slope and is held by a force acting up and parallel to the slope. The force needed is",
    "options": [
      "100 N",
      "87 N",
      "50 N",
      "25 N",
      "500 N"
    ],
    "answer": 2,
    "explanation": "$F = mg \\sin 30^\\circ = 10 \\times 10 \\times 0.5 = 50$ N.",
    "number": 58
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q59",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A 1000 kg car accelerates from rest to 30 $m/s$ in 10 s. The average power developed is",
    "options": [
      "90 kW",
      "450 kW",
      "4.5 kW",
      "22.5 kW",
      "45 kW"
    ],
    "answer": 4,
    "explanation": "KE gained $=$ ½ $\\times 1000 \\times 900 = 450$ 000 J. Power $= 450 \\frac{000}{10} = 45$ 000 W.",
    "number": 59
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q60",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Medium",
    "question": "A couple consists of two forces of 15 N, equal and opposite, acting along parallel lines 0.40 m apart. The moment of the couple is",
    "options": [
      "12 N m",
      "3 N m",
      "60 N m",
      "6 N m",
      "$0$"
    ],
    "answer": 3,
    "explanation": "Moment of a couple $= force \\times perpendicular$ distance $= 15 \\times 0.40 = 6$ N m.",
    "number": 60
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q61",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A 2 kg block rests on a rough horizontal floor $(\\mu =$ 0.5). A 10 N force acts at $53^\\circ$ above the horizontal. (Take $\\sin 53^\\circ = 0.8$ and $\\cos 53^\\circ =$ 0.6.) The acceleration of the block is",
    "options": [
      "$1 m/s^2$",
      "zero",
      "$2 m/s^2$",
      "$3 m/s^2$",
      "$4 m/s^2$"
    ],
    "answer": 1,
    "explanation": "Vertical: $N = 20 - 8 = 12$ N, so friction (max) $= 0.5 \\times 12 = 6$ N. Horizontal $pull = 10 \\times 0.6 = 6$ N. They balance, so $a = 0$.",
    "number": 61
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q62",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A pendulum bob on a 2.0 m string is released from rest with the string at $60^\\circ$ to the vertical. Its speed at the lowest point is",
    "options": [
      "$2\\sqrt{5} m/s$",
      "$\\sqrt{10} m/s$",
      "$4 m/s$",
      "$2\\sqrt{10} m/s$",
      "$5 m/s$"
    ],
    "answer": 0,
    "explanation": "Height fallen $=$ $L(1 - \\cos 60^\\circ) = 2 \\times 0.5 = 1.0$ m. $v^2 = 2gh = 20$, so $v = \\sqrt{20} = 2\\sqrt{5} m/s$.",
    "number": 62
  },
  {
    "type_tag": "PHY_MECHANICS_M9_Q63",
    "module": "Physics",
    "topic": "Mechanics",
    "difficulty": "Hard",
    "question": "A satellite in a circular orbit has kinetic energy $2 \\times 10^9$ J. Its total (kinetic $+ gravitational$ potential) energy is",
    "options": [
      "$+2 \\times 10^9 J$",
      "$-4 \\times 10^9 J$",
      "$-2 \\times 10^9 J$",
      "$+4 \\times 10^9 J$",
      "$0$"
    ],
    "answer": 2,
    "explanation": "For a circular orbit $KE = \\frac{GMm}{2r}$ and $GPE = -\\frac{GMm}{r}$. The total is $-\\frac{GMm}{2r} = -KE =$ −$2 \\times 10^9$ J.",
    "number": 63
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q64",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Easy",
    "question": "A current of 2.0 A flows through a 5.0 Ω resistor. The power dissipated is",
    "options": [
      "10 W",
      "40 W",
      "20 W",
      "100 W",
      "4 W"
    ],
    "answer": 2,
    "explanation": "$P = I^2R = 4 \\times 5 = 20$ W.",
    "number": 64
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q65",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A 12 Ω and a 4 Ω resistor are connected in parallel. Their combined resistance is",
    "options": [
      "16 Ω",
      "8 Ω",
      "2.4 Ω",
      "6 Ω",
      "3 Ω"
    ],
    "answer": 4,
    "explanation": "$R = (12 \\times$ 4)/(12 $+$ $4) = \\frac{48}{16} = 3$ Ω.",
    "number": 65
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q66",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A transverse wave has wavelength 0.40 m and period 0.050 s. Its speed is",
    "options": [
      "$0.8 m/s$",
      "$2 m/s$",
      "$80 m/s$",
      "$8 m/s$",
      "$20 m/s$"
    ],
    "answer": 3,
    "explanation": "$v = \\lambda /T = \\frac{0.40}{0.050} = 8 m/s$.",
    "number": 66
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q67",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "An object is 15 cm from a converging lens of focal length 10 cm. The image distance is",
    "options": [
      "6 cm",
      "5 cm",
      "25 cm",
      "30 cm",
      "$-30$ cm"
    ],
    "answer": 3,
    "explanation": "$\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30}$, so $v = 30$ cm (real image).",
    "number": 67
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q68",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Medium",
    "question": "A straight wire of length 0.25 m carries 6.0 A at right angles to a uniform field of 0.40 T. The force on the wire is",
    "options": [
      "0.06 N",
      "6.0 N",
      "0.60 N",
      "1.5 N",
      "0.15 N"
    ],
    "answer": 2,
    "explanation": "$F = BIL = 0.40 \\times 6.0 \\times 0.25 = 0.60$ N.",
    "number": 68
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q69",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A 4 Ω and a 12 Ω resistor in parallel are connected in series with a 3 Ω resistor across a 12 V supply of negligible internal resistance. The power dissipated in the parallel pair is",
    "options": [
      "6 W",
      "24 W",
      "8 W",
      "12 W",
      "36 W"
    ],
    "answer": 3,
    "explanation": "Parallel $pair = 3$ Ω, total $= 6$ Ω, $I = 2$ A. Voltage across the $pair = 2 \\times 3 = 6$ V. $P = \\frac{V^2}{R} = \\frac{36}{3} = 12$ W.",
    "number": 69
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q70",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "In a double-slit experiment the slit separation is 0.30 mm, the screen is 1.5 m away and the fringe spacing is 3.0 mm. The wavelength is",
    "options": [
      "$6.0 \\times 10^{-7} m$",
      "$6.0 \\times 10^{-6} m$",
      "$1.5 \\times 10^{-7} m$",
      "$3.0 \\times 10^{-7} m$",
      "$6.0 \\times 10^{-8} m$"
    ],
    "answer": 0,
    "explanation": "Fringe spacing $s = \\lambda \\frac{D}{d}$, so $\\lambda = \\frac{sd}{D} =$ ($3.0 \\times 10^{-3}$ $\\times$ $0.30 \\times 10^{-3}$)/1.5 $=$ $6.0 \\times 10^{-7}$ m.",
    "number": 70
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q71",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "A charged particle with $q/m =$ $1.0 \\times 10^8$ $C/kg$ moves in a circle in a uniform magnetic field of 0.20 T. (Take $\\pi =$ 3.14.) The frequency of its circular motion is approximately",
    "options": [
      "$2.0 \\times 10^7 \\text{Hz}$",
      "$1.0 \\times 10^7 \\text{Hz}$",
      "$3.2 \\times 10^7 \\text{Hz}$",
      "$3.2 \\times 10^6 \\text{Hz}$",
      "$1.6 \\times 10^6 \\text{Hz}$"
    ],
    "answer": 3,
    "explanation": "$f = (q/m)\\frac{B}{2\\pi } =$ ($1.0 \\times 10^8$ $\\times$ 0.20)/(2 $\\times$ 3.14) $\\approx$ $3.2 \\times 10^6$ Hz (independent of speed).",
    "number": 71
  },
  {
    "type_tag": "PHY_ELECTRICIT_M9_Q72",
    "module": "Physics",
    "topic": "Electricity & Waves",
    "difficulty": "Hard",
    "question": "Unpolarised light of intensity $I_0$ passes through a polarising filter and then through a second filter whose axis is at $60^\\circ$ to the first. The final intensity is",
    "options": [
      "$I_\\frac{0}{8}$",
      "$I_\\frac{0}{4}$",
      "$I_\\frac{0}{2}$",
      "$3I_\\frac{0}{8}$",
      "$I_\\frac{0}{16}$"
    ],
    "answer": 0,
    "explanation": "The first filter halves the intensity: $I_\\frac{0}{2}$. Malus's law: $I = (I_\\frac{0}{2})\\cos^260^\\circ = (I_\\frac{0}{2})(\\frac{1}{4}) = I_\\frac{0}{8}$.",
    "number": 72
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q73",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Easy",
    "question": "A temperature of 27 $^\\circC$ is equal to",
    "options": [
      "246 K",
      "300 K",
      "27 K",
      "273 K",
      "327 K"
    ],
    "answer": 1,
    "explanation": "$T(K) = \\theta (^\\circC) + 273 = 300$ K.",
    "number": 73
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q74",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A fixed mass of gas has volume 2.0 $dm^3$ at 300 K and constant pressure. It is heated to 450 K. The new volume is",
    "options": [
      "$1.3 \\text{dm}^3$",
      "$3.0 \\text{dm}^3$",
      "$4.5 \\text{dm}^3$",
      "$2.0 \\text{dm}^3$",
      "$6.0 \\text{dm}^3$"
    ],
    "answer": 1,
    "explanation": "Charles's law: $V \\propto T$, so $V = 2.0 \\times \\frac{450}{300} = 3.0 dm^3$.",
    "number": 74
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q75",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A 70 kg person weighs 700 N at the Earth's surface. Their weight at a height equal to the Earth's radius above the surface is",
    "options": [
      "175 N",
      "350 N",
      "700 N",
      "87.5 N",
      "233 N"
    ],
    "answer": 0,
    "explanation": "The distance from the centre doubles, so the field falls to $\\frac{g}{4}$. Weight $= \\frac{700}{4} = 175$ N.",
    "number": 75
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q76",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "The plates of a parallel plate capacitor each have their area doubled and their separation halved. The capacitance changes from C to",
    "options": [
      "C",
      "2C",
      "$\\frac{C}{4}$",
      "8C",
      "4C"
    ],
    "answer": 4,
    "explanation": "$C = \\varepsilon _\\frac{0A}{d}$. Doubling A and halving $d$ multiplies C by $2 \\times 2 = 4$.",
    "number": 76
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q77",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "A radioactive sample initially contains 80 g of an isotope. After three half-lives the mass of the isotope left is",
    "options": [
      "40 g",
      "20 g",
      "26.7 g",
      "5 g",
      "10 g"
    ],
    "answer": 4,
    "explanation": "$80 \\to 40 \\to 20 \\to 10$ g.",
    "number": 77
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q78",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Medium",
    "question": "How much energy is needed to raise the temperature of a 0.40 kg copper block from 20 $^\\circC$ to 30 $^\\circC$? $(c = 400$ J $kg^{-1} K^{-1})$",
    "options": [
      "160 J",
      "1600 J",
      "16 000 J",
      "400 J",
      "8000 J"
    ],
    "answer": 1,
    "explanation": "$Q = mc\\Delta T = 0.40 \\times 400 \\times 10 = 1600$ J.",
    "number": 78
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q79",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "A planet has radius $3.2 \\times 10^6$ m and surface gravitational field strength 5.0 $N/kg$. The escape speed from its surface is approximately",
    "options": [
      "$3.2 \\times 10^3 m/s$",
      "$8.0 \\times 10^3 m/s$",
      "$5.7 \\times 10^3 m/s$",
      "$1.1 \\times 10^4 m/s$",
      "$1.6 \\times 10^7 m/s$"
    ],
    "answer": 2,
    "explanation": "$v = \\sqrt{2gR} = √(2 \\times 5.0 \\times$ $3.2 \\times 10^6$) $=$ √($3.2 \\times 10^7$) $\\approx$ $5.7 \\times 10^3$ $m/s$.",
    "number": 79
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q80",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "$A$ +1.0 μC charge is moved from 0.30 m to 0.10 m from a fixed +2.0 μC point charge. $(k =$ $9 \\times 10^9$ N $m^2 C^{-2}.)$ The work done on the charge is",
    "options": [
      "0.12 J",
      "0.06 J",
      "0.18 J",
      "0.24 J",
      "1.2 J"
    ],
    "answer": 0,
    "explanation": "$\\Delta V = kQ(\\frac{1}{r}_2 - \\frac{1}{r}_1) =$ $9 \\times 10^9$ $\\times$ $2 \\times 10^{-6}$ $\\times (10 -$ 3.33) $=$ $1.2 \\times 10^5$ V. $W = q\\Delta V =$ $1.0 \\times 10^{-6}$ $\\times$ $1.2 \\times 10^5$ $= 0.12$ J.",
    "number": 80
  },
  {
    "type_tag": "PHY_THERMAL_FI_M9_Q81",
    "module": "Physics",
    "topic": "Thermal & Fields",
    "difficulty": "Hard",
    "question": "A fossil contains 25% of the $carbon-14$ found in living tissue. The half-life of $carbon-14$ is 5730 years. The age of the fossil is",
    "options": [
      "5730 years",
      "17 190 years",
      "22 920 years",
      "2865 years",
      "11 460 years"
    ],
    "answer": 4,
    "explanation": "25% $= (\\frac{1}{2})^2$, so two half-lives have passed: $2 \\times 5730 = 11$ 460 years.",
    "number": 81
  }
];
