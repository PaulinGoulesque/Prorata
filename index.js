const participant1 = document.getElementById("user1")
const participant2 = document.getElementById("user2")

let loyer = document.getElementById("loyer")
let CompteCommun = document.getElementById("CompteCommun")

// Récupération de l'information 0 participants pour pouvoir la supprimer derrière
let zeroUser = document.querySelector(".zeroUser")
let noUser = document.querySelector(".noUser")

let nomNouveauParticipant = document.getElementById("nomNouveauParticipant")
let ajouterUser = document.getElementById("ajouter")

// let user1 = document.getElementById("user1")
let listeParticipants = document.querySelector(".listeParticipants")
let entree = document.querySelector(".entree")

// définition du compteur d'utilisateur
let nombreParticipant = 0

// On récupère la div
let recap = document.querySelector(".recap")

// On active la touche entrée
nomNouveauParticipant.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        ajouterUser.click();
    }
})

// On écoute le click sur le bouton + pour ajouter un nouveau participant
ajouterUser.addEventListener("click", () => {
    if (nomNouveauParticipant.value===""){
        alert("Les champs vides ne sont pas acceptés.\nMerci de renseigner un nom")
        return
    } else {
        zeroUser.remove()
    }

// création du paragraphe
    let newUser = document.createElement("p")
// ajout de la class pour lui donner le style voulu
    newUser.classList.add("participants")
// Imputation dans le nouveau paragraphe du contenu tapé par le user
    newUser.textContent = nomNouveauParticipant.value
// Ajout dans le code html du paragraphe créé
    listeParticipants.append(newUser)
// Vider le champ input
    nomNouveauParticipant.value=""

// Ajoute un Label + un Input dans la partie Rentrée d'argent

    // Création des divs pour rentrer les salaires
    let divNewUserSalaire = document.createElement("div")
    divNewUserSalaire.classList.add("donneeParticipant")
    entree.append(divNewUserSalaire)
    // création et affichage du label 
    let labelSalaire = document.createElement("label")
    labelSalaire.textContent = "Salaire de " + newUser.textContent
    divNewUserSalaire.append(labelSalaire)
    // création et affichage de l'input 
    let inputSalaire = document.createElement("input")
    nombreParticipant ++
    // ajout de la class et de l'id pour lui donner le style voulu
    inputSalaire.classList.add("salaireX")
    inputSalaire.id= "salaireDe"+newUser.textContent 
    // Ajout du placeholder
    inputSalaire.placeholder = "Montant en €"
    divNewUserSalaire.append(inputSalaire)
}
)

// On récupère le noms des utilisateurs
function recupNomUsers () {
    let nomUsers = document.querySelectorAll(".participants")
    // Création du tableau avec tous les noms
    let nomDesParticipants = Array.from(nomUsers).map(newUser=>(newUser.textContent))
    return nomDesParticipants
}

// On récupère le salaires des utilisateurs
function recupSalaireUsers () {
    let salaireUsers = document.querySelectorAll(".salaireX")
    // Création du tableau avec tous les salaires
    let salairesDesParticipants = Array.from(salaireUsers).map(inputSalaire=>parseFloat(inputSalaire.value))
    return salairesDesParticipants
}


// On récupère les valeurs entrées par l'utilisateur
function recupValeurs () {
    let prixLoyer = parseFloat(loyer.value)
    let CCommun = parseFloat(CompteCommun.value)
    return {prixLoyer, CCommun}
}


// Récupération du bouton
let calculFinal = document.querySelector(".calculFinal")    


// Action d'appuyer sur le bouton déclanche le calcul
calculFinal.addEventListener("click", () => {
    let nomDesParticipants = recupNomUsers ()
    let salairesDesParticipants = recupSalaireUsers ()
    let sommeDesSalaires = salairesDesParticipants.reduce((acc, val) => acc + val, 0)
    let {prixLoyer, CCommun} = recupValeurs ()

    recap.innerHTML=""

    for (i=0 ; i<salairesDesParticipants.length ; i++) {
        if (isNaN(salairesDesParticipants[i])) {
            alert("Merci de renseigner le salaire de " + nomDesParticipants[i])
        } else if (isNaN(prixLoyer)) { 
            alert("Merci de renseigner un loyer.")
        } else if (isNaN(CCommun)) {
            alert("Merci de renseigner un montant à mettre sur le Compte Commun.")
        } else if (salairesDesParticipants[i]===0 || prixLoyer === 0 || CCommun===0) {
            alert("0 n'est pas une valeur acceptée.")

        }
    }
    recupSalaireUsers()
    if (noUser) {
        noUser.remove()
    }

    for (i=0; i<nomDesParticipants.length; i++) {  
    // Ajout user dans récapitulatif
        // Création de la div
        let recapUser = document.createElement("div")
        recap.append(recapUser)
        // Création h3 et imputation du nom de l'utilisateur
        let h3 = document.createElement("h3")
        h3.textContent = nomDesParticipants[i]
        // Création des sous div
        let divLogement = document.createElement("div")
        let divCC = document.createElement("div")
        // Définition de leur class
        divLogement.classList.add("recapPart")
        divCC.classList.add("recapPart")
        // Ajout dans la div principale du recap
        recapUser.append(h3, divLogement, divCC)
        // Création contenu du logement
        let titreLogement = document.createElement("p")
        titreLogement.textContent = "Logement"
        let montantLogement = document.createElement("p")
        montantLogement.textContent = Math.ceil(prixLoyer*(salairesDesParticipants[i]/(sommeDesSalaires))) + " €"
        montantLogement.classList.add("prorataLogement")
        // Ajout dans la div logement
        divLogement.append(titreLogement, montantLogement)
        // Création contenu du Compte Commun
        let titreCC = document.createElement("p")
        titreCC.textContent = "Compte Commun"
        let montantCC = document.createElement("p")
        montantCC.classList.add("prorataCC")
        montantCC.textContent = Math.ceil(CCommun*(salairesDesParticipants[i]/(sommeDesSalaires))) + " €"
        // Ajout dans la div Compte Commun
        divCC.append(titreCC, montantCC)
        }
    }
)
