const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("GreeterMOdule", (m) => {
  // If your constructor takes arguments, add them here
  // const unlockTime = m.getParameter("unlockTime", 1893456000);

  const greeter = m.contract("Greeter", []); 
  

  return { greeter };

});