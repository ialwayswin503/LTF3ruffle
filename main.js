let x;
function Ex() {
      x = Randomizer.NextInt(0, 9);
}
Function Fx() {
const Tx = setInterval(Ex, 100);
}
function hi(e) {
     
  Fx();
   if (e.key === "Enter") {
      document.getElementById("codes").textContent = "ThisIsAnAwesomeCode, WhoSaysWeCantFly, BirdIsTheWord, IBelieveICanFly";
   } else (e.key === "g" || e.key === "G") {
      document.getElementById("codes").textContent = "Why are you gae?";
   } else if (e.key === x) {
     document.getElementById("codes").textContext = "HOW?!";
   }
}
