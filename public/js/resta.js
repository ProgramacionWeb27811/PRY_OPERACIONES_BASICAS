var btn_sumar = document.getElementById('btn_restar');

btn_sumar.addEventListener('click',function(event){
    let n1 = document.getElementById('txt_numero_1_resta').value;
    let n2 = document.getElementById('txt_numero_2_resta').value;

    let resultado = parseFloat(n1) - parseFloat(n2);
    
    let txt_area_resultado = document.getElementById('txt_resultado_restar');
    txt_area_resultado.innerHTML=resultado.toFixed(2);
    
});