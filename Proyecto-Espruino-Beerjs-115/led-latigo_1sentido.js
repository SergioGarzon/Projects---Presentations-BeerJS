const leds = [D4, D5, D18, D19, D21, D22, D23, D13, D12, D14];

let posicion = 0;  

leds.forEach(pin => pin.write(0));

setInterval(function() {
  
  if (posicion != leds.length) {    
    leds[posicion].write(1); 
    posicion++;
  } else {
    leds.forEach(pin => pin.write(0));
    posicion = 0;
  }

}, 25);
