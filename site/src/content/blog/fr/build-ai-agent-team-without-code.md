---
title: "Construire un agent IA sans code, et savoir quand en faire une équipe"
seoTitle: "Créer un agent IA sans code, puis une équipe"
description: "Créez votre premier agent IA sans code : choisissez un travail, écrivez ses instructions, donnez-lui ses outils, testez-le. Puis faites-en une équipe."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/fr-build-ai-agent-team-without-code.jpg"
image: "/media/blog/build-ai-agent/fr-cover.png"
imageAlt: "Deux écrans du Studio d'Agentivity : un agent IA avec son modèle et son outil, puis une équipe de trois agents."
lang: fr
faq:
  - q: "Comment créer un agent IA sans coder ?"
    a: "Choisissez un travail que vous connaissez bien. Dans un outil de création d'agents IA, écrivez avec des mots simples ce que l'agent doit faire. Donnez-lui les outils et les documents utiles, choisissez un modèle d'IA, et testez-le sur des cas réels avant d'utiliser son travail."
  - q: "Quelle est la façon la plus simple de créer un agent IA ?"
    a: "Décrivez le travail avec vos mots et laissez une IA préparer l'agent. Dans Agentivity, Winston pose quelques questions, montre un plan et construit un brouillon. Vous le vérifiez, et rien n'est ajouté tant que vous n'avez pas publié."
  - q: "De quoi un agent IA a-t-il besoin pour travailler ?"
    a: "De trois choses : un modèle d'IA, des instructions claires et les outils de son travail. Un outil peut lire une page web, chercher dans vos documents ou remplir un tableau. Beaucoup d'agents n'en demandent qu'un ou deux."
  - q: "Quand faut-il une équipe plutôt qu'un seul agent ?"
    a: "Quand le travail a des parties qui demandent des outils, des règles ou des accès différents. Un bon signe : une liste d'instructions qui s'allonge sans cesse. Confiez une partie à un deuxième agent, puis testez de nouveau."
  - q: "Combien de temps faut-il pour créer un agent IA ?"
    a: "La première version va vite, car vous écrivez surtout un court texte. Les essais prennent plus de temps, et c'est la partie qui compte. Prévoyez du temps pour essayer des cas réels et améliorer les instructions après chacun."
---

Vous pouvez construire un agent IA sans code : vous écrivez ce qu'il doit faire, comme vous l'expliqueriez à un nouveau collègue. Le plus difficile est de le dire clairement. Cet article en construit un avec vous, puis en fait une équipe.

Voici toute la méthode en bref. Pour créer un agent IA, vous choisissez un travail et vous écrivez ses instructions. Vous lui donnez ses outils et un modèle d'IA, puis vous le testez sur des cas réels. Quand le travail devient trop grand pour un seul agent, vous en ajoutez d'autres et vous en faites une équipe.

Il vous faut un outil où faire tout cela à l'écran. Nous utilisons le nôtre, le Studio d'Agentivity. Il sert à créer sans code des [agents IA](/fr/agents/) et des [équipes IA](/fr/teams/). Il vous faut aussi un compte chez un fournisseur d'IA, car l'agent a besoin d'un modèle pour réfléchir. Mais le plus important, c'est un travail que vous connaissez bien.

## Quel travail confier à votre premier agent IA

Confiez à votre premier agent un travail qui revient chaque semaine et que personne n'aime faire. En cas d'erreur, elle doit être facile à voir et à corriger. Gardez donc le travail le plus important de votre entreprise pour plus tard. Pour débuter, rien ne vaut un petit travail.

Il y a une façon simple de vérifier votre choix. Pourriez-vous expliquer ce travail à un nouveau collègue en cinq minutes ? Verriez-vous tout de suite si le résultat est bon ? Si vous répondez oui deux fois, c'est un bon travail pour un agent.

Vous connaissez peut-être celui de notre exemple. Chaque semaine, quelqu'un lit ce que les concurrents ont publié et écrit une courte note pour l'équipe. Cela prend des heures, donc les semaines chargées, personne ne le fait. Nous allons d'abord confier la lecture à un agent, et le reste plus tard.

## Comment écrire des instructions qu'un agent IA peut suivre

Écrivez à l'agent comme à un nouveau collègue le premier jour. Il est intelligent, mais il ne sait rien de votre entreprise, et il ne vous demandera pas ce que vous vouliez dire. S'il manque quelque chose dans votre texte, il devinera.

C'est pourquoi de bonnes instructions disent quatre choses : ce que l'agent reçoit, ce qu'il doit faire, ce qu'il doit rendre, et ce qu'il ne doit jamais faire. Voici celles de notre agent, traduites de l'anglais. Nous l'avons appelé Competitor Researcher :

> Tu cherches ce qu'un concurrent a publié récemment. Tu reçois le nom d'une entreprise et l'adresse de son site. Lis ses pages d'actualités, de blog et de produits. Ne rapporte que ce qui est nouveau depuis la semaine dernière : changements de produits, prix, annonces. Pour chaque élément, donne une phrase et l'adresse de la page où tu l'as trouvé. Si tu ne trouves rien de nouveau, dis-le. Ne devine jamais, et ne rapporte jamais une chose que tu n'as pas trouvée sur le site.

Regardez les deux dernières phrases. Elles sont courtes, mais ce sont elles qui comptent le plus. Un agent veut vous donner une réponse, même quand il n'y a rien à dire. Si vous ne lui dites pas que « rien de nouveau » est une bonne réponse, il peut en inventer une.

<figure>
<img src="/media/blog/build-ai-agent/agent-instructions.jpg" width="1600" height="801" alt="La fenêtre de l'agent Competitor Researcher dans le Studio, avec ses instructions écrites en anglais, dans des mots simples." />
<figcaption>Les instructions de notre agent, avec des mots simples. Espace de démonstration, en anglais.</figcaption>
</figure>

Si vous n'aimez pas partir d'une page blanche, Winston peut vous aider. C'est l'IA du Studio qui construit avec vous. Vous lui dites ce qu'il vous faut, il pose quelques questions et prépare une première version. Vous devrez quand même la lire et la corriger, car vous seul connaissez le travail.

## Quels outils donner à votre agent IA, et lesquels laisser de côté

Sans outils, un agent ne peut que lire et écrire du texte. Un outil lui permet d'agir : ouvrir une page web, chercher dans vos documents, ajouter une ligne à un tableau. Vous choisissez les outils, et l'agent décide quand s'en servir.

Notre agent en a un seul, qui lit des pages web. Il est tentant d'en ajouter d'autres, « au cas où ». Nous vous le déconseillons. Chaque outil de plus est une chose que l'agent peut utiliser au mauvais moment. S'il peut envoyer des e-mails, il en enverra peut-être un, un jour. Donnez-lui ce que ce travail demande, et rien d'autre.

<figure>
<img src="/media/blog/build-ai-agent/agent-tools.jpg" width="1600" height="801" alt="Competitor Researcher dans le Studio, relié à son modèle d'IA, à un outil qui lit des pages web et à sa mémoire." loading="lazy" />
<figcaption>L'agent avec son modèle d'IA, son seul outil et sa mémoire. Espace de démonstration, en anglais.</figcaption>
</figure>

Il faut aussi choisir un modèle d'IA, et les débutants s'en inquiètent souvent trop. Prenez un bon modèle généraliste chez le fournisseur que vous utilisez déjà. Vous pourrez en changer plus tard, quand vous saurez ce que l'agent fait bien et ce qu'il fait mal. La [documentation montre chaque clic](/fr/docs/agents/create-an-agent/), donc nous ne les répétons pas ici.

## Comment savoir si votre agent IA est prêt pour un vrai travail

Votre agent est prêt quand il a réussi plusieurs cas réels, et pas un seul. La première bonne réponse fait plaisir, mais elle ne prouve presque rien.

Prenez un cas dont vous connaissez déjà la bonne réponse. Lancez l'agent, et lisez tout ce qu'il a écrit. Ouvrez ensuite deux ou trois des pages qu'il cite, et vérifiez qu'elles disent bien cela. C'est le contrôle le plus utile de tous, car un fait inventé peut ressembler exactement à un vrai.

Quand quelque chose ne va pas, le problème vient en général des instructions. Changez une phrase, et relancez le même cas. Si vous changez cinq choses à la fois, vous ne saurez pas laquelle a aidé. Essayez ensuite un cas difficile : un concurrent sans actualité, ou une page qui ne s'ouvre pas. Vous voulez voir ce que fait l'agent quand le travail n'est pas facile.

## Quand un agent IA doit devenir une équipe

Un agent doit devenir une équipe quand vous commencez à lui demander des métiers différents. Le nôtre trouve maintenant les nouvelles, mais nos collègues attendent une note, et quelqu'un doit vérifier cette note. Nous pourrions tout ajouter aux mêmes instructions. Elles deviendraient longues, et l'agent écrirait puis vérifierait son propre travail.

Nous avons donc ajouté deux agents, et nous avons maintenant [une équipe d'agents IA](/fr/blog/what-is-a-multi-agent-system/). Le rédacteur reçoit les résultats et en fait une note d'une page. Le relecteur compare la note aux résultats, et dit si une phrase n'a pas de source. Il n'a pas écrit la note, donc il n'a aucune raison de la défendre.

<figure>
<img src="/media/blog/build-ai-agent/team-sequential.jpg" width="1600" height="801" alt="L'équipe Competitor Note dans le Studio : un agent qui cherche, un qui rédige et un qui relit, reliés l'un après l'autre." loading="lazy" />
<figcaption>Le même agent, devenu le premier membre d'une équipe. Espace de démonstration, en anglais.</figcaption>
</figure>

Dans le Studio, vous créez l'équipe, puis vous y faites glisser vos agents. Vous devez aussi choisir comment ils travaillent ensemble. Pour une première équipe, faites-les travailler l'un après l'autre. C'est le plus facile à suivre, et vous voyez quel agent s'est trompé. Il y a [quatre autres façons de faire travailler des agents ensemble](/fr/blog/how-ai-agents-work-together/), mais vous n'en aurez pas besoin aujourd'hui.

<figure>
<a href="/media/blog/build-ai-agent/fr-from-one-to-three.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/build-ai-agent/fr-from-one-to-three.svg" alt="Un agent chercheur travaille seul. Puis un rédacteur et un relecteur le rejoignent. La note passe de l'un à l'autre, et une personne décide si elle peut partir." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>D'abord un agent, puis une équipe de trois, et une personne qui décide.</figcaption>
</figure>

## Quand votre équipe IA doit s'arrêter et demander à une personne

Votre équipe doit s'arrêter et demander quand une erreur serait difficile à rattraper. Un e-mail envoyé ne revient pas, et un paiement non plus. Une note pour vos collègues est moins grave, mais vous voulez quand même la lire d'abord.

Dans notre équipe, c'est le relecteur qui pose la question. Quand la note est prête, il écrit : « La note est prête. Peut-elle partir à l'équipe ? » Tout attend alors qu'une personne réponde. Pour choisir le bon moment dans votre propre travail, lisez [où une personne doit décider](/fr/blog/human-in-the-loop-ai/).

<figure>
<img src="/media/blog/build-ai-agent/approval.jpg" width="1600" height="801" alt="L'équipe Competitor Note au travail : le relecteur a vérifié la note, demande si elle peut partir à l'équipe et attend la réponse." loading="lazy" />
<figcaption>L'équipe s'est arrêtée, et elle attend une réponse. Espace de démonstration, en anglais, avec un concurrent inventé.</figcaption>
</figure>

## Ce qui ne marche pas avec un premier agent IA, et comment le corriger

Le problème le plus courant est un agent au travail trop vague. « Tu es un expert en marketing » sonne bien, mais ne dit pas quoi faire le lundi matin. Si votre agent donne des réponses générales, relisez ses instructions et cherchez le résultat exact que vous lui avez demandé. Très souvent, il n'y est pas.

Le deuxième problème est une équipe trop grande dès le premier jour. Avec huit agents et une mauvaise réponse, vous passerez votre soirée à chercher celui qui s'est trompé. Commencez par un seul. Ajoutez le deuxième quand vous savez pourquoi il vous le faut.

Et certains travaux n'ont pas besoin d'agent du tout. Si les étapes sont toujours les mêmes, une [automatisation](/fr/workflows/) les fera chaque fois dans le même ordre. Elle peut quand même appeler votre agent pour une étape. Nous expliquons la différence dans [chatbot, agent IA, équipe IA ou automatisation](/fr/blog/chatbot-agent-team-or-workflow/).

Ne commencez donc pas par l'outil. Commencez par une feuille de papier, et écrivez à votre nouveau collègue ce que vous voulez voir fait chaque semaine. Si vous arrivez à écrire cette page, vous avez déjà fait le plus difficile, et vous pouvez [construire votre agent](/fr/start/) dès aujourd'hui.
