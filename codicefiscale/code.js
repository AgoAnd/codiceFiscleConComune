let codiceComune = "";

function esegui() {
    let nome = document.getElementById("n").value.toLowerCase();//maiuscolo
    let cognome = document.getElementById("c").value.toLowerCase();
    let sesso = "";
    let radioSesso = document.getElementsByName("sesso");
    for (let i = 0; i < radioSesso.length; i++) {
        if (radioSesso[i].checked) {
            sesso = radioSesso[i].value;
        }
    }

    let d = document.getElementById("data").value;  
    let consonanti = "";
    let vocali = "";
    let n = "";  
    let c = "";  
    let a = 0;
    let g = 0;
    let m = "";
    let data = new Date(d);
    //NOME
    for (let i = 0; i < cognome.length; i++) {
        let lettera = cognome[i];
        if (lettera != 'a' && lettera != 'e' && lettera != 'i' && lettera != 'o' && lettera != 'u') {
            consonanti += lettera;
        } else {
            vocali += lettera;
        }
    }
    c = (consonanti + vocali + "XXX").substring(0, 3);

    //COGNOME
    let cN = "";
    let vN = "";
    for (let i = 0; i < nome.length; i++) {
        let lettera = nome[i];
        if (lettera != 'a' && lettera != 'e' && lettera != 'i' && lettera != 'o' && lettera != 'u') {
            cN += lettera;
        } else {
            vN += lettera;
        }
    }
    if (cN.length >= 4) {
        n = cN[0] + cN[2] + cN[3];
    } else {
        n = (cN + vN + "XXX").substring(0, 3);
    }

    //ANNO
    let anno = data.getFullYear().toString();
    a = anno[2] + anno[3];

    //MESE
    if (data.getMonth() == 0) m = "A";
    else if (data.getMonth() == 1) m = "B";
    else if (data.getMonth() == 2) m = "C";
    else if (data.getMonth() == 3) m = "D";
    else if (data.getMonth() == 4) m = "E";
    else if (data.getMonth() == 5) m = "H";
    else if (data.getMonth() == 6) m = "L";
    else if (data.getMonth() == 7) m = "M";
    else if (data.getMonth() == 8) m = "P";
    else if (data.getMonth() == 9) m = "R";
    else if (data.getMonth() == 10) m = "S";
    else if (data.getMonth() == 11) m = "T";

    //GIORNO e il SESSO
    let giorno = data.getDate();   
    if (sesso == "m") {
        g = giorno;
    } else {
        g = giorno + 40;
    }
    g = g.toString().padStart(2, "0"); 

    //CCOMUNE DI NASCITA
    let comune = codiceComune;

    //CODICE COMPLETO
    document.getElementById("risultato").value = (c + n + a + m + g + comune).toUpperCase();
}

//SELEZIONE FILE PER TROVARE IL CODICE DEL COMUNE

function showFile(input) {
  let inputfile = input.files[0];
  if (inputfile) {
    let reader = new FileReader();
    reader.readAsText(inputfile);
    reader.onload = function () {
      let testo = reader.result;
      creaSelection(testo);
    };
  }
}

function creaSelection(testo) {
  let select = document.getElementById("mySelect");
  select.innerHTML = "";
  let righe = testo.split("\r\n");

  for (let i = 0; i < righe.length; i++) {
    let parti = righe[i].split(";"); 
    if (parti.length === 2) {
      let option = document.createElement("option");
      option.text = parti[0] + ";" + parti[1];
      option.value = parti[1];
      select.add(option);
    }
  }

  select.onchange = function () {
    codiceComune = this.value;        
    document.getElementById("out").value = codiceComune;
  };
}