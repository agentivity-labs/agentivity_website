---
title: "BYOK : pourquoi vos agents IA devraient utiliser votre propre clé"
seoTitle: "BYOK pour l'IA : votre propre clé API, votre contrôle"
description: "Avec BYOK, vos agents IA utilisent votre propre clé API. Vous choisissez le modèle, vous fixez les limites et vous pouvez tout arrêter à tout moment."
pubDate: 2026-06-05
updated: 2026-12-25
author: "Agentivity Team"
tags: ["cost-privacy"]
thumb: "/media/blog/thumbs/fr-byok-why-your-ai-platform-shouldnt-touch-your-tokens.jpg"
image: "/media/blog/byok/fr-cover.png"
imageAlt: "Trois agents IA et votre propre clé API, reliés à votre compte chez votre fournisseur d'IA."
lang: fr
faq:
  - q: "Que veut dire BYOK en IA ?"
    a: "BYOK signifie « bring your own key », apportez votre propre clé. La plateforme d'IA appelle le modèle avec votre clé API, depuis votre compte chez OpenAI, Anthropic ou un autre fournisseur. En sécurité du cloud, le même mot désigne autre chose : vos propres clés de chiffrement."
  - q: "Qu'est-ce qu'une clé API ?"
    a: "C'est un long code secret qu'un programme présente à un service. Ce code indique au service quel compte fait la demande. Toute personne qui a votre clé peut utiliser votre compte, donc gardez-la comme un mot de passe."
  - q: "Est-il sûr de donner ma clé API à une plateforme d'IA ?"
    a: "Cela dépend de la façon dont elle la garde. Demandez où la clé est enregistrée, si elle est chiffrée et qui peut l'utiliser. Créez ensuite une clé réservée à cette plateforme, et fixez une limite chez votre fournisseur. En cas de doute, vous annulez cette clé seule."
  - q: "Puis-je utiliser ma clé API OpenAI avec Agentivity ?"
    a: "Oui. Vous pouvez aussi connecter Anthropic, Google Gemini, xAI, DeepSeek, AWS Bedrock et d'autres. Vous pouvez garder plusieurs connexions et choisir celle de chaque agent. Si vous préférez un seul compte pour beaucoup de modèles, vous pouvez connecter OpenRouter."
  - q: "Puis-je changer de modèle d'IA avec BYOK ?"
    a: "Oui. Vous choisissez le modèle dans votre connexion, ou pour un seul agent. Vous pouvez aussi faire passer un agent chez un autre fournisseur. Ses instructions et ses outils restent les mêmes, mais testez-le de nouveau, car deux modèles ne répondent pas de la même façon."
  - q: "Que se passe-t-il si j'annule ma clé ?"
    a: "Vos agents ne peuvent plus appeler le modèle d'IA, donc leur travail s'arrête avec une erreur. Les agents eux-mêmes ne sont pas supprimés. Connectez une nouvelle clé, et ils peuvent reprendre."
---

BYOK pour l'IA signifie « bring your own key » : apportez votre propre clé. Vos agents IA utilisent votre clé API, celle de votre compte chez le fournisseur d'IA, et non celle de la plateforme. C'est donc vous qui décidez des modèles qu'ils utilisent, de la quantité, et du moment où tout s'arrête. Mais votre clé ne protège pas tout.

Si vous travaillez dans la sécurité du cloud, vous connaissez peut-être un autre BYOK, qui concerne les clés de chiffrement. Ici, nous parlons de la clé qui permet à un programme d'utiliser un modèle d'IA.

## Ce qu'est une clé API, et ce qui change quand elle est à vous

Une clé API est un long code secret qu'un programme présente à un service, comme un badge à l'entrée d'un bureau. Le fournisseur d'IA la lit et sait quel compte utiliser. Il ne sait pas qui tient le badge. Notre Academy a une courte leçon sur [ce qu'est une clé API](/fr/academy/providers-models-and-keys/).

Un agent IA a besoin de ce badge chaque fois qu'il réfléchit, car [le modèle d'IA](/fr/academy/what-is-an-llm/) n'est pas dans l'agent. Il tourne chez un fournisseur, comme OpenAI, Anthropic ou Google. Il y a donc toujours une clé quelque part. La question est de savoir à qui elle appartient.

| | La plateforme utilise sa propre clé API | Vous apportez votre propre clé API |
|---|---|---|
| À qui est le compte ? | À la plateforme | À vous |
| Qui choisit les modèles d'IA ? | La plateforme fait la liste | Vous, parmi les modèles de votre fournisseur |
| Qui a le contrat avec le fournisseur d'IA ? | La plateforme | Vous |
| Qui peut annuler la clé ? | La plateforme | Vous |

La première façon est plus simple au départ, car il n'y a rien à connecter. Avec la seconde, vous avez un compte à ouvrir et une clé à surveiller. En échange, les décisions vous reviennent.

<figure>
<a href="/media/blog/byok/fr-two-accounts.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/byok/fr-two-accounts.svg" alt="Deux façons pour des agents IA d'atteindre le fournisseur d'IA : par le compte de la plateforme, ou par votre propre compte, où vous choisissez le modèle, fixez la limite et pouvez tout arrêter." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>Le chemin est le même. Le compte au milieu ne l'est pas.</figcaption>
</figure>

## Ce que vous décidez quand la clé d'IA est la vôtre

Avec BYOK, vous décidez du modèle de chaque agent, de la quantité qu'il peut utiliser et du moment où il doit s'arrêter.

Le modèle vient en premier. Un agent qui trie des messages n'a pas besoin du même modèle qu'un agent qui lit des contrats. Avec votre propre clé API, vous choisissez le modèle selon le travail. Quand votre fournisseur en sort un nouveau, vous pouvez l'essayer sur un agent et laisser les autres comme ils sont. Un petit modèle peut consommer moins d'énergie, mais pas toujours. Nous disons pourquoi dans [notre article sur l'énergie des agents IA](/fr/blog/how-to-make-ai-agents-use-less-energy/).

Vous pouvez ensuite fixer une limite, et c'est ce que l'on oublie souvent. Un agent peut répéter le même travail toute la nuit à cause d'une mauvaise instruction. Chez OpenAI, vous pouvez [fixer une limite mensuelle](https://developers.openai.com/api/docs/guides/spend-limits) pour une clé, et les appels sont refusés quand vous l'atteignez. Chez Anthropic, elle se fixe pour [un « workspace »](https://support.claude.com/en/articles/9796807-creating-and-managing-workspaces), c'est-à-dire un groupe de clés. Une simple alerte ne suffit pas : elle vous prévient, mais elle n'arrête rien.

Et vous pouvez annuler la clé. Cela se fait sur le site du fournisseur, sans rien nous demander. À partir de là, plus personne ne peut utiliser cette clé, quoi qu'il arrive sur la plateforme.

## Où va votre texte quand un agent IA travaille

Votre texte part chez le fournisseur d'IA chaque fois qu'un agent travaille, même quand la clé est à vous. Suivons un e-mail.

Une cliente écrit que sa commande est en retard. Votre agent doit préparer une réponse. Il envoie au modèle d'IA ses instructions, l'e-mail et les lignes utiles de votre tableau de commandes. Le modèle écrit une réponse et la renvoie. Le fournisseur a reçu tout cela, car le modèle ne peut pas travailler sur un texte qu'il ne voit pas.

Avant le fournisseur, il y a un autre endroit à regarder : le serveur où tournent vos agents. Si vous avez installé Agentivity sur votre propre serveur, le texte va de là chez le fournisseur. Il ne passe pas par nos serveurs. Si vous utilisez un espace de travail que nous hébergeons, vos agents tournent sur nos serveurs. Le texte y passe, puis il va chez le fournisseur.

Votre propre clé ne change pas ce chemin. Elle change le compte utilisé à l'arrivée. Ce sont deux questions différentes, et il est facile de les confondre.

<figure>
<a href="/media/blog/byok/fr-path-of-an-email.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/byok/fr-path-of-an-email.svg" alt="Le chemin d'un e-mail. Sur votre propre serveur, il va de votre serveur au fournisseur d'IA. Dans un espace que nous hébergeons, il va du serveur d'Agentivity au fournisseur d'IA. Votre clé sert dans les deux cas." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>Votre clé est la même dans les deux cas. Le serveur, non.</figcaption>
</figure>

## Ce que votre propre clé d'IA ne protège pas

Votre propre clé ne cache rien au fournisseur d'IA. Lisez donc ce que votre fournisseur fait de vos textes, car le contrat est maintenant entre lui et vous.

OpenAI indique qu'il [n'entraîne pas ses modèles](https://developers.openai.com/api/docs/guides/your-data) sur ce que vous envoyez avec une clé API, sauf si vous l'acceptez. Anthropic [dit la même chose](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) pour son API. Les deux gardent normalement les textes jusqu'à 30 jours, avec quelques exceptions.

Faites attention aux clés qui ne coûtent rien. Dans beaucoup de pays, Google peut utiliser ce que vous envoyez au [service Gemini non payant](https://ai.google.dev/gemini-api/terms) pour améliorer ses produits, et des personnes peuvent le lire. Google vous demande lui-même de ne rien y envoyer de personnel ou de confidentiel. La règle est différente en Europe et au Royaume-Uni.

Les outils de votre agent reçoivent aussi des données. Si un agent cherche sur le web, le service de recherche voit la question. S'il envoie un e-mail, le service de messagerie voit l'e-mail. Pour chaque agent, demandez-vous ce qu'il a vraiment besoin de lire, et ne lui donnez pas le reste.

## Comment empêcher d'autres personnes d'utiliser votre clé d'IA

Créez une clé par usage, et ne l'envoyez jamais par e-mail ni dans une messagerie. Si la même clé sert dans cinq outils et que l'un d'eux a un problème, vous devez la changer dans les cinq. Avec une clé par outil, vous en annulez une, et les autres continuent.

Fixez la limite le jour même, avant que le premier agent ne travaille. Choisissez-la basse. Vous pourrez l'augmenter la semaine suivante, quand vous saurez ce que vos agents utilisent vraiment.

Regardez ensuite qui peut s'en servir. Dans Agentivity, une clé enregistrée s'affiche sous forme de points, et personne ne peut la relire à l'écran. Mais un collègue qui peut construire des agents peut en construire un qui utilise votre clé. C'est normal, puisqu'elle sert à cela. Ne donnez donc ce droit qu'à des personnes de confiance. Si votre travail est divisé en espaces, gardez la clé dans celui qui en a besoin. Si vous faites tourner Agentivity sur votre serveur sans page de connexion, [gardez ce serveur privé](/fr/docs/guides/keep-your-server-private/).

Si vous pensez que quelqu'un a copié votre clé, n'attendez pas d'en être sûr. Annulez-la chez le fournisseur, créez-en une nouvelle et placez-la dans votre connexion.

## Comment connecter votre clé à vos agents IA

BYOK se met en place en quelques minutes : vous connectez votre clé une fois, puis vos agents peuvent l'utiliser. Créez d'abord la clé sur le site de votre fournisseur d'IA. Dans Agentivity, ouvrez **Administration**, puis **Credentials**, et choisissez **New credentials**. Sélectionnez votre fournisseur, collez la clé et prenez un modèle dans la liste. Agentivity vérifie la clé auprès du fournisseur avant de l'enregistrer.

<figure>
<img src="/media/blog/byok/credentials.jpg" width="1600" height="904" alt="L'écran Credentials d'Agentivity, en anglais, avec une connexion à un modèle d'IA : son nom, son fournisseur, son modèle, et sa clé affichée sous forme de points." loading="lazy" />
<figcaption>Une connexion, avec sa clé affichée sous forme de points. Espace de démonstration, en anglais.</figcaption>
</figure>

Vous pourrez ajouter une deuxième connexion plus tard, chez un autre fournisseur, et choisir celle de chaque agent. La documentation montre [comment connecter un modèle](/fr/docs/guides/connect-a-model/), écran par écran. Si vous n'avez pas encore d'agent, vous pouvez [ouvrir un espace de travail](/fr/start/) et [construire le premier sans code](/fr/blog/build-ai-agent-team-without-code/).

Avant cela, faites une petite chose aujourd'hui. Ouvrez votre compte chez votre fournisseur d'IA et regardez la liste de vos clés. S'il y en a une dont vous ne savez plus à quoi elle sert, commencez par celle-là.
