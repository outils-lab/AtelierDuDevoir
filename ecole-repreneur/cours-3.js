/* École du repreneur : contenu des cours (3/4) — vendre, parler, produire, encadrer */
COURS.push({id:'commercial', bloc:'Vendre et parler', t:'Commercial', d:"Trouver des clients, les comprendre, vendre au bon prix.",
seule:["Relancer les devis","Trier les appels d'offres qui te correspondent","Préparer une fiche sur un prospect professionnel","Tenir à jour le suivi des affaires"],
prep:["Rédiger le mémoire technique","T'entraîner à négocier en jouant le client","Écrire les mails de prospection"],
toi:["La visite et la poignée de main","Le prix plancher","Le choix des clients à garder"],
ask:["Joue un architecte qui trouve mon devis 15 % trop cher. Je réponds, et tu me corriges.","Quels devis de plus de 5 000 € n'ont pas été relancés depuis 10 jours ?","Lis cet appel d'offres : est-ce qu'il est pour nous, et quels sont les pièges ?"],
l:[
{id:'v1', t:"Connaître ses clients", o:"Choisir pour qui tu travailles.",
x:`| Client | Avantage | Inconvénient |
| Particulier | Paie vite, bonne marge | Beaucoup de visites, petits montants |
| Architecte | Beaux ouvrages, fidélité | Exigeant, décisions longues |
| Entreprise générale | Volume | Prix tirés, paiement long, pénalités |
| Industriel | Régulier, peu de concurrence | Exige réactivité et sécurité |
| Collectivité | Paie sûrement | Dossiers, délais, procédures |
# Le danger numéro un
**Un client qui pèse plus de 25 à 30 % de tes ventes te tient.** S'il part, tu licencies. Regarde ce chiffre avant tout rachat.
# Trier ses clients
Fais la liste avec trois colonnes : chiffre d'affaires, marge réelle, délai de paiement. Tu découvriras souvent que ton plus gros client n'est pas le meilleur.
# Ta carte à jouer
Les exploitants de sites et d'infrastructures achètent de la **sécurité** autant que du métal : garde-corps, crinolines, passerelles, platelages, protections de machines. Un patron qui parle prévention, plan de prévention et accès en hauteur y est crédible tout de suite.`,
cas:"Chez Bertin, un promoteur représente 34 % des ventes, paie à 75 jours et laisse 4 % de marge. C'est le client le plus visible, et le moins rentable.",
ex:["Un client fait 34 % de tes ventes. Tu veux descendre sous 20 % en deux ans sans le perdre. Comment ?","Tu ne le lâches pas : **tu fais grandir les autres**. Par exemple 2 visites d'industriels par semaine et 3 architectes suivis de près. En parallèle, tu renégocies ses prix sur les nouveaux chantiers, et tu refuses les moins rentables."],
ia:"Elle classe tes clients par marge et délai de paiement, et te propose des entreprises locales qui ressemblent aux meilleurs.",
q:[["À partir de quel poids un client devient-il dangereux ?",["5 %","25 à 30 % des ventes","60 % des ventes"],1,"Son départ mettrait la boîte en danger."],
["Le meilleur client est forcément :",["Le plus gros","Celui qui laisse de la marge et paie à l'heure","Le plus ancien"],1,"Le volume sans marge occupe l'atelier pour rien."],
["Un industriel achète surtout :",["Le prix le plus bas","De la réactivité et de la sécurité","Une belle brochure"],1,"Un arrêt de production lui coûte bien plus que ton devis."]]},
{id:'v2', t:"La visite et la découverte", o:"Poser les bonnes questions avant de parler prix.",
x:`On ne vend pas en parlant. On vend en **écoutant**.
# Avant
Regarde l'adresse, le bâtiment, le site internet du client. Prends mètre, laser, appareil photo, échantillons de finition.
# Les 7 questions
- « Qu'est-ce qui vous amène à faire ces travaux **maintenant** ? »
- « Qu'est-ce qui serait un problème pour vous ? »
- « Qui décide avec vous ? »
- « Pour quand en avez-vous besoin, et pourquoi cette date ? »
- « Vous avez une idée du budget ? »
- « Vous avez déjà eu d'autres propositions ? »
- « Sur quoi allez-vous choisir ? »
# Pendant
Note les mots exacts du client. S'il dit « ma fille a failli tomber », ton devis parlera de sécurité, pas d'acier S235.
# À la fin
Annonce la suite : **« Vous avez le devis jeudi, et je vous appelle lundi à 18 h pour en parler. Ça vous va ? »** Un rendez-vous fixé vaut dix relances.`,
cas:"Deux devis au même prix. Le client choisit Bertin parce qu'il a rappelé le lundi comme promis. L'autre n'a jamais rappelé.",
ex:["Un particulier ouvre par : « C'est combien le mètre de garde-corps ? » Ta réponse ?","« Ça va de… à… selon la finition et la pose. Pour vous donner un vrai prix, dites-moi : c'est pour un balcon, un escalier ? Vous avez des enfants en bas âge ? » Tu donnes une **fourchette honnête** et tu reviens au besoin."],
ia:"Dicte tes notes en remontant dans la voiture : elle en fait un compte rendu, la liste des cotes manquantes et le brouillon du devis.",
q:[["Pendant une première visite, tu devrais surtout :",["Présenter ton entreprise","Écouter et poser des questions","Donner un prix ferme"],1,"Tu dois comprendre avant de proposer."],
["« Qui décide avec vous ? » sert à :",["Être poli","Savoir qui convaincre","Gagner du temps"],1,"Vendre à quelqu'un qui ne décide pas, c'est vendre pour rien."],
["À la fin de la visite, il faut :",["Fixer le prochain rendez-vous","Attendre qu'il rappelle","Baisser le prix"],0,"Tu gardes la main sur la suite."]]},
{id:'v3', t:"Négocier", o:"Défendre son prix sans perdre le client.",
x:`# Avant de négocier, trois chiffres
- **Ton prix** : celui du devis.
- **Ton plancher** : en dessous, tu dis non. Tu le fixes au bureau, pas devant le client.
- **Tes contreparties** : ce que tu peux enlever ou demander.
# La règle
**Jamais une remise sans contrepartie.** Sinon, le client pense que ton premier prix était gonflé.
« Je peux descendre à 7 200 € si on part sur une finition standard », ou « si vous versez 40 % d'acompte », ou « si vous me laissez choisir la semaine de pose ».
# « Vous êtes trop cher »
- Ne te justifie pas. Demande : **« Trop cher par rapport à quoi ? »**
- Compare ce qui est compris : pose, finition, norme, assurance, délai.
- Tais-toi après avoir donné ton prix.
# Ce que coûte une remise
Sur une vente à 10 000 € avec 1 000 € de bénéfice, une remise de 5 % enlève 500 €. **Tu as donné la moitié de ton bénéfice.**`,
cas:"Un acheteur demande 8 % « comme d'habitude ». Le repreneur découvre que l'ancien patron gonflait ses devis de 8 % pour les lui rendre. Il garde le système un an, puis passe à des prix nets.",
ex:["Vente à 8 000 €, coût de revient 7 000 €. Le client veut 10 % de remise. Que te reste-t-il, et que proposes-tu ?","10 % = 800 €. Il te resterait **200 €** sur 1 000 €. Tu proposes plutôt une **autre version** : finition plus simple ou pose par le client, à 7 300 €, sans toucher à ta marge."],
ia:"Excellent sparring-partner : demande-lui de jouer un acheteur difficile, puis de noter tes réponses.",
q:[["Un client demande une remise. Tu réponds :",["D'accord, 5 %","« Je peux, si… »","Non, sans explication"],1,"Toujours une contrepartie."],
["Marge de 1 000 € sur 10 000 €. Une remise de 5 % enlève :",["5 % du bénéfice","50 % du bénéfice","0,5 % du bénéfice"],1,"500 € sur 1 000 €."],
["Quand fixer ton prix plancher ?",["Devant le client","Avant le rendez-vous","Après la signature"],1,"À froid, avec tes chiffres."]]},
{id:'v4', t:"Prospecter et suivre", o:"Remplir le carnet de commandes régulièrement.",
x:`# Le tableau des affaires
Chaque affaire est dans une case : **contact, visite, devis envoyé, relancé, gagné, perdu**. Tu regardes ce tableau chaque semaine.
# Les chiffres à suivre
- **Taux de transformation** : devis gagnés ÷ devis envoyés. Vers 30 à 40 %, c'est sain pour beaucoup de métiers sur mesure. À 80 %, tu es sans doute trop bas en prix.
- **Carnet de commandes** : en semaines de travail pour l'atelier. Sous 6 semaines, tu prospectes. Au-delà de 16, tu montes les prix ou tu recrutes.
# Où trouver des clients
- **Les anciens clients** : le plus rentable. Appelle tous ceux des 3 dernières années.
- **Les prescripteurs** : architectes, maçons, menuisiers, syndics, bureaux de contrôle.
- **La recommandation** : demande-la à la réception, quand le client est content.
- **La fiche Google** avec de vraies photos et de vrais avis.
- **Les industriels** : appel au responsable maintenance ou sécurité.
# La discipline
**2 heures par semaine, le même jour, même quand le carnet est plein.** Les commandes d'aujourd'hui viennent des appels d'il y a trois mois.`,
cas:"À la reprise, 41 devis dormaient sans relance. En deux semaines d'appels : 6 commandes, 38 000 €.",
ex:["Tu envoies 20 devis de 5 000 € par mois et tu en gagnes 6. Quel est ton taux ? Que rapporte un point de plus par une meilleure relance ?","6 ÷ 20 = **30 %**. Un point de plus = 0,2 devis, soit **1 000 € par mois** et 12 000 € par an. Relancer est l'activité la mieux payée de l'entreprise."],
ia:"Les relances et la mise à jour du tableau : 100 % automatisables. L'appel aux anciens clients : elle prépare la liste et l'historique, tu décroches.",
q:[["Tu gagnes 80 % de tes devis. Cela veut sans doute dire que :",["Tu es excellent","Tu es trop bas en prix","Tes devis sont trop longs"],1,"Quand presque tout le monde dit oui, il y a de la marge pour monter."],
["Quand prospecter ?",["Quand le carnet est vide","Toutes les semaines","Une fois par an"],1,"L'effet arrive plusieurs mois après."],
["Le meilleur moment pour demander une recommandation :",["À la réception du chantier réussi","Au moment du devis","Lors d'un litige"],0,"Le client est content et le voit devant lui."]]},
{id:'v5', t:"Marchés publics", o:"Savoir si tu dois y aller, et comment.",
x:`Mairies, écoles, départements, hôpitaux : ils achètent beaucoup de métallerie et finissent par payer.
# Les seuils à connaître
- Travaux sous **100 000 € HT** en 2026 : l'acheteur peut commander **sans publicité ni mise en concurrence**. Le seuil passe à **140 000 € HT au 1er janvier 2027**.
- Au-dessus : publicité et consultation.
Conséquence : pour les petits marchés, **se faire connaître avant** compte plus que répondre à des annonces.
# Le dossier
- Le **règlement de consultation** : à lire en premier, avec les critères de notation.
- Le **CCTP** : la technique. Le **CCAP** : l'administratif, les pénalités, les délais.
- Ta réponse : prix, **mémoire technique**, attestations fiscales et sociales, assurances, références.
# Le mémoire technique
Il pèse souvent 40 à 60 % de la note. Pas de copier-coller : parle de **leur** chantier. Accès, sécurité des élèves, bruit, phasage, équipe, qualité.
# Y aller ou pas ?
Oui si : c'est ton métier, tu as la place, tu as visité, tu as des références. Sinon, passe. Un dossier prend 1 à 3 jours.
Après un refus, **demande ta note et celle du gagnant**. C'est ton droit, et c'est de la formation gratuite.`,
cas:"Pour les barrières d'une école, Bertin gagne en étant 6 % plus cher : son mémoire prévoyait la pose pendant les vacances et un plan de circulation.",
ex:["La mairie d'à côté veut refaire des garde-corps pour environ 60 000 € HT. Aucune annonce publiée. Que fais-tu ?","C'est sous le seuil : la mairie peut choisir directement. Tu appelles les **services techniques**, tu proposes une visite, tu laisses un dossier avec photos, références et assurances. Elle peut demander plusieurs devis : sois dans la liste."],
ia:"Elle surveille les annonces, trie, résume le dossier en une page et rédige 80 % du mémoire. Tu ajoutes le terrain et tu vérifies chaque promesse.",
q:[["Que lire en premier dans un appel d'offres ?",["Le règlement de consultation","Le plan de situation","Le journal local"],0,"Il donne les critères et les pièces à fournir."],
["À partir du 1er janvier 2027, le seuil sans mise en concurrence pour les travaux est de :",["40 000 € HT","140 000 € HT","1 million d'euros"],1,"Il était de 100 000 € HT en 2026."],
["Tu perds un marché. Le bon réflexe :",["Ne plus jamais répondre","Demander les notes et les raisons","Baisser tes prix de 20 %"],1,"Tu apprends exactement où tu as perdu des points."]]}
]});

COURS.push({id:'communication', bloc:'Vendre et parler', t:'Communication', d:"Parler juste à l'équipe, aux clients, à la banque.",
seule:["Rédiger mails, courriers, réponses aux avis","Faire les comptes rendus","Préparer les publications avec tes photos"],
prep:["Préparer un discours ou une réunion","Répéter une conversation difficile"],
toi:["Dire les choses en face","Tenir parole","Relire avant d'envoyer"],
ask:["Je dois annoncer que la prime est reportée. Aide-moi à le dire clairement et sans langue de bois.","Joue mon chef d'atelier vexé. Je te parle, tu réagis comme lui.","Rends ce mail plus court et moins agressif."],
l:[
{id:'k1', t:"Parler à l'équipe", o:"Être clair, régulier et crédible.",
x:`Dans une petite boîte, tout le monde voit tout. Le silence du patron est toujours interprété, et **toujours en mal**.
# Les trois rendez-vous
- **Tous les jours, 5 minutes debout** : qui fait quoi, ce qui bloque, le danger du jour. Tu connais, c'est ton quart d'heure sécurité en plus court.
- **Toutes les semaines, 20 minutes** : planning, chantiers finis, prévu et réel.
- **Tous les trimestres, 1 heure** : où va l'entreprise, avec quelques vrais chiffres.
# Donner une consigne
**Quoi, pour quand, à quel niveau, et pourquoi.** Puis demande : « Redis-moi comment tu vas t'y prendre. » Tu verras tout de suite ce qui n'est pas passé.
# Reconnaître
Précis et rapide : « Le raccord de l'escalier de l'école, je ne vois pas la reprise. Beau travail. » Vaut mieux que « c'est bien les gars ».
# Une mauvaise nouvelle
Dis-la **vite, en premier, sans détour**. Les faits, ce que ça change pour eux, ce que tu fais, quand tu en reparles. Puis tu réponds aux questions. « Je ne sais pas encore, je vous le dis vendredi » est une bonne réponse, si tu le dis vraiment vendredi.`,
cas:"Le premier jour de la reprise, l'équipe n'a que trois questions en tête : est-ce que je garde mon travail, mon salaire, et est-ce qu'il connaît le métier ?",
ex:["Prépare tes trois premières phrases le jour de la reprise.","Par exemple : « Bonjour à tous, je reprends l'entreprise à partir d'aujourd'hui. **Vos contrats, vos salaires et votre ancienneté ne changent pas.** Je ne suis pas soudeur, je ne vais pas faire semblant : j'ai besoin de vous, et cette semaine je prends une demi-heure avec chacun pour vous écouter. »"],
ia:"Elle t'aide à préparer et à répéter. Mais ne lis jamais un texte d'IA devant l'équipe : ils le sentent.",
q:[["Tu ne connais pas encore la réponse à une question de l'équipe :",["Tu improvises","Tu dis que tu ne sais pas et quand tu répondras","Tu changes de sujet"],1,"Et tu tiens la date."],
["Vérifier qu'une consigne est comprise :",["« C'est bon ? »","« Redis-moi comment tu vas faire »","Un mail"],1,"À « c'est bon ? », tout le monde répond oui."],
["Une mauvaise nouvelle se dit :",["À la fin, après les bonnes","En premier et clairement","Par affichage"],1,"L'enrober crée de la méfiance."]]},
{id:'k2', t:"Conflits et clients mécontents", o:"Désamorcer sans céder sur tout.",
x:`# Le client mécontent : 5 étapes
- **Laisse-le finir.** Ne coupe pas, même s'il a tort.
- **Reformule** : « Si je comprends bien, la porte frotte depuis trois semaines et personne n'est revenu. »
- **Reconnais l'effet**, pas forcément la faute : « Je comprends que ce soit pénible. »
- **Dis ce que tu fais et quand** : « Je passe demain à 17 h. »
- **Rappelle après** pour vérifier.
Un client bien traité après un problème est souvent plus fidèle qu'un client sans problème.
# Atelier contre pose
Le conflit classique : « Ils ont mal fabriqué », « Ils ont mal posé ». Presque toujours, il manque une **information**. Mets-les devant la pièce, ensemble, et pose une seule question : « Qu'est-ce qui aurait dû être écrit sur le plan pour que ça n'arrive pas ? »
# Entre deux salariés
Vois-les **séparément** d'abord, puis ensemble. Parle des faits et des règles de travail, pas du caractère. Termine par un accord précis.
# Les avis en ligne
Réponds à tous, en trois phrases, calmement. Tu n'écris pas pour le client fâché, mais pour **les cent autres qui liront**.`,
cas:"Depuis qu'un poseur valide chaque plan d'escalier avant fabrication, les reprises chez Bertin ont été divisées par trois.",
ex:["Avis 1 étoile : « Trois semaines de retard, jamais prévenu. » C'est vrai. Que réponds-tu ?","« Bonjour, vous avez raison : nous avons eu du retard et nous aurions dû vous prévenir. Depuis, nous appelons chaque client dès qu'une date bouge. Je vous appelle demain pour vérifier que tout est en ordre. Le gérant. » Pas d'excuse, pas d'attaque."],
ia:"Elle rédige la réponse à froid quand toi, tu es à chaud. Relis, et enlève ce qui sonne faux.",
q:[["Un client en colère a tort. Tu commences par :",["Lui prouver qu'il a tort","L'écouter jusqu'au bout et reformuler","Lui faire une remise"],1,"Personne n'écoute un argument avant de s'être senti écouté."],
["Un conflit entre atelier et pose vient le plus souvent :",["Du caractère des gens","D'une information manquante","Du salaire"],1,"Cherche ce qui aurait dû être écrit."],
["À qui parles-tu en répondant à un avis négatif ?",["Au client fâché seulement","Aux futurs clients","À ton concurrent"],1,"Ils jugent ton calme et ton sérieux."]]},
{id:'k3', t:"La banque, l'image, les écrits", o:"Être crédible à l'extérieur.",
x:`# Le banquier
Il n'aime pas les surprises. Une fois par trimestre, envoie-lui une page : chiffre d'affaires, carnet, trésorerie, faits marquants. Le jour où tu auras besoin de lui, il te connaîtra.
Présente une demande dans cet ordre : **combien, pour quoi, comment je rembourse, qu'est-ce qui se passe si ça va moins bien.**
# Ton image locale
Pour une petite métallerie, quatre choses suffisent :
- une **fiche Google** à jour, avec photos et avis ;
- un **site simple** : ce que tu fais, où, des réalisations, un téléphone ;
- des **camions propres** et un panneau sur les chantiers ;
- **10 belles photos** par trimestre, prises au téléphone, avant et après.
Demande l'accord du client avant de publier une photo de chez lui.
# Écrire un mail qui sert
- L'objet dit tout : « Escalier école : accord attendu avant jeudi ».
- La demande est dans la **première phrase**.
- Un sujet par mail.
- Ce qui compte juridiquement est écrit : accords, retards, réserves, modifications.
**Un accord oral sur un chantier n'existe pas.** Envoie toujours un mail : « Suite à notre échange de ce matin, je confirme que… »`,
cas:"Un maître d'ouvrage conteste un supplément de 2 600 €. Le mail de confirmation envoyé le jour même règle l'affaire en dix minutes.",
ex:["Le client te dit au téléphone : « OK pour repousser la pose au 12. » Que fais-tu dans l'heure ?","Un mail : « Bonjour, suite à votre appel de ce jour, je confirme le report de la pose au 12, **à votre demande**. Le délai contractuel est décalé d'autant. » Tu te protèges des pénalités de retard."],
ia:"Mails de confirmation dictés en deux phrases, page trimestrielle pour la banque, textes du site : elle fait tout, tu relis.",
q:[["Un accord donné par téléphone, tu le :",["Gardes en tête","Confirmes par mail dans la journée","Notes sur un post-it"],1,"En cas de litige, seul l'écrit compte."],
["Devant le banquier, tu commences par :",["Combien et pour quoi","L'histoire de l'entreprise","Les problèmes du secteur"],0,"Il doit comprendre la demande dès la première minute."],
["Dans un mail, la demande se place :",["À la fin","Dans la première phrase","En pièce jointe"],1,"Beaucoup de gens ne lisent pas plus loin."]]}
]});

COURS.push({id:'production', bloc:'Produire et encadrer', t:'Production', d:"Faire tourner l'atelier et les chantiers sans courir partout.",
seule:["Refaire le planning quand une date bouge","Rappeler les contrôles périodiques des machines","Comparer les offres de fournisseurs","Sortir les écarts d'heures"],
prep:["Le dossier de pose","La liste d'achats groupés","L'analyse d'un goulot"],
toi:["Aller voir l'atelier tous les jours","Arbitrer les priorités","Vérifier une cote sur place"],
ask:["J'ai un chantier urgent de 60 heures d'atelier. Qu'est-ce que je décale, et qui je dois prévenir ?","Où est mon goulot en ce moment ?","Compare ces trois offres d'acier, transport et délais compris."],
l:[
{id:'p1', t:"Planning et goulot", o:"Savoir ce qui limite vraiment ta production.",
x:`# Le goulot
Dans tout atelier, **un poste limite tous les autres**. Souvent la soudure, l'étude ou la pose. Une heure gagnée ailleurs ne sert à rien. Une heure perdue au goulot est perdue pour toute l'entreprise.
Comment le trouver : cherche **le poste devant lequel le travail s'entasse**.
# Que faire du goulot
- Il ne s'arrête jamais par manque de pièces, de plan ou de gaz.
- Il ne fait que son travail : un soudeur qualifié ne balaie pas et ne décharge pas le camion.
- On lui donne d'abord les pièces **vraiment** urgentes.
- Si ça ne suffit pas : sous-traiter, former quelqu'un, puis investir. Dans cet ordre.
# Le planning qui marche
- À la **semaine**, visible par tous.
- On ne charge qu'à **80 à 85 %**. Le reste absorbe l'imprévu.
- On planifie à l'envers, depuis la date de pose : pose, retour de finition, soudure, débit, achat, plan validé.
- Un chantier ne démarre pas si **tout** n'est pas prêt : plan signé, matière, quincaillerie. Une pièce à moitié faite bloque de la place et de l'argent.`,
cas:"Chez Bertin, on croyait manquer de soudeurs. En fait, ils attendaient les plans deux jours par semaine. Le goulot, c'était l'étude.",
ex:["Étude : 30 h de capacité, 42 h demandées. Soudure : 105 h de capacité, 90 h demandées. Pose : 70 h, 60 h demandées. Où est le goulot, et que fais-tu ?","**L'étude** : 42 h demandées pour 30. Embaucher un soudeur ne changerait rien. Tu sous-traites 12 h de plans, ou tu crées des **plans types** pour les ouvrages courants."],
ia:"Elle recalcule le planning à chaque imprévu et montre la charge par poste. Tu gardes l'arbitrage : elle ne sait pas quel client est sur le point de partir.",
q:[["Le goulot se repère :",["Au poste où le travail s'accumule","Au poste le plus bruyant","Au salaire le plus élevé"],0,"Le tas de pièces en attente ne ment pas."],
["Tu gagnes une heure sur un poste qui n'est pas le goulot :",["Tu livres plus vite","Ça ne change presque rien à la sortie","Tu doubles la marge"],1,"La sortie dépend du poste le plus lent."],
["Un planning se remplit à :",["100 %","80 à 85 %","50 %"],1,"À 100 %, le premier imprévu décale tout."]]},
{id:'p2', t:"Préparer un chantier", o:"Réussir la pose avant de partir.",
x:`Une heure de préparation à l'atelier évite souvent **trois heures** sur chantier.
# Le dossier de pose
- Adresse, contact, horaires, stationnement, code d'accès.
- Plan à jour et photos du support.
- Nature du support : béton, brique, placo, bois. **Ça décide des chevilles.**
- Liste du matériel, de la quincaillerie, des EPI.
- Temps prévu.
- Risques : hauteur, réseaux, amiante dans les bâtiments anciens, autres entreprises.
- Moyens d'accès : échafaudage, nacelle et autorisation de conduite.
# Le départ
Une seule règle : **on coche la liste, on ne fait pas confiance à sa mémoire**. La cheville oubliée coûte deux heures à deux personnes, soit 340 €.
# La fin
- Nettoyage, retouches, essai.
- **Réception signée** avec ou sans réserves, le jour même.
- Photos.
- Retour au bureau : les heures, et ce qu'on ferait autrement.
# La réception, un mot qui vaut de l'or
C'est elle qui déclenche les garanties, la facture finale et le compte à rebours de la retenue de garantie. **Pas de réception, pas de solde.**`,
cas:"Deux poseurs roulent 1 h 15, et découvrent que la dalle a été carrelée depuis le relevé : 12 mm de trop. Une photo demandée la veille aurait suffi.",
ex:["Calcule le coût d'un aller-retour perdu : 2 poseurs, 2 h 30 de route aller-retour, 1 h sur place, 75,60 € de coût horaire.","2 × 3,5 h × 75,60 = **529 €**, sans compter le carburant et le client déçu."],
ia:"Elle génère le dossier de pose et la liste de chargement à partir du devis et des photos, et envoie la veille un message de confirmation au client.",
q:[["Pourquoi connaître le support avant de partir ?",["Pour choisir les fixations","Pour la couleur","Pour la TVA"],0,"Une cheville à béton ne tient pas dans du placo."],
["Que déclenche la réception signée ?",["Les garanties et la facture finale","L'acompte","Le permis de construire"],0,"D'où l'importance de la faire signer le jour même."],
["Une visite inutile à deux coûte de l'ordre de :",["50 €","500 €","5 000 €"],1,"Et une journée de planning bousculée."]]},
{id:'p3', t:"Achats, stock, sous-traitance", o:"Acheter mieux sans dormir sur du stock.",
x:`Chez Bertin, matière et sous-traitance font 330 000 €. **Gagner 3 % sur les achats rapporte 9 900 €**, autant que de vendre 100 000 € de plus à 10 % de marge.
# Acheter
- Deux ou trois fournisseurs d'acier, mis en concurrence chaque trimestre.
- Compare le prix **rendu** : transport, coupe, minimum de commande, délai.
- Regroupe les commandes par semaine.
- Un **bon de commande** écrit avec le prix, toujours.
- Prix volatils ? Demande une validité écrite et cale tes devis dessus.
# Le stock
Le stock, c'est de l'argent posé par terre. Garde les profils courants et la visserie. Le reste s'achète à l'affaire. Une **étagère de chutes** triée et étiquetée, utilisée en premier.
# Sous-traiter
Galvanisation, laquage, découpe laser, parfois la pose. Avant de confier un travail :
- contrat écrit, prix, délai, qualité attendue ;
- attestation d'assurance décennale et **attestation de vigilance Urssaf**, à redemander tous les 6 mois à partir de 5 000 € ;
- sur un chantier, faire **accepter le sous-traitant** par le client.
Sans attestation, tu peux devoir payer les cotisations de ton sous-traitant à sa place.`,
cas:"Bertin a 35 000 € de stock, dont 9 000 € de profils que personne n'a touchés depuis quatre ans. Vendus à la ferraille, ils en valent 1 200.",
ex:["Fournisseur A : 1,52 €/kg, livraison 90 €. Fournisseur B : 1,60 €/kg, livré gratuitement. Commande de 800 kg. Qui choisis-tu ?","A : 1 216 + 90 = **1 306 €**. B : **1 280 €**. B est moins cher sur cette commande. Au-dessus de 1 125 kg, A repasse devant : regrouper change la réponse."],
ia:"Comparer des offres et surveiller les attestations qui expirent : 100 % pour elle.",
q:[["Un stock qui dort, c'est :",["De la sécurité","De l'argent immobilisé","Un gain fiscal"],1,"Il manque dans ta trésorerie et perd de la valeur."],
["Que demander à un sous-traitant tous les 6 mois ?",["Son bilan","L'attestation de vigilance Urssaf","Son permis de conduire"],1,"À partir de 5 000 € de prestations."],
["Pour comparer deux fournisseurs, on regarde :",["Le prix au kilo","Le prix rendu, délai compris","Le catalogue"],1,"Transport et coupe peuvent inverser le classement."]]},
{id:'p4', t:"Machines et entretien", o:"Décider quand réparer, louer ou acheter.",
x:`# L'entretien
- Un **carnet** par machine.
- L'entretien simple par l'opérateur : nettoyage, graissage, contrôle visuel.
- Les **vérifications périodiques obligatoires** : ponts roulants et appareils de levage, chariots, presses, compresseurs, électricité. Une vérification manquante après un accident, c'est la responsabilité du patron.
# Acheter, louer, sous-traiter
Pose-toi trois questions :
- Combien d'**heures par an** sera-t-elle utilisée ?
- Est-elle au **goulot** ?
- Qui sait s'en servir, et si cette personne part ?
# Le calcul
Une plieuse coûte 50 000 €, soit 5 000 € par an sur 10 ans, plus 1 500 € d'entretien. Aujourd'hui, le pliage est sous-traité pour 14 000 € par an. En interne, il prendra 60 heures, soit 4 536 € de main-d'œuvre.
Gain : 14 000 − 5 000 − 1 500 − 4 536 = **environ 3 000 € par an**. C'est positif, mais long à rembourser. Ce qui peut décider : le délai gagné.
# Au rachat
Fais l'inventaire machine par machine : âge, état, conformité, carnet. Une machine non conforme à remplacer, ça se **déduit du prix**.`,
cas:"Le cédant annonce « parc machines en bon état ». La plieuse de 1994 n'a pas de protection conforme : 28 000 € à prévoir la première année.",
ex:["Une nacelle se loue 180 € par jour. L'acheter coûterait 32 000 € sur 8 ans, plus 1 600 € d'entretien par an. À partir de combien de jours par an l'achat devient-il intéressant ?","Coût annuel : 4 000 + 1 600 = 5 600 €. 5 600 ÷ 180 = **31 jours par an**. En dessous, tu loues."],
ia:"Rappels de vérification et simulation achat contre location : à automatiser.",
q:[["Qui est responsable si une vérification obligatoire n'a pas été faite ?",["Le fabricant","L'employeur","Le salarié"],1,"C'est l'employeur qui doit fournir un équipement conforme."],
["Une machine utilisée 15 jours par an :",["S'achète","Se loue ou se sous-traite","Se vole"],1,"Le coût fixe ne serait jamais amorti."],
["Une machine non conforme découverte avant un rachat :",["Se négocie sur le prix","S'ignore","Annule la vente d'office"],0,"Chiffre la remise en conformité et déduis-la."]]}
]});

COURS.push({id:'rh', bloc:'Produire et encadrer', t:'Équipe et RH', d:"Recruter, encadrer, recadrer, dans les règles.",
seule:["Rédiger une annonce","Préparer le livret d'accueil","Rappeler les échéances : essai, visites, habilitations, entretiens"],
prep:["Trames d'entretien","Projet de courrier, à faire valider","Explication d'un bulletin de paie"],
toi:["Choisir une personne","Recadrer","Décider d'une sanction, avec un avocat si c'est grave"],
ask:["Explique-moi ce bulletin ligne par ligne, et combien le salarié coûte vraiment.","Prépare la trame d'un entretien de recadrage pour des retards répétés.","Quelles échéances RH dans les 60 jours ?"],
l:[
{id:'r1', t:"Recruter et garder", o:"Trouver des bons, et leur donner envie de rester.",
x:`Les soudeurs et les métalliers sont rares. **C'est toi qui passes l'entretien autant qu'eux.**
# L'annonce
Salaire affiché, horaires réels, type d'ouvrages, secteur des chantiers, grand déplacement ou non. Les annonces floues attirent peu.
# Où chercher
Tes propres salariés (prime de cooptation), CFA et lycées professionnels, agences d'intérim, France Travail, AFPA, anciens salariés.
# L'entretien et l'essai
- Des questions sur des faits : « Raconte-moi un chantier qui s'est mal passé. Qu'est-ce que tu as fait ? »
- Un **essai professionnel** court à l'atelier : lire un plan, faire un assemblage.
- Interdit : santé, grossesse, religion, syndicat, vie privée.
# Les formalités
- **Déclaration préalable à l'embauche** avant le premier jour.
- Contrat écrit, visite médicale, mutuelle, registre du personnel.
- **Carte BTP** si l'entreprise fait du chantier.
# Garder
Les gens partent rarement pour 50 €. Ils partent parce que le matériel est mauvais, le planning change tout le temps, ou que personne ne les écoute. **Un bon chef d'atelier perdu coûte plus de six mois de salaire.**`,
cas:"Chez Bertin, le chef d'atelier a 58 ans et tout dans la tête. Le repreneur lui propose de former un successeur avec une prime sur deux ans.",
ex:["Un soudeur à 2 300 € brut reçoit une offre à 2 500 €. Tu fais quoi ?","D'abord, tu parles : **qu'est-ce qui le fait partir ?** Puis tu compares : 200 € brut coûtent environ 3 300 € par an avec les cotisations. Le remplacer coûte des mois de recherche, de formation et de retard. S'il est bon, tu peux t'aligner. Mais regarde l'effet sur les autres salaires."],
ia:"Annonce, tri des CV sur des critères écrits, trame d'entretien. Le choix reste humain, et tu ne lui donnes pas les données personnelles sans précaution.",
q:[["La déclaration préalable à l'embauche se fait :",["Avant le début du travail","Dans le mois","À la fin de l'essai"],0,"Sinon, c'est du travail dissimulé."],
["Quelle question est interdite en entretien ?",["« Savez-vous lire un plan ? »","« Êtes-vous syndiqué ? »","« Pourquoi quitter votre poste ? »"],1,"L'activité syndicale relève de la vie personnelle et de la discrimination."],
["Le premier levier pour garder un bon salarié :",["Écouter pourquoi il partirait","Le menacer","Attendre"],0,"Le salaire n'est souvent qu'une des raisons."]]},
{id:'r2', t:"Contrats, paie et obligations", o:"Connaître les bases du droit du travail côté patron.",
x:`# La convention collective
Une métallerie peut relever de la **métallurgie** ou du **bâtiment**, selon son activité principale. Ça change les salaires minimaux, les primes, les trajets, les congés. Dans le bâtiment, les congés passent par une **caisse de congés payés**. Regarde le code IDCC sur un bulletin de paie.
# Les seuils
| Effectif | Ce qui change |
| 1 salarié | Document unique, registre, affichages, visites médicales, mutuelle |
| 11 | **CSE** à mettre en place (11 salariés pendant 12 mois de suite) |
| 50 | Beaucoup d'obligations nouvelles |
Avec 9 ou 10 salariés, embaucher en dépassant 11 se prépare.
# Lire une paie
Brut → cotisations salariales → net → impôt prélevé. Et à côté, les cotisations patronales : la partie que le salarié ne voit pas.
# Les rendez-vous obligatoires
L'**entretien de parcours professionnel** a remplacé l'entretien professionnel : dans l'année qui suit l'embauche, puis tous les 4 ans, sauf accord différent. Il parle d'évolution et de formation, pas d'évaluation.
# Quand tu rachètes
Les contrats de travail **continuent tels quels** : ancienneté, salaire, avantages. Tu hérites aussi des litiges et des usages, comme une prime versée chaque Noël.`,
cas:"Une prime de 300 € est versée chaque décembre depuis 12 ans sans être écrite nulle part. C'est un usage : le repreneur ne peut pas l'arrêter du jour au lendemain.",
ex:["Tu as 10 salariés et tu veux en embaucher 2. Quel seuil franchis-tu et que dois-tu prévoir ?","Tu passes à 12, donc **au-dessus de 11**. Si cela dure 12 mois consécutifs, tu organises l'élection d'un **CSE** : temps, réunions, heures de délégation. Un CSE bien animé fait remonter les problèmes avant qu'ils n'explosent."],
ia:"Elle explique un bulletin et tient l'agenda des échéances. La paie elle-même : cabinet ou logiciel spécialisé, trop de règles changent.",
q:[["À partir de combien de salariés faut-il un CSE ?",["5","11","50"],1,"11 salariés pendant 12 mois consécutifs."],
["Après un rachat, l'ancienneté des salariés :",["Repart à zéro","Est conservée","Est divisée par deux"],1,"Les contrats se poursuivent."],
["L'entretien de parcours professionnel a lieu, sauf accord :",["Tous les ans","Dans l'année de l'embauche puis tous les 4 ans","Jamais en dessous de 50 salariés"],1,"Nouvelle règle issue de la loi du 24 octobre 2025."]]},
{id:'r3', t:"Encadrer et recadrer", o:"Dire non, corriger, sans casser la relation.",
x:`Tu as déjà encadré. La différence ici : il n'y a personne au-dessus. **Ce que tu laisses passer devient la règle.**
# Déléguer
Le bon niveau dépend de la personne : à un débutant, tu montres ; à un confirmé, tu fixes le résultat ; à ton chef d'atelier, tu donnes l'objectif et tu fais confiance. Puis tu contrôles **au moment convenu**, pas toutes les heures.
# Recadrer : la méthode en 5 phrases
Seul à seul, dans les 48 heures, à froid.
- **Le fait** : « Mardi et jeudi, tu es arrivé à 7 h 45 au lieu de 7 h 30. »
- **L'effet** : « L'équipe de pose t'a attendu et le chantier a pris du retard. »
- **L'écoute** : « Qu'est-ce qui se passe ? »
- **L'attente** : « À partir de demain, j'ai besoin que tu sois là à 7 h 30. »
- **La suite** : « On refait le point vendredi. »
Jamais « tu es toujours », jamais devant les autres, jamais par message.
# Trancher
Savoir écouter et négocier aide beaucoup. Le piège, c'est de vouloir l'accord de tout le monde. **Un patron écoute tout le monde, puis il tranche, et il explique.**`,
cas:"Le meilleur soudeur de Bertin refuse de porter son masque ventilé. Si le patron laisse faire « parce que c'est le meilleur », il n'y a plus de règle pour personne.",
ex:["Prépare la phrase du fait et celle de l'effet pour ce soudeur.","**Fait** : « Ce matin et hier, tu as soudé de l'inox sans ton masque ventilé. » **Effet** : « Les fumées d'inox sont cancérogènes, je suis responsable de ta santé, et les jeunes font comme toi. » Puis : « Qu'est-ce qui te gêne dans ce masque ? » Souvent il y a une vraie raison, à régler."],
ia:"Fais-lui jouer le salarié : deux répétitions avant un entretien délicat changent tout.",
q:[["Un recadrage se fait :",["Devant l'équipe, pour l'exemple","Seul à seul et rapidement","Une fois par an, à l'entretien"],1,"L'humilier devant les autres casse la relation."],
["Laquelle est une phrase de fait ?",["« Tu es toujours en retard »","« Mardi, tu es arrivé à 7 h 45 »","« Tu t'en fiches »"],1,"Un fait est daté et vérifiable."],
["Le meilleur élément ne respecte pas une règle de sécurité :",["Tu laisses, il est bon","Tu le recadres comme les autres","Tu changes la règle"],1,"Sinon la règle disparaît."]]},
{id:'r4', t:"Sanctions et ruptures", o:"Ne pas commettre l'erreur qui coûte cher aux prud'hommes.",
x:`# L'échelle des sanctions
Avertissement, blâme, mise à pied disciplinaire, rétrogradation, licenciement. La sanction doit être **proportionnée**, et on ne sanctionne jamais deux fois le même fait.
# Les délais qui font tout perdre
- **2 mois** maximum entre le jour où tu connais les faits et le début de la procédure.
- Pour une sanction lourde : convocation écrite, **entretien préalable**, puis notification au plus tôt 2 jours ouvrables et au plus tard **1 mois** après.
- Pour un licenciement : au moins **5 jours ouvrables** entre la réception de la convocation et l'entretien.
Le règlement intérieur est obligatoire à partir de 50 salariés. Les amendes sont **interdites** : pas de retenue sur salaire en guise de punition.
# Les ruptures possibles
- **Fin de période d'essai** : simple, mais avec un délai de prévenance.
- **Rupture conventionnelle** : accord des deux, indemnité, délai de rétractation, homologation.
- **Licenciement personnel** : cause réelle et sérieuse, prouvée.
- **Licenciement économique** : très encadré.
# La règle d'or
**Avant toute sanction lourde ou rupture, un appel à l'avocat.** 300 € de conseil évitent souvent 15 000 € de condamnation.`,
cas:"Un patron licencie un salarié sur-le-champ après une dispute, sans convocation. Il avait raison sur le fond. Il a perdu sur la forme.",
ex:["Un salarié a volé du cuivre. Tu l'apprends le 3 mars. Quelle est ta date limite et ta première action ?","Date limite pour engager la procédure : **le 3 mai**. Mais en cas de faute grave, tu dois agir **tout de suite**, sinon tu montres que ce n'était pas si grave. Première action : rassembler les preuves et appeler l'avocat, éventuellement avec une mise à pied conservatoire."],
ia:"Elle rappelle les délais et prépare un projet de courrier. **Ne l'envoie jamais sans validation** : une erreur de forme suffit à perdre.",
q:[["Combien de temps as-tu pour engager une procédure disciplinaire ?",["2 mois après avoir connu les faits","1 an","Pas de limite"],0,"Au-delà, le fait est prescrit."],
["Retenir 50 € sur la paie pour une pièce ratée :",["C'est autorisé si c'est écrit","C'est interdit","C'est autorisé une fois"],1,"Les sanctions pécuniaires sont interdites."],
["Avant de licencier :",["On appelle un avocat","On envoie un SMS","On demande l'avis de l'équipe"],0,"La procédure compte autant que le motif."]]}
]});

COURS.push({id:'securite', bloc:'Produire et encadrer', t:'Sécurité et qualité', d:"Tu connais le sujet. Ici, on le regarde avec les yeux du patron.",
seule:["Trames de document unique, de plan de prévention, de quart d'heure sécurité","Suivi des habilitations et des vérifications","Analyse des causes à partir d'un récit d'accident"],
prep:["Le plan d'actions annuel","Le mémoire sécurité d'un appel d'offres"],
toi:["Évaluer les risques sur le terrain, avec l'équipe","Arrêter un chantier dangereux"],
ask:["Compare mon document unique à la liste de mes machines : quels risques ai-je oubliés ?","Prépare un quart d'heure sécurité sur les fumées d'inox."],
l:[
{id:'s1', t:"La responsabilité du patron", o:"Mesurer ce qui change quand c'est toi qui signes.",
x:`Jusqu'ici, tu conseilles et tu alertes. Demain, **tu réponds pénalement**. L'employeur a une obligation de sécurité envers chaque salarié.
# Le minimum, dès le premier salarié
- **Document unique** à jour, avec un vrai plan d'actions. Mise à jour au moins chaque année à partir de 11 salariés, et à chaque changement important. Les versions se conservent 40 ans.
- Formation à la sécurité à l'embauche et au poste, **tracée**.
- Équipements de protection fournis, entretenus, **portés**.
- Vérifications périodiques.
- Autorisations de conduite et habilitations.
# La délégation de pouvoirs
Un dirigeant peut déléguer à quelqu'un qui a la **compétence, l'autorité et les moyens**. Dans une boîte de 8 personnes, c'est presque impossible : tu gardes tout.
# Après un accident
Secourir, protéger la zone, déclarer sous **48 heures**, prévenir l'inspection du travail dans les 12 heures en cas de décès, analyser les causes avec l'équipe.
# Ce que ça coûte
Un accident grave, c'est d'abord une personne. C'est aussi un taux de cotisation qui monte, une équipe choquée, et parfois un procès pour **faute inexcusable**.`,
cas:"Le document unique de Bertin date de 2017 et ne mentionne ni les fumées de soudage ni le travail en hauteur. Pour un repreneur, c'est un risque immédiat.",
ex:["Tu reprends l'entreprise lundi. Cite tes cinq premières vérifications sécurité.","**Document unique**, **vérifications périodiques** (levage, électricité, machines), **habilitations** (conduite, CACES, travail en hauteur, électricité), **ventilation des postes de soudage**, **état des protections machines**. À faire même **avant** la signature : c'est un levier de négociation."],
ia:"Elle met en forme et compare. L'évaluation réelle se fait à l'atelier : un document unique rempli par une IA sans visite ne vaut rien devant un juge.",
q:[["Le document unique est obligatoire :",["Dès le premier salarié","À partir de 11 salariés","À partir de 50 salariés"],0,"Seule la mise à jour annuelle dépend du seuil de 11."],
["Un accident du travail se déclare sous :",["48 heures","15 jours","1 mois"],0,"48 heures hors dimanches et jours fériés."],
["Une délégation de pouvoirs suppose :",["Une signature seulement","Compétence, autorité et moyens","L'accord de l'assureur"],1,"Sinon, elle ne tient pas devant un tribunal."]]},
{id:'s2', t:"Fumées, bruit, qualité", o:"Les risques propres à la métallerie, et le lien avec la qualité.",
x:`# Ce qui est nouveau pour toi
- **Fumées de soudage** : classées cancérogènes par le Centre international de recherche sur le cancer. L'inox dégage du **chrome VI**. Il faut capter **à la source** (torche aspirante, bras), puis ventiler, puis protéger la personne. Dans cet ordre.
- **Acier galvanisé** : les fumées de zinc provoquent la fièvre des métaux. On décape avant de souder.
- **Rayonnement** : le coup d'arc. Rideaux et écrans pour les voisins.
- **Bruit** : meulage et redressage dépassent souvent 90 dB(A).
- **Incendie** : le **permis de feu** sur chantier, et une surveillance après la fin des travaux.
- **Manutention** : tôles coupantes, longueurs, bascule.
# La qualité, c'est la même méthode
Tu connais ISO 9001. Pour une petite boîte, garde l'essentiel :
- **Contrôle à trois moments** : avant de souder, avant finition, avant départ.
- **Une fiche par non-conformité** : quoi, coût, cause, action.
- Un total par mois. **Le coût des reprises** est souvent de 2 à 5 % des ventes.
Chez Bertin, 3 % de 900 000 €, c'est 27 000 € : la moitié du bénéfice.`,
cas:"Trois torches aspirantes ont coûté 7 500 €. Bertin a reçu une aide de sa caisse de retraite et de santé au travail, et en parle désormais dans ses mémoires techniques.",
ex:["Les reprises coûtent 27 000 € par an. Tu les réduis d'un tiers. Quel effet sur le résultat, et combien de ventes faudrait-il pour gagner autant avec 5,5 % de marge nette ?","Gain : **9 000 €** avant impôt. Pour gagner autant avec 5,5 % de marge, il faudrait vendre environ **164 000 €** de plus. Mieux vaut bien faire que vendre plus."],
ia:"Elle regroupe les non-conformités par cause et te sort les trois qui coûtent le plus cher.",
q:[["Pour les fumées de soudage, la première protection est :",["Le masque","Le captage à la source","Ouvrir la porte"],1,"Protection collective d'abord, individuelle ensuite."],
["Le permis de feu sert à :",["Souder sans formation","Organiser le travail par point chaud et la surveillance","Remplacer l'extincteur"],1,"Beaucoup d'incendies démarrent après le départ des soudeurs."],
["Réduire les reprises de 9 000 € revient à :",["9 000 € de résultat en plus","9 000 € de ventes en plus","Rien"],0,"Une économie va directement au résultat, avant impôt."]]}
]});
