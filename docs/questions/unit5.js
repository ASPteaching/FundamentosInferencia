window.questionData.banks["unit5.js"] = {
  "unit": "Unidad_5",
  "questions": [
    {
      "id": "GM-001",
      "topic": "sumas-binomial",
      "difficulty": "intermediate",
      "question": "¿Cuál es la distribución exacta de la suma de dos binomiales independientes B(10,0.5) y B(5,0.5)?",
      "options": [
        "B(15,1)",
        "N(15,15)",
        "B(15,0.5)",
        "Poisson(7.5)"
      ],
      "correct": "c",
      "explanation": "Se suman los números de ensayos y se conserva la probabilidad común: B(15,0.5)."
    },
    {
      "id": "GM-002",
      "topic": "aproximacion-binomial",
      "difficulty": "intermediate",
      "question": "En 1000 lanzamientos independientes, una moneda tiene P(cara)=2/3. ¿Qué descripción combina correctamente el modelo exacto y su aproximación normal?",
      "options": [
        "B(1000,2/3), sin aproximación normal posible",
        "Exactamente N(666.67,222.22)",
        "B(1000,2/3), aproximadamente N(666.67,222.22)",
        "B(1000,1/3), aproximadamente N(333.33,222.22)"
      ],
      "correct": "c",
      "explanation": "La media es 1000·2/3 y la varianza 1000·(2/3)·(1/3). N se parametriza por media y varianza."
    },
    {
      "id": "GM-003",
      "topic": "probabilidad-binomial",
      "difficulty": "intermediate",
      "question": "En 1000 lanzamientos independientes con P(cara)=2/3, ¿cuál es la probabilidad exacta, redondeada a cuatro decimales, de obtener menos de 680 caras?",
      "options": [
        "0.8654",
        "0.0000",
        "0.6807",
        "0.8051"
      ],
      "correct": "d",
      "explanation": "Menos de 680 significa como máximo 679: pbinom(679,1000,2/3)=0.8050811. La clave numérica original no era correcta."
    },
    {
      "id": "GM-004",
      "topic": "condiciones-tcl",
      "difficulty": "intermediate",
      "question": "¿Qué condición orientativa favorece una aproximación normal razonable de B(n,p), sin garantizar precisión en todas las colas?",
      "options": [
        "Que np y n(1−p) sean ambos al menos 10",
        "Solo que n sea al menos 30, para cualquier p",
        "Solo que p sea menor que n",
        "Que np sea menor que 1"
      ],
      "correct": "a",
      "explanation": "Ambos recuentos esperados deben ser suficientemente grandes. n≥30 por sí solo no controla la asimetría."
    },
    {
      "id": "GM-005",
      "topic": "continuidad",
      "difficulty": "intermediate",
      "question": "Si B(n,p) admite una buena aproximación normal Y, ¿cómo se aproxima P(X≤k) para un entero k?",
      "options": [
        "Por la densidad normal evaluada en k",
        "Por P(Y=k)",
        "Por la densidad binomial evaluada en k",
        "Por P(Y≤k+0.5)"
      ],
      "correct": "d",
      "explanation": "Se aproximan probabilidades acumuladas, con corrección de continuidad; una densidad evaluada en un punto no es una probabilidad."
    },
    {
      "id": "GM-006",
      "topic": "aproximacion-poisson",
      "difficulty": "intermediate",
      "question": "En 800 nacimientos independientes con probabilidad de una enfermedad de 1/400 por nacimiento, ¿qué modelo simplificado de sucesos raros es adecuado para el número de casos?",
      "options": [
        "Poisson(800)",
        "Poisson(2)",
        "N(2,2), con exactitud",
        "B(2,1/400)"
      ],
      "correct": "b",
      "explanation": "np=2 y p es pequeño: Poisson(2) aproxima B(800,1/400). La binomial sigue siendo el modelo exacto."
    },
    {
      "id": "GM-007",
      "topic": "probabilidad-poisson",
      "difficulty": "intermediate",
      "question": "Aproxima por Poisson(2) el número de casos en 800 nacimientos independientes con p=1/400. ¿Cuál es P(3≤X≤5), a cuatro decimales?",
      "options": [
        "0.3010",
        "0.3125",
        "0.3068",
        "0.6932"
      ],
      "correct": "c",
      "explanation": "ppois(5,2)−ppois(2,2)=0.3067600. La probabilidad binomial exacta es 0.3068951."
    },
    {
      "id": "GM-008",
      "topic": "aproximacion-poisson",
      "difficulty": "intermediate",
      "question": "En 4000 nacimientos independientes con p=1/400, ¿qué distribución permite calcular exactamente P(X≥12)?",
      "options": [
        "Poisson(10)",
        "N(10,9.975)",
        "B(4000,1/400)",
        "Poisson(4000)"
      ],
      "correct": "c",
      "explanation": "La binomial es exacta. Poisson(10) y la normal son aproximaciones, cuya precisión debe comprobarse."
    },
    {
      "id": "GM-009",
      "topic": "probabilidad-binomial",
      "difficulty": "intermediate",
      "question": "En 4000 nacimientos independientes con p=1/400, ¿cuál es P(X≥12) calculada con la binomial y redondeada a cuatro decimales?",
      "options": [
        "0.3031",
        "0.2654",
        "0.7357",
        "0.6969"
      ],
      "correct": "a",
      "explanation": "pbinom(11,4000,1/400,lower.tail=FALSE)=0.3030814. Se incluye el valor 12; el resultado original 0.2643 correspondía a otra cola."
    },
    {
      "id": "GM-010",
      "topic": "uniformes",
      "difficulty": "intermediate",
      "question": "Para la suma S de 300 variables U(0,2) independientes, ¿qué aproximación normal y percentil 95 son correctos?",
      "options": [
        "N(300,100), percentil aproximadamente 316.45",
        "N(300,10), percentil aproximadamente 305.20",
        "N(600,100), percentil aproximadamente 616.45",
        "N(1,1/900), percentil aproximadamente 1.05"
      ],
      "correct": "a",
      "explanation": "Cada sumando tiene media 1 y varianza 1/3; la suma tiene media 300, varianza 100 y desviación 10. qnorm(.95,300,10)=316.4485."
    },
    {
      "id": "GM-011",
      "topic": "sumas-poisson",
      "difficulty": "intermediate",
      "question": "¿Cuál es la distribución exacta de la suma de Poisson(10) y Poisson(12.5) independientes?",
      "options": [
        "Poisson(22.5)",
        "B(125,0.8)",
        "N(22.5,22.5)",
        "Poisson(125)"
      ],
      "correct": "a",
      "explanation": "Las tasas se suman. La normal puede ser una aproximación, pero no es la distribución exacta."
    },
    {
      "id": "GM-012",
      "topic": "modelo-binomial",
      "difficulty": "intermediate",
      "question": "Entre 500 pacientes independientes, P(gripe)=0.2 y P(neumonía atípica)=0.005. ¿Cuáles son las distribuciones marginales exactas de los dos recuentos?",
      "options": [
        "B(500,0.195) y B(500,0.005)",
        "B(500,0.2) y Poisson(2.5)",
        "B(500,0.2) y B(500,0.005)",
        "Poisson(100) y Poisson(2.5)"
      ],
      "correct": "c",
      "explanation": "Cada recuento marginal es binomial. No se resta la probabilidad de neumonía a la de gripe ni se necesita suponer independencia entre los dos recuentos."
    },
    {
      "id": "GM-013",
      "topic": "aproximacion-binomial",
      "difficulty": "intermediate",
      "question": "En 500 pacientes independientes con P(gripe)=0.2 y P(neumonía)=0.005, ¿qué normal aproxima el recuento de gripe?",
      "options": [
        "N(100,100)",
        "N(100,80)",
        "N(2.5,2.4875)",
        "N(500,0.2)"
      ],
      "correct": "b",
      "explanation": "La media del recuento de gripe es 100 y su varianza 500·0.2·0.8=80. El segundo parámetro es la varianza."
    },
    {
      "id": "GM-014",
      "topic": "probabilidad-binomial",
      "difficulty": "intermediate",
      "question": "Entre 500 pacientes independientes con P(neumonía atípica)=0.005, calcula exactamente la probabilidad de menos de cuatro ingresos por neumonía, a cuatro decimales.",
      "options": [
        "0.7578",
        "0.2422",
        "0.7321",
        "0.2679"
      ],
      "correct": "a",
      "explanation": "Se pide P(X≤3): pbinom(3,500,.005)=0.7578449. Se distingue el cálculo exacto de la aproximación Poisson."
    },
    {
      "id": "GM-015",
      "topic": "probabilidad-binomial",
      "difficulty": "intermediate",
      "question": "Entre 500 pacientes independientes con P(gripe)=0.2, ¿cuál es la probabilidad exacta de al menos 120 ingresos por gripe, a cuatro decimales?",
      "options": [
        "0.9839",
        "0.7632",
        "0.2132",
        "0.0161"
      ],
      "correct": "d",
      "explanation": "pbinom(119,500,.2,lower.tail=FALSE)=0.0160918. La normal sin corrección del original daba otro valor."
    },
    {
      "id": "GM-016",
      "topic": "continuidad",
      "difficulty": "intermediate",
      "question": "Si X es Poisson con parámetro grande y Y es la normal aproximante, ¿qué expresión aproxima P(X≤k), para un entero k?",
      "options": [
        "La densidad de Y en k",
        "P(Y=k)",
        "P(Y≤k+0.5)",
        "La densidad de X en k"
      ],
      "correct": "c",
      "explanation": "La corrección de continuidad aproxima el escalón de una distribución discreta mediante un intervalo de la continua."
    },
    {
      "id": "GM-017",
      "topic": "dados",
      "difficulty": "intermediate",
      "question": "Se lanza un dado equilibrado 1000 veces de forma independiente. Aproxima P(S>3600) mediante una normal con corrección de continuidad, a cuatro decimales.",
      "options": [
        "0.0314",
        "0.9686",
        "0.5000",
        "0.0000"
      ],
      "correct": "a",
      "explanation": "E(S)=3500, Var(S)=1000·35/12. Se usa P(Y>3600.5)=0.0313793."
    },
    {
      "id": "GM-018",
      "topic": "dados",
      "difficulty": "intermediate",
      "question": "Tras 500 lanzamientos independientes de un dado equilibrado se han acumulado 1860 puntos. Aproxima la probabilidad de no superar 3500 al terminar otros 500 lanzamientos, con corrección de continuidad.",
      "options": [
        "0.5000",
        "0.9979",
        "0.0021",
        "0.0314"
      ],
      "correct": "c",
      "explanation": "Los siguientes 500 lanzamientos son independientes del pasado. Se requiere una suma ≤1640; pnorm(1640.5,1750,sqrt(500·35/12))=0.0020694."
    },
    {
      "id": "GM-019",
      "topic": "condiciones-tcl",
      "difficulty": "intermediate",
      "question": "¿Qué afirmación sobre la aproximación normal de una Poisson(λ) es adecuada?",
      "options": [
        "Basta escribirla como suma de 30 Poisson, aunque λ sea pequeño",
        "Mejora al crecer λ; λ≥10 es solo una orientación",
        "Es exacta cuando λ≥10",
        "Es mejor cuanto menor sea λ"
      ],
      "correct": "b",
      "explanation": "La asimetría Poisson disminuye como 1/√λ. Ningún umbral fijo garantiza precisión para cualquier probabilidad."
    },
    {
      "id": "GM-020",
      "topic": "enunciado-tcl",
      "difficulty": "intermediate",
      "question": "¿Cuál de estas afirmaciones NO es una consecuencia general del TCL de Lindeberg–Lévy?",
      "options": [
        "La suma tipificada de variables i.i.d. con varianza positiva finita converge a N(0,1)",
        "La media admite una aproximación N(μ,σ²/n) bajo las hipótesis del TCL",
        "El teorema se aplica tanto a sumandos discretos como continuos",
        "Cualquier suma de variables independientes es aproximadamente normal"
      ],
      "correct": "d",
      "explanation": "La independencia por sí sola no basta: hacen falta condiciones adicionales, como distribución común y varianza positiva finita en esta versión."
    },
    {
      "id": "GM-021",
      "topic": "sumas-normales",
      "difficulty": "intermediate",
      "question": "Dos variables normales independientes tienen medias 5 y 7 y desviaciones típicas 2 y 3. ¿Cuál es la distribución exacta de su suma?",
      "options": [
        "N(12,√13)",
        "N(12,13)",
        "No se pueden sumar",
        "N(12,5)"
      ],
      "correct": "b",
      "explanation": "Las medias se suman y las varianzas también: 2²+3²=13. Aquí N(media,varianza)."
    },
    {
      "id": "GM-022",
      "topic": "modelo-binomial",
      "difficulty": "intermediate",
      "question": "Se administran 350 vacunas de forma independiente, con probabilidad 0.15 de reacción en cada una. ¿Cuál es el modelo exacto del número de reacciones?",
      "options": [
        "B(350,0.15)",
        "B(5,0.15)",
        "Poisson(52.5)",
        "N(52.5,44.625)"
      ],
      "correct": "a",
      "explanation": "El recuento exacto es binomial. La normal es una aproximación con media 52.5 y varianza 44.625."
    },
    {
      "id": "GM-023",
      "topic": "probabilidad-binomial",
      "difficulty": "intermediate",
      "question": "Para 350 vacunaciones independientes con P(reacción)=0.15, calcula la probabilidad exacta de 60 o más reacciones, a cuatro decimales.",
      "options": [
        "0.0257",
        "0.8524",
        "0.8692",
        "0.1476"
      ],
      "correct": "d",
      "explanation": "pbinom(59,350,.15,lower.tail=FALSE)=0.1476117. Se conserva el contexto y se corrige el resultado numérico."
    },
    {
      "id": "GM-024",
      "topic": "cuantiles",
      "difficulty": "intermediate",
      "question": "Si R es B(350,0.15), ¿cuál es el menor entero k tal que P(R>k)<0.01?",
      "options": [
        "68",
        "69",
        "350",
        "70"
      ],
      "correct": "b",
      "explanation": "qbinom(.99,350,.15)=69; se comprueban las colas en 68 y 69 para asegurar minimalidad y la desigualdad estricta."
    },
    {
      "id": "GM-025",
      "topic": "sumas-discretas",
      "difficulty": "intermediate",
      "question": "Cada niño tiene X caries, con P(X=k)=6/[11(k+1)] para k=0,1,2. Para 55 niños independientes, ¿cuál es el soporte del total S?",
      "options": [
        "Todo el intervalo real [0,110]",
        "Los enteros de 0 a 55",
        "Todos los naturales",
        "Los enteros de 0 a 110"
      ],
      "correct": "d",
      "explanation": "Cada niño aporta 0,1 o 2. La suma es discreta y puede tomar todos los enteros entre 0 y 110. Se explicita que se pregunta por el total, ausente en el enunciado original."
    },
    {
      "id": "GM-026",
      "topic": "sumas-discretas",
      "difficulty": "intermediate",
      "question": "Para 55 niños independientes con P(X=k)=6/[11(k+1)], k=0,1,2, ¿qué normal aproxima el total de caries?",
      "options": [
        "B(55,3/11)",
        "B(110,3/11)",
        "N(35,360/11)",
        "N(15,120/11)"
      ],
      "correct": "c",
      "explanation": "E(X)=7/11 y Var(X)=72/121. Para 55 niños: media 35, varianza 360/11 y desviación 5.7208."
    },
    {
      "id": "GM-027",
      "topic": "sumas-discretas",
      "difficulty": "intermediate",
      "question": "Para 55 niños independientes con P(X=k)=6/[11(k+1)], k=0,1,2, aproxima P(S>45) con normal y corrección de continuidad.",
      "options": [
        "0.0000",
        "0.3800",
        "0.9668",
        "0.0332"
      ],
      "correct": "d",
      "explanation": "Se usa P(Y>45.5), con media 35 y desviación √(360/11): 0.0332221. El procedimiento de aproximación queda explícito."
    },
    {
      "id": "GM-028",
      "topic": "sumas-discretas",
      "difficulty": "intermediate",
      "question": "Un grupo de 55 niños ha acumulado 38 caries. Otros 44 niños independientes siguen P(X=k)=6/[11(k+1)], k=0,1,2. Aproxima la probabilidad de que el total de los 99 no supere 75, con corrección de continuidad.",
      "options": [
        "0.0317",
        "0.3122",
        "0.0000",
        "0.9683"
      ],
      "correct": "d",
      "explanation": "El segundo grupo debe aportar ≤37 caries. Su media es 28 y su varianza 44·72/121. pnorm(37.5,28,sqrt(44·72/121))=0.9683176."
    },
    {
      "id": "GM-029",
      "topic": "condiciones-tcl",
      "difficulty": "intermediate",
      "question": "¿Cuál es una aproximación normal razonable de B(n,0.5) cuando n es suficientemente grande, por ejemplo n≥30?",
      "options": [
        "N(n/2,n/4)",
        "Poisson(n/2), para cualquier n",
        "N(n/2,√n/2)",
        "N(n,n/2)"
      ],
      "correct": "a",
      "explanation": "La media binomial es n/2 y la varianza n/4. La desviación es √n/2, pero no es el segundo parámetro de N en estos apuntes."
    },
    {
      "id": "GM-030",
      "topic": "enunciado-tcl",
      "difficulty": "intermediate",
      "question": "Para variables i.i.d. de media μ y varianza 0<σ²<∞, ¿qué distribución aproxima la media de n observaciones cuando n es grande?",
      "options": [
        "Solo admite aproximación si las variables son discretas",
        "N(nμ,nσ²)",
        "N(μ,σ²/n)",
        "Solo admite aproximación si las variables son continuas"
      ],
      "correct": "c",
      "explanation": "La media tiene media μ y varianza σ²/n. El TCL se refiere a su versión centrada y tipificada, tanto para distribuciones discretas como continuas."
    }
  ]
};
