window.questionData.banks["unit10.js"] = {
  "unit": "Unidad_10",
  "questions": [
    {
      "id": "HIP-CONST-001",
      "topic": "nivel y potencia",
      "difficulty": "intermediate",
      "question": "Una regla tiene Pθ(rechazo)=0.02 en un valor nulo y 0.045 en otro, los únicos de Θ₀. ¿Cuál es su tamaño?",
      "options": [
        "0.02",
        "0.0325",
        "0.045",
        "0.065"
      ],
      "correct": "c",
      "explanation": "El tamaño es el supremo de la probabilidad de rechazo sobre Θ₀, aquí el mayor de los dos valores."
    },
    {
      "id": "HIP-CONST-002",
      "topic": "nivel y potencia",
      "difficulty": "intermediate",
      "question": "En n>1 observaciones i.i.d. N(μ,1), se contrasta μ=0 frente a μ>0. Dos reglas de cola derecha de nivel α usan X₁ y X̄. ¿Cuál tiene mayor potencia para μ>0?",
      "options": [
        "La de X₁",
        "La de X̄",
        "Ambas tienen la misma para todo μ",
        "Depende del p-valor observado"
      ],
      "correct": "b",
      "explanation": "Al tipificar, el desplazamiento bajo μ>0 es μ para X₁ y √n μ para X̄. El mismo cuantil nulo da más potencia a la segunda."
    },
    {
      "id": "HIP-CONST-003",
      "topic": "Neyman–Pearson",
      "difficulty": "intermediate",
      "question": "Para dos hipótesis simples, definimos R(x)=f₁(x)/f₀(x). Si un umbral de R alcanza el tamaño α, ¿qué región propone el lema?",
      "options": [
        "R grande",
        "R cerca de uno",
        "R pequeño",
        "Cualquier región de tamaño α tiene la misma potencia"
      ],
      "correct": "a",
      "explanation": "El lema concentra la región crítica en las observaciones que ofrecen la mayor verosimilitud relativa de la alternativa."
    },
    {
      "id": "HIP-CONST-004",
      "topic": "Neyman–Pearson",
      "difficulty": "intermediate",
      "question": "Con ocho ensayos Bernoulli i.i.d., H₀: p=0.5 y H₁: p=0.75. ¿Qué región crítica alcanza tamaño 9/256 y sigue el orden de la razón de verosimilitudes?",
      "options": [
        "T≤1",
        "T≥6",
        "T=6",
        "T≥7"
      ],
      "correct": "d",
      "explanation": "La razón aumenta con el número de éxitos T. Bajo H₀, la cola T≥7 tiene masa (8+1)/2⁸."
    },
    {
      "id": "HIP-CONST-005",
      "topic": "discreción y optimalidad",
      "difficulty": "intermediate",
      "question": "Con S∼Poisson(20) bajo H₀, P₀(S≥29)=0.03433 y P₀(S≥28)=0.05248. La razón de verosimilitudes aumenta con S. ¿Qué garantiza el lema para la regla no aleatorizada S≥29?",
      "options": [
        "Que su tamaño es 0.05",
        "Que es óptima a su tamaño efectivo 0.03433",
        "Que incumple el nivel 0.05",
        "Que tiene potencia 0.03433 bajo H₁"
      ],
      "correct": "b",
      "explanation": "La regla es un umbral de la razón y maximiza potencia entre los contrastes con tamaño ≤0.03433. También respeta el tope nominal 0.05."
    },
    {
      "id": "HIP-CONST-006",
      "topic": "discreción y optimalidad",
      "difficulty": "intermediate",
      "question": "Se rechaza siempre si S>k. Bajo H₀, P₀(S>k)=0.03 y P₀(S=k)=0.04. Para alcanzar α=0.05, ¿con qué probabilidad se debe rechazar en S=k?",
      "options": [
        "0.02",
        "0.05",
        "0.50",
        "0.75"
      ],
      "correct": "c",
      "explanation": "La aleatorización añade γ×0.04 al tamaño. Resolver 0.03+γ×0.04=0.05 da γ=0.50."
    },
    {
      "id": "HIP-CONST-007",
      "topic": "razón generalizada",
      "difficulty": "intermediate",
      "question": "¿Qué se maximiza en el denominador de Λ en un contraste de razón de verosimilitudes generalizada?",
      "options": [
        "La verosimilitud sobre el espacio paramétrico completo",
        "La verosimilitud solo en Θ₀",
        "La probabilidad del p-valor bajo H₀",
        "La potencia solamente en Θ₁"
      ],
      "correct": "a",
      "explanation": "El cociente compara el mejor ajuste permitido por H₀ con el mejor ajuste sobre el modelo completo."
    },
    {
      "id": "HIP-CONST-008",
      "topic": "razón generalizada",
      "difficulty": "intermediate",
      "question": "En dos muestras independientes Poisson, los tamaños son 10 y 15 y las sumas 30 y 30. Para el GLR de igualdad de tasas, ¿qué estimación usa el modelo nulo común?",
      "options": [
        "2",
        "2.5",
        "3",
        "2.4"
      ],
      "correct": "d",
      "explanation": "Bajo la restricción, se maximiza la verosimilitud conjunta: la tasa común es (30+30)/(10+15)."
    },
    {
      "id": "HIP-CONST-009",
      "topic": "calibración asintótica",
      "difficulty": "intermediate",
      "question": "Un modelo regular tiene cuatro parámetros libres en total y el modelo nulo anidado tiene dos. Si se cumplen las condiciones de Wilks, ¿qué distribución nula límite tiene −2 log Λ?",
      "options": [
        "χ²₁",
        "χ²₂",
        "χ²₄",
        "N(0,1)"
      ],
      "correct": "b",
      "explanation": "Los grados de libertad son 4−2, la diferencia de dimensiones de los dos modelos."
    },
    {
      "id": "HIP-CONST-010",
      "topic": "calibración asintótica",
      "difficulty": "intermediate",
      "question": "En una multinomial con probabilidades nulas positivas, ¿qué relación tienen G² y X² de Pearson bajo H₀ al crecer n?",
      "options": [
        "Son idénticos para toda muestra",
        "Tienen grados de libertad diferentes",
        "Comparten la ley límite bajo condiciones regulares",
        "Solo G² puede aproximarse por una ji-cuadrado"
      ],
      "correct": "c",
      "explanation": "La expansión cuadrática del contraste de verosimilitudes lleva al estadístico de Pearson como término principal. En muestras finitas pueden diferir."
    },
    {
      "id": "HIP-CONST-011",
      "topic": "permutaciones",
      "difficulty": "intermediate",
      "question": "Tres desviaciones independientes y simétricas bajo H₀ tienen magnitudes (1,2,4). Con T=|suma| y signos observados todos positivos, ¿cuál es el p-valor bilateral de enumeración completa?",
      "options": [
        "1/8",
        "3/8",
        "1/2",
        "2/8"
      ],
      "correct": "d",
      "explanation": "De ocho patrones de signo equiprobables, solo los dos con signos todos iguales dan valor absoluto 7."
    },
    {
      "id": "HIP-CONST-012",
      "topic": "permutaciones",
      "difficulty": "intermediate",
      "question": "Bajo H₀ dos grupos i.i.d. independientes tienen la misma distribución. Hay dos observaciones en A y tres en B. Se enumeran todas las reasignaciones y una sola es tan extrema como la observada. ¿Cuál es el p-valor?",
      "options": [
        "0.05",
        "0.10",
        "0.20",
        "0.50"
      ],
      "correct": "b",
      "explanation": "Existen 5 elige 2 = 10 asignaciones, con el observado incluido entre los valores tan extremos."
    },
    {
      "id": "HIP-CONST-013",
      "topic": "permutaciones",
      "difficulty": "intermediate",
      "question": "Dos grupos independientes tienen una media común bajo H₀, pero pueden tener varianzas diferentes. ¿Qué afirmación es correcta sobre permutar etiquetas para una diferencia de medias sin tipificar?",
      "options": [
        "La igualdad de medias no garantiza la intercambiabilidad",
        "La igualdad de medias garantiza el calibrado finito",
        "Basta con usar todas las permutaciones",
        "Basta con que los tamaños muestrales sean iguales"
      ],
      "correct": "a",
      "explanation": "La permutación exacta de etiquetas exige invariancia bajo el reetiquetado. Con varianzas distintas, la hipótesis de medias iguales por sí sola no la da."
    }
  ]
};
