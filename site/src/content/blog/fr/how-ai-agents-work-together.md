---
title: "5 façons dont les agents IA travaillent ensemble : l'orchestration, expliquée simplement"
seoTitle: "Orchestration d'agents IA : les 5 façons de faire"
description: "L'un après l'autre, en parallèle, par passage de relais, en discussion ou sous un manager : les 5 façons d'orchestrer des agents IA, avec des exemples."
pubDate: 2026-10-10
updated: 2026-12-24
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/fr-how-ai-agents-work-together.jpg"
image: "/media/blog/five-ways/fr-cover.png"
imageAlt: "Le mot « agentic », écrit par des milliers de petits oiseaux dorés qui volent ensemble sur un fond noir."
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
    a: "C'est le manager d'une équipe d'agents IA. Il lit la demande, envoie chaque partie au bon spécialiste, lit le résultat et décide de la suite. Il ne fait pas le travail des spécialistes. Dans Agentivity, c'est la façon de travailler Manager-led."
  - q: "Sequential ou Concurrent : lequel est le plus rapide ?"
    a: "Concurrent, parce que tous les agents commencent en même temps. Sequential est plus lent, parce que chaque agent attend le précédent. Choisissez Concurrent seulement quand les parties ne dépendent pas les unes des autres."
  - q: "Handoff ou Group Chat : quelle différence ?"
    a: "Avec Handoff, un seul agent travaille à la fois, et il passe la demande au spécialiste qui doit la traiter. Avec Group Chat, tous les agents lisent la même discussion et répondent à tour de rôle. Handoff sert à envoyer une demande au bon endroit, Group Chat à améliorer une réponse en la mettant à l'épreuve."
  - q: "Faut-il du code ou un framework ?"
    a: "Non. Dans le Studio d'Agentivity, vous choisissez la façon de travailler dans une liste quand vous créez l'équipe, puis vous ajoutez les membres. Vous pouvez aussi décrire le travail avec vos mots et laisser l'Assistant préparer l'équipe."
  - q: "Quand un seul agent suffit-il ?"
    a: "Quand vous pouvez dire sa mission en une phrase. Commencez par un agent. Construisez une équipe quand les outils et les règles que vous lui ajoutez commencent à se gêner."
  - q: "Puis-je changer de façon de travailler plus tard ?"
    a: "Oui. Les membres gardent leur rôle, leurs outils et leurs autorisations. Vous changez la façon dont ils travaillent ensemble, puis vous relancez l'équipe sur les mêmes cas et vous comparez."
---

Un agent IA peut faire beaucoup. Donnez-lui des instructions claires et les bons outils, et il mène seul un travail long et difficile.

Les ennuis commencent quand vous lui en ajoutez toujours plus. Plus d'outils, plus de règles, plus de connaissances. Tout cela se gêne. L'agent prend le mauvais outil, oublie une règle, et quand une réponse est fausse, vous ne savez plus d'où elle vient.

La réponse n'est pas un agent plus gros. C'est une équipe, comme dans une entreprise : chaque agent a un métier, avec ses outils, ses règles et seulement les accès dont il a besoin.

Il reste alors une question : comment travaillent-ils ensemble ? C'est ce qu'on appelle l'**orchestration d'agents IA**. Cinq façons de faire couvrent la plupart des cas : l'un après l'autre, tous en même temps, en passant la demande au bon spécialiste, en discussion, ou sous un manager. La façon choisie décide qui fait quoi, dans quel ordre, et qui a le dernier mot.

Cet article vous montre chacune avec une équipe au travail, et trois questions pour choisir la vôtre. Si l'idée d'une équipe d'agents est nouvelle pour vous, lisez d'abord [ce qu'est un système multi-agents](/fr/blog/what-is-a-multi-agent-system/).

<figure>
<img src="/media/blog/five-ways/fr-overview.png" alt="Les cinq façons d'orchestrer des agents IA côte à côte : Sequential, Concurrent, Handoff, Group Chat et Manager-led." width="1920" height="1080" />
</figure>

## L'équipe d'abord, la façon de travailler ensuite

Pensez aux personnes d'une entreprise. Le comptable peut ouvrir le compte en banque. Le commercial ne le peut pas, et n'en a pas besoin. Chacun connaît bien un métier, et chacun a accès à ce que ce métier demande, pas davantage.

Une équipe d'agents IA se construit de la même manière. Un agent lit les contrats et dispose de votre bibliothèque de contrats. Un autre prépare les paiements, et il est le seul à pouvoir toucher à l'outil de paiement. Un troisième vérifie, et ne peut que lire. Chacun peut mener un travail long et sérieux sur sa partie.

Les agents ne sont donc pas des copies les uns des autres, et ils ne répondent pas à la même question. Ce sont des membres différents, avec des métiers différents. L'orchestration est la manière de les organiser autour d'un même travail.

Nous expliquons les raisons de construire une équipe, et nous en montrons une au travail, dans cette vidéo (en anglais). Les cinq façons de travailler commencent à 5:02.

<figure class="bp-video">
<a href="https://www.youtube.com/watch?v=VCm9BvroE5M" target="_blank" rel="noopener"><img src="/media/blog/five-ways/video-poster.jpg" alt="Vignette de la vidéo « AI teams explained » : un présentateur, et un agent manager au-dessus de quatre spécialistes." width="1280" height="720" loading="lazy" decoding="async" /></a>
<figcaption>À voir sur YouTube, en anglais : pourquoi une équipe d'agents IA, et les cinq façons dont elle peut travailler (8 minutes).</figcaption>
</figure>

## Les 5 façons d'orchestrer, en un tableau

Dans le Studio, elles portent leur nom anglais : nous le gardons ici, pour que vous les retrouviez.

| Façon | Comment elle fonctionne | Idéale pour | À surveiller |
|---|---|---|---|
| Sequential | Un agent après l'autre | Des étapes qui viennent toujours dans le même ordre | Une étape faible au début abîme la suite |
| Concurrent | Tous les agents en même temps | Des parties qui ne dépendent pas les unes des autres | Des réponses qui ne s'accordent pas |
| Handoff | La demande va au bon spécialiste | Des demandes qui arrivent mélangées | Une demande qui circule sans responsable |
| Group Chat | Les agents discutent à tour de rôle | Des réponses qui gagnent à être contestées | Une discussion sans fin |
| Manager-led | Un manager décide qui travaille ensuite | Des travaux où chaque demande a besoin de son propre plan | Un manager aux consignes floues |

Ce sont aussi les noms utilisés pour l'orchestration multi-agents dans [la documentation de Microsoft](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/), qui appelle la dernière « Magentic ». Les idées sont les mêmes partout. Ce qui change, c'est la mise en place : ici, vous choisissez dans une liste.

## Sequential : l'un après l'autre

<figure>
<img src="/media/blog/five-ways/fr-sequential.svg" alt="Sequential : trois agents IA se passent le travail l'un après l'autre." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Chaque agent termine sa partie et donne le résultat au suivant.

Prenez une offre pour un client. Un chercheur réunit sur le web des informations sur ce client. Un rédacteur en fait une offre, avec votre grille de tarifs et votre modèle. Un relecteur compare chaque chiffre à la grille, et il ne peut que lire : il ne peut ni changer un tarif ni envoyer quoi que ce soit.

C'est la façon la plus facile à suivre. L'ordre ne change jamais, donc quand le résultat est faux, vous voyez à quelle étape il l'est devenu. C'est aussi la plus lente, parce que chaque agent attend le précédent.

Surveillez les premières étapes. Une erreur commise tôt reste dans le travail jusqu'à la fin. Placez la vérification là où une erreur ferait le plus de mal.

## Concurrent : tous en même temps

<figure>
<img src="/media/blog/five-ways/fr-concurrent.svg" alt="Concurrent : trois agents IA travaillent en même temps et leurs réponses sont réunies." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Tous les agents commencent ensemble, chacun sur sa partie, et l'équipe réunit leurs réponses à la fin.

Prenez un contrat à signer. Un agent le lit sous l'angle juridique, avec vos clauses types. Un deuxième compare les coûts à votre tableau de budget. Un troisième cherche les risques. Aucun n'a besoin des autres pour commencer, donc les trois travaillent au même moment.

C'est la façon la plus rapide. Mais personne, dans l'équipe, ne compare les réponses : vous recevez chacune telle quelle, sous le nom de son agent. Quand il vous faut un seul résultat, ajoutez après l'équipe un agent qui lit les trois réponses et rédige un rapport.

## Handoff : passer la demande au bon spécialiste

<figure>
<img src="/media/blog/five-ways/fr-handoff.svg" alt="Handoff : un agent IA passe la demande au spécialiste qui doit la traiter." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Un seul agent travaille à la fois. Quand une demande n'est pas pour lui, il la passe au collègue qui doit la traiter.

Le support client est le cas le plus clair. Un message arrive. Il peut concerner une livraison, une facture ou une panne. Un premier agent le lit et le transmet. L'agent facturation peut lire les factures, et il est le seul. L'agent livraison peut lire les commandes. L'agent technique dispose des guides des produits.

Vous décidez à l'avance qui peut passer une demande à qui. C'est important, car le risque de cette façon de travailler est une demande qui va d'un agent à l'autre et ne reçoit jamais de réponse. Donnez un responsable à chaque demande.

## Group Chat : les agents discutent à tour de rôle

<figure>
<img src="/media/blog/five-ways/fr-group-chat.svg" alt="Group Chat : trois agents IA prennent la parole à tour de rôle dans une même discussion." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Les agents parlent à tour de rôle dans une même discussion. Chacun lit ce que les autres ont dit et répond avec ses propres connaissances.

Prenez un plan de campagne. Un stratège le propose. Un agent finance, qui a le budget, dit ce qui n'y entre pas. Un agent marque, qui a votre charte, vérifie le ton. Le stratège répond aux deux. Après quelques tours le plan est prêt, et la dernière réponse de la discussion est la réponse de l'équipe.

Utilisez cette façon de travailler quand il n'existe pas une seule bonne réponse et qu'une contestation améliore le résultat. Ne l'utilisez pas pour un travail aux étapes claires : Sequential le fait mieux.

Fixez toujours un nombre maximal de tours. Sans cela, une discussion peut continuer longtemps après avoir cessé d'être utile.

## Manager-led : un agent orchestrateur décide qui travaille ensuite

<figure>
<img src="/media/blog/five-ways/fr-manager-led.svg" alt="Manager-led : un agent manager envoie un spécialiste au travail pendant que les autres attendent." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Un manager lit la demande, envoie chaque partie au bon spécialiste, lit le résultat et décide de la suite. Il ne fait pas le travail des spécialistes. Il sait qui doit le faire.

C'est la façon de travailler pour les cas où deux demandes n'ont jamais besoin des mêmes étapes. Un week-end à Lisbonne et un mois au Japon ne demandent pas les mêmes spécialistes.

Vous pouvez en voir une au travail dans [l'application Trip Agency](/apps/trip-agency/) (en anglais). Un conseiller de voyage écrit le voyage en quelques lignes. Le Trip Manager ne demande que ce qui manque, puis confie le travail à douze spécialistes : vols, hôtels, tables de restaurant, documents, budget, paiement. Quand le client change un élément, le manager ne renvoie au travail que les spécialistes concernés. Les autres gardent leur résultat.

Tout dépend des consignes du manager. S'il ne sait pas exactement à quoi sert chaque spécialiste, il distribue mal le travail. Écrivez cette partie avec soin. Nous décrivons cette équipe en détail dans [un manager et ses spécialistes qui préparent un voyage](/blog/ai-trip-planner-manager-and-specialists/) (en anglais).

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency : le Trip Manager confie le travail à ses spécialistes, et les propositions reviennent. Filmé dans l'application. Les vols, les hôtels et les prix sont inventés pour la démonstration.</figcaption>
</figure>

## Comment choisir

Posez-vous trois questions sur le travail.

**Les étapes viennent-elles toujours dans le même ordre ?** Alors choisissez Sequential. Si l'ordre dépend de la demande, regardez Manager-led, ou Handoff quand la seule question est « qui doit s'en occuper ? ».

**Les parties dépendent-elles les unes des autres ?** Si non, lancez-les en même temps avec Concurrent. Si oui, elles doivent se suivre.

**Y a-t-il une seule bonne réponse, ou la réponse s'améliore-t-elle quand on la conteste ?** Si la contestation aide, choisissez Group Chat, avec un nombre maximal de tours.

Quand deux façons semblent convenir, prenez la plus simple. Vous pourrez changer plus tard. Les membres gardent leur rôle, leurs outils et leurs autorisations. Seule l'organisation change.

## Les combiner : une petite entreprise IA

<figure>
<img src="/media/blog/five-ways/fr-company.svg" alt="Combiner les façons de travailler : un directeur pilote trois équipes, une Sequential, une Concurrent et une Manager-led." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Un membre d'une équipe n'est pas forcément un agent. Ce peut être une autre équipe.

Un manager peut ainsi confier « rédiger le rapport » à une petite équipe Sequential, un rédacteur et un relecteur, et « vérifier les sources » à trois agents qui travaillent en même temps. De la même manière, un directeur envoie le travail à une équipe marketing, une équipe commerciale et une équipe opérations, et chacune a ses membres et sa façon de travailler.

C'est ainsi qu'une équipe grandit jusqu'à ressembler à une entreprise. Vous la construisez à partir de petites équipes que vous avez déjà testées, une à la fois. Pour un cas complet, lisez [un exemple complet d'orchestration en pratique](/fr/blog/ai-agent-orchestration-in-practice/).

## Là où les personnes valident

<figure>
<img src="/media/blog/five-ways/fr-human.svg" alt="Une personne approuve : deux agents préparent le travail, il s'arrête, une personne dit oui, et l'agent suivant continue." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Dans les cinq façons de travailler, une personne garde les décisions qui reviennent à une personne : approuver un refus, choisir entre deux options, confirmer un paiement. L'équipe prépare, puis le travail s'arrête et demande. Vous décidez où placer ces arrêts, et vous pouvez lire ce que chaque agent a reçu et ce qu'il a produit. Nous en parlons dans [là où une personne doit garder la main](/fr/blog/human-in-the-loop-ai/).

## Les construire dans Agentivity

Quand vous créez une équipe dans le Studio d'Agentivity, vous choisissez l'une des cinq façons de travailler dans une liste, puis vous ajoutez les membres. Chaque membre garde ses instructions, ses outils, ses connaissances et ses autorisations. Vous pouvez aussi décrire le travail avec vos mots : l'Assistant prépare l'équipe, vous la vérifiez, vous l'enregistrez.

Vous n'êtes pas sûr d'avoir besoin d'une équipe ? Lisez [pourquoi utiliser une équipe d'agents IA](/fr/blog/ai-agent-team/).

## Commencez par un agent

La façon de travailler est un choix, pas un engagement. Prenez le travail que vous connaissez le mieux. Construisez un agent pour lui. Quand cet agent commence à porter trop d'outils et de règles, confiez-en une partie à un deuxième agent, et choisissez comment les deux travaillent ensemble.

Un agent, puis une équipe, puis, pas à pas, toute une entreprise IA. Découvrez [les équipes IA dans Agentivity](/fr/teams/).
