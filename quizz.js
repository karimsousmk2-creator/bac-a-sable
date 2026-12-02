// LE QUIZ

let reponse = (prompt("quel est la date d'aujourd'hui"))
let score=0

if (reponse==="2/12/2026") {score++;
    alert("bonne reponse tu gagne un point ton score est de +"+ score );

}
else {alert ("mauvaise reponse")}

let reponse2 = (prompt("quel temps fait t'il ?"))


if (reponse2==="nuageux") {score++;
    alert("bonne reponse tu gagne un point ton score est de +"+ score );

}
else {alert ("mauvaise reponse")}

let reponse3 = (prompt("quel est la meuilleurs ville ?"))


if (reponse3==="Lyon") {score++;
    alert("bonne reponse tu gagne un point ton score est de +"+ score );

}
else {score=score-1 ;alert ("non - 1 "+score); }




