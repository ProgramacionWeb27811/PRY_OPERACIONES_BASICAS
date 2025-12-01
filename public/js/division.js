var btn_sumar = document.getElementById('btn_division');

btn_sumar.addEventListener('click',function(event){
    let n1 = document.getElementById('txt_numero_1_division').value;
    let n2 = document.getElementById('txt_numero_2_division').value;

    let resultado = parseFloat(n1) / parseFloat(n2);
    
    let txt_area_resultado = document.getElementById('txt_resultado_division');
    txt_area_resultado.innerHTML=resultado.toFixed(2);
    
});