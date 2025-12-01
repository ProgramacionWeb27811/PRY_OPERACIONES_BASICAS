var btn_sumar = document.getElementById('btn_multiplicar');

btn_sumar.addEventListener('click',function(event){
    let n1 = document.getElementById('txt_numero_1_multiplicacion').value;
    let n2 = document.getElementById('txt_numero_2_multiplicacion').value;

    let resultado = parseFloat(n1) * parseFloat(n2);
    
    let txt_area_resultado = document.getElementById('txt_resultado_multiplicacion');
    txt_area_resultado.innerHTML=resultado.toFixed(2);
    
});