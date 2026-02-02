
//Partiamo con il dichiarare le variabili 

//chiediamo l'età
const age = prompt('Quanti anni hai?');

console.log(age);


//chiediamo la distanza da percorrere
const distance = prompt('quanti km devi percorrere?');

console.log(distance);


//prezzo al km
const pricekm = 0.21

//prezzo del viaggio
const price = distance * pricekm

//prezzo scontato per i minorenni
const scontoMinorenni = price - price * 20 / 100

//prezzo scontato per gli over 65
const scontoOver = price - price * 40 / 100


if(age < 18)
    {
        scontoMinorenni.toFixed(2)
        console.log(scontoMinorenni.toFixed(2));
        
    }
    else if (age > 65)
    {
        scontoOver.toFixed(2)
        console.log(scontoOver.toFixed(2));
        
    }
    else{
        price.toFixed(2)
        console.log(price.toFixed(2));
        
    }





