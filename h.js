let r = document.getElementById("f");
r.value=0
let t = document.getElementById("d").addEventListener("click",function(){
    const i = r.value
    document.getElementById("a1").textContent=i;
    document.getElementById("a3").textContent=i;
    document.getElementById("a5").textContent=i;
    document.getElementById("a7").textContent=i;
    document.getElementById("a9").textContent=i;
    document.getElementById("a11").textContent=i;
    document.getElementById("a2").textContent=(3.281*i).toFixed(2);
     document.getElementById("a4").textContent=(0.305*i).toFixed(2);
      document.getElementById("a6").textContent=(0.264*i).toFixed(2);
       document.getElementById("a8").textContent=(3.785*i).toFixed(2);
        document.getElementById("a10").textContent=(2.204*i).toFixed(2);
         document.getElementById("a12").textContent=(0.454*i).toFixed(2);
})
