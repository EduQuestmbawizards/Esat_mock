const ESAT_MODULE_POOLS = {
  "full_mock_1": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{3}{\\sqrt{3} - \\sqrt{2}}$.",
        "options": [
          "$3(\\sqrt{3} + \\sqrt{2})$",
          "$3(\\sqrt{3} - \\sqrt{2})$",
          "$\\frac{3(\\sqrt{3} + \\sqrt{2})}{5}$",
          "$3\\sqrt{2}$",
          "$3\\sqrt{3}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{3} + \\sqrt{2})$. The denominator simplifies to $(3) - (2) = 1$. The result is $3(\\sqrt{3} + \\sqrt{2})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = 2x + 1$.",
        "options": [
          "$-\\frac{1}{2}$",
          "$2$",
          "$-2$",
          "$\\frac{1}{2}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = 2$, the perpendicular gradient is $m_2 = -\\frac{1}{2}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 3x^{4} - 6x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 1$.",
        "options": [
          "$6$",
          "$12$",
          "$3$",
          "$9$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 12x^{3} - 6$. At $x = 1$, this equals $12(1^{3}) - 6 = 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 9 = 0$ have two distinct real roots?",
        "options": [
          "$k < -3$ or $k > 3$",
          "$-3 < k < 3$",
          "$k = 3$",
          "$k \\ge 0$",
          "$k > 3$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(9) > 0 \\implies 4k^2 - 36 > 0 \\implies k^2 > 9 \\implies k < -3$ or $k > 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - 1)^2 + (y + 1)^2 = 9$. Identify its center and radius.",
        "options": [
          "Center $(1, -1)$, radius $r = 3$",
          "Center $(-1, 1)$, radius $r = 3$",
          "Center $(1, -1)$, radius $r = 9$",
          "Center $(0, 0)$, radius $r = 3$",
          "Center $(1, 1)$, radius $r = 3$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (1, -1)$ and radius $r = \\sqrt{9} = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $7$ candidates?",
        "options": [
          "$35$",
          "$105$",
          "$45$",
          "$30$",
          "$21$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{2}(x + 2) = 4$.",
        "options": [
          "$14$",
          "$16$",
          "$12$",
          "$8$",
          "$16$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 2 = 2^{4} = 16 \\implies x = 16 - 2 = 14$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(15^\\circ)\\cos(15^\\circ)$.",
        "options": [
          "$\\sin(30^\\circ)$",
          "$\\cos(30^\\circ)$",
          "$\\tan(30^\\circ)$",
          "$\\frac{1}{2}\\sin(30^\\circ)$",
          "$2\\sin(15^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 15^\\circ$ gives $\\sin(30^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 1$, the $x$-axis, and vertical lines $x = 0$ and $x = 2$.",
        "options": [
          "$10$",
          "$8$",
          "$11$",
          "$12$",
          "$8$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{2} (3x^2 + 1)\\,dx = [x^3 + 1x]_0^{2} = (2^3 + 1(2)) - 0 = 10$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 2x$ and $g(x) = x^2 + 1$, evaluate $f(g(2))$.",
        "options": [
          "$10$",
          "$8$",
          "$12$",
          "$17$",
          "$5$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(2) = 2^2 + 1 = 5$. Then $f(5) = 2 \\times 5 = 10$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 10\\,\\text{cm}$ lies opposite angle $A = 30^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{10}{\\sin(30^\\circ)}$",
          "$10\\sin(30^\\circ)$",
          "$\\frac{10}{2\\sin(30^\\circ)}$",
          "$20\\sin(30^\\circ)$",
          "$10\\cos(30^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{10}{\\sin(30^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.4$ and $P(A \\cap B) = 0.2$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.080$",
          "$0.20$",
          "$0.60$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.2}{0.4} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{4}$.",
        "options": [
          "$6$",
          "$4$",
          "$4$",
          "$12$",
          "$10$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{4}{2} = 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $6$ sides?",
        "options": [
          "$720^\\circ$",
          "$900^\\circ$",
          "$540^\\circ$",
          "$1080^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (6 - 2) \\times 180^\\circ = 720^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 3x^2 - 18x + 7$.",
        "options": [
          "$3$",
          "$3$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 6x - 18 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 3$ and common ratio $r = 2$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$24$",
          "$48$",
          "$21$",
          "$27$",
          "$24$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 3 \\times 2^3 = 24$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 6\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$6.00\\pi\\,\\text{cm}^2$",
          "$6\\pi\\,\\text{cm}^2$",
          "$12.00\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(6)^2 \\left(\\frac{\\pi}{3}\\right) = 6.00\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 20$ and standard deviation $\\sigma = 4$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$12$",
          "$17$",
          "$36$",
          "$4$",
          "$65$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(4) = 12$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - 1)$, what is the numerical remainder?",
        "options": [
          "$4$",
          "$6$",
          "$1$",
          "$0$",
          "$-4$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(1)^3 - 3(1)^2 + 5 = 4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 2)$",
          "$y = f(x + 2)$",
          "$y = f(x) + 2$",
          "$y = f(x) - 2$",
          "$y = 2f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 2)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 1$.",
        "options": [
          "$y = 2x -1$",
          "$y = -\\frac{1}{2}x + 1$",
          "$y = 4x$",
          "$y = x + 1$",
          "$y = 2x + 1$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 2$. At $x = 1, y = 1$. Using $y - y_1 = m(x - x_1)$ yields $y = 2x -1$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$2$",
          "$7$",
          "$-2$",
          "$6$",
          "$-4$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (3)(2) + (4)(-1) = 6 - 4 = 2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.3$ and $P(E_2) = 0.5$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.150$",
          "$0.80$",
          "$0.65$",
          "$0.3$",
          "$0.5$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.3 \\times 0.5 = 0.150$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 5$ and common difference $d = 3$.",
        "options": [
          "$185$",
          "$165$",
          "$215$",
          "$32$",
          "$50$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(5) + 9(3)] = 185$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 2x^3 - 12x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$12$",
          "$-12$",
          "$24$",
          "$-24$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 6x^2 - 24x$, so $\\frac{d^2y}{dx^2} = 12x - 24$. At $x = 2$: 12(2) - 24 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{2} e^{2x}$ with respect to $x$.",
        "options": [
          "$x^{1} e^{2x}(2 + 2x)$",
          "$2 x^{1} e^{2x}$",
          "$2x^{2} e^{2x}$",
          "$22 x e^{2x}$",
          "$x^{2} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 2x^{1}, v' = 2e^{2x}$. Factoring gives $x^{1} e^{2x}(2 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.",
        "options": [
          "$10$",
          "$14$",
          "$8$",
          "$12$",
          "$7$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (3)(4) - (1)(2) = 10$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 2$, evaluate $\\int 2x(x^2 + 2)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 2)^4 + C$",
          "$\\frac{1}{3}(x^2 + 2)^3 + C$",
          "$(x^2 + 2)^4 + C$",
          "$\\frac{1}{2}(x^2 + 2)^4 + C$",
          "$6x^2(x^2 + 2)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 2)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{3}$.",
        "options": [
          "$\\cos(3\\theta) + i\\sin(3\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$3(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 3) + i\\sin(\\theta / 3)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 3$ yields $\\cos(3\\theta) + i\\sin(3\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{49}$",
          "$11$",
          "$\\sqrt{11}$",
          "$36$",
          "$\\sqrt{32}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 0\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 2\\,\\text{m s}^{-2}$ for $t = 4\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$16\\,\\text{m}$",
          "$26\\,\\text{m}$",
          "$11\\,\\text{m}$",
          "$8\\,\\text{m}$",
          "$4\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (0)(4) + 0.5(2)(4^2) = 16\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 10\\,\\Omega$ are wired in parallel across a 12\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$2.40\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$4.80\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$120\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{10}{2} = 5\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{12}{5} = 2.40\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 50\\,\\text{N}$ acts on a mass of 5\\,\\text{kg}$ against friction of 10\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$8.00\\,\\text{m s}^{-2}$",
          "$10.00\\,\\text{m s}^{-2}$",
          "$12.00\\,\\text{m s}^{-2}$",
          "$2.00\\,\\text{m s}^{-2}$",
          "$250\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 50 - 10 = 40\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{40}{5} = 8.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 200\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$1.70\\,\\text{m}$",
          "$68000\\,\\text{m}$",
          "$0.59\\,\\text{m}$",
          "$3.40\\,\\text{m}$",
          "$0.85\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{200} = 1.70\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 2\\,\\text{kg}$ moving at 6\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 4\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$6\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$3.00\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{2 \\times 6}{6} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 2\\,\\text{kg}$ is lifted vertically by 10\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$196.0\\,\\text{J}$",
          "$98.0\\,\\text{J}$",
          "$392.0\\,\\text{J}$",
          "$20\\,\\text{J}$",
          "$2.0\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (2)(9.8)(10) = 196.0\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 12\\,\\text{V}$ and internal resistance $r = 1\\,\\Omega$ is connected to load $R = 5\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$10.00\\,\\text{V}$",
          "$12\\,\\text{V}$",
          "$2.00\\,\\text{V}$",
          "$2.00\\,\\text{V}$",
          "$5.00\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{12}{6}$. Terminal $V = IR = 10.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 2\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 10\\,\\text{K}$?",
        "options": [
          "$84000\\,\\text{J}$",
          "$42000\\,\\text{J}$",
          "$168000\\,\\text{J}$",
          "$42000\\,\\text{J}$",
          "$20\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (2)(4200)(10) = 84000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 1000\\,\\text{kg}$ negotiates a curve of radius 50\\,\\text{m}$ at speed 20\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$8000\\,\\text{N}$",
          "$16000\\,\\text{N}$",
          "$4000\\,\\text{N}$",
          "$20000\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{1000 \\times 20^2}{50} = 8000\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 100\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.1\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$0.500\\,\\text{J}$",
          "$10.00\\,\\text{J}$",
          "$1.000\\,\\text{J}$",
          "$5.000\\,\\text{J}$",
          "$0.125\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(100)(0.1^2) = 0.500\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.02\\,\\text{m}$ have a potential difference of 100\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$5000\\,\\text{V m}^{-1}$",
          "$2500\\,\\text{V m}^{-1}$",
          "$10000\\,\\text{V m}^{-1}$",
          "$2\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{100}{0.02} = 5000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 20\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.1\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$2.00\\,\\text{N s}$",
          "$4.00\\,\\text{N s}$",
          "$200.0\\,\\text{N s}$",
          "$1.00\\,\\text{N s}$",
          "$20.1\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (20)(0.1) = 2.00\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Sodium (Z=11)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^1$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Sodium (Z=11), this is $1s^2 2s^2 2p^6 3s^1$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -1200\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -400\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-800\\,\\text{kJ mol}^{-1}$",
          "$800\\,\\text{kJ mol}^{-1}$",
          "$-1600\\,\\text{kJ mol}^{-1}$",
          "$-1200\\,\\text{kJ mol}^{-1}$",
          "$-400\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-1200) - (-400) = -800\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3CH_2OH}$.",
        "options": [
          "Ethanol",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3CH_2OH}$ matches the functional group of Ethanol."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Methane (CH_4) using VSEPR theory.",
        "options": [
          "Tetrahedral, 109.5°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Methane (CH_4) its characteristic geometry: Tetrahedral, 109.5°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.01\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$2.00$",
          "$12.00$",
          "$3.00$",
          "$1.00$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.01) = 2.00$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 50\\,\\text{cm}^3$ of a 0.1\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0050\\,\\text{mol}$",
          "$0.050\\,\\text{mol}$",
          "$0.00050\\,\\text{mol}$",
          "$5\\,\\text{mol}$",
          "$500.0\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.1 \\times \\frac{50}{1000} = 0.0050\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 3\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.30$",
          "$3.0$",
          "$0.70$",
          "$3.33$",
          "$0.15$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{3}{10.0} = 0.30$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (75%) and $^{37}\\text{Cl}$ (25%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.50$",
          "$36.00$",
          "$36.00$",
          "$35.00$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(75) + 37(25)}{100} = 35.50$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Mitochondria in eukaryotic cells?",
        "options": [
          "ATP synthesis via oxidative phosphorylation",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Mitochondria is ATP synthesis via oxidative phosphorylation."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 20% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "30%",
          "20%",
          "40%",
          "80%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 20\\%$. $%G + \\%C = 100 - 40 = 60\\%$. Since $%G = \\%C$, Cytosine is $\\frac{60}{2} = 30\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 25\\,\\mu\\text{m}$ is viewed under magnification $\\times 400$. Calculate its image size in mm.",
        "options": [
          "$10.00\\,\\text{mm}$",
          "$100.0\\,\\text{mm}$",
          "$1.000\\,\\text{mm}$",
          "$10000\\,\\text{mm}$",
          "$16.00\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 25\\,\\mu\\text{m} \\times 400 = 10000\\,\\mu\\text{m} = 10.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-GGA-CAT-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-CCU-GUA-3'$",
          "$5'-TAC-GGA-CAT-3'$",
          "$3'-AUG-CCU-GUA-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-CCU-GUA-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 200$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$50$",
          "$150$",
          "$100$",
          "$25$",
          "$200$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 200 = 50$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "full_mock_2": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{4}{\\sqrt{4} - \\sqrt{3}}$.",
        "options": [
          "$4(\\sqrt{4} + \\sqrt{3})$",
          "$4(\\sqrt{4} - \\sqrt{3})$",
          "$\\frac{4(\\sqrt{4} + \\sqrt{3})}{7}$",
          "$4\\sqrt{3}$",
          "$4\\sqrt{4}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{4} + \\sqrt{3})$. The denominator simplifies to $(4) - (3) = 1$. The result is $4(\\sqrt{4} + \\sqrt{3})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = 3x + 2$.",
        "options": [
          "$-\\frac{1}{3}$",
          "$3$",
          "$-3$",
          "$\\frac{1}{3}$",
          "$2$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = 3$, the perpendicular gradient is $m_2 = -\\frac{1}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 4x^{3} - 8x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 2$.",
        "options": [
          "$40$",
          "$48$",
          "$36$",
          "$44$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 12x^{2} - 8$. At $x = 2$, this equals $12(2^{2}) - 8 = 40$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 16 = 0$ have two distinct real roots?",
        "options": [
          "$k < -4$ or $k > 4$",
          "$-4 < k < 4$",
          "$k = 4$",
          "$k \\ge 0$",
          "$k > 4$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(16) > 0 \\implies 4k^2 - 64 > 0 \\implies k^2 > 16 \\implies k < -4$ or $k > 4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - 2)^2 + (y + 2)^2 = 16$. Identify its center and radius.",
        "options": [
          "Center $(2, -2)$, radius $r = 4$",
          "Center $(-2, 2)$, radius $r = 4$",
          "Center $(2, -2)$, radius $r = 16$",
          "Center $(0, 0)$, radius $r = 4$",
          "Center $(2, 2)$, radius $r = 4$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (2, -2)$ and radius $r = \\sqrt{16} = 4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $8$ candidates?",
        "options": [
          "$56$",
          "$168$",
          "$66$",
          "$51$",
          "$24$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{3}(x + 3) = 3$.",
        "options": [
          "$24$",
          "$27$",
          "$21$",
          "$9$",
          "$27$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 3 = 3^{3} = 27 \\implies x = 27 - 3 = 24$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(22.5^\\circ)\\cos(22.5^\\circ)$.",
        "options": [
          "$\\sin(45^\\circ)$",
          "$\\cos(45^\\circ)$",
          "$\\tan(45^\\circ)$",
          "$\\frac{1}{2}\\sin(45^\\circ)$",
          "$2\\sin(22.5^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 22.5^\\circ$ gives $\\sin(45^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 2$, the $x$-axis, and vertical lines $x = 0$ and $x = 3$.",
        "options": [
          "$33$",
          "$29$",
          "$35$",
          "$27$",
          "$27$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{3} (3x^2 + 2)\\,dx = [x^3 + 2x]_0^{3} = (3^3 + 2(3)) - 0 = 33$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 3x$ and $g(x) = x^2 + 2$, evaluate $f(g(1))$.",
        "options": [
          "$9$",
          "$6$",
          "$12$",
          "$11$",
          "$5$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(1) = 1^2 + 2 = 3$. Then $f(3) = 3 \\times 3 = 9$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 14\\,\\text{cm}$ lies opposite angle $A = 45^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{14}{\\sin(45^\\circ)}$",
          "$14\\sin(45^\\circ)$",
          "$\\frac{14}{2\\sin(45^\\circ)}$",
          "$28\\sin(45^\\circ)$",
          "$14\\cos(45^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{14}{\\sin(45^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.5$ and $P(A \\cap B) = 0.25$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.125$",
          "$0.25$",
          "$0.75$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.25}{0.5} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{5}$.",
        "options": [
          "$10$",
          "$5$",
          "$10$",
          "$20$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{5}{2} = 10$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $8$ sides?",
        "options": [
          "$1080^\\circ$",
          "$1260^\\circ$",
          "$900^\\circ$",
          "$1440^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (8 - 2) \\times 180^\\circ = 1080^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 2x^2 - 12x + 7$.",
        "options": [
          "$3$",
          "$2$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 4x - 12 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 2$ and common ratio $r = 3$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$54$",
          "$162$",
          "$52$",
          "$56$",
          "$24$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 2 \\times 3^3 = 54$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 4\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$2.67\\pi\\,\\text{cm}^2$",
          "$4\\pi\\,\\text{cm}^2$",
          "$5.33\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(4)^2 \\left(\\frac{\\pi}{3}\\right) = 2.67\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 25$ and standard deviation $\\sigma = 5$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$15$",
          "$20$",
          "$45$",
          "$5$",
          "$80$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(5) = 15$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - 2)$, what is the numerical remainder?",
        "options": [
          "$9$",
          "$11$",
          "$6$",
          "$0$",
          "$-9$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(2)^3 - 3(2)^2 + 5 = 9$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 3)$",
          "$y = f(x + 3)$",
          "$y = f(x) + 3$",
          "$y = f(x) - 3$",
          "$y = 3f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 3)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 2$.",
        "options": [
          "$y = 4x -4$",
          "$y = -\\frac{1}{4}x + 1$",
          "$y = 8x$",
          "$y = x + 2$",
          "$y = 4x + 4$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 4$. At $x = 2, y = 4$. Using $y - y_1 = m(x - x_1)$ yields $y = 4x -4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$5$",
          "$10$",
          "$1$",
          "$8$",
          "$-3$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (4)(2) + (3)(-1) = 8 - 3 = 5$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.4$ and $P(E_2) = 0.5$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.200$",
          "$0.90$",
          "$0.70$",
          "$0.4$",
          "$0.5$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.4 \\times 0.5 = 0.200$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 7$ and common difference $d = 4$.",
        "options": [
          "$250$",
          "$230$",
          "$280$",
          "$43$",
          "$70$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(7) + 9(4)] = 250$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 3x^3 - 18x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$18$",
          "$-18$",
          "$36$",
          "$-36$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 9x^2 - 36x$, so $\\frac{d^2y}{dx^2} = 18x - 36$. At $x = 2$: 18(2) - 36 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{3} e^{2x}$ with respect to $x$.",
        "options": [
          "$x^{2} e^{2x}(3 + 2x)$",
          "$3 x^{2} e^{2x}$",
          "$2x^{3} e^{2x}$",
          "$23 x e^{2x}$",
          "$x^{3} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 3x^{2}, v' = 2e^{2x}$. Factoring gives $x^{2} e^{2x}(3 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.",
        "options": [
          "$10$",
          "$14$",
          "$8$",
          "$12$",
          "$7$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (4)(3) - (1)(2) = 10$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 3$, evaluate $\\int 2x(x^2 + 3)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 3)^4 + C$",
          "$\\frac{1}{3}(x^2 + 3)^3 + C$",
          "$(x^2 + 3)^4 + C$",
          "$\\frac{1}{2}(x^2 + 3)^4 + C$",
          "$6x^2(x^2 + 3)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 3)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{4}$.",
        "options": [
          "$\\cos(4\\theta) + i\\sin(4\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$4(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 4) + i\\sin(\\theta / 4)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 4$ yields $\\cos(4\\theta) + i\\sin(4\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 2 \\\\ 6 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{49}$",
          "$11$",
          "$\\sqrt{11}$",
          "$36$",
          "$\\sqrt{27}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{3^2 + 2^2 + 6^2} = \\sqrt{49}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 5\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 3\\,\\text{m s}^{-2}$ for $t = 3\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$28.5\\,\\text{m}$",
          "$38.5\\,\\text{m}$",
          "$23.5\\,\\text{m}$",
          "$24\\,\\text{m}$",
          "$4.5\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (5)(3) + 0.5(3)(3^2) = 28.5\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 20\\,\\Omega$ are wired in parallel across a 24\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$2.40\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$4.80\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$480\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{20}{2} = 10\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{24}{10} = 2.40\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 80\\,\\text{N}$ acts on a mass of 10\\,\\text{kg}$ against friction of 20\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$6.00\\,\\text{m s}^{-2}$",
          "$8.00\\,\\text{m s}^{-2}$",
          "$10.00\\,\\text{m s}^{-2}$",
          "$2.00\\,\\text{m s}^{-2}$",
          "$800\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 80 - 20 = 60\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{60}{10} = 6.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 250\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$1.36\\,\\text{m}$",
          "$85000\\,\\text{m}$",
          "$0.74\\,\\text{m}$",
          "$2.72\\,\\text{m}$",
          "$0.68\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{250} = 1.36\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 3\\,\\text{kg}$ moving at 4\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 3\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$4\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{3 \\times 4}{6} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 4\\,\\text{kg}$ is lifted vertically by 5\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$196.0\\,\\text{J}$",
          "$98.0\\,\\text{J}$",
          "$392.0\\,\\text{J}$",
          "$20\\,\\text{J}$",
          "$2.0\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (4)(9.8)(5) = 196.0\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 9\\,\\text{V}$ and internal resistance $r = 2\\,\\Omega$ is connected to load $R = 4\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$6.00\\,\\text{V}$",
          "$9\\,\\text{V}$",
          "$3.00\\,\\text{V}$",
          "$1.50\\,\\text{V}$",
          "$3.00\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{9}{6}$. Terminal $V = IR = 6.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 1\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 20\\,\\text{K}$?",
        "options": [
          "$84000\\,\\text{J}$",
          "$42000\\,\\text{J}$",
          "$168000\\,\\text{J}$",
          "$84000\\,\\text{J}$",
          "$20\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (1)(4200)(20) = 84000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 1200\\,\\text{kg}$ negotiates a curve of radius 45\\,\\text{m}$ at speed 15\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$6000\\,\\text{N}$",
          "$12000\\,\\text{N}$",
          "$3000\\,\\text{N}$",
          "$18000\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{1200 \\times 15^2}{45} = 6000\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 200\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.2\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$4.000\\,\\text{J}$",
          "$40.00\\,\\text{J}$",
          "$8.000\\,\\text{J}$",
          "$20.000\\,\\text{J}$",
          "$1.000\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(200)(0.2^2) = 4.000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.05\\,\\text{m}$ have a potential difference of 200\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$4000\\,\\text{V m}^{-1}$",
          "$2000\\,\\text{V m}^{-1}$",
          "$8000\\,\\text{V m}^{-1}$",
          "$10\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{200}{0.05} = 4000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 30\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.2\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$6.00\\,\\text{N s}$",
          "$12.00\\,\\text{N s}$",
          "$150.0\\,\\text{N s}$",
          "$3.00\\,\\text{N s}$",
          "$30.2\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (30)(0.2) = 6.00\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Magnesium (Z=12)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^2$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Magnesium (Z=12), this is $1s^2 2s^2 2p^6 3s^2$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -1500\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -500\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-1000\\,\\text{kJ mol}^{-1}$",
          "$1000\\,\\text{kJ mol}^{-1}$",
          "$-2000\\,\\text{kJ mol}^{-1}$",
          "$-1500\\,\\text{kJ mol}^{-1}$",
          "$-500\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-1500) - (-500) = -1000\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3COOH}$.",
        "options": [
          "Ethanoic acid",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3COOH}$ matches the functional group of Ethanoic acid."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Ammonia (NH_3) using VSEPR theory.",
        "options": [
          "Trigonal pyramidal, ~107°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Ammonia (NH_3) its characteristic geometry: Trigonal pyramidal, ~107°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.001\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$3.00$",
          "$11.00$",
          "$4.00$",
          "$2.00$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.001) = 3.00$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 25\\,\\text{cm}^3$ of a 0.2\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0050\\,\\text{mol}$",
          "$0.050\\,\\text{mol}$",
          "$0.00050\\,\\text{mol}$",
          "$5\\,\\text{mol}$",
          "$125.0\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.2 \\times \\frac{25}{1000} = 0.0050\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 4\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.40$",
          "$4.0$",
          "$0.60$",
          "$2.50$",
          "$0.20$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{4}{10.0} = 0.40$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (70%) and $^{37}\\text{Cl}$ (30%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.60$",
          "$36.00$",
          "$36.10$",
          "$35.10$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(70) + 37(30)}{100} = 35.60$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Rough Endoplasmic Reticulum in eukaryotic cells?",
        "options": [
          "Synthesis and folding of secretory proteins",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Rough Endoplasmic Reticulum is Synthesis and folding of secretory proteins."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 24% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "26%",
          "24%",
          "48%",
          "76%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 24\\%$. $%G + \\%C = 100 - 48 = 52\\%$. Since $%G = \\%C$, Cytosine is $\\frac{52}{2} = 26\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 40\\,\\mu\\text{m}$ is viewed under magnification $\\times 200$. Calculate its image size in mm.",
        "options": [
          "$8.00\\,\\text{mm}$",
          "$80.0\\,\\text{mm}$",
          "$0.800\\,\\text{mm}$",
          "$8000\\,\\text{mm}$",
          "$5.00\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 40\\,\\mu\\text{m} \\times 200 = 8000\\,\\mu\\text{m} = 8.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-CGA-TTA-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-GCU-AAU-3'$",
          "$5'-TAC-CGA-TTA-3'$",
          "$3'-AUG-GCU-AAU-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-GCU-AAU-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 400$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$100$",
          "$300$",
          "$200$",
          "$50$",
          "$400$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 400 = 100$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "full_mock_3": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{2}{\\sqrt{6} - \\sqrt{5}}$.",
        "options": [
          "$2(\\sqrt{6} + \\sqrt{5})$",
          "$2(\\sqrt{6} - \\sqrt{5})$",
          "$\\frac{2(\\sqrt{6} + \\sqrt{5})}{11}$",
          "$2\\sqrt{5}$",
          "$2\\sqrt{6}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{6} + \\sqrt{5})$. The denominator simplifies to $(6) - (5) = 1$. The result is $2(\\sqrt{6} + \\sqrt{5})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = 4x + 3$.",
        "options": [
          "$-\\frac{1}{4}$",
          "$4$",
          "$-4$",
          "$\\frac{1}{4}$",
          "$3$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = 4$, the perpendicular gradient is $m_2 = -\\frac{1}{4}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 5x^{2} - 10x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 1$.",
        "options": [
          "$0$",
          "$10$",
          "$-5$",
          "$5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 10x^{1} - 10$. At $x = 1$, this equals $10(1^{1}) - 10 = 0$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 25 = 0$ have two distinct real roots?",
        "options": [
          "$k < -5$ or $k > 5$",
          "$-5 < k < 5$",
          "$k = 5$",
          "$k \\ge 0$",
          "$k > 5$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(25) > 0 \\implies 4k^2 - 100 > 0 \\implies k^2 > 25 \\implies k < -5$ or $k > 5$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - -1)^2 + (y + 1)^2 = 25$. Identify its center and radius.",
        "options": [
          "Center $(-1, -1)$, radius $r = 5$",
          "Center $(--1, 1)$, radius $r = 5$",
          "Center $(-1, -1)$, radius $r = 25$",
          "Center $(0, 0)$, radius $r = 5$",
          "Center $(-1, 1)$, radius $r = 5$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (-1, -1)$ and radius $r = \\sqrt{25} = 5$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $9$ candidates?",
        "options": [
          "$84$",
          "$252$",
          "$94$",
          "$79$",
          "$27$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{9}{3} = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{5}(x + 5) = 2$.",
        "options": [
          "$20$",
          "$25$",
          "$15$",
          "$10$",
          "$32$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 5 = 5^{2} = 25 \\implies x = 25 - 5 = 20$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(30^\\circ)\\cos(30^\\circ)$.",
        "options": [
          "$\\sin(60^\\circ)$",
          "$\\cos(60^\\circ)$",
          "$\\tan(60^\\circ)$",
          "$\\frac{1}{2}\\sin(60^\\circ)$",
          "$2\\sin(30^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 30^\\circ$ gives $\\sin(60^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 3$, the $x$-axis, and vertical lines $x = 0$ and $x = 2$.",
        "options": [
          "$14$",
          "$8$",
          "$17$",
          "$12$",
          "$8$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{2} (3x^2 + 3)\\,dx = [x^3 + 3x]_0^{2} = (2^3 + 3(2)) - 0 = 14$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 4x$ and $g(x) = x^2 + 3$, evaluate $f(g(2))$.",
        "options": [
          "$28$",
          "$24$",
          "$32$",
          "$67$",
          "$11$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(2) = 2^2 + 3 = 7$. Then $f(7) = 4 \\times 7 = 28$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 12\\,\\text{cm}$ lies opposite angle $A = 60^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{12}{\\sin(60^\\circ)}$",
          "$12\\sin(60^\\circ)$",
          "$\\frac{12}{2\\sin(60^\\circ)}$",
          "$24\\sin(60^\\circ)$",
          "$12\\cos(60^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{12}{\\sin(60^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.6$ and $P(A \\cap B) = 0.3$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.180$",
          "$0.30$",
          "$0.90$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.3}{0.6} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{6}$.",
        "options": [
          "$15$",
          "$6$",
          "$20$",
          "$30$",
          "$19$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{6}{2} = 15$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $10$ sides?",
        "options": [
          "$1440^\\circ$",
          "$1620^\\circ$",
          "$1260^\\circ$",
          "$1800^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (10 - 2) \\times 180^\\circ = 1440^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 4x^2 - 24x + 7$.",
        "options": [
          "$3$",
          "$4$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 8x - 24 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 5$ and common ratio $r = 2$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$40$",
          "$80$",
          "$35$",
          "$45$",
          "$40$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 5 \\times 2^3 = 40$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 8\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$10.67\\pi\\,\\text{cm}^2$",
          "$8\\pi\\,\\text{cm}^2$",
          "$21.33\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(8)^2 \\left(\\frac{\\pi}{3}\\right) = 10.67\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 30$ and standard deviation $\\sigma = 3$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$9$",
          "$14$",
          "$27$",
          "$3$",
          "$95$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(3) = 9$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - -1)$, what is the numerical remainder?",
        "options": [
          "$0$",
          "$2$",
          "$-3$",
          "$0$",
          "$-0$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(-1)^3 - 3(-1)^2 + 5 = 0$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 4 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 4)$",
          "$y = f(x + 4)$",
          "$y = f(x) + 4$",
          "$y = f(x) - 4$",
          "$y = 4f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 4)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 1$.",
        "options": [
          "$y = 2x -1$",
          "$y = -\\frac{1}{2}x + 1$",
          "$y = 4x$",
          "$y = x + 1$",
          "$y = 2x + 1$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 2$. At $x = 1, y = 1$. Using $y - y_1 = m(x - x_1)$ yields $y = 2x -1$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$-1$",
          "$4$",
          "$-5$",
          "$4$",
          "$-5$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (2)(2) + (5)(-1) = 4 - 5 = -1$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.5$ and $P(E_2) = 0.4$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.200$",
          "$0.90$",
          "$0.70$",
          "$0.5$",
          "$0.4$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.5 \\times 0.4 = 0.200$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 4$ and common difference $d = 5$.",
        "options": [
          "$265$",
          "$245$",
          "$295$",
          "$49$",
          "$40$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(4) + 9(5)] = 265$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 1x^3 - 6x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$6$",
          "$-6$",
          "$12$",
          "$-12$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 3x^2 - 12x$, so $\\frac{d^2y}{dx^2} = 6x - 12$. At $x = 2$: 6(2) - 12 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{4} e^{2x}$ with respect to $x$.",
        "options": [
          "$x^{3} e^{2x}(4 + 2x)$",
          "$4 x^{3} e^{2x}$",
          "$2x^{4} e^{2x}$",
          "$24 x e^{2x}$",
          "$x^{4} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 4x^{3}, v' = 2e^{2x}$. Factoring gives $x^{3} e^{2x}(4 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 5 & 1 \\\\ 2 & 2 \\end{pmatrix}$.",
        "options": [
          "$8$",
          "$12$",
          "$6$",
          "$10$",
          "$7$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (5)(2) - (1)(2) = 8$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 4$, evaluate $\\int 2x(x^2 + 4)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 4)^4 + C$",
          "$\\frac{1}{3}(x^2 + 4)^3 + C$",
          "$(x^2 + 4)^4 + C$",
          "$\\frac{1}{2}(x^2 + 4)^4 + C$",
          "$6x^2(x^2 + 4)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 4)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{6}$.",
        "options": [
          "$\\cos(6\\theta) + i\\sin(6\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$6(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 6) + i\\sin(\\theta / 6)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 6$ yields $\\cos(6\\theta) + i\\sin(6\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 4 \\\\ 8 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{81}$",
          "$13$",
          "$\\sqrt{13}$",
          "$32$",
          "$\\sqrt{63}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{1^2 + 4^2 + 8^2} = \\sqrt{81}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 10\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 2\\,\\text{m s}^{-2}$ for $t = 5\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$75\\,\\text{m}$",
          "$85\\,\\text{m}$",
          "$70\\,\\text{m}$",
          "$60\\,\\text{m}$",
          "$5\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (10)(5) + 0.5(2)(5^2) = 75\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 30\\,\\Omega$ are wired in parallel across a 12\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$0.80\\,\\text{A}$",
          "$0.40\\,\\text{A}$",
          "$1.60\\,\\text{A}$",
          "$0.40\\,\\text{A}$",
          "$360\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{30}{2} = 15\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{12}{15} = 0.80\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 60\\,\\text{N}$ acts on a mass of 8\\,\\text{kg}$ against friction of 12\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$6.00\\,\\text{m s}^{-2}$",
          "$7.50\\,\\text{m s}^{-2}$",
          "$9.00\\,\\text{m s}^{-2}$",
          "$1.50\\,\\text{m s}^{-2}$",
          "$480\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 60 - 12 = 48\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{48}{8} = 6.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 400\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$0.85\\,\\text{m}$",
          "$136000\\,\\text{m}$",
          "$1.18\\,\\text{m}$",
          "$1.70\\,\\text{m}$",
          "$0.42\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{400} = 0.85\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 2\\,\\text{kg}$ moving at 5\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 3\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$5\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$3.33\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{2 \\times 5}{5} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 3\\,\\text{kg}$ is lifted vertically by 8\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$235.2\\,\\text{J}$",
          "$117.6\\,\\text{J}$",
          "$470.4\\,\\text{J}$",
          "$24\\,\\text{J}$",
          "$2.4\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (3)(9.8)(8) = 235.2\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 6\\,\\text{V}$ and internal resistance $r = 0.5\\,\\Omega$ is connected to load $R = 2.5\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$5.00\\,\\text{V}$",
          "$6\\,\\text{V}$",
          "$1.00\\,\\text{V}$",
          "$2.00\\,\\text{V}$",
          "$2.50\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{6}{3}$. Terminal $V = IR = 5.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 3\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 15\\,\\text{K}$?",
        "options": [
          "$189000\\,\\text{J}$",
          "$94500\\,\\text{J}$",
          "$378000\\,\\text{J}$",
          "$63000\\,\\text{J}$",
          "$45\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (3)(4200)(15) = 189000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 800\\,\\text{kg}$ negotiates a curve of radius 100\\,\\text{m}$ at speed 25\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$5000\\,\\text{N}$",
          "$10000\\,\\text{N}$",
          "$2500\\,\\text{N}$",
          "$20000\\,\\text{N}$",
          "$200\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{800 \\times 25^2}{100} = 5000\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 150\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.1\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$0.750\\,\\text{J}$",
          "$15.00\\,\\text{J}$",
          "$1.500\\,\\text{J}$",
          "$7.500\\,\\text{J}$",
          "$0.188\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(150)(0.1^2) = 0.750\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.03\\,\\text{m}$ have a potential difference of 300\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$10000\\,\\text{V m}^{-1}$",
          "$5000\\,\\text{V m}^{-1}$",
          "$20000\\,\\text{V m}^{-1}$",
          "$9\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{300}{0.03} = 10000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 40\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.05\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$2.00\\,\\text{N s}$",
          "$4.00\\,\\text{N s}$",
          "$800.0\\,\\text{N s}$",
          "$1.00\\,\\text{N s}$",
          "$40.05\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (40)(0.05) = 2.00\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Aluminium (Z=13)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^2 3p^1$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Aluminium (Z=13), this is $1s^2 2s^2 2p^6 3s^2 3p^1$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -900\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -300\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-600\\,\\text{kJ mol}^{-1}$",
          "$600\\,\\text{kJ mol}^{-1}$",
          "$-1200\\,\\text{kJ mol}^{-1}$",
          "$-900\\,\\text{kJ mol}^{-1}$",
          "$-300\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-900) - (-300) = -600\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3COCH_3}$.",
        "options": [
          "Propanone",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3COCH_3}$ matches the functional group of Propanone."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Water (H_2O) using VSEPR theory.",
        "options": [
          "Bent / Non-linear, ~104.5°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Water (H_2O) its characteristic geometry: Bent / Non-linear, ~104.5°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.0001\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$4.00$",
          "$10.00$",
          "$5.00$",
          "$3.00$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.0001) = 4.00$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 100\\,\\text{cm}^3$ of a 0.05\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0050\\,\\text{mol}$",
          "$0.050\\,\\text{mol}$",
          "$0.00050\\,\\text{mol}$",
          "$5\\,\\text{mol}$",
          "$2000.0\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.05 \\times \\frac{100}{1000} = 0.0050\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 2.5\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.25$",
          "$2.5$",
          "$0.75$",
          "$4.00$",
          "$0.13$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{2.5}{10.0} = 0.25$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (80%) and $^{37}\\text{Cl}$ (20%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.40$",
          "$36.00$",
          "$35.90$",
          "$34.90$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(80) + 37(20)}{100} = 35.40$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Golgi Apparatus in eukaryotic cells?",
        "options": [
          "Modification, packaging and sorting of glycoproteins",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Golgi Apparatus is Modification, packaging and sorting of glycoproteins."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 28% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "22%",
          "28%",
          "56%",
          "72%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 28\\%$. $%G + \\%C = 100 - 56 = 44\\%$. Since $%G = \\%C$, Cytosine is $\\frac{44}{2} = 22\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 15\\,\\mu\\text{m}$ is viewed under magnification $\\times 1000$. Calculate its image size in mm.",
        "options": [
          "$15.00\\,\\text{mm}$",
          "$150.0\\,\\text{mm}$",
          "$1.500\\,\\text{mm}$",
          "$15000\\,\\text{mm}$",
          "$66.67\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 15\\,\\mu\\text{m} \\times 1000 = 15000\\,\\mu\\text{m} = 15.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-AAA-GCT-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-UUU-CGA-3'$",
          "$5'-TAC-AAA-GCT-3'$",
          "$3'-AUG-UUU-CGA-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-UUU-CGA-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 300$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$75$",
          "$225$",
          "$150$",
          "$37.5$",
          "$300$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 300 = 75$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "diagnostic_1": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{5}{\\sqrt{7} - \\sqrt{6}}$.",
        "options": [
          "$5(\\sqrt{7} + \\sqrt{6})$",
          "$5(\\sqrt{7} - \\sqrt{6})$",
          "$\\frac{5(\\sqrt{7} + \\sqrt{6})}{13}$",
          "$5\\sqrt{6}$",
          "$5\\sqrt{7}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{7} + \\sqrt{6})$. The denominator simplifies to $(7) - (6) = 1$. The result is $5(\\sqrt{7} + \\sqrt{6})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = -2x + 4$.",
        "options": [
          "$\\frac{1}{2}$",
          "$-2$",
          "$--2$",
          "$-\\frac{1}{2}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = -2$, the perpendicular gradient is $m_2 = -\\frac{1}{-2}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 2x^{5} - 4x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 2$.",
        "options": [
          "$156$",
          "$160$",
          "$154$",
          "$158$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 10x^{4} - 4$. At $x = 2$, this equals $10(2^{4}) - 4 = 156$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 36 = 0$ have two distinct real roots?",
        "options": [
          "$k < -6$ or $k > 6$",
          "$-6 < k < 6$",
          "$k = 6$",
          "$k \\ge 0$",
          "$k > 6$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(36) > 0 \\implies 4k^2 - 144 > 0 \\implies k^2 > 36 \\implies k < -6$ or $k > 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - -2)^2 + (y + 2)^2 = 36$. Identify its center and radius.",
        "options": [
          "Center $(-2, -2)$, radius $r = 6$",
          "Center $(--2, 2)$, radius $r = 6$",
          "Center $(-2, -2)$, radius $r = 36$",
          "Center $(0, 0)$, radius $r = 6$",
          "Center $(-2, 2)$, radius $r = 6$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (-2, -2)$ and radius $r = \\sqrt{36} = 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $6$ candidates?",
        "options": [
          "$20$",
          "$60$",
          "$30$",
          "$15$",
          "$18$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{6}{3} = \\frac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1} = 20$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{2}(x + 2) = 5$.",
        "options": [
          "$30$",
          "$32$",
          "$28$",
          "$10$",
          "$25$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 2 = 2^{5} = 32 \\implies x = 32 - 2 = 30$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(45^\\circ)\\cos(45^\\circ)$.",
        "options": [
          "$\\sin(90^\\circ)$",
          "$\\cos(90^\\circ)$",
          "$\\tan(90^\\circ)$",
          "$\\frac{1}{2}\\sin(90^\\circ)$",
          "$2\\sin(45^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 45^\\circ$ gives $\\sin(90^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 1$, the $x$-axis, and vertical lines $x = 0$ and $x = 4$.",
        "options": [
          "$68$",
          "$66$",
          "$69$",
          "$48$",
          "$64$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{4} (3x^2 + 1)\\,dx = [x^3 + 1x]_0^{4} = (4^3 + 1(4)) - 0 = 68$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 5x$ and $g(x) = x^2 + 1$, evaluate $f(g(1))$.",
        "options": [
          "$10$",
          "$5$",
          "$15$",
          "$26$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(1) = 1^2 + 1 = 2$. Then $f(2) = 5 \\times 2 = 10$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 16\\,\\text{cm}$ lies opposite angle $A = 30^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{16}{\\sin(30^\\circ)}$",
          "$16\\sin(30^\\circ)$",
          "$\\frac{16}{2\\sin(30^\\circ)}$",
          "$32\\sin(30^\\circ)$",
          "$16\\cos(30^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{16}{\\sin(30^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.3$ and $P(A \\cap B) = 0.15$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.045$",
          "$0.15$",
          "$0.45$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.15}{0.3} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{4}$.",
        "options": [
          "$6$",
          "$4$",
          "$4$",
          "$12$",
          "$10$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{4}{2} = 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $5$ sides?",
        "options": [
          "$540^\\circ$",
          "$720^\\circ$",
          "$360^\\circ$",
          "$900^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (5 - 2) \\times 180^\\circ = 540^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 1x^2 - 6x + 7$.",
        "options": [
          "$3$",
          "$1$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 2x - 6 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 1$ and common ratio $r = 4$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$64$",
          "$256$",
          "$63$",
          "$65$",
          "$16$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 1 \\times 4^3 = 64$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 10\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$16.67\\pi\\,\\text{cm}^2$",
          "$10\\pi\\,\\text{cm}^2$",
          "$33.33\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(10)^2 \\left(\\frac{\\pi}{3}\\right) = 16.67\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 40$ and standard deviation $\\sigma = 6$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$18$",
          "$23$",
          "$54$",
          "$6$",
          "$125$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(6) = 18$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - 3)$, what is the numerical remainder?",
        "options": [
          "$32$",
          "$34$",
          "$29$",
          "$0$",
          "$-32$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(3)^3 - 3(3)^2 + 5 = 32$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 1)$",
          "$y = f(x + 1)$",
          "$y = f(x) + 1$",
          "$y = f(x) - 1$",
          "$y = 1f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 2$.",
        "options": [
          "$y = 4x -4$",
          "$y = -\\frac{1}{4}x + 1$",
          "$y = 8x$",
          "$y = x + 2$",
          "$y = 4x + 4$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 4$. At $x = 2, y = 4$. Using $y - y_1 = m(x - x_1)$ yields $y = 4x -4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 5 \\\\ 2 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$8$",
          "$13$",
          "$4$",
          "$10$",
          "$-2$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (5)(2) + (2)(-1) = 10 - 2 = 8$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.2$ and $P(E_2) = 0.6$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.120$",
          "$0.80$",
          "$0.68$",
          "$0.2$",
          "$0.6$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.2 \\times 0.6 = 0.120$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 6$ and common difference $d = 2$.",
        "options": [
          "$150$",
          "$130$",
          "$180$",
          "$24$",
          "$60$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(6) + 9(2)] = 150$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 4x^3 - 24x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$24$",
          "$-24$",
          "$48$",
          "$-48$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 12x^2 - 48x$, so $\\frac{d^2y}{dx^2} = 24x - 48$. At $x = 2$: 24(2) - 48 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{1} e^{2x}$ with respect to $x$.",
        "options": [
          "$e^{2x}(1 + 2x)$",
          "$1 x^{0} e^{2x}$",
          "$2x^{1} e^{2x}$",
          "$21 x e^{2x}$",
          "$x^{1} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 1x^{0}, v' = 2e^{2x}$. Factoring gives $x^{0} e^{2x}(1 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 2 & 1 \\\\ 2 & 5 \\end{pmatrix}$.",
        "options": [
          "$8$",
          "$12$",
          "$6$",
          "$10$",
          "$7$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (2)(5) - (1)(2) = 8$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 5$, evaluate $\\int 2x(x^2 + 5)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 5)^4 + C$",
          "$\\frac{1}{3}(x^2 + 5)^3 + C$",
          "$(x^2 + 5)^4 + C$",
          "$\\frac{1}{2}(x^2 + 5)^4 + C$",
          "$6x^2(x^2 + 5)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 5)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{3}$.",
        "options": [
          "$\\cos(3\\theta) + i\\sin(3\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$3(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 3) + i\\sin(\\theta / 3)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 3$ yields $\\cos(3\\theta) + i\\sin(3\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 8 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{81}$",
          "$13$",
          "$\\sqrt{13}$",
          "$32$",
          "$\\sqrt{48}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{4^2 + 1^2 + 8^2} = \\sqrt{81}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 0\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 4\\,\\text{m s}^{-2}$ for $t = 2\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$8\\,\\text{m}$",
          "$18\\,\\text{m}$",
          "$3\\,\\text{m}$",
          "$8\\,\\text{m}$",
          "$4\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (0)(2) + 0.5(4)(2^2) = 8\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 15\\,\\Omega$ are wired in parallel across a 18\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$2.40\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$4.80\\,\\text{A}$",
          "$1.20\\,\\text{A}$",
          "$270\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{15}{2} = 7.5\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{18}{7.5} = 2.40\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 40\\,\\text{N}$ acts on a mass of 4\\,\\text{kg}$ against friction of 8\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$8.00\\,\\text{m s}^{-2}$",
          "$10.00\\,\\text{m s}^{-2}$",
          "$12.00\\,\\text{m s}^{-2}$",
          "$2.00\\,\\text{m s}^{-2}$",
          "$160\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 40 - 8 = 32\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{32}{4} = 8.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 500\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$0.68\\,\\text{m}$",
          "$170000\\,\\text{m}$",
          "$1.47\\,\\text{m}$",
          "$1.36\\,\\text{m}$",
          "$0.34\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{500} = 0.68\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 4\\,\\text{kg}$ moving at 3\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 2\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$3\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$6.00\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{4 \\times 3}{6} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 5\\,\\text{kg}$ is lifted vertically by 4\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$196.0\\,\\text{J}$",
          "$98.0\\,\\text{J}$",
          "$392.0\\,\\text{J}$",
          "$20\\,\\text{J}$",
          "$2.0\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (5)(9.8)(4) = 196.0\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 12\\,\\text{V}$ and internal resistance $r = 1.5\\,\\Omega$ is connected to load $R = 4.5\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$9.00\\,\\text{V}$",
          "$12\\,\\text{V}$",
          "$3.00\\,\\text{V}$",
          "$2.00\\,\\text{V}$",
          "$4.50\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{12}{6}$. Terminal $V = IR = 9.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 2\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 25\\,\\text{K}$?",
        "options": [
          "$210000\\,\\text{J}$",
          "$105000\\,\\text{J}$",
          "$420000\\,\\text{J}$",
          "$105000\\,\\text{J}$",
          "$50\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (2)(4200)(25) = 210000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 1500\\,\\text{kg}$ negotiates a curve of radius 80\\,\\text{m}$ at speed 20\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$7500\\,\\text{N}$",
          "$15000\\,\\text{N}$",
          "$3750\\,\\text{N}$",
          "$30000\\,\\text{N}$",
          "$375\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{1500 \\times 20^2}{80} = 7500\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 250\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.05\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$0.313\\,\\text{J}$",
          "$12.50\\,\\text{J}$",
          "$0.626\\,\\text{J}$",
          "$6.250\\,\\text{J}$",
          "$0.078\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(250)(0.05^2) = 0.313\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.01\\,\\text{m}$ have a potential difference of 150\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$15000\\,\\text{V m}^{-1}$",
          "$7500\\,\\text{V m}^{-1}$",
          "$30000\\,\\text{V m}^{-1}$",
          "$1.5\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{150}{0.01} = 15000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 50\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.1\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$5.00\\,\\text{N s}$",
          "$10.00\\,\\text{N s}$",
          "$500.0\\,\\text{N s}$",
          "$2.50\\,\\text{N s}$",
          "$50.1\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (50)(0.1) = 5.00\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Phosphorus (Z=15)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^2 3p^3$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Phosphorus (Z=15), this is $1s^2 2s^2 2p^6 3s^2 3p^3$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -1100\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -350\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-750\\,\\text{kJ mol}^{-1}$",
          "$750\\,\\text{kJ mol}^{-1}$",
          "$-1450\\,\\text{kJ mol}^{-1}$",
          "$-1100\\,\\text{kJ mol}^{-1}$",
          "$-350\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-1100) - (-350) = -750\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3CHO}$.",
        "options": [
          "Ethanal",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3CHO}$ matches the functional group of Ethanal."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Boron trifluoride (BF_3) using VSEPR theory.",
        "options": [
          "Trigonal planar, 120°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Boron trifluoride (BF_3) its characteristic geometry: Trigonal planar, 120°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.05\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$1.30$",
          "$12.70$",
          "$2.30$",
          "$0.30$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.05) = 1.30$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 40\\,\\text{cm}^3$ of a 0.25\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0100\\,\\text{mol}$",
          "$0.100\\,\\text{mol}$",
          "$0.00100\\,\\text{mol}$",
          "$10\\,\\text{mol}$",
          "$160.0\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.25 \\times \\frac{40}{1000} = 0.0100\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 5\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.50$",
          "$5.0$",
          "$0.50$",
          "$2.00$",
          "$0.25$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{5}{10.0} = 0.50$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (60%) and $^{37}\\text{Cl}$ (40%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.80$",
          "$36.00$",
          "$36.30$",
          "$35.30$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(60) + 37(40)}{100} = 35.80$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Chloroplast in eukaryotic cells?",
        "options": [
          "Light-dependent and independent photosynthesis",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Chloroplast is Light-dependent and independent photosynthesis."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 18% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "32%",
          "18%",
          "36%",
          "82%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 18\\%$. $%G + \\%C = 100 - 36 = 64\\%$. Since $%G = \\%C$, Cytosine is $\\frac{64}{2} = 32\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 30\\,\\mu\\text{m}$ is viewed under magnification $\\times 500$. Calculate its image size in mm.",
        "options": [
          "$15.00\\,\\text{mm}$",
          "$150.0\\,\\text{mm}$",
          "$1.500\\,\\text{mm}$",
          "$15000\\,\\text{mm}$",
          "$16.67\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 30\\,\\mu\\text{m} \\times 500 = 15000\\,\\mu\\text{m} = 15.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-GCT-ACT-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-CGA-UGA-3'$",
          "$5'-TAC-GCT-ACT-3'$",
          "$3'-AUG-CGA-UGA-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-CGA-UGA-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 160$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$40$",
          "$120$",
          "$80$",
          "$20$",
          "$160$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 160 = 40$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "diagnostic_2": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{2}{\\sqrt{8} - \\sqrt{7}}$.",
        "options": [
          "$2(\\sqrt{8} + \\sqrt{7})$",
          "$2(\\sqrt{8} - \\sqrt{7})$",
          "$\\frac{2(\\sqrt{8} + \\sqrt{7})}{15}$",
          "$2\\sqrt{7}$",
          "$2\\sqrt{8}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{8} + \\sqrt{7})$. The denominator simplifies to $(8) - (7) = 1$. The result is $2(\\sqrt{8} + \\sqrt{7})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = -3x + 5$.",
        "options": [
          "$\\frac{1}{3}$",
          "$-3$",
          "$--3$",
          "$-\\frac{1}{3}$",
          "$5$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = -3$, the perpendicular gradient is $m_2 = -\\frac{1}{-3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 6x^{3} - 12x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 1$.",
        "options": [
          "$6$",
          "$18$",
          "$0$",
          "$12$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 18x^{2} - 12$. At $x = 1$, this equals $18(1^{2}) - 12 = 6$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 4 = 0$ have two distinct real roots?",
        "options": [
          "$k < -2$ or $k > 2$",
          "$-2 < k < 2$",
          "$k = 2$",
          "$k \\ge 0$",
          "$k > 2$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(4) > 0 \\implies 4k^2 - 16 > 0 \\implies k^2 > 4 \\implies k < -2$ or $k > 2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - 3)^2 + (y + 3)^2 = 49$. Identify its center and radius.",
        "options": [
          "Center $(3, -3)$, radius $r = 7$",
          "Center $(-3, 3)$, radius $r = 7$",
          "Center $(3, -3)$, radius $r = 49$",
          "Center $(0, 0)$, radius $r = 7$",
          "Center $(3, 3)$, radius $r = 7$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (3, -3)$ and radius $r = \\sqrt{49} = 7$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $10$ candidates?",
        "options": [
          "$120$",
          "$360$",
          "$130$",
          "$115$",
          "$30$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{3}(x + 3) = 4$.",
        "options": [
          "$78$",
          "$81$",
          "$75$",
          "$12$",
          "$64$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 3 = 3^{4} = 81 \\implies x = 81 - 3 = 78$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(60^\\circ)\\cos(60^\\circ)$.",
        "options": [
          "$\\sin(120^\\circ)$",
          "$\\cos(120^\\circ)$",
          "$\\tan(120^\\circ)$",
          "$\\frac{1}{2}\\sin(120^\\circ)$",
          "$2\\sin(60^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 60^\\circ$ gives $\\sin(120^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 2$, the $x$-axis, and vertical lines $x = 0$ and $x = 3$.",
        "options": [
          "$33$",
          "$29$",
          "$35$",
          "$27$",
          "$27$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{3} (3x^2 + 2)\\,dx = [x^3 + 2x]_0^{3} = (3^3 + 2(3)) - 0 = 33$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 2x$ and $g(x) = x^2 + 4$, evaluate $f(g(3))$.",
        "options": [
          "$26$",
          "$24$",
          "$28$",
          "$40$",
          "$10$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(3) = 3^2 + 4 = 13$. Then $f(13) = 2 \\times 13 = 26$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 20\\,\\text{cm}$ lies opposite angle $A = 45^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{20}{\\sin(45^\\circ)}$",
          "$20\\sin(45^\\circ)$",
          "$\\frac{20}{2\\sin(45^\\circ)}$",
          "$40\\sin(45^\\circ)$",
          "$20\\cos(45^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{20}{\\sin(45^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.4$ and $P(A \\cap B) = 0.2$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.080$",
          "$0.20$",
          "$0.60$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.2}{0.4} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{5}$.",
        "options": [
          "$10$",
          "$5$",
          "$10$",
          "$20$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{5}{2} = 10$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $12$ sides?",
        "options": [
          "$1800^\\circ$",
          "$1980^\\circ$",
          "$1620^\\circ$",
          "$2160^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (12 - 2) \\times 180^\\circ = 1800^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 5x^2 - 30x + 7$.",
        "options": [
          "$3$",
          "$5$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 10x - 30 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 4$ and common ratio $r = 2$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$32$",
          "$64$",
          "$28$",
          "$36$",
          "$32$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 4 \\times 2^3 = 32$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 12\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$24.00\\pi\\,\\text{cm}^2$",
          "$12\\pi\\,\\text{cm}^2$",
          "$48.00\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(12)^2 \\left(\\frac{\\pi}{3}\\right) = 24.00\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 50$ and standard deviation $\\sigma = 8$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$24$",
          "$29$",
          "$72$",
          "$8$",
          "$155$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(8) = 24$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - -2)$, what is the numerical remainder?",
        "options": [
          "$-23$",
          "$-21$",
          "$-26$",
          "$0$",
          "$--23$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(-2)^3 - 3(-2)^2 + 5 = -23$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 5)$",
          "$y = f(x + 5)$",
          "$y = f(x) + 5$",
          "$y = f(x) - 5$",
          "$y = 5f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 5)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 1$.",
        "options": [
          "$y = 2x -1$",
          "$y = -\\frac{1}{2}x + 1$",
          "$y = 4x$",
          "$y = x + 1$",
          "$y = 2x + 1$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 2$. At $x = 1, y = 1$. Using $y - y_1 = m(x - x_1)$ yields $y = 2x -1$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 1 \\\\ 6 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$-4$",
          "$1$",
          "$-8$",
          "$2$",
          "$-6$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (1)(2) + (6)(-1) = 2 - 6 = -4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.3$ and $P(E_2) = 0.7$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.210$",
          "$1.00$",
          "$0.79$",
          "$0.3$",
          "$0.7$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.3 \\times 0.7 = 0.210$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 8$ and common difference $d = 3$.",
        "options": [
          "$215$",
          "$195$",
          "$245$",
          "$35$",
          "$80$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(8) + 9(3)] = 215$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 2x^3 - 12x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$12$",
          "$-12$",
          "$24$",
          "$-24$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 6x^2 - 24x$, so $\\frac{d^2y}{dx^2} = 12x - 24$. At $x = 2$: 12(2) - 24 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{5} e^{2x}$ with respect to $x$.",
        "options": [
          "$x^{4} e^{2x}(5 + 2x)$",
          "$5 x^{4} e^{2x}$",
          "$2x^{5} e^{2x}$",
          "$25 x e^{2x}$",
          "$x^{5} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 5x^{4}, v' = 2e^{2x}$. Factoring gives $x^{4} e^{2x}(5 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 6 & 1 \\\\ 2 & 2 \\end{pmatrix}$.",
        "options": [
          "$10$",
          "$14$",
          "$8$",
          "$12$",
          "$8$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (6)(2) - (1)(2) = 10$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 2$, evaluate $\\int 2x(x^2 + 2)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 2)^4 + C$",
          "$\\frac{1}{3}(x^2 + 2)^3 + C$",
          "$(x^2 + 2)^4 + C$",
          "$\\frac{1}{2}(x^2 + 2)^4 + C$",
          "$6x^2(x^2 + 2)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 2)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{4}$.",
        "options": [
          "$\\cos(4\\theta) + i\\sin(4\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$4(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 4) + i\\sin(\\theta / 4)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 4$ yields $\\cos(4\\theta) + i\\sin(4\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 3 \\\\ 6 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{49}$",
          "$11$",
          "$\\sqrt{11}$",
          "$36$",
          "$\\sqrt{32}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 4\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 2\\,\\text{m s}^{-2}$ for $t = 4\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$32\\,\\text{m}$",
          "$42\\,\\text{m}$",
          "$27\\,\\text{m}$",
          "$24\\,\\text{m}$",
          "$4\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (4)(4) + 0.5(2)(4^2) = 32\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 25\\,\\Omega$ are wired in parallel across a 20\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$1.60\\,\\text{A}$",
          "$0.80\\,\\text{A}$",
          "$3.20\\,\\text{A}$",
          "$0.80\\,\\text{A}$",
          "$500\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{25}{2} = 12.5\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{20}{12.5} = 1.60\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 50\\,\\text{N}$ acts on a mass of 6\\,\\text{kg}$ against friction of 14\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$6.00\\,\\text{m s}^{-2}$",
          "$8.33\\,\\text{m s}^{-2}$",
          "$10.67\\,\\text{m s}^{-2}$",
          "$2.33\\,\\text{m s}^{-2}$",
          "$300\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 50 - 14 = 36\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{36}{6} = 6.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 300\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$1.13\\,\\text{m}$",
          "$102000\\,\\text{m}$",
          "$0.88\\,\\text{m}$",
          "$2.26\\,\\text{m}$",
          "$0.56\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{300} = 1.13\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 1\\,\\text{kg}$ moving at 8\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 3\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$8\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$2.67\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{1 \\times 8}{4} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 2\\,\\text{kg}$ is lifted vertically by 15\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$294.0\\,\\text{J}$",
          "$147.0\\,\\text{J}$",
          "$588.0\\,\\text{J}$",
          "$30\\,\\text{J}$",
          "$3.1\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (2)(9.8)(15) = 294.0\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 15\\,\\text{V}$ and internal resistance $r = 2\\,\\Omega$ is connected to load $R = 3\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$9.00\\,\\text{V}$",
          "$15\\,\\text{V}$",
          "$6.00\\,\\text{V}$",
          "$3.00\\,\\text{V}$",
          "$4.50\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{15}{5}$. Terminal $V = IR = 9.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 1\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 30\\,\\text{K}$?",
        "options": [
          "$126000\\,\\text{J}$",
          "$63000\\,\\text{J}$",
          "$252000\\,\\text{J}$",
          "$126000\\,\\text{J}$",
          "$30\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (1)(4200)(30) = 126000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 900\\,\\text{kg}$ negotiates a curve of radius 25\\,\\text{m}$ at speed 10\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$3600\\,\\text{N}$",
          "$7200\\,\\text{N}$",
          "$1800\\,\\text{N}$",
          "$9000\\,\\text{N}$",
          "$360\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{900 \\times 10^2}{25} = 3600\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 300\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.1\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$1.500\\,\\text{J}$",
          "$30.00\\,\\text{J}$",
          "$3.000\\,\\text{J}$",
          "$15.000\\,\\text{J}$",
          "$0.375\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(300)(0.1^2) = 1.500\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.05\\,\\text{m}$ have a potential difference of 250\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$5000\\,\\text{V m}^{-1}$",
          "$2500\\,\\text{V m}^{-1}$",
          "$10000\\,\\text{V m}^{-1}$",
          "$12.5\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{250}{0.05} = 5000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 25\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.2\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$5.00\\,\\text{N s}$",
          "$10.00\\,\\text{N s}$",
          "$125.0\\,\\text{N s}$",
          "$2.50\\,\\text{N s}$",
          "$25.2\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (25)(0.2) = 5.00\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Sulfur (Z=16)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^2 3p^4$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Sulfur (Z=16), this is $1s^2 2s^2 2p^6 3s^2 3p^4$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -1350\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -450\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-900\\,\\text{kJ mol}^{-1}$",
          "$900\\,\\text{kJ mol}^{-1}$",
          "$-1800\\,\\text{kJ mol}^{-1}$",
          "$-1350\\,\\text{kJ mol}^{-1}$",
          "$-450\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-1350) - (-450) = -900\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3COOCH_3}$.",
        "options": [
          "Methyl ethanoate",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3COOCH_3}$ matches the functional group of Methyl ethanoate."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Carbon dioxide (CO_2) using VSEPR theory.",
        "options": [
          "Linear, 180°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Carbon dioxide (CO_2) its characteristic geometry: Linear, 180°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.1\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$1.00$",
          "$13.00$",
          "$2.00$",
          "$0.00$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.1) = 1.00$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 20\\,\\text{cm}^3$ of a 0.5\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0100\\,\\text{mol}$",
          "$0.100\\,\\text{mol}$",
          "$0.00100\\,\\text{mol}$",
          "$10\\,\\text{mol}$",
          "$40.0\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.5 \\times \\frac{20}{1000} = 0.0100\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 6\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.60$",
          "$6.0$",
          "$0.40$",
          "$1.67$",
          "$0.30$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{6}{10.0} = 0.60$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (75%) and $^{37}\\text{Cl}$ (25%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.50$",
          "$36.00$",
          "$36.00$",
          "$35.00$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(75) + 37(25)}{100} = 35.50$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Lysosome in eukaryotic cells?",
        "options": [
          "Enzymatic hydrolysis of cellular waste",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Lysosome is Enzymatic hydrolysis of cellular waste."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 22% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "28%",
          "22%",
          "44%",
          "78%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 22\\%$. $%G + \\%C = 100 - 44 = 56\\%$. Since $%G = \\%C$, Cytosine is $\\frac{56}{2} = 28\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 50\\,\\mu\\text{m}$ is viewed under magnification $\\times 400$. Calculate its image size in mm.",
        "options": [
          "$20.00\\,\\text{mm}$",
          "$200.0\\,\\text{mm}$",
          "$2.000\\,\\text{mm}$",
          "$20000\\,\\text{mm}$",
          "$8.00\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 50\\,\\mu\\text{m} \\times 400 = 20000\\,\\mu\\text{m} = 20.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-TTT-ATC-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-AAA-UAG-3'$",
          "$5'-TAC-TTT-ATC-3'$",
          "$3'-AUG-AAA-UAG-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-AAA-UAG-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 240$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$60$",
          "$180$",
          "$120$",
          "$30$",
          "$240$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 240 = 60$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "diagnostic_3": {
    "Mathematics 1": [
      {
        "module": "Mathematics 1",
        "topic": "Surds & Indices",
        "difficulty": "Medium",
        "question": "Rationalise the denominator and simplify fully: $\\frac{3}{\\sqrt{11} - \\sqrt{10}}$.",
        "options": [
          "$3(\\sqrt{11} + \\sqrt{10})$",
          "$3(\\sqrt{11} - \\sqrt{10})$",
          "$\\frac{3(\\sqrt{11} + \\sqrt{10})}{21}$",
          "$3\\sqrt{10}$",
          "$3\\sqrt{11}$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by the conjugate $(\\sqrt{11} + \\sqrt{10})$. The denominator simplifies to $(11) - (10) = 1$. The result is $3(\\sqrt{11} + \\sqrt{10})$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "Find the gradient of the straight line perpendicular to the line $y = 5x + 6$.",
        "options": [
          "$-\\frac{1}{5}$",
          "$5$",
          "$-5$",
          "$\\frac{1}{5}$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "For perpendicular lines, $m_1 m_2 = -1$. With $m_1 = 5$, the perpendicular gradient is $m_2 = -\\frac{1}{5}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Easy",
        "question": "Given the curve $y = 7x^{2} - 14x$, calculate the value of the derivative $\\frac{dy}{dx}$ at $x = 2$.",
        "options": [
          "$14$",
          "$28$",
          "$7$",
          "$21$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Differentiating: $\\frac{dy}{dx} = 14x^{1} - 14$. At $x = 2$, this equals $14(2^{1}) - 14 = 14$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "For what range of real values of $k$ does the equation $x^2 - 2kx + 49 = 0$ have two distinct real roots?",
        "options": [
          "$k < -7$ or $k > 7$",
          "$-7 < k < 7$",
          "$k = 7$",
          "$k \\ge 0$",
          "$k > 7$ only"
        ],
        "answer": 0,
        "explanation": "Distinct real roots require discriminant $\\Delta > 0$: $(-2k)^2 - 4(1)(49) > 0 \\implies 4k^2 - 196 > 0 \\implies k^2 > 49 \\implies k < -7$ or $k > 7$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Easy",
        "question": "A circle is given by $(x - -3)^2 + (y + 3)^2 = 64$. Identify its center and radius.",
        "options": [
          "Center $(-3, -3)$, radius $r = 8$",
          "Center $(--3, 3)$, radius $r = 8$",
          "Center $(-3, -3)$, radius $r = 64$",
          "Center $(0, 0)$, radius $r = 8$",
          "Center $(-3, 3)$, radius $r = 8$"
        ],
        "answer": 0,
        "explanation": "Standard circle form $(x - h)^2 + (y - k)^2 = r^2$ gives center $(h, k) = (-3, -3)$ and radius $r = \\sqrt{64} = 8$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "In how many distinct ways can a committee of $3$ individuals be selected from a pool of $8$ candidates?",
        "options": [
          "$56$",
          "$168$",
          "$66$",
          "$51$",
          "$24$"
        ],
        "answer": 0,
        "explanation": "Selection without regard to order is evaluated by combinations: $\\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Solve for $x$ in the equation $\\log_{4}(x + 4) = 3$.",
        "options": [
          "$60$",
          "$64$",
          "$56$",
          "$12$",
          "$81$"
        ],
        "answer": 0,
        "explanation": "Rewriting in exponential form: $x + 4 = 4^{3} = 64 \\implies x = 64 - 4 = 60$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "Using trigonometric identities, simplify $2\\sin(75^\\circ)\\cos(75^\\circ)$.",
        "options": [
          "$\\sin(150^\\circ)$",
          "$\\cos(150^\\circ)$",
          "$\\tan(150^\\circ)$",
          "$\\frac{1}{2}\\sin(150^\\circ)$",
          "$2\\sin(75^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the double-angle identity $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$, substituting $\\theta = 75^\\circ$ gives $\\sin(150^\\circ)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Determine the exact area bounded by the curve $y = 3x^2 + 4$, the $x$-axis, and vertical lines $x = 0$ and $x = 2$.",
        "options": [
          "$16$",
          "$8$",
          "$20$",
          "$12$",
          "$8$"
        ],
        "answer": 0,
        "explanation": "The area is $\\int_0^{2} (3x^2 + 4)\\,dx = [x^3 + 4x]_0^{2} = (2^3 + 4(2)) - 0 = 16$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Easy",
        "question": "If functions are defined as $f(x) = 3x$ and $g(x) = x^2 + 2$, evaluate $f(g(2))$.",
        "options": [
          "$18$",
          "$15$",
          "$21$",
          "$38$",
          "$8$"
        ],
        "answer": 0,
        "explanation": "Evaluating inside first: $g(2) = 2^2 + 2 = 6$. Then $f(6) = 3 \\times 6 = 18$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry & Trig",
        "difficulty": "Medium",
        "question": "In $\\triangle ABC$, the side $a = 18\\,\\text{cm}$ lies opposite angle $A = 60^\\circ$. What is the circumcircle diameter $2R$?",
        "options": [
          "$\\frac{18}{\\sin(60^\\circ)}$",
          "$18\\sin(60^\\circ)$",
          "$\\frac{18}{2\\sin(60^\\circ)}$",
          "$36\\sin(60^\\circ)$",
          "$18\\cos(60^\\circ)$"
        ],
        "answer": 0,
        "explanation": "By the extended Sine Rule, $\\frac{a}{\\sin A} = 2R$, so circumdiameter $2R = \\frac{18}{\\sin(60^\\circ)}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Medium",
        "question": "For random events $A$ and $B$, $P(A) = 0.5$ and $P(A \\cap B) = 0.25$. Calculate the conditional probability $P(B | A)$.",
        "options": [
          "$0.50$",
          "$0.125$",
          "$0.25$",
          "$0.75$",
          "$0.50$"
        ],
        "answer": 0,
        "explanation": "By Bayes/conditional rule, $P(B | A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.25}{0.5} = 0.50$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "Find the coefficient of $x^2$ in the algebraic binomial expansion of $(1 + x)^{6}$.",
        "options": [
          "$15$",
          "$6$",
          "$20$",
          "$30$",
          "$19$"
        ],
        "answer": 0,
        "explanation": "The general expansion term is $\\binom{n}{r} x^r$. For $x^2$, $r = 2$, so the coefficient is $\\binom{6}{2} = 15$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Geometry",
        "difficulty": "Easy",
        "question": "What is the total sum of all interior angles of a convex polygon having $7$ sides?",
        "options": [
          "$900^\\circ$",
          "$1080^\\circ$",
          "$720^\\circ$",
          "$1260^\\circ$",
          "$360^\\circ$"
        ],
        "answer": 0,
        "explanation": "The interior angle sum formula is $(n - 2) \\times 180^\\circ = (7 - 2) \\times 180^\\circ = 900^\\circ$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Locate the $x$-coordinate of the stationary point on the parabola $y = 2x^2 - 12x + 7$.",
        "options": [
          "$3$",
          "$2$",
          "$-3$",
          "$0$",
          "$6$"
        ],
        "answer": 0,
        "explanation": "Setting the derivative to zero: $\\frac{dy}{dx} = 4x - 12 = 0 \\implies x = 3$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "In a geometric sequence with first term $a = 2$ and common ratio $r = 3$, determine the $4^{\\text{th}}$ term.",
        "options": [
          "$54$",
          "$162$",
          "$52$",
          "$56$",
          "$24$"
        ],
        "answer": 0,
        "explanation": "The $n^{\\text{th}}$ term is $T_n = a r^{n-1}$. For $n = 4$: $T_4 = 2 \\times 3^3 = 54$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Medium",
        "question": "A circular sector of radius $r = 6\\,\\text{cm}$ has central angle $\\theta = \\frac{\\pi}{3}\\,\\text{rad}$. Compute its area.",
        "options": [
          "$6.00\\pi\\,\\text{cm}^2$",
          "$6\\pi\\,\\text{cm}^2$",
          "$12.00\\pi\\,\\text{cm}^2$",
          "$2\\pi\\,\\text{cm}^2$",
          "$\\pi\\,\\text{cm}^2$"
        ],
        "answer": 0,
        "explanation": "Sector area formula: $A = \\frac{1}{2}r^2 \\theta = \\frac{1}{2}(6)^2 \\left(\\frac{\\pi}{3}\\right) = 6.00\\pi\\,\\text{cm}^2$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Statistics",
        "difficulty": "Medium",
        "question": "A sample has mean $\\mu = 35$ and standard deviation $\\sigma = 5$. What is the standard deviation after transformation $Y = 3X + 5$?",
        "options": [
          "$15$",
          "$20$",
          "$45$",
          "$5$",
          "$110$"
        ],
        "answer": 0,
        "explanation": "Adding a constant does not alter spread. Multiplying by $a$ scales standard deviation by $|a|$: $\\sigma_Y = 3\\sigma_X = 3(5) = 15$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Medium",
        "question": "When the polynomial $P(x) = 2x^3 - 3x^2 + 5$ is divided by $(x - 1)$, what is the numerical remainder?",
        "options": [
          "$4$",
          "$6$",
          "$1$",
          "$0$",
          "$-4$"
        ],
        "answer": 0,
        "explanation": "By the Remainder Theorem, the remainder upon division by $(x - c)$ equals $P(c) = 2(1)^3 - 3(1)^2 + 5 = 4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Coordinate Geometry",
        "difficulty": "Easy",
        "question": "The graph of $y = f(x)$ is translated horizontally by vector $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$. State the new equation.",
        "options": [
          "$y = f(x - 2)$",
          "$y = f(x + 2)$",
          "$y = f(x) + 2$",
          "$y = f(x) - 2$",
          "$y = 2f(x)$"
        ],
        "answer": 0,
        "explanation": "A translation by $+a$ along the $x$-axis maps $x \\mapsto x - a$, giving $y = f(x - 2)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Hard",
        "question": "Find the Cartesian equation of the tangent line to the parabola $y = x^2$ at the point with $x$-coordinate $x = 2$.",
        "options": [
          "$y = 4x -4$",
          "$y = -\\frac{1}{4}x + 1$",
          "$y = 8x$",
          "$y = x + 2$",
          "$y = 4x + 4$"
        ],
        "answer": 0,
        "explanation": "Gradient is $m = \\frac{dy}{dx} = 2x = 4$. At $x = 2, y = 4$. Using $y - y_1 = m(x - x_1)$ yields $y = 4x -4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Algebra",
        "difficulty": "Hard",
        "question": "Decompose $\\frac{2x + 5}{(x + 1)(x + 2)}$ into partial fractions $\\frac{A}{x + 1} + \\frac{B}{x + 2}$. Find $(A, B)$.",
        "options": [
          "$(3, -1)$",
          "$(1, 1)$",
          "$(2, 3)$",
          "$(5, -3)$",
          "$(4, -2)$"
        ],
        "answer": 0,
        "explanation": "$2x + 5 = A(x + 2) + B(x + 1)$. At $x = -1 \\implies A = 3$. At $x = -2 \\implies B = -1$. Thus $(A, B) = (3, -1)$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Vectors",
        "difficulty": "Easy",
        "question": "Compute the scalar dot product between $\\mathbf{u} = \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$ and $\\mathbf{v} = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$.",
        "options": [
          "$4$",
          "$9$",
          "$0$",
          "$6$",
          "$-2$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{u} \\cdot \\mathbf{v} = (3)(2) + (2)(-1) = 6 - 2 = 4$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Probability",
        "difficulty": "Easy",
        "question": "If events $E_1$ and $E_2$ are statistically independent with $P(E_1) = 0.4$ and $P(E_2) = 0.6$, what is $P(E_1 \\cap E_2)$?",
        "options": [
          "$0.240$",
          "$1.00$",
          "$0.76$",
          "$0.4$",
          "$0.6$"
        ],
        "answer": 0,
        "explanation": "Independence implies $P(E_1 \\cap E_2) = P(E_1) \\times P(E_2) = 0.4 \\times 0.6 = 0.240$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Sequences & Series",
        "difficulty": "Medium",
        "question": "Find the sum of the first 10 terms of an arithmetic progression with first term $a = 3$ and common difference $d = 4$.",
        "options": [
          "$210$",
          "$190$",
          "$240$",
          "$39$",
          "$30$"
        ],
        "answer": 0,
        "explanation": "$S_n = \\frac{n}{2}[2a + (n-1)d] = 5[2(3) + 9(4)] = 210$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Trigonometry",
        "difficulty": "Hard",
        "question": "Solve $\\cos(x) = \\frac{1}{2}$ for all values in the principal interval $0 \\le x \\le 2\\pi$.",
        "options": [
          "$\\frac{\\pi}{3}, \\frac{5\\pi}{3}$",
          "$\\frac{\\pi}{6}, \\frac{11\\pi}{6}$",
          "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$",
          "$\\frac{\\pi}{4}, \\frac{7\\pi}{4}$",
          "$\\frac{2\\pi}{3}, \\frac{4\\pi}{3}$"
        ],
        "answer": 0,
        "explanation": "Cosine is positive in quadrants I and IV: $x = \\frac{\\pi}{3}$ and $x = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$."
      },
      {
        "module": "Mathematics 1",
        "topic": "Calculus",
        "difficulty": "Medium",
        "question": "Evaluate the second derivative $\\frac{d^2y}{dx^2}$ of $y = 3x^3 - 18x^2$ at $x = 2$.",
        "options": [
          "$0$",
          "$18$",
          "$-18$",
          "$36$",
          "$-36$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = 9x^2 - 36x$, so $\\frac{d^2y}{dx^2} = 18x - 36$. At $x = 2$: 18(2) - 36 = 0$."
      }
    ],
    "Mathematics 2": [
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Apply the product rule to differentiate $y = x^{2} e^{2x}$ with respect to $x$.",
        "options": [
          "$x^{1} e^{2x}(2 + 2x)$",
          "$2 x^{1} e^{2x}$",
          "$2x^{2} e^{2x}$",
          "$22 x e^{2x}$",
          "$x^{2} e^{2x}$"
        ],
        "answer": 0,
        "explanation": "By $(uv)' = u'v + uv'$: $u' = 2x^{1}, v' = 2e^{2x}$. Factoring gives $x^{1} e^{2x}(2 + 2x)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Calculate the vector cross product $\\mathbf{i} \\times \\mathbf{j}$ in a right-handed Cartesian coordinate system.",
        "options": [
          "$\\mathbf{k}$",
          "$-\\mathbf{k}$",
          "$\\mathbf{0}$",
          "$\\mathbf{i}$",
          "$\\mathbf{j}$"
        ],
        "answer": 0,
        "explanation": "By the right-hand rule definition of orthonormal unit basis vectors, $\\mathbf{i} \\times \\mathbf{j} = \\mathbf{k}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Easy",
        "question": "Compute the determinant of the $2 \\times 2$ matrix $M = \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.",
        "options": [
          "$10$",
          "$14$",
          "$8$",
          "$12$",
          "$7$"
        ],
        "answer": 0,
        "explanation": "$\\det(M) = ad - bc = (3)(4) - (1)(2) = 10$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Using the substitution $u = x^2 + 3$, evaluate $\\int 2x(x^2 + 3)^3\\,dx$.",
        "options": [
          "$\\frac{1}{4}(x^2 + 3)^4 + C$",
          "$\\frac{1}{3}(x^2 + 3)^3 + C$",
          "$(x^2 + 3)^4 + C$",
          "$\\frac{1}{2}(x^2 + 3)^4 + C$",
          "$6x^2(x^2 + 3)^2 + C$"
        ],
        "answer": 0,
        "explanation": "$du = 2x\\,dx$. The integral transforms to $\\int u^3\\,du = \\frac{1}{4}u^4 + C = \\frac{1}{4}(x^2 + 3)^4 + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "For what value of $\\lambda$ are the 3D vectors $\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 1 \\\\ -1 \\\\ \\lambda \\end{pmatrix}$ perpendicular?",
        "options": [
          "$-1$",
          "$1$",
          "$5$",
          "$-5$",
          "$0$"
        ],
        "answer": 0,
        "explanation": "Perpendicular vectors have zero dot product: $2(1) + 3(-1) - \\lambda = 0 \\implies -1 - \\lambda = 0 \\implies \\lambda = -1$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Determine the modulus $|z|$ and principal argument $\\arg(z)$ of the complex number $z = 1 + i\\sqrt{3}$.",
        "options": [
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 2, \\arg(z) = \\frac{\\pi}{6}$",
          "$|z| = 4, \\arg(z) = \\frac{\\pi}{3}$",
          "$|z| = 1, \\arg(z) = \\frac{\\pi}{4}$",
          "$|z| = \\sqrt{3}, \\arg(z) = \\frac{\\pi}{2}$"
        ],
        "answer": 0,
        "explanation": "$|z| = \\sqrt{1^2 + 3} = 2$. In quadrant I, $\\theta = \\arctan(\\sqrt{3}) = \\frac{\\pi}{3}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Medium",
        "question": "Differentiate $y = \\frac{\\sin(x)}{x}$ with respect to $x$ using the quotient rule.",
        "options": [
          "$\\frac{x\\cos(x) - \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x)}{1}$",
          "$\\frac{x\\sin(x) - \\cos(x)}{x^2}$",
          "$\\frac{x\\cos(x) + \\sin(x)}{x^2}$",
          "$\\frac{\\cos(x) - x\\sin(x)}{x^2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{u'v - uv'}{v^2} = \\frac{(\\cos x)(x) - (\\sin x)(1)}{x^2} = \\frac{x\\cos x - \\sin x}{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "A plane has normal vector $\\mathbf{n} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 4 \\end{pmatrix}$ and passes through $(1, 0, 1)$. Find its equation.",
        "options": [
          "$2x - 3y + 4z = 6$",
          "$2x - 3y + 4z = 0$",
          "$2x - 3y + 4z = 2$",
          "$x + z = 6$",
          "$-2x + 3y - 4z = 1$"
        ],
        "answer": 0,
        "explanation": "$ax + by + cz = d \\implies 2(1) - 3(0) + 4(1) = 6$, so $2x - 3y + 4z = 6$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "By De Moivre's theorem, simplify the complex power $(\\cos\\theta + i\\sin\\theta)^{6}$.",
        "options": [
          "$\\cos(6\\theta) + i\\sin(6\\theta)$",
          "$\\cos^3\\theta + i\\sin^3\\theta$",
          "$6(\\cos\\theta + i\\sin\\theta)$",
          "$\\cos(\\theta / 6) + i\\sin(\\theta / 6)$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$, which for $n = 6$ yields $\\cos(6\\theta) + i\\sin(6\\theta)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find $\\frac{dy}{dx}$ for the ellipse $x^2 + 4y^2 = 25$ using implicit differentiation.",
        "options": [
          "$-\\frac{x}{4y}$",
          "$-\\frac{4x}{y}$",
          "$\\frac{x}{4y}$",
          "$-\\frac{x}{2y}$",
          "$\\frac{25 - x}{4y}$"
        ],
        "answer": 0,
        "explanation": "$2x + 8y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Calculate the perpendicular distance from the origin $(0,0,0)$ to the plane $2x - y + 2z = 9$.",
        "options": [
          "$3$",
          "$9$",
          "$\\frac{9}{2}$",
          "$\\sqrt{9}$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "$D = \\frac{|0 - 9|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{\\sqrt{9}} = 3$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the matrix inverse $A^{-1}$ for $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$.",
        "options": [
          "$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$",
          "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\det(A) = 6 - 5 = 1$. The inverse is $\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Evaluate $\\int x e^x\\,dx$ using integration by parts.",
        "options": [
          "$x e^x - e^x + C$",
          "$x e^x + e^x + C$",
          "$\\frac{1}{2}x^2 e^x + C$",
          "$e^x - x e^x + C$",
          "$x^2 e^x + C$"
        ],
        "answer": 0,
        "explanation": "$u = x, dv = e^x dx \\implies uv - \\int v du = x e^x - \\int e^x dx = x e^x - e^x + C$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Medium",
        "question": "Two lines have direction vectors $\\mathbf{d}_1 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$ and $\\mathbf{d}_2 = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$. What is the acute angle between them?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$0^\\circ$"
        ],
        "answer": 0,
        "explanation": "$\\cos\\theta = \\frac{1(1) + 0 + 0}{(1)(\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "Evaluate the determinant of the upper-triangular matrix $M = \\begin{pmatrix} 2 & 4 & 5 \\\\ 0 & 3 & 7 \\\\ 0 & 0 & 4 \\end{pmatrix}$.",
        "options": [
          "$24$",
          "$9$",
          "$0$",
          "$48$",
          "$14$"
        ],
        "answer": 0,
        "explanation": "The determinant of any triangular matrix is the product of its diagonal elements: $2 \\times 3 \\times 4 = 24$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Solve the separable differential equation $\\frac{dy}{dx} = 2x y$ with initial condition $y(0) = 1$.",
        "options": [
          "$y = e^{x^2}$",
          "$y = e^{2x}$",
          "$y = x^2 + 1$",
          "$y = 2e^x - 1$",
          "$y = e^{x^2/2}$"
        ],
        "answer": 0,
        "explanation": "$\\frac{1}{y}dy = 2x dx \\implies \\ln|y| = x^2 + C$. With $y(0) = 1 \\implies C = 0$, so $y = e^{x^2}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "At what point does the line $\\mathbf{r} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + t\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ intersect the plane $x + y + z = 7$?",
        "options": [
          "$(3, 2, 2)$",
          "$(2, 2, 1)$",
          "$(1, 2, 0)$",
          "$(4, 2, 3)$",
          "$(0, 2, -1)$"
        ],
        "answer": 0,
        "explanation": "$(1 + t) + 2 + t = 7 \\implies 2t + 3 = 7 \\implies t = 2$. The point is $(1 + 2, 2, 0 + 2) = (3, 2, 2)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Find the roots of the quadratic equation $z^2 + 4z + 13 = 0$ in the complex domain.",
        "options": [
          "$-2 \\pm 3i$",
          "$2 \\pm 3i$",
          "$-4 \\pm 6i$",
          "$-2 \\pm 9i$",
          "$-2 \\pm i\\sqrt{13}$"
        ],
        "answer": 0,
        "explanation": "$z = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = \\frac{-4 \\pm \\sqrt{-36}}{2} = -2 \\pm 3i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "Find the general solution to the homogeneous equation $\\frac{d^2y}{dx^2} - 9y = 0$.",
        "options": [
          "$y = A e^{3x} + B e^{-3x}$",
          "$y = A\\cos(3x) + B\\sin(3x)$",
          "$y = (A + Bx)e^{3x}$",
          "$y = A e^{9x}$",
          "$y = A\\cosh(9x)$"
        ],
        "answer": 0,
        "explanation": "Characteristic equation $m^2 - 9 = 0 \\implies m = \\pm 3$, giving $y = A e^{3x} + B e^{-3x}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Which vector operation yields the common perpendicular direction to two skew lines with direction vectors $\\mathbf{d}_1$ and $\\mathbf{d}_2$?",
        "options": [
          "$\\mathbf{d}_1 \\times \\mathbf{d}_2$",
          "$\\mathbf{d}_1 \\cdot \\mathbf{d}_2$",
          "$\\mathbf{d}_1 + \\mathbf{d}_2$",
          "$\\frac{\\mathbf{d}_1}{|\\mathbf{d}_2|}$",
          "$\\mathbf{d}_1 - \\mathbf{d}_2$"
        ],
        "answer": 0,
        "explanation": "The cross product $\\mathbf{d}_1 \\times \\mathbf{d}_2$ produces a vector mutually perpendicular to both direction vectors."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "Express the complex quotient $\\frac{5}{2 + i}$ in standard Cartesian form $x + iy$.",
        "options": [
          "$2 - i$",
          "$2 + i$",
          "$1 - 2i$",
          "$\\frac{10 - 5i}{3}$",
          "$5 - 2.5i$"
        ],
        "answer": 0,
        "explanation": "Multiply numerator and denominator by conjugate $(2 - i)$: $\\frac{5(2 - i)}{4 + 1} = 2 - i$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Easy",
        "question": "Differentiate $y = \\cos(4x^3)$ with respect to $x$.",
        "options": [
          "$-12x^2 \\sin(4x^3)$",
          "$12x^2 \\sin(4x^3)$",
          "$-4\\sin(4x^3)$",
          "$-12x \\cos(4x^3)$",
          "$\\sin(12x^2)$"
        ],
        "answer": 0,
        "explanation": "$\\frac{dy}{dx} = -\\sin(4x^3) \\cdot \\frac{d}{dx}(4x^3) = -12x^2 \\sin(4x^3)$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Easy",
        "question": "Determine the exact magnitude of the 3D position vector $\\mathbf{r} = \\begin{pmatrix} 3 \\\\ 2 \\\\ 6 \\end{pmatrix}$.",
        "options": [
          "$\\sqrt{49}$",
          "$11$",
          "$\\sqrt{11}$",
          "$36$",
          "$\\sqrt{27}$"
        ],
        "answer": 0,
        "explanation": "$|\\mathbf{r}| = \\sqrt{3^2 + 2^2 + 6^2} = \\sqrt{49}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Medium",
        "question": "What geometric transformation is represented by the matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ in $\\mathbb{R}^2$?",
        "options": [
          "Counter-clockwise rotation by $90^\\circ$ about the origin",
          "Clockwise rotation by $90^\\circ$ about the origin",
          "Reflection across the line $y = x$",
          "Reflection across the line $y = -x$",
          "Uniform scale factor of $-1$"
        ],
        "answer": 0,
        "explanation": "The standard rotation matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ with $\\theta = 90^\\circ$ matches $R$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Advanced Calculus",
        "difficulty": "Hard",
        "question": "What are the first three non-zero terms of the Maclaurin expansion for $\\sin(x)$?",
        "options": [
          "$x - \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$1 - \\frac{x^2}{2} + \\frac{x^4}{24}$",
          "$x + \\frac{x^3}{6} + \\frac{x^5}{120}$",
          "$x - x^3 + x^5$",
          "$1 - x + \\frac{x^2}{2}$"
        ],
        "answer": 0,
        "explanation": "$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots = x - \\frac{x^3}{6} + \\frac{x^5}{120}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Vectors & 3D",
        "difficulty": "Hard",
        "question": "Find a unit normal vector to the plane $3x + 4z = 10$.",
        "options": [
          "$\\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$",
          "$\\begin{pmatrix} 3/7 \\\\ 0 \\\\ 4/7 \\end{pmatrix}$",
          "$\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$",
          "$\\begin{pmatrix} 4/5 \\\\ 0 \\\\ -3/5 \\end{pmatrix}$"
        ],
        "answer": 0,
        "explanation": "$\\mathbf{n} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 4 \\end{pmatrix}$, magnitude $\\sqrt{3^2 + 4^2} = 5$. The unit normal is $\\frac{1}{5}\\mathbf{n}$."
      },
      {
        "module": "Mathematics 2",
        "topic": "Matrices & Complex",
        "difficulty": "Hard",
        "question": "What is the algebraic sum of all $n$ complex $n^{\\text{th}}$ roots of unity for any integer $n \\ge 2$?",
        "options": [
          "$0$",
          "$1$",
          "$n$",
          "$-1$",
          "$n\\pi$"
        ],
        "answer": 0,
        "explanation": "The roots satisfy $z^n - 1 = 0$. By Vieta's formulas, the sum of roots is the coefficient of $z^{n-1}$, which is $0$."
      }
    ],
    "Physics": [
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A car starts with velocity $u = 0\\,\\text{m s}^{-1}$ and accelerates uniformly at $a = 3\\,\\text{m s}^{-2}$ for $t = 3\\,\\text{s}$. Find displacement $s$.",
        "options": [
          "$13.5\\,\\text{m}$",
          "$23.5\\,\\text{m}$",
          "$8.5\\,\\text{m}$",
          "$9\\,\\text{m}$",
          "$4.5\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$s = ut + \\frac{1}{2}at^2 = (0)(3) + 0.5(3)(3^2) = 13.5\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "Two identical resistors of $R = 12\\,\\Omega$ are wired in parallel across a 24\\,\\text{V}$ ideal battery. What total current is drawn?",
        "options": [
          "$4.00\\,\\text{A}$",
          "$2.00\\,\\text{A}$",
          "$8.00\\,\\text{A}$",
          "$2.00\\,\\text{A}$",
          "$288\\,\\text{A}$"
        ],
        "answer": 0,
        "explanation": "$R_{eq} = \\frac{12}{2} = 6\\,\\Omega$. $I = \\frac{V}{R_{eq}} = \\frac{24}{6} = 4.00\\,\\text{A}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "An ideal gas at temperature $T_1 = 300\\,\\text{K}$ and pressure $P_1$ in a rigid sealed container has its temperature raised to $600\\,\\text{K}$. What is the new pressure $P_2$?",
        "options": [
          "$2P_1$",
          "$\\frac{1}{2}P_1$",
          "$4P_1$",
          "$P_1$",
          "$\\sqrt{2}P_1$"
        ],
        "answer": 0,
        "explanation": "At constant volume, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_2 = P_1 \\frac{600}{300} = 2P_1$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A pulling force of 100\\,\\text{N}$ acts on a mass of 12\\,\\text{kg}$ against friction of 16\\,\\text{N}$. Calculate its acceleration.",
        "options": [
          "$7.00\\,\\text{m s}^{-2}$",
          "$8.33\\,\\text{m s}^{-2}$",
          "$9.67\\,\\text{m s}^{-2}$",
          "$1.33\\,\\text{m s}^{-2}$",
          "$1200\\,\\text{m s}^{-2}$"
        ],
        "answer": 0,
        "explanation": "$F_{net} = 100 - 16 = 84\\,\\text{N}$. $a = \\frac{F_{net}}{m} = \\frac{84}{12} = 7.00\\,\\text{m s}^{-2}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Easy",
        "question": "A sound wave propagates at $340\\,\\text{m s}^{-1}$ with frequency $f = 350\\,\\text{Hz}$. What is its wavelength $\\lambda$?",
        "options": [
          "$0.97\\,\\text{m}$",
          "$119000\\,\\text{m}$",
          "$1.03\\,\\text{m}$",
          "$1.94\\,\\text{m}$",
          "$0.48\\,\\text{m}$"
        ],
        "answer": 0,
        "explanation": "$\\lambda = \\frac{v}{f} = \\frac{340}{350} = 0.97\\,\\text{m}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "A satellite orbits Earth at radius $r$ with speed $v$. If it moves to an orbit of radius $4r$, what is its new orbital speed?",
        "options": [
          "$\\frac{1}{2}v$",
          "$\\frac{1}{4}v$",
          "$2v$",
          "$4v$",
          "$\\frac{1}{\\sqrt{2}}v$"
        ],
        "answer": 0,
        "explanation": "$v = \\sqrt{\\frac{GM}{r}}$. At radius $4r$, $v' = \\sqrt{\\frac{GM}{4r}} = \\frac{1}{2}v$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A cart of mass 2\\,\\text{kg}$ moving at 5\\,\\text{m s}^{-1}$ collides with and sticks to a stationary cart of mass 3\\,\\text{kg}$. Find their final speed.",
        "options": [
          "$2.00\\,\\text{m s}^{-1}$",
          "$5\\,\\text{m s}^{-1}$",
          "$4.00\\,\\text{m s}^{-1}$",
          "$3.33\\,\\text{m s}^{-1}$",
          "$0\\,\\text{m s}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$m_1 v_1 = (m_1 + m_2)V \\implies V = \\frac{2 \\times 5}{5} = 2.00\\,\\text{m s}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "In a Young's double-slit experiment, fringe separation is $w$. If slit separation $s$ is doubled and screen distance $D$ is halved, what is the new fringe width?",
        "options": [
          "$\\frac{1}{4}w$",
          "$\\frac{1}{2}w$",
          "$w$",
          "$2w$",
          "$4w$"
        ],
        "answer": 0,
        "explanation": "$w = \\frac{\\lambda D}{s}$. New width $w' = \\frac{\\lambda (D/2)}{2s} = \\frac{1}{4}w$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "Two point charges experience electrostatic force $F$ at distance $d$. What is the force when separation is reduced to $\\frac{d}{3}$?",
        "options": [
          "$9F$",
          "$3F$",
          "$\\frac{1}{3}F$",
          "$\\frac{1}{9}F$",
          "$6F$"
        ],
        "answer": 0,
        "explanation": "$F \\propto \\frac{1}{r^2}$. Dividing distance by 3 multiplies force by $3^2 = 9$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "Calculate the gravitational potential energy gained when an object of mass 4\\,\\text{kg}$ is lifted vertically by 6\\,\\text{m}$ ($g = 9.8\\,\\text{m s}^{-2}$).",
        "options": [
          "$235.2\\,\\text{J}$",
          "$117.6\\,\\text{J}$",
          "$470.4\\,\\text{J}$",
          "$24\\,\\text{J}$",
          "$2.4\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta E_p = mgh = (4)(9.8)(6) = 235.2\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A battery with $\\text{EMF} = 24\\,\\text{V}$ and internal resistance $r = 1\\,\\Omega$ is connected to load $R = 5\\,\\Omega$. Find the terminal potential difference.",
        "options": [
          "$20.00\\,\\text{V}$",
          "$24\\,\\text{V}$",
          "$4.00\\,\\text{V}$",
          "$4.00\\,\\text{V}$",
          "$10.00\\,\\text{V}$"
        ],
        "answer": 0,
        "explanation": "$I = \\frac{\\mathcal{E}}{R + r} = \\frac{24}{6}$. Terminal $V = IR = 20.00\\,\\text{V}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "How much heat is required to warm 2\\,\\text{kg}$ of liquid water ($c = 4200\\,\\text{J kg}^{-1}\\,\\text{K}^{-1}$) by $\\Delta T = 15\\,\\text{K}$?",
        "options": [
          "$126000\\,\\text{J}$",
          "$63000\\,\\text{J}$",
          "$252000\\,\\text{J}$",
          "$63000\\,\\text{J}$",
          "$30\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$Q = mc\\Delta T = (2)(4200)(15) = 126000\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A car of mass 1100\\,\\text{kg}$ negotiates a curve of radius 150\\,\\text{m}$ at speed 30\\,\\text{m s}^{-1}$. Compute the centripetal force required.",
        "options": [
          "$6600\\,\\text{N}$",
          "$13200\\,\\text{N}$",
          "$3300\\,\\text{N}$",
          "$33000\\,\\text{N}$",
          "$220\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "$F_c = \\frac{mv^2}{r} = \\frac{1100 \\times 30^2}{150} = 6600\\,\\text{N}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A light beam in air ($n_1 = 1.0$) enters glass ($n_2 = 1.50$) at angle of incidence $\\theta_1 = 30^\\circ$. What is the value of $\\sin(\\theta_2)$?",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$",
          "$\\frac{\\sqrt{3}}{3}$"
        ],
        "answer": 0,
        "explanation": "$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\implies (1.0)\\sin(30^\\circ) = 1.50\\sin\\theta_2 \\implies 0.5 = 1.5\\sin\\theta_2 \\implies \\sin\\theta_2 = \\frac{1}{3}$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "A charged particle enters a uniform magnetic field with velocity perpendicular to the field lines. What trajectory does it follow?",
        "options": [
          "A circle in the plane perpendicular to the magnetic field",
          "A straight line with uniform acceleration",
          "A parabolic path along the magnetic field",
          "A hyperbolic escape path",
          "A stationary oscillation"
        ],
        "answer": 0,
        "explanation": "Because the magnetic force $\\mathbf{F} = q(\\mathbf{v} \\times \\mathbf{B})$ is always normal to velocity, speed is constant and motion is uniform circular."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A spring of stiffness $k = 120\\,\\text{N m}^{-1}$ is extended by $\\Delta x = 0.2\\,\\text{m}$. What is the stored elastic potential energy?",
        "options": [
          "$2.400\\,\\text{J}$",
          "$24.00\\,\\text{J}$",
          "$4.800\\,\\text{J}$",
          "$12.000\\,\\text{J}$",
          "$0.600\\,\\text{J}$"
        ],
        "answer": 0,
        "explanation": "$E_e = \\frac{1}{2}k(\\Delta x)^2 = 0.5(120)(0.2^2) = 2.400\\,\\text{J}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Light of wavelength $\\lambda = 500\\,\\text{nm}$ illuminates a diffraction grating with $500\\,\\text{lines per mm}$. What is the highest observable order $m$?",
        "options": [
          "$4$",
          "$2$",
          "$5$",
          "$3$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Slit spacing $d = \\frac{10^{-3}\\,\\text{m}}{500} = 2 \\times 10^{-6}\\,\\text{m}$. Max order is $m \\le \\frac{d}{\\lambda} = \\frac{2 \\times 10^{-6}}{500 \\times 10^{-9}} = 4$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Easy",
        "question": "Two parallel metal plates separated by 0.04\\,\\text{m}$ have a potential difference of 400\\,\\text{V}$. Find the electric field strength $E$.",
        "options": [
          "$10000\\,\\text{V m}^{-1}$",
          "$5000\\,\\text{V m}^{-1}$",
          "$20000\\,\\text{V m}^{-1}$",
          "$16\\,\\text{V m}^{-1}$",
          "$0\\,\\text{V m}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$E = \\frac{V}{d} = \\frac{400}{0.04} = 10000\\,\\text{V m}^{-1}$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "A uniform plank of length $4.0\\,\\text{m}$ and weight $200\\,\\text{N}$ is supported at its midpoint. What force applied at one end maintains equilibrium?",
        "options": [
          "$0\\,\\text{N}$",
          "$100\\,\\text{N}$",
          "$200\\,\\text{N}$",
          "$50\\,\\text{N}$",
          "$400\\,\\text{N}$"
        ],
        "answer": 0,
        "explanation": "Because the pivot is at the centre of mass, the plank's weight exerts zero torque about the pivot, requiring zero force to maintain balance."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "A wire of resistance $R$ is drawn out so that its length is doubled while volume is conserved. What is its new resistance?",
        "options": [
          "$4R$",
          "$2R$",
          "$R$",
          "$\\frac{1}{2}R$",
          "$\\frac{1}{4}R$"
        ],
        "answer": 0,
        "explanation": "Doubling length ($L \\to 2L$) halves cross-sectional area ($A \\to A/2$). Resistance $R' = \\rho \\frac{2L}{A/2} = 4R$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "If the absolute temperature of an ideal gas is quadrupled, what factor does the root-mean-square molecular speed $c_{\\text{rms}}$ increase by?",
        "options": [
          "Factor of 2",
          "Factor of 4",
          "Factor of 16",
          "Factor of 1.41",
          "Remains unchanged"
        ],
        "answer": 0,
        "explanation": "$c_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}} \\propto \\sqrt{T}$. Quadrupling $T$ multiplies speed by $\\sqrt{4} = 2$."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Medium",
        "question": "At what launch angle $\\theta$ above horizontal does a projectile achieve maximum horizontal range on level ground?",
        "options": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$",
          "$15^\\circ$"
        ],
        "answer": 0,
        "explanation": "Range $R = \\frac{u^2 \\sin(2\\theta)}{g}$ is maximized when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Medium",
        "question": "A stretched string of length $L$ vibrates in its fundamental harmonic mode with nodes at both fixed ends. What is the wavelength $\\lambda_1$?",
        "options": [
          "$2L$",
          "$L$",
          "$\\frac{L}{2}$",
          "$4L$",
          "$\\frac{2L}{3}$"
        ],
        "answer": 0,
        "explanation": "Fundamental mode consists of a single loop: $L = \\frac{\\lambda}{2} \\implies \\lambda = 2L$."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Medium",
        "question": "According to Faraday's Law, the induced electromotive force in a circuit is directly proportional to the:",
        "options": [
          "Time rate of change of magnetic flux linkage",
          "Total resistance of the circuit loop",
          "Steady current flowing in the coil",
          "Temperature of the magnet",
          "Square of the magnetic flux"
        ],
        "answer": 0,
        "explanation": "Faraday's Law states $\\mathcal{E} = -\\frac{d\\Phi}{dt}$, so induced EMF equals the rate of change of flux linkage."
      },
      {
        "module": "Physics",
        "topic": "Mechanics",
        "difficulty": "Easy",
        "question": "A constant force of 35\\,\\text{N}$ acts on an object for a duration of $\\Delta t = 0.1\\,\\text{s}$. What impulse is imparted?",
        "options": [
          "$3.50\\,\\text{N s}$",
          "$7.00\\,\\text{N s}$",
          "$350.0\\,\\text{N s}$",
          "$1.75\\,\\text{N s}$",
          "$35.1\\,\\text{N s}$"
        ],
        "answer": 0,
        "explanation": "$\\text{Impulse} = F \\Delta t = (35)(0.1) = 3.50\\,\\text{N s}$."
      },
      {
        "module": "Physics",
        "topic": "Electricity & Waves",
        "difficulty": "Hard",
        "question": "Why does an observer perceive a higher pitch when an emergency siren approaches at constant velocity?",
        "options": [
          "The emitted wavefronts are compressed in the forward direction, reducing observed wavelength",
          "The velocity of sound in the air increases toward the observer",
          "The source emits sound with a physically higher intrinsic frequency",
          "The acoustic amplitude of the sound wave increases linearly",
          "Air molecules accelerate along with the vehicle"
        ],
        "answer": 0,
        "explanation": "Motion towards the listener crowds wavefronts, shortening perceived wavelength $\\lambda$. Since wave speed $v$ in air is constant, observed frequency $f = \\frac{v}{\\lambda}$ rises."
      },
      {
        "module": "Physics",
        "topic": "Thermal & Fields",
        "difficulty": "Hard",
        "question": "What is the theoretical ratio of surface escape velocity $v_{\\text{esc}}$ to circular surface orbital speed $v_{\\text{orb}}$ for any spherical planet?",
        "options": [
          "$\\sqrt{2}$",
          "$2$",
          "$1$",
          "$\\frac{1}{\\sqrt{2}}$",
          "$4$"
        ],
        "answer": 0,
        "explanation": "$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}$ and $v_{\\text{orb}} = \\sqrt{\\frac{GM}{R}}$, giving $\\frac{v_{\\text{esc}}}{v_{\\text{orb}}} = \\sqrt{2}$."
      }
    ],
    "Chemistry": [
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "What is the ground-state electron configuration of neutral Chlorine (Z=17)?",
        "options": [
          "$1s^2 2s^2 2p^6 3s^2 3p^5$",
          "$1s^2 2s^2 2p^6 3d^1$",
          "$1s^2 2s^2 2p^5 3s^2$",
          "$1s^2 2s^2 2p^6 4s^1$",
          "$1s^2 2s^2 2p^6 3s^2 3d^1$"
        ],
        "answer": 0,
        "explanation": "Electrons populate orbitals in order of ascending energy according to the Aufbau principle: $1s \\to 2s \\to 2p \\to 3s \\to 3p$. For Chlorine (Z=17), this is $1s^2 2s^2 2p^6 3s^2 3p^5$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Given $\\sum \\Delta H_f^\\circ(\\text{products}) = -1050\\,\\text{kJ mol}^{-1}$ and $\\sum \\Delta H_f^\\circ(\\text{reactants}) = -350\\,\\text{kJ mol}^{-1}$, calculate the reaction enthalpy $\\Delta H_{\\text{rxn}}^\\circ$.",
        "options": [
          "$-700\\,\\text{kJ mol}^{-1}$",
          "$700\\,\\text{kJ mol}^{-1}$",
          "$-1400\\,\\text{kJ mol}^{-1}$",
          "$-1050\\,\\text{kJ mol}^{-1}$",
          "$-350\\,\\text{kJ mol}^{-1}$"
        ],
        "answer": 0,
        "explanation": "$\\Delta H^\\circ = \\sum \\Delta H_f^\\circ(\\text{products}) - \\sum \\Delta H_f^\\circ(\\text{reactants}) = (-1050) - (-350) = -700\\,\\text{kJ mol}^{-1}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "State the official IUPAC systematic name for the organic molecule with formula $\\text{CH_3CH_2CH_2OH}$.",
        "options": [
          "Propan-1-ol",
          "Methanol",
          "Methanoic acid",
          "Butanone",
          "Ethyl methanoate"
        ],
        "answer": 0,
        "explanation": "The molecular structure $\\text{CH_3CH_2CH_2OH}$ matches the functional group of Propan-1-ol."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Predict the molecular geometry and characteristic bond angle of Sulfur hexafluoride (SF_6) using VSEPR theory.",
        "options": [
          "Octahedral, 90°",
          "Linear, 180°",
          "Tetrahedral, 109.5°",
          "T-shaped, 90°",
          "Square planar, 90°"
        ],
        "answer": 0,
        "explanation": "Minimizing electron pair repulsions gives Sulfur hexafluoride (SF_6) its characteristic geometry: Octahedral, 90°."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "For the exothermic equilibrium $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), which combination shifts position towards products?",
        "options": [
          "Decreasing temperature and increasing total pressure",
          "Increasing temperature and decreasing total pressure",
          "Introducing an iron catalyst at constant volume",
          "Decreasing total pressure only",
          "Selectively withdrawing nitrogen gas"
        ],
        "answer": 0,
        "explanation": "Lower temperature favours the forward exothermic direction; higher pressure favours the side with fewer gas moles (2 moles vs 4 moles)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Hydrolysis of 2-bromo-2-methylpropane in aqueous hydroxide proceeds predominantly via which pathway?",
        "options": [
          "$S_N1$ mechanism via a stable tertiary carbocation intermediate",
          "$S_N2$ mechanism via a single concerted transition state",
          "Electrophilic addition across a double bond",
          "Free-radical chain substitution",
          "Elimination forming exclusively 2-methylprop-1-ene"
        ],
        "answer": 0,
        "explanation": "Tertiary haloalkanes undergo $S_N1$ hydrolysis because steric hindrance impedes backside nucleophilic attack while the tertiary carbocation is stabilised by hyperconjugation."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of oxygen slightly lower than that of nitrogen?",
        "options": [
          "Spin-pair repulsion between the two paired electrons in one of oxygen's 2p orbitals",
          "Oxygen has greater shielding from core electrons",
          "Nitrogen's 2p electrons reside in a higher shell",
          "Oxygen has a larger atomic radius than nitrogen",
          "Oxygen possesses fewer protons than nitrogen"
        ],
        "answer": 0,
        "explanation": "Nitrogen has a half-filled $2p^3$ subshell. Oxygen's fourth 2p electron must pair up, and mutual spin-pair repulsion eases its removal."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Calculate the pH of a hydrochloric acid solution with $[\\text{H}^+] = 0.02\\,\\text{mol dm}^{-3}$.",
        "options": [
          "$1.70$",
          "$12.30$",
          "$2.70$",
          "$0.70$",
          "$7.00$"
        ],
        "answer": 0,
        "explanation": "$\\text{pH} = -\\log_{10}[\\text{H}^+] = -\\log_{10}(0.02) = 1.70$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following molecules possesses a chiral carbon centre and exhibits optical isomerism?",
        "options": [
          "Butan-2-ol",
          "Propan-2-ol",
          "Ethanol",
          "Propane",
          "Methanol"
        ],
        "answer": 0,
        "explanation": "In butan-2-ol, carbon-2 is bonded to 4 distinct ligands: $-\\text{H}$, $-\\text{OH}$, $-\\text{CH}_3$, and $-\\text{C}_2\\text{H}_5$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does water have an anomalously high boiling point compared to hydrogen sulfide?",
        "options": [
          "Strong intermolecular hydrogen bonding between electronegative oxygen and hydrogen",
          "Covalent O-H bonds inside water molecules are stronger than S-H bonds",
          "Hydrogen sulfide exhibits stronger London dispersion forces",
          "Water is non-polar while H2S is ionic",
          "Sulfur is more electronegative than oxygen"
        ],
        "answer": 0,
        "explanation": "Oxygen is small and strongly electronegative, creating extensive networks of intermolecular hydrogen bonds that require large thermal energy to disrupt."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "For a reaction with empirical rate equation $\\text{Rate} = k[A]^2 [B]$, what is the overall reaction order?",
        "options": [
          "Third order",
          "Second order",
          "First order",
          "Zero order",
          "Fourth order"
        ],
        "answer": 0,
        "explanation": "The overall order is the sum of exponents in the rate law: $2 + 1 = 3$ (third order)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "What is the major organic product when propene reacts with hydrogen bromide ($\\text{HBr}$)?",
        "options": [
          "2-bromopropane",
          "1-bromopropane",
          "1,2-dibromopropane",
          "Propane",
          "Bromopropene"
        ],
        "answer": 0,
        "explanation": "Markovnikov addition yields the more stable secondary carbocation intermediate, producing 2-bromopropane as the major product."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Determine the number of moles in 80\\,\\text{cm}^3$ of a 0.15\\,\\text{mol dm}^{-3}$ solution.",
        "options": [
          "$0.0120\\,\\text{mol}$",
          "$0.120\\,\\text{mol}$",
          "$0.00120\\,\\text{mol}$",
          "$12\\,\\text{mol}$",
          "$533.3\\,\\text{mol}$"
        ],
        "answer": 0,
        "explanation": "$n = C \\times V = 0.15 \\times \\frac{80}{1000} = 0.0120\\,\\text{mol}$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "How does the addition of a positive catalyst increase the rate of a chemical reaction?",
        "options": [
          "Provides an alternative mechanism with lower activation energy",
          "Increases the average kinetic energy of reactant molecules",
          "Increases the total enthalpy of the products",
          "Decreases the total volume of the reaction container",
          "Increases the frequency of collision of all particles"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy $E_a$, so a greater proportion of molecular collisions satisfy $E \\ge E_a$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "What functional group is produced when a secondary alcohol such as propan-2-ol is heated under reflux with acidified dichromate?",
        "options": [
          "Ketone",
          "Carboxylic acid",
          "Aldehyde",
          "Ester",
          "Alkene"
        ],
        "answer": 0,
        "explanation": "Oxidation of a secondary alcohol produces a ketone; it cannot undergo further oxidation under mild conditions."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does solid sodium chloride not conduct electricity, while molten sodium chloride conducts readily?",
        "options": [
          "Ions are held in fixed lattice positions in the solid but are free to move in the molten liquid",
          "Electrons become delocalised only during the phase transition",
          "Ionic bonds convert to covalent bonds upon melting",
          "Sodium atoms lose their charge in the liquid phase",
          "Solid NaCl contains neutral atoms rather than ions"
        ],
        "answer": 0,
        "explanation": "Electrical conduction requires mobile charge carriers. In molten NaCl, the giant ionic lattice breaks down, freeing $\\text{Na}^+$ and $\\text{Cl}^-$ ions to migrate."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "In an Arrhenius plot of $\\ln k$ against $\\frac{1}{T}$, what physical quantity does the gradient represent?",
        "options": [
          "$-\\frac{E_a}{R}$",
          "$\\frac{E_a}{R}$",
          "$-E_a$",
          "$\\ln A$",
          "$-RT$"
        ],
        "answer": 0,
        "explanation": "Taking logs of $k = A e^{-E_a/RT}$ gives $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$. Gradient is $-\\frac{E_a}{R}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "In TLC, a dye spot travels 3.5\\,\\text{cm}$ while the solvent front advances $10.0\\,\\text{cm}$. What is the $R_f$ value?",
        "options": [
          "$0.35$",
          "$3.5$",
          "$0.65$",
          "$2.86$",
          "$0.17$"
        ],
        "answer": 0,
        "explanation": "$R_f = \\frac{\\text{distance travelled by spot}}{\\text{distance travelled by solvent}} = \\frac{3.5}{10.0} = 0.35$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why does magnesium have a significantly higher melting point than sodium in Period 3?",
        "options": [
          "Magnesium ions ($Mg^{2+}$) have higher charge and release 2 delocalised electrons per atom into the sea",
          "Magnesium forms giant covalent lattices whereas sodium is simple molecular",
          "Sodium has a higher atomic mass than magnesium",
          "Magnesium has more electron shells than sodium",
          "Sodium forms weaker covalent bonds"
        ],
        "answer": 0,
        "explanation": "$\\text{Mg}^{2+}$ has higher charge density and twice as many delocalised electrons as $\\text{Na}^+$, resulting in stronger electrostatic attraction."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Which mixture forms an acidic buffer capable of resisting pH changes on addition of small amounts of acid or alkali?",
        "options": [
          "Ethanoic acid and sodium ethanoate",
          "Hydrochloric acid and sodium hydroxide in equal moles",
          "Hydrochloric acid and sodium chloride",
          "Pure distilled water",
          "Concentrated ammonia and sodium chloride"
        ],
        "answer": 0,
        "explanation": "An acidic buffer requires a weak acid (e.g. $\\text{CH}_3\\text{COOH}$) and its conjugate base salt (e.g. $\\text{CH}_3\\text{COONa}$)."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reactants combine in the presence of an acid catalyst to produce ethyl ethanoate?",
        "options": [
          "Ethanoic acid and ethanol",
          "Methanoic acid and propanol",
          "Ethanol and ethanal",
          "Ethylamine and ethanoic acid",
          "Ethene and steam"
        ],
        "answer": 0,
        "explanation": "$\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\rightleftharpoons \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}$."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Chlorine comprises $^{35}\\text{Cl}$ (80%) and $^{37}\\text{Cl}$ (20%). Calculate its relative atomic mass $A_r$.",
        "options": [
          "$35.40$",
          "$36.00$",
          "$35.90$",
          "$34.90$",
          "$35.00$"
        ],
        "answer": 0,
        "explanation": "$A_r = \\frac{35(80) + 37(20)}{100} = 35.40$."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "What is the equilibrium constant $K_c$ expression for $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$?",
        "options": [
          "$K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$",
          "$K_c = \\frac{[\\text{SO}_2]^2 [\\text{O}_2]}{[\\text{SO}_3]^2}$",
          "$K_c = \\frac{2[\\text{SO}_3]}{2[\\text{SO}_2] + [\\text{O}_2]}$",
          "$K_c = [\\text{SO}_3]^2 - [\\text{SO}_2]^2 [\\text{O}_2]$",
          "$K_c = \\frac{[\\text{SO}_3]}{[\\text{SO}_2][\\text{O}_2]}$"
        ],
        "answer": 0,
        "explanation": "Products over reactants, raised to stoichiometric powers: $K_c = \\frac{[\\text{SO}_3]^2}{[\\text{SO}_2]^2 [\\text{O}_2]}$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which of the following represents a termination step in the free-radical chlorination of methane?",
        "options": [
          "$\\text{Cl}^\\bullet + \\text{Cl}^\\bullet \\to \\text{Cl}_2$",
          "$\\text{Cl}_2 \\to 2\\text{Cl}^\\bullet$",
          "$\\text{CH}_4 + \\text{Cl}^\\bullet \\to \\text{CH}_3^\\bullet + \\text{HCl}$",
          "$\\text{CH}_3^\\bullet + \\text{Cl}_2 \\to \\text{CH}_3\\text{Cl} + \\text{Cl}^\\bullet$",
          "$\\text{CH}_4 \\to \\text{CH}_3^\\bullet + \\text{H}^\\bullet$"
        ],
        "answer": 0,
        "explanation": "Termination involves two radical species combining to form a stable covalent bond, removing radicals from the system."
      },
      {
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Why can graphite conduct electricity while diamond cannot?",
        "options": [
          "Each carbon in graphite forms 3 bonds, leaving one delocalised electron per atom free to move along layers",
          "Graphite consists of ionic bonds between layers",
          "Diamond has a smaller bandgap than graphite",
          "Graphite contains mobile carbon ions",
          "Diamond has weak intermolecular forces"
        ],
        "answer": 0,
        "explanation": "In graphite, each carbon is $sp^2$ hybridized with 3 covalent bonds; the fourth valence electron is delocalised across planar hexagonal sheets."
      },
      {
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "What is the oxidation number of manganese in the permanganate ion $\\text{MnO}_4^-$?",
        "options": [
          "$+7$",
          "$+4$",
          "$+2$",
          "$+6$",
          "$+5$"
        ],
        "answer": 0,
        "explanation": "$x + 4(-2) = -1 \\implies x - 8 = -1 \\implies x = +7$."
      },
      {
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An intense, sharp absorption band at $\\sim 1715\\,\\text{cm}^{-1}$ in an infrared spectrum indicates which functional group?",
        "options": [
          "Carbonyl (C=O)",
          "Alcohol (O-H broad stretch)",
          "Alkyne (C≡C)",
          "Alkane (C-C single bond)",
          "Amine (N-H stretch)"
        ],
        "answer": 0,
        "explanation": "The $\\text{C=O}$ double bond has a strong dipole change during stretching, producing a sharp characteristic peak between $1680 - 1750\\,\\text{cm}^{-1}$."
      }
    ],
    "Biology": [
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "What is the primary cellular function of Ribosome in eukaryotic cells?",
        "options": [
          "Polypeptide translation from mRNA codons",
          "Cellulose cell wall synthesis",
          "Active transport of sodium across myelin sheath",
          "DNA replication proofreading",
          "Glycogen granule storage"
        ],
        "answer": 0,
        "explanation": "In cell ultrastructure, the distinct physiological role of Ribosome is Polypeptide translation from mRNA codons."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A double-stranded DNA sample contains 26% Adenine. What percentage of Cytosine does it contain?",
        "options": [
          "24%",
          "26%",
          "52%",
          "74%",
          "50%"
        ],
        "answer": 0,
        "explanation": "By Chargaff's rules, $%A = \\%T = 26\\%$. $%G + \\%C = 100 - 52 = 48\\%$. Since $%G = \\%C$, Cytosine is $\\frac{48}{2} = 24\\%$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "During ventricular systole in the human cardiac cycle, what is the operational state of the valves?",
        "options": [
          "Atrioventricular valves closed; semilunar valves open",
          "Atrioventricular valves open; semilunar valves closed",
          "Both atrioventricular and semilunar valves are open",
          "Both atrioventricular and semilunar valves are closed",
          "Tricuspid open; bicuspid closed"
        ],
        "answer": 0,
        "explanation": "Ventricular pressure exceeds atrial pressure, snapping AV valves shut (first heart sound), while exceeding arterial pressure to open semilunar valves."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "A cell with actual diameter 20\\,\\mu\\text{m}$ is viewed under magnification $\\times 250$. Calculate its image size in mm.",
        "options": [
          "$5.00\\,\\text{mm}$",
          "$50.0\\,\\text{mm}$",
          "$0.500\\,\\text{mm}$",
          "$5000\\,\\text{mm}$",
          "$12.50\\,\\text{mm}$"
        ],
        "answer": 0,
        "explanation": "$I = A \\times M = 20\\,\\mu\\text{m} \\times 250 = 5000\\,\\mu\\text{m} = 5.00\\,\\text{mm}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "If a DNA template strand reads $3'-TAC-CAT-GGG-5'$, what is the complementary mRNA sequence produced?",
        "options": [
          "$5'-AUG-GUA-CCC-3'$",
          "$5'-TAC-CAT-GGG-3'$",
          "$3'-AUG-GUA-CCC-5'$",
          "$5'-AUG-AAA-CCC-3'$",
          "$3'-UAC-GGA-CAU-5'$"
        ],
        "answer": 0,
        "explanation": "RNA synthesis pairs $T\\to A, A\\to U, C\\to G, G\\to C$ antiparallel to template: $5'-AUG-GUA-CCC-3'$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which feature of human lungs is an adaptation specifically maximizing diffusion rate according to Fick's Law?",
        "options": [
          "A single layer of flattened squamous epithelial cells minimizing diffusion pathway",
          "Cartilage rings preventing bronchial collapse",
          "Goblet cells secreting protective mucus",
          "Pleural fluid lubricating thoracic movements",
          "Intercostal muscles expanding the rib cage"
        ],
        "answer": 0,
        "explanation": "Fick's law states diffusion rate is inversely proportional to barrier thickness. Squamous epithelium provides an ultra-thin pathway (~0.5 $\\mu$m)."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "How does a competitive inhibitor influence the enzyme kinetic parameters $V_{\\text{max}}$ and $K_m$?",
        "options": [
          "$V_{\\text{max}}$ remains unchanged; $K_m$ increases",
          "$V_{\\text{max}}$ decreases; $K_m$ remains unchanged",
          "$V_{\\text{max}}$ decreases; $K_m$ decreases",
          "Both $V_{\\text{max}}$ and $K_m$ increase",
          "Both $V_{\\text{max}}$ and $K_m$ remain unchanged"
        ],
        "answer": 0,
        "explanation": "High substrate concentrations displace competitive inhibitors from the active site ($V_{\\text{max}}$ unchanged), but higher $[S]$ is required for half-maximal velocity ($K_m$ increases)."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a monohybrid cross $Aa \\times Aa$ producing 360$ total offspring, how many are expected to display the recessive phenotype?",
        "options": [
          "$90$",
          "$270$",
          "$180$",
          "$45$",
          "$360$"
        ],
        "answer": 0,
        "explanation": "Mendelian monohybrid cross produces a $3:1$ ratio. The recessive frequency is $\\frac{1}{4} \\times 360 = 90$."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Which ion movement causes the initial rapid depolarization phase of a neuronal action potential?",
        "options": [
          "Rapid influx of $\\text{Na}^+$ through voltage-gated sodium channels",
          "Efflux of $\\text{K}^+$ through voltage-gated potassium channels",
          "Active transport of $3\\text{Na}^+$ out and $2\\text{K}^+$ in",
          "Influx of $\\text{Cl}^-$ through GABA receptor channels",
          "Efflux of calcium from the endoplasmic reticulum"
        ],
        "answer": 0,
        "explanation": "Depolarization to threshold opens voltage-gated $\\text{Na}^+$ channels; sodium ions rush into the axon down their electrochemical gradient."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which cellular transport mechanism moves solutes against a concentration gradient utilizing ATP hydrolysis?",
        "options": [
          "Primary active transport via carrier protein pumps",
          "Facilitated diffusion through channel proteins",
          "Simple passive diffusion across lipid bilayer",
          "Osmosis via aquaporin water channels",
          "Bulk gas exchange across cell membrane"
        ],
        "answer": 0,
        "explanation": "Active transport moves molecules from low to high concentration, which requires energy derived from ATP."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What is the expected phenotypic ratio in the $F_2$ generation of a dihybrid cross $AaBb \\times AaBb$ with unlinked genes?",
        "options": [
          "$9 : 3 : 3 : 1$",
          "$1 : 1 : 1 : 1$",
          "$3 : 1$",
          "$9 : 7$",
          "$12 : 3 : 1$"
        ],
        "answer": 0,
        "explanation": "By Mendel's Law of Independent Assortment, two unlinked heterozygous genes assort independently to produce a $9:3:3:1$ phenotypic ratio."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "At a chemical synapse, action potential arrival at the axon terminal directly triggers the opening of:",
        "options": [
          "Voltage-gated $\\text{Ca}^{2+}$ channels",
          "Voltage-gated $\\text{K}^+$ channels only",
          "Ligand-gated $\\text{Cl}^-$ channels",
          "Mechanically-gated sodium channels",
          "Leak potassium channels"
        ],
        "answer": 0,
        "explanation": "Depolarization activates voltage-gated $\\text{Ca}^{2+}$ channels. Inflowing calcium stimulates neurotransmitter vesicle fusion with the presynaptic membrane."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A plant cell with solute potential $\\Psi_s = -600\\,\\text{kPa}$ and pressure potential $\\Psi_p = +200\\,\\text{kPa}$ has net water potential $\\Psi$ of:",
        "options": [
          "$-400\\,\\text{kPa}$",
          "$-800\\,\\text{kPa}$",
          "$+400\\,\\text{kPa}$",
          "$0\\,\\text{kPa}$",
          "$-1200\\,\\text{kPa}$"
        ],
        "answer": 0,
        "explanation": "$\\Psi = \\Psi_s + \\Psi_p = (-600) + (+200) = -400\\,\\text{kPa}$."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which type of mutation in a gene's coding region is most likely to alter all downstream amino acids?",
        "options": [
          "Single nucleotide insertion causing a frameshift",
          "Silent base substitution in the wobble position",
          "Conservative missense substitution",
          "Inversion of three complete codons",
          "Duplication of an entire promoter"
        ],
        "answer": 0,
        "explanation": "Adding a single base shifts the reading frame of all subsequent codons, completely altering the synthesized polypeptide."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "How does antidiuretic hormone (ADH) promote water retention in the mammalian kidney?",
        "options": [
          "Stimulates insertion of aquaporins into collecting duct luminal membranes",
          "Inhibits sodium pumps in the ascending limb of Henle",
          "Actively secretes water into the renal medulla",
          "Constricts the afferent arteriole to stop glomerular filtration",
          "Hydrolyses urea in the loop of Henle"
        ],
        "answer": 0,
        "explanation": "ADH binds to basolateral receptors, triggering insertion of aquaporin-2 water channels into the collecting duct apical membrane to reabsorb water."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "During which phase of mitosis do sister chromatids disjoin and migrate toward opposite spindle poles?",
        "options": [
          "Anaphase",
          "Metaphase",
          "Prophase",
          "Telophase",
          "Interphase"
        ],
        "answer": 0,
        "explanation": "In anaphase, centromeric cohesins are degraded and kinetochore microtubules shorten, drawing sister chromatids to opposite poles."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Which enzyme is responsible for breaking hydrogen bonds to unwind the double helix during replication?",
        "options": [
          "DNA Helicase",
          "DNA Polymerase III",
          "DNA Ligase",
          "RNA Primase",
          "Topoisomerase"
        ],
        "answer": 0,
        "explanation": "DNA Helicase moves along the DNA phosphodiester backbone, disrupting base pair hydrogen bonds to advance the replication fork."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Approximately what proportion of energy is transferred from one trophic level to the next in food chains?",
        "options": [
          "$10\\%$",
          "$50\\%$",
          "$90\\%$",
          "$1\\%$",
          "$25\\%$"
        ],
        "answer": 0,
        "explanation": "Trophic efficiency is approximately 10%; ~90% of energy is dissipated as respiratory heat, excretory waste, and unconsumed material."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Where does a non-competitive allosteric inhibitor bind on an enzyme?",
        "options": [
          "At a distinct regulatory allosteric site separate from the catalytic active site",
          "Directly inside the active site blocking substrate binding",
          "To the substrate molecule preventing association",
          "Exclusively to the product molecule",
          "To the aqueous solvent altering local pH"
        ],
        "answer": 0,
        "explanation": "Allosteric inhibitors bind to a non-active site, inducing a conformational change that alters active site geometry and catalytic activity."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mother is a carrier ($X^H X^h$) for X-linked haemophilia and the father is unaffected ($X^H Y$). What is the probability their son has haemophilia?",
        "options": [
          "$50\\%$",
          "$25\\%$",
          "$0\\%$",
          "$100\\%$",
          "$75\\%$"
        ],
        "answer": 0,
        "explanation": "A son receives the Y chromosome from the father. There is a 50% chance he inherits $X^h$ from his mother, resulting in haemophilia."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "What is the specific role of calcium ions ($\\text{Ca}^{2+}$) in skeletal muscle contraction?",
        "options": [
          "Binds to troponin, shifting tropomyosin away from myosin-binding sites on actin",
          "Phosphorylates the myosin head directly",
          "Hydrolyses ATP inside the sarcoplasmic reticulum",
          "Blocks sodium channels on the sarcolemma",
          "Breaks down acetylcholine in the synaptic cleft"
        ],
        "answer": 0,
        "explanation": "$\\text{Ca}^{2+}$ binds to troponin C, triggering a conformational movement of tropomyosin that uncovers the active binding sites on actin."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "What chemical bonds primarily stabilize the secondary structure ($\\alpha$-helices and $\\beta$-sheets) of proteins?",
        "options": [
          "Hydrogen bonds between main-chain carbonyl and amide groups",
          "Disulfide bridges between cysteine side chains",
          "Ionic interactions between acidic and basic R-groups",
          "Hydrophobic interactions between aliphatic residues",
          "Covalent peptide bonds between adjacent amino acids"
        ],
        "answer": 0,
        "explanation": "Secondary structure is stabilized by regular hydrogen bonds between peptide backbone $N-H$ and $C=O$ groups."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "What occurs during the annealing stage ($55^\\circ\\text{C}-65^\\circ\\text{C}$) of a PCR cycle?",
        "options": [
          "Oligonucleotide primers hybridize specifically to complementary flanking sequences on template strands",
          "Double-stranded DNA denatures into single strands",
          "Taq polymerase synthesizes daughter strands at its optimal rate",
          "Residual primers are degraded by nucleases",
          "dNTPs are phosphorylated to form ATP"
        ],
        "answer": 0,
        "explanation": "At annealing temperature, short single-stranded primers anneal by complementary base pairing to the template DNA strands."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which endocrine cells synthesize and secrete insulin in response to elevated blood glucose?",
        "options": [
          "Beta ($\\beta$) cells of pancreatic islets of Langerhans",
          "Alpha ($\\alpha$) cells of the pancreas",
          "Hepatocytes in the liver",
          "Adrenal cortex steroidogenic cells",
          "Pituitary somatotrophs"
        ],
        "answer": 0,
        "explanation": "Pancreatic $\\beta$-cells detect elevated blood glucose and release insulin to stimulate glucose uptake and glycogenesis."
      },
      {
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which piece of evidence strongly supports the endosymbiotic origin of mitochondria?",
        "options": [
          "Mitochondria possess circular naked DNA and 70S ribosomes like prokaryotes",
          "They have a single phospholipid bilayer membrane",
          "They can synthesize glucose from carbon dioxide",
          "They lack any transport proteins in their envelope",
          "They contain 80S ribosomes identical to the cytoplasm"
        ],
        "answer": 0,
        "explanation": "Mitochondria contain their own circular genome, 70S ribosomes, divide by binary fission, and have a double membrane."
      },
      {
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The observation that 61 mRNA codons code for only 20 standard amino acids indicates that the code is:",
        "options": [
          "Degenerate",
          "Universal",
          "Non-overlapping",
          "Ambiguous",
          "Overlapping"
        ],
        "answer": 0,
        "explanation": "The genetic code is degenerate (redundant) because multiple synonymous codons specify the same amino acid."
      },
      {
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "According to the cohesion-tension theory, what is the primary driving force pulling water up through xylem vessels?",
        "options": [
          "Negative hydrostatic pressure generated by evaporation from mesophyll cell walls",
          "Active ATP pumping by root cortical cells",
          "Positive root pressure pushing water from below",
          "Phloem osmotic pressure gradient",
          "Centripetal force from wind movement"
        ],
        "answer": 0,
        "explanation": "Transpiration from stomata creates tension (negative pressure) in leaf xylem, pulling water upward due to hydrogen-bonded cohesion."
      }
    ]
  },
  "full_mock_4": {
    "Mathematics 1": [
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
        "explanation": "Write $125 = 5^3$. Then $5^{2x} = 5^{x+3}$, so $2x = x + 3$ and $x = 3$."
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
        "explanation": "A repeated root needs discriminant 0: $k^2 -$ 4(2)(8) $= 0$, so $k^2 = 64$ and the positive value is $k = 8$."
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
        "explanation": "Complete the square: $f(x) = (x - 2)^2 + 3$, which has minimum value 3 at $x = 2$."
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
        "explanation": "If $x \\ge 2$: $x - 2 < 3x$ is true for $x > -1$, so all $x \\ge 2$ work. If $x < 2$: $2 - x < 3x$ gives $x > \\frac{1}{2}$, so $\\frac{1}{2} < x < 2$ works. Together: $x > \\frac{1}{2}$."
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
        "explanation": "$p(1) = 0$ gives $a + b = 5$. $p(-1) = 12$ gives $-1 +$ $a - b - 6 = 12$, so $a - b = 19$. Hence $a = 12$, $b = -7$ and $ab = -84$."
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
        "explanation": "$\\log_4 x = \\frac{\\log_2 x}{2}$, so $(\\frac{3}{2}) \\log_2 x = 6$, $\\log_2 x = 4$ and $x = 16$."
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
        "explanation": "Let $y = 3^x$: $y^2 - 12y + 27 = 0$, so $y = 3$ or 9, giving $x = 1$ or 2. The sum is 3."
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
        "explanation": "$\\alpha + \\beta = 6$ and $\\alpha \\beta = 4$. Then $\\alpha ^2 + \\beta ^2 = (\\alpha + \\beta )^2 - 2\\alpha \\beta = 36 - 8 = 28$."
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
        "explanation": "No real roots means $k^2 -$ $4(k +$ $3) < 0$, i.e. $k^2 - 4k - 12 < 0$, so $(k -$ $6)(k +$ $2) < 0$ and $-2 < k < 6$."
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
        "explanation": "$s = r\\theta = 8 \\times \\frac{3\\pi}{4} = 6\\pi$ cm."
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
        "explanation": "Midpoint (5, 3). Gradient of $AB = \\frac{4}{6} = \\frac{2}{3}$, so the perpendicular gradient is $-\\frac{3}{2}$. $y - 3 = -(\\frac{3}{2})(x -$ 5) gives $3x + 2y = 21$."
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
        "explanation": "$\\sin(45^\\circ + 30^\\circ) = \\sin45$ cos30 $+ \\cos45$ sin30 $= (\\sqrt{2}/2)(\\sqrt{3}/2) + (\\sqrt{2}/2)(\\frac{1}{2}) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$."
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
        "explanation": "Use $\\cos^2x = 1 - \\sin^2x$: $2\\sin^2x - 3 \\sin x + 1 = 0$, so $\\sin x = 1$ or $\\frac{1}{2}$. That gives $x = \\pi /2$, $\\pi /6$, $\\frac{5\\pi}{6}$: three solutions."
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
        "explanation": "$A = (8$, 0), $B = (0$, 6). The angle at $O$ is $90^\\circ$, so AB is a diameter. $AB = √(64 +$ $36) = 10$, so the radius is 5."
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
        "explanation": "Centre (2, $-3)$, $radius^2 = 3 + 4 + 9 = 16$. Distance from centre to $x - y - 4 = 0$ is $|2 + 3 - 4|/\\sqrt{2} = \\frac{1}{\\sqrt{2}}$. Chord $= 2\\sqrt{16 - \\frac{1}{2}} = 2\\sqrt{31/2} = \\sqrt{62}$."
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
        "explanation": "$s = 21$ and $area = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$ (Heron). Inradius $r = area/s = \\frac{84}{21} = 4$."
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
        "explanation": "A $3-4-5$ triangle with both sine and cosine negative: $\\sin \\theta = -\\frac{3}{5}$, $\\cos \\theta = -\\frac{4}{5}$, so the sum is $-\\frac{7}{5}$."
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
        "explanation": "The angle at the origin is $90^\\circ$, so the hypotenuse from (6, 0) to (0, 8) is a diameter: centre (3, 4), radius 5. $(x - 3)^2 + (y - 4)^2 = 25$ expands to $x^2 + y^2 - 6x - 8y = 0$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = 12x^3 - 10x$, which equals $12 - 10 = 2$ at $x = 1$."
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
        "explanation": "$\\int 2x^{-\\frac{1}{2}} \\, dx$ $= 4\\sqrt{x}$. From 1 to 4: $4(2 -$ $1) = 4$."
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
        "explanation": "$y(1) = -1$ and y′(1) $= 3 - 2 = 1$. Tangent: $y + 1 = x - 1$, so $y = x - 2$ and the intercept is $-2$."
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
        "explanation": "$y' = 3x^2 - 12 = 0$ gives $x = \\pm 2$. y″ $= 6x$ is positive at $x = 2$, so it is a minimum: $y = 8 - 24 + 5 = -11$."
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
        "explanation": "They meet where $x^2 + x - 6 = 0$, at $x = -3$ and 2. $Area =$ $\\int_{-3}^{2} (6 - x - x^2) \\, dx$ $= [6x - \\frac{x^2}{2} - \\frac{x^3}{3}] = (12 - 2 - \\frac{8}{3}) - (-18 - \\frac{9}{2} +$ $9) = \\frac{125}{6}$."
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
        "explanation": "$P(A \\cap$ $B) = 0.5 + 0.4 - 0.7 = 0.2$. $P(A \\cap$ $B') = 0.5 - 0.2 = 0.3$ and P(B′) $= 0.6$, so $P(A |$ $B') = \\frac{0.3}{0.6} = 0.5$."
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
        "explanation": "Base side $x$, height $\\frac{32}{x^2}$. $S = x^2 + 4x(\\frac{32}{x^2}) = x^2 + \\frac{128}{x}$. $S' = 2x - \\frac{128}{x^2} = 0$ gives $x^3 = 64$, $x = 4$, so $S = 16 + 32 = 48$."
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
        "explanation": "$P = C(5,2)(\\frac{1}{2})^5 = \\frac{10}{32} = \\frac{5}{16}$."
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
        "explanation": "P(RR) $= \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$. P(second $red) = \\frac{3}{5}$. Conditional probability $= \\frac{3/10}{3/5} = \\frac{1}{2}$."
      }
    ],
    "Mathematics 2": [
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
        "explanation": "$\\int 4x^3 \\, dx$ $= x^4$ and $\\int \\frac{1}{x} \\, dx$ $= \\ln|x|$."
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
        "explanation": "By the chain rule the derivative is $2x/(x^2 +$ 1), which equals $\\frac{2}{2} = 1$ at $x = 1$."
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
        "explanation": "$\\int \\cos 2x \\, dx$ $= \\frac{\\sin 2x}{2}$. From 0 to $\\pi /4$: $(\\sin(\\pi /2) - 0)/2 = \\frac{1}{2}$."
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
        "explanation": "Product rule: $\\, \\frac{dy}{\\}, dx = 2x e^{2x} + 2x^2 e^{2x}$. At $x = 1$: $2e^2 + 2e^2 = 4e^2$."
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
        "explanation": "By parts: $\\int x e^{-x} \\, dx$ $= -x e^{-x} - e^{-x}$. From 0 to 1: $(-\\frac{1}{e} - \\frac{1}{e}) - (0 -$ $1) = 1 - \\frac{2}{e}$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = (3t^2 -$ 3)/(2t). $\\frac{d}{\\}, dt$ of this is $\\frac{6t^2 + 6}{4t^2}$. Divide by $\\, \\frac{dx}{\\}, dt = 2t$: $\\frac{6t^2 + 6}{8t^3}$. At $t = 1$: $\\frac{12}{8} = \\frac{3}{2}$."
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
        "explanation": "$1/(x^2 -$ $1) =$ ½[1/(x $-$ $1) -$ 1/(x $+$ 1)], so the integral is ½ ln((x $-$ 1)/(x $+$ 1)). From 2 to 3: $½[\\ln(\\frac{1}{2}) - \\ln(\\frac{1}{3})] =$ ½ $\\ln(\\frac{3}{2})$."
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
        "explanation": "$e^x = 1 + x + \\frac{x^2}{2} +$ … and $\\cos x = 1 - \\frac{x^2}{2} +$ …. The $x^2$ terms: $\\frac{1}{2} - \\frac{1}{2} +$ (x)(0) $= 0$."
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
        "explanation": "$V =$ π$\\int y^2 \\, dx$ $=$ π$\\int_{0}^{4} x \\, dx$ $= \\pi [\\frac{x^2}{2}] = 8\\pi$."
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
        "explanation": "$a \\cdot b = 4 - 2 + 6 = 8$."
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
        "explanation": "$\\cos \\theta = \\frac{0 + 0 + 1}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2}$, so $\\theta = 60^\\circ$."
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
        "explanation": "$x = 1 + 2t = 5$ gives $t = 2$, so the point is (5, 0, 2). Distance $= √(25 + 0 +$ $4) = \\sqrt{29}$."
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
        "explanation": "Intercept form $\\frac{x}{1} + \\frac{y}{2} + \\frac{z}{3} = 1$; multiply by 6 to get $6x + 3y + 2z = 6$."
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
        "explanation": "$d = |2(1) -$ $2(2) + 3 - 3|/√(4 + 4 +$ $1) = |-2|/3 = \\frac{2}{3}$."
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
        "explanation": "$a \\times b = (2 \\cdot 3 - 0 \\cdot 1$, $0 \\cdot 0 - 1 \\cdot 3$, $1 \\cdot 1 - 2 \\cdot 0) = (6$, $-3$, 1)."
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
        "explanation": "$x$: $1 + s = 2$ so $s = 1$. $y$: $s = 1 + t$ so $t = 0$. $z$: $2 = k + t = k$, so $k = 2$."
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
        "explanation": "$AB = (-1$, 2, 0), $AC = (-1$, 0, 3). $AB \\times AC = (6$, 3, 2), magnitude 7. $Area =$ ½ $\\times 7 = \\frac{7}{2}$."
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
        "explanation": "Normals (1, 1, 1) and (1, $-1$, 1): $\\cos \\theta = \\frac{1 - 1 + 1}{\\sqrt{3} \\cdot \\sqrt{3}} = \\frac{1}{3}$."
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
        "explanation": "$2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$."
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
        "explanation": "$|1 + i| = \\sqrt{2}$, so $|(1 + i)^4| = (\\sqrt{2})^4 = 4$."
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
        "explanation": "Row by column: $(1 \\cdot 1 + 2 \\cdot 3$, $1 \\cdot 2 + 2 \\cdot 4$; $3 \\cdot 1 + 4 \\cdot 3$, $3 \\cdot 2 + 4 \\cdot 4) = (7$, 10; 15, 22)."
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
        "explanation": "$det = 6 - 5 = 1$. The inverse is (1/det)$\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$."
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
        "explanation": "Singular means $det = 0$: $k^2 - 2 = 0$, so $k = \\pm \\sqrt{2}$."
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
        "explanation": "Eigenvalues satisfy $(2 - \\lambda )^2 - 1 = 0$, so $\\lambda = 1$ or 3. The largest is 3."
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
        "explanation": "$(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$, so $z = \\pm (1 +$ 2i). The others square to $3 + 4i$, $-3 - 4i$ and $3 - 4i$."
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
        "explanation": "arg(1 $+ i\\sqrt{3}) = \\pi /3$ and arg(1 $-$ $i) = -\\pi /4$. Subtract: $\\pi /3 + \\pi /4 = \\frac{7\\pi}{12}$."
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
        "explanation": "$\\omega ^3 = 1$, so $\\omega ^{100} = \\omega$ and $\\omega ^{200} = \\omega ^2$ (100 ≡ 1 and 200 ≡ 2 $mod$ 3). Since $1 + \\omega + \\omega ^2 = 0$, $\\omega + \\omega ^2 = -1$."
      }
    ],
    "Physics": [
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
        "explanation": "$v^2 = u^2 + 2as$ gives $0 = 400 - 80a$, so $a = 5 m/s^2$."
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
        "explanation": "$a = g \\sin 30^\\circ = 10 \\times 0.5 = 5 m/s^2$."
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
        "explanation": "Vertical speed 30 $\\sin 30^\\circ = 15 m/s$. $H = \\frac{v^2}{2g} = \\frac{225}{20} = 11.25$ m."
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
        "explanation": "Work-energy: $KE = (20 -$ $8) \\times 6 = 72$ J."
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
        "explanation": "At the top, $mg = \\frac{mv^2}{r}$ gives $v^2 = gr = 10 \\times 0.5 = 5$, so $v = \\sqrt{5} m/s$."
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
        "explanation": "$v_2 = 2m_\\frac{1u}{m_1 + m_2} = 2 \\times 3 \\times \\frac{4}{4} = 6 m/s$."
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
        "explanation": "The weight (100 N) acts at the centre, 1 m from the pivot. Moments: $F \\times 1 = 100 \\times 1$, so $F = 100$ N."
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
        "explanation": "For circular orbits $v = \\sqrt{GM/r}$, so $v \\propto \\frac{1}{\\sqrt{r}}$. Doubling $r$ gives $v_\\frac{0}{\\sqrt{2}}$."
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
        "explanation": "$T = 2\\pi \\sqrt{L/g} = 2\\pi \\sqrt{0}.25 = 2\\pi \\times 0.5 = \\pi$ s."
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
        "explanation": "$\\frac{1}{R} = \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{6} = 1$, so $R = 1$ Ω."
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
        "explanation": "$I = \\frac{12}{6} = 2$ A. Terminal voltage $= IR = 2 \\times 5 = 10$ V."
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
        "explanation": "Frequency does not change at a boundary. $\\lambda = \\frac{v}{f} = \\frac{1500}{500} = 3$ m."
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
        "explanation": "$E = ½CV^2 =$ ½ $\\times$ $4 \\times 10^{-6}$ $\\times 100 =$ $2 \\times 10^{-4}$ J."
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
        "explanation": "Fundamental $f_1 = \\frac{v}{2L} = \\frac{160}{1.6} = 100$ Hz. The second overtone is the third harmonic: $3 \\times 100 = 300$ Hz."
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
        "explanation": "Fringe spacing $= \\lambda \\frac{D}{d} =$ ($600 \\times 10^{-9}$ $\\times$ 2)/($0.5 \\times 10^{-3}$) $=$ $2.4 \\times 10^{-3}$ m."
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
        "explanation": "Magnetic force provides the centripetal force: $qvB = \\frac{mv^2}{r}$, so $q/m =$ v/(Br) $=$ $4 \\times 10^5$/(0.2 $\\times$ 0.05) $=$ $4 \\times 10^7$ $C/kg$."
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
        "explanation": "$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}$, so $v = 15$ cm (real image)."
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
        "explanation": "$d = \\frac{1}{500}$ $mm = 2$ μm. $n_max < \\frac{d}{\\lambda} = 4$, and the 4th order would be exactly at $90^\\circ$, so it is not observed. Only orders 1, 2 and 3 appear."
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
        "explanation": "$Q = mc\\Delta T = 2 \\times 4200 \\times 10 = 84$ 000 J."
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
        "explanation": "$p = \\frac{nRT}{V} = \\frac{2 \\times 8.3 \\times 300}{0}.05 \\approx$ $9.96 \\times 10^4$ $\\approx$ $1.0 \\times 10^5$ Pa."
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
        "explanation": "The distance from the centre is 2R, and $g \\propto \\frac{1}{r^2}$, so the field is $\\frac{g}{4}$."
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
        "explanation": "$E = \\frac{kq}{r^2} =$ $9 \\times 10^9$ $\\times$ $2 \\times 10^{-6}$ / $9 = 2000 N/C$."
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
        "explanation": "$W =$ ∫ $p$ $dV = nRT \\ln(V_\\frac{2}{V}_1) = RT \\ln$ 2."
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
        "explanation": "Energy gained $= qV = e \\times 400$ $V = 400$ eV, independent of the plate separation."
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
        "explanation": "Efficiency $= 1 - \\frac{300}{600} = 0.5$, so $W = 0.5 \\times 1200 = 600$ J."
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
        "explanation": "9 days is 3 half-lives: $(\\frac{1}{2})^3 = \\frac{1}{8}$."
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
        "explanation": "$g = (\\frac{4}{3})\\pi G\\rho R$ for constant density, so $g \\propto R$. Doubling $R$ doubles g."
      }
    ]
  },
  "full_mock_5": {
    "Mathematics 1": [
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
        "explanation": "Expand: $6x - 3 - 2x - 8 = 5$, so $4x = 16$ and $x = 4$."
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
        "explanation": "$27^{2/3} = 3^2 = 9$ and $16^{-\\frac{1}{4}} = \\frac{1}{2}$, so the product is $\\frac{9}{2}$."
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
        "explanation": "$x^2 - 5x - 14 = (x -$ $7)(x +$ 2). The upward parabola is $\\ge 0$ outside its roots: $x \\le -2$ or $x \\ge 7$."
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
        "explanation": "$S_{20} = (\\frac{20}{2})[2(3) +$ 19(4)] $= 10 \\times 82 = 820$."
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
        "explanation": "The general term is $C(6,k)(x^2)^{6-k}(\\frac{1}{x})^k = C(6,k)x^{12-3k}$. The exponent is 0 when $k = 4$, giving C(6,4) $= 15$."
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
        "explanation": "$2^{x+1} + 2^x = 3 \\times 2^x = 24$, so $2^x = 8$ and $x = 3$."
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
        "explanation": "a/(1 $-$ $r) = 8ar$ gives $1 =$ $8r(1 -$ r), i.e. $8r^2 - 8r + 1 = 0$. The roots $\\frac{2 \\pm \\sqrt{2}}{4}$ both satisfy $|r| < 1$, so both are valid. Their sum is $\\frac{8}{8} = 1$."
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
        "explanation": "Remainder is $ax + b$. At $x = 1$: $a + b = 1 - 2 + 3 = 2$. At $x = -1$: $-a + b = 1 + 2 + 3 = 6$. So $b = 4$, $a = -2$."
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
        "explanation": "$\\log_2(x^2 -$ $1) = 3$ so $x^2 = 9$. The logarithms need $x > 1$, so $x = -3$ is rejected and $x = 3$."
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
        "explanation": "$150^\\circ$ is in the second quadrant (cos negative) with reference angle $30^\\circ$, so $\\cos 150^\\circ = -\\cos 30^\\circ = -\\sqrt{3}/2$."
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
        "explanation": "$Area =$ ½ $\\times 7 \\times 8 \\times \\sin 150^\\circ = 28 \\times$ ½ $= 14 cm^2$."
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
        "explanation": "2 $\\sin x \\cos x - \\sin x = 0$ gives $\\sin$ x(2cos $x -$ $1) = 0$. $\\sin x = 0$: $x = 0$, $\\pi$. $\\cos x = \\frac{1}{2}$: $x = \\pi /3$, $\\frac{5\\pi}{3}$. Total 4."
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
        "explanation": "$x^2 + (x + 1)^2 = 25$ gives $x^2 + x - 12 = 0$, so $x = 3$ or $-4$. Points (3, 4) and $(-4$, $-3)$. $AB = \\sqrt{7^2 + 7^2} = 7\\sqrt{2}$."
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
        "explanation": "$\\cos$ $A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{64 + 81 - 49}{144} = \\frac{96}{144} = \\frac{2}{3}$."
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
        "explanation": "The circle has centre (3, $-1)$ and $r^2 = 9 + 1 - 6 = 4$. $PC^2 = 4^2 + 2^2 = 20$. $Tangent^2 = PC^2 - r^2 = 16$, so the length is 4. (Equivalently, substitute $P$ into the circle's left side: $49 + 1 - 42 + 2 + 6 =$ 16.)"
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
        "explanation": "Square both sides: $\\sin^2x - 2 \\sin x \\cos x + \\cos^2x = \\frac{1}{4}$, so $1 - \\sin 2x = \\frac{1}{4}$ and $\\sin 2x = \\frac{3}{4}$."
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
        "explanation": "Sine rule: $\\sin$ $C = 10 \\sin 30^\\frac{\\circ}{7} = \\frac{5}{7} < 1$. Since AC $(7) < AB$ (10) but $AC > AB \\sin 30^\\circ$ (5), C can be acute or obtuse $(\\arcsin(\\frac{5}{7})$ or $180^\\circ - \\arcsin(\\frac{5}{7}))$, and both give valid triangles."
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
        "explanation": "Sector $= (\\frac{60}{360})\\pi (6^2) = 6\\pi$. Triangle $= ½(6^2) \\sin 60^\\circ = 9\\sqrt{3}$. Segment $= sector - triangle = 6\\pi - 9\\sqrt{3}$."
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
        "explanation": "$y = 5x^3 - 2x^{-1}$ so $\\, \\frac{dy}{\\}, dx = 15x^2 + 2x^{-2}$. At $x = 2$: $60 + 0.5 = 60.5$."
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
        "explanation": "$[x^3 - x^2]$ from 0 to $2 = 8 - 4 = 4$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = 3x^2 - 6x = 0$ gives $x = 0$ or 2. $\\frac{d^2y}{\\}, dx^2 = 6x - 6$ is positive at $x = 2$ (minimum), where $y = 8 - 12 = -4$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = 2x = 4$ at $x = 2$, so the normal gradient is $-\\frac{1}{4}$. $y - 4 = -\\frac{x - 2}{4}$ gives $4y - 16 = -x + 2$, i.e. $x + 4y = 18$."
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
        "explanation": "The curve meets the axis at $x = 0$ and 4. $Area =$ $\\int _0^4 (4x - x^2) \\, dx$ $= [2x^2 - \\frac{x^3}{3}] = 32 - \\frac{64}{3} = \\frac{32}{3}$."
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
        "explanation": "Primes 2, 3, 5, 7, 11 occur in $1 + 2 + 4 + 6 + 2 = 15$ of 36 outcomes. $\\frac{15}{36} = \\frac{5}{12}$."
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
        "explanation": "$P(A \\cap$ $B) = 0.6 \\times 0.5 = 0.3$. $P(A' \\cap$ $B) = 0.4 \\times 0.25 = 0.1$. $P(B) = 0.4$. $P(A |$ $B) = \\frac{0.3}{0.4} = \\frac{3}{4}$."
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
        "explanation": "$V = \\pi r^2h = 54\\pi$ so $h = \\frac{54}{r^2}$. $S = 2\\pi r^2 + \\frac{108\\pi}{r}$. $S' = 4\\pi r - \\frac{108\\pi}{r^2} = 0$ gives $r^3 = 27$, $r = 3$, $h = 6$. $S = 18\\pi + 36\\pi = 54\\pi$."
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
        "explanation": "$y' = 3x^2 - 12x + 9 =$ $3(x -$ $1)(x -$ 3), so the stationary points are at $x = 1$ $(y = 4 +$ k) and $x = 3$ $(y =$ k). Exactly two roots means a stationary point lies on the axis: $k = -4$ or $k = 0$. $Sum = -4$."
      }
    ],
    "Mathematics 2": [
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
        "explanation": "$[e^{3x}/3]$ from 0 to $\\ln$ $2 = \\frac{8 - 1}{3} = \\frac{7}{3}$."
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
        "explanation": "Quotient rule: $[(x^2 +$ $1) - 2x^2]/(x^2 + 1)^2 = \\frac{1 - x^2}{x^2 + 1}^2$. At $x = 2$: $-\\frac{3}{25}$."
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
        "explanation": "By parts: $\\int x \\cos x \\, dx$ $= x \\sin x + \\cos x$. From 0 to $\\pi /2$: $(\\pi /2 +$ $0) - (0 +$ $1) = \\pi /2 - 1$."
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
        "explanation": "The numerator is the derivative of the denominator: [ln(1 $+ x^2)]$ from 0 to $1 = \\ln$ 2."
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
        "explanation": "Differentiate: $2x + y + x(\\, \\frac{dy}{\\}, dx) + 2y(\\, \\frac{dy}{\\}, dx) = 0$. At (1, 2): $4 + 5(\\, \\frac{dy}{\\}, dx) = 0$, so $\\, \\frac{dy}{\\}, dx = -\\frac{4}{5}$."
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
        "explanation": "$V =$ π$\\int _0^1 e^{2x} \\, dx$ $= \\pi [e^{2x}/2] = \\pi \\frac{e^2 - 1}{2}$."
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
        "explanation": "Coefficient $= (½)(-½)\\frac{-\\frac{3}{2}{3}}$! $= \\frac{3/8}{6} = \\frac{1}{16}$."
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
        "explanation": "1/[x(x $+$ 1)] $= \\frac{1}{x} -$ 1/(x $+$ 1), so the integral is [ln(x/(x $+$ 1))] from 1 to $2 = \\ln(\\frac{2}{3}) - \\ln(\\frac{1}{2}) = \\ln(\\frac{4}{3})$."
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
        "explanation": "Separate: $\\int \\, \\frac{dy}{y} = \\int 2x \\, dx$ gives $\\ln y = x^2 + c$. $y(0) = 3$ so $y = 3e^{x^2}$. At $x = 1$, $y = 3e$."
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
        "explanation": "$√(4 + 9 +$ $36) = \\sqrt{49} = 7$."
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
        "explanation": "Dot product zero: $3\\lambda + 2 - 4 = 0$, so $\\lambda = \\frac{2}{3}$."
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
        "explanation": "Distance $= |p \\times d|/|d|$. $p \\times d =$ (1,1,1) $\\times$ (1,2,2) $= (0$, $-1$, 1), magnitude $\\sqrt{2}$. $|d| = 3$. Distance $= \\sqrt{2}/3$."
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
        "explanation": "Dot product $= 3 + 0 + 8 = 11$. Magnitudes 3 and 5. $\\cos \\theta = \\frac{11}{15}$."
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
        "explanation": "Plane: $2x - y + 2z = 2 - 2 + 6 = 6$. On the x-axis $(y = z =$ 0): $2x = 6$, so $x = 3$."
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
        "explanation": "$a \\times b = (0 \\cdot 1 - 2 \\cdot 3$, $2 \\cdot 0 - 1 \\cdot 1$, $1 \\cdot 3 - 0 \\cdot 0) = (-6$, $-1$, 3). Magnitude $√(36 + 1 +$ $9) = \\sqrt{46}$."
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
        "explanation": "$d_1 \\times d_2 = (1$, 1, $0) \\times (0$, 1, $1) = (1$, $-1$, 1), magnitude $\\sqrt{3}$. The vector between the points is $(-1$, 0, 2); its dot product with (1, $-1$, 1) is 1. Distance $= \\frac{1}{\\sqrt{3}}$."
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
        "explanation": "Signed distance factor: $\\frac{1 + 2 + 3 - 3}{3} = 1$ along the unit-less normal (1, 1, 1). The foot is (0, 1, 2); the reflection is (1, 2, $3) -$ 2(1, 1, $1) = (-1$, 0, 1)."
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
        "explanation": "Substitute: $2(1 +$ $t) + (1 -$ $t) - (1 +$ $2t) = 2 - t = 5$, so $t = -3$. The point is $(1 - 3$, $1 + 3$, $1 -$ $6) = (-2$, 4, $-5)$."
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
        "explanation": "Multiply top and bottom by $(1 +$ i): $(3 +$ $i)\\frac{1 + i}{2} = \\frac{3 + 3i + i - 1}{2} = \\frac{2 + 4i}{2} = 1 + 2i$."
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
        "explanation": "Expand along row 1: $1(3 \\cdot 1 - 1 \\cdot 0) - 2(0 \\cdot 1 - 1 \\cdot 2) + 0 = 3 + 4 = 7$."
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
        "explanation": "$\\alpha + \\beta = 2$ and $\\alpha \\beta = 5$. $\\alpha ^2 + \\beta ^2 = 4 - 10 = -6$. (Check: the roots are $1 \\pm 2i$ and $(1 + 2i)^2 + (1 - 2i)^2 = (-3 +$ $4i) + (-3 -$ $4i) = -6.)$"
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
        "explanation": "$\\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ⁿ $=$ $\\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$. For $n = 6$ the entry is 12."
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
        "explanation": "$(4 - \\lambda )(3 - \\lambda ) - 2 = \\lambda ^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda -$ $5) = 0$, so the eigenvalues are 2 and 5."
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
        "explanation": "The roots are $2cis(30^\\circ)$, $2cis(150^\\circ)$ and $2cis(270^\\circ)$: $\\sqrt{3} + i$, $-\\sqrt{3} + i$ and $-2i$."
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
        "explanation": "$(x - 2)^2 + y^2 =$ 4[(x $+ 1)^2 + y^2]$ gives $3x^2 + 12x + 3y^2 = 0$, i.e. $(x + 2)^2 + y^2 = 4$."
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
        "explanation": "$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ $\\times$ $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ $=$ $\\begin{pmatrix} 0 & -1 \\\\ -1 & 0 \\end{pmatrix}$, which is the matrix for reflection in $y = -x$."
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
        "explanation": "Equation 3 is 2(eq $2) - (eq$ 1) on the left, so consistency needs $c =$ 2(14) $- 6 = 22$. The coefficient determinant is zero, so for $c = 22$ there are infinitely many solutions."
      }
    ],
    "Physics": [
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
        "explanation": "$s = ½gt^2$: $20 = 5t^2$, so $t^2 = 4$ and $t = 2$ s."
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
        "explanation": "Change in velocity $= 12 + 8 = 20 m/s$ (direction reverses). Impulse $= 0.5 \\times 20 = 10$ N s."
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
        "explanation": "At constant speed the driving force equals the resistance: $F = \\frac{P}{v} = 24 \\frac{000}{20} = 1200$ N."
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
        "explanation": "$a = (5 -$ 3)g/(5 $+$ $3) = 2.5 m/s^2$. For the 3 kg mass: $T - 30 = 3 \\times 2.5$, so $T = 37.5$ N."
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
        "explanation": "Constant speed: mg $\\sin \\theta = \\mu mg \\cos \\theta$, so $\\mu = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$."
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
        "explanation": "Elastic energy $= ½kx^2 =$ ½ $\\times 200 \\times 0.01 = 1$ J. $½mv^2 = 1$ gives $v^2 = 4$, so $v = 2 m/s$."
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
        "explanation": "Vertical speed: $v_y = √(2 \\times 10 \\times$ $45) = 30 m/s$. Horizontal speed stays 10 $m/s$. Speed $= √(100 +$ $900) = 10\\sqrt{10} \\approx 31.6 m/s$."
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
        "explanation": "Energy: $v^2 = 2gL = 20$. At the bottom $T - mg = mv^2/L$, so $T = 5 + 0.5 \\times \\frac{20}{1} = 15$ N $(=$ 3mg)."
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
        "explanation": "The ladder reaches 4 m up the wall $(3-4-5$ triangle). Moments about the foot: wall force $\\times 4 = 200 \\times 1.5$, so the wall force is 75 N. Horizontal balance: friction $= 75$ N."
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
        "explanation": "$R = \\frac{V^2}{P} = \\frac{144}{36} = 4$ Ω."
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
        "explanation": "$I =$ 12/(6 $+$ $3) = \\frac{4}{3}$ A. $P = I^2R = (\\frac{16}{9}) \\times 3 = \\frac{16}{3}$ W."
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
        "explanation": "$V_s = V_p \\times (N_\\frac{s}{N}_p) = 230 \\times \\frac{50}{1000} = 11.5$ V."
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
        "explanation": "$\\sin$ $C = n_\\frac{air}{n}_glass = \\frac{1}{1.5} = \\frac{2}{3}$."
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
        "explanation": "A closed pipe has a node at the closed end and an antinode at the open end: $L = \\lambda /4$, so $\\lambda = 3.4$ m and $f = \\frac{340}{3.4} = 100$ Hz."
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
        "explanation": "τ $= RC = 10^4 \\times 10^{-4} = 1.0$ s. $V = V_0e^{-t/τ} = \\frac{12}{e} \\approx \\frac{12}{2.7} \\approx 4.4$ V."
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
        "explanation": "Two identical cells in parallel give emf 6 V with internal resistance 0.5 Ω. $I =$ 6/(2 $+$ 0.5) $= 2.4$ A."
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
        "explanation": "Flux change per $turn = 0.50 \\times 0.010 =$ $5.0 \\times 10^{-3}$ Wb. $emf = N(\\Delta Φ/\\Delta t) = 200 \\times$ $5.0 \\times 10^{-3}$/0.050 $= 20$ V."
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
        "explanation": "$f' = f \\times$ v/(v $- v_s) = 800 \\times \\frac{340}{320} = 850$ Hz. (755 Hz would be heard if it were moving away.)"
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
        "explanation": "$c = \\frac{Q}{m\\Delta T} =$ 2000/(0.50 $\\times$ 8.0) $= 500$ J $kg^{-1} K^{-1}$."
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
        "explanation": "$v_rms \\propto \\sqrt{T}$. The temperature is multiplied by 4, so the speed is multiplied by $\\sqrt{4} = 2$."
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
        "explanation": "$v_esc = \\sqrt{2GM/R} \\propto \\sqrt{M}$ at fixed $R$. Four times the mass gives twice the speed."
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
        "explanation": "At constant volume $p \\propto T$ (in kelvin). T rises from 300 K to 400 K, so $p =$ $1.0 \\times 10^5$ $\\times \\frac{400}{300} \\approx$ $1.3 \\times 10^5$ Pa."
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
        "explanation": "Melting: 0.20 $\\times$ $3.3 \\times 10^5$ $= 66$ 000 J. Warming: 0.20 $\\times 4200 \\times 20 = 16$ 800 J. Total $= 82$ 800 J."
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
        "explanation": "$800 \\to 400 \\to 200 \\to 100$ is three halvings. 15 $min = 3$ half-lives, so the half-life is 5 min."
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
        "explanation": "For a monatomic gas $\\Delta U = (\\frac{3}{2})nR\\Delta T$ and $W = p\\Delta V = nR\\Delta T = 200$ J, so $\\Delta U = 300$ J. $Q = \\Delta U + W = 500$ J."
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
        "explanation": "Kepler's third law: $T^2 \\propto r^3$, so $T \\propto r^{3/2} = 4^{3/2} = 8$."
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
        "explanation": "$\\frac{kQ}{x^2} =$ 4kQ/(3 $- x)^2$, so $(3 -$ $x) = 2x$ and $x = 1.0$ m."
      }
    ],
    "Chemistry": [
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q82",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "How many protons, neutrons and electrons are there in a $^{31}P^{3-}$ ion? (P has atomic number 15)",
        "options": [
          "15 protons, 16 neutrons, 18 electrons",
          "15 protons, 16 neutrons, 12 electrons",
          "15 protons, 16 neutrons, 15 electrons",
          "15 protons, 13 neutrons, 18 electrons",
          "18 protons, 16 neutrons, 15 electrons"
        ],
        "answer": 0,
        "explanation": "Protons $= 15$. Neutrons $= 31 - 15 = 16$. The $3- charge$ means 3 extra electrons: $15 + 3 = 18$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q83",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "The shape of an ammonia molecule and its approximate H–N–H bond angle are",
        "options": [
          "trigonal planar, $120^\\circ$",
          "trigonal pyramidal, $107^\\circ$",
          "$tetrahedral, 109.5^\\circ$",
          "$bent, 104.5^\\circ$",
          "$linear, 180^\\circ$"
        ],
        "answer": 1,
        "explanation": "Nitrogen has three bonding pairs and one lone pair. The lone pair repels more strongly, squeezing the angle from $109.5^\\circ$ to about $107^\\circ$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q84",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "A sample of copper contains 70% $^{63}Cu$ and 30% $^{65}Cu$. Its relative atomic mass is",
        "options": [
          "$64.4$",
          "$64.0$",
          "$63.0$",
          "$63.4$",
          "$63.6$"
        ],
        "answer": 4,
        "explanation": "$\\frac{63 \\times 70 + 65 \\times 30}{100} = \\frac{4410 + 1950}{100} = 63.6$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q85",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Which of these molecules is non-polar even though it contains polar bonds?",
        "options": [
          "$H_2O$",
          "$NH_3$",
          "$SO_2$",
          "HCl",
          "$CO_2$"
        ],
        "answer": 4,
        "explanation": "$CO_2$ is linear and symmetrical, so the two $C=O$ bond dipoles cancel. $H_2O$, $NH_3$ and $SO_2$ are bent or pyramidal and HCl is diatomic with one dipole."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q86",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Why is the first ionisation energy of aluminium lower than that of magnesium?",
        "options": [
          "Aluminium has a smaller nuclear charge than magnesium",
          "Aluminium has more occupied electron shells than magnesium",
          "Repulsion within the full 3s subshell makes Mg easier to ionise",
          "The 3p electron removed from Al is higher in energy and slightly shielded by the 3s electrons",
          "Aluminium atoms are larger because of extra shielding in the 3s subshell"
        ],
        "answer": 3,
        "explanation": "Al has the configuration $3s^23p^1$. The 3p electron sits in a higher-energy subshell and is partly shielded by the 3s electrons, so it is easier to remove even though Al has more protons than Mg."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q87",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "0.25 mol of calcium chloride is dissolved in water to make 500 $cm^3$ of solution. The concentration of chloride ions is",
        "options": [
          "$0.50 \\text{mol} \\text{dm}^{-3}$",
          "$1.0 \\text{mol} \\text{dm}^{-3}$",
          "$0.25 \\text{mol} \\text{dm}^{-3}$",
          "$2.0 \\text{mol} \\text{dm}^{-3}$",
          "$0.125 \\text{mol} \\text{dm}^{-3}$"
        ],
        "answer": 1,
        "explanation": "$[CaCl_2] = \\frac{0.25}{0.500} = 0.50$ mol $dm^{-3}$. Each formula unit gives two $Cl^-$, so $[Cl^-] = 1.0$ mol $dm^{-3}$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q88",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "25.0 $cm^3$ of 0.100 mol $dm^{-3}$ NaOH is exactly neutralised by 20.0 $cm^3$ of sulfuric acid. The concentration of the acid is",
        "options": [
          "$0.125 \\text{mol} \\text{dm}^{-3}$",
          "$0.0313 \\text{mol} \\text{dm}^{-3}$",
          "$0.250 \\text{mol} \\text{dm}^{-3}$",
          "$0.0800 \\text{mol} \\text{dm}^{-3}$",
          "$0.0625 \\text{mol} \\text{dm}^{-3}$"
        ],
        "answer": 4,
        "explanation": "n(NaOH) $= 0.0250 \\times 0.100 =$ $2.50 \\times 10^{-3}$ mol. $H_2SO_4 + 2NaOH \\to Na_2SO_4 + 2H_2O$, so $n(H_2SO_4) =$ $1.25 \\times 10^{-3}$ mol. $c =$ $1.25 \\times 10^{-3}$/0.0200 $= 0.0625$ mol $dm^{-3}$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q89",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "The shape of the $XeF_4$ molecule is",
        "options": [
          "tetrahedral",
          "$see-saw$",
          "square planar",
          "octahedral",
          "trigonal bipyramidal"
        ],
        "answer": 2,
        "explanation": "Xe has 8 outer electrons; four are used in bonds to $F$, leaving two lone pairs. Six electron pairs give an octahedral arrangement, with the lone pairs opposite each other, so the four $F$ atoms form a square plane."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M5_Q90",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "In the reaction $3MnO_4^{2-} + 4H^+ \\to 2MnO_4^- + MnO_2 + 2H_2O$, the manganese undergoes",
        "options": [
          "oxidation only",
          "reduction only",
          "disproportionation",
          "neutralisation",
          "displacement"
        ],
        "answer": 2,
        "explanation": "Mn is +6 in $MnO_4^{2-}$. It becomes +7 in $MnO_4^-$ (oxidised) and +4 in $MnO_2$ (reduced). The same element is oxidised and reduced, which is disproportionation."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q91",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "Burning a fuel heats 100 g of water by 10 K. $(c = 4.2$ J $g^{-1} K^{-1}.)$ The heat absorbed by the water is",
        "options": [
          "4200 J",
          "420 J",
          "42 000 J",
          "4.2 J",
          "1000 J"
        ],
        "answer": 0,
        "explanation": "$q = mc\\Delta T = 100 \\times 4.2 \\times 10 = 4200$ J."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q92",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "A reaction has $rate = k[A]^2[B]$. The concentration of A is tripled and that of $B$ is doubled. The rate is multiplied by",
        "options": [
          "$18$",
          "$6$",
          "$12$",
          "$36$",
          "$9$"
        ],
        "answer": 0,
        "explanation": "$A^2$ gives $3^2 = 9$ and $B$ gives 2, so the rate is multiplied by $9 \\times 2 = 18$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q93",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Standard enthalpies of combustion: $C(s) = -394$, $H_2(g) = -286$, $CH_4(g) = -890$ kJ $mol^{-1}$. The standard enthalpy of formation of methane is",
        "options": [
          "$+76 \\text{kJ} \\text{mol}^{-1}$",
          "$-1856 \\text{kJ} \\text{mol}^{-1}$",
          "$-890 \\text{kJ} \\text{mol}^{-1}$",
          "$-76 \\text{kJ} \\text{mol}^{-1}$",
          "$-394 \\text{kJ} \\text{mol}^{-1}$"
        ],
        "answer": 3,
        "explanation": "$\\Delta Hf = \\Delta Hc(C) + 2\\Delta Hc(H_2) - \\Delta Hc(CH_4) = -394 - 572 + 890 = -76$ kJ $mol^{-1}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q94",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "At equilibrium $N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)$ has $[N_2] = 0.50$, $[H_2] = 1.0$ and $[NH_3] = 1.0$ mol $dm^{-3}$. The value of $K_c$ is",
        "options": [
          "$0.5 \\text{mol}^2 \\text{dm}^{-6}$",
          "$2 \\text{mol}^2 \\text{dm}^{-6}$",
          "1 (no units)",
          "$0.5 \\text{mol}^{-2} \\text{dm}^6$",
          "$2 \\text{mol}^{-2} \\text{dm}^6$"
        ],
        "answer": 4,
        "explanation": "$K_c = [NH_3]^\\frac{2}{[N_2][H_2]^3} = 1.0^\\frac{2}{0.50 \\times 1.0^3} = 2$. Units: (mol $dm^{-3})^2 \\div (mol dm^{-3})^4 = mol^{-2} dm^6$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q95",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "$2SO_2(g) + O_2(g) \\rightleftharpoons 2SO_3(g)$ has $\\Delta H = -197$ kJ $mol^{-1}$. When the temperature is raised, the equilibrium position and the value of $K_c$ change as follows:",
        "options": [
          "shifts right; $K_c$ increases",
          "shifts left; $K_c$ unchanged",
          "shifts right; $K_c$ unchanged",
          "shifts left; $K_c$ decreases",
          "no shift; $K_c$ unchanged"
        ],
        "answer": 3,
        "explanation": "Raising the temperature favours the endothermic (reverse) direction, so the position moves left. $K_c$ depends on temperature, so its value decreases."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q96",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "Mean bond enthalpies (kJ $mol^{-1})$: H–H 436, Cl–Cl 243, H–Cl 432. $\\Delta H$ for $H_2 + Cl_2 \\to 2HCl$ is",
        "options": [
          "$+185 \\text{kJ} \\text{mol}^{-1}$",
          "$-185 \\text{kJ} \\text{mol}^{-1}$",
          "$-679 \\text{kJ} \\text{mol}^{-1}$",
          "$-864 \\text{kJ} \\text{mol}^{-1}$",
          "$+679 \\text{kJ} \\text{mol}^{-1}$"
        ],
        "answer": 1,
        "explanation": "$\\Delta H = bonds$ broken $- bonds$ $made = (436 +$ $243) - (2 \\times$ $432) = 679 - 864 = -185$ kJ $mol^{-1}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q97",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "1.0 mol $dm^{-3} H_2$ and 1.0 mol $dm^{-3} I_2$ are mixed and reach equilibrium $H_2 + I_2 \\rightleftharpoons 2HI$, with $K_c = 4.0$. The equilibrium concentration of HI is",
        "options": [
          "$1.0 \\text{mol} \\text{dm}^{-3}$",
          "$0.50 \\text{mol} \\text{dm}^{-3}$",
          "$1.5 \\text{mol} \\text{dm}^{-3}$",
          "$2.0 \\text{mol} \\text{dm}^{-3}$",
          "$0.67 \\text{mol} \\text{dm}^{-3}$"
        ],
        "answer": 0,
        "explanation": "Let $x$ mol $dm^{-3}$ of $H_2$ react: [HI] $= 2x$. $(2x)^\\frac{2}{1 - x}^2 = 4$, so 2x/(1 $-$ $x) = 2$ and $x = 0.50$. [HI] $= 2x = 1.0$ mol $dm^{-3}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q98",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "A reaction has $\\Delta H =$ +60 kJ $mol^{-1}$ and $\\Delta S =$ +200 J $K^{-1} mol^{-1}$. It is feasible $(\\Delta G <$ 0)",
        "options": [
          "only above 300 K",
          "only below 300 K",
          "only above 0.3 K",
          "at all temperatures",
          "at no temperature"
        ],
        "answer": 0,
        "explanation": "$\\Delta G = \\Delta H - T\\Delta S < 0$ needs $T > \\Delta \\frac{H}{\\Delta} S = 60 \\frac{000}{200} = 300$ K (convert kJ to J before dividing)."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M5_Q99",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "Initial-rate data for $A + B \\to products$: [A] $= 0.10$, [B] $= 0.10$ mol $dm^{-3}$ gives $2.0 \\times 10^{-3}$ mol $dm^{-3} s^{-1}$; [A] $= 0.20$, [B] $= 0.10$ gives $8.0 \\times 10^{-3}$; [A] $= 0.20$, [B] $= 0.20$ gives $8.0 \\times 10^{-3}$. The rate equation is",
        "options": [
          "$rate = k[A][B]$",
          "$rate = k[A]^2$",
          "$rate = k[A]^2[B]$",
          "$rate = k[A]$",
          "$rate = k[A][B]^2$"
        ],
        "answer": 1,
        "explanation": "Doubling [A] at fixed [B] quadruples the rate, so the order in A is 2. Doubling [B] at fixed [A] does not change the rate, so the order in $B$ is 0."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q100",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "The IUPAC name of $CH_3CH(CH_3)CH_2OH$ is",
        "options": [
          "$butan-2-ol$",
          "$2-methylpropan-1-ol$",
          "$2-methylpropan-2-ol$",
          "$butan-1-ol$",
          "$3-methylpropan-1-ol$"
        ],
        "answer": 1,
        "explanation": "The longest chain containing the carbon bearing OH has three carbons $(propan-1-ol)$, with a methyl group on C2."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q101",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "How many structural isomers has $C_5H_{12}$?",
        "options": [
          "$2$",
          "$4$",
          "$5$",
          "$6$",
          "$3$"
        ],
        "answer": 4,
        "explanation": "Pentane, $2-methylbutane$ and 2,2-dimethylpropane."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q102",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "$Propan-2-ol$ is heated under reflux with acidified potassium dichromate(VI). The organic product is",
        "options": [
          "propanal",
          "propanoic acid",
          "propanone",
          "propene",
          "no reaction"
        ],
        "answer": 2,
        "explanation": "$Propan-2-ol$ is a secondary alcohol, which is oxidised to a ketone (propanone) and no further."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q103",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which conditions favour elimination rather than substitution when bromoethane reacts with a hydroxide?",
        "options": [
          "aqueous NaOH, heated",
          "aqueous NaOH, room temperature",
          "dilute $H_2SO_4$, heated",
          "ethanolic NaOH, heated",
          "water only, room temperature"
        ],
        "answer": 3,
        "explanation": "Ethanolic hydroxide acts as a base, removing $H$ and Br to form ethene. Aqueous hydroxide acts mainly as a nucleophile, giving ethanol."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q104",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Ethanal is converted into ethanol by",
        "options": [
          "acidified $K_2Cr_2O_7$ heated under reflux",
          "$concentrated H_2SO_4 at 170 ^\\circC$",
          "Tollens' reagent",
          "$NaBH_4$ in aqueous or alcoholic solution",
          "KCN followed by dilute acid"
        ],
        "answer": 3,
        "explanation": "$NaBH_4$ supplies hydride ions, which reduce the aldehyde $C=O$ to an alcohol. Dichromate and Tollens' reagent oxidise ethanal (to ethanoic acid), and KCN would give a hydroxynitrile."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q105",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "How many stereoisomers does 2,3-dibromopentane have?",
        "options": [
          "$2$",
          "$3$",
          "$4$",
          "$6$",
          "$8$"
        ],
        "answer": 2,
        "explanation": "C2 and C3 are both chiral centres. The molecule is not symmetrical, so there is no meso form: $2^2 = 4$ stereoisomers."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q106",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "A compound of formula $C_3H_6O$ gives an orange precipitate with 2,4-dinitrophenylhydrazine but no reaction with Tollens' reagent. It is",
        "options": [
          "propanal",
          "$prop-2-en-1-ol$",
          "propanone",
          "methoxyethene",
          "$propan-2-ol$"
        ],
        "answer": 2,
        "explanation": "The orange precipitate shows a carbonyl group. No Tollens' reaction means it is a ketone, not an aldehyde, so it is propanone (propanal would form a silver mirror)."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q107",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "An ester of formula $C_4H_8O_2$ is hydrolysed by hot aqueous NaOH to give sodium propanoate and an alcohol. The ester is",
        "options": [
          "methyl propanoate",
          "ethyl ethanoate",
          "propyl methanoate",
          "methyl ethanoate",
          "ethyl propanoate"
        ],
        "answer": 0,
        "explanation": "Sodium propanoate comes from the acid part $(CH_3CH_2COO^-)$, so the other part is the methyl group, giving $CH_3CH_2COOCH_3 = C_4H_8O_2$ and methanol."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M5_Q108",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "Complete combustion of 0.46 g of a compound containing only C, $H$ and $O$ gives 0.88 g of $CO_2$ and 0.54 g of $H_2O$. Its empirical formula is",
        "options": [
          "$CH_3O$",
          "$C_2H_6O$",
          "$C_2H_4O$",
          "$CH_2O$",
          "$C_3H_8O$"
        ],
        "answer": 1,
        "explanation": "$n(CO_2) = \\frac{0.88}{44} = 0.020$ mol, so $C = 0.24$ g. $n(H_2O) = \\frac{0.54}{18} = 0.030$ mol, so $H = 0.060$ g. $O = 0.46 - 0.24 - 0.06 = 0.16$ $g = 0.010$ mol. Ratio C : $H$ : $O = 0.02$ : 0.06 : 0.01 $= 2$ : 6 : 1."
      }
    ],
    "Biology": [
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q109",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "Which organelle modifies proteins and packages them into vesicles for secretion?",
        "options": [
          "Golgi apparatus",
          "Ribosome",
          "Lysosome",
          "Smooth endoplasmic reticulum",
          "Nucleolus"
        ],
        "answer": 0,
        "explanation": "The Golgi apparatus modifies (for example by adding carbohydrate), sorts and packages proteins into secretory vesicles."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q110",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "Red blood cells are placed in a hypotonic solution. What happens to them?",
        "options": [
          "They shrink because water leaves by osmosis",
          "They stay the same size",
          "They swell because solutes leave the cell",
          "They shrink and then burst",
          "They swell and may burst because water enters by osmosis"
        ],
        "answer": 4,
        "explanation": "The solution has a higher water potential than the cytoplasm, so water moves into the cells by osmosis. Animal cells have no cell wall, so they can lyse."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q111",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A cell appears 45 mm long in a micrograph. Its actual length is 15 μm. The magnification is",
        "options": [
          "$\\times 300$",
          "$\\times 30 000$",
          "$\\times 3000$",
          "$\\times 3$",
          "$\\times 675$"
        ],
        "answer": 2,
        "explanation": "Magnification $= image \\frac{size}{actual}$ $size = 45$ 000 μm $\\div 15$ μm $= 3000$ (convert units first)."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q112",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "An animal cell has $2n = 12$. At metaphase of mitosis the cell contains",
        "options": [
          "12 chromosomes, each of 2 chromatids (24 chromatids)",
          "12 chromosomes and 12 chromatids",
          "24 chromosomes and 24 chromatids",
          "6 chromosomes and 12 chromatids",
          "24 chromosomes and 48 chromatids"
        ],
        "answer": 0,
        "explanation": "DNA has replicated in $S$ phase, so each of the 12 chromosomes consists of two sister chromatids. The chromosome number is counted by centromeres."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q113",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A competitive inhibitor is added to an enzyme-catalysed reaction. Compared with no inhibitor, the effect on $V_max$ and $K_m$ is",
        "options": [
          "$V_max$ decreased and $K_m$ unchanged",
          "$V_max$ unchanged and $K_m$ increased",
          "$V_max$ increased and $K_m$ decreased",
          "$V_max$ unchanged and $K_m$ decreased",
          "$V_max$ decreased and $K_m$ increased"
        ],
        "answer": 1,
        "explanation": "A competitive inhibitor binds the active site, so more substrate is needed to reach half $V_max$ (higher $K_m)$. Enough substrate can still outcompete it, so $V_max$ is unchanged."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q114",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "An organism has $2n = 8$. Ignoring crossing over, the number of genetically different gametes possible by independent assortment is",
        "options": [
          "$16$",
          "$8$",
          "$4$",
          "$64$",
          "$256$"
        ],
        "answer": 0,
        "explanation": "With $n = 4$ pairs of chromosomes, the number of combinations is $2^4 = 16$."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q115",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Why does an inhibitor of the $Na^+/K^+$ ATPase pump in ileal epithelial cells reduce glucose absorption from the gut?",
        "options": [
          "Glucose is actively transported directly by the $Na^+/K^+$ pump",
          "Glucose can no longer diffuse through the cell-surface membrane",
          "Fewer sodium ions enter the cell, so there is less ATP for glucose uptake",
          "The sodium gradient that drives sodium–glucose co-transport is no longer maintained",
          "Sodium ions are needed to convert glucose to glycogen in the cell"
        ],
        "answer": 3,
        "explanation": "The pump keeps intracellular $Na^+$ low. $Na^+$ moving down this gradient through the co-transporter brings glucose in against its gradient. Without the gradient, co-transport stops."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q116",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Cyanide inhibits cytochrome oxidase at the end of the electron transport chain in mitochondria. The immediate consequence is that",
        "options": [
          "oxygen builds up, so more ATP is produced",
          "reduced NAD builds up, the Krebs cycle slows and ATP production by oxidative phosphorylation falls",
          "the Krebs cycle speeds up because NAD is no longer needed",
          "glycolysis stops at once because pyruvate cannot be made",
          "ATP production rises through increased substrate-level phosphorylation in the matrix"
        ],
        "answer": 1,
        "explanation": "Without electron transfer to oxygen, NADH and $FADH_2$ cannot be reoxidised. $NAD^+$ and FAD run short, so the Krebs cycle and link reaction slow, and the proton gradient and ATP synthesis fall."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M5_Q117",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "In a chloroplast in bright light, the concentration of carbon dioxide suddenly falls. In the short term the levels of RuBP and GP change as follows:",
        "options": [
          "RuBP decreases and GP increases",
          "both increase",
          "RuBP increases and GP decreases",
          "both decrease",
          "RuBP stays the same and GP increases"
        ],
        "answer": 2,
        "explanation": "Less $CO_2$ means less RuBP is carbonated to form GP, so GP falls. The light-dependent reaction continues to supply ATP and reduced NADP, so GP's conversion onward and RuBP regeneration continue and RuBP accumulates."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q118",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Easy",
        "question": "The tRNA anticodon that pairs with the mRNA codon $5'-GCA-3'$ is",
        "options": [
          "$3'-CGT-5'$",
          "$3'-GCA-5'$",
          "$3'-UGC-5'$",
          "$3'-CGU-5'$",
          "$5'-CGU-3'$"
        ],
        "answer": 3,
        "explanation": "Pairing is complementary and antiparallel, with $U$ pairing with A: $5'-G-C-A-3'$ pairs with $3'-C-G-U-5'$. tRNA contains $U$, not T."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q119",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "In a population in Hardy–Weinberg equilibrium, 4% of individuals have a recessive condition. The proportion of carriers (heterozygotes) is",
        "options": [
          "$0.16$",
          "$0.64$",
          "$0.36$",
          "$0.08$",
          "$0.32$"
        ],
        "answer": 4,
        "explanation": "$q^2 = 0.04$ so $q = 0.2$ and $p = 0.8$. Heterozygotes $= 2pq = 2 \\times 0.8 \\times 0.2 = 0.32$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q120",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Two AaBb individuals are crossed. The genes are on different chromosomes. The probability that an offspring is aabb is",
        "options": [
          "$\\frac{1}{4}$",
          "$\\frac{1}{8}$",
          "$\\frac{3}{16}$",
          "$\\frac{1}{16}$",
          "$\\frac{9}{16}$"
        ],
        "answer": 3,
        "explanation": "P(aa) $= \\frac{1}{4}$ and P(bb) $= \\frac{1}{4}$. The genes assort independently so P(aabb) $= \\frac{1}{16}$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q121",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A point mutation changes the mRNA codon CAG (glutamine) to UAG. The most likely effect is",
        "options": [
          "a silent mutation with no change to the protein",
          "a premature stop codon and a shortened polypeptide",
          "a different amino acid substituted",
          "a frameshift altering all later amino acids",
          "an extra amino acid inserted"
        ],
        "answer": 1,
        "explanation": "UAG is a stop codon, so translation ends early. This is a nonsense mutation and the polypeptide is truncated."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q122",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A PCR starts with 4 double-stranded DNA template molecules. Assuming 100% efficiency, how many double-stranded copies exist after 6 cycles?",
        "options": [
          "$24$",
          "$256$",
          "$64$",
          "$128$",
          "$512$"
        ],
        "answer": 1,
        "explanation": "Each cycle doubles the number: $4 \\times 2^6 = 256$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q123",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A mutation in the operator region of the lac operon prevents the repressor from binding. As a result, $\\beta -galactosidase$ is",
        "options": [
          "never produced",
          "produced only when lactose is present",
          "produced continuously, even when lactose is absent",
          "produced only when glucose is present",
          "produced only when the repressor is active"
        ],
        "answer": 2,
        "explanation": "With no repressor binding, RNA polymerase can always transcribe the structural genes, so the enzyme is made constitutively whether or not lactose is present."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q124",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "Red-green colour blindness is X-linked recessive. A colour-blind man and a woman who is a carrier have a daughter. The probability that the daughter is colour-blind is",
        "options": [
          "$\\frac{1}{4}$",
          "$0$",
          "$1$",
          "$\\frac{1}{2}$",
          "$\\frac{3}{4}$"
        ],
        "answer": 3,
        "explanation": "Father $X^bY$, mother $X^BX^b$. Daughters receive $X^b$ from father and either $X^B$ or $X^b$ from mother with equal probability, so half are $X^bX^b$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q125",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A linear 8 kb DNA molecule has EcoRI sites at 2 kb and 5 kb from one end and a BamHI site at 3.5 kb from that end. Digestion with both enzymes gives fragments of",
        "options": [
          "2, 3 and 3 kb",
          "3.5, 1.5 and 3 kb",
          "2, 1.5 and 4.5 kb",
          "2, 3.5 and 2.5 kb",
          "2, 1.5, 1.5 and 3 kb"
        ],
        "answer": 4,
        "explanation": "Cuts at 2, 3.5 and 5 kb give fragments 0–2 (2 kb), 2–3.5 (1.5 kb), 3.5–5 (1.5 kb) and 5–8 (3 kb)."
      },
      {
        "type_tag": "BIO_GENETICS_M_M5_Q126",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A test cross $AaBb \\times aabb$ gives 42 AB, 8 Ab, 8 aB and 42 ab offspring. The recombination frequency is",
        "options": [
          "16%",
          "8%",
          "84%",
          "42%",
          "50%"
        ],
        "answer": 0,
        "explanation": "The recombinants are the less common classes Ab and aB: $\\frac{8 + 8}{100} = 16%$. The genes are linked."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q127",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which hormone lowers blood glucose concentration, and where is it secreted?",
        "options": [
          "Glucagon, secreted by $\\alpha$ cells of the pancreas",
          "Insulin, secreted by $\\alpha$ cells of the pancreas",
          "Adrenaline, secreted by the adrenal medulla",
          "Glucagon, secreted by $\\beta$ cells of the pancreas",
          "Insulin, secreted by $\\beta$ cells of the pancreas"
        ],
        "answer": 4,
        "explanation": "Insulin from the $\\beta$ cells of the islets of Langerhans promotes glucose uptake and glycogen formation, lowering blood glucose."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q128",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "Myelination speeds up the conduction of nerve impulses because",
        "options": [
          "it increases the size of each action potential",
          "action potentials jump between nodes of Ranvier (saltatory conduction)",
          "it opens more sodium channels along the axon membrane",
          "it shortens the refractory period of the axon",
          "it increases the resting membrane potential"
        ],
        "answer": 1,
        "explanation": "The myelin sheath insulates the axon, so depolarisation occurs only at the gaps (nodes of Ranvier) and the impulse jumps between them."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q129",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "A person's stroke volume is 70 $cm^3$ and heart rate is 72 beats per minute. The cardiac output is approximately",
        "options": [
          "$0.50 \\text{dm}^3 \\text{min}^{-1}$",
          "$50 \\text{dm}^3 \\text{min}^{-1}$",
          "$5.0 \\text{dm}^3 \\text{min}^{-1}$",
          "$1.0 \\text{dm}^3 \\text{min}^{-1}$",
          "$10 \\text{dm}^3 \\text{min}^{-1}$"
        ],
        "answer": 2,
        "explanation": "Cardiac output $= stroke$ volume $\\times heart$ $rate = 70 \\times 72 = 5040 cm^3 min^{-1} \\approx 5.0 dm^3 min^{-1}$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q130",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "In a mark–release–recapture study, 40 animals are marked and released. A second sample of 50 animals includes 10 marked animals. The estimated population size is",
        "options": [
          "$100$",
          "$400$",
          "$8$",
          "$200$",
          "$50$"
        ],
        "answer": 3,
        "explanation": "$N = (marked$ in first sample $\\times total$ in second sample)/(marked in second sample) $= \\frac{40 \\times 50}{10} = 200$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q131",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "Producers in a food chain fix 15 000 kJ $m^{-2} year^{-1}$ and primary consumers incorporate 1800 kJ $m^{-2} year^{-1}$. The efficiency of energy transfer is",
        "options": [
          "12%",
          "8.3%",
          "88%",
          "1.2%",
          "83%"
        ],
        "answer": 0,
        "explanation": "Efficiency $= \\frac{1800}{15}$ $000 \\times 100 = 12%$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q132",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "The secondary immune response is faster and stronger than the primary response mainly because",
        "options": [
          "antibodies from the first infection are still at high concentration",
          "memory cells rapidly divide and differentiate into antibody-secreting plasma cells",
          "phagocytes remember the pathogen's antigens",
          "the pathogen can no longer mutate",
          "T cells make antibodies directly"
        ],
        "answer": 1,
        "explanation": "Memory $B$ and T cells formed in the primary response persist and are quickly stimulated on re-exposure, giving a rapid, larger clonal expansion."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q133",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "A population follows logistic growth, $\\frac{dN}{\\}, dt =$ $rN(1 - N/K)$, with $K = 800$. The population growth rate is greatest when N is",
        "options": [
          "$800$",
          "$200$",
          "$0$",
          "$600$",
          "$400$"
        ],
        "answer": 4,
        "explanation": "$\\frac{dN}{\\}, dt = rN - rN^2/K$ is a downward parabola in N with maximum at $N = \\frac{K}{2} = 400$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q134",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "A sample contains three species with 6, 3 and 1 individuals. Using Simpson's index $D =$ $N\\frac{N - 1}{\\Sigma} n(n -$ 1), the value of $D$ is",
        "options": [
          "$2.5$",
          "$0.4$",
          "$1.5$",
          "$3.6$",
          "$0.54$"
        ],
        "answer": 0,
        "explanation": "$N = 10$ so $N(N -$ $1) = 90$. $\\Sigma n(n -$ $1) = 6 \\times 5 + 3 \\times 2 + 1 \\times 0 = 36$. $D = \\frac{90}{36} = 2.5$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M5_Q135",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "A cross is expected to give a 3 : 1 ratio. The offspring are 160 round and 40 wrinkled. Critical value of $\\chi ^2$ at $p = 0.05$ with 1 degree of freedom is 3.84. The correct calculation and conclusion are",
        "options": [
          "$\\chi ^2 = 2.67$; significant difference from 3 : 1",
          "$\\chi ^2 = 5.33$; significant difference from 3 : 1",
          "$\\chi ^2 = 2.67$; no significant difference from 3 : 1",
          "$\\chi ^2 = 0.67$; no significant difference from 3 : 1",
          "$\\chi ^2 = 1.33$; no significant difference from 3 : 1"
        ],
        "answer": 2,
        "explanation": "Expected: 150 round and 50 wrinkled. $\\chi ^2 = (160 - 150)^\\frac{2}{150} + (40 - 50)^\\frac{2}{50} = 0.67 + 2.00 = 2.67$. This is below 3.84, so the difference is not significant."
      }
    ]
  },
  "full_mock_6": {
    "Mathematics 1": [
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
        "explanation": "$4^x = 2^{2x} = 2^5$, so $2x = 5$ and $x = \\frac{5}{2}$."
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
        "explanation": "Roots $\\alpha$ and $\\alpha + 3$ sum to 7, so $\\alpha = 2$ and the roots are 2 and 5. $k = 2 \\times 5 = 10$."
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
        "explanation": "$2x - 3 = x + 3$ gives $x = 6$. $2x - 3 = -(x +$ 3) gives $x = 0$. Both satisfy the equation, so the sum is 6."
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
        "explanation": "$S_8 = 3(2^8 -$ 1)/(2 $-$ $1) = 3 \\times 255 = 765$."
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
        "explanation": "$p(1) = 0$ gives $a + b = 2$. $p(-3) = 0$ gives $-27 + 9a - 3b - 3 = 0$, so $3a - b = 10$. Adding: $4a = 12$, so $a = 3$ and $b = -1$. $ab = -3$."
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
        "explanation": "$x^2 = x + 6$, so $(x -$ $3)(x +$ $2) = 0$. The logarithm of a negative number is undefined, so $x = -2$ is rejected."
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
        "explanation": "Sum of all $= 5050$. Multiples of 3: $3 + 6 +$ … $+ 99 =$ $3(1 +$ … $+$ $33) = 3 \\times 561 = 1683$. Difference $= 3367$."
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
        "explanation": "$(x + y)^2 = 16$ gives $2xy = 6$, so $xy = 3$. $x^3 + y^3 = (x + y)^3 -$ 3xy(x $+$ $y) = 64 - 36 = 28$."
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
        "explanation": "Need $k^2 - 36 > 0$, so $|k| > 6$. The integers are $\\pm 7$, $\\pm 8$, $\\pm 9$, $\\pm 10$: 8 values."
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
        "explanation": "$150 \\frac{\\times \\pi}{180} = \\frac{5\\pi}{6}$."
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
        "explanation": "$c^2 = 25 + 49 -$ 2(5)(7)cos $60^\\circ = 74 - 35 = 39$."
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
        "explanation": "The solutions are $x = \\frac{3\\pi}{4}$ and $\\frac{7\\pi}{4}$. Their sum is $\\frac{10\\pi}{4} = \\frac{5\\pi}{2}$."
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
        "explanation": "$r^2 = (2 + 1)^2 + (6 - 2)^2 = 9 + 16 = 25$."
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
        "explanation": "$2x - 3y = 6$ has gradient $\\frac{2}{3}$, so the perpendicular has gradient $-\\frac{3}{2}$: $y - 2 = -(\\frac{3}{2})(x -$ 1), which gives $3x + 2y = 7$."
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
        "explanation": "$Area = ½|1(2 -$ $6) +$ $5(6 -$ $1) +$ $3(1 - 2)| = ½|-4 + 25 - 3| = 9$."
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
        "explanation": "$\\cos$ $A = \\frac{4}{5}$ and $\\sin B = \\frac{12}{13}$. cos(A $+$ $B) = (\\frac{4}{5})(\\frac{5}{13}) - (\\frac{3}{5})(\\frac{12}{13}) = \\frac{20 - 36}{65} = -\\frac{16}{65}$."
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
        "explanation": "The second circle has centre (3, 4) and radius $√(25 -$ k). The centres are 5 apart. External contact: $2 + √(25 -$ $k) = 5$, so $√(25 -$ $k) = 3$ and $k = 16$."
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
        "explanation": "Sine rule: $b =$ a $\\sin \\frac{B}{\\sin}$ $A = 6\\frac{\\sqrt{2}/2}{1/2} = 6\\sqrt{2}$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = 2x^{-\\frac{1}{2}} - 2x = \\frac{2}{\\sqrt{x}} - 2x$. At $x = 4$: $1 - 8 = -7$."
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
        "explanation": "$[2x^3 - 2x^2 +$ x] from 1 to $2 = (16 - 8 +$ $2) - (2 - 2 +$ $1) = 10 - 1 = 9$."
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
        "explanation": "$y(2) = 2$ and y′(2) $= 9$. Tangent: $y - 2 =$ $9(x -$ 2). Put $y = 0$: $x = 2 - \\frac{2}{9} = \\frac{16}{9}$."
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
        "explanation": "$y' = 12 - 3x^2 = 0$ gives $x = \\pm 2$. y″ $= -6x < 0$ at $x = 2$, so it is a maximum: $y = 24 - 8 = 16$."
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
        "explanation": "They meet at $x = 0$ and 1. $Area =$ $\\int _0^1 (x - x^2) \\, dx$ $= \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$."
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
        "explanation": "P(RR) $= (\\frac{4}{10})(\\frac{3}{9}) = \\frac{12}{90}$. P(BB) $= (\\frac{6}{10})(\\frac{5}{9}) = \\frac{30}{90}$. Total $= \\frac{42}{90} = \\frac{7}{15}$."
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
        "explanation": "$V = (\\frac{4}{3})\\pi r^3$ so $\\frac{dV}{\\}, dt = 4\\pi r^2 (\\frac{dr}{\\}, dt)$. $100\\pi = 4\\pi (25)(\\frac{dr}{\\}, dt)$, so $\\frac{dr}{\\}, dt = 1 cm/s$."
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
        "explanation": "$\\frac{x - 1}{\\sqrt{x}} = x^{1/2} - x^{-\\frac{1}{2}}$. The integral is $[(\\frac{2}{3})x^{3/2} - 2x^{1/2}]$ from 1 to $4 = (\\frac{16}{3} -$ $4) - (\\frac{2}{3} -$ $2) = \\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}$."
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
        "explanation": "Let $P(A) =$ a and $P(B) = b$. $a(1 -$ $b) = 0.2$ and $a + b - ab = 0.7$. Subtracting: $b = 0.5$. Then 0.5a $= 0.2$ so $a = 0.4$. Check: 0.4 $+ 0.5 - 0.2 = 0.7$."
      }
    ],
    "Mathematics 2": [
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
        "explanation": "By the chain rule $\\frac{d}{\\}, dx e^{x^2} = 2x e^{x^2}$. At $x = 1$: $2e$."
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
        "explanation": "$\\sin^2x = \\frac{1 - \\cos 2x}{2}$. The integral is $[\\frac{x}{2} - \\sin \\frac{2x}{4}]$ from 0 to $\\pi = \\pi /2$."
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
        "explanation": "Let $u = x^2$: the integral is $½[e^{x^2}]$ from 0 to $1 = \\frac{e - 1}{2}$."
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
        "explanation": "Gradient $= \\frac{1}{e}$ and $y(e) = 1$. Tangent: $y - 1 = \\frac{x - e}{e}$. At $x = 0$: $y = 1 - 1 = 0$."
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
        "explanation": "$\\, \\frac{dy}{\\}, dx = (\\cos t)/(-2 \\sin$ t). At $t = \\pi /3$: $\\frac{1/2}{-\\sqrt{3}} = -\\frac{1}{2\\sqrt{3}} = -\\sqrt{3}/6$."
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
        "explanation": "By parts: $\\int x \\ln x \\, dx$ $= (\\frac{x^2}{2}) \\ln x - \\frac{x^2}{4}$. From 1 to $e$: $(\\frac{e^2}{2} - \\frac{e^2}{4}) - (0 - \\frac{1}{4}) = \\frac{e^2}{4} + \\frac{1}{4}$."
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
        "explanation": "$e^x = 1 + x + \\frac{x^2}{2} +$ … and $\\sin x = x - \\frac{x^3}{6} +$ …. The $x^3$ terms: $1 \\cdot (-\\frac{1}{6}) + (\\frac{x^2}{2})(x) = -\\frac{1}{6} + \\frac{1}{2} = \\frac{1}{3}$."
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
        "explanation": "$V =$ π$\\int x^2 \\, dy$ $=$ π$\\int _0^4 y \\, dy$ $= \\pi [\\frac{y^2}{2}] = 8\\pi$."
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
        "explanation": "Separate: $e^y \\, dy = e^x \\, dx$, so $e^y = e^x + C$. At $x = 0$: $2 = 1 + C$ so $C = 1$. At $x = 1$: $e^y = e + 1$, so $y =$ $\\ln(e +$ 1)."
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
        "explanation": "$a - b = (2$, 2, 2), with magnitude $\\sqrt{12} = 2\\sqrt{3}$."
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
        "explanation": "Average the coordinates: $(\\frac{2 + 6}{2}$, $\\frac{4 + 0}{2}$, $\\frac{-2 + 4}{2}) = (4$, 2, 1)."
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
        "explanation": "$z = 2 - t = 0$ gives $t = 2$. The point is $(1 + 4$, $0 + 4$, $0) = (5$, 4, 0)."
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
        "explanation": "Distance $= 14/√(4 + 9 +$ $36) = \\frac{14}{7} = 2$."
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
        "explanation": "Scalar projection $= a \\cdot b/|b| = \\frac{3 + 8 + 0}{3} = \\frac{11}{3}$."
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
        "explanation": "$(1 \\cdot 2 - (-1) \\cdot 3$, $(-1) \\cdot 1 - 2 \\cdot 2$, $2 \\cdot 3 - 1 \\cdot 1) = (5$, $-5$, 5)."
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
        "explanation": "The direction is the cross product of the normals: (1, 1, $1) \\times (1$, $-1$, $2) = (1 \\cdot 2 - 1 \\cdot (-1)$, $1 \\cdot 1 - 1 \\cdot 2$, $1 \\cdot (-1) - 1 \\cdot 1) = (3$, $-1$, $-2)$."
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
        "explanation": "$b \\times c = (1$, 4, $-2)$. $a \\cdot (b \\times$ $c) = 1 + 8 + 0 = 9$. Volume $= |9|/6 = \\frac{3}{2}$."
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
        "explanation": "For a point $F = (1 + t$, $2 + t$, $3 +$ t), $PF = (t - 2$, $t + 2$, $t +$ 2). $PF \\cdot (1$, 1, $1) = 3t + 2 = 0$ gives $t = -\\frac{2}{3}$, so $PF = (-\\frac{8}{3}$, $\\frac{4}{3}$, $\\frac{4}{3})$, with magnitude $\\sqrt{96}/3 = 4\\sqrt{6}/3$."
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
        "explanation": "$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i$."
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
        "explanation": "$det = 2 - 1 = 1$. The inverse is $\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$."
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
        "explanation": "$2(3 \\cdot 1 - 2 \\cdot 1) - (-1)(1 \\cdot 1 - 2 \\cdot 0) + 0 = 2 + 1 = 3$."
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
        "explanation": "$-1 - i$ lies in the third quadrant with reference angle $\\pi /4$, so the principal argument is $-(\\pi - \\pi /4) = -\\frac{3\\pi}{4}$."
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
        "explanation": "De Moivre: $z^3 =$ 8(cos $\\pi /2 + i \\frac{\\sin \\pi}{2}) = 8i$."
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
        "explanation": "Expand along the first row: $2 \\times (3 \\cdot (-3) - 4 \\cdot 4) = 2 \\times (-25) = -50$."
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
        "explanation": "$(3 - \\lambda )^2 - 1 = 0$ gives $\\lambda = 2$ or 4. For $\\lambda = 2$: $x + y = 0$, so an eigenvector is (1, $-1)$."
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
        "explanation": "$2x + y = 4$ and $x + y = 3$. Subtract: $x = 1$, so $y = 2$."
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
        "explanation": "$4(\\frac{1}{8}) - 3(\\frac{1}{2}) = \\frac{1}{2} - \\frac{3}{2} = -1$. (Check: $\\theta = 60^\\circ$, $3\\theta = 180^\\circ.)$"
      }
    ],
    "Physics": [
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
        "explanation": "$s = ut + ½at^2 = 5 \\times 6 +$ ½ $\\times 2 \\times 36 = 30 + 36 = 66$ m."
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
        "explanation": "$W = Fs \\cos \\theta = 50 \\times 4 \\times \\cos 60^\\circ = 100$ J."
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
        "explanation": "Friction provides the centripetal force: $\\mu mg = \\frac{mv^2}{r}$, so $\\mu = v^\\frac{2}{rg} =$ 100/(50 $\\times$ $10) = 0.2$."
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
        "explanation": "Momentum: $v = 0.020 \\times \\frac{300}{2.0} = 3.0 m/s$. Energy: $h = \\frac{v^2}{2g} = \\frac{9}{20} = 0.45$ m."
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
        "explanation": "$P = Fv = mgv = 500 \\times 10 \\times 2 = 10$ 000 W."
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
        "explanation": "Vertical speed $= 20 \\sin 30^\\circ = 10 m/s$. Time of flight $= 2 \\times \\frac{10}{10} = 2$ s."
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
        "explanation": "Friction $= 0.2 \\times 20 = 4$ N. Net force $= 30 - 4 = 26$ N on a total mass of 5 kg, so $a = 5.2 m/s^2$."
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
        "explanation": "Common speed $= \\frac{6}{3} = 2 m/s$. KE before $= 18$ J; after $=$ ½ $\\times 3 \\times 4 = 6$ J. $Loss = 12$ J."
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
        "explanation": "Vertical balance: T $\\cos 60^\\circ = mg$, so $T = \\frac{5}{0.5} = 10$ N."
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
        "explanation": "$I = \\frac{V}{R} = \\frac{20}{10} = 2$ A."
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
        "explanation": "$R = \\rho \\frac{L}{A} =$ ($1.0 \\times 10^{-6}$ $\\times$ 2.0)/($0.50 \\times 10^{-6}$) $= 4$ Ω."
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
        "explanation": "$I_rms = I_\\frac{0}{\\sqrt{2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$ $A \\approx 2.8$ A."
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
        "explanation": "$\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{60} = \\frac{2}{60}$, so $v = 30$ cm. $m = \\frac{v}{u} = \\frac{30}{60} = \\frac{1}{2}$ (real, inverted image)."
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
        "explanation": "$v = \\sqrt{T/\\mu } = \\sqrt{100/0.010} = \\sqrt{10}^4 = 100 m/s$."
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
        "explanation": "Series capacitance $= (6 \\times$ 3)/(6 $+$ $3) = 2$ μF. $Q = 2 \\times 12 = 24$ μC on each. $V = \\frac{Q}{C} = \\frac{24}{3} = 8$ V."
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
        "explanation": "6 Ω $\\parallel 3$ Ω $= 2$ Ω. Total $R = 6$ Ω, so $I = 2$ A. $P = I^2R = 4 \\times 4 = 16$ W."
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
        "explanation": "$d = \\frac{1}{300}$ $mm = 3.33$ μm. $n < \\frac{d}{\\lambda} = \\frac{3.33}{0.6} = 5.56$, so orders 1 to 5 are visible."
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
        "explanation": "$\\sin$ $C = n_\\frac{cladding}{n}_core = \\frac{1.4}{1.5} = \\frac{14}{15}$."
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
        "explanation": "Efficiency $= useful \\frac{output}{input} = \\frac{150}{500} = 30%$."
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
        "explanation": "$p = \\frac{nRT}{V} =$ (0.50 $\\times 8.3 \\times 400)/0.010 =$ $1.66 \\times 10^5$ Pa."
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
        "explanation": "Its orbital radius is 4R. $v \\propto \\frac{1}{\\sqrt{r}}$, so $v = v_\\frac{0}{\\sqrt{4}} = v_\\frac{0}{2}$."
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
        "explanation": "$F = kq_1q_\\frac{2}{r^2} =$ $9 \\times 10^9$ $\\times$ $2 \\times 10^{-6}$ $\\times$ $3 \\times 10^{-6}$/0.09 $= \\frac{0.054}{0.09} = 0.6$ N."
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
        "explanation": "0.20(80 $-$ $T) =$ 0.30(T $-$ 20), so $16 -$ 0.2T $=$ 0.3T $- 6$ and $T = \\frac{22}{0.5} = 44 ^\\circC$."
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
        "explanation": "6 hours is 3 half-lives: $1600 \\to 800 \\to 400 \\to 200$ Bq."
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
        "explanation": "Photon energy $= \\frac{1240}{400} = 3.1$ eV. $E_k(max) = 3.1 - 2.0 = 1.1$ eV."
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
        "explanation": "Escape energy $= \\frac{GMm}{R} = mgR$ (since $GM = gR^2) = 100 \\times 10 \\times$ $6.4 \\times 10^6$ $=$ $6.4 \\times 10^9$ J."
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
        "explanation": "$\\Delta U = kQq(\\frac{1}{r}_2 - \\frac{1}{r}_1) =$ $9 \\times 10^9$ $\\times$ $6 \\times 10^{-6}$ $\\times$ $3 \\times 10^{-6}$ $\\times (1 -$ 0.5) $= 0.162 \\times 0.5 = 0.081$ J."
      }
    ],
    "Chemistry": [
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q82",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "The relative formula mass of $Ca(OH)_2$ is $(A_r$: $Ca = 40$, $O = 16$, $H =$ 1)",
        "options": [
          "$57$",
          "$58$",
          "$41$",
          "$74$",
          "$75$"
        ],
        "answer": 3,
        "explanation": "$40 +$ $2(16 +$ $1) = 40 + 34 = 74$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q83",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Easy",
        "question": "Which substance conducts electricity when molten but not when solid?",
        "options": [
          "copper",
          "diamond",
          "iodine",
          "silicon dioxide",
          "sodium chloride"
        ],
        "answer": 4,
        "explanation": "Molten NaCl has mobile ions. In the solid the ions are fixed in the lattice. Copper conducts in both states; the others do not conduct in either."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q84",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "What mass of sodium carbonate $(M_r =$ 106) is 0.20 mol?",
        "options": [
          "21.2 g",
          "10.6 g",
          "106 g",
          "2.12 g",
          "53 g"
        ],
        "answer": 0,
        "explanation": "$Mass = moles \\times M_r = 0.20 \\times 106 = 21.2$ g."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q85",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "The percentage by mass of nitrogen in ammonium nitrate, $NH_4NO_3$, is $(A_r$: $N = 14$, $H = 1$, $O =$ 16)",
        "options": [
          "17.5%",
          "35%",
          "28%",
          "70%",
          "14%"
        ],
        "answer": 1,
        "explanation": "$M_r = 28 + 4 + 48 = 80$. Nitrogen is $\\frac{28}{80} = 35%$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q86",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Which hydrogen halide has the highest boiling point?",
        "options": [
          "HCl",
          "HBr",
          "HI",
          "HF",
          "They are all the same"
        ],
        "answer": 3,
        "explanation": "HF forms hydrogen bonds between molecules, which are stronger than the van der Waals forces in HCl, HBr and HI."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q87",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Medium",
        "question": "Which species has bond angles of $120^\\circ$?",
        "options": [
          "$NH_3$",
          "$BF_3$",
          "$H_2O$",
          "$CH_4$",
          "$NH_4^+$"
        ],
        "answer": 1,
        "explanation": "$BF_3$ has three bonding pairs and no lone pairs, so it is trigonal planar with $120^\\circ$ angles. $NH_3$ and $H_2O$ are about $107^\\circ$ and $104.5^\\circ$; $CH_4$ and $NH_4^+$ are $109.5^\\circ$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q88",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "5.0 g of calcium carbonate $(M_r =$ 100) is heated strongly and 2.0 g of calcium oxide $(M_r =$ 56) is obtained. The percentage yield is",
        "options": [
          "40%",
          "56%",
          "29%",
          "71%",
          "87%"
        ],
        "answer": 3,
        "explanation": "$n(CaCO_3) = 0.050$ mol, so the theoretical mass of $CaO = 0.050 \\times 56 = 2.8$ g. Yield $= \\frac{2.0}{2.8} \\times 100 = 71%$."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q89",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "20.0 $cm^3$ of 0.020 mol $dm^{-3}$ potassium manganate(VII) oxidises iron(II) ions in acid $(MnO_4^- + 5Fe^{2+} + 8H^+ \\to Mn^{2+} + 5Fe^{3+} + 4H_2O)$. The amount of $Fe^{2+}$ oxidised is",
        "options": [
          "$4.0 \\times 10^{-4} \\text{mol}$",
          "$8.0 \\times 10^{-4} \\text{mol}$",
          "$2.0 \\times 10^{-3} \\text{mol}$",
          "$2.0 \\times 10^{-2} \\text{mol}$",
          "$1.0 \\times 10^{-3} \\text{mol}$"
        ],
        "answer": 2,
        "explanation": "$n(MnO_4^-) = 0.0200 \\times 0.020 =$ $4.0 \\times 10^{-4}$ mol. The ratio 1 : 5 gives $n(Fe^{2+}) =$ $2.0 \\times 10^{-3}$ mol."
      },
      {
        "type_tag": "CHEM_ATOMIC_BON_M6_Q90",
        "module": "Chemistry",
        "topic": "Atomic & Bonding",
        "difficulty": "Hard",
        "question": "Which of these ions has the largest ionic radius?",
        "options": [
          "$F^-$",
          "$Na^+$",
          "$O^{2-}$",
          "$Mg^{2+}$",
          "$Al^{3+}$"
        ],
        "answer": 2,
        "explanation": "All five ions have 10 electrons (isoelectronic). The one with the fewest protons $(O^{2-}$, 8) holds its electrons least tightly, so it is the largest."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q91",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Easy",
        "question": "A catalyst increases the rate of a reaction by",
        "options": [
          "providing an alternative pathway with a lower activation energy",
          "increasing the activation energy",
          "making the reaction more exothermic",
          "increasing the average energy of the particles",
          "increasing the equilibrium yield"
        ],
        "answer": 0,
        "explanation": "A catalyst lowers the activation energy, so a greater proportion of collisions are successful. It does not change $\\Delta H$ or the position of equilibrium."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q92",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "50.0 $cm^3$ of 1.00 mol $dm^{-3}$ HCl is mixed with 50.0 $cm^3$ of 1.00 mol $dm^{-3}$ NaOH and the temperature rises by 6.5 K. $(c = 4.2$ J $g^{-1} K^{-1}$; density 1.00 g $cm^{-3}.)$ The enthalpy of neutralisation is",
        "options": [
          "$-2.73 \\text{kJ} \\text{mol}^{-1}$",
          "$-54.6 \\text{kJ} \\text{mol}^{-1}$",
          "$+54.6 \\text{kJ} \\text{mol}^{-1}$",
          "$-27.3 \\text{kJ} \\text{mol}^{-1}$",
          "$-109 \\text{kJ} \\text{mol}^{-1}$"
        ],
        "answer": 1,
        "explanation": "$q = 100 \\times 4.2 \\times 6.5 = 2730$ J. n(water formed) $= 0.0500$ mol. $\\Delta H = -\\frac{2730}{0.0500} = -54$ 600 J $mol^{-1} = -54.6$ kJ $mol^{-1}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q93",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "$\\Delta H$ for $C(s) + O_2(g) \\to CO_2(g)$ is $-394$ kJ $mol^{-1}$ and for CO(g) $+ ½O_2(g) \\to CO_2(g)$ is $-283$ kJ $mol^{-1}$. $\\Delta H$ for $C(s) + ½O_2(g) \\to$ CO(g) is",
        "options": [
          "$+111 \\text{kJ} \\text{mol}^{-1}$",
          "$-677 \\text{kJ} \\text{mol}^{-1}$",
          "$+677 \\text{kJ} \\text{mol}^{-1}$",
          "$-111 \\text{kJ} \\text{mol}^{-1}$",
          "$-394 \\text{kJ} \\text{mol}^{-1}$"
        ],
        "answer": 3,
        "explanation": "By Hess's law $\\Delta H = (-394) - (-283) = -111$ kJ $mol^{-1}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q94",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "At equilibrium $2NO_2(g) \\rightleftharpoons N_2O_4(g)$ has $[NO_2] = 0.20$ and $[N_2O_4] = 0.40$ mol $dm^{-3}$. $K_c$ is",
        "options": [
          "$10 \\text{mol}^{-1} \\text{dm}^3$",
          "$10 \\text{mol} \\text{dm}^{-3}$",
          "$2 \\text{mol}^{-1} \\text{dm}^3$",
          "$0.10 \\text{mol}^{-1} \\text{dm}^3$",
          "$0.5 \\text{mol}^{-1} \\text{dm}^3$"
        ],
        "answer": 0,
        "explanation": "$K_c = [N_2O_4]/[NO_2]^2 = \\frac{0.40}{0.040} = 10$. Units: mol $dm^{-3} \\div (mol dm^{-3})^2 = mol^{-1} dm^3$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q95",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "A reaction rate doubles for every 10 K rise in temperature. The temperature is raised from 298 K to 328 K. The rate increases by a factor of",
        "options": [
          "$3$",
          "$6$",
          "$8$",
          "$4$",
          "$16$"
        ],
        "answer": 2,
        "explanation": "30 K is three 10 K steps, so the rate doubles three times: $2^3 = 8$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q96",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Medium",
        "question": "The pH of 0.0050 mol $dm^{-3} Ba(OH)_2(aq)$ at 298 K $(K_w =$ $1.0 \\times 10^{-14}$) is",
        "options": [
          "$11.7$",
          "$2$",
          "$11$",
          "$12$",
          "$2.3$"
        ],
        "answer": 3,
        "explanation": "$[OH^-] = 2 \\times 0.0050 = 0.010$ mol $dm^{-3}$, so $pOH = 2$ and $pH = 14 - 2 = 12$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q97",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "A first-order reaction has rate constant 0.0693 $min^{-1}$. (ln $2 =$ 0.693.) The fraction of reactant remaining after 30 min is",
        "options": [
          "$\\frac{1}{3}$",
          "$\\frac{1}{4}$",
          "$\\frac{1}{8}$",
          "$\\frac{1}{6}$",
          "$\\frac{1}{9}$"
        ],
        "answer": 2,
        "explanation": "t½ $= \\ln \\frac{2}{k} = \\frac{0.693}{0.0693} = 10$ min. 30 min is 3 half-lives, so $(\\frac{1}{2})^3 = \\frac{1}{8}$."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q98",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "At equilibrium $PCl_5(g) \\rightleftharpoons PCl_3(g) + Cl_2(g)$ has partial pressures $PCl_5 = 0.40$ atm, $PCl_3 = 0.20$ atm and $Cl_2 = 0.20$ atm. $K_p$ is",
        "options": [
          "$10 \\text{atm}^{-1}$",
          "0.40 atm",
          "$0.10 \\text{atm}^{-1}$",
          "0.20 atm",
          "0.10 atm"
        ],
        "answer": 4,
        "explanation": "$K_p = \\frac{p_PCl_3 \\times p_Cl_2}{p}_PCl_5 =$ (0.20 $\\times 0.20)/0.40 = 0.10$ atm."
      },
      {
        "type_tag": "CHEM_ENERGETICS_M6_Q99",
        "module": "Chemistry",
        "topic": "Energetics & Kinetics",
        "difficulty": "Hard",
        "question": "A plot of $\\ln k$ against $\\frac{1}{T}$ for a reaction is a straight line of gradient $-6000$ K. $(R = 8.3$ J $K^{-1} mol^{-1}.)$ The activation energy is approximately",
        "options": [
          "$6.0 \\text{kJ} \\text{mol}^{-1}$",
          "$50 \\text{kJ} \\text{mol}^{-1}$",
          "$720 \\text{kJ} \\text{mol}^{-1}$",
          "$500 \\text{kJ} \\text{mol}^{-1}$",
          "$0.72 \\text{kJ} \\text{mol}^{-1}$"
        ],
        "answer": 1,
        "explanation": "Gradient $= -E_\\frac{a}{R}$, so $E_a = 6000 \\times 8.3 = 49$ 800 J $mol^{-1} \\approx 50$ kJ $mol^{-1}$."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q100",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Easy",
        "question": "Which of these is an alkane?",
        "options": [
          "$C_4H_8$",
          "$C_4H_{10}$",
          "$C_4H_6$",
          "$C_6H_6$",
          "$C_2H_4$"
        ],
        "answer": 1,
        "explanation": "Alkanes have the general formula $CₙH_2ₙ₊_2$. For $n = 4$ this is $C_4H_{10}$."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q101",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "In the thermal cracking $C_{10}H_{22} \\to C_8H_{18} + X$, the molecule $X$ is",
        "options": [
          "$C_2H_6$",
          "$C_2H_4$",
          "$C_3H_6$",
          "$CH_4$",
          "$C_2H_2$"
        ],
        "answer": 1,
        "explanation": "Balancing atoms: $C_{10} - C_8 = C_2$ and $H_{22} - H_{18} = H_4$, so $X = C_2H_4$ (ethene)."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q102",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "Which reagent distinguishes cyclohexene from cyclohexane?",
        "options": [
          "bromine water",
          "aqueous sodium hydroxide",
          "litmus paper",
          "dilute hydrochloric acid",
          "limewater"
        ],
        "answer": 0,
        "explanation": "Bromine water is decolourised by the $C=C$ bond in cyclohexene by addition. Cyclohexane does not react in the dark."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q103",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "In the free-radical substitution of methane by chlorine, the initiation step is",
        "options": [
          "$CH_4 + Cl^\\bullet \\to CH_3^\\bullet + HCl$",
          "$CH_3^\\bullet + Cl_2 \\to CH_3Cl + Cl^\\bullet$",
          "$Cl_2 \\to 2Cl^\\bullet$ (homolytic fission by UV light)",
          "$Cl^\\bullet + Cl^\\bullet \\to Cl_2$",
          "$CH_4 \\to CH_3^+ + H^-$"
        ],
        "answer": 2,
        "explanation": "Initiation creates radicals: UV light breaks the Cl–Cl bond homolytically. The other options are propagation, termination or heterolytic processes."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q104",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Medium",
        "question": "$1-Bromobutane$ is heated under reflux with ethanolic potassium cyanide. The organic product is",
        "options": [
          "butanenitrile",
          "$pentan-1-ol$",
          "$butan-1-ol$",
          "$1-aminobutane$",
          "pentanenitrile"
        ],
        "answer": 4,
        "explanation": "$CN^-$ substitutes $Br^-$, adding one carbon: $CH_3CH_2CH_2CH_2CN$ has five carbons, so it is pentanenitrile."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q105",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "How many structural isomers has $C_4H_9Br$?",
        "options": [
          "$2$",
          "$3$",
          "$5$",
          "$6$",
          "$4$"
        ],
        "answer": 4,
        "explanation": "$1-bromobutane$, $2-bromobutane$, $1-bromo-2-methylpropane$ and $2-bromo-2-methylpropane$."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q106",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "How many geometric $(\\frac{E}{Z})$ isomers does $hexa-2,4-diene$, $CH_3CH=CH–CH=CHCH_3$, have?",
        "options": [
          "$3$",
          "$2$",
          "$4$",
          "$6$",
          "$1$"
        ],
        "answer": 0,
        "explanation": "Each double bond can be $E$ or $Z$, giving EE, ZZ and EZ. The molecule is symmetrical, so EZ and ZE are the same compound: 3."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q107",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "The infrared spectrum of an organic compound shows a broad absorption at 3230–3550 $cm^{-1}$ and no absorption near 1700 $cm^{-1}$. The compound could be",
        "options": [
          "ethanoic acid",
          "ethanal",
          "ethyl ethanoate",
          "propanone",
          "ethanol"
        ],
        "answer": 4,
        "explanation": "A broad peak at 3230–3550 $cm^{-1}$ shows an alcohol O–H. No $C=O$ peak rules out the acid, aldehyde, ester and ketone."
      },
      {
        "type_tag": "CHEM_ORGANIC_CH_M6_Q108",
        "module": "Chemistry",
        "topic": "Organic Chemistry",
        "difficulty": "Hard",
        "question": "20 $cm^3$ of a gaseous hydrocarbon burns completely in excess oxygen, using 100 $cm^3$ of oxygen and forming 60 $cm^3$ of carbon dioxide (water condenses to a liquid; all volumes at the same temperature and pressure). The hydrocarbon is",
        "options": [
          "$C_3H_8$",
          "$C_3H_6$",
          "$C_4H_8$",
          "$C_3H_4$",
          "$C_2H_6$"
        ],
        "answer": 0,
        "explanation": "Per molecule: 3 $CO_2$ (so $x =$ 3) and 5 $O_2$. $x + \\frac{y}{4} = 5$ gives $y = 8$, so $C_3H_8$."
      }
    ],
    "Biology": [
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q109",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "Which polysaccharide is the main component of plant cell walls?",
        "options": [
          "Starch",
          "Glycogen",
          "Chitin",
          "Cellulose",
          "Peptidoglycan"
        ],
        "answer": 3,
        "explanation": "Plant cell walls are made mainly of cellulose microfibrils. Starch is a plant storage carbohydrate, glycogen is the animal store, chitin is found in fungi and arthropods and peptidoglycan in bacteria."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q110",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Easy",
        "question": "In which stage of the cell cycle is DNA replicated?",
        "options": [
          "$S$ phase",
          "$G_1 phase$",
          "$G_2 phase$",
          "$M$ phase",
          "Cytokinesis"
        ],
        "answer": 0,
        "explanation": "DNA replication occurs in the synthesis (S) phase of interphase."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q111",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "A cube of side 3 cm has a surface area to volume ratio of",
        "options": [
          "2 : 1",
          "3 : 1",
          "1 : 2",
          "6 : 1",
          "1.5 : 1"
        ],
        "answer": 0,
        "explanation": "Surface $area = 6 \\times 9 = 54 cm^2$. Volume $= 27 cm^3$. Ratio $= 54$ : $27 = 2$ : 1."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q112",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Which process does NOT require ATP?",
        "options": [
          "Active transport",
          "Sodium–potassium pump",
          "Endocytosis",
          "Exocytosis",
          "Facilitated diffusion"
        ],
        "answer": 4,
        "explanation": "Facilitated diffusion moves substances down their concentration gradient through channel or carrier proteins, passively."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q113",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "Heating an enzyme far above its optimum temperature first disrupts",
        "options": [
          "peptide bonds in the primary structure",
          "hydrogen and ionic bonds that maintain the tertiary structure",
          "only disulfide bridges",
          "the covalent bonds in the amino acids",
          "the phosphate backbone"
        ],
        "answer": 1,
        "explanation": "Heat breaks the weak hydrogen and ionic bonds, changing the 3D shape of the active site (denaturation). Peptide bonds need far more energy."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q114",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Medium",
        "question": "The respiratory quotient $(CO_2$ produced $\\div O_2$ consumed) when only glucose is respired aerobically is",
        "options": [
          "$0.7$",
          "$0.8$",
          "$1.0$",
          "$1.3$",
          "$0.5$"
        ],
        "answer": 2,
        "explanation": "$C_6H_{12}O_6 + 6O_2 \\to 6CO_2 + 6H_2O$: 6 $CO_2$ for 6 $O_2$, so $RQ = 1.0$. Fats give about 0.7."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q115",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "In a sample of 200 cells from a tissue, 20 are in mitosis. The whole cell cycle lasts 24 hours. The estimated duration of mitosis is",
        "options": [
          "4.8 hours",
          "2.4 hours",
          "0.24 hours",
          "20 hours",
          "10 hours"
        ],
        "answer": 1,
        "explanation": "Fraction in mitosis $= \\frac{20}{200} = 10%$. Duration $= 0.10 \\times 24 = 2.4$ hours."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q116",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "Which stage of photosynthesis produces ATP but no reduced NADP?",
        "options": [
          "Non-cyclic photophosphorylation",
          "The Calvin cycle",
          "Photolysis of water",
          "The link reaction",
          "Cyclic photophosphorylation"
        ],
        "answer": 4,
        "explanation": "In cyclic photophosphorylation electrons return to photosystem I, driving ATP synthesis without reducing NADP."
      },
      {
        "type_tag": "BIO_CELL_BIOLO_M6_Q117",
        "module": "Biology",
        "topic": "Cell Biology",
        "difficulty": "Hard",
        "question": "A plant cell has solute potential $-600$ kPa and pressure potential +200 kPa. It is placed in a solution of water potential $-300$ kPa. The net movement of water is",
        "options": [
          "out of the cell by osmosis",
          "into the cell by osmosis",
          "none",
          "out of the cell by active transport",
          "cannot be determined without knowing the volume"
        ],
        "answer": 1,
        "explanation": "Cell $\\psi = \\psi s + \\psi p = -600 + 200 = -400$ kPa. Water moves from the higher potential $(-300)$ to the lower $(-400)$, so into the cell."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q118",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Easy",
        "question": "Which base is found in RNA but not in DNA?",
        "options": [
          "Thymine",
          "Adenine",
          "Guanine",
          "Uracil",
          "Cytosine"
        ],
        "answer": 3,
        "explanation": "RNA contains uracil in place of thymine."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q119",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Two parents are both Aa (a is recessive). The probability that their first two children are both aa is",
        "options": [
          "$\\frac{1}{4}$",
          "$\\frac{1}{8}$",
          "$\\frac{3}{16}$",
          "$\\frac{9}{16}$",
          "$\\frac{1}{16}$"
        ],
        "answer": 4,
        "explanation": "P(aa) $= \\frac{1}{4}$ for each child, so for two children $(\\frac{1}{4})^2 = \\frac{1}{16}$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q120",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "The coding region of an mRNA specifies a polypeptide of 30 amino acids and ends in a stop codon. How many nucleotides does this coding region contain?",
        "options": [
          "$90$",
          "$30$",
          "$93$",
          "$99$",
          "$186$"
        ],
        "answer": 2,
        "explanation": "30 amino acids $\\times 3 = 90$ nucleotides, plus 3 for the stop codon $= 93$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q121",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "Down syndrome can result when a gamete with an extra copy of chromosome 21 fuses with a normal gamete. The chromosome number in the zygote is",
        "options": [
          "$47$",
          "$45$",
          "$46$",
          "$48$",
          "$23$"
        ],
        "answer": 0,
        "explanation": "A normal gamete has 23 chromosomes and the abnormal gamete has 24, so the zygote has 47."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q122",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Medium",
        "question": "A person of blood group AB (IᴬIᴮ) and a person who is heterozygous group A (Iᴬi) have a child. The probability that the child is group AB is",
        "options": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{8}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{4}$",
          "$0$"
        ],
        "answer": 3,
        "explanation": "Offspring: IᴬIᴬ, Iᴬi, IᴬIᴮ, Iᴮi in equal proportions. Only IᴬIᴮ is AB, so $\\frac{1}{4}$."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q123",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "In an $F_2$ generation from $AaBb \\times AaBb$, recessive epistasis (aa masks the effect of B) gives a phenotype ratio of",
        "options": [
          "9 : 3 : 4",
          "9 : 3 : 3 : 1",
          "12 : 3 : 1",
          "9 : 7",
          "15 : 1"
        ],
        "answer": 0,
        "explanation": "The 9 $A_B_$ show one phenotype and the 3 $A_bb$ another. The 3 $aaB_$ and 1 aabb both show the masked phenotype $(3 + 1 =$ 4), giving 9 : 3 : 4."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q124",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A eukaryotic pre-mRNA has three exons of 300, 150 and 450 nucleotides separated by two introns of 200 and 100 nucleotides. Ignoring the cap and poly-A tail, the mature mRNA length is",
        "options": [
          "900 nucleotides",
          "1200 nucleotides",
          "450 nucleotides",
          "1100 nucleotides",
          "600 nucleotides"
        ],
        "answer": 0,
        "explanation": "Introns are removed by splicing. Mature $mRNA = 300 + 150 + 450 = 900$ nucleotides."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q125",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "A parent has genotype $\\frac{AB}{ab}$ (the genes are linked) and 20% of its gametes are recombinant. The percentage of its gametes that are Ab is",
        "options": [
          "40%",
          "20%",
          "5%",
          "50%",
          "10%"
        ],
        "answer": 4,
        "explanation": "Recombinants are Ab and aB, which share the 20% equally: 10% each. Parental types AB and ab are 40% each."
      },
      {
        "type_tag": "BIO_GENETICS_M_M6_Q126",
        "module": "Biology",
        "topic": "Genetics & Molecular",
        "difficulty": "Hard",
        "question": "Haemophilia is X-linked recessive. A carrier woman and an unaffected man have a child. The probability that the child (sex not known) is affected is",
        "options": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{8}$",
          "$\\frac{1}{4}$",
          "$0$",
          "$\\frac{3}{4}$"
        ],
        "answer": 2,
        "explanation": "Offspring: XᴴXᴴ, XᴴXʰ, XᴴY, XʰY, each $\\frac{1}{4}$. Only XʰY is affected, so $\\frac{1}{4}$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q127",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Easy",
        "question": "Which type of blood vessel contains valves to prevent backflow?",
        "options": [
          "Arteries",
          "Capillaries",
          "Arterioles",
          "Veins",
          "All blood vessels"
        ],
        "answer": 3,
        "explanation": "Blood in veins is at low pressure, so valves stop it flowing backwards."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q128",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "Which of these is normally NOT found in glomerular filtrate?",
        "options": [
          "Glucose",
          "Urea",
          "Large plasma proteins such as albumin",
          "Amino acids",
          "Water"
        ],
        "answer": 2,
        "explanation": "The basement membrane of the glomerulus filters out large proteins and blood cells. Small molecules pass into the Bowman's capsule."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q129",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "At a synapse, calcium ions entering the presynaptic neurone cause",
        "options": [
          "sodium channels on the postsynaptic membrane to close",
          "vesicles of neurotransmitter to fuse with the presynaptic membrane",
          "neurotransmitter to be broken down in the cleft",
          "neurotransmitter to be pumped back into the presynaptic neurone",
          "the postsynaptic membrane to depolarise directly"
        ],
        "answer": 1,
        "explanation": "$Ca^{2+}$ influx triggers exocytosis of neurotransmitter vesicles into the synaptic cleft."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q130",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "The net primary productivity of producers is 5000 kJ $m^{-2} year^{-1}$. Herbivores obtain 10% of this. The energy obtained by herbivores is",
        "options": [
          "$50 \\text{kJ} m^{-2} year^{-1}$",
          "$500 \\text{kJ} m^{-2} year^{-1}$",
          "$4500 \\text{kJ} m^{-2} year^{-1}$",
          "$5000 \\text{kJ} m^{-2} year^{-1}$",
          "$5500 \\text{kJ} m^{-2} year^{-1}$"
        ],
        "answer": 1,
        "explanation": "10% of $5000 = 500$ kJ $m^{-2} year^{-1}$."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q131",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "Having a vaccination produces",
        "options": [
          "natural active immunity",
          "artificial passive immunity",
          "natural passive immunity",
          "innate immunity",
          "artificial active immunity"
        ],
        "answer": 4,
        "explanation": "A vaccine introduces antigens deliberately (artificial) and the person makes their own antibodies and memory cells (active)."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q132",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Medium",
        "question": "Which change would decrease the rate of gas exchange across an exchange surface?",
        "options": [
          "An increase in surface area",
          "A steeper concentration gradient",
          "An increase in the diffusion distance",
          "Increased ventilation",
          "A shorter diffusion pathway"
        ],
        "answer": 2,
        "explanation": "By Fick's law, $rate \\propto (surface$ $area \\times concentration difference)/diffusion$ distance, so a larger distance decreases the rate."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q133",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "A patient has a low blood concentration of thyroxine and a high concentration of TSH. The most likely cause is",
        "options": [
          "failure of the anterior pituitary to secrete TSH",
          "failure of the hypothalamus to secrete TRH",
          "a thyroid tumour secreting excess thyroxine",
          "failure of the thyroid gland itself",
          "excessive iodine intake"
        ],
        "answer": 3,
        "explanation": "Low thyroxine removes negative feedback, so the pituitary secretes more TSH. High TSH therefore means the pituitary is working and the thyroid cannot respond."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q134",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "Compared with adult haemoglobin, foetal haemoglobin has",
        "options": [
          "a lower affinity for oxygen, so its curve is shifted to the right",
          "a higher affinity for oxygen, so its dissociation curve is shifted to the left",
          "the same affinity, so its curve is unchanged",
          "a higher affinity for oxygen, so its curve is shifted to the right",
          "a lower affinity for oxygen, so its curve is shifted to the left"
        ],
        "answer": 1,
        "explanation": "Foetal haemoglobin must take oxygen from maternal blood in the placenta, so it loads oxygen at lower partial pressures: a left-shifted curve."
      },
      {
        "type_tag": "BIO_PHYSIOLOGY_M6_Q135",
        "module": "Biology",
        "topic": "Physiology & Ecology",
        "difficulty": "Hard",
        "question": "HIV mainly infects helper T cells. A fall in their number weakens both antibody production and cell-mediated immunity because helper T cells",
        "options": [
          "release cytokines that stimulate $B$ cells and cytotoxic T cells",
          "directly secrete antibodies",
          "engulf pathogens by phagocytosis",
          "only produce memory cells",
          "produce complement proteins"
        ],
        "answer": 0,
        "explanation": "Helper T cells coordinate the adaptive response by releasing cytokines that activate $B$ cells (antibody production) and cytotoxic T cells."
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ESAT_MODULE_POOLS;
}
