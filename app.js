class MPNeuron {
  constructor(threshold = 1) {
    this.threshold = threshold;  // Umbral de activación de la neurona
  }

  // #######################################################################
  // MÉTODO MODEL: Calcula si la neurona se activa para una entrada única
  // #######################################################################
  model(x) {
    // Suma todos los valores de entrada (1s y 0s)
    const sum = x.reduce((a, b) => a + b, 0);
    
    // REGLA DE ACTIVACIÓN: 
    // Si la suma >= threshold → retorna 1 (neurona activada)
    // Si la suma < threshold → retorna 0 (neurona no activada)
    return sum >= this.threshold ? 1 : 0;
  }

  // #######################################################################
  // MÉTODO PREDICT: Aplica el modelo a múltiples conjuntos de entradas
  // #######################################################################
  predict(X) {
    // Para cada array de entradas en X, aplica la función model()
    return X.map(x => this.model(x));
  }
}

// #######################################################################
// FUNCIÓN PRINCIPAL: Obtiene valores del HTML y ejecuta la neurona
// #######################################################################
function runNeuron() {
  // Obtiene el valor del threshold desde el input HTML
  const threshold = parseInt(document.getElementById("threshold").value);
  
  // Obtiene y parsea las entradas desde el textarea (debe ser un array de arrays)
  const inputs = JSON.parse(document.getElementById("inputs").value);

  // Crea una nueva instancia de la neurona con el threshold especificado
  const neuron = new MPNeuron(threshold);
  
  // Realiza las predicciones para todas las entradas
  const predictions = neuron.predict(inputs);

  // #######################################################################
  // INTERPRETACIÓN DE RESULTADOS: Convierte números en mensajes legibles
  // #######################################################################
  let mensajes = predictions.map((p, i) => 
    p === 1 
      ? `Entrada ${i+1}: Verdadero (Se activó la neurona) → Suma >= ${threshold}` 
      : `Entrada ${i+1}: Falso (No se activó la neurona) → Suma < ${threshold}`
  );

  // Muestra los resultados en el HTML
  document.getElementById("output").innerHTML = mensajes.join("<br>");
}

