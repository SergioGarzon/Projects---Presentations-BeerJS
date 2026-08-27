const leds = [D4, D5, D18, D19, D21, D22, D23, D13, D12, D14];

let posicion = 0;   
let direccion = 1;  

leds.forEach(pin => pin.write(0));

setInterval(function() {
  leds[posicion].write(0);
  
  posicion += direccion;
  
  if (posicion === leds.length - 1 || posicion === 0) {
    direccion *= -1;
  }
  
  leds[posicion].write(1);

}, 80);
