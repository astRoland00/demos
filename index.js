function enter() {
    let code  = document.querySelector("input").value
    if (code == '0809') {
        window.open('/main.html','_self')
    }else{
        alert("Belépés elutasítva")
    }
}