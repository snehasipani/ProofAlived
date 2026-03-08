const metrics = {

  oracleRuns: 0,

  assetsChecked: 0,

  assetsAtRisk: 0,

  importanceRuns: 0
};

function increment(key) {

  if(metrics[key] !== undefined){
    metrics[key]++;
  }
}

function getMetrics(){
  return metrics;
}

module.exports = {
  metrics,
  increment,
  getMetrics
};