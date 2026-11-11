window.questionData.banks["unit6.js"] = {
  "unit": "Unidad_6",
  "questions": [
    {
      "id": "MUE-002",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Para los datos 120,127,122,121,125,126,123,140,126,140,128,122, ¿cuáles son la media y la desviación muestral NO corregida (divisor n), a cuatro decimales?",
      "options": [
        "126.6667 y 6.4205",
        "128.6667 y 6.7059",
        "126.6667 y 6.7059",
        "25.5000 y 6.4205"
      ],
      "correct": "a",
      "explanation": "La media es 126.6667. sqrt(mean((x−mean(x))²))=6.4205; sd(x)=6.7059 usa n−1 y no es lo pedido."
    },
    {
      "id": "MUE-003",
      "topic": "sumas",
      "difficulty": "intermediate",
      "question": "Una muestra i.i.d. de tamaño 8 procede de una Poisson(3.2). ¿Qué distribución tiene su suma?",
      "options": [
        "N(8,8)",
        "B(8,0.4)",
        "Poisson(25.6)",
        "Poisson(8)"
      ],
      "correct": "c",
      "explanation": "La suma de Poisson independientes tiene parámetro 8·3.2=25.6. No es una aproximación."
    },
    {
      "id": "MUE-004",
      "topic": "estadisticos",
      "difficulty": "intermediate",
      "question": "Sea una muestra i.i.d. de Poisson(c), con c desconocido y n≥8. ¿Qué expresión NO es un estadístico calculable solo con los datos?",
      "options": [
        "La suma de las n observaciones",
        "La suma de las primeras ocho observaciones",
        "La suma de las n observaciones más 2c",
        "La primera observación"
      ],
      "correct": "c",
      "explanation": "La tercera regla requiere el valor desconocido c. Las otras tres solo usan observaciones disponibles."
    },
    {
      "id": "MUE-005",
      "topic": "precision",
      "difficulty": "intermediate",
      "question": "Pesos independientes N(150,100), en gramos: ¿cuál es el menor tamaño de caja para que P(|media−150|≤5)≥0.95?",
      "options": [
        "10",
        "16",
        "32",
        "30"
      ],
      "correct": "b",
      "explanation": "La desviación es 10. n≥(qnorm(.975)·10/5)²=15.3658; el menor entero es 16."
    },
    {
      "id": "MUE-006",
      "topic": "cuantiles",
      "difficulty": "intermediate",
      "question": "¿Cuáles son los cuantiles 0.95 de t con 10 gl, chi-cuadrado con 15 gl y F con (5,7) gl, respectivamente, redondeados a tres decimales?",
      "options": [
        "1.645,3.841,2.880",
        "2.134,21.388,6.090",
        "2.228,22.307,3.050",
        "1.812,24.996,3.972"
      ],
      "correct": "d",
      "explanation": "qt(.95,10)=1.812461; qchisq(.95,15)=24.995790; qf(.95,5,7)=3.971523. Se pide área 0.05 a la derecha."
    },
    {
      "id": "MUE-007",
      "topic": "empirica",
      "difficulty": "intermediate",
      "question": "Para los datos 120,127,122,121,125,126,123,140,126,140,128,122, ¿cuánto vale la distribución empírica en 126.8?",
      "options": [
        "8/12",
        "0.64",
        "4/12",
        "10/12"
      ],
      "correct": "a",
      "explanation": "Hay ocho valores ≤126.8; todas las repeticiones se cuentan. F_n(126.8)=8/12=2/3."
    },
    {
      "id": "MUE-008",
      "topic": "media-normal",
      "difficulty": "intermediate",
      "question": "Para una muestra i.i.d. de tamaño 9 de N(7,9), ¿cuál es la desviación típica de la media?",
      "options": [
        "3",
        "2",
        "6",
        "1"
      ],
      "correct": "d",
      "explanation": "La desviación poblacional es 3 y la de la media es 3/√9=1."
    },
    {
      "id": "MUE-009",
      "topic": "probabilidad-muestral",
      "difficulty": "intermediate",
      "question": "Cada pieza es defectuosa con probabilidad 0.005, independientemente. Se rechaza una partida si alguna de 20 piezas lo es. ¿Cuál es la probabilidad de rechazo, a cuatro decimales?",
      "options": [
        "0.0500",
        "0.0954",
        "0.1050",
        "0.5000"
      ],
      "correct": "b",
      "explanation": "P(rechazo)=1−(1−.005)^20=0.0953895. El suceso complementario es que no haya ninguna defectuosa."
    },
    {
      "id": "MUE-010",
      "topic": "muestra-iid",
      "difficulty": "intermediate",
      "question": "En el modelo de muestra aleatoria simple empleado en los apuntes, ¿qué propiedades tienen X₁,…,Xₙ?",
      "options": [
        "Son independientes, pero pueden tener distribuciones distintas",
        "Tienen la misma distribución, pero necesariamente son dependientes",
        "Son valores fijos antes de observarlos",
        "Son variables aleatorias independientes con una distribución común"
      ],
      "correct": "d",
      "explanation": "Se distingue la muestra aleatoria i.i.d. de su realización numérica observada. No se identifica automáticamente con extracción sin reemplazo de una población finita."
    },
    {
      "id": "MUE-012",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Para 5,5,4,4,0,1,1,5,2,2,2,3,3,2,2,5,3,4,4,4, ¿cuáles son la media y la desviación muestral NO corregida (divisor n), a tres decimales?",
      "options": [
        "3.050 y 1.503",
        "3.050 y 1.465",
        "3.000 y 1.465",
        "3.000 y 1.503"
      ],
      "correct": "b",
      "explanation": "La media es 3.05 y la desviación con divisor 20 es 1.465435. La corrección con divisor 19 daría otro valor."
    },
    {
      "id": "MUE-013",
      "topic": "sumas",
      "difficulty": "intermediate",
      "question": "En ocho observaciones i.i.d., X vale 1 si una especie está presente y 0 si no. Si p es su probabilidad de presencia, ¿qué distribución tiene la suma?",
      "options": [
        "N(8,8)",
        "B(8,8/500)",
        "B(8,p)",
        "Poisson(8)"
      ],
      "correct": "c",
      "explanation": "La suma de ocho Bernoulli(p) independientes es B(8,p). El número de parcelas no determina p."
    },
    {
      "id": "MUE-014",
      "topic": "estadisticos",
      "difficulty": "intermediate",
      "question": "Sea una muestra i.i.d. N(m,9), con m desconocido y n≥8. ¿Qué expresión NO es un estadístico?",
      "options": [
        "La suma de las n observaciones",
        "La suma de las primeras ocho observaciones",
        "(La suma de las n observaciones−m)/3",
        "La media muestral"
      ],
      "correct": "c",
      "explanation": "La tercera regla depende de la media poblacional desconocida. La distribución de un estadístico sí puede depender de m, pero no su regla de cálculo."
    },
    {
      "id": "MUE-015",
      "topic": "precision",
      "difficulty": "intermediate",
      "question": "Cada muestra de fango contiene un número Poisson(2.5) de individuos, independientemente. ¿Cuál es el menor número de muestras para obtener al menos 30 individuos con probabilidad ≥0.99?",
      "options": [
        "10",
        "30",
        "8",
        "18"
      ],
      "correct": "d",
      "explanation": "La suma es Poisson(2.5n). En n=17, P(S≥30)=0.981432; en n=18 vale 0.992663. Por monotonicidad, 18 es el mínimo."
    },
    {
      "id": "MUE-016",
      "topic": "cuantiles",
      "difficulty": "intermediate",
      "question": "¿Cuáles son los cuantiles 0.99 de t con 2 gl, chi-cuadrado con 10 gl y F con (2,3) gl, respectivamente, a tres decimales?",
      "options": [
        "1.640,6.630,2.880",
        "4.303,9.210,30.820",
        "6.965,23.209,30.817",
        "1.814,5.990,99.170"
      ],
      "correct": "c",
      "explanation": "qt(.99,2)=6.964557; qchisq(.99,10)=23.209251; qf(.99,2,3)=30.816520."
    },
    {
      "id": "MUE-017",
      "topic": "empirica",
      "difficulty": "intermediate",
      "question": "Para los datos 5,5,4,4,0,1,1,5,2,2,2,3,3,2,2,5,3,4,4,4, ¿cuánto vale F_n(4.2)?",
      "options": [
        "0.8",
        "0.6",
        "0.3",
        "0.1"
      ],
      "correct": "a",
      "explanation": "Solo cuatro de los 20 datos son mayores que 4.2: F_n(4.2)=16/20=.8."
    },
    {
      "id": "MUE-018",
      "topic": "varianza",
      "difficulty": "intermediate",
      "question": "En una muestra i.i.d. de tamaño 9 de una normal con desviación típica 3, ¿cuál es la esperanza de la varianza muestral NO corregida s² (divisor n)?",
      "options": [
        "9",
        "1",
        "3",
        "8"
      ],
      "correct": "d",
      "explanation": "E(s²)=(n−1)σ²/n=8·9/9=8. La varianza corregida S² tendría esperanza 9."
    },
    {
      "id": "MUE-020",
      "topic": "muestreo-normal",
      "difficulty": "intermediate",
      "question": "En una muestra i.i.d. de población normal no degenerada, ¿qué relación hay entre la media y la varianza muestral?",
      "options": [
        "Su correlación siempre es 0.5",
        "Son independientes",
        "Ambas tienen distribución normal",
        "La varianza es una función determinista de la media"
      ],
      "correct": "b",
      "explanation": "Bajo normalidad, la media es independiente de la varianza muestral. La varianza tipificada sigue una chi-cuadrado, no una normal."
    },
    {
      "id": "MUE-022",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Una muestra Bernoulli contiene diez ceros y diez unos. ¿Cuáles son la media y la desviación muestral NO corregida (divisor 20)?",
      "options": [
        "0.5 y 0.5",
        "0.5 y 0.513",
        "0.6 y 0.513",
        "0.5 y 0.6"
      ],
      "correct": "a",
      "explanation": "La media es .5 y cada desviación cuadrática es .25; la desviación no corregida es √.25=.5."
    },
    {
      "id": "MUE-023",
      "topic": "media-normal",
      "difficulty": "intermediate",
      "question": "Para ocho observaciones i.i.d. normales de media 14.5 y desviación típica 1.5, ¿cuál es la distribución de su media?",
      "options": [
        "N(14.5,14.5)",
        "N(14.5,2.25/8)",
        "N(14.5,12)",
        "Poisson(8)"
      ],
      "correct": "b",
      "explanation": "La distribución es exactamente normal, con media 14.5 y varianza 1.5²/8. Su desviación es aproximadamente .5303."
    },
    {
      "id": "MUE-024",
      "topic": "combinaciones-lineales",
      "difficulty": "intermediate",
      "question": "Sean X₁,…,X₄ i.i.d. normales con media m y desviación típica 3. ¿Cuál es la varianza de X₁+2X₂+X₃+2X₄?",
      "options": [
        "12",
        "20",
        "90",
        "100"
      ],
      "correct": "c",
      "explanation": "Por independencia, Var=3²·(1²+2²+1²+2²)=90. Se elevan al cuadrado los coeficientes."
    },
    {
      "id": "MUE-025",
      "topic": "precision",
      "difficulty": "intermediate",
      "question": "Una población tiene media desconocida y desviación típica 3. Usando la aproximación normal del TCL, ¿qué tamaño mínimo aproximado permite P(|media−μ|≤0.5)≥0.95?",
      "options": [
        "100",
        "139",
        "50",
        "98"
      ],
      "correct": "b",
      "explanation": "n≥(qnorm(.975)·3/.5)²=138.2925; redondeamos a 139. Sin normalidad de origen es una aproximación, no una garantía exacta. La clave original 98 era incorrecta."
    },
    {
      "id": "MUE-026",
      "topic": "cuantiles",
      "difficulty": "intermediate",
      "question": "Para F con (3,4) grados de libertad, ¿cuáles son los cuantiles 0.05 y 0.95, a cuatro decimales?",
      "options": [
        "0.3000 y 4.1900",
        "0.1097 y 6.5914",
        "0.2040 y 16.5900",
        "0.4000 y 7.4900"
      ],
      "correct": "b",
      "explanation": "qf(.05,3,4)=0.1096830; qf(.95,3,4)=6.5913821. Se distingue el área izquierda de la derecha."
    },
    {
      "id": "MUE-027",
      "topic": "empirica",
      "difficulty": "intermediate",
      "question": "Una muestra consta de diez ceros y diez unos. ¿Cuánto vale su distribución empírica en x=2?",
      "options": [
        "0.8",
        "0.6",
        "0.3",
        "1"
      ],
      "correct": "d",
      "explanation": "Todas las observaciones son ≤2; por definición F_n(2)=20/20=1."
    },
    {
      "id": "MUE-028",
      "topic": "varianza",
      "difficulty": "intermediate",
      "question": "En una muestra i.i.d. de tamaño 9 de una normal con desviación típica 3, ¿cuál es E(S²), si S² usa divisor n−1?",
      "options": [
        "9",
        "1",
        "3",
        "8"
      ],
      "correct": "a",
      "explanation": "La varianza corregida es insesgada: E(S²)=σ²=9, a diferencia de s² con divisor n."
    }
  ]
};
