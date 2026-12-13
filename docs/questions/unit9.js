window.questionData.banks["unit9.js"] = {
  "unit": "Unidad_9",
  "questions": [
    {
      "id": "HIP-FUND-001",
      "topic": "región crítica",
      "difficulty": "intermediate",
      "question": "Si t_obs pertenece a la región crítica C de un contraste, ¿qué decisión corresponde?",
      "options": [
        "No rechazar H₀",
        "Afirmar que H₀ es verdadera",
        "Calcular la potencia como 1",
        "Rechazar H₀"
      ],
      "correct": "d",
      "explanation": "La región crítica reúne los valores del estadístico que conducen al rechazo de H₀."
    },
    {
      "id": "HIP-FUND-002",
      "topic": "nivel y tamaño",
      "difficulty": "intermediate",
      "question": "En un contraste con H₀ simple, ¿qué es el tamaño de la regla?",
      "options": [
        "P bajo H₀ de rechazar H₀",
        "P bajo H₀ de no rechazar H₀",
        "P bajo H₁ de rechazar H₀",
        "P de que H₀ sea verdadera"
      ],
      "correct": "a",
      "explanation": "Con una única distribución nula, el tamaño coincide con la probabilidad de error de tipo I."
    },
    {
      "id": "HIP-FUND-003",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Dos reglas tienen el mismo tamaño para H₀ simple frente a un valor alternativo θ₁. ¿Cuál es preferible según el criterio de potencia?",
      "options": [
        "La que tiene mayor error de tipo II",
        "La que tiene mayor p-valor en cualquier muestra",
        "La que tiene mayor β(θ₁)",
        "La que tiene una región crítica con menos elementos"
      ],
      "correct": "c",
      "explanation": "A igual tamaño, elegimos la mayor probabilidad de rechazar correctamente H₀ bajo θ₁."
    },
    {
      "id": "HIP-FUND-004",
      "topic": "distribución nula",
      "difficulty": "intermediate",
      "question": "Un dado se lanza diez veces de forma independiente. Bajo H₀ es regular. Bajo H₁, la probabilidad de un resultado par es 2/3. Se rechaza H₀ con al menos seis pares. ¿Qué distribución tiene T, el número de pares, bajo H₀?",
      "options": [
        "Bin(10, 0.5)",
        "Bin(10, 2/3)",
        "Bin(6, 0.5)",
        "Bin(60, 0.5)"
      ],
      "correct": "a",
      "explanation": "Cada lanzamiento aporta un indicador independiente con probabilidad 3/6 bajo un dado regular."
    },
    {
      "id": "HIP-FUND-005",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Sea T ∼ Bin(10,p). Se rechaza H₀: p=0.5 frente a H₁: p=2/3 si T≥6. ¿Qué par da (tamaño, potencia)?",
      "options": [
        "(0.78687, 0.21313)",
        "(0.37695, 0.21313)",
        "(0.37695, 0.78687)",
        "(0.05469, 0.78687)"
      ],
      "correct": "c",
      "explanation": "Son las colas derechas P(T≥6) con p igual a 0.5 y a 2/3, respectivamente."
    },
    {
      "id": "HIP-FUND-006",
      "topic": "nivel y tamaño",
      "difficulty": "intermediate",
      "question": "Una regla tiene tamaño 0.377 y potencia 0.787 en la alternativa de diseño. Se pide tamaño ≤0.05 y potencia ≥0.80. ¿Qué objetivos cumple?",
      "options": [
        "Ninguno de los dos",
        "Solo el de tamaño",
        "Solo el de potencia",
        "Los dos"
      ],
      "correct": "a",
      "explanation": "0.377 supera el límite de tamaño y 0.787 queda por debajo de la potencia requerida."
    },
    {
      "id": "HIP-FUND-007",
      "topic": "errores",
      "difficulty": "intermediate",
      "question": "Se elige uno de dos dados con la misma probabilidad. Con el dado regular, la regla se equivoca con probabilidad 0.376953. Con el trucado, se equivoca con probabilidad 0.213128. Antes de conocer el dado, ¿cuál es la probabilidad total de error?",
      "options": [
        "0.213128",
        "0.590081",
        "0.376953",
        "0.295041"
      ],
      "correct": "d",
      "explanation": "La ley de la probabilidad total pondera cada probabilidad de error por 1/2."
    },
    {
      "id": "HIP-FUND-008",
      "topic": "p-valor",
      "difficulty": "intermediate",
      "question": "En un contraste de cola derecha de H₀: p=0.5 con T∼Bin(10,p), se observan ocho éxitos. ¿Cuál es el p-valor exacto?",
      "options": [
        "0.989258",
        "0.054688",
        "0.010742",
        "0.109375"
      ],
      "correct": "b",
      "explanation": "La cola incluye el valor observado: P₀.₅(T≥8) = (45+10+1)/1024."
    },
    {
      "id": "HIP-FUND-009",
      "topic": "hipótesis",
      "difficulty": "intermediate",
      "question": "Un dado regular tiene probabilidad p=0.5 de dar un resultado par. Solo se consideran dados regulares o dados que favorecen los pares. ¿Qué hipótesis reflejan el problema?",
      "options": [
        "H₀: p=0.5 frente a H₁: p≠0.5",
        "H₀: p=0.5 frente a H₁: p>0.5",
        "H₀: p>0.5 frente a H₁: p=0.5",
        "H₀: p=0.5 frente a H₁: p<0.5"
      ],
      "correct": "b",
      "explanation": "El modelo alternativo solo incluye probabilidades superiores a 0.5."
    },
    {
      "id": "HIP-FUND-010",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Para T∼Bin(10,p), se rechaza H₀: p=0.5 frente a H₁: p>0.5 si T≥6. ¿Cómo cambia la potencia al aumentar p en la alternativa?",
      "options": [
        "Disminuye",
        "Se mantiene constante",
        "Cambia con el valor observado de T",
        "Aumenta"
      ],
      "correct": "d",
      "explanation": "La probabilidad de alcanzar seis o más éxitos aumenta con la probabilidad de éxito p."
    },
    {
      "id": "HIP-FUND-011",
      "topic": "región crítica",
      "difficulty": "intermediate",
      "question": "Para T con soporte {0,…,10}, el contraste tiene región crítica C={8,9,10}. ¿Cuál es la región de no rechazo en el espacio del estadístico?",
      "options": [
        "{8,9,10}",
        "{0,…,8}",
        "{0,…,7}",
        "{9,10}"
      ],
      "correct": "c",
      "explanation": "La región de no rechazo es el complemento de C en el soporte."
    },
    {
      "id": "HIP-FUND-012",
      "topic": "errores",
      "difficulty": "intermediate",
      "question": "¿Qué expresión representa la probabilidad de error de tipo II en θ₁∈Θ₁?",
      "options": [
        "Pθ₁(rechazar H₀)",
        "P bajo H₀ de no rechazar H₀",
        "P bajo H₀ de rechazar H₀",
        "Pθ₁(no rechazar H₀)"
      ],
      "correct": "d",
      "explanation": "Es el complemento de la potencia β(θ₁), y se evalúa bajo el valor alternativo θ₁."
    },
    {
      "id": "HIP-FUND-013",
      "topic": "nivel y tamaño",
      "difficulty": "advanced",
      "question": "Diez observaciones son independientes y Poisson(λ). Se contrasta H₀: λ=2 frente a H₁: λ=4, rechazando cuando la media supera 3. ¿Cuál es el tamaño exacto?",
      "options": [
        "0.01347",
        "0.01250",
        "0.98653",
        "0.06169"
      ],
      "correct": "a",
      "explanation": "La suma S es Poisson(20) bajo H₀. La regla rechaza al obtener S≥31, cuya probabilidad es 0.01347468."
    },
    {
      "id": "HIP-FUND-014",
      "topic": "errores",
      "difficulty": "advanced",
      "question": "Diez observaciones son independientes y Poisson(λ). Se contrasta H₀: λ=2 frente a H₁: λ=4 y se rechaza cuando la suma alcanza 31. ¿Cuál es la probabilidad exacta de error de tipo II?",
      "options": [
        "0.06710",
        "0.93290",
        "0.01347",
        "0.06169"
      ],
      "correct": "d",
      "explanation": "Bajo λ=4, la suma es Poisson(40); el no rechazo es el evento S≤30."
    },
    {
      "id": "HIP-FUND-015",
      "topic": "p-valor",
      "difficulty": "advanced",
      "question": "Diez observaciones son independientes y Poisson(λ). Para H₀: λ=2, el p-valor de cola derecha es aproximadamente 0.01347. ¿Con qué suma observada se obtiene ese resultado?",
      "options": [
        "30",
        "31",
        "36",
        "40"
      ],
      "correct": "b",
      "explanation": "Bajo H₀, S∼Poisson(20) y P(S≥31)≈0.01347. Las sumas posibles se ordenan por la cola derecha."
    },
    {
      "id": "HIP-FUND-016",
      "topic": "diseño",
      "difficulty": "advanced",
      "question": "Con n observaciones Poisson independientes, se contrasta λ=2 frente a λ=4 mediante una cola derecha en la suma. Se exige tamaño ≤0.05 y error II ≤0.10. Con calibración exacta, ¿cuál es el menor n?",
      "options": [
        "4",
        "6",
        "7",
        "10"
      ],
      "correct": "c",
      "explanation": "Para cada n se elige el menor umbral que controla el tamaño. Los n=1,…,6 dan error II superior a 0.10. Con n=7 y S≥21, tamaño≈0.04791 y error II≈0.07274."
    },
    {
      "id": "HIP-FUND-017",
      "topic": "diseño",
      "difficulty": "advanced",
      "question": "Para siete observaciones Poisson independientes, se contrasta λ=2 frente a λ=4. Se rechaza si S≥21. ¿Qué regla equivalente usa la media observada?",
      "options": [
        "Rechazar si x̄≥2",
        "Rechazar si x̄<3",
        "Rechazar si x̄≥3",
        "Rechazar si x̄>3"
      ],
      "correct": "c",
      "explanation": "Dividir el umbral entero de la suma por siete da 3, con el extremo incluido."
    },
    {
      "id": "HIP-FUND-018",
      "topic": "p-valor",
      "difficulty": "intermediate",
      "question": "Un contraste usa α=0.01 y se diseñó para una potencia 0.90 en un valor alternativo. Con p-valor 0.022, ¿qué decisión corresponde?",
      "options": [
        "Rechazar H₀ porque 0.022>0.01",
        "Rechazar H₀ porque 0.022<0.10",
        "No rechazar H₀ porque la potencia es 0.90",
        "No rechazar H₀ porque 0.022>0.01"
      ],
      "correct": "d",
      "explanation": "La regla de decisión compara el p-valor con el nivel fijado; la potencia describe el diseño bajo una alternativa."
    },
    {
      "id": "HIP-FUND-019",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Sea S la suma de diez observaciones Poisson(λ) independientes. Se rechaza H₀: λ=2 frente a H₁: λ>2 cuando S≥31. ¿Qué falta para dar un único valor de potencia?",
      "options": [
        "Fijar un valor de λ dentro de H₁",
        "Conocer la suma observada",
        "Conocer el p-valor",
        "Cambiar a una alternativa bilateral"
      ],
      "correct": "a",
      "explanation": "La función de potencia es Pλ(S≥31), con S∼Poisson(10λ). Cada λ alternativo da su probabilidad."
    },
    {
      "id": "HIP-FUND-020",
      "topic": "relevancia aplicada",
      "difficulty": "intermediate",
      "question": "Un contraste de diferencia respecto a cero no rechaza H₀. El intervalo compatible es [−1.2, 1.4] y el margen de relevancia es [−0.2, 0.2]. ¿Qué conclusión permite el intervalo?",
      "options": [
        "Establece que el efecto vale cero",
        "Admite efectos de magnitud relevante",
        "Demuestra que todo efecto relevante es positivo",
        "Establece que todo efecto compatible es irrelevante"
      ],
      "correct": "b",
      "explanation": "El intervalo incluye valores fuera del margen en ambos sentidos."
    },
    {
      "id": "HIP-FUND-021",
      "topic": "nivel y tamaño",
      "difficulty": "intermediate",
      "question": "¿Qué condición comprueba que una regla tiene nivel nominal α cuando H₀ es compuesta?",
      "options": [
        "La probabilidad de rechazo es al menos α para todo valor nulo",
        "El supremo de la probabilidad de rechazo bajo H₀ es como máximo α",
        "La probabilidad de no rechazo bajo H₀ es como máximo α",
        "Los dos errores suman α"
      ],
      "correct": "b",
      "explanation": "El control debe cumplirse para todos los valores permitidos por H₀."
    },
    {
      "id": "HIP-FUND-022",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "En un valor θ₁∈Θ₁, ¿qué expresa β(θ₁)?",
      "options": [
        "La probabilidad de no rechazar H₀",
        "La probabilidad de que H₁ sea verdadera",
        "La probabilidad de rechazar H₀",
        "La probabilidad de error de tipo I"
      ],
      "correct": "c",
      "explanation": "La función β da la probabilidad de rechazo bajo la distribución con parámetro θ₁."
    },
    {
      "id": "HIP-FUND-023",
      "topic": "región crítica",
      "difficulty": "intermediate",
      "question": "Nueve observaciones i.i.d. N(μ,4) se usan para H₀: μ=0 frente a H₁: μ≠0. ¿Qué regla tiene región crítica bilateral simétrica si c>0?",
      "options": [
        "x̄<c",
        "x̄>c",
        "|x̄|<c",
        "|x̄|≥c"
      ],
      "correct": "d",
      "explanation": "La región de rechazo incluye las dos colas alejadas de cero."
    },
    {
      "id": "HIP-FUND-024",
      "topic": "nivel y tamaño",
      "difficulty": "intermediate",
      "question": "Nueve observaciones i.i.d. N(μ,4). Bajo H₀: μ=0, una regla bilateral rechaza si x̄≤−1.5 o x̄≥a. ¿Qué a da tamaño 0.05?",
      "options": [
        "1.500",
        "1.025",
        "−1.185",
        "1.185"
      ],
      "correct": "d",
      "explanation": "El error estándar es 2/3. Resta P₀(x̄≤−1.5) de 0.05 y usa la probabilidad restante en la cola superior. Da a≈1.18474."
    },
    {
      "id": "HIP-FUND-025",
      "topic": "región crítica",
      "difficulty": "intermediate",
      "question": "Para nueve observaciones i.i.d. N(μ,4), rechazamos H₀: μ=0 si |x̄|≥c. ¿Cuál es c para α=0.05?",
      "options": [
        "1.097",
        "1.307",
        "−1.097",
        "−1.307"
      ],
      "correct": "b",
      "explanation": "El valor es (2/3)z₀.₉₇₅≈1.30664, con 0.025 en cada cola."
    },
    {
      "id": "HIP-FUND-026",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Nueve observaciones i.i.d. N(μ,4). Rechazamos si x̄≤−1.5 o x̄≥1.18474. ¿Qué potencia tiene la regla bajo μ=−1?",
      "options": [
        "0.227",
        "0.773",
        "0.950",
        "0.050"
      ],
      "correct": "a",
      "explanation": "La suma de las dos colas con media −1 y desviación estándar 2/3 es aproximadamente 0.227."
    },
    {
      "id": "HIP-FUND-027",
      "topic": "potencia",
      "difficulty": "intermediate",
      "question": "Nueve observaciones i.i.d. N(μ,4). Se rechaza H₀: μ=0 cuando |x̄|≥1.30664. ¿Qué potencia tiene el contraste bajo μ=2?",
      "options": [
        "0.2270",
        "0.1492",
        "0.8508",
        "0.9500"
      ],
      "correct": "c",
      "explanation": "Se suman las dos colas con μ=2 y error estándar 2/3. La cola derecha aporta casi toda la potencia."
    },
    {
      "id": "HIP-FUND-028",
      "topic": "p-valor",
      "difficulty": "intermediate",
      "question": "Nueve observaciones i.i.d. N(μ,4) dan x̄=1.5. Para H₀: μ=0 frente a H₁: μ≠0, ¿qué p-valor y decisión corresponden a α=0.05?",
      "options": [
        "0.0122 y no rechazar",
        "0.9756 y no rechazar",
        "0.0244 y no rechazar",
        "0.0244 y rechazar"
      ],
      "correct": "d",
      "explanation": "El estadístico tipificado es 2.25. Al sumar las dos colas se obtiene aproximadamente 0.02445."
    },
    {
      "id": "HIP-FUND-029",
      "topic": "diseño",
      "difficulty": "intermediate",
      "question": "Para el contraste normal bilateral de H₀: μ=0 con varianza conocida y nivel fijo, ¿qué sucede al aumentar n?",
      "options": [
        "Disminuye el umbral de |x̄| y aumenta la potencia en cada μ≠0 fijo",
        "Aumenta el umbral y disminuye la potencia",
        "El umbral se mantiene fijo y el tamaño sube",
        "La potencia se obtiene del p-valor observado"
      ],
      "correct": "a",
      "explanation": "El umbral es z₁₋α/₂ σ/√n. En la escala normal tipificada, el desplazamiento del efecto fijo crece en valor absoluto como √n."
    },
    {
      "id": "HIP-FUND-030",
      "topic": "diseño",
      "difficulty": "intermediate",
      "question": "Para planificar una muestra con potencia objetivo en un efecto de referencia, ¿qué debe fijarse antes de observar los datos?",
      "options": [
        "El p-valor, α y el efecto",
        "La potencia, el p-valor y la decisión",
        "α, la potencia objetivo y el efecto de referencia",
        "La potencia en H₀ y la decisión"
      ],
      "correct": "c",
      "explanation": "El tamaño muestral se planifica a partir del riesgo de tipo I, un efecto relevante y la probabilidad objetivo de detectarlo."
    },
    {
      "id": "HIP-FUND-031",
      "topic": "intervalo de confianza",
      "difficulty": "intermediate",
      "question": "Un contraste bilateral se obtiene por inversión de un intervalo central del 95%. El intervalo observado es [0.4,1.3]. ¿Qué ocurre al contrastar θ₀=0 al 5%?",
      "options": [
        "No se rechaza porque el intervalo es bilateral",
        "Se rechaza porque 0 queda fuera del intervalo",
        "Se decide según el punto medio del intervalo",
        "El contraste tiene p-valor 0.05 exacto"
      ],
      "correct": "b",
      "explanation": "El intervalo reúne los valores puntuales que el contraste correspondiente no rechaza."
    },
    {
      "id": "HIP-FUND-032",
      "topic": "nivel y tamaño",
      "difficulty": "intermediate",
      "question": "Sea T∼Bin(10,p). Para H₀: p≤0.5, la regla de cola derecha T≥8 tiene tamaño 0.0546875. ¿Qué procedimiento sí controla un nivel nominal de 0.05?",
      "options": [
        "Mantener T≥8 y redondear a 0.05",
        "Ampliar la región a T≥7",
        "Cambiar a T≥9, de tamaño 0.0107422",
        "Calibrar T≥8 exclusivamente bajo p=0.6"
      ],
      "correct": "c",
      "explanation": "La cola derecha alcanza el máximo bajo H₀ en p=0.5; al subir el umbral a 9, ese máximo queda por debajo de 0.05."
    }
  ]
};
