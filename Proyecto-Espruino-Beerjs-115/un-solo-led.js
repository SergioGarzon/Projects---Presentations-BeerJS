var on = false;
setInterval(function() {
  on = !on;
  D4.write(on);
}, 500);

