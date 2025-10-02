calcular.addEventListener ('click', function(){
    let largura = larguraFop.value.replaceAll(',' , '.');
    let altura = alturaFop.value.replaceAll(',' , '.');
    let fop = altura * largura;

    if (fop <= 0) {
        texto.innerHTML = "<span>ERRO! Número Inválido!</span>";
    } else if (fop <= 100) {
        if (acucar.checked && gordura.checked && sodio.checked){
            var area = fop * 0.07;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 1.5561, 4.404); //CONTA PRECISANDO DE AJUSTE
            h_chamada(8.5158, 1, 9.919);
            mostrarImg();
        } else if (acucar.checked && gordura.checked || gordura.checked && sodio.checked || sodio.checked && acucar.checked) {
            var area = fop * 0.0525;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 1.1847, 4.404); //CONTA PRECISANDO DE AJUSTE
            h_chamada(6.4284, 1, 9.919);
            mostrarImg();
        } else if (acucar.checked || gordura.checked || sodio.checked) {
            var area = fop * 0.035;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 0.8096, 4.404);
            h_chamada(4.3406, 1, 9.919);
            mostrarImg();
        } else {
            texto.innerHTML = "<span>ERRO! Marque uma opção a cima!</span>";
        };
    } else {
        if (acucar.checked && gordura.checked && sodio.checked){
            var area = fop * 0.04;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 1.5561, 4.404); //CONTA PRECISANDO DE AJUSTE
            h_chamada(8.5158, 1, 9.919);
            mostrarImg();
        } else if (acucar.checked && gordura.checked || gordura.checked && sodio.checked || sodio.checked && acucar.checked) {
            var area = fop * 0.03;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 1.1847, 4.404); //CONTA PRECISANDO DE AJUSTE
            h_chamada(6.4284, 1, 9.919);
            mostrarImg();
        } else if (acucar.checked || gordura.checked || sodio.checked) {
            var area = fop * 0.02;
            texto.innerHTML = "Tamanho do selo: " + area.toFixed(2) + 'cm<sup>2</sup>';
            v_chamada(1, 0.8096, 4.404);
            h_chamada(4.3406, 1, 9.919);
            mostrarImg();
        } else {
            texto.innerHTML = "<span>ERRO! Marque uma opção a cima!</span>";
        };

    };

    function h_chamada (h_fatorLargura, h_fatorAltura, h_fatorFonte) {
            var areaOriginal = h_fatorLargura * h_fatorAltura; //LARGURA X ALTURA
            var k = Math.sqrt(area / areaOriginal); //RAIZ QUADRADA DA DIVISÃO
            var larguraSelo = h_fatorLargura * k;
            var alturaSelo = k;
            console.log(k);
            var tamanhoFonte = k * h_fatorFonte;
            h_textoLargura.innerHTML = larguraSelo.toFixed(3) + 'cm';
            h_textoAltura.innerHTML = alturaSelo.toFixed(3) + 'cm';
            h_textoFonte.innerHTML = tamanhoFonte.toFixed(2) + 'pt';
    };

    function v_chamada (v_fatorLargura, v_fatorAltura, v_fatorFonte) {
            var areaOriginal = v_fatorLargura * v_fatorAltura; //LARGURA X ALTURA
            var k = Math.sqrt(area / areaOriginal); //RAIZ QUADRADA DA DIVISÃO
            var larguraSelo = k;
            var alturaSelo = v_fatorAltura * k;
            console.log(k);
            var tamanhoFonte = k * v_fatorFonte;
            v_textoLargura.innerHTML = larguraSelo.toFixed(3) + 'cm';
            v_textoAltura.innerHTML = alturaSelo.toFixed(3) + 'cm';
            v_textoFonte.innerHTML = tamanhoFonte.toFixed(2) + 'pt';
    };
  
    function mostrarImg () {
        var imagens = document.querySelectorAll('.imgfop');
        imagens.forEach(img => { //Percorre essa lista. Para cada imagem (img) encontrada, ele define o style.display como "none".
        img.style.display = "none";
        });

        if (acucar.checked && gordura.checked && sodio.checked) {
            v_4_fop.style.display = "block";
            h_4_fop.style.display = "block";
        } else if (acucar.checked && gordura.checked) {
            v_3_blocoAcucarGordura.style.display = "block";
            h_3_blocoAcucarGordura.style.display = "block";              
        } else if (acucar.checked && sodio.checked) {
            v_3_blocoAcucarSodio.style.display = "block";
            h_3_blocoAcucarSodio.style.display = "block";              
        } else if (gordura.checked && sodio.checked) {
            v_3_blocoGorduraSodio.style.display = "block";
            h_3_blocoGorduraSodio.style.display = "block";              
        } else if (acucar.checked) {
            v_2_blocoAcucar.style.display = "block";
            h_2_blocoAcucar.style.display = "block";
        } else if (gordura.checked) {
            v_2_blocoGordura.style.display = "block";
            h_2_blocoGordura.style.display = "block";            
        } else {
            v_2_blocoSodio.style.display = "block";
            h_2_blocoSodio.style.display = "block";              
        };

    };

});
