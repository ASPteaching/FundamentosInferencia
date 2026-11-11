window.questionData.banks["unit7.js"] = {
  "unit": "Unidad_7",
  "questions": [
    {
      "id": "EST-001",
      "topic": "sesgo",
      "difficulty": "intermediate",
      "question": "¿Cuándo es insesgado un estimador T de un parámetro θ?",
      "options": [
        "Cuando mejora al aumentar n",
        "Cuando Eθ(T)=θ para todo θ del modelo",
        "Cuando tiene la menor varianza posible",
        "Cuando su EQM es siempre cero"
      ],
      "correct": "b",
      "explanation": "La insesgadez es una propiedad de su esperanza para todos los valores del parámetro, no de su varianza ni de una estimación aislada."
    },
    {
      "id": "EST-002",
      "topic": "sesgo",
      "difficulty": "intermediate",
      "question": "Para cinco observaciones i.i.d. Poisson(λ), con λ>0, ¿qué regla NO es un estimador insesgado de λ?",
      "options": [
        "X₁",
        "(X₁+2X₂+3X₃+4X₄+5X₅)/15",
        "La media de las cinco observaciones",
        "X₁−X₂−X₃−X₄−X₅"
      ],
      "correct": "d",
      "explanation": "En los tres primeros casos los pesos suman 1. En el último suman −3 y la esperanza es −3λ. Se repara el producto accidental de la segunda opción original."
    },
    {
      "id": "EST-003",
      "topic": "eficiencia",
      "difficulty": "intermediate",
      "question": "Para cuatro observaciones i.i.d. N(μ,σ²), σ²>0, ¿cuál de estos estimadores insesgados de μ tiene menor varianza?",
      "options": [
        "La media de las cuatro",
        "(X₁+2X₂+3X₃+4X₄)/10",
        "X₁",
        "2X₁−(2X₂+X₃+X₄)/4"
      ],
      "correct": "a",
      "explanation": "Las varianzas, divididas por σ², son 1/4, 3/10, 1 y 35/8. Todas las sumas de pesos son 1."
    },
    {
      "id": "EST-004",
      "topic": "verosimilitud",
      "difficulty": "intermediate",
      "question": "¿Cómo se llama el método que elige el parámetro que maximiza la masa o densidad conjunta evaluada en la muestra observada?",
      "options": [
        "Media ponderada",
        "Método de los momentos",
        "Máxima verosimilitud",
        "No existe ese método"
      ],
      "correct": "c",
      "explanation": "La muestra permanece fija y varía el parámetro. En un modelo continuo se maximiza la densidad, no la probabilidad de una muestra puntual."
    },
    {
      "id": "EST-005",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Una muestra de U(0,b) es 1.6,1.8,2.0,2.2,2.4. ¿Cuál es la estimación de b por momentos?",
      "options": [
        "1.6",
        "2.0",
        "2.4",
        "4.0"
      ],
      "correct": "d",
      "explanation": "E(X)=b/2, por lo que b̂=2·media=2·2=4. El máximo muestral 2.4 es otro estimador."
    },
    {
      "id": "EST-006",
      "topic": "eqm",
      "difficulty": "intermediate",
      "question": "Para cinco observaciones i.i.d. Poisson(λ), λ>0, sea S=X₁+2(X₂+X₃−X₄−X₅). ¿Cuál es la afirmación falsa?",
      "options": [
        "S es insesgado para λ",
        "Su EQM es 17λ",
        "Su varianza es λ",
        "S no coincide con el EMV de λ"
      ],
      "correct": "c",
      "explanation": "Los pesos suman 1 y sus cuadrados suman 17: E(S)=λ y Var(S)=EQM(S)=17λ. El EMV es la media."
    },
    {
      "id": "EST-007",
      "topic": "eqm",
      "difficulty": "intermediate",
      "question": "En tres observaciones i.i.d. N(μ,σ²), sean T₁=(X₁+2X₂+3X₃)/6 y T₂=X₁. ¿Cuáles son sus EQM para estimar μ?",
      "options": [
        "0 y 0",
        "σ²/6 y σ²",
        "7σ²/18 y σ²",
        "6 y 1"
      ],
      "correct": "c",
      "explanation": "Ambos son insesgados. La suma de cuadrados de pesos de T₁ es (1+4+9)/36=7/18; la de T₂ es 1."
    },
    {
      "id": "EST-008",
      "topic": "metodos",
      "difficulty": "intermediate",
      "question": "Una moneda se lanza 50 veces independientemente y da 29 caras. ¿Cuáles son las estimaciones de máxima verosimilitud y momentos de P(cara)?",
      "options": [
        "Ambas son 29/50",
        "EMV=29/50 y momentos=21/50",
        "EMV=29/50 y momentos=42/50",
        "EMV=21/50 y momentos=42/50"
      ],
      "correct": "a",
      "explanation": "Para Bernoulli, ambos métodos dan la proporción muestral de éxitos, 29/50=.58."
    },
    {
      "id": "EST-009",
      "topic": "consistencia",
      "difficulty": "intermediate",
      "question": "Si para todo ε>0, Pθ(|Tₙ−θ|>ε) tiende a cero al aumentar n, ¿qué propiedad tiene la sucesión?",
      "options": [
        "Insesgadez necesariamente para todo n",
        "Eficiencia necesariamente",
        "EQM exactamente cero para todo n",
        "Consistencia en probabilidad"
      ],
      "correct": "d",
      "explanation": "Esta es la definición de consistencia. No exige que cada Tₙ sea insesgado ni que el EQM sea cero."
    },
    {
      "id": "EST-010",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "¿Cuál es una ventaja frecuente del método de los momentos?",
      "options": [
        "Siempre produce estimadores insesgados y eficientes",
        "La sencillez de sus ecuaciones en muchos modelos",
        "Nunca produce estimaciones fuera del espacio paramétrico",
        "Es el único método para n<5"
      ],
      "correct": "b",
      "explanation": "Iguala momentos poblacionales y muestrales. Su sencillez no garantiza insesgadez, eficiencia ni respeto automático de restricciones."
    },
    {
      "id": "EST-011",
      "topic": "eficiencia",
      "difficulty": "intermediate",
      "question": "Si T₁ y T₂ son insesgados para el mismo parámetro, ¿qué permite preferir T₁ por menor EQM en un valor θ?",
      "options": [
        "Varθ(T₁)<Varθ(T₂)",
        "Eθ(T₁)<Eθ(T₂)",
        "Solo que una estimación observada sea menor",
        "T₁<T₂ en una muestra concreta"
      ],
      "correct": "a",
      "explanation": "Entre insesgados el EQM coincide con la varianza. Si hay sesgo, deben considerarse también sus cuadrados."
    },
    {
      "id": "EST-012",
      "topic": "sesgo",
      "difficulty": "intermediate",
      "question": "Para una muestra de cuatro observaciones N(μ,100), con μ desconocida, ¿qué regla NO es insesgada para estimar μ en todo el modelo?",
      "options": [
        "X₄",
        "La media",
        "La varianza muestral corregida",
        "(X₁+2X₂+3X₃+4X₄)/10"
      ],
      "correct": "c",
      "explanation": "La varianza corregida tiene esperanza 100, no μ para todo μ. Los otros tres estimadores tienen esperanza μ."
    },
    {
      "id": "EST-013",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Una muestra exponencial es 2.2,3.6,4.0,2.8,3.2. Si α es la escala (media), ¿cuál es su estimación por momentos?",
      "options": [
        "10.376",
        "0.6248",
        "3.16",
        "0.488"
      ],
      "correct": "c",
      "explanation": "La media muestral es 15.8/5=3.16 y E(X)=α. Se explicita escala para evitar confundirla con la tasa."
    },
    {
      "id": "EST-014",
      "topic": "verosimilitud",
      "difficulty": "intermediate",
      "question": "Una muestra exponencial es 2.2,3.6,4.0,2.8,3.2. Si α es la escala (media), ¿cuál es su estimación de máxima verosimilitud?",
      "options": [
        "10.376",
        "0.6248",
        "3.16",
        "0.488"
      ],
      "correct": "c",
      "explanation": "Para la escala exponencial, la log-verosimilitud se maximiza en la media 3.16. La tasa estimada sería su inversa."
    },
    {
      "id": "EST-015",
      "topic": "eqm",
      "difficulty": "intermediate",
      "question": "Para cinco observaciones i.i.d. Poisson(λ), λ>0, sea U=X₁+2X₂+3X₃+4X₄−9X₅ y V=X₁−X₂+X₃−X₄+X₅. ¿Qué afirmación es falsa?",
      "options": [
        "U no es insesgado para λ",
        "Var(U)=111λ",
        "U no coincide con el EMV de λ",
        "V es insesgado y tiene menor varianza que U"
      ],
      "correct": "a",
      "explanation": "Los pesos de U suman 1 y sus cuadrados 111. V tiene suma 1 y suma de cuadrados 5. Se corrige esperanza por varianza en la segunda opción original, que hacía coexistir dos respuestas falsas."
    },
    {
      "id": "EST-016",
      "topic": "eqm",
      "difficulty": "intermediate",
      "question": "Si X₁,X₂,X₃ son exponenciales i.i.d. de escala α y U=X₁+3X₂−2X₃, ¿cuál es su EQM para estimar α?",
      "options": [
        "6α²",
        "15α²",
        "2α",
        "14α²"
      ],
      "correct": "b",
      "explanation": "E(U)=2α, sesgo α y Var(U)=(1+9+4)α²=14α²; el EQM es 15α²."
    },
    {
      "id": "EST-018",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Para dos observaciones i.i.d. U(5,b), b>5, sea U=X₁+X₂−5. ¿Cuál es la afirmación falsa?",
      "options": [
        "U es el estimador de b por momentos",
        "Var(U)=(b−5)²/6",
        "U no coincide con el EMV de b",
        "U tiene sesgo negativo para b"
      ],
      "correct": "d",
      "explanation": "E(U)=2·(5+b)/2−5=b, por lo que es insesgado. Var(U)=2·(b−5)²/12. El EMV es el máximo muestral."
    },
    {
      "id": "EST-019",
      "topic": "metodos",
      "difficulty": "intermediate",
      "question": "¿En qué caso NO coinciden, en general, los estimadores de momentos y máxima verosimilitud?",
      "options": [
        "Escala de una exponencial",
        "Extremo b de U(0,b)",
        "Tasa de una exponencial",
        "Media de una normal con varianza conocida"
      ],
      "correct": "b",
      "explanation": "Para U(0,b), momentos da 2·media y EMV da máximo. En los otros casos ambos métodos coinciden, con las convenciones indicadas."
    },
    {
      "id": "EST-020",
      "topic": "suficiencia",
      "difficulty": "intermediate",
      "question": "¿Qué concepto expresa que un estadístico conserva toda la información de la muestra sobre el parámetro dentro del modelo?",
      "options": [
        "Consistencia",
        "Sesgo",
        "Eficiencia",
        "Suficiencia"
      ],
      "correct": "d",
      "explanation": "La distribución de la muestra condicionada por el estadístico suficiente no depende del parámetro. No implica por sí solo insesgadez ni mínima varianza."
    },
    {
      "id": "EST-021",
      "topic": "comparacion",
      "difficulty": "intermediate",
      "question": "Dos estimadores de μ son insesgados en un modelo normal. En una muestra, T₁ da una estimación 0.6 menor que T₂. ¿Cuál es preferible por EQM con esta información?",
      "options": [
        "T₁ porque su valor es menor",
        "T₂ porque su valor es mayor",
        "Ninguno es insesgado",
        "No hay información suficiente sobre sus varianzas para decidir"
      ],
      "correct": "d",
      "explanation": "La diferencia entre dos valores observados no determina su distribución de muestreo ni sus varianzas."
    },
    {
      "id": "EST-022",
      "topic": "varianza-sesgo",
      "difficulty": "intermediate",
      "question": "Para cuatro observaciones N(μ,100), μ desconocida, ¿cuál de estas reglas tiene menor varianza, sin exigir insesgadez?",
      "options": [
        "X₄",
        "La media",
        "El valor constante 5",
        "(X₁+2X₂+3X₃+4X₄)/10"
      ],
      "correct": "c",
      "explanation": "Una constante tiene varianza cero, pero su sesgo es 5−μ. Minimizar solo varianza puede dar estimadores inadecuados por EQM."
    },
    {
      "id": "EST-023",
      "topic": "eficiencia",
      "difficulty": "intermediate",
      "question": "Para cuatro observaciones N(μ,100), μ desconocida, ¿qué regla tiene menor varianza entre las que son insesgadas para todo μ?",
      "options": [
        "X₄",
        "La media",
        "El valor constante 5",
        "(X₁+2X₂+3X₃+4X₄)/10"
      ],
      "correct": "b",
      "explanation": "Las varianzas de los candidatos insesgados son 100,25 y30. La constante 5 no es insesgada para todo μ."
    },
    {
      "id": "EST-024",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Si X cuenta fracasos antes del primer éxito, P(X=k)=(1−p)^k p para k=0,1,… y 0<p≤1, ¿cuál es el estimador de p por momentos?",
      "options": [
        "1/(media+1)",
        "La media",
        "1/media",
        "La frecuencia relativa de fracasos"
      ],
      "correct": "a",
      "explanation": "E(X)=(1−p)/p, por lo que p=1/[E(X)+1]. La convención de soporte es esencial."
    },
    {
      "id": "EST-025",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Una muestra de tamaño n procede de P(X=k)=(1−p)^k p, k=0,1,…, 0<p≤1. ¿Qué forma expresa el estimador de momentos de p?",
      "options": [
        "La media",
        "La varianza corregida",
        "n/(n+ΣXᵢ)",
        "log(ΣXᵢ)"
      ],
      "correct": "c",
      "explanation": "Es la misma regla 1/(1+media), escrita en función de la suma. Se conserva la repetición original, sin añadir una pregunta."
    },
    {
      "id": "EST-026",
      "topic": "eqm",
      "difficulty": "intermediate",
      "question": "Si X₁,X₂,X₃ son exponenciales i.i.d. de escala α y U=X₁+2X₂−3X₃, ¿cuál es su EQM para estimar α?",
      "options": [
        "0",
        "15α²",
        "6α",
        "14α²"
      ],
      "correct": "b",
      "explanation": "E(U)=0, sesgo −α y Var(U)=(1+4+9)α²=14α². EQM=15α²."
    },
    {
      "id": "EST-027",
      "topic": "momentos",
      "difficulty": "intermediate",
      "question": "Sea fα(x)=(α+1)x^α en 0<x<1, con α>−1. Para dos observaciones, ¿cuál es el estimador por momentos de α?",
      "options": [
        "2/(X₁+X₂)",
        "(X₁+X₂)/2",
        "2(X₁+X₂−1)/(2−X₁−X₂)",
        "(2−X₁−X₂)/log(X₁+X₂)"
      ],
      "correct": "c",
      "explanation": "E(X)=(α+1)/(α+2). Despejando α=(2E(X)−1)/(1−E(X)) y sustituyendo media=(X₁+X₂)/2 se obtiene la tercera opción."
    },
    {
      "id": "EST-028",
      "topic": "eficiencia",
      "difficulty": "intermediate",
      "question": "Al comparar dos estimadores insesgados de un mismo parámetro, ¿qué concepto se refiere a sus varianzas relativas?",
      "options": [
        "Consistencia",
        "Sesgo",
        "Eficiencia relativa",
        "Suficiencia"
      ],
      "correct": "c",
      "explanation": "La eficiencia relativa compara varianzas con una convención explícita del cociente. No describe una realización aislada."
    },
    {
      "id": "EST-029",
      "topic": "sesgo",
      "difficulty": "intermediate",
      "question": "X₁ y X₂ cuentan fracasos antes del quinto éxito, con probabilidad de éxito p. Si U=X₁+X₂ se utiliza para estimar p, ¿cuál es su sesgo?",
      "options": [
        "0",
        "1",
        "2p",
        "(10−10p−p²)/p"
      ],
      "correct": "d",
      "explanation": "Cada variable tiene esperanza 5(1−p)/p. El sesgo de U para p es E(U)−p=10(1−p)/p−p. Puede ser una regla muy poco adecuada y tomar valores fuera de (0,1]."
    },
    {
      "id": "EST-030",
      "topic": "verosimilitud",
      "difficulty": "intermediate",
      "question": "¿Qué afirmación sobre máxima verosimilitud frente a momentos es correcta?",
      "options": [
        "Bajo condiciones regulares, el EMV suele tener buenas propiedades asintóticas, sin garantizar insesgadez finita",
        "El EMV siempre es más sencillo de calcular",
        "Ambos métodos son siempre equivalentes",
        "Momentos siempre tiene menor EQM que el EMV"
      ],
      "correct": "a",
      "explanation": "Las ventajas asintóticas requieren hipótesis y no dan una superioridad universal en sesgo o EQM para muestras finitas. Se repara la afirmación original excesivamente general."
    }
  ]
};
