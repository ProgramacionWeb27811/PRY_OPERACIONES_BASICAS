var btn_calcular = document.getElementById('btn_calcular');

btn_calcular.addEventListener('click',function(event){
    let n1 = document.getElementById('txt_numero_c').value;

    let resultado1 = (parseFloat(n1) * (9/5))+32  ;

    let resultado2 = (resultado1 - 32) *(5/9) ;
    
    let txt_area_resultado1 = document.getElementById('txt_resultado_1');
    let txt_area_resultado2 = document.getElementById('txt_resultado_2');
    
    txt_area_resultado1.innerHTML="°F: " + resultado1.toFixed(2);
    txt_area_resultado2.innerHTML="°C: " + resultado2.toFixed(2);

    
});