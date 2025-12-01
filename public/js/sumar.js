var btn_sumar = document.getElementById('btn_sumar');

btn_sumar.addEventListener('click',function(event){
    let n1 = document.getElementById('txt_numero_1').value;
    let n2 = document.getElementById('txt_numero_2').value;

    let resultado = parseFloat(n1) + parseFloat(n2);
    
    let txt_area_resultado = document.getElementById('txt_resultado_sumar');
    txt_area_resultado.innerHTML=resultado.toFixed(2);
    
});