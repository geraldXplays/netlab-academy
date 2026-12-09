/**
 * BTS — Culture générale et expression (CGE)
 * Thème de la session 2027 : « Le vrai du faux » (note de service, BO n° 17 du 23 avril 2026).
 * Contenu rédigé en français : c'est la langue de l'épreuve.
 * Les références ci-dessous sont des œuvres utiles pour nourrir l'essai ;
 * elles ne reproduisent pas la bibliographie officielle du BO.
 */

export type Ref = { work: string; author: string; year: string; why: string }
export type Axis = {
  id: string
  title: string
  icon: 'mask' | 'eye' | 'book' | 'news' | 'cpu' | 'scale'
  summary: string
  questions: string[]
  notions: string[]
  refs: Ref[]
  quote?: { text: string; who: string }
}
export type Card = { term: string; def: string; example?: string }
export type TF = { s: string; a: boolean; why: string }
export type EssaySubject = { subject: string; problem: string; plan: { part: string; points: string[] }[]; refs: string[] }

export const CGE_META = {
  theme: 'Le vrai du faux',
  session: 'Session 2027',
  source: 'Note de service publiée au Bulletin officiel n° 17 du 23 avril 2026',
  pitch:
    "Le thème ne se réduit pas à opposer la vérité et le mensonge. Il invite à explorer tout ce qui se trouve entre les deux : l'illusion, la fiction, la vraisemblance, la manipulation, l'erreur, la sincérité… et à se demander comment distinguer le vrai du faux dans un monde saturé d'images et d'informations.",
}

export const AXES: Axis[] = [
  {
    id: 'mentir',
    title: 'Dire vrai, mentir',
    icon: 'mask',
    summary:
      "Le mensonge est une parole volontairement fausse, dite pour tromper. Mais tout mensonge est-il condamnable ? La morale hésite entre une exigence absolue de vérité et une tolérance pour les « pieux mensonges » qui protègent ou rendent la vie sociale possible (politesse, diplomatie, secret médical…).",
    questions: [
      'A-t-on le droit de mentir pour protéger quelqu’un ?',
      'Peut-on vivre en société sans aucun mensonge ?',
      'La sincérité est-elle toujours une qualité ?',
    ],
    notions: ['mensonge', 'sincérité', 'hypocrisie', 'flatterie', 'secret', 'mythomanie'],
    refs: [
      { work: 'Des menteurs (Essais, I, 9)', author: 'Montaigne', year: '1580', why: 'Le mensonge détruit la confiance, fondement de toute relation humaine.' },
      { work: 'Sur un prétendu droit de mentir par humanité', author: 'Kant', year: '1797', why: 'Position absolue : mentir est toujours interdit, même pour sauver un ami. Kant répond à Benjamin Constant.' },
      { work: 'Les Rêveries du promeneur solitaire, 4e promenade', author: 'Rousseau', year: '1782', why: 'Rousseau, qui avait pris pour devise « consacrer sa vie à la vérité », s’interroge sur ses propres mensonges.' },
      { work: 'Tartuffe', author: 'Molière', year: '1669', why: 'L’hypocrite religieux : le faux dévot qui trompe toute une famille.' },
      { work: 'Le Corbeau et le Renard', author: 'La Fontaine', year: '1668', why: 'La flatterie, un mensonge intéressé : « tout flatteur vit aux dépens de celui qui l’écoute ».' },
      { work: 'Les Aventures de Pinocchio', author: 'Collodi', year: '1883', why: 'Le mensonge qui se voit (le nez qui s’allonge) : une fable sur l’éducation à la vérité.' },
    ],
    quote: { text: 'Le mensonge est un vice maudit. Nous ne sommes hommes, et ne nous tenons les uns aux autres que par la parole.', who: 'Montaigne, Essais' },
  },
  {
    id: 'apparences',
    title: 'Apparences et illusions',
    icon: 'eye',
    summary:
      "Nos sens peuvent nous tromper : ce que nous voyons n’est pas toujours ce qui est. Depuis l’Antiquité, les philosophes se méfient des apparences, et les artistes jouent avec elles (trompe-l’œil, perspective, illusions d’optique). Le faux n’est pas toujours un mensonge : c’est parfois une erreur de perception.",
    questions: [
      'Peut-on se fier à ce que l’on voit ?',
      'Une illusion peut-elle être agréable ou utile ?',
      'Comment sortir de ses certitudes ?',
    ],
    notions: ['illusion', 'apparence', 'trompe-l’œil', 'doute', 'simulacre', 'erreur'],
    refs: [
      { work: 'La République, livre VII (allégorie de la caverne)', author: 'Platon', year: 'IVe s. av. J.-C.', why: 'Des prisonniers prennent des ombres pour la réalité : la vérité demande un effort pour sortir de l’illusion.' },
      { work: 'Méditations métaphysiques', author: 'Descartes', year: '1641', why: 'Le doute méthodique : douter de tout ce qui peut tromper (sens, rêve, « malin génie ») pour trouver une certitude.' },
      { work: 'La Trahison des images (« Ceci n’est pas une pipe »)', author: 'René Magritte', year: '1929', why: 'Une image de pipe n’est pas une pipe : la représentation n’est pas la chose.' },
      { work: 'The Truman Show', author: 'Peter Weir (film)', year: '1998', why: 'Un homme découvre que toute sa vie est une émission de télévision : un monde entièrement faux qui semble vrai.' },
      { work: 'Matrix', author: 'Lana et Lilly Wachowski (film)', year: '1999', why: 'Une version moderne de la caverne : l’humanité vit dans une simulation informatique.' },
    ],
    quote: { text: 'Ceci n’est pas une pipe.', who: 'René Magritte, La Trahison des images' },
  },
  {
    id: 'fiction',
    title: 'La fiction : un mensonge qui dit vrai ?',
    icon: 'book',
    summary:
      "Un roman, un film ou une pièce racontent des choses qui ne sont jamais arrivées. Pourtant, la fiction peut révéler des vérités profondes sur l’être humain et la société. Le lecteur accepte le « pacte » : il sait que c’est inventé, mais il y croit le temps de l’histoire. À l’inverse, la fiction peut aussi servir à tromper (fausses biographies, canulars, impostures littéraires).",
    questions: [
      'La fiction peut-elle nous apprendre la vérité ?',
      'Pourquoi aime-t-on croire à des histoires inventées ?',
      'Un auteur a-t-il le droit de tromper son lecteur ?',
    ],
    notions: ['fiction', 'vraisemblance', 'mentir-vrai', 'pacte de lecture', 'canular', 'imposture'],
    refs: [
      { work: 'Citation de Picasso (entretien de 1923)', author: 'Pablo Picasso', year: '1923', why: '« L’art est un mensonge qui nous fait comprendre la vérité. »' },
      { work: 'Le Mentir-vrai', author: 'Louis Aragon', year: '1980', why: 'Le romancier invente, mais ce « mentir » dit une vérité sur lui et sur le monde.' },
      { work: 'Paradoxe sur le comédien', author: 'Diderot', year: 'publié en 1830', why: 'Le grand acteur ne ressent pas ce qu’il joue : il imite l’émotion pour la rendre vraie aux yeux du public.' },
      { work: 'Romain Gary / Émile Ajar', author: 'Romain Gary', year: '1956 et 1975', why: 'Seul auteur à avoir reçu deux fois le prix Goncourt, la seconde fois sous un faux nom (Émile Ajar, La Vie devant soi).' },
      { work: 'Vérités et mensonges (F for Fake)', author: 'Orson Welles (film)', year: '1973', why: 'Documentaire sur un faussaire de tableaux, qui mélange lui-même vrai et faux pour piéger le spectateur.' },
    ],
    quote: { text: 'Je suis un mensonge qui dit toujours la vérité.', who: 'Jean Cocteau' },
  },
  {
    id: 'information',
    title: 'Information et désinformation',
    icon: 'news',
    summary:
      "Les fausses nouvelles ne sont pas nées avec Internet : rumeurs, propagande et canulars existent depuis toujours. Mais les réseaux sociaux accélèrent leur diffusion. On parle aujourd’hui d’« ère de la post-vérité » : les émotions et les croyances comptent parfois plus que les faits. S’informer devient une compétence : vérifier les sources, croiser, se méfier de ses propres biais.",
    questions: [
      'Pourquoi les fausses informations se diffusent-elles si vite ?',
      'Le pouvoir politique a-t-il intérêt à contrôler la vérité ?',
      'Comment devenir un citoyen bien informé ?',
    ],
    notions: ['infox (fake news)', 'désinformation', 'mésinformation', 'propagande', 'post-vérité', 'biais de confirmation', 'complotisme', 'rumeur'],
    refs: [
      { work: '1984', author: 'George Orwell', year: '1949', why: 'Le « ministère de la Vérité » réécrit le passé ; la novlangue empêche de penser. « La guerre, c’est la paix. »' },
      { work: 'Vérité et politique (dans La Crise de la culture)', author: 'Hannah Arendt', year: '1967', why: 'Le mensonge politique menace les faits eux-mêmes, base commune nécessaire à la démocratie.' },
      { work: 'La Guerre des mondes (émission de radio)', author: 'Orson Welles', year: '1938', why: 'Une fiction radiophonique sur une invasion martienne. La « panique générale » qu’elle aurait causée a elle-même été largement exagérée par la presse : un faux sur le faux !' },
      { work: '« Post-truth », mot de l’année du dictionnaire Oxford', author: 'Oxford Dictionaries', year: '2016', why: 'Désigne une situation où les faits objectifs influencent moins l’opinion que les émotions et les croyances.' },
      { work: 'Étude sur la diffusion des fausses nouvelles sur Twitter (revue Science)', author: 'Vosoughi, Roy et Aral (MIT)', year: '2018', why: 'Les fausses informations se propagent plus loin et plus vite que les vraies, notamment parce qu’elles sont plus surprenantes.' },
    ],
    quote: { text: 'Qui contrôle le passé contrôle l’avenir ; qui contrôle le présent contrôle le passé.', who: 'George Orwell, 1984' },
  },
  {
    id: 'numerique',
    title: 'Le faux à l’ère numérique',
    icon: 'cpu',
    summary:
      "Retouche photo, montage, et maintenant intelligence artificielle : il n’a jamais été aussi facile de fabriquer un faux crédible. Les deepfakes imitent un visage ou une voix ; les images générées par IA trompent des millions de personnes. Pour un futur technicien informatique, c’est aussi une question de sécurité : l’hameçonnage (phishing) repose entièrement sur le faux (faux expéditeur, faux site, fausse urgence).",
    questions: [
      'Peut-on encore croire ce que l’on voit ?',
      'Faut-il interdire les deepfakes ?',
      'La technique peut-elle nous aider à distinguer le vrai du faux ?',
    ],
    notions: ['deepfake', 'image générée par IA', 'retouche', 'hameçonnage (phishing)', 'usurpation d’identité', 'vérification des faits (fact-checking)', 'esprit critique'],
    refs: [
      { work: 'Photographies retouchées sous Staline', author: 'URSS', year: 'années 1930', why: 'Les opposants exécutés étaient effacés des photos officielles (par exemple Nikolaï Iejov, retiré d’une photo aux côtés de Staline).' },
      { work: 'Le pape François en doudoune blanche', author: 'Image générée avec Midjourney', year: '2023', why: 'Une image entièrement fabriquée par IA, devenue virale et crue vraie par des millions d’internautes.' },
      { work: 'Hameçonnage (phishing)', author: 'Cybersécurité', year: 'aujourd’hui', why: 'Faux e-mails de banque ou de livraison : le faux devient une arme. Lien direct avec le bloc cybersécurité du BTS SIO.' },
      { work: 'Services de vérification des faits', author: 'Rubriques de fact-checking des médias', year: 'aujourd’hui', why: 'Des journalistes vérifient les affirmations virales : remonter à la source, recherche d’image inversée, croiser les sources.' },
    ],
    quote: { text: 'Une image vaut mille mots… mais une image truquée peut en valoir mille mensonges.', who: 'Formule à réutiliser dans une conclusion (pas une citation d’auteur)' },
  },
  {
    id: 'societe',
    title: 'Le faux dans la société : copies, masques et faux-semblants',
    icon: 'scale',
    summary:
      "Le faux est partout dans la vie quotidienne : contrefaçons, faux diplômes, faux avis en ligne, mais aussi les masques sociaux que chacun porte. Le faux peut être un crime (fraude, faux en écriture), un jeu (déguisement, carnaval) ou une forme d’art (copie, pastiche). Et parfois la copie est si parfaite qu’elle trompe les experts.",
    questions: [
      'Une copie parfaite a-t-elle la même valeur que l’original ?',
      'Sommes-nous toujours nous-mêmes en société ?',
      'Pourquoi le faux fascine-t-il autant ?',
    ],
    notions: ['contrefaçon', 'copie', 'original', 'authenticité', 'faussaire', 'imposture', 'masque social'],
    refs: [
      { work: 'Han van Meegeren, faussaire de Vermeer', author: 'Affaire historique', year: 'procès en 1947', why: 'Ses faux Vermeer ont trompé les experts ; l’un fut même acheté par Göring.' },
      { work: 'Vérité et mensonge au sens extra-moral', author: 'Nietzsche', year: '1873', why: 'Les « vérités » seraient des illusions dont on a oublié qu’elles en sont : une remise en cause radicale.' },
      { work: 'Arrête-moi si tu peux (Catch Me If You Can)', author: 'Steven Spielberg (film)', year: '2002', why: 'Inspiré de l’histoire de Frank Abagnale, imposteur et faussaire de chèques devenu célèbre.' },
    ],
    quote: { text: 'Nous sommes si accoutumés à nous déguiser aux autres qu’enfin nous nous déguisons à nous-mêmes.', who: 'La Rochefoucauld, Maximes' },
  },
]

export const CARDS: Card[] = [
  { term: 'Vérité', def: 'Accord entre ce que l’on dit et la réalité (vérité des faits), ou caractère de ce qui est vrai.', example: 'La vérité scientifique se démontre et se vérifie.' },
  { term: 'Véracité', def: 'Qualité d’une personne qui dit la vérité, ou d’un récit qui est vrai.', example: 'On doute de la véracité de son témoignage.' },
  { term: 'Vraisemblance', def: 'Ce qui semble vrai, crédible — sans l’être forcément. Une règle d’or de la fiction classique.', example: '« Le vrai peut quelquefois n’être pas vraisemblable » (Boileau).' },
  { term: 'Sincérité', def: 'Dire ce que l’on pense vraiment. On peut être sincère… et se tromper.', example: 'Un témoin sincère peut se tromper de bonne foi.' },
  { term: 'Mensonge', def: 'Affirmation que l’on sait fausse, dite dans l’intention de tromper.', example: 'L’erreur n’est pas un mensonge : il manque l’intention.' },
  { term: 'Erreur', def: 'Affirmation fausse dite de bonne foi, sans intention de tromper.' },
  { term: 'Hypocrisie', def: 'Fait d’afficher des sentiments ou des vertus que l’on n’a pas.', example: 'Tartuffe, de Molière, est le modèle de l’hypocrite.' },
  { term: 'Mythomanie', def: 'Tendance pathologique à mentir, à inventer des histoires et parfois à y croire soi-même.' },
  { term: 'Illusion', def: 'Perception ou croyance fausse qui nous paraît vraie.', example: 'Illusion d’optique, illusion de toute-puissance…' },
  { term: 'Simulacre', def: 'Apparence qui imite la réalité sans en avoir la substance.' },
  { term: 'Fiction', def: 'Œuvre ou récit inventé, que le lecteur sait inventé (pacte de lecture).' },
  { term: 'Infox (fake news)', def: 'Fausse information diffusée, souvent pour tromper. « Infox » est le terme français recommandé depuis 2018.' },
  { term: 'Désinformation', def: 'Diffusion volontaire de fausses informations pour tromper ou manipuler.' },
  { term: 'Mésinformation', def: 'Diffusion d’une fausse information sans intention de nuire (on la croit vraie et on la partage).' },
  { term: 'Propagande', def: 'Action organisée pour influencer l’opinion, souvent au service d’un pouvoir politique.' },
  { term: 'Post-vérité', def: 'Situation où les émotions et croyances influencent plus l’opinion que les faits objectifs.' },
  { term: 'Biais de confirmation', def: 'Tendance à croire et retenir les informations qui confirment ce que l’on pense déjà.' },
  { term: 'Complotisme', def: 'Tendance à expliquer les événements par un complot caché, souvent sans preuves.' },
  { term: 'Deepfake (hypertrucage)', def: 'Vidéo, image ou voix truquée par intelligence artificielle pour faire dire ou faire à quelqu’un ce qu’il n’a jamais dit ou fait.' },
  { term: 'Fact-checking', def: 'Vérification des faits : contrôler une affirmation en remontant aux sources fiables.' },
  { term: 'Authenticité', def: 'Caractère de ce qui est original, véritable, non falsifié.' },
  { term: 'Contrefaçon', def: 'Copie illégale d’un produit, d’une marque ou d’une œuvre, présentée comme l’original.' },
  { term: 'Imposture', def: 'Fait de tromper en se faisant passer pour quelqu’un d’autre ou pour ce qu’on n’est pas.' },
  { term: 'Canular', def: 'Tromperie faite pour s’amuser ou pour tester la crédulité du public.' },
]

export const EXAM = {
  duration: '3 heures',
  corpus: 'Un corpus de 2 à 3 documents de nature différente (texte littéraire, article, essai, image, dessin de presse, graphique…) en lien avec le thème.',
  parts: [
    {
      title: 'Partie 1 — Questions sur le corpus',
      points: '10 points',
      what: 'Répondre à des questions qui obligent à comprendre les documents et à les confronter entre eux.',
      method: [
        'Lire toutes les questions AVANT les documents, pour savoir quoi chercher.',
        'Lire chaque document en notant : auteur, date, nature, idée principale, ton.',
        'Pour chaque question, répondre en un paragraphe organisé : une idée, appuyée sur une référence précise au document (citation courte entre guillemets ou description de l’image).',
        'Quand on demande de confronter : montrer les points communs ET les différences entre les documents.',
        'Toujours reformuler avec ses propres mots : on n’attend pas une paraphrase.',
      ],
    },
    {
      title: 'Partie 2 — Essai',
      points: '10 points',
      what: 'Répondre à une question de façon argumentée et personnelle, en s’appuyant sur le corpus, ses lectures, sa culture et ses connaissances sur le thème.',
      method: [
        'Analyser le sujet : définir chaque mot-clé, repérer les mots qui posent problème.',
        'Formuler une problématique : la vraie question que pose le sujet.',
        'Faire un plan en 2 ou 3 parties (par exemple : oui… / mais… / en réalité…).',
        'Chaque paragraphe = Argument + Explication + Illustration (exemple précis : œuvre, auteur, date, fait).',
        'Introduction : accroche, présentation du sujet, problématique, annonce du plan. Conclusion : bilan clair + ouverture.',
        'Garder 10 minutes pour relire l’orthographe : elle compte.',
      ],
    },
  ],
  timing: [
    { step: 'Lecture des questions et du corpus', min: 30 },
    { step: 'Rédaction de la partie 1', min: 60 },
    { step: 'Analyse du sujet d’essai + plan au brouillon', min: 25 },
    { step: 'Rédaction de l’essai', min: 55 },
    { step: 'Relecture', min: 10 },
  ],
}

export const TRUE_FALSE: TF[] = [
  { s: 'Le thème de CGE pour la session 2027 du BTS est « Le vrai du faux ».', a: true, why: 'Il a été publié au Bulletin officiel n° 17 du 23 avril 2026, et il est commun à toutes les spécialités de BTS.' },
  { s: 'L’épreuve écrite de CGE dure 4 heures et comporte une synthèse de documents.', a: false, why: 'C’était l’ancien format. Depuis la session 2025 : 3 heures, des questions sur un corpus (10 pts) puis un essai (10 pts).' },
  { s: 'Se tromper, c’est mentir.', a: false, why: 'Le mensonge suppose l’intention de tromper. L’erreur est dite de bonne foi.' },
  { s: 'Pour Kant, on n’a jamais le droit de mentir, même pour sauver un ami.', a: true, why: 'Dans « Sur un prétendu droit de mentir par humanité » (1797), il défend une position absolue, contre Benjamin Constant.' },
  { s: 'Dans l’allégorie de la caverne, les prisonniers voient directement le monde réel.', a: false, why: 'Ils ne voient que des ombres projetées sur un mur, qu’ils prennent pour la réalité (Platon, La République, livre VII).' },
  { s: 'Le tableau de Magritte « Ceci n’est pas une pipe » représente… une pipe.', a: true, why: 'C’est tout le paradoxe : c’est une image de pipe, pas une vraie pipe. La représentation n’est pas la chose.' },
  { s: 'Romain Gary a reçu deux fois le prix Goncourt.', a: true, why: 'En 1956 (Les Racines du ciel) et en 1975 sous le pseudonyme Émile Ajar (La Vie devant soi), alors que le prix ne peut être donné qu’une fois.' },
  { s: 'La diffusion de La Guerre des mondes par Orson Welles en 1938 a provoqué une panique dans tous les États-Unis.', a: false, why: 'C’est une légende largement exagérée par les journaux de l’époque. Bel exemple de « faux » sur le thème du faux !' },
  { s: 'Dans 1984 d’Orwell, le ministère de la Vérité est chargé de réécrire le passé.', a: true, why: 'Il falsifie archives et journaux pour que le passé corresponde toujours à ce que dit le Parti.' },
  { s: '« Infox » est le terme français recommandé pour « fake news ».', a: true, why: 'Il a été recommandé en 2018 par la commission chargée de l’enrichissement de la langue française.' },
  { s: 'Désinformation et mésinformation, c’est exactement la même chose.', a: false, why: 'La désinformation est volontaire ; la mésinformation est le partage d’une fausse information qu’on croit vraie.' },
  { s: 'Selon une étude du MIT publiée en 2018, les fausses nouvelles circulent plus vite que les vraies sur Twitter.', a: true, why: 'Vosoughi, Roy et Aral (revue Science) ont montré qu’elles se propagent plus loin et plus vite, car elles surprennent davantage.' },
  { s: 'Le biais de confirmation nous pousse à chercher des informations qui contredisent nos opinions.', a: false, why: 'C’est l’inverse : on retient surtout ce qui confirme ce que l’on pense déjà.' },
  { s: 'Un deepfake peut imiter la voix d’une personne.', a: true, why: 'Les hypertrucages par IA peuvent imiter un visage, une voix ou les deux.' },
  { s: 'L’hameçonnage (phishing) repose sur l’usurpation de l’identité d’un expéditeur de confiance.', a: true, why: 'Faux expéditeur, faux site, fausse urgence : c’est une application directe du thème en cybersécurité.' },
  { s: 'Dans l’essai, il suffit de donner son opinion sans exemples.', a: false, why: 'Chaque argument doit être expliqué et illustré par des exemples précis (œuvres, auteurs, faits, documents du corpus).' },
  { s: 'Dans la partie 1, citer un document permet d’appuyer sa réponse.', a: true, why: 'Une courte citation entre guillemets, ou une description précise d’une image, prouve que l’on s’appuie sur le corpus.' },
  { s: 'Une problématique, c’est simplement le sujet recopié.', a: false, why: 'C’est la vraie question que pose le sujet, souvent une tension entre deux idées.' },
  { s: 'Pour Picasso, « l’art est un mensonge qui nous fait comprendre la vérité ».', a: true, why: 'Idée clé de l’axe sur la fiction : on invente pour mieux révéler le réel.' },
  { s: 'Une photo est toujours une preuve objective de la réalité.', a: false, why: 'Cadrage, retouche, montage, IA : une photo peut tromper. Sous Staline déjà, on effaçait des personnes des photos officielles.' },
]

export const ESSAYS: EssaySubject[] = [
  {
    subject: 'Faut-il toujours dire la vérité ?',
    problem: 'La vérité est-elle un devoir absolu, ou existe-t-il des situations où mentir est plus juste ?',
    plan: [
      { part: 'I. La vérité est nécessaire à la vie en commun', points: ['Le mensonge détruit la confiance (Montaigne, « Des menteurs »).', 'Position absolue de Kant : mentir est toujours un tort.', 'Le menteur finit par se trahir (Pinocchio).'] },
      { part: 'II. Mais certains mensonges semblent légitimes', points: ['Mentir pour protéger quelqu’un (Benjamin Constant contre Kant).', 'La politesse et la diplomatie reposent sur de petits mensonges.', 'Le secret professionnel ou médical : se taire n’est pas mentir.'] },
      { part: 'III. Dire vrai avec tact : l’art de la vérité', points: ['Choisir le moment et la manière de dire une vérité difficile.', 'La sincérité n’oblige pas à tout dire.', 'Ouverture : à l’ère des réseaux sociaux, la vérité des faits devient un enjeu collectif (Arendt).'] },
    ],
    refs: ['Montaigne', 'Kant', 'Rousseau', 'Molière, Tartuffe'],
  },
  {
    subject: 'La fiction peut-elle nous apprendre la vérité ?',
    problem: 'Comment une histoire inventée peut-elle révéler quelque chose de vrai sur le monde et sur nous ?',
    plan: [
      { part: 'I. La fiction est par nature un « mensonge »', points: ['Elle raconte des faits qui n’ont pas eu lieu.', 'Elle peut tromper : canulars, impostures (Gary / Ajar, F for Fake).'] },
      { part: 'II. Pourtant, elle dit vrai autrement', points: ['« L’art est un mensonge qui nous fait comprendre la vérité » (Picasso).', 'Le « mentir-vrai » d’Aragon.', '1984 d’Orwell : une fiction qui éclaire la propagande réelle.'] },
      { part: 'III. Une vérité qui dépend du lecteur', points: ['Le pacte de lecture : on sait que c’est inventé.', 'La fiction développe l’esprit critique… si on la lit comme une fiction.'] },
    ],
    refs: ['Picasso', 'Aragon', 'Orwell, 1984', 'Romain Gary'],
  },
  {
    subject: 'Peut-on encore croire ce que l’on voit ?',
    problem: 'À l’heure des images truquées et de l’IA, nos yeux sont-ils encore un moyen fiable d’accéder à la vérité ?',
    plan: [
      { part: 'I. Nos sens nous ont toujours trompés', points: ['Allégorie de la caverne (Platon).', 'Le doute de Descartes.', 'Magritte : l’image n’est pas la chose.'] },
      { part: 'II. Le numérique multiplie les faux crédibles', points: ['Photos retouchées sous Staline.', 'Deepfakes et images générées par IA (le pape en doudoune, 2023).', 'Les fausses informations circulent plus vite que les vraies (étude du MIT, 2018).'] },
      { part: 'III. Apprendre à regarder : l’esprit critique', points: ['Vérifier la source, recherche d’image inversée, croiser les sources.', 'Le rôle du fact-checking et de l’éducation aux médias.', 'Ouverture : la technique peut aussi aider à détecter le faux.'] },
    ],
    refs: ['Platon', 'Descartes', 'Magritte', 'The Truman Show'],
  },
  {
    subject: 'Les réseaux sociaux nous éloignent-ils de la vérité ?',
    problem: 'Les réseaux sociaux favorisent-ils la circulation du faux, ou peuvent-ils aussi servir la vérité ?',
    plan: [
      { part: 'I. Des outils qui favorisent le faux', points: ['Vitesse de diffusion et viralité des infox.', 'Bulles de filtres et biais de confirmation.', 'L’ère de la « post-vérité » (mot de l’année 2016).'] },
      { part: 'II. Mais aussi des outils de vérité', points: ['Témoignages directs, lanceurs d’alerte.', 'Comptes de fact-checking, notes de contexte.'] },
      { part: 'III. La responsabilité de chacun', points: ['Vérifier avant de partager.', 'Éducation aux médias et à l’information.'] },
    ],
    refs: ['Arendt', 'Orwell', 'Étude du MIT (2018)'],
  },
  {
    subject: 'Le mensonge est-il toujours condamnable ?',
    problem: 'Faut-il juger un mensonge en lui-même, ou selon ses intentions et ses conséquences ?',
    plan: [
      { part: 'I. Le mensonge est une faute morale', points: ['Il trahit la confiance (Montaigne).', 'L’hypocrisie dénoncée par Molière (Tartuffe).'] },
      { part: 'II. Certains mensonges sont excusables, voire utiles', points: ['Le mensonge pour protéger.', 'Le mensonge social et la politesse.', 'La fiction : un mensonge accepté par tous.'] },
      { part: 'III. Le danger du mensonge organisé', points: ['Propagande et manipulation (1984).', 'Le mensonge politique détruit les faits communs (Arendt).'] },
    ],
    refs: ['Montaigne', 'Molière', 'Orwell', 'Arendt'],
  },
]

/* ───────────── Parcours débutant : « Je pars de zéro » ───────────── */

export type Step = {
  id: string
  title: string
  short: string
  explain: string[]
  example?: { label: string; text: string }
  remember: string
  check?: { q: string; options: string[]; answer: number; why: string }
}

export const STEPS: Step[] = [
  {
    id: 'cest-quoi',
    title: 'La CGE, c’est quoi ?',
    short: 'Une matière pour apprendre à comprendre des documents et à donner son avis de façon organisée.',
    explain: [
      'CGE veut dire « Culture générale et expression ». Ce n’est pas un cours de littérature compliqué : on t’apprend à lire, réfléchir et écrire clairement.',
      'Chaque année, il y a UN thème. Cette année : « Le vrai du faux ». Tous les documents et tous les sujets parlent de ce thème.',
      'Le jour de l’examen : 3 heures, sur 20 points. D’abord des questions sur des documents (10 pts), puis un essai où tu donnes ton avis (10 pts).',
    ],
    remember: 'Un thème par an · 3 h · 2 parties de 10 points : questions + essai.',
    check: { q: 'Combien de parties comporte l’épreuve écrite ?', options: ['1 seule : une dissertation', '2 : des questions sur des documents, puis un essai', '3 : synthèse, questions et oral'], answer: 1, why: 'Depuis 2025 : questions sur le corpus (10 pts) puis essai (10 pts).' },
  },
  {
    id: 'theme-simple',
    title: 'Le thème « Le vrai du faux » en 5 idées',
    short: 'Comment distinguer ce qui est vrai de ce qui est faux — et pourquoi ce n’est pas toujours simple.',
    explain: [
      '1. Mentir, c’est dire quelque chose de faux EXPRÈS. Se tromper, ce n’est pas mentir.',
      '2. Nos yeux peuvent nous tromper : illusions, apparences, photos truquées.',
      '3. La fiction (romans, films) est « fausse »… mais peut dire des choses vraies sur la vie.',
      '4. Les fausses informations (infox, « fake news ») circulent vite, surtout sur les réseaux sociaux.',
      '5. Avec l’intelligence artificielle, on peut fabriquer des faux très crédibles (deepfakes). Il faut vérifier les sources.',
    ],
    example: { label: 'Un exemple de ta vie', text: 'Tu vois une vidéo d’une star qui dit quelque chose de choquant. Avant d’y croire : qui l’a publiée ? Est-ce qu’un média sérieux en parle ? Ça peut être un deepfake. C’est exactement le thème !' },
    remember: 'Mensonge ≠ erreur · apparences · fiction · infox · deepfakes.',
    check: { q: 'Quelqu’un donne une mauvaise date d’anniversaire parce qu’il s’est trompé. Est-ce un mensonge ?', options: ['Oui, c’est faux donc c’est un mensonge', 'Non, c’est une erreur : il n’a pas voulu tromper'], answer: 1, why: 'Le mensonge suppose l’intention de tromper. Sans intention, c’est une erreur.' },
  },
  {
    id: 'lire-doc',
    title: 'Lire un document sans paniquer',
    short: 'Pour chaque document, réponds à 5 petites questions.',
    explain: [
      'QUI ? L’auteur (écrivain, journaliste, peintre…).',
      'QUAND ? La date : elle aide à comprendre le contexte.',
      'QUOI ? Le type de document : roman, article, poème, image, dessin de presse, graphique…',
      'DE QUOI ÇA PARLE ? L’idée principale, en une phrase avec tes mots.',
      'LIEN AVEC LE THÈME ? Qu’est-ce que ce document dit sur le vrai et le faux ?',
    ],
    example: { label: 'Exemple avec un tableau', text: 'QUI : René Magritte. QUAND : 1929. QUOI : un tableau. IDÉE : on voit une pipe avec écrit « Ceci n’est pas une pipe ». LIEN : une image n’est pas la réalité, elle peut nous tromper.' },
    remember: 'Qui · Quand · Quoi · Idée principale · Lien avec le thème.',
  },
  {
    id: 'repondre',
    title: 'Répondre à une question sur le corpus',
    short: 'Une bonne réponse = une idée + une preuve tirée du document + une explication.',
    explain: [
      'Commence par répondre directement à la question, en une phrase.',
      'Donne une PREUVE : une courte citation entre guillemets, ou une description précise de l’image.',
      'EXPLIQUE ta preuve : « Cela montre que… ».',
      'N’écris pas « je pense que » ici : dans la partie 1, on analyse les documents, on ne donne pas son avis.',
    ],
    example: { label: 'Question : selon le document 1, pourquoi le mensonge est-il dangereux ?', text: 'Selon Montaigne, le mensonge est dangereux car il détruit la confiance entre les hommes. Il écrit : « Nous ne sommes hommes, et ne nous tenons les uns aux autres que par la parole. » Cela montre que, sans parole vraie, la vie en société devient impossible.' },
    remember: 'Réponse directe → preuve (citation) → explication.',
    check: { q: 'Que faut-il mettre entre guillemets ?', options: ['Ton opinion personnelle', 'Les mots exacts tirés du document', 'Le titre de ta copie'], answer: 1, why: 'Les guillemets servent à citer exactement le document : c’est ta preuve.' },
  },
  {
    id: 'comparer',
    title: 'Comparer deux documents',
    short: 'On cherche ce qui est PAREIL et ce qui est DIFFÉRENT.',
    explain: [
      'Points communs : « Les deux documents montrent que… », « De même… », « Comme… ».',
      'Différences : « En revanche… », « Alors que le document 1…, le document 2… », « À l’inverse… ».',
      'Compare des choses précises : l’idée, le ton (sérieux, humoristique), le type de document, l’époque.',
    ],
    example: { label: 'Exemple', text: 'Les deux documents parlent d’images qui trompent. Alors que Magritte (1929) montre avec humour qu’une image n’est pas la réalité, l’article sur les deepfakes montre que ce danger est devenu très sérieux avec l’intelligence artificielle.' },
    remember: 'De même / Comme (pareil) · Alors que / En revanche (différent).',
  },
  {
    id: 'sujet',
    title: 'Comprendre un sujet d’essai',
    short: 'Avant d’écrire, souligne les mots importants et reformule la question avec tes mots.',
    explain: [
      'Souligne chaque mot-clé et définis-le simplement.',
      'Repère les petits mots qui changent tout : « toujours », « encore », « seulement », « faut-il »…',
      'Reformule le sujet sous forme d’une vraie question : c’est ta problématique.',
    ],
    example: { label: 'Sujet : « Faut-il toujours dire la vérité ? »', text: 'Mots-clés : « faut-il » (est-ce obligatoire ?), « toujours » (dans TOUTES les situations ?), « la vérité » (ce qui est vrai). Problématique : la vérité est-elle obligatoire dans toutes les situations, ou peut-on parfois mentir pour une bonne raison ?' },
    remember: 'Mots-clés → définitions → petit mot piège → problématique.',
    check: { q: 'Dans « Faut-il TOUJOURS dire la vérité ? », quel mot est le plus important ?', options: ['« Faut-il »', '« toujours »', '« dire »'], answer: 1, why: '« Toujours » ouvre le débat : il y a peut-être des exceptions. C’est là que se trouve le problème.' },
  },
  {
    id: 'plan',
    title: 'Faire un plan simple',
    short: 'Le plan le plus facile : OUI… / MAIS… / EN FAIT…',
    explain: [
      'Partie I (OUI) : les arguments qui vont dans le sens du sujet.',
      'Partie II (MAIS) : les arguments contre, les limites.',
      'Partie III (EN FAIT) — facultative : une solution nuancée, ton avis réfléchi.',
      '2 ou 3 arguments par partie suffisent. Chaque argument a un exemple.',
    ],
    example: { label: 'Plan pour « Faut-il toujours dire la vérité ? »', text: 'I. OUI : la vérité crée la confiance (Montaigne) ; mentir est une faute (Kant).\nII. MAIS : on ment parfois pour protéger quelqu’un ; la politesse demande de petits mensonges.\nIII. EN FAIT : il faut dire la vérité, mais avec tact, au bon moment.' },
    remember: 'I. Oui · II. Mais · III. En fait (nuance).',
  },
  {
    id: 'paragraphe',
    title: 'Écrire un paragraphe qui rapporte des points',
    short: 'Chaque paragraphe = A-E-I : Argument, Explication, Illustration.',
    explain: [
      'A — Argument : ton idée en une phrase claire.',
      'E — Explication : pourquoi c’est vrai (2-3 phrases).',
      'I — Illustration : un exemple PRÉCIS avec un nom, un titre, une date.',
      'Termine par une petite phrase qui relie au sujet.',
    ],
    example: { label: 'Paragraphe modèle', text: '(A) Tout d’abord, dire la vérité est nécessaire pour vivre ensemble. (E) En effet, si chacun mentait, plus personne ne pourrait faire confiance aux autres, et aucune relation ne serait possible. (I) C’est ce que montre Montaigne dans ses Essais (1580) : pour lui, « nous ne nous tenons les uns aux autres que par la parole ». Ainsi, la vérité est la base de la société.' },
    remember: 'Argument → Explication → Illustration (nom + titre + date).',
    check: { q: 'Quel exemple est le meilleur dans un essai ?', options: ['« Comme on le voit souvent dans la vie »', '« Dans 1984 de George Orwell (1949), le ministère de la Vérité réécrit le passé »', '« Tout le monde sait que c’est vrai »'], answer: 1, why: 'Un bon exemple est précis : un auteur, un titre, une date, un fait.' },
  },
  {
    id: 'intro-conclu',
    title: 'Introduction et conclusion : les modèles à remplir',
    short: 'Il suffit de suivre ces modèles, étape par étape.',
    explain: [
      'INTRODUCTION — 1. Accroche (un fait, une citation, une actualité). 2. Présenter le sujet. 3. Poser la problématique. 4. Annoncer le plan : « Nous verrons d’abord que… puis que… ».',
      'CONCLUSION — 1. Répondre clairement à la problématique (bilan). 2. Une ouverture : une question plus large ou une actualité.',
    ],
    example: { label: 'Introduction modèle', text: 'En 2023, une image du pape en doudoune blanche, fabriquée par une intelligence artificielle, a trompé des millions de personnes. Cet exemple montre qu’il est de plus en plus difficile de distinguer le vrai du faux. Faut-il alors toujours dire la vérité, ou le mensonge peut-il parfois être justifié ? Nous verrons d’abord que la vérité est nécessaire à la vie en société, puis que certains mensonges semblent pourtant légitimes.' },
    remember: 'Intro : accroche → sujet → problématique → plan. Conclusion : bilan → ouverture.',
  },
  {
    id: 'outils',
    title: 'Ta boîte à outils',
    short: 'Des mots et des phrases toutes prêtes à réutiliser.',
    explain: [
      'Pour commencer : Tout d’abord · Premièrement · D’abord.',
      'Pour ajouter : De plus · En outre · Par ailleurs.',
      'Pour opposer : Cependant · Pourtant · En revanche · Toutefois.',
      'Pour expliquer : En effet · Car · C’est pourquoi.',
      'Pour donner un exemple : Par exemple · C’est le cas de · Comme le montre…',
      'Pour conclure : Ainsi · Finalement · En conclusion · Pour conclure.',
    ],
    remember: 'Un connecteur au début de chaque paragraphe = une copie claire et organisée.',
  },
]
