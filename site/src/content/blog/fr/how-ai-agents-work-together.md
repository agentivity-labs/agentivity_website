---
title: "5 façons dont les agents IA travaillent ensemble, et comment choisir la vôtre"
seoTitle: "Orchestration d'agents IA : les 5 façons de faire"
description: "L'un après l'autre, en même temps, par passage de relais, en discussion ou sous un manager : 5 façons d'orchestrer des agents IA, et comment choisir."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/fr-how-ai-agents-work-together.jpg"
image: "/media/blog/five-ways/fr-cover.png"
imageAlt: "Les cinq façons dont des agents IA travaillent ensemble, en petits schémas : l'un après l'autre, en même temps, par passage de relais, en discussion et avec un manager."
lang: fr
video:
  url: "https://www.youtube.com/watch?v=VCm9BvroE5M"
  uploadDate: 2026-12-07
  name: "When One AI Agent Isn't Enough: How AI Agent Teams Work"
  duration: "PT8M"
  chapters:
    - { at: 0, name: "Intro" }
    - { at: 40, name: "One Mission, One Agent" }
    - { at: 54, name: "So Why A Team?" }
    - { at: 111, name: "The Virtuoso" }
    - { at: 135, name: "The Conductor" }
    - { at: 192, name: "Reason 1: Everyone Has Their Job" }
    - { at: 218, name: "Reason 2: You Stay In Control" }
    - { at: 236, name: "Reason 3: More Cases Covered" }
    - { at: 254, name: "Reason 4: More Reliable" }
    - { at: 277, name: "Reason 5: A Second Pair Of Eyes" }
    - { at: 302, name: "Five Ways To Work Together" }
    - { at: 433, name: "Wrap-Up" }
faq:
  - q: "Qu'est-ce qu'un agent orchestrateur ?"
    a: "C'est le manager d'une équipe d'agents IA. Il lit la demande, envoie chaque partie au bon spécialiste, lit le résultat et décide de la suite. Il ne fait pas lui-même le travail des spécialistes."
  - q: "Sequential ou Concurrent : lequel est le plus rapide ?"
    a: "Concurrent, parce que tous les agents commencent en même temps. Sequential est plus lent, parce que chaque agent attend le précédent. Choisissez Concurrent seulement quand aucun agent n'a besoin du résultat d'un autre."
  - q: "Handoff ou Group Chat : quelle différence ?"
    a: "Avec Handoff, un seul agent travaille à la fois, et il peut passer la demande à un spécialiste. Avec Group Chat, tous les agents lisent la même discussion et répondent à tour de rôle. Handoff sert à trouver le bon spécialiste, Group Chat à améliorer une réponse."
  - q: "Faut-il du code pour faire travailler des agents IA ensemble ?"
    a: "Non. Dans le Studio d'Agentivity, vous créez une équipe, vous choisissez l'une des cinq façons dans une liste, et vous ajoutez vos agents. Vous pouvez aussi décrire le travail avec vos mots et laisser Winston, l'IA qui construit avec vous, préparer l'équipe."
  - q: "Quand un seul agent IA suffit-il ?"
    a: "Quand le travail demande un seul jeu d'outils et de règles. Commencez par un agent. Construisez une équipe quand vous ajoutez sans cesse des outils et des règles qui relèvent de métiers différents."
  - q: "Puis-je changer plus tard la façon dont mes agents travaillent ensemble ?"
    a: "Vous la choisissez une fois, quand vous créez l'équipe. Pour en essayer une autre, créez une deuxième équipe avec les mêmes agents et comparez les résultats. Les agents gardent leurs instructions et leurs outils, donc vous ne les reconstruisez pas."
---

Un agent IA peut faire beaucoup. Mais quand un travail demande plusieurs agents, il faut décider qui commence, qui vérifie et qui a le dernier mot. Cet article montre cinq façons de les organiser, et comment choisir la vôtre.

Les gens du métier parlent d'orchestration d'agents IA. Le mot est lourd, mais l'idée est simple. Les agents peuvent travailler l'un après l'autre, ou tous en même temps. Ils peuvent passer une demande au bon spécialiste, en discuter ensemble, ou suivre un manager. Ces cinq façons couvrent la plupart des équipes d'agents, et vous pouvez les mélanger. Dans Agentivity, [l'orchestration](/fr/orchestration/) fait aussi avancer le travail entre les personnes et entre vos apps.

<figure>
<img src="/media/blog/five-ways/fr-overview.png" alt="Les cinq façons d'orchestrer des agents IA côte à côte : Sequential, Concurrent, Handoff, Group Chat et Manager-led." width="1920" height="1080" />
</figure>

## Pourquoi confier un travail à plusieurs agents IA plutôt qu'à un seul

On prend plusieurs agents quand un même travail contient des rôles différents. C'est pareil dans une entreprise. La personne qui rédige une offre n'est pas toujours celle qui vérifie les prix, et aucune des deux ne peut faire un paiement.

Un seul agent peut mener un travail long et difficile. Mais si vous lui donnez tous les rôles, vous lui donnez aussi tous les outils et toutes les règles. Il commence à prendre le mauvais outil, ou il oublie une règle. Et quand la réponse est mauvaise, vous ne voyez pas où l'erreur a été faite.

Dans une équipe, chaque agent a son métier, ses outils et seulement les accès dont il a besoin. Un agent lit vos contrats. Un autre prépare un paiement, et il est le seul à pouvoir le faire. Si l'idée est nouvelle pour vous, commencez par [ce qu'est un système multi-agents](/fr/blog/what-is-a-multi-agent-system/).

Nous en avons aussi fait une vidéo, en anglais. Les cinq façons commencent à 5:02.

<figure class="bp-video">
<a href="https://www.youtube.com/watch?v=VCm9BvroE5M" target="_blank" rel="noopener"><img src="/media/blog/five-ways/video-poster.jpg" alt="Vignette de la vidéo : un présentateur, et un agent manager au-dessus de quatre spécialistes." width="1280" height="720" loading="lazy" decoding="async" /></a>
<figcaption>À voir sur YouTube, en anglais : pourquoi une équipe d'agents IA, et les cinq façons dont elle peut travailler (8 minutes).</figcaption>
</figure>

## Laquelle des cinq façons convient à votre travail : trois questions

Vous pouvez choisir avant de connaître chacune en détail. Prenez un vrai travail, et répondez à trois questions.

D'abord, connaissez-vous l'ordre des étapes avant de commencer ? Si oui, et s'il ne change jamais, faites travailler les agents l'un après l'autre. Si les parties n'ont pas besoin les unes des autres, ils peuvent travailler en même temps.

Si vous ne connaissez pas l'ordre, demandez-vous qui doit le décider. Quand il faut seulement trouver le bon spécialiste, un passage de relais suffit. Quand chaque demande a besoin de son propre plan, il vous faut un manager.

La dernière question porte sur la réponse. Y a-t-il une seule bonne réponse, ou devient-elle meilleure quand quelqu'un n'est pas d'accord ? Si elle devient meilleure, laissez les agents discuter.

Voici ces cinq formes d'orchestration multi-agents, avec leur nom anglais. C'est celui que vous verrez dans le Studio.

| Votre travail | Comment les agents travaillent | Son nom |
|---|---|---|
| Les étapes sont toujours les mêmes | L'un après l'autre | Sequential |
| Les parties n'ont pas besoin les unes des autres | Tous en même temps | Concurrent |
| Il faut trouver le bon spécialiste | L'un passe la demande à l'autre | Handoff |
| La réponse gagne à être discutée | À tour de rôle, dans une même discussion | Group Chat |
| Chaque demande a besoin de son propre plan | Un manager confie le travail à des spécialistes | Manager-led |

Si deux d'entre elles semblent convenir, prenez celle qui est la plus haute dans le tableau. Elle sera plus facile à suivre.

## Quand les agents IA doivent travailler l'un après l'autre

Faites travailler vos agents l'un après l'autre quand chaque étape a besoin du résultat de la précédente. C'est la façon Sequential, et c'est la meilleure pour une première équipe.

Imaginez une offre pour un client. Le premier agent réunit des informations sur ce client. Le deuxième rédige l'offre avec votre grille de tarifs. Le troisième compare chaque prix à cette grille, et il ne peut que lire, donc il ne peut rien changer.

<figure>
<img src="/media/blog/five-ways/fr-sequential.svg" alt="Sequential : trois agents IA se passent le travail l'un après l'autre." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Si un prix est faux, vous savez où chercher. Mais il y a un danger. Une erreur dans la première étape passe dans toutes les autres, et à la fin elle ressemble à un fait. Vérifiez donc la première étape avec plus de soin que la dernière.

## Quand les agents IA peuvent tous travailler en même temps

Vos agents peuvent travailler en même temps quand aucun n'a besoin d'attendre un autre. C'est la façon Concurrent, et c'est la plus rapide.

Un contrat est un bon exemple. Un agent lit les clauses juridiques, un autre vérifie les coûts, un troisième cherche les risques. Ils lisent le même document, mais ils n'y cherchent pas la même chose. Vous obtenez trois réponses dans le temps de la plus lente.

<figure>
<img src="/media/blog/five-ways/fr-concurrent.svg" alt="Concurrent : trois agents IA travaillent en même temps et leurs réponses sont réunies." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Ce que vous n'avez pas, c'est un avis unique. Le rapport vous donne les trois réponses, l'une sous l'autre, et elles peuvent se contredire. Si vous voulez une conclusion, ajoutez un autre agent après l'équipe. Son travail est de lire les trois réponses et de l'écrire.

## Comment un agent IA passe une demande au bon spécialiste

Un agent IA passe une demande quand il voit que c'est à un collègue d'y répondre. C'est la façon Handoff, le passage de relais, et c'est au support client qu'elle sert le plus.

Un client écrit : « J'ai payé deux fois, et le colis n'est toujours pas là. » Est-ce une question d'argent, ou de livraison ? Un agent s'en occupe, et il peut appeler le spécialiste qu'il lui faut. L'agent facturation peut ouvrir les factures. L'agent livraison peut voir les commandes.

<figure>
<img src="/media/blog/five-ways/fr-handoff.svg" alt="Handoff : un agent IA passe la demande au spécialiste qui doit la traiter." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Vous avez sans doute vécu la mauvaise version au téléphone : chaque personne vous renvoie vers une autre. Des agents peuvent faire pareil. Vous pouvez décider qui a le droit de passer une demande à qui, et vous devriez le faire. Donnez aussi un rôle clair à chaque agent, car les autres le lisent pour choisir.

## Quand il est utile que des agents IA ne soient pas d'accord

Le désaccord est utile quand une première idée ne suffit jamais, comme pour un plan ou un texte important. Les agents parlent alors à tour de rôle, et chacun lit ce que les autres ont dit. C'est la façon Group Chat.

Supposons que vous prépariez une campagne. Le premier agent propose un plan. Le deuxième connaît le budget, et dit ce qui n'est pas possible. Le troisième connaît votre marque, et n'aime pas le ton. Le premier doit leur répondre, et le plan s'améliore.

<figure>
<img src="/media/blog/five-ways/fr-group-chat.svg" alt="Group Chat : trois agents IA prennent la parole à tour de rôle dans une même discussion." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Comme certaines réunions, cela peut aussi durer trop longtemps. Fixez donc un nombre maximal de tours. Et si le travail a des étapes claires, n'organisez pas de discussion du tout. Faites travailler les agents l'un après l'autre.

## Pourquoi certaines équipes IA ont besoin d'un manager

Une équipe a besoin d'un manager quand deux demandes ne se ressemblent jamais. On appelle souvent ce manager un agent orchestrateur. Il lit la demande, choisit un spécialiste, lit le résultat et décide de la suite. Il ne fait pas leur travail.

Pensez à une agence de voyages. Un week-end à Lisbonne et un mois au Japon ne demandent pas les mêmes personnes. Dans notre [application Trip Agency](/apps/trip-agency/) (en anglais), un manager travaille avec douze spécialistes, pour les vols, les hôtels, les documents et plus encore. Quand le client change d'hôtel, le manager rappelle le spécialiste des hôtels. Les autres peuvent garder leur travail.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency : le manager confie le travail à ses spécialistes, et les propositions reviennent. Enregistré dans l'application, en anglais. Les vols, les hôtels et les prix sont inventés pour la démonstration.</figcaption>
</figure>

C'est la plus souple des cinq, mais elle dépend d'un seul texte : les instructions du manager. Si elles ne disent pas ce que chaque spécialiste sait faire, le manager choisira mal. C'est là qu'il faut passer du temps. Nous racontons la suite dans [un manager et ses spécialistes préparent un voyage](/blog/ai-trip-planner-manager-and-specialists/) (en anglais).

Un spécialiste peut aussi être une équipe entière. Un manager peut donc demander à une petite équipe d'écrire un rapport, et à une autre de vérifier les sources. C'est ainsi que l'on passe d'une équipe à [plusieurs équipes qui travaillent comme une entreprise](/fr/blog/ai-agent-orchestration-in-practice/).

## Ce que des personnes décident toujours, quelle que soit la façon choisie

Des personnes gardent les décisions qui comptent, dans les cinq cas. Un agent peut préparer un paiement, mais une personne donne son accord. Un agent peut écrire un refus, mais une personne le lit d'abord.

<figure>
<img src="/media/blog/five-ways/fr-human.svg" alt="Deux agents IA préparent le travail, il s'arrête, une personne donne son accord, et l'agent suivant continue." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Vous choisissez où l'équipe s'arrête et demande. Vous pouvez lire ensuite ce que chaque agent a reçu et ce qu'il a répondu. Si vous ne savez pas où placer cet arrêt, nous avons écrit sur [les moments où une personne doit décider](/fr/blog/human-in-the-loop-ai/).

Reprenez maintenant les trois questions, avec un travail de votre semaine. Si vous n'avez pas encore d'agent, [construisez-en un sans code](/fr/blog/build-ai-agent-team-without-code/) et confiez-lui une partie de ce travail. Quand vous voudrez en ajouter un deuxième, vous saurez déjà comment les deux doivent travailler ensemble. Vous pouvez voir de telles équipes sur notre page consacrée aux [équipes IA](/fr/teams/).
