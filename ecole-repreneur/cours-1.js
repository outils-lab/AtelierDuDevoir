/* École du repreneur : contenu des cours (1/4)
   Chaque matière : id, bloc, t (titre), d (à quoi ça sert), seule/prep/toi (ce que fait l'IA), ask (questions à lui poser), l (leçons)
   Chaque leçon : id, t, o (objectif), x (cours), cas, ex [énoncé, corrigé], ia, q [[question, [réponses], n° de la bonne, explication]] */
window.COURS = [];

COURS.push({id:'entreprise', bloc:'Comprendre', t:'Entreprise', d:"Comment une boîte vit, gagne de l'argent et qui gravite autour.",
seule:["Résumer un texte de loi ou un contrat en langage simple","Dessiner le parcours complet d'une affaire à partir de tes explications"],
prep:["Comparer deux formes de société pour ton cas","Lister les questions à poser à un avocat ou à un expert-comptable"],
toi:["Choisir la forme de la société, avec un professionnel","Choisir les gens qui t'entourent"],
ask:["Voici les étapes d'une affaire chez nous. À laquelle est-ce que je perds du temps ou de l'argent ?","Explique-moi la différence entre SARL et SAS pour un repreneur seul, avec les conséquences sur ma protection sociale."],
l:[
{id:'e1', t:"Le trajet de l'argent", o:"Suivre une affaire de la première demande jusqu'à l'argent en banque.",
x:`Une métallerie ne vend pas des portails. Elle vend des **heures de travail** et de la **matière transformée**, et elle avance l'argent en attendant d'être payée.
# Les 8 étapes d'une affaire
- **Demande** : le client appelle, tu visites, tu prends les cotes.
- **Devis** : tu estimes la matière, les heures d'atelier, les heures de pose.
- **Commande** : devis signé, acompte encaissé.
- **Étude** : plan, liste de débit, validation du client.
- **Achat** : acier, quincaillerie, vitrage. L'argent sort.
- **Atelier** : débit, assemblage, soudure, finition. Les salaires sortent.
- **Pose** : transport, chantier, réception signée.
- **Facture et encaissement** : l'argent rentre, parfois 60 jours plus tard.
# Où l'argent se perd
Presque toujours aux mêmes endroits : une cote fausse, un devis trop bas, des heures de pose oubliées, une reprise non facturée, une facture envoyée trois semaines trop tard.
Retiens l'idée : **le bénéfice se décide au devis, il se perd à l'atelier et à la pose, il se touche à l'encaissement.**`,
cas:"Tu vas suivre l'**Atelier Bertin**, une métallerie inventée pour ce cours : 7 salariés (3 à l'atelier, 2 poseurs, 1 métreur-dessinateur, 1 assistante) et le patron. 900 000 € de chiffre d'affaires par an.",
ex:["Un escalier est commandé le 1er mars avec 30 % d'acompte. L'acier est payé le 30 mars, la pose finit le 20 avril, la facture part le 10 mai, le client paie à 45 jours. Quand l'argent rentre-t-il, et qu'est-ce que le patron aurait pu améliorer sans travailler plus ?","L'argent rentre vers le **24 juin**, presque 4 mois après la commande. La facture aurait pu partir le 20 avril, le jour de la réception : 20 jours de gagnés, gratuitement."],
ia:"Elle peut suivre chaque affaire et te prévenir toute seule : « pose finie depuis 2 jours, facture pas envoyée ».",
q:[["À quel moment se décide surtout le bénéfice d'une affaire ?",["Au moment du devis","Au moment de la facture","Au moment de la déclaration d'impôt"],0,"Un devis trop bas ne se rattrape pas. Ensuite, on ne peut que conserver la marge ou la perdre."],
["La pose est finie et réceptionnée. Que fais-tu en premier côté gestion ?",["Tu attends la fin du mois pour regrouper les factures","Tu envoies la facture le jour même","Tu attends que le client la réclame"],1,"Chaque jour de retard sur la facture est un jour de retard sur l'encaissement."],
["Entre l'achat de l'acier et le paiement du client, qui avance l'argent ?",["La banque, automatiquement","Le fournisseur, toujours","L'entreprise"],2,"C'est toi. C'est ce décalage qu'on apprendra à mesurer : le besoin en fonds de roulement."]]},
{id:'e2', t:"La société et le dirigeant", o:"Distinguer toi, ta société et ton patrimoine.",
x:`Une société est une **personne à part**. Elle a son nom, son compte, ses dettes. L'argent de la société n'est pas le tien, même si tu possèdes 100 % des parts.
# Les deux formes que tu croiseras
| | SARL / EURL | SAS / SASU |
| Le patron s'appelle | Gérant | Président |
| Sa protection sociale | Indépendant s'il est majoritaire | Assimilé salarié |
| Coût des cotisations | Plus faible | Plus élevé, meilleure couverture |
| Ce qu'on achète | Des parts sociales | Des actions |
Le gérant majoritaire et le président n'ont **pas d'assurance chômage** pour ce mandat.
# Ta responsabilité
En principe, tu ne perds que ce que tu as mis dans la société. Trois exceptions à connaître :
- la **caution personnelle** signée à la banque : tu paies si la société ne paie plus ;
- la **faute de gestion** grave ;
- la **responsabilité pénale**, par exemple après un accident du travail.
# L'erreur interdite
Payer une dépense privée avec la carte de la société. C'est un **abus de biens sociaux**, un délit, même si tu es seul associé.`,
cas:"Atelier Bertin est une SARL. M. Bertin en est le gérant et détient toutes les parts. Il se verse 1 000 € par mois et complète avec des dividendes. On verra plus tard pourquoi ce détail change tout au prix de vente.",
ex:["La banque prête 110 000 € à ta société et te demande une caution personnelle de 50 %. La société fait faillite avec 80 000 € encore dus. Que risques-tu ?","Selon la rédaction de l'acte, jusqu'à **40 000 €** (50 % du restant dû), ou jusqu'à 55 000 € si la caution porte sur 50 % du montant de départ. D'où l'importance de lire le contrat, de négocier et de demander une garantie Bpifrance, qui limite souvent la caution."],
ia:"Elle peut relire un acte de caution et te dire en clair ce que tu risques. Elle ne remplace pas l'avocat qui valide.",
q:[["Tu possèdes 100 % de la société. Peux-tu payer tes courses avec sa carte ?",["Oui, c'est ton argent","Non, c'est un abus de biens sociaux","Oui, si tu rembourses en fin d'année"],1,"La société est une personne distincte. Son argent n'est pas le tien."],
["Qu'est-ce qui peut te faire perdre ton patrimoine personnel ?",["La signature d'une caution personnelle","Un mauvais trimestre","Le départ d'un salarié"],0,"La caution fait sauter la barrière entre la société et toi."],
["Quel dirigeant relève en général du régime des assimilés salariés ?",["Le gérant majoritaire de SARL","Le président de SAS","L'associé qui ne travaille pas"],1,"Le président de SAS est assimilé salarié, mais sans assurance chômage."]]},
{id:'e3', t:"Les gens autour de toi", o:"Savoir qui appeler, pour quoi, et ce que ça ne règle pas.",
x:`Un patron de petite boîte ne sait pas tout. Il sait **qui appeler**.
- **Expert-comptable** : comptes annuels, déclarations, paie, conseil. Vois-le tous les trimestres, pas seulement au bilan.
- **Avocat** : rachat, contrats importants, licenciement, litige.
- **Banquier** : crédit, découvert, garanties. On lui parle avant d'avoir un problème.
- **Assureur** : décennale, responsabilité civile, flotte, bâtiment, homme-clé.
- **Notaire** : murs de l'entreprise, régime matrimonial, protection de la famille.
- **Service de santé au travail** : visites, conseils sur les postes.
- **CCI, CMA, syndicat professionnel** : formation, modèles, réseau local.
- **Un autre patron** : souvent le meilleur conseil, et gratuit.
# Bien les utiliser
Arrive avec une question précise et des documents. « Est-ce que je peux embaucher ? » coûte une heure. « Voici ma prévision à 6 mois, est-ce que je peux embaucher un soudeur à 2 300 € brut en avril ? » coûte dix minutes.
**Tu restes le seul à décider.** Un conseil signe un avis, pas ta trésorerie.`,
cas:"Le premier mois, tu prévois quatre rendez-vous : expert-comptable, banquier, assureur, et le plus gros client.",
ex:["Un salarié conteste une sanction, un client refuse de payer 18 000 €, et tu veux acheter une plieuse. Qui appelles-tu pour chacun ?","Sanction : **avocat** en droit social ou syndicat professionnel. Impayé : relance écrite d'abord, puis **avocat ou commissaire de justice**. Plieuse : **expert-comptable** pour l'effet sur les comptes, puis **banquier** ou organisme de crédit-bail."],
ia:"Elle prépare tes rendez-vous : résumé de la situation, questions à poser, documents à apporter. Et après, le compte rendu.",
q:[["À quel rythme voir ton expert-comptable la première année ?",["Une fois, au bilan","Au moins tous les trimestres","Seulement en cas de contrôle"],1,"Au bilan, tu découvres des problèmes vieux d'un an. Chaque trimestre, tu peux encore corriger."],
["Quand parler à ton banquier d'un trou de trésorerie prévu dans deux mois ?",["Maintenant","Le jour du découvert","Jamais, ça l'inquiète"],0,"Un trou annoncé et expliqué se finance. Un trou découvert fait peur."],
["Qui porte la décision finale d'embaucher ?",["L'expert-comptable","Toi","Le banquier"],1,"Les conseils éclairent, le dirigeant décide et assume."]]}
]});

COURS.push({id:'metier', bloc:'Comprendre', t:'Métier', d:"Assez de technique pour comprendre ton atelier, tes devis et ton chef d'atelier.",
seule:["Calculer le poids et la surface à peindre d'une liste de pièces","Traduire une norme ou une fiche technique en langage simple"],
prep:["Vérifier qu'un plan contient toutes les cotes utiles","Proposer un mode opératoire de soudage à faire valider"],
toi:["Contrôler une soudure","Valider une note de calcul de structure : c'est le bureau d'études"],
ask:["Calcule le poids d'acier et la surface à thermolaquer de cette liste de débit.","Pour un portail extérieur en bord de Loire, compare galvanisation, thermolaquage et les deux ensemble."],
l:[
{id:'m1', t:"Les métaux", o:"Reconnaître les trois familles et savoir ce qu'elles changent sur le prix.",
x:`# Acier
Le plus courant. Solide, facile à souder, pas cher, mais il **rouille**. Il faut donc toujours une protection. Nuances courantes : S235 (usage général) et S355 (plus résistant, structures).
# Inox
Résiste à la corrosion, se travaille plus lentement, coûte bien plus cher. **304L** pour l'usage courant, **316L** pour le bord de mer, les piscines, la chimie.
# Aluminium
Trois fois plus léger que l'acier, ne rouille pas, mais se soude plus difficilement et se raye vite.
# Les repères à connaître par cœur
- Acier : **7,85 kg par m² et par mm d'épaisseur**. Une tôle de 5 mm pèse donc 39 kg/m².
- L'acier s'achète au **kilo**, en barres de 6 m le plus souvent. Les **chutes** se paient aussi.
- Ne jamais mélanger outils et poussières d'acier avec l'inox : il se met à rouiller en surface.
- Acier et alu en contact dehors : l'un ronge l'autre. Il faut les isoler.`,
cas:"Atelier Bertin achète 270 000 € de matière par an, soit 30 % du chiffre d'affaires. Une hausse de 10 % de l'acier coûte 27 000 € : la moitié du bénéfice de l'année.",
ex:["Tu as besoin d'une tôle d'acier de 2 m × 1,5 m en 8 mm. Quel poids ? Et à 1,60 €/kg, quel prix ?","Surface 3 m² × 8 mm × 7,85 = **188 kg**. À 1,60 € : **301 €**, avant découpe, chutes et transport."],
ia:"Elle calcule poids, surfaces et chutes d'une liste de débit en quelques secondes, et compare les prix de trois fournisseurs.",
q:[["Quel inox pour une main courante en bord de mer ?",["304L","316L","S355"],1,"Le 316L résiste mieux au sel. Le S355 est un acier, pas un inox."],
["Une tôle d'acier de 1 m² en 10 mm pèse environ :",["27 kg","78 kg","120 kg"],1,"7,85 × 10 = 78,5 kg."],
["Pourquoi séparer l'atelier inox de l'atelier acier ?",["Pour le bruit","Parce que la poussière d'acier fait rouiller l'inox","Parce que c'est obligatoire par la loi"],1,"La contamination par des particules d'acier crée des points de rouille."]]},
{id:'m2', t:"Souder et assembler", o:"Aller au-delà de l'arc que tu connais et savoir quand on utilise quoi.",
x:`Tu connais l'**électrode enrobée** (arc). C'est le procédé 111 : tout terrain, pratique sur chantier, mais lent, avec du laitier à enlever.
| Procédé | Numéro | Pour quoi |
| Électrode enrobée | 111 | Chantier, réparation, extérieur |
| MAG (semi-auto) | 135 | L'acier en atelier : rapide, le plus rentable |
| MIG | 131 | L'aluminium |
| TIG | 141 | Inox et belles finitions : lent et précis |
# Les défauts à repérer
- **Manque de pénétration** : le cordon est posé dessus, il ne tient pas.
- **Porosités** : petits trous, souvent du gaz mal réglé ou du courant d'air.
- **Caniveau** : creux le long du cordon, la pièce casse là.
- **Déformation** : trop de chaleur au même endroit.
# Les qualifications
Un soudeur peut être **qualifié** (norme ISO 9606 pour l'acier et l'aluminium) pour un procédé, une position et une épaisseur donnés. L'attestation a une durée de validité et doit être suivie. Sur les ouvrages de structure, le client la demandera.
# On assemble aussi sans souder
Boulonnage, rivetage, collage, vis. Une pièce boulonnée se galvanise, se transporte et se pose plus facilement.`,
cas:"À l'Atelier Bertin, passer un modèle de garde-corps du TIG au MAG a fait gagner 40 minutes par mètre, sans différence visible une fois peint.",
ex:["Ton chef d'atelier veut faire au TIG un portail en acier qui sera thermolaqué. Quelles questions lui poses-tu ?","« Pourquoi le TIG alors que ce sera peint ? Combien d'heures de plus qu'au MAG ? Est-ce que le devis prévoyait ces heures ? » Tu ne lui apprends pas son métier : tu relies son choix au **temps vendu**."],
ia:"Elle explique un défaut à partir d'une photo et propose des causes possibles. Le contrôle réel reste humain, et par un organisme si c'est de la structure.",
q:[["Quel procédé est en général le plus rentable pour de l'acier en atelier ?",["TIG","MAG","Électrode enrobée"],1,"Le MAG dépose vite et sans laitier à piquer."],
["Un cordon plein de petits trous, c'est :",["Des porosités","Un caniveau","Une surépaisseur"],0,"Souvent un défaut de protection gazeuse."],
["Une qualification de soudeur vaut :",["Pour tous les procédés, à vie","Pour un domaine précis et une durée limitée","Seulement chez l'employeur précédent"],1,"Procédé, position, épaisseur : tout est précisé sur l'attestation, avec un suivi."]]},
{id:'m3', t:"Le parcours d'une pièce", o:"Lire un plan simple et connaître les postes de l'atelier.",
x:`# Les postes, dans l'ordre
- **Étude** : plan, perçages, liste de débit.
- **Débit** : scie, cisaille, laser ou plasma.
- **Usinage** : perçage, pliage, cintrage.
- **Assemblage** : pointage sur gabarit, contrôle des équerrages.
- **Soudure**, puis **meulage et ébavurage**.
- **Finition** : galvanisation, peinture, thermolaquage. Souvent sous-traitée.
- **Contrôle, colisage, départ chantier**.
# Lire un plan
Regarde toujours, dans cet ordre : le **cartouche** (client, indice de révision, échelle, date), les **cotes** en millimètres, les **tolérances**, les **symboles de soudure**, la **finition**. Un atelier qui travaille sur l'ancien indice d'un plan fabrique une pièce fausse et parfaite.
# Les finitions
- **Galvanisation à chaud** : bain de zinc, durée de vie longue, aspect gris. Il faut des **trous d'évent** dans les tubes fermés, sinon ils peuvent exploser dans le bain.
- **Thermolaquage** : poudre cuite au four, toutes les couleurs.
- **Les deux ensemble** : le meilleur dehors, et le plus cher.
La finition sous-traitée ajoute souvent une à trois semaines. **Elle décide de ta date de pose.**`,
cas:"Le plus gros retard de l'an dernier chez Bertin : un portail parti au thermolaquage sans avoir vérifié la taille maximale du four. Il a fallu le couper en deux.",
ex:["Un escalier part à la galvanisation. Cite trois points à vérifier avant le départ.","**Les trous d'évent** et d'écoulement dans tous les tubes fermés, **les dimensions du bain** chez le galvaniseur, et **les filetages** à protéger ou à reprendre. Ajoute le délai de retour confirmé par écrit."],
ia:"Elle génère la liste de débit optimisée à partir du plan et repère les cotes manquantes.",
q:[["Première chose à vérifier avant de lancer une pièce ?",["La couleur","L'indice de révision du plan","Le nom du soudeur"],1,"Fabriquer sur un ancien plan, c'est refaire la pièce."],
["Pourquoi percer des trous d'évent avant galvanisation ?",["Pour alléger","Pour éviter l'explosion et laisser couler le zinc","Pour la décoration"],1,"L'air et l'humidité enfermés se dilatent violemment dans le bain chaud."],
["Qu'est-ce qui fixe souvent la date de pose ?",["Le délai de la finition sous-traitée","La météo","Le délai de paiement"],0,"Une à trois semaines en général, à réserver dès la commande."]]},
{id:'m4', t:"Normes et ouvrages", o:"Savoir quelles règles s'appliquent, et quand demander un calcul.",
x:`# Garde-corps
La norme **NF P01-012** fixe les dimensions de sécurité. Elle a été entièrement révisée fin 2024, et **la nouvelle version s'applique seule depuis le 1er janvier 2026**. La hauteur courante reste d'au moins 1 mètre, les règles sur les vides ont changé. Un plan type de l'ancien patron peut donc être périmé.
# Structures
La norme **EN 1090** concerne les éléments **porteurs** : charpente, poteaux, poutres, certains escaliers et passerelles. Elle impose un contrôle de production, le marquage CE et un certificat. Un garde-corps ou un abri à vélos non porteur n'y est pas soumis.
# Portails automatiques, portes coupe-feu
Règles propres et marquage CE. On ne les improvise pas.
# La règle du patron
- Quelqu'un peut tomber ou être écrasé si ça casse ? **Note de calcul** par un bureau d'études.
- Le client demande une modification qui sort de la norme ? **Refus écrit.**
- Tu gardes les plans, les certificats matière et les photos **10 ans au moins**.`,
cas:"Un client demande à Bertin un garde-corps à câbles horizontaux « comme sur internet ». Le métreur vérifie la norme 2024 avant de chiffrer, pas après.",
ex:["On te demande une mezzanine de stockage de 40 m² dans un entrepôt. Qu'est-ce que tu fais avant de donner un prix ?","C'est **porteur**. Tu demandes la charge au m², tu fais chiffrer la note de calcul par un bureau d'études, tu vérifies que l'entreprise est certifiée **EN 1090** (sinon tu sous-traites ou tu refuses), et tu vérifies que ton assurance couvre cette activité."],
ia:"Elle résume une norme que tu lui fournis et prépare une liste de contrôle. Elle ne signe pas une note de calcul, et elle peut citer une version périmée : vérifie toujours la date.",
q:[["Le catalogue de garde-corps de l'ancien patron date de 2019. Tu fais quoi ?",["Tu l'utilises, il a fait ses preuves","Tu le fais vérifier selon la norme révisée en 2024","Tu ajoutes 10 cm partout"],1,"Depuis le 1er janvier 2026, seule la version révisée doit être utilisée."],
["L'EN 1090 vise surtout :",["Les ouvrages porteurs","Tous les objets en métal","Les outils de l'atelier"],0,"Un garde-corps non porteur n'est pas concerné."],
["Un client veut une solution non conforme et propose de signer une décharge.",["Tu acceptes, tu es couvert","Tu refuses par écrit","Tu acceptes si c'est un ami"],1,"Une décharge ne te protège pas si quelqu'un tombe."]]}
]});
