function calculerProfit() { let montant 
    = 
    document.getElementById('montantInput').value; 
    let resultatDiv = 
    document.getElementById('resultat');
    
    if (montant > 0) { let gain = 
        montant * 1.15; // Calcul de 15% 
        de profit resultatDiv.innerHTML 
        = "Résultat : " + 
        gain.toFixed(2) + " $ (Profit 
        inclus)"; 
        resultatDiv.style.color = 
        "#00ff00";
    } else {
        alert("Pascal, entre un montant 
        valide !");
    }
}
console.log("Système Pascal Investit 
chargé avec succès.");
