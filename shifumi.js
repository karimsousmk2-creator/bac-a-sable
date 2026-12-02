// shifumi
// le joueur choisi son signe
// l'ordi choisi son signe
// l'ordi compare les 2 signes
// la pierre gagne le ciseaux
// le ciseaux gagne la feuille
// la feuille gagne la pierre
// celui qui a le plus de point gagne 
// sinon il y a egalite 


//permiere parti
let option = ["pierre", "feuille", "ciseaux"]
let reponse = (prompt("Premiere parti choisi une option entre pierre feuille et ciseau"))
let scoreordi = 0;
let scorejoueur = 0;    
if (reponse === "pierre") {scorejoueur ++ ; alert("l'ordi a fait ciseaux tu a gagné"+scorejoueur); }
else if (reponse === "ciseaux"){alert ("egalité l'ordi a choisi ciseaux aussi");}
else  {scoreordi++ ;alert ("mauvaise reponse l'ordi a fait ciseaux   "+scoreordi); }

//deuxieme parti


let option2 = ["pierre", "feuille", "ciseaux"]
let reponse2 = (prompt("Deuxieme parti choisi une option entre pierre feuille et ciseau"))
if (reponse2 === "feuille") {scorejoueur ++ ; alert("l'ordi a fait pierre tu a gagné"+scorejoueur); }
else if (reponse2 === "pierre"){alert ("egalité l'ordi a choisi pierre aussi");}
else { scoreordi++ ;alert ("mauvaise reponse l'ordi a fait pierre "+scoreordi); }

//derniere parti

let option3 = ["pierre", "feuille", "ciseaux"]
let reponse3 = (prompt("troisieme et derniere choisi une option entre pierre feuille et ciseau"))    
if (reponse3 === "ciseaux") {scorejoueur ++ ; alert("l'ordi a fait feuille tu a gagné"+scorejoueur); }
else if (reponse3 === "feuille"){alert ("egalité l'ordi a choisi feuille aussi");}
else {  scoreordi++; alert ("mauvaise reponse l'ordi a fait feuille "+scoreordi); }


//resultat


if (scoreordi>scorejoueur){alert (`lordinateur a gagné la parti son score est de ${scoreordi}ton score est ${scorejoueur}`);}


else if(scoreordi = scorejoueur) {alert (`egalité personne na gagne ton score et de  ${scorejoueur} le score de l'ordi est de ${scoreordi}`);}


else {alert (`egalité personne na gagne  ${scorejoueur} le score de l'ordi est de ${scoreordi}`);} 


//fallait faire avec math.random / math.floor 