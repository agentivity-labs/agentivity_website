---
title: "Une automatisation IA, pas à pas : comment nous en avons construit une qui trie des CV"
seoTitle: "Tri de CV par IA, pas à pas : un exemple d'automatisation"
description: "Une vraie automatisation IA, ouverte étape par étape : ce que l'IA lit, ce qu'un programme calcule, où une personne décide. Le CV n'est que l'exemple."
seoDescription: "Le tri de CV par IA, ouvert étape par étape : ce que l'IA lit, ce qu'un programme calcule, où une personne décide. Un vrai exemple d'automatisation."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["use-cases", "workflows"]
thumb: "/media/blog/thumbs/fr-ai-cv-screening.jpg"
image: "/media/blog/cv-screening/fr-cover.png"
imageAlt: "Couverture avec le titre « Une automatisation IA, pas à pas » et trois cartes : l'IA lit le CV, un programme calcule 67 sur 100, une personne décide."
template: "cv-screening"
lang: fr
faq:
  - q: "Qu'est-ce qu'une automatisation IA ?"
    a: "C'est une suite d'étapes fixes, avec de l'IA dans certaines d'entre elles. Les étapes se suivent toujours dans l'ordre que vous avez choisi. L'IA fait la partie qui demande du jugement, comme lire un document, et une personne décide quand c'est important."
  - q: "Quelle est la différence entre une automatisation IA et un agent IA ?"
    a: "Un agent choisit l'étape suivante selon ce qu'il trouve. Une automatisation suit des étapes choisies à l'avance, et elle peut contenir des étapes d'IA ou un agent entier. Choisissez l'automatisation quand tous les cas doivent être traités de la même façon."
  - q: "L'IA peut-elle décider seule ?"
    a: "Dans cet exemple, ce n'est jamais l'IA qui choisit la suite : ce sont deux limites fixes. Dans la version livrée, les notes très hautes et très basses mènent directement à un rapport écrit pour le recruteur, et rien n'est envoyé au candidat. Avant un usage réel, faites aussi relire les refus par une personne."
  - q: "Comment tester une automatisation IA ?"
    a: "Prenez des cas que vous avez déjà tranchés vous-même, lancez l'automatisation et comparez. Lancez ensuite le même cas plusieurs fois et regardez de combien les notes changent. Si un petit écart suffit à changer le résultat, envoyez plus de cas à une personne."
  - q: "Puis-je l'adapter à un autre besoin ?"
    a: "Oui. Gardez la même forme et changez trois choses : le document, les points que l'IA juge et les limites. Cela marche pour une facture et sa commande, une offre et un appel d'offres, ou une demande et une règle interne."
---

Une automatisation IA a un point faible : l'IA qu'elle contient. Donnez-lui deux fois le même CV, et elle peut vous donner deux notes différentes. Cet article ouvre une vraie automatisation de tri de CV par IA, et montre comment nous l'avons construite autour de ce défaut, pour qu'elle reste juste et facile à vérifier.

Une automatisation IA est une suite d'étapes fixes, avec de l'IA dans certaines d'entre elles. Les étapes sont les mêmes pour chaque cas, mais la réponse de l'IA peut changer un peu à chaque fois. Quand l'IA écrit un brouillon, ce n'est pas grave. Quand sa réponse décide qui aura un entretien, c'est un problème.

Nous avons choisi les CV comme exemple d'automatisation IA parce qu'une erreur y touche directement une personne. Si vous travaillez avec des factures, la méthode est la même, et nous y revenons à la fin.

## Pourquoi l'IA donne deux notes différentes au même CV

[Un modèle d'IA](/fr/academy/what-is-an-llm/) ne va pas chercher une note dans un tableau. Il l'écrit, comme il écrit une phrase, et la fois suivante il peut l'écrire un peu autrement. Vous ne le voyez que si vous lui donnez deux fois le même document.

Vous n'avez rien fait de mal, et votre modèle n'est pas le seul. En 2026, [une étude](https://arxiv.org/abs/2603.04417) a demandé à cinq modèles connus de noter plusieurs fois les mêmes réponses. Les notes ont changé, même avec le réglage qui devrait rendre un modèle stable.

De meilleures consignes peuvent donc aider, mais la note peut encore bouger. Nous nous sommes posé une autre question : si le jugement de l'IA peut changer un peu, à quel endroit de l'automatisation est-ce le moins dangereux ?

## Ce que l'IA doit faire dans une automatisation, et ce qu'elle ne doit jamais faire

L'IA doit lire. C'est la réponse courte, et tout le reste en découle.

Un programme simple lit mal un CV. Une personne écrit « j'ai dirigé l'équipe de nuit », une autre écrit « responsable d'équipe ». C'est peut-être le même métier, mais il faut comprendre la langue pour le voir. L'IA lit donc le CV et la fiche de poste, et les compare sur six points, des compétences aux diplômes. Pour chaque point, elle donne une note, et elle doit écrire ce qu'elle a trouvé pour la justifier.

Cette justification compte plus pour nous que la note. Si l'IA dit seulement 45, vous ne pouvez rien vérifier. Si elle dit que le CV ne mentionne pas de diplôme d'État, un recruteur peut ouvrir le CV et regarder. L'IA a aussi une consigne sur ce qu'elle ne doit jamais prendre en compte : l'âge, le sexe, la nationalité, la famille, la santé ou l'apparence.

Ensuite, l'IA s'arrête. Elle ne calcule pas le total, et elle ne choisit pas la suite pour le candidat. Elle pourrait faire les deux. Mais ces deux choses doivent se passer de la même façon pour tout le monde, et l'IA ne peut pas le promettre.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/cv-screening.jpg" width="1418" height="770">
<source src="/media/cv-screening.mp4" type="video/mp4" />
</video>
<figcaption>L'automatisation de tri de CV dans le Studio d'Agentivity, d'abord de près, puis en entier. Enregistrée dans le produit.</figcaption>
</figure>

## Comment obtenir une note que vous pouvez expliquer au candidat

Une note est facile à expliquer quand un programme la calcule, parce qu'il peut montrer son calcul. Dans notre automatisation, le total ne vient donc pas de l'IA. Quelques lignes de code prennent les six notes. Certaines comptent plus que d'autres, parce que chaque métier a ses besoins. Le recruteur peut lire tout le calcul.

Cela rend aussi les notes qui bougent moins dangereuses. Prenons une infirmière. Elle n'existe pas, mais le calcul est le vrai. Son CV est bon, mais il ne mentionne pas son diplôme d'État. L'IA lui donne 45 pour les qualifications, le point qui compte le plus dans son métier, et son total est de 67. Donnons à l'IA le même CV une seconde fois. Imaginons qu'elle soit moins sévère et donne 55. Le total passe à 70.

La note de l'IA a changé de dix points, mais le total n'a changé que de trois. Et pour l'infirmière, la suite ne change pas du tout. La partie suivante explique pourquoi.

<figure>
<a href="/media/blog/cv-screening/fr-score.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/cv-screening/fr-score.svg" alt="Le même CV noté deux fois. L'IA donne 45, puis 55, pour les qualifications. Le total passe de 67 à 70, et les deux fois une personne décide." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>L'IA change une note de dix points, et le total change de trois. La candidate est inventée, le calcul est réel.</figcaption>
</figure>

## Quand une personne doit décider à la place de l'IA

Une personne doit décider quand la note est au milieu. Un très bon CV ou un CV très faible est facile à juger. Les cas difficiles sont entre les deux, et c'est là qu'un petit écart de note pourrait être injuste.

Nous utilisons donc deux limites, que tout le monde peut voir. À partir de 75, le rapport recommande un entretien. En dessous de 50, il ne recommande pas le candidat. Entre les deux, un recruteur décide. Voilà pourquoi rien ne change pour notre infirmière : avec 67 ou avec 70, c'est une personne qui décide.

Le recruteur ne part pas de rien. Il voit le total, la façon dont il a été calculé et les raisons de l'IA. Puis il répond à une seule question : faut-il continuer avec ce candidat ? L'automatisation attend sa réponse.

Vous aurez besoin d'un moment comme celui-là dans votre propre automatisation, et le plus difficile est de choisir où le placer. Nous en parlons dans [human in the loop](/fr/blog/human-in-the-loop-ai/).

## Ce qu'il faut changer avant que l'IA trie de vrais candidats

L'automatisation que vous pouvez ouvrir aujourd'hui est un exemple. Nous changerions deux choses avant de l'utiliser pour de vraies personnes.

La première, ce sont les notes basses. Aujourd'hui, quand le total est sous 50, l'automatisation écrit un rapport qui recommande un refus. Le candidat ne reçoit rien, mais personne n'a regardé son CV. Pour un vrai tri de CV, envoyez aussi ces cas au recruteur. Parfois, une note basse veut seulement dire que le CV sort de l'ordinaire.

La seconde se voit moins. Pour chaque CV, l'IA relit la fiche de poste et propose combien chaque point doit compter. Pour un exemple, cela suffit. Pour un vrai poste, décidez-le une seule fois avec le manager, et gardez la même règle pour tous les candidats.

Il y a aussi la loi. Dans l'Union européenne, le recrutement est un usage de l'IA à haut risque, et [les règles pour ces usages s'appliquent à partir du 2 décembre 2027](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Un CV contient aussi des données personnelles, et son texte part chez le fournisseur d'IA que vous choisissez. Parlez-en à votre conseiller juridique avant le premier vrai CV.

## Automatisation IA ou agent IA : lequel vous faut-il ?

Un agent IA choisit l'étape suivante. Une automatisation suit les étapes que vous avez choisies. Pour savoir lequel il vous faut, posez-vous une question : est-ce un problème si deux cas semblables sont traités de deux façons différentes ?

Pour des CV, oui. Chaque candidat doit passer par les mêmes étapes. Nous avons donc choisi une automatisation, et décidé chaque étape à l'avance, comme dans toutes les [automatisations d'Agentivity](/fr/workflows/).

Mais si chaque demande est différente, des étapes fixes marchent mal, et un agent est un meilleur choix. Vous pouvez aussi utiliser les deux ensemble. Nous les comparons dans [chatbot, agent IA, équipe IA ou automatisation](/fr/blog/chatbot-agent-team-or-workflow/). Et le tri des CV n'est qu'une étape du recrutement : nous racontons le reste dans [le recrutement complet, de bout en bout](/fr/blog/how-to-automate-hr-pipeline-ai-agents/).

## Factures, appels d'offres, demandes : où cette automatisation marche aussi

Cette automatisation marche chaque fois que quelqu'un compare un document avec une liste de règles. Vous pouvez remplacer le CV, la méthode reste la même. L'IA lit et donne ses raisons, un programme calcule, et une personne tranche les cas difficiles.

Une facture se compare avec la commande. Une demande de voyage se compare avec les règles de votre entreprise. Et pour un appel d'offres, vous comparez chaque offre avec ce que vous avez demandé. Vous changez les six points et les deux limites, et vous gardez le reste. Pour les factures, il existe aussi une version plus simple, avec [un agent et un tableau](/blog/ai-invoice-processing-one-agent/) (en anglais).

Vous pouvez essayer vous-même. Ouvrez [le CV Screener](/fr/solutions/cv-screener/) et donnez-lui un CV que vous avez inventé. Donnez-lui ensuite le même CV une seconde fois, et regardez quels chiffres changent. Après cela, vous ne lirez plus jamais une note d'IA de la même façon.
