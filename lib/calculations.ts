export function calculateTransactionCost(layer2Cost:number, layer1Anchor:number, batch:number){
  return layer2Cost + layer1Anchor / batch;
}

export function calculateHybridTPS(orTPS:number, zkTPS:number, sideTPS:number, overhead:number){
  return orTPS + zkTPS + sideTPS - overhead;
}