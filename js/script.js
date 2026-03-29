const frm = document.getElementById('frm');
const res1 = document.getElementById('res1');
const res2 = document.getElementById('res2');
const res3 = document.getElementById('res3');
const btn = document.getElementById('btn');
const divRes = document.getElementById('divRes');

btn.addEventListener('click', () => {
    //Entrada de Dados
    const medicamento = frm.medicamento.value;
    const preco = Number(frm.preco.value);

    //Validação
    if(medicamento === '' || preco === 0){
        alert('Preencha os campos!')
        return;
    }
    //Processamento de Dados
    const precoPromo = Math.floor(preco) * 2;
    const desconto = (preco - Math.floor(preco)) * 2;

    //Saida dos dados
    divRes.style.display = 'block';
    res1.innerHTML = `Promoção de: <span class="medicamentoCor">${medicamento}</span>`;
    res2.innerHTML = `Leve 2 por: <span class="precoCor">R$${precoPromo.toFixed(2)}</span>`;
    res3.innerHTML = `Economia de: <span class="medicamentoCor">R$${desconto.toFixed(2)}</span> centavos`;

    //Limpar os campos
    frm.reset();

    /*frm.medicamento.value = '';
    frm.preco.value = '';*/

});

