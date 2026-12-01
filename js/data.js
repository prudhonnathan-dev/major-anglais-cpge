// =========================================================================
// DONNÉES PÉDAGOGIQUES CPGE SCIENTIFIQUE — PARTIE 1 : LEXIQUE & THÈME FR→EN
// =========================================================================

const VOCAB_CATEGORIES = [
  { id: 'sciences',   label: 'Sciences, IA & Tech',    chip: 'chip-navy',    desc: 'Innovation, recherche fondamentale, intelligence artificielle et numérique.' },
  { id: 'connecteurs',label: 'Connecteurs & Logique',  chip: 'chip-emerald', desc: 'Articulations C1/C2 pour structurer synthèses, essais et khôlles.' },
  { id: 'ecologie',   label: 'Climat & Énergie',       chip: 'chip-emerald', desc: 'Transition énergétique, dérèglement climatique et limites planétaires.' },
  { id: 'societe',    label: 'Société & Démocratie',   chip: 'chip-plum',    desc: 'Cohésion sociale, médias, polarisation et institutions politiques.' },
  { id: 'economie',   label: 'Économie & Travail',     chip: 'chip-amber',   desc: 'Mondialisation, automatisation, inégalités et souveraineté industrielle.' },
  { id: 'bioethique', label: 'Santé & Bioéthique',     chip: 'chip-navy',    desc: 'Génétique, médecine prédictive, longévité et garde-fous éthiques.' },
  { id: 'analyse',    label: 'Verbes d’Analyse',       chip: 'chip-plum',    desc: 'Verbes académiques précis pour bannir "show", "say" et "talk about".' },
  { id: 'pieges',     label: 'Faux-Amis & Pièges',     chip: 'chip-terra',   desc: 'Les erreurs classiques sanctionnées par les jurys X-ENS, Mines et Centrale.' },
  { id: 'geopolitique', label: 'Géopolitique & Monde', chip: 'chip-navy',    desc: 'Relations internationales, soft power, sécurité énergétique et souveraineté.' },
  { id: 'education',  label: 'Éducation & Recherche',  chip: 'chip-amber',   desc: 'Université, méritocratie, fuite des cerveaux, esprit critique et filières STEM.' },
  { id: 'cyber',      label: 'Cyber & Vie Privée',     chip: 'chip-terra',   desc: 'Données personnelles, chiffrement, surveillance biométrique et cyberattaques.' },
  { id: 'espace_phys',label: 'Espace & Énergies Futures', chip: 'chip-navy', desc: 'Fusion nucléaire, quantique, orbite basse, hydrogène vert et stockage réseau.' },
  { id: 'urbanisme',  label: 'Villes & Mobilité',      chip: 'chip-emerald', desc: 'Étalement urbain, gentrification, logement abordable et transports durables.' },
  { id: 'culture_medias', label: 'Médias, Art & Culture', chip: 'chip-plum', desc: 'Journalisme d’investigation, économie de l’attention, droits d’auteur et IA.' },
  { id: 'droit_ethique',  label: 'Droit & Gouvernance', chip: 'chip-amber',  desc: 'État de droit, traités contraignants, lobbying, principe de précaution.' },
  { id: 'idiomes_c2', label: 'Idiomes C2 du Major',    chip: 'chip-emerald', desc: 'Tournures idiomatiques de très haut niveau pour faire la différence à l’écrit.' }
];

const VOCAB_DATA = [
  // --- 1. SCIENCES, IA & TECH (14) ---
  { id:'sc1', cat:'sciences', en:'a breakthrough', fr:'une percée majeure / avancée décisive', pos:'n.', level:'Essentiel',
    example:'Nuclear fusion achieved a long-awaited breakthrough when the reactor produced a net energy gain.',
    exampleFr:'La fusion nucléaire a réalisé une percée longtemps attendue lorsque le réacteur a produit un gain net d’énergie.',
    tip:'On dit « make / achieve a breakthrough in + domaine ». Plus idiomatique que "a big progress" (qui est fautif car progress est indénombrable !).' },
  { id:'sc2', cat:'sciences', en:'cutting-edge / state-of-the-art', fr:'de pointe / à la fine pointe de la technologie', pos:'adj.', level:'C1',
    example:'Cutting-edge algorithms now detect early-stage tumours with higher accuracy than human radiologists.',
    exampleFr:'Des algorithmes de pointe détectent désormais des tumeurs précoces avec une précision supérieure à celle des radiologues.',
    tip:'Prend un trait d’union en position épithète (cutting-edge research) mais pas en position attribut (this technology is state of the art).' },
  { id:'sc3', cat:'sciences', en:'a paradigm shift', fr:'un changement de paradigme / bouleversement profond', pos:'n.', level:'C2',
    example:'Generative AI represents a paradigm shift comparable to the advent of the printing press.',
    exampleFr:'L’IA générative représente un changement de paradigme comparable à l’avènement de l’imprimerie.',
    tip:'Excellent dans une phrase d’accroche ou de contextualisation sur l’IA, le quantique ou la transition énergétique.' },
  { id:'sc4', cat:'sciences', en:'to harness', fr:'exploiter / maîtriser / canaliser (une ressource, une technologie)', pos:'v.', level:'C2',
    example:'Engineers are racing to harness offshore wind power without disrupting marine ecosystems.',
    exampleFr:'Les ingénieurs s’empressent d’exploiter l’énergie éolienne en mer sans perturber les écosystèmes marins.',
    tip:'Beaucoup plus élégant que "use" ou "exploit" (qui a souvent une connotation négative d’abus en anglais).' },
  { id:'sc5', cat:'sciences', en:'a double-edged sword', fr:'une arme à double tranchant', pos:'n.', level:'Essentiel',
    example:'Automation is a double-edged sword: it boosts productivity while threatening routine white-collar jobs.',
    exampleFr:'L’automatisation est une arme à double tranchant : elle stimule la productivité tout en menaçant les emplois de bureau routiniers.',
    tip:'Idéal pour formuler une problématique nuancée dans l’introduction d’un essai.' },
  { id:'sc6', cat:'sciences', en:'to spearhead', fr:'mener / être le fer de lance de', pos:'v.', level:'C2',
    example:'European laboratories have spearheaded open-source initiatives to audit large language models.',
    exampleFr:'Les laboratoires européens ont été le fer de lance d’initiatives open-source visant à auditer les grands modèles de langage.',
    tip:'S’emploie avec un projet, une réforme ou une innovation : to spearhead a transition / an initiative.' },
  { id:'sc7', cat:'sciences', en:'uncharted territory', fr:'un terrain inexploré / terre inconnue', pos:'n.', level:'C2',
    example:'By deploying autonomous weapons, humanity is venturing into uncharted ethical territory.',
    exampleFr:'En déployant des armes autonomes, l’humanité s’aventure en terrain éthique inexploré.',
    tip:'Toujours sans article indéfini devant « territory » (indénombrable dans cette locution) : venture into uncharted territory.' },
  { id:'sc8', cat:'sciences', en:'empirical evidence', fr:'des preuves empiriques / données expérimentales', pos:'n.', level:'C1',
    example:'Policy decisions should rest on robust empirical evidence rather than ideological assumptions.',
    exampleFr:'Les décisions politiques devraient reposer sur des preuves empiriques solides plutôt que sur des postulats idéologiques.',
    tip:'Piège majeur : « evidence » est strictement INDÉNOMBRABLE (jamais "an evidence" ni "evidences" → a piece of evidence).' },
  { id:'sc9', cat:'sciences', en:'algorithmic bias', fr:'un biais algorithmique', pos:'n.', level:'C1',
    example:'Training hiring software on historical data inevitably perpetuates algorithmic bias against women.',
    exampleFr:'Entraîner un logiciel de recrutement sur des données historiques perpétue inévitablement les biais algorithmiques contre les femmes.',
    tip:'Adjectif associé : biased (biaisé) / unbiased (impartial). Verbe : to perpetuate / amplify bias.' },
  { id:'sc10', cat:'sciences', en:'to underpin', fr:'sous-tendre / constituer le socle de', pos:'v.', level:'C2',
    example:'Quantum mechanics underpins modern semiconductors, lasers, and magnetic resonance imaging.',
    exampleFr:'La mécanique quantique sous-tend les semi-conducteurs modernes, les lasers et l’imagerie par résonance magnétique.',
    tip:'Double « n » au prétérit et participe passé : underpinned, underpinning.' },
  { id:'sc11', cat:'sciences', en:'unintended consequences', fr:'des conséquences imprévues / effets pervers', pos:'n.', level:'C1',
    example:'Geoengineering projects could trigger severe unintended consequences for regional monsoons.',
    exampleFr:'Les projets de géo-ingénierie pourraient déclencher de graves conséquences imprévues sur les moussons régionales.',
    tip:'Souvent accompagné de verbes précis : to trigger, to entail, to give rise to unintended consequences.' },
  { id:'sc12', cat:'sciences', en:'a bottleneck', fr:'un goulet d’étranglement / point de blocage', pos:'n.', level:'C1',
    example:'Access to high-grade silicon and skilled engineers remains the main bottleneck in chip manufacturing.',
    exampleFr:'L’accès au silicium de haute pureté et à des ingénieurs qualifiés demeure le principal goulet d’étranglement dans la fabrication de puces.',
    tip:'Très apprécié dans les sujets sur les semi-conducteurs, l’énergie ou les chaînes logistiques.' },
  { id:'sc13', cat:'sciences', en:'peer-reviewed', fr:'évalué par les pairs (publication scientifique)', pos:'adj.', level:'C1',
    example:'Preprints circulated on social media should never be mistaken for peer-reviewed studies.',
    exampleFr:'Les prépublications diffusées sur les réseaux sociaux ne devraient jamais être confondues avec des études évaluées par les pairs.',
    tip:'Nom correspondant : peer review (sans s). Indispensable sur les sujets « science et désinformation ».' },
  { id:'sc14', cat:'sciences', en:'scientific literacy', fr:'la culture scientifique', pos:'n.', level:'C2',
    example:'Strengthening scientific literacy at school is the most durable antidote to conspiracy theories.',
    exampleFr:'Renforcer la culture scientifique à l’école est l’antidote le plus durable contre les théories du complot.',
    tip:'Ne jamais traduire « culture scientifique » par "scientific culture" (qui désigne plutôt les mœurs d’un laboratoire) !' },

  // --- 2. CONNECTEURS & ARTICULATION LOGIQUE (14) ---
  { id:'co1', cat:'connecteurs', en:'albeit', fr:'bien que / quoique (suivi d’un adjectif, participe ou GN)', pos:'conj.', level:'C2',
    example:'Solar capacity expanded rapidly in 2025, albeit at an uneven pace across developing nations.',
    exampleFr:'La capacité solaire a progressé rapidement en 2025, bien qu’à un rythme inégal selon les pays en développement.',
    tip:'Règle d’or : JAMAIS de verbe conjugué après « albeit » ! (✓ albeit slowly / albeit a modest step ; ✗ albeit it is slow).' },
  { id:'co2', cat:'connecteurs', en:'notwithstanding', fr:'nonobstant / malgré / en dépit de', pos:'prép.', level:'C2',
    example:'Notwithstanding its lofty pledges, the summit failed to establish binding carbon penalties.',
    exampleFr:'En dépit de ses promesses ambitieuses, le sommet n’a pas réussi à instaurer de sanctions carbone contraignantes.',
    tip:'Registre soutenu, parfait pour varier de « despite » (attention : jamais de « of » après despite ni notwithstanding).' },
  { id:'co3', cat:'connecteurs', en:'thereby + V-ing', fr:'ce faisant / de ce fait / par là même', pos:'adv.', level:'C2',
    example:'The city banned older diesel vehicles, thereby slashing particulate pollution by a third.',
    exampleFr:'La ville a interdit les vieux véhicules diesel, réduisant ainsi de près d’un tiers la pollution aux particules fines.',
    tip:'Toujours suivi d’un participe présent (V-ing) après une virgule : une signature grammaticale immédiatement valorisée par les jurys.' },
  { id:'co4', cat:'connecteurs', en:'insofar as', fr:'dans la mesure où', pos:'conj.', level:'C2',
    example:'Nuclear power is deemed low-carbon insofar as its lifecycle emissions rival those of wind turbines.',
    exampleFr:'L’énergie nucléaire est jugée bas-carbone dans la mesure où ses émissions sur l’ensemble du cycle de vie rivalisent avec celles de l’éolien.',
    tip:'Équivalent soutenu de « to the extent that ». Évitez le calque "in the measure where" !' },
  { id:'co5', cat:'connecteurs', en:'conversely', fr:'inversement / à l’inverse', pos:'adv.', level:'C1',
    example:'Over-regulation may stifle start-ups; conversely, a laissez-faire approach invites systemic abuse.',
    exampleFr:'Une réglementation excessive risque d’étouffer les start-up ; inversement, le laissez-faire ouvre la porte aux dérives systémiques.',
    tip:'Parfait pour opposer deux arguments symétriques ou deux documents en synthèse.' },
  { id:'co6', cat:'connecteurs', en:'by the same token', fr:'par la même occasion / de la même manière / du même coup', pos:'loc.', level:'C2',
    example:'Tightening immigration rules may appease voters, yet by the same token it worsens labour shortages.',
    exampleFr:'Durcir les règles d’immigration peut apaiser des électeurs, mais cela aggrave du même coup les pénuries de main-d’œuvre.',
    tip:'Remplace avantageusement un banal « also » ou « in the same way ».' },
  { id:'co7', cat:'connecteurs', en:'in the wake of', fr:'à la suite de / dans le sillage de', pos:'loc.', level:'C1',
    example:'In the wake of the 2022 energy shock, European capitals rushed to diversify gas imports.',
    exampleFr:'À la suite du choc énergétique de 2022, les capitales européennes se sont empressées de diversifier leurs importations de gaz.',
    tip:'S’utilise surtout après un événement marquant (crise, scandale, pandémie, réforme).' },
  { id:'co8', cat:'connecteurs', en:'far from + V-ing', fr:'loin de + infinitif', pos:'loc.', level:'C1',
    example:'Far from democratising knowledge, algorithmic feeds often trap users in ideological bubbles.',
    exampleFr:'Loin de démocratiser le savoir, les flux algorithmiques enferment souvent les utilisateurs dans des bulles idéologiques.',
    tip:'Attention : toujours le gérondif (V-ing) après « far from », jamais « to + BV ».' },
  { id:'co9', cat:'connecteurs', en:'all the more so as', fr:'d’autant plus que', pos:'loc.', level:'C2',
    example:'This dilemma is urgent, all the more so as battery demand is projected to quadruple by 2035.',
    exampleFr:'Ce dilemme est urgent, d’autant plus que la demande en batteries devrait quadrupler d’ici 2035.',
    tip:'Avec un adjectif : « all the more urgent as... ». Un grand classique des thèmes de Mines-Ponts !' },
  { id:'co10', cat:'connecteurs', en:'be that as it may', fr:'quoi qu’il en soit / cela étant dit', pos:'loc.', level:'C2',
    example:'Be that as it may, technological optimism cannot substitute for immediate conservation efforts.',
    exampleFr:'Quoi qu’il en soit, l’optimisme technologique ne saurait se substituer à des efforts immédiats de sobriété.',
    tip:'Très élégant en début de deuxième ou troisième paragraphe pour opérer une transition concessive.' },
  { id:'co11', cat:'connecteurs', en:'on the grounds that', fr:'au motif que / sous prétexte que', pos:'loc.', level:'C1',
    example:'Several lawmakers opposed the carbon tax on the grounds that it disproportionately hurts rural commuters.',
    exampleFr:'Plusieurs parlementaires se sont opposés à la taxe carbone au motif qu’elle pénalise de manière disproportionnée les navetteurs ruraux.',
    tip:'Toujours « grounds » au pluriel ! Pour une raison officielle ou invoquée.' },
  { id:'co12', cat:'connecteurs', en:'to say nothing of / let alone', fr:'sans parler de / encore moins', pos:'loc.', level:'C2',
    example:'The grid struggles to absorb current peak loads, let alone millions of electric vehicles.',
    exampleFr:'Le réseau peine à absorber les pics actuels, et encore moins des millions de véhicules électriques.',
    tip:'« let alone » s’emploie après une proposition négative ou restrictive (hardly, struggle, cannot).' },
  { id:'co13', cat:'connecteurs', en:'admittedly', fr:'certes / il faut reconnaître que', pos:'adv.', level:'C1',
    example:'Admittedly, remote work reduces commuting emissions, yet it can erode spontaneous collaboration.',
    exampleFr:'Certes, le télétravail réduit les émissions liées aux trajets, mais il peut éroder la collaboration spontanée.',
    tip:'Forme un duo redoutable en concession : « Admittedly, ... ; nevertheless / yet, ... ».' },
  { id:'co14', cat:'connecteurs', en:'whereas / while', fr:'tandis que / alors que (opposition)', pos:'conj.', level:'Essentiel',
    example:'Document A champions rapid deregulation, whereas Document B warns against unchecked corporate power.',
    exampleFr:'Le document A plaide pour une déréglementation rapide, tandis que le document B met en garde contre un pouvoir privé sans contrôle.',
    tip:'Incontournable en synthèse Centrale-Supélec et Mines-Ponts pour confronter deux auteurs dans la même phrase.' },

  // --- 3. CLIMAT, ÉNERGIE & ENVIRONNEMENT (14) ---
  { id:'ec1', cat:'ecologie', en:'a tipping point', fr:'un point de bascule / seuil critique irréversible', pos:'n.', level:'C1',
    example:'Glaciologists fear that the West Antarctic ice sheet may already have crossed an irreversible tipping point.',
    exampleFr:'Les glaciologues craignent que la calotte glaciaire de l’Antarctique occidental n’ait déjà franchi un point de bascule irréversible.',
    tip:'Verbes typiques : to reach / cross / approach a tipping point.' },
  { id:'ec2', cat:'ecologie', en:'to curb emissions', fr:'freiner / juguler / réduire les émissions', pos:'v.', level:'Essentiel',
    example:'Without binding industrial targets, voluntary pledges alone will fail to curb greenhouse gas emissions.',
    exampleFr:'Sans objectifs industriels contraignants, les engagements volontaires seuls ne parviendront pas à juguler les émissions de gaz à effet de serre.',
    tip:'Synonymes C1/C2 : to slash emissions (réduire drastiquement), to rein in emissions.' },
  { id:'ec3', cat:'ecologie', en:'to phase out', fr:'éliminer progressivement / sortir progressivement de', pos:'v.', level:'Essentiel',
    example:'Germany chose to phase out nuclear power before completely abandoning coal-fired plants.',
    exampleFr:'L’Allemagne a choisi de sortir progressivement du nucléaire avant d’abandonner totalement les centrales à charbon.',
    tip:'Antonyme utile : to phase in (introduire progressivement).' },
  { id:'ec4', cat:'ecologie', en:'greenwashing', fr:'l’écoblanchiment', pos:'n.', level:'C1',
    example:'Regulators are cracking down on airlines accused of greenwashing through dubious carbon offsets.',
    exampleFr:'Les régulateurs sévissent contre les compagnies aériennes accusées d’écoblanchiment via des compensations carbone douteuses.',
    tip:'Associez-le à « carbon offsets » (crédits/compensations carbone) et « net-zero pledges » (promesses de neutralité carbone).' },
  { id:'ec5', cat:'ecologie', en:'finite resources', fr:'des ressources limitées / non renouvelables', pos:'n.', level:'C1',
    example:'Infinite material growth on a planet with finite resources is a physical impossibility.',
    exampleFr:'Une croissance matérielle infinie sur une planète aux ressources limitées est une impossibilité physique.',
    tip:'Prononciation : /ˈfaɪ.naɪt/ (et non pas comme "finish" !). Antonyme : infinite / renewable.' },
  { id:'ec6', cat:'ecologie', en:'to deplete', fr:'épuiser / tarir (des réserves, des sols, la couche d’ozone)', pos:'v.', level:'C2',
    example:'Intensive irrigation is rapidly depleting underground aquifers across the American Southwest.',
    exampleFr:'L’irrigation intensive épuise rapidement les nappes phréatiques souterraines du Sud-Ouest américain.',
    tip:'Nom dérivé très fréquent : resource depletion (l’épuisement des ressources).' },
  { id:'ec7', cat:'ecologie', en:'climate mitigation vs. adaptation', fr:'atténuation climatique vs. adaptation', pos:'n.', level:'C2',
    example:'Developing countries urgently need funding for both climate mitigation and coastal adaptation.',
    exampleFr:'Les pays en développement ont un besoin urgent de financements tant pour l’atténuation que pour l’adaptation côtière.',
    tip:'Distinction technique clé en CPGE : mitigation = réduire les causes (CO₂) ; adaptation = s’ajuster aux effets déjà inévitables.' },
  { id:'ec8', cat:'ecologie', en:'to wreak havoc on', fr:'semer la dévastation / faire des ravages sur', pos:'loc.', level:'C2',
    example:'Unprecedented heatwaves have wreaked havoc on Mediterranean harvests and power grids alike.',
    exampleFr:'Des canicules sans précédent ont fait des ravages tant sur les récoltes méditerranéennes que sur les réseaux électriques.',
    tip:'Attention à l’orthographe : wreak (et non "wreck") ! Prétérit : wreaked.' },
  { id:'ec9', cat:'ecologie', en:'intermittent renewables', fr:'les énergies renouvelables intermittentes', pos:'n.', level:'C1',
    example:'Pairing intermittent renewables with grid-scale battery storage remains an engineering challenge.',
    exampleFr:'Coupler les énergies renouvelables intermittentes au stockage par batteries à l’échelle du réseau demeure un défi d’ingénierie.',
    tip:'À opposer à « baseload power » (production d’électricité pilotable / de base, comme le nucléaire ou l’hydraulique).' },
  { id:'ec10', cat:'ecologie', en:'carbon footprint', fr:'l’empreinte carbone', pos:'n.', level:'Essentiel',
    example:'Training a single frontier AI model leaves a carbon footprint equivalent to hundreds of transatlantic flights.',
    exampleFr:'L’entraînement d’un seul modèle d’IA de pointe laisse une empreinte carbone équivalente à des centaines de vols transatlantiques.',
    tip:'Verbes associés : to shrink / slash / offset one’s carbon footprint.' },
  { id:'ec11', cat:'ecologie', en:'biodiversity loss', fr:'l’érosion / la perte de biodiversité', pos:'n.', level:'C1',
    example:'Habitat fragmentation and pesticide overuse are the twin drivers of global biodiversity loss.',
    exampleFr:'La fragmentation des habitats et l’usage excessif de pesticides sont les deux moteurs jumeaux de la perte mondiale de biodiversité.',
    tip:'Évitez "the loss of the biodiversity" (pas d’article « the » devant un nom abstrait générique).' },
  { id:'ec12', cat:'ecologie', en:'energy sobriety / sufficiency', fr:'la sobriété énergétique', pos:'n.', level:'C1',
    example:'Efficiency gains alone rarely suffice unless paired with genuine energy sufficiency.',
    exampleFr:'Les gains d’efficacité seuls suffisent rarement s’ils ne s’accompagnent pas d’une véritable sobriété énergétique.',
    tip:'En anglais international (GIEC / IPCC), « energy sufficiency » est le terme exact pour la sobriété énergétique.' },
  { id:'ec13', cat:'ecologie', en:'sustainable stewardship', fr:'une gestion durable et responsable (de la planète)', pos:'n.', level:'C2',
    example:'Environmental stewardship requires weighing short-term electoral gains against intergenerational justice.',
    exampleFr:'La gestion responsable de l’environnement exige de mettre en balance les gains électoraux à court terme et la justice intergénérationnelle.',
    tip:'« Stewardship » traduit parfaitement la notion de responsabilité envers un bien commun confié en garde.' },
  { id:'ec14', cat:'ecologie', en:'stranded assets', fr:'des actifs échoués (infrastructures fossiles rendues obsolètes)', pos:'n.', level:'C2',
    example:'Oil majors face billions in stranded assets if governments enforce strict decarbonisation timelines.',
    exampleFr:'Les géants pétroliers risquent des milliards d’actifs échoués si les gouvernements imposent des calendriers stricts de décarbonation.',
    tip:'Terme de finance climatique typique de The Economist / Financial Times.' },

  // --- 4. SOCIÉTÉ, DÉMOCRATIE & MÉDIAS (14) ---
  { id:'so1', cat:'societe', en:'the social fabric', fr:'le tissu social / la cohésion sociale', pos:'n.', level:'C1',
    example:'Soaring housing costs and stagnant wages are steadily fraying the social fabric of major Western cities.',
    exampleFr:'L’envolée des coûts du logement et la stagnation des salaires effilochent peu à peu le tissu social des grandes métropoles occidentales.',
    tip:'Verbes idiomatiques parfaits avec « fabric » : to fray (effilocher), to tear apart (déchirer), to mend / weave (renforcer).' },
  { id:'so2', cat:'societe', en:'checks and balances', fr:'l’équilibre des pouvoirs / les contre-pouvoirs', pos:'n.', level:'Essentiel',
    example:'An independent judiciary and a free press form the bedrock of democratic checks and balances.',
    exampleFr:'Une justice indépendante et une presse libre forment le socle des contre-pouvoirs démocratiques.',
    tip:'Toujours au pluriel. Concept cardinal du droit constitutionnel anglo-saxon (États-Unis & Royaume-Uni).' },
  { id:'so3', cat:'societe', en:'an echo chamber', fr:'une chambre d’écho (enfermement informationnel)', pos:'n.', level:'C1',
    example:'Recommendation algorithms reward outrage, locking citizens inside self-reinforcing echo chambers.',
    exampleFr:'Les algorithmes de recommandation récompensent l’indignation, enfermant les citoyens dans des chambres d’écho auto-alimentées.',
    tip:'À relier à « filter bubble » (bulle de filtres) et « confirmation bias » (biais de confirmation).' },
  { id:'so4', cat:'societe', en:'disenfranchised', fr:'privé de ses droits / marginalisé / laissé-pour-compte', pos:'adj.', level:'C2',
    example:'Populist movements thrive wherever working-class communities feel politically disenfranchised.',
    exampleFr:'Les mouvements populistes prospèrent partout où les classes populaires se sentent politiquement marginalisées.',
    tip:'À l’origine « privé du droit de vote », aujourd’hui très utilisé au sens large d’exclu du système politique ou économique.' },
  { id:'so5', cat:'societe', en:'a grassroots movement', fr:'un mouvement citoyen / issu de la base', pos:'n.', level:'C1',
    example:'What began as a grassroots movement against urban sprawl soon reshaped national transport policy.',
    exampleFr:'Ce qui avait commencé comme un mouvement citoyen contre l’étalement urbain a vite remodelé la politique nationale des transports.',
    tip:'S’oppose à une approche « top-down » (descendante, imposée d’en haut).' },
  { id:'so6', cat:'societe', en:'accountability', fr:'la responsabilité / l’obligation de rendre des comptes', pos:'n.', level:'Essentiel',
    example:'Critics demand greater democratic accountability from tech billionaires who shape public discourse.',
    exampleFr:'Les critiques exigent une plus grande responsabilité démocratique de la part des milliardaires de la tech qui façonnent le débat public.',
    tip:'Expression clé : « to hold someone accountable for + N/V-ing » (tenir quelqu’un pour responsable de).' },
  { id:'so7', cat:'societe', en:'to widen the rift', fr:'creuser le fossé / accentuer la fracture', pos:'loc.', level:'C2',
    example:'Unequal access to broadband threatens to widen the rift between metropolitan hubs and rural towns.',
    exampleFr:'L’accès inégal au haut débit menace de creuser le fossé entre les pôles métropolitains et les communes rurales.',
    tip:'Variante : to bridge the divide / gap (combler le fossé).' },
  { id:'so8', cat:'societe', en:'a whistleblower', fr:'un lanceur d’alerte', pos:'n.', level:'C1',
    example:'Without legal safeguards for whistleblowers, corporate misconduct rarely comes to light.',
    exampleFr:'Sans protection juridique pour les lanceurs d’alerte, les dérives d’entreprises sont rarement mises au jour.',
    tip:'Verbe : to blow the whistle on something (dénoncer une pratique illicite).' },
  { id:'so9', cat:'societe', en:'the welfare state', fr:'l’État-providence', pos:'n.', level:'Essentiel',
    example:'Ageing demographics are placing unprecedented fiscal strain on Europe’s post-war welfare state.',
    exampleFr:'Le vieillissement démographique fait peser une tension budgétaire sans précédent sur l’État-providence européen d’après-guerre.',
    tip:'Ne jamais traduire par "providence state" (barbarisme fréquent) !' },
  { id:'so10', cat:'societe', en:'civic engagement', fr:'l’engagement civique / la participation citoyenne', pos:'n.', level:'C1',
    example:'Declining voter turnout does not necessarily signal apathy, as civic engagement often migrates online.',
    exampleFr:'La baisse de la participation électorale ne signale pas forcément l’apathie, car l’engagement civique migre souvent en ligne.',
    tip:'« Voter turnout » = le taux de participation électorale.' },
  { id:'so11', cat:'societe', en:'misinformation vs. disinformation', fr:'mésinformation (involontaire) vs. désinformation (délibérée)', pos:'n.', level:'C2',
    example:'Deepfakes lower the cost of state-sponsored disinformation ahead of pivotal elections.',
    exampleFr:'Les hypertrucages abaissent le coût de la désinformation orchestrée par des États à l’approche d’élections cruciales.',
    tip:'Les deux sont INDÉNOMBRABLES (jamais de -s). La nuance entre « mis- » (erreur) et « dis- » (intention malveillante) impressionne les correcteurs.' },
  { id:'so12', cat:'societe', en:'to foster cohesion', fr:'favoriser / nourrir la cohésion', pos:'v.', level:'C1',
    example:'Public libraries remain vital spaces that foster social cohesion across generational lines.',
    exampleFr:'Les bibliothèques publiques demeurent des lieux essentiels qui nourrissent la cohésion sociale entre les générations.',
    tip:'« To foster » est un verbe C1 polyvalent : foster innovation, foster trust, foster dialogue.' },
  { id:'so13', cat:'societe', en:'polarisation / partisan divide', fr:'la polarisation / le clivage partisan', pos:'n.', level:'C1',
    example:'Hyper-partisan cable news has deepened the cultural divide between red and blue states.',
    exampleFr:'Les chaînes d’information hyper-partisanes ont creusé le clivage culturel entre États républicains et démocrates.',
    tip:'Orthographe britannique (-isation) ou américaine (-ization) : choisissez une norme et restez cohérent sur toute votre copie !' },
  { id:'so14', cat:'societe', en:'upward social mobility', fr:'l’ascenseur social / la mobilité sociale ascendante', pos:'n.', level:'C2',
    example:'When elite universities recruit primarily from affluent postcodes, upward social mobility stalls.',
    exampleFr:'Lorsque les universités d’élite recrutent surtout dans les quartiers aisés, l’ascenseur social s’enraye.',
    tip:'Ne jamais traduire « ascenseur social » mot à mot par "social elevator" ! Utilisez « upward social mobility » ou « the social ladder ».' },

  // --- 5. ÉCONOMIE, TRAVAIL & MONDIALISATION (14) ---
  { id:'ek1', cat:'economie', en:'supply chain resilience', fr:'la résilience des chaînes d’approvisionnement', pos:'n.', level:'C1',
    example:'Semiconductor shortages forced Western manufacturers to prioritize supply chain resilience over lean inventories.',
    exampleFr:'Les pénuries de semi-conducteurs ont contraint les industriels occidentaux à privilégier la résilience logistique plutôt que les flux tendus.',
    tip:'« Just-in-time » / « lean inventories » = flux tendus.' },
  { id:'ek2', cat:'economie', en:'to outsource / to reshore', fr:'délocaliser (externaliser) / relocaliser', pos:'v.', level:'Essentiel',
    example:'After decades of outsourcing production to Asia, governments are subsidizing firms to reshore strategic industries.',
    exampleFr:'Après des décennies de délocalisation vers l’Asie, les États subventionnent les entreprises pour relocaliser les industries stratégiques.',
    tip:'« Offshoring » = délocalisation géographique ; « outsourcing » = sous-traitance/externalisation ; « reshoring » = relocalisation.' },
  { id:'ek3', cat:'economie', en:'the gig economy', fr:'l’économie des petits boulots / des plateformes', pos:'n.', level:'C1',
    example:'Critics contend that the gig economy shifts entrepreneurial risk onto vulnerable couriers and drivers.',
    exampleFr:'Les critiques soutiennent que l’économie des plateformes reporte le risque entrepreneurial sur des livreurs et chauffeurs vulnérables.',
    tip:'Associez-le à « precarious employment » (emploi précaire) et « zero-hour contracts » (contrats zéro heure au Royaume-Uni).' },
  { id:'ek4', cat:'economie', en:'to bear the brunt of', fr:'subir de plein fouet / payer le plus lourd tribut à', pos:'loc.', level:'C2',
    example:'Low-income households inevitably bear the brunt of soaring energy bills and food inflation.',
    exampleFr:'Les ménages modestes subissent inévitablement de plein fouet l’envolée des factures d’énergie et l’inflation alimentaire.',
    tip:'Expression idiomatique d’or, utilisable aussi bien en économie qu’en écologie (coastal regions bear the brunt of rising seas).' },
  { id:'ek5', cat:'economie', en:'to spur growth', fr:'stimuler / dynamiser la croissance', pos:'v.', level:'C1',
    example:'Targeted public investment in R&D can spur long-term productivity growth far more effectively than tax cuts.',
    exampleFr:'Des investissements publics ciblés en R&D peuvent stimuler la croissance de la productivité à long terme bien plus efficacement que des baisses d’impôts.',
    tip:'Synonyme C2 : to bolster / galvanize growth.' },
  { id:'ek6', cat:'economie', en:'a widening wealth gap', fr:'un creusement des inégalités de patrimoine', pos:'n.', level:'C1',
    example:'Asset inflation over the past decade has fuelled a widening wealth gap between homeowners and renters.',
    exampleFr:'L’inflation des actifs au cours de la dernière décennie a alimenté un creusement des inégalités de patrimoine entre propriétaires et locataires.',
    tip:'Distinguez « income inequality » (inégalités de revenus) et « wealth gap » (inégalités de patrimoine).' },
  { id:'ek7', cat:'economie', en:'purchasing power', fr:'le pouvoir d’achat', pos:'n.', level:'Essentiel',
    example:'Persistent inflation has severely eroded the purchasing power of middle-class families across Europe.',
    exampleFr:'Une inflation persistante a fortement érodé le pouvoir d’achat des familles de classe moyenne à travers l’Europe.',
    tip:'On dit aussi « buying power » (surtout US). Verbe fréquent : to erode / squeeze purchasing power.' },
  { id:'ek8', cat:'economie', en:'a cost-of-living crisis', fr:'une crise du coût de la vie', pos:'n.', level:'C1',
    example:'The cost-of-living crisis has dominated British parliamentary debates since 2022.',
    exampleFr:'La crise du coût de la vie domine les débats parlementaires britanniques depuis 2022.',
    tip:'Traits d’union obligatoires quand le groupe est épithète devant « crisis » !' },
  { id:'ek9', cat:'economie', en:'an economic downturn', fr:'un ralentissement économique / une récession', pos:'n.', level:'C1',
    example:'During an economic downturn, firms tend to freeze hiring and postpone capital expenditure.',
    exampleFr:'Lors d’un ralentissement économique, les entreprises tendent à geler les embauches et à reporter leurs dépenses d’investissement.',
    tip:'Plus nuancé que « crisis » (souvent surutilisé). Variante : a sluggish economy (une économie atone).' },
  { id:'ek10', cat:'economie', en:'austerity measures', fr:'des mesures d’austérité', pos:'n.', level:'C1',
    example:'Economists still debate whether post-2008 austerity measures prolonged Europe’s stagnation.',
    exampleFr:'Les économistes débattent encore de savoir si les mesures d’austérité post-2008 ont prolongé la stagnation européenne.',
    tip:'Toujours sans « of » : austerity measures (nom composé).' },
  { id:'ek11', cat:'economie', en:'technological unemployment', fr:'le chômage technologique (dû à l’automatisation)', pos:'n.', level:'C1',
    example:'John Maynard Keynes coined the term technological unemployment nearly a century ago, yet new sectors kept emerging.',
    exampleFr:'John Maynard Keynes a forgé le terme de chômage technologique il y a près d’un siècle, mais de nouveaux secteurs n’ont cessé d’émerger.',
    tip:'Référence culturelle imparable (Keynes, 1930) pour les sujets sur l’IA et le travail !' },
  { id:'ek12', cat:'economie', en:'to upskill / to reskill', fr:'monter en compétences / se reconvertir professionnellement', pos:'v.', level:'C1',
    example:'Rather than banning automation, states must invest heavily to reskill displaced workers.',
    exampleFr:'Plutôt que d’interdire l’automatisation, les États doivent investir massivement pour reconvertir les travailleurs déplacés.',
    tip:'« Displaced workers » = travailleurs dont l’emploi est supprimé par une mutation industrielle ou technologique.' },
  { id:'ek13', cat:'economie', en:'a level playing field', fr:'des règles du jeu équitables / concurrence loyale', pos:'n.', level:'C2',
    example:'European automakers argue that foreign state subsidies distort competition and prevent a level playing field.',
    exampleFr:'Les constructeurs européens soutiennent que les subventions publiques étrangères faussent la concurrence et empêchent des règles du jeu équitables.',
    tip:'Expression très idiomatique de la presse financière anglo-saxonne.' },
  { id:'ek14', cat:'economie', en:'industrial sovereignty', fr:'la souveraineté industrielle', pos:'n.', level:'C1',
    example:'Achieving industrial sovereignty in green tech demands both private capital and coordinated European policy.',
    exampleFr:'Atteindre la souveraineté industrielle dans les technologies vertes exige à la fois des capitaux privés et une politique européenne coordonnée.',
    tip:'Attention à l’orthographe de « sovereignty » (-eignty, pas "-einty" !).' },

  // --- 6. SANTÉ, MÉDECINE & BIOÉTHIQUE (14) ---
  { id:'bi1', cat:'bioethique', en:'gene editing', fr:'l’édition génomique / la modification génétique', pos:'n.', level:'C1',
    example:'CRISPR gene editing offers realistic hope of curing hereditary blood disorders such as sickle-cell disease.',
    exampleFr:'L’édition génomique par CRISPR offre un espoir réaliste de guérir des maladies sanguines héréditaires comme la drépanocytose.',
    tip:'Distinguez « somatic » (non transmissible) et « germline gene editing » (transmissible à la descendance, source de controverse éthique).' },
  { id:'bi2', cat:'bioethique', en:'a slippery slope', fr:'une pente glissante (dérive progressive)', pos:'n.', level:'Essentiel',
    example:'Bioethicists warn that permitting genetic screening for minor traits could lead down a slippery slope toward eugenics.',
    exampleFr:'Les bioéthiciens avertissent qu’autoriser le tri génétique pour des caractères mineurs pourrait mener sur une pente glissante vers l’eugénisme.',
    tip:'Expression clé pour discuter les limites éthiques de la science (IA, transhumanisme, surveillance).' },
  { id:'bi3', cat:'bioethique', en:'a moral quandary / ethical dilemma', fr:'un dilemme moral / casse-tête éthique', pos:'n.', level:'C2',
    example:'Allocating scarce organs during a pandemic confronts physicians with an agonizing moral quandary.',
    exampleFr:'L’attribution d’organes rares lors d’une pandémie confronte les médecins à un dilemme moral déchirant.',
    tip:'« Quandary » (C2) évite la répétition excessive du mot « dilemma ».' },
  { id:'bi4', cat:'bioethique', en:'informed consent', fr:'le consentement éclairé', pos:'n.', level:'C1',
    example:'Collecting patients’ biometric data through wellness apps often blurs the boundary of informed consent.',
    exampleFr:'La collecte de données biométriques des patients via des applications de bien-être brouille souvent les limites du consentement éclairé.',
    tip:'Terme juridique et médical incontournable (pas de "enlightened consent" !).' },
  { id:'bi5', cat:'bioethique', en:'to raise ethical red flags', fr:'soulever de sérieuses inquiétudes / alertes éthiques', pos:'loc.', level:'C2',
    example:'Brain-computer interfaces designed to read neural intent immediately raise major ethical red flags.',
    exampleFr:'Les interfaces cerveau-machine conçues pour lire l’intention neuronale soulèvent immédiatement d’importantes alertes éthiques.',
    tip:'Plus vivant et journalistique que "pose ethical problems".' },
  { id:'bi6', cat:'bioethique', en:'life expectancy / healthspan', fr:'l’espérance de vie / la durée de vie en bonne santé', pos:'n.', level:'C1',
    example:'Modern medicine has extended life expectancy dramatically, yet expanding healthspan remains the harder frontier.',
    exampleFr:'La médecine moderne a spectaculairement allongé l’espérance de vie, mais prolonger la durée de vie en bonne santé reste le défi le plus ardu.',
    tip:'« Healthspan » (opposé à « lifespan ») est un concept très présent dans Nature et The Economist.' },
  { id:'bi7', cat:'bioethique', en:'human enhancement', fr:'l’augmentation humaine (transhumanisme)', pos:'n.', level:'C1',
    example:'The line between therapeutic medicine and human enhancement grows increasingly blurred.',
    exampleFr:'La frontière entre médecine thérapeutique et augmentation humaine devient de plus en plus floue.',
    tip:'Ne dites pas "human augmentation" en bioéthique anglo-saxonne : « enhancement » est le terme de référence.' },
  { id:'bi8', cat:'bioethique', en:'clinical trials', fr:'les essais cliniques', pos:'n.', level:'Essentiel',
    example:'Artificial intelligence can shortlist promising drug molecules, though rigorous clinical trials remain irreplaceable.',
    exampleFr:'L’intelligence artificielle peut présélectionner des molécules prometteuses, mais des essais cliniques rigoureux demeurent irremplaçables.',
    tip:'Attention : « trial » (essai / procès), à ne pas confondre avec « trail » (sentier / trace).' },
  { id:'bi9', cat:'bioethique', en:'healthcare disparities', fr:'les inégalités d’accès aux soins', pos:'n.', level:'C1',
    example:'Ultra-expensive gene therapies risk exacerbating global healthcare disparities between rich and poor nations.',
    exampleFr:'Les thérapies géniques hors de prix risquent d’exacerber les inégalités mondiales d’accès aux soins entre pays riches et pauvres.',
    tip:'« Healthcare » (soins de santé) s’écrit en un ou deux mots ; « NHS » désigne le système public britannique.' },
  { id:'bi10', cat:'bioethique', en:'preventive care', fr:'la médecine préventive / les soins préventifs', pos:'n.', level:'C1',
    example:'Shifting budgets from emergency interventions to preventive care saves both lives and public funds.',
    exampleFr:'Réorienter les budgets des interventions d’urgence vers la médecine préventive sauve à la fois des vies et des fonds publics.',
    tip:'On dit aussi « preventative care » (variante britannique courante).' },
  { id:'bi11', cat:'bioethique', en:'antimicrobial resistance', fr:'l’antibiorésistance', pos:'n.', level:'C1',
    example:'The World Health Organization ranks antimicrobial resistance among the top ten threats to global public health.',
    exampleFr:'L’Organisation mondiale de la santé classe l’antibiorésistance parmi les dix plus grandes menaces pour la santé publique mondiale.',
    tip:'Sujet scientifique très apprécié en BCPST et Mines-Ponts.' },
  { id:'bi12', cat:'bioethique', en:'mental well-being', fr:'la santé mentale / le bien-être psychologique', pos:'n.', level:'C1',
    example:'Longitudinal studies link compulsive smartphone use among teenagers to deteriorating mental well-being.',
    exampleFr:'Des études longitudinales relient l’usage compulsif du smartphone chez les adolescents à une dégradation du bien-être psychologique.',
    tip:'Évitez les généralités vagues : citez « adolescent mental health », « sleep deprivation », « attention span ».' },
  { id:'bi13', cat:'bioethique', en:'to safeguard privacy', fr:'protéger la vie privée / les données personnelles', pos:'v.', level:'C1',
    example:'Medical databases must be anonymized to safeguard patient privacy while enabling epidemiological research.',
    exampleFr:'Les bases de données médicales doivent être anonymisées afin de protéger la vie privée des patients tout en permettant la recherche épidémiologique.',
    tip:'Prononciation : /ˈprɪv.ə.si/ (UK) ou /ˈpraɪ.və.si/ (US). « Privacy » est indénombrable.' },
  { id:'bi14', cat:'bioethique', en:'a regulatory safeguard', fr:'un garde-fou réglementaire', pos:'n.', level:'C2',
    example:'Innovation flourishes best when accompanied by transparent regulatory safeguards rather than blanket bans.',
    exampleFr:'L’innovation s’épanouit au mieux lorsqu’elle s’accompagne de garde-fous réglementaires transparents plutôt que d’interdictions générales.',
    tip:'« Blanket ban » = interdiction générale et indifférenciée (très utile pour nuancer!).' },

  // --- 7. VERBES & TOURNURES D'ANALYSE (14) ---
  { id:'an1', cat:'analyse', en:'to shed light on', fr:'éclairer / mettre en lumière', pos:'loc.', level:'Essentiel',
    example:'Recent satellite measurements shed light on previously underestimated methane leaks.',
    exampleFr:'Des mesures satellitaires récentes mettent en lumière des fuites de méthane jusqu’ici sous-estimées.',
    tip:'Verbe irrégulier : shed / shed / shed ! Jamais "shedded".' },
  { id:'an2', cat:'analyse', en:'to contend that', fr:'soutenir / affirmer que (dans un débat)', pos:'v.', level:'C2',
    example:'Sceptics contend that carbon capture serves primarily as a pretext to delay fossil-fuel phase-outs.',
    exampleFr:'Les sceptiques soutiennent que le captage du carbone sert avant tout de prétexte pour retarder la sortie des énergies fossiles.',
    tip:'Remplace brillamment « say that » ou « think that » en synthèse de documents.' },
  { id:'an3', cat:'analyse', en:'to underscore / to highlight', fr:'souligner / mettre en exergue', pos:'v.', level:'C1',
    example:'Both authors underscore the urgency of reforming international climate governance.',
    exampleFr:'Les deux auteurs soulignent l’urgence de réformer la gouvernance climatique internationale.',
    tip:'« To underscore » = souligner avec force (sans préposition après !).' },
  { id:'an4', cat:'analyse', en:'to stem from', fr:'découler de / trouver son origine dans', pos:'v.', level:'C1',
    example:'Public distrust of institutions largely stems from a perceived disconnect between elites and citizens.',
    exampleFr:'La défiance du public envers les institutions découle largement d’une déconnexion perçue entre élites et citoyens.',
    tip:'Toujours « stem from » (double m : stemmed, stemming). Parfait pour analyser des causes profondes.' },
  { id:'an5', cat:'analyse', en:'to pave the way for', fr:'ouvrir la voie à', pos:'loc.', level:'Essentiel',
    example:'Advances in solid-state batteries could pave the way for safer, faster-charging electric aircraft.',
    exampleFr:'Les progrès des batteries à électrolyte solide pourraient ouvrir la voie à des avions électriques plus sûrs et à recharge plus rapide.',
    tip:'Préposition obligatoire : « for » (jamais "pave the way to + nom", sauf rarement "to + V").' },
  { id:'an6', cat:'analyse', en:'to call into question', fr:'remettre en question / remettre en cause', pos:'loc.', level:'C1',
    example:'The rise of synthetic media calls into question the very notion of photographic proof.',
    exampleFr:'L’essor des médias synthétiques remet en cause la notion même de preuve photographique.',
    tip:'Peut aussi s’écrire « to call something into question » ou « to question something ».' },
  { id:'an7', cat:'analyse', en:'to grapple with', fr:'être aux prises avec / s’attaquer à (un problème complexe)', pos:'v.', level:'C2',
    example:'Universities worldwide are grappling with how to assess student essays in the age of ChatGPT.',
    exampleFr:'Les universités du monde entier sont aux prises avec la manière d’évaluer les dissertations à l’ère de ChatGPT.',
    tip:'Beaucoup plus riche que « deal with » ou « face ».' },
  { id:'an8', cat:'analyse', en:'to be tantamount to', fr:'revenir à / équivaloir à (souvent négatif ou frappant)', pos:'loc.', level:'C2',
    example:'Ignoring early climate warnings today is tantamount to passing an unpayable debt onto future generations.',
    exampleFr:'Ignorer aujourd’hui les alertes climatiques précoces revient à léguer une dette impayable aux générations futures.',
    tip:'Suivi d’un nom ou d’un gérondif (V-ing) ! Attention : « to » est ici une préposition, donc « tantamount to + V-ing ».' },
  { id:'an9', cat:'analyse', en:'to outweigh', fr:'l’emporter sur / dépasser (avantages vs risques)', pos:'v.', level:'Essentiel',
    example:'For high-risk patients, the therapeutic benefits of the vaccine far outweigh its rare side effects.',
    exampleFr:'Pour les patients à haut risque, les bénéfices thérapeutiques du vaccin l’emportent largement sur ses rares effets secondaires.',
    tip:'Orthographe : out + weigh (pas de « t » final !). Souvent renforcé par « far outweigh ».' },
  { id:'an10', cat:'analyse', en:'to exacerbate', fr:'exacerber / aggraver', pos:'v.', level:'C1',
    example:'Unregulated short-term tourist rentals have exacerbated housing shortages in historic city centres.',
    exampleFr:'Les locations touristiques de courte durée non régulées ont aggravé les pénuries de logements dans les centres historiques.',
    tip:'Évite de répéter « worsen » ou « make worse ».' },
  { id:'an11', cat:'analyse', en:'to debunk', fr:'démonter / démystifier / réfuter (un mythe, une intox)', pos:'v.', level:'C1',
    example:'Independent fact-checkers swiftly debunked the viral claim regarding solar panel toxicity.',
    exampleFr:'Des vérificateurs indépendants ont rapidement démonté l’affirmation virale concernant la toxicité des panneaux solaires.',
    tip:'Idéal dans les sujets sur les fake news, les pseudo-sciences ou les idées reçues.' },
  { id:'an12', cat:'analyse', en:'to advocate (for)', fr:'plaider pour / préconiser', pos:'v.', level:'C1',
    example:'The report advocates a gradual shift toward circular manufacturing rather than punitive tariffs.',
    exampleFr:'Le rapport préconise une transition progressive vers une industrie circulaire plutôt que des droits de douane punitifs.',
    tip:'« Advocate + N / V-ing » (UK/formel) ou « advocate for + N » (US). Jamais "advocate to + V" !' },
  { id:'an13', cat:'analyse', en:'to hinge on', fr:'dépendre entièrement de / reposer sur', pos:'v.', level:'C2',
    example:'The credibility of any international AI treaty hinges on verifiable inspection mechanisms.',
    exampleFr:'La crédibilité de tout traité international sur l’IA repose sur des mécanismes d’inspection vérifiables.',
    tip:'Remplace « depend on » avec une précision de niveau C2.' },
  { id:'an14', cat:'analyse', en:'to loom large', fr:'planer / peser lourdement / se profiler de façon menaçante', pos:'loc.', level:'C2',
    example:'The spectres of water scarcity and mass migration loom large over twenty-first-century geopolitics.',
    exampleFr:'Les spectres de la pénurie d’eau et des migrations de masse pèsent lourdement sur la géopolitique du XXIᵉ siècle.',
    tip:'Tournure très appréciée des correcteurs pour ouvrir ou conclure un essai.' },

  // --- 8. FAUX-AMIS & PIÈGES DE CPGE (14) ---
  { id:'pi1', cat:'pieges', en:'actually ≠ currently', fr:'en réalité / en fait (≠ actuellement = currently)', pos:'adv.', level:'Piège',
    example:'The policy is currently under review, though few analysts believe it will actually reduce congestion.',
    exampleFr:'La mesure est actuellement à l’étude, bien que peu d’analystes pensent qu’elle réduira réellement les embouteillages.',
    tip:'Piège n°1 en thème CPGE ! « Actuellement » = currently / at present / nowadays (attention : éviter nowadays en accroche).' },
  { id:'pi2', cat:'pieges', en:'eventually ≠ possibly', fr:'finalement / tôt ou tard (≠ éventuellement = possibly)', pos:'adv.', level:'Piège',
    example:'Initial scepticism notwithstanding, the technology eventually gained widespread clinical approval.',
    exampleFr:'En dépit du scepticisme initial, la technologie a finalement obtenu une large approbation clinique.',
    tip:'Pour traduire « éventuellement », utilisez « possibly », « potentially » ou « if need be ».' },
  { id:'pi3', cat:'pieges', en:'comprehensive ≠ understanding', fr:'exhaustif / complet / global (≠ compréhensif = sympathetic)', pos:'adj.', level:'Piège',
    example:'The parliamentary committee published a comprehensive assessment of France’s power grid.',
    exampleFr:'La commission parlementaire a publié une évaluation exhaustive du réseau électrique français.',
    tip:'Mot magnifique en essai : a comprehensive strategy / framework / reform.' },
  { id:'pi4', cat:'pieges', en:'sensible ≠ sensitive', fr:'raisonnable / sensé (≠ sensible = sensitive)', pos:'adj.', level:'Piège',
    example:'Establishing clear red lines for autonomous systems is both a sensible precaution and a civic duty.',
    exampleFr:'Fixer des lignes rouges claires pour les systèmes autonomes est à la fois une précaution raisonnable et un devoir civique.',
    tip:'Retenez le couple : sensible = qui a du bon sens ; sensitive = sensible / délicat (a sensitive issue).' },
  { id:'pi5', cat:'pieges', en:'dramatic ≠ tragic', fr:'spectaculaire / considérable (≠ dramatique = tragic / dire)', pos:'adj.', level:'Piège',
    example:'Battery prices have undergone a dramatic fall over the past decade, transforming the car industry.',
    exampleFr:'Les prix des batteries ont connu une chute spectaculaire au cours de la dernière décennie, transformant l’industrie automobile.',
    tip:'« Dramatic » n’est pas forcément négatif ! Une hausse spectaculaire = a dramatic surge.' },
  { id:'pi6', cat:'pieges', en:'an issue ≠ an outcome', fr:'un enjeu / un problème / un numéro (≠ une issue = an outcome / a way out)', pos:'n.', level:'Piège',
    example:'Water allocation has become a contentious political issue, with no straightforward way out.',
    exampleFr:'Le partage de l’eau est devenu un enjeu politique brûlant, sans issue évidente.',
    tip:'Pour « à l’issue de », traduisez par « at the end of / following » (jamais "at the issue of").' },
  { id:'pi7', cat:'pieges', en:'to resume ≠ to summarize', fr:'reprendre (après une pause) (≠ résumer = to summarize / sum up)', pos:'v.', level:'Piège',
    example:'Peace talks are set to resume next week after a six-month diplomatic deadlock.',
    exampleFr:'Les pourparlers de paix doivent reprendre la semaine prochaine après six mois d’impasse diplomatique.',
    tip:'En revanche, le nom « a résumé » (US) désigne un CV (en UK : a CV).' },
  { id:'pi8', cat:'pieges', en:'deceptive ≠ disappointing', fr:'trompeur (≠ décevant = disappointing)', pos:'adj.', level:'Piège',
    example:'Headline unemployment figures can be deceptive when part-time underemployment is rising.',
    exampleFr:'Les chiffres globaux du chômage peuvent être trompeurs lorsque le sous-emploi à temps partiel augmente.',
    tip:'Attention aussi au nom : « deception » = tromperie / duperie (≠ déception = disappointment).' },
  { id:'pi9', cat:'pieges', en:'a decade ≠ ten days', fr:'une décennie (10 ans) (≠ décade = ten days)', pos:'n.', level:'Piège',
    example:'Over the past two decades, computing power has grown exponentially while chip sizes shrank.',
    exampleFr:'Au cours des deux dernières décennies, la puissance de calcul a crû de façon exponentielle tandis que la taille des puces diminuait.',
    tip:'Traduction parfaite de « depuis une décennie » : for a decade / over the past decade (+ Present Perfect).' },
  { id:'pi10', cat:'pieges', en:'to attend ≠ to wait for', fr:'assister à / fréquenter (≠ attendre = to wait for)', pos:'v.', level:'Piège',
    example:'Over 40,000 delegates attended the climate conference in Dubai, yet tangible commitments lagged.',
    exampleFr:'Plus de 40 000 délégués ont assisté à la conférence climatique de Dubaï, mais les engagements concrets ont tardé.',
    tip:'Verbe transitif DIRECT ! Jamais "attend to a conference" (attend to = s’occuper de).' },
  { id:'pi11', cat:'pieges', en:'information / research / advice (Ø -s)', fr:'des informations / recherches / conseils (indénombrables !)', pos:'n.', level:'Piège',
    example:'Cutting-edge research requires massive computing equipment and reliable information.',
    exampleFr:'La recherche de pointe exige d’importants équipements informatiques et des informations fiables.',
    tip:'Liste vitale des indénombrables sans -s : information, advice, research, equipment, evidence, progress, knowledge, news.' },
  { id:'pi12', cat:'pieges', en:'to demand ≠ to ask', fr:'exiger / réclamer avec force (≠ demander simplement = to ask)', pos:'v.', level:'Piège',
    example:'Protesters demanded immediate transparency regarding the use of facial recognition cameras.',
    exampleFr:'Les manifestants ont exigé une transparence immédiate concernant l’usage des caméras de reconnaissance faciale.',
    tip:'Utiliser « demand » pour un simple « demander » est un contresens de registre !' },
  { id:'pi13', cat:'pieges', en:'to prevent sb from + V-ing ≠ to warn', fr:'empêcher qqn de faire (≠ prévenir = to warn / notify)', pos:'v.', level:'Piège',
    example:'Strict export controls failed to prevent rival firms from developing competing AI models.',
    exampleFr:'Des contrôles stricts à l’exportation n’ont pas empêché les entreprises rivales de développer des modèles d’IA concurrents.',
    tip:'Construction obligatoire : prevent + COD + from + V-ing (jamais "prevent to + V").' },
  { id:'pi14', cat:'pieges', en:'to enable sb to + V (≠ allow to)', fr:'permettre à qqn de faire qqch', pos:'v.', level:'Piège',
    example:'Satellite imagery enables agronomists to monitor drought stress in real time.',
    exampleFr:'L’imagerie satellitaire permet aux agronomes de suivre le stress hydrique en temps réel.',
    tip:'Piège redoutable en thème : JAMAIS « enable to + V » ou « allow to + V » sans complément d’objet ! Sans COD, utilisez « make it possible to + V » ou « allow + V-ing ».' },

  // --- 9. GÉOPOLITIQUE & MONDE (12) ---
  { id:'ge1', cat:'geopolitique', en:'geopolitical leverage', fr:'un levier d’influence géopolitique', pos:'n.', level:'C2',
    example:'Control over refined lithium and rare-earth processing grants Beijing formidable geopolitical leverage.',
    exampleFr:'Le contrôle du raffinage du lithium et des terres rares confère à Pékin un formidable levier géopolitique.',
    tip:'« Leverage » (indénombrable) traduit parfaitement « levier / moyen de pression ».' },
  { id:'ge2', cat:'geopolitique', en:'rare-earth minerals', fr:'les terres rares / métaux critiques', pos:'n.', level:'Essentiel',
    example:'Wind turbines, missile guidance systems, and smartphones all depend on rare-earth minerals.',
    exampleFr:'Les éoliennes, les systèmes de guidage de missiles et les smartphones dépendent tous des terres rares.',
    tip:'On dit aussi « critical minerals » ou « rare earths ».' },
  { id:'ge3', cat:'geopolitique', en:'strategic autonomy', fr:'l’autonomie stratégique', pos:'n.', level:'C1',
    example:'European leaders increasingly frame defence integration and chip production as pillars of strategic autonomy.',
    exampleFr:'Les dirigeants européens présentent de plus en plus l’intégration de la défense et la production de puces comme des piliers de l’autonomie stratégique.',
    tip:'Concept clé de géopolitique européenne aux concours Mines-Ponts et X-ENS.' },
  { id:'ge4', cat:'geopolitique', en:'deterrence', fr:'la dissuasion (militaire / nucléaire)', pos:'n.', level:'C1',
    example:'Cold War strategists argued that credible nuclear deterrence prevented direct conflict between superpowers.',
    exampleFr:'Les stratèges de la guerre froide soutenaient qu’une dissuasion nucléaire crédible empêchait un conflit direct entre superpuissances.',
    tip:'Verbe associé : to deter someone from + V-ing (dissuader quelqu’un de).' },
  { id:'ge5', cat:'geopolitique', en:'multilateralism', fr:'le multilatéralisme', pos:'n.', level:'C1',
    example:'Growing great-power rivalry has severely tested post-1945 multilateralism and UN institutions.',
    exampleFr:'La rivalité croissante entre grandes puissances a mis à rude épreuve le multilatéralisme d’après-1945 et les institutions de l’ONU.',
    tip:'Antonyme : unilateralism (unilatéralisme).' },
  { id:'ge6', cat:'geopolitique', en:'a diplomatic deadlock / stalemate', fr:'une impasse diplomatique', pos:'n.', level:'C2',
    example:'Months of negotiations ended in a diplomatic deadlock over binding verification rules.',
    exampleFr:'Des mois de négociations ont abouti à une impasse diplomatique sur les règles de vérification contraignantes.',
    tip:'Verbe idiomatique : to break the deadlock (sortir de l’impasse).' },
  { id:'ge7', cat:'geopolitique', en:'soft power', fr:'le rayonnement culturel / l’influence douce', pos:'n.', level:'Essentiel',
    example:'World-class universities and cultural exports remain decisive instruments of British soft power.',
    exampleFr:'Des universités de rang mondial et les exportations culturelles demeurent des instruments décisifs du soft power britannique.',
    tip:'Concept forgé par Joseph Nye ; à opposer à « hard power » (puissance militaire/économique).' },
  { id:'ge8', cat:'geopolitique', en:'energy security', fr:'la sécurité énergétique', pos:'n.', level:'Essentiel',
    example:'Relying on a single authoritarian supplier inevitably compromises a continent’s energy security.',
    exampleFr:'Dépendre d’un unique fournisseur autoritaire compromet inévitablement la sécurité énergétique d’un continent.',
    tip:'Souvent couplé à « diversification » et « energy independence ».' },
  { id:'ge9', cat:'geopolitique', en:'export controls / trade sanctions', fr:'les contrôles à l’exportation / sanctions commerciales', pos:'n.', level:'C1',
    example:'Washington tightened export controls on advanced lithography machines to slow rival chipmakers.',
    exampleFr:'Washington a durci les contrôles à l’exportation sur les machines de lithographie avancée pour freiner les fabricants rivaux.',
    tip:'« To impose / tighten / lift sanctions on a country ».' },
  { id:'ge10', cat:'geopolitique', en:'spheres of influence', fr:'des zones / sphères d’influence', pos:'n.', level:'C1',
    example:'The resurgence of spheres of influence challenges the principle of sovereign equality among states.',
    exampleFr:'La résurgence des sphères d’influence remet en cause le principe d’égalité souveraine entre États.',
    tip:'Très pertinent dans les sujets sur le nouvel ordre multipolaire.' },
  { id:'ge11', cat:'geopolitique', en:'a proxy conflict', fr:'un conflit par procuration', pos:'n.', level:'C2',
    example:'Regional crises often escalate when major powers turn local disputes into proxy conflicts.',
    exampleFr:'Les crises régionales dégénèrent souvent lorsque les grandes puissances transforment des différends locaux en conflits par procuration.',
    tip:'« By proxy » = par procuration.' },
  { id:'ge12', cat:'geopolitique', en:'non-alignment', fr:'le non-alignement', pos:'n.', level:'C1',
    example:'Emerging powers such as India and Brazil increasingly favour pragmatic non-alignment over rigid blocs.',
    exampleFr:'Des puissances émergentes comme l’Inde et le Brésil privilégient de plus en plus un non-alignement pragmatique plutôt que des blocs rigides.',
    tip:'Associé à l’expression actuelle « the Global South » (le Sud global).' },

  // --- 10. ÉDUCATION & RECHERCHE (12) ---
  { id:'ed1', cat:'education', en:'tuition fees', fr:'les frais de scolarité / droits d’inscription', pos:'n.', level:'Essentiel',
    example:'Soaring tuition fees in England and the United States saddle graduates with decades of student debt.',
    exampleFr:'L’envolée des frais de scolarité en Angleterre et aux États-Unis accable les diplômés de décennies de dette étudiante.',
    tip:'Toujours au pluriel (« fees »). Au singulier US : « college tuition ».' },
  { id:'ed2', cat:'education', en:'brain drain', fr:'la fuite des cerveaux', pos:'n.', level:'Essentiel',
    example:'Chronic underfunding of public laboratories accelerates a damaging brain drain toward Silicon Valley.',
    exampleFr:'Le sous-financement chronique des laboratoires publics accélère une fuite des cerveaux préjudiciable vers la Silicon Valley.',
    tip:'Terme incontournable sur la recherche scientifique et l’attractivité universitaire.' },
  { id:'ed3', cat:'education', en:'credential inflation', fr:'l’inflation des diplômes', pos:'n.', level:'C2',
    example:'Credential inflation forces young applicants to accumulate costly master’s degrees for entry-level roles.',
    exampleFr:'L’inflation des diplômes contraint les jeunes candidats à accumuler des masters coûteux pour des postes de débutants.',
    tip:'Expression C2 ultra-précise pour discuter la valeur des diplômes universitaires.' },
  { id:'ed4', cat:'education', en:'critical thinking', fr:'l’esprit critique', pos:'n.', level:'Essentiel',
    example:'In an era of AI-generated answers, cultivating critical thinking matters far more than memorising facts.',
    exampleFr:'À l’ère des réponses générées par l’IA, cultiver l’esprit critique importe bien davantage que mémoriser des faits.',
    tip:'Ne jamais traduire « esprit critique » par "critical spirit" (qui signifie esprit râleur/négatif !).' },
  { id:'ed5', cat:'education', en:'rote learning', fr:'l’apprentissage par cœur / bachotage mécanique', pos:'n.', level:'C2',
    example:'Educational reformers urge schools to move away from rote learning toward experimental problem-solving.',
    exampleFr:'Les réformateurs exhortent les écoles à s’éloigner de l’apprentissage mécanique au profit de la résolution expérimentale de problèmes.',
    tip:'À opposer à « hands-on learning » ou « critical inquiry ».' },
  { id:'ed6', cat:'education', en:'vocational training', fr:'la formation professionnelle / filières techniques', pos:'n.', level:'C1',
    example:'Germany’s dual system of vocational training keeps youth unemployment remarkably low.',
    exampleFr:'Le système allemand de formation professionnelle en alternance maintient le chômage des jeunes remarquablement bas.',
    tip:'« Apprenticeship » = apprentissage en alternance.' },
  { id:'ed7', cat:'education', en:'academic freedom', fr:'la liberté académique', pos:'n.', level:'C1',
    example:'Political interference in university curricula poses a direct threat to academic freedom.',
    exampleFr:'L’ingérence politique dans les programmes universitaires constitue une menace directe pour la liberté académique.',
    tip:'À relier à « basic / fundamental research » (recherche fondamentale).' },
  { id:'ed8', cat:'education', en:'the dropout rate', fr:'le taux de décrochage / d’abandon', pos:'n.', level:'C1',
    example:'Targeted tutoring significantly reduced the university dropout rate among first-generation students.',
    exampleFr:'Un tutorat ciblé a sensiblement réduit le taux de décrochage universitaire chez les étudiants de première génération.',
    tip:'Verbe : to drop out of school / university (décrocher).' },
  { id:'ed9', cat:'education', en:'meritocracy', fr:'la méritocratie', pos:'n.', level:'C1',
    example:'Sociologists debate whether selective exams genuinely foster meritocracy or reproduce social advantage.',
    exampleFr:'Les sociologues débattent de savoir si les concours sélectifs favorisent réellement la méritocratie ou reproduisent les privilèges sociaux.',
    tip:'Mot forgé par le sociologue britannique Michael Young (1958) — excellente référence en essai !' },
  { id:'ed10', cat:'education', en:'STEM fields', fr:'les filières scientifiques et techniques (Sciences, Tech, Ingénierie, Maths)', pos:'n.', level:'Essentiel',
    example:'Closing the gender gap in STEM fields requires early mentorship and visible female role models.',
    exampleFr:'Combler l’écart femmes-hommes dans les filières scientifiques exige un mentorat précoce et des modèles féminins visibles.',
    tip:'Acronyme standard anglo-saxon : Science, Technology, Engineering, and Mathematics.' },
  { id:'ed11', cat:'education', en:'lifelong learning', fr:'la formation tout au long de la vie', pos:'n.', level:'C1',
    example:'Rapid technological obsolescence turns lifelong learning from an optional perk into an economic necessity.',
    exampleFr:'L’obsolescence technologique rapide transforme la formation continue d’un avantage optionnel en une nécessité économique.',
    tip:'Indispensable sur les sujets « IA, emploi et reconversion ».' },
  { id:'ed12', cat:'education', en:'chronic underfunding', fr:'le sous-financement chronique', pos:'n.', level:'C1',
    example:'Chronic underfunding of state schools inevitably deepens educational inequalities across postcodes.',
    exampleFr:'Le sous-financement chronique des écoles publiques creuse inévitablement les inégalités scolaires selon les quartiers.',
    tip:'Attention : au Royaume-Uni, « public school » désigne une école PRIVÉE d’élite (Eton, Harrow) ! École publique = « state school » (UK) ou « public school » (US).' },

  // --- 11. CYBERSÉCURITÉ, DONNÉES & VIE PRIVÉE (12) ---
  { id:'cy1', cat:'cyber', en:'a data breach', fr:'une fuite / violation de données', pos:'n.', level:'Essentiel',
    example:'A single data breach at a healthcare insurer can expose millions of sensitive medical records.',
    exampleFr:'Une seule fuite de données chez un assureur santé peut exposer des millions de dossiers médicaux sensibles.',
    tip:'Verbe : to suffer / disclose a data breach.' },
  { id:'cy2', cat:'cyber', en:'end-to-end encryption', fr:'le chiffrement de bout en bout', pos:'n.', level:'C1',
    example:'Security experts warn that weakening end-to-end encryption to aid policing creates backdoors for criminals.',
    exampleFr:'Les experts en sécurité avertissent qu’affaiblir le chiffrement de bout en bout pour aider la police crée des failles pour les criminels.',
    tip:'Dites « encryption » (et non "cryptage", anglicisme fautif même en français technique).' },
  { id:'cy3', cat:'cyber', en:'mass surveillance', fr:'la surveillance de masse', pos:'n.', level:'Essentiel',
    example:'Civil-rights advocates fear that ubiquitous cameras and facial recognition normalise mass surveillance.',
    exampleFr:'Les défenseurs des libertés craignent que les caméras omniprésentes et la reconnaissance faciale ne banalisent la surveillance de masse.',
    tip:'Adjectif C2 associé : ubiquitous (omniprésent).' },
  { id:'cy4', cat:'cyber', en:'to harvest personal data', fr:'collecter / moissonner des données personnelles', pos:'v.', level:'C2',
    example:'Free mobile apps routinely harvest personal data to build lucrative behavioural advertising profiles.',
    exampleFr:'Les applications mobiles gratuites moissonnent couramment les données personnelles pour bâtir des profils publicitaires lucratifs.',
    tip:'« Harvest » rend parfaitement l’idée de collecte massive et systématique.' },
  { id:'cy5', cat:'cyber', en:'facial recognition', fr:'la reconnaissance faciale', pos:'n.', level:'Essentiel',
    example:'Several American municipalities have banned police departments from deploying live facial recognition.',
    exampleFr:'Plusieurs municipalités américaines ont interdit à la police de déployer la reconnaissance faciale en temps réel.',
    tip:'Sujet récurrent à Mines-Ponts et Centrale sur « Sécurité vs Libertés ».' },
  { id:'cy6', cat:'cyber', en:'ransomware', fr:'un rançongiciel (cyberattaque avec rançon)', pos:'n.', level:'C1',
    example:'Ransomware attacks on public hospitals demonstrate the fragility of vital digital infrastructure.',
    exampleFr:'Les attaques par rançongiciel contre des hôpitaux publics démontrent la fragilité des infrastructures numériques vitales.',
    tip:'Indénombrable (a ransomware attack).' },
  { id:'cy7', cat:'cyber', en:'a digital footprint', fr:'une empreinte numérique', pos:'n.', level:'C1',
    example:'Even cautious users leave a persistent digital footprint that data brokers can easily cross-reference.',
    exampleFr:'Même les utilisateurs prudents laissent une empreinte numérique persistante que les courtiers en données peuvent aisément croiser.',
    tip:'À ne pas confondre avec « carbon footprint » (empreinte carbone).' },
  { id:'cy8', cat:'cyber', en:'cyber warfare', fr:'la cyberguerre', pos:'n.', level:'C1',
    example:'Sabotaging undersea cables and power grids has blurred the boundary between peacetime and cyber warfare.',
    exampleFr:'Le sabotage de câbles sous-marins et de réseaux électriques a brouillé la frontière entre temps de paix et cyberguerre.',
    tip:'« Warfare » est indénombrable (pas de « a » ni de « -s »).' },
  { id:'cy9', cat:'cyber', en:'privacy safeguards', fr:'des garanties / protections de la vie privée', pos:'n.', level:'C1',
    example:'Europe’s GDPR set a global benchmark for statutory privacy safeguards online.',
    exampleFr:'Le RGPD européen a fixé une référence mondiale en matière de garanties légales de la vie privée en ligne.',
    tip:'RGPD en anglais = GDPR (General Data Protection Regulation) — référence en or !' },
  { id:'cy10', cat:'cyber', en:'open-source software', fr:'les logiciels libres / à code source ouvert', pos:'n.', level:'C1',
    example:'Proponents contend that open-source AI fosters transparency, whereas critics fear malicious misuse.',
    exampleFr:'Les partisans soutiennent que l’IA open-source favorise la transparence, tandis que les critiques craignent des détournements malveillants.',
    tip:'Trait d’union devant un nom (open-source models).' },
  { id:'cy11', cat:'cyber', en:'biometric tracking', fr:'le pistage biométrique', pos:'n.', level:'C1',
    example:'Biometric tracking in workplaces raises acute questions about employee autonomy and dignity.',
    exampleFr:'Le pistage biométrique sur le lieu de travail soulève des questions aiguës sur l’autonomie et la dignité des salariés.',
    tip:'Utile sur les sujets « surveillance au travail » ou « sécurité urbaine ».' },
  { id:'cy12', cat:'cyber', en:'the right to be forgotten', fr:'le droit à l’oubli (numérique)', pos:'n.', level:'C1',
    example:'European courts upheld the right to be forgotten, compelling search engines to delist outdated personal links.',
    exampleFr:'Les tribunaux européens ont consacré le droit à l’oubli, contraignant les moteurs de recherche à déréférencer des liens personnels obsolètes.',
    tip:'Expression juridique consacrée par la CJUE (2014).' },

  // --- 12. ESPACE, PHYSIQUE & ÉNERGIES FUTURES (12) ---
  { id:'ep1', cat:'espace_phys', en:'nuclear fusion', fr:'la fusion nucléaire', pos:'n.', level:'Essentiel',
    example:'Unlike fission, commercial nuclear fusion promises virtually limitless clean energy without long-lived radioactive waste.',
    exampleFr:'Contrairement à la fission, la fusion nucléaire commerciale promet une énergie propre quasi illimitée sans déchets radioactifs à vie longue.',
    tip:'Connaissez les projets phares : ITER (Cadarache) et NIF (Lawrence Livermore, USA).' },
  { id:'ep2', cat:'espace_phys', en:'quantum computing', fr:'l’informatique quantique', pos:'n.', level:'Essentiel',
    example:'Quantum computing could eventually break current cryptographic standards while accelerating materials discovery.',
    exampleFr:'L’informatique quantique pourrait à terme briser les standards cryptographiques actuels tout en accélérant la découverte de matériaux.',
    tip:'Vocabulaire associé : qubits, error correction, quantum supremacy.' },
  { id:'ep3', cat:'espace_phys', en:'low Earth orbit (LEO)', fr:'l’orbite terrestre basse', pos:'n.', level:'C1',
    example:'Thousands of commercial satellites now crowd low Earth orbit, elevating collision risks.',
    exampleFr:'Des milliers de satellites commerciaux encombrent désormais l’orbite terrestre basse, accroissant les risques de collision.',
    tip:'Majuscule à « Earth » lorsqu’il désigne la planète.' },
  { id:'ep4', cat:'espace_phys', en:'space debris', fr:'les débris spatiaux', pos:'n.', level:'Essentiel',
    example:'Even a paint fleck travelling at orbital velocity turns space debris into a lethal projectile.',
    exampleFr:'Même un éclat de peinture se déplaçant à vitesse orbitale transforme les débris spatiaux en projectile mortel.',
    tip:'Prononciation : /ˈdeb.riː/ (UK) ou /dəˈbriː/ (US) — le « s » final est MUET et le mot est indénombrable !' },
  { id:'ep5', cat:'espace_phys', en:'grid-scale battery storage', fr:'le stockage par batteries à l’échelle du réseau', pos:'n.', level:'C1',
    example:'Grid-scale battery storage is essential to smooth out daily fluctuations in solar generation.',
    exampleFr:'Le stockage par batteries à l’échelle du réseau est indispensable pour lisser les fluctuations quotidiennes de la production solaire.',
    tip:'« The power grid » = le réseau électrique.' },
  { id:'ep6', cat:'espace_phys', en:'green hydrogen', fr:'l’hydrogène vert (produit par électrolyse décarbonée)', pos:'n.', level:'C1',
    example:'Green hydrogen offers a credible route to decarbonise steelmaking and maritime shipping.',
    exampleFr:'L’hydrogène vert offre une voie crédible pour décarboner la sidérurgie et le transport maritime.',
    tip:'Secteurs « hard-to-abate » = secteurs difficiles à décarboner (acier, ciment, aviation).' },
  { id:'ep7', cat:'espace_phys', en:'carbon capture and storage (CCS)', fr:'le captage et stockage du carbone', pos:'n.', level:'C1',
    example:'Critics argue that carbon capture remains too costly to excuse continued oil and gas expansion.',
    exampleFr:'Les critiques soutiennent que le captage du carbone reste trop coûteux pour justifier la poursuite de l’expansion pétrolière et gazière.',
    tip:'Terme incontournable des dossiers énergie Centrale et Mines-Ponts.' },
  { id:'ep8', cat:'espace_phys', en:'reusable rockets', fr:'les fusées réutilisables', pos:'n.', level:'Essentiel',
    example:'Reusable rockets have slashed launch costs per kilogram by an order of magnitude over the past decade.',
    exampleFr:'Les fusées réutilisables ont réduit d’un ordre de grandeur les coûts de lancement au kilogramme en une décennie.',
    tip:'« Payload » = charge utile.' },
  { id:'ep9', cat:'espace_phys', en:'solid-state batteries', fr:'les batteries à électrolyte solide', pos:'n.', level:'C1',
    example:'Automakers are investing billions in solid-state batteries promising higher energy density and faster charging.',
    exampleFr:'Les constructeurs investissent des milliards dans les batteries solides promettant une densité énergétique supérieure et une charge plus rapide.',
    tip:'« Energy density » = densité énergétique.' },
  { id:'ep10', cat:'espace_phys', en:'small modular reactors (SMRs)', fr:'les petits réacteurs modulaires', pos:'n.', level:'C1',
    example:'Advocates hope small modular reactors can be factory-built to avoid the delays plaguing giant nuclear plants.',
    exampleFr:'Les partisans espèrent que les SMR pourront être fabriqués en usine afin d’éviter les retards qui frappent les centrales géantes.',
    tip:'Très présent dans la presse scientifique anglo-saxonne (Rolls-Royce SMR au Royaume-Uni).' },
  { id:'ep11', cat:'espace_phys', en:'geoengineering', fr:'la géo-ingénierie (modification délibérée du climat)', pos:'n.', level:'C2',
    example:'Injecting reflective aerosols into the stratosphere—a form of solar geoengineering—sparks intense ethical alarm.',
    exampleFr:'Injecter des aérosols réfléchissants dans la stratosphère — une forme de géo-ingénierie solaire — suscite une vive alarme éthique.',
    tip:'Sujet favori des khôlles scientifiques : « solution miracle ou apprenti sorcier ? ».' },
  { id:'ep12', cat:'espace_phys', en:'to scale up', fr:'passer à l’échelle industrielle / déployer massivement', pos:'v.', level:'C1',
    example:'Demonstrating a clean technology in a laboratory is one thing; scaling it up affordably is another.',
    exampleFr:'Démontrer une technologie propre en laboratoire est une chose ; la passer à l’échelle à coût abordable en est une autre.',
    tip:'Nom : « at scale » (à grande échelle).' },

  // --- 13. URBANISME, LOGEMENT & MOBILITÉ (12) ---
  { id:'ur1', cat:'urbanisme', en:'urban sprawl', fr:'l’étalement urbain', pos:'n.', level:'C1',
    example:'Decades of car-centric urban sprawl have paved over fertile farmland around American metropolises.',
    exampleFr:'Des décennies d’étalement urbain centré sur la voiture ont bétonné des terres agricoles fertiles autour des métropoles américaines.',
    tip:'Indénombrable (sans « a »). S’oppose à « urban density » (densification).' },
  { id:'ur2', cat:'urbanisme', en:'gentrification', fr:'la gentrification / l’embourgeoisement urbain', pos:'n.', level:'Essentiel',
    example:'Greening former industrial districts often accelerates gentrification unless affordable housing is protected.',
    exampleFr:'Végétaliser d’anciens quartiers industriels accélère souvent la gentrification si le logement abordable n’est pas protégé.',
    tip:'Verbe : to gentrify a neighbourhood.' },
  { id:'ur3', cat:'urbanisme', en:'affordable housing', fr:'le logement abordable / social', pos:'n.', level:'Essentiel',
    example:'A chronic shortage of affordable housing prevents key workers from living near city hospitals and schools.',
    exampleFr:'Une pénurie chronique de logements abordables empêche les travailleurs essentiels de vivre près des hôpitaux et écoles.',
    tip:'« Housing » est indénombrable (jamais "housings").' },
  { id:'ur4', cat:'urbanisme', en:'to price someone out', fr:'évincer / chasser quelqu’un par la hausse des prix', pos:'v.', level:'C2',
    example:'Short-term holiday rentals have priced local families out of historic European centres.',
    exampleFr:'Les locations touristiques de courte durée ont évincé les familles locales des centres historiques européens.',
    tip:'Expression idiomatique C2 très appréciée en thème et en essai !' },
  { id:'ur5', cat:'urbanisme', en:'commuting / commuters', fr:'les trajets domicile-travail / les navetteurs', pos:'n.', level:'Essentiel',
    example:'Hybrid work has shortened weekly commuting times while forcing transit authorities to rethink peak fares.',
    exampleFr:'Le travail hybride a réduit le temps de trajet hebdomadaire tout en contraignant les réseaux de transport à repenser leurs tarifs de pointe.',
    tip:'Verbe : to commute to work (faire la navette).' },
  { id:'ur6', cat:'urbanisme', en:'a congestion charge', fr:'un péage urbain', pos:'n.', level:'C1',
    example:'London’s congestion charge cut central traffic substantially and generated steady funds for electric buses.',
    exampleFr:'Le péage urbain de Londres a sensiblement réduit le trafic central et généré des fonds stables pour les bus électriques.',
    tip:'Exemple britannique précis (instauré à Londres en 2003, complété par l’ULEZ).' },
  { id:'ur7', cat:'urbanisme', en:'walkable neighbourhoods', fr:'des quartiers praticables à pied / piétonniers', pos:'n.', level:'C1',
    example:'Urbanists champion walkable neighbourhoods that integrate shops, parks, and transit within fifteen minutes.',
    exampleFr:'Les urbanistes défendent des quartiers marchables intégrant commerces, parcs et transports en moins de quinze minutes.',
    tip:'Clé pour les sujets sur la « ville du quart d’heure ».' },
  { id:'ur8', cat:'urbanisme', en:'the urban heat island effect', fr:'l’effet d’îlot de chaleur urbain', pos:'n.', level:'C1',
    example:'Planting tree canopies and light-coloured roofs helps mitigate the urban heat island effect during summer.',
    exampleFr:'Planter des canopées arborées et poser des toits clairs aide à atténuer l’effet d’îlot de chaleur urbain en été.',
    tip:'Terme scientifique exact en climatologie urbaine.' },
  { id:'ur9', cat:'urbanisme', en:'public transit / public transport', fr:'les transports en commun', pos:'n.', level:'Essentiel',
    example:'Expanding reliable suburban public transit is the most equitable way to curb car dependency.',
    exampleFr:'Développer des transports en commun fiables en banlieue est le moyen le plus équitable de réduire la dépendance à la voiture.',
    tip:'« Public transport » (UK) / « public transit » (US) — jamais "common transports" !' },
  { id:'ur10', cat:'urbanisme', en:'a housing shortage', fr:'une pénurie de logements', pos:'n.', level:'Essentiel',
    example:'Restrictive zoning laws have fuelled an acute housing shortage across California and southern England.',
    exampleFr:'Des règles d’urbanisme restrictives ont alimenté une pénurie aiguë de logements en Californie et dans le sud de l’Angleterre.',
    tip:'« NIMBYism » (Not In My Back Yard) = opposition locale aux nouvelles constructions.' },
  { id:'ur11', cat:'urbanisme', en:'mixed-use zoning', fr:'la mixité fonctionnelle (logements, commerces, bureaux)', pos:'n.', level:'C2',
    example:'Mixed-use zoning revitalises downtown streets after office hours and reduces unnecessary car journeys.',
    exampleFr:'La mixité fonctionnelle revitalise les rues du centre après les heures de bureau et réduit les trajets automobiles inutiles.',
    tip:'Terme technique d’urbanisme anglo-saxon très valorisé.' },
  { id:'ur12', cat:'urbanisme', en:'car dependency', fr:'la dépendance à la voiture', pos:'n.', level:'C1',
    example:'Breaking car dependency in rural areas requires creative on-demand shuttles rather than punitive bans.',
    exampleFr:'Briser la dépendance à la voiture en zone rurale exige des navettes à la demande créatives plutôt que des interdictions punitives.',
    tip:'On dit aussi « reliance on private cars ».' },

  // --- 14. MÉDIAS, ART & CULTURE NUMÉRIQUE (12) ---
  { id:'cm1', cat:'culture_medias', en:'copyright infringement', fr:'la violation des droits d’auteur / contrefaçon', pos:'n.', level:'C1',
    example:'Authors and illustrators have sued AI developers for copyright infringement after their works were scraped without consent.',
    exampleFr:'Des auteurs et illustrateurs ont poursuivi des développeurs d’IA pour violation du droit d’auteur après le moissonnage sans consentement de leurs œuvres.',
    tip:'« Copyright » est indénombrable en ce sens (jamais "copyrights" pour la notion juridique).' },
  { id:'cm2', cat:'culture_medias', en:'investigative journalism', fr:'le journalisme d’investigation', pos:'n.', level:'Essentiel',
    example:'Shrinking newsrooms threaten costly investigative journalism that holds public officials to account.',
    exampleFr:'La réduction des rédactions menace le journalisme d’investigation coûteux qui oblige les responsables publics à rendre des comptes.',
    tip:'« Newsroom » = rédaction d’un journal.' },
  { id:'cm3', cat:'culture_medias', en:'the attention economy', fr:'l’économie de l’attention', pos:'n.', level:'Essentiel',
    example:'In the attention economy, human focus has become the scarcest and most fiercely contested commodity.',
    exampleFr:'Dans l’économie de l’attention, la concentration humaine est devenue la ressource la plus rare et la plus âprement disputée.',
    tip:'Parfait pour problématiser smartphones, réseaux sociaux et concentration.' },
  { id:'cm4', cat:'culture_medias', en:'a paywall', fr:'un mur payant (accès abonné en ligne)', pos:'n.', level:'C1',
    example:'Quality newspapers rely on digital paywalls, leaving free, sensationalist outlets to dominate social feeds.',
    exampleFr:'Les journaux de qualité s’appuient sur des murs payants numériques, laissant les médias gratuits et sensationnalistes dominer les réseaux.',
    tip:'Contraste sociologique majeur : information fiable payante vs désinformation gratuite !' },
  { id:'cm5', cat:'culture_medias', en:'synthetic media / deepfakes', fr:'les médias synthétiques / hypertrucages', pos:'n.', level:'C1',
    example:'Hyper-realistic deepfakes undermine visual trust, enabling politicians to dismiss genuine recordings as fabrications.',
    exampleFr:'Les hypertrucages hyperréalistes sapent la confiance visuelle, permettant à des dirigeants de rejeter de vrais enregistrements comme des faux.',
    tip:'« The liar’s dividend » = le bénéfice du menteur (concept clé sur les deepfakes).' },
  { id:'cm6', cat:'culture_medias', en:'editorial independence', fr:'l’indépendance éditoriale', pos:'n.', level:'C1',
    example:'Concentration of media ownership in the hands of a few tycoons jeopardises editorial independence.',
    exampleFr:'La concentration des médias entre les mains de quelques magnats compromet l’indépendance éditoriale.',
    tip:'« Media tycoon / mogul » = magnat de la presse.' },
  { id:'cm7', cat:'culture_medias', en:'clickbait', fr:'le piège à clics (titres racoleurs)', pos:'n.', level:'C1',
    example:'Advertising models based on page views reward outrage-driven clickbait over sober analysis.',
    exampleFr:'Les modèles publicitaires fondés sur les pages vues récompensent le piège à clics indigné plutôt que l’analyse mesurée.',
    tip:'Indénombrable (sans « a »).' },
  { id:'cm8', cat:'culture_medias', en:'creative livelihood', fr:'les moyens de subsistance des créateurs', pos:'n.', level:'C2',
    example:'Musicians and voice actors warn that uncompensated AI training directly threatens their creative livelihood.',
    exampleFr:'Musiciens et comédiens de doublage avertissent qu’un entraînement d’IA sans rémunération menace directement leurs moyens de subsistance.',
    tip:'« Livelihood » = gagne-pain / moyen de subsistance (registre soutenu).' },
  { id:'cm9', cat:'culture_medias', en:'cultural hegemony', fr:'l’hégémonie culturelle', pos:'n.', level:'C2',
    example:'Global streaming platforms raise recurring debates over American cultural hegemony and local cinema quotas.',
    exampleFr:'Les plateformes mondiales de streaming relancent les débats sur l’hégémonie culturelle américaine et les quotas de cinéma local.',
    tip:'Utile sur les sujets « mondialisation et diversité culturelle ».' },
  { id:'cm10', cat:'culture_medias', en:'freedom of the press', fr:'la liberté de la presse', pos:'n.', level:'Essentiel',
    example:'Without robust freedom of the press, democratic elections lose the informed citizenry they depend on.',
    exampleFr:'Sans une solide liberté de la presse, les élections démocratiques perdent les citoyens éclairés dont elles dépendent.',
    tip:'« Informed citizenry » = un corps citoyen éclairé (C2).' },
  { id:'cm11', cat:'culture_medias', en:'to blur the line between', fr:'brouiller la frontière entre', pos:'loc.', level:'C1',
    example:'Generative models blur the line between human authorship and statistical pattern recombination.',
    exampleFr:'Les modèles génératifs brouillent la frontière entre création humaine et recombinaison statistique de motifs.',
    tip:'Expression polyvalente : art/IA, public/privé, soin/augmentation.' },
  { id:'cm12', cat:'culture_medias', en:'an informed citizenry', fr:'des citoyens éclairés / un public informé', pos:'n.', level:'C2',
    example:'Thomas Jefferson famously insisted that self-government rests upon an informed citizenry.',
    exampleFr:'Thomas Jefferson a affirmé avec force que l’autogouvernement démocratique repose sur des citoyens éclairés.',
    tip:'Référence américaine en or (Jefferson) pour tout essai sur médias & démocratie !' },

  // --- 15. DROIT, JUSTICE & GOUVERNANCE (12) ---
  { id:'dr1', cat:'droit_ethique', en:'the rule of law', fr:'l’État de droit', pos:'n.', level:'Essentiel',
    example:'Upholding the rule of law requires that even elected leaders remain subject to independent courts.',
    exampleFr:'Défendre l’État de droit exige que même les dirigeants élus demeurent soumis à des tribunaux indépendants.',
    tip:'Ne jamais traduire « État de droit » par "state of law" (barbarisme !).' },
  { id:'dr2', cat:'droit_ethique', en:'a binding treaty', fr:'un traité contraignant', pos:'n.', level:'Essentiel',
    example:'Without a binding treaty on ocean protection, voluntary declarations rarely deter illegal trawling.',
    exampleFr:'Sans traité contraignant sur la protection des océans, les déclarations volontaires dissuadent rarement le chalutage illégal.',
    tip:'Antonyme : non-binding / voluntary pledge.' },
  { id:'dr3', cat:'droit_ethique', en:'a legal loophole', fr:'une faille / niche juridique', pos:'n.', level:'C1',
    example:'Multinational corporations routinely exploit legal loopholes to shift profits toward low-tax jurisdictions.',
    exampleFr:'Les multinationales exploitent couramment des failles juridiques pour transférer leurs bénéfices vers des juridictions à faible fiscalité.',
    tip:'Verbe : to close / plug a loophole (combler une faille).' },
  { id:'dr4', cat:'droit_ethique', en:'enforcement mechanisms', fr:'des mécanismes d’application / de contrôle', pos:'n.', level:'C1',
    example:'Ambitious environmental laws remain toothless unless backed by credible enforcement mechanisms.',
    exampleFr:'Des lois environnementales ambitieuses restent lettre morte si elles ne s’appuient pas sur des mécanismes d’application crédibles.',
    tip:'« Toothless » (sans dents / inefficace) est un adjectif journalistique C2 très expressif !' },
  { id:'dr5', cat:'droit_ethique', en:'the precautionary principle', fr:'le principe de précaution', pos:'n.', level:'Essentiel',
    example:'Europe’s regulatory culture leans heavily on the precautionary principle, whereas Silicon Valley favours rapid iteration.',
    exampleFr:'La culture réglementaire européenne s’appuie fortement sur le principe de précaution, tandis que la Silicon Valley privilégie l’itération rapide.',
    tip:'Contraste Europe vs États-Unis ultra-classique aux concours scientifiques !' },
  { id:'dr6', cat:'droit_ethique', en:'antitrust scrutiny', fr:'le contrôle antitrust / de la concurrence', pos:'n.', level:'C2',
    example:'Dominant cloud and search platforms face mounting antitrust scrutiny on both sides of the Atlantic.',
    exampleFr:'Les plateformes dominantes du cloud et de la recherche font face à un contrôle antitrust croissant des deux côtés de l’Atlantique.',
    tip:'« Antitrust » (US) / « competition policy » (UK/EU).' },
  { id:'dr7', cat:'droit_ethique', en:'red tape', fr:'la lourdeur bureaucratique / paperasserie', pos:'n.', level:'C1',
    example:'Clean-energy developers complain that excessive red tape delays grid connections by up to five years.',
    exampleFr:'Les développeurs d’énergies propres se plaignent qu’une bureaucratie excessive retarde les raccordements au réseau jusqu’à cinq ans.',
    tip:'Expression idiomatique indénombrable (to cut red tape = simplifier la bureaucratie).' },
  { id:'dr8', cat:'droit_ethique', en:'corporate lobbying', fr:'le lobbying d’entreprise', pos:'n.', level:'C1',
    example:'Intense corporate lobbying watered down several key emissions provisions in the final legislation.',
    exampleFr:'Un lobbying d’entreprise intense a édulcoré plusieurs dispositions clés sur les émissions dans la loi finale.',
    tip:'« To water down » = édulcorer / affaiblir un texte de loi (C2).' },
  { id:'dr9', cat:'droit_ethique', en:'civil liberties', fr:'les libertés publiques / individuelles', pos:'n.', level:'Essentiel',
    example:'Emergency security powers introduced during crises often outlast the threat and erode civil liberties.',
    exampleFr:'Les pouvoirs sécuritaires d’urgence instaurés lors des crises survivent souvent à la menace et érodent les libertés publiques.',
    tip:'Toujours au pluriel dans ce sens politique.' },
  { id:'dr10', cat:'droit_ethique', en:'due process', fr:'le droit à un procès équitable / garantie procédurale', pos:'n.', level:'C2',
    example:'Automated welfare fraud detectors risk violating due process when citizens cannot contest opaque scores.',
    exampleFr:'Les détecteurs automatisés de fraude sociale risquent de violer les garanties procédurales lorsque les citoyens ne peuvent contester des scores opaques.',
    tip:'Notion cardinale du droit anglo-saxon.' },
  { id:'dr11', cat:'droit_ethique', en:'regulatory capture', fr:'la capture réglementaire (régulateur influencé par l’industrie)', pos:'n.', level:'C2',
    example:'Watchdogs warn of regulatory capture whenever former industry executives oversee the agencies meant to police them.',
    exampleFr:'Les observateurs mettent en garde contre la capture réglementaire dès que d’anciens dirigeants industriels supervisent les agences censées les contrôler.',
    tip:'Concept d’économie politique (George Stigler) très apprécié en X-ENS.' },
  { id:'dr12', cat:'droit_ethique', en:'human dignity', fr:'la dignité humaine', pos:'n.', level:'C1',
    example:'International bioethics charters place human dignity above commercial profit in genetic research.',
    exampleFr:'Les chartes internationales de bioéthique placent la dignité humaine au-dessus du profit commercial dans la recherche génétique.',
    tip:'Indénombrable sans article « the » en sens général.' },

  // --- 16. IDIOMES & NUANCES C2 DU MAJOR (12) ---
  { id:'id1', cat:'idiomes_c2', en:'no silver bullet / panacea', fr:'aucune solution miracle / panacée', pos:'n.', level:'C2',
    example:'Carbon capture is no silver bullet, yet it may prove indispensable for hard-to-abate cement plants.',
    exampleFr:'Le captage du carbone n’est pas une solution miracle, mais il pourrait s’avérer indispensable pour les cimenteries difficiles à décarboner.',
    tip:'Incontournable pour nuancer une thèse ou une conclusion.' },
  { id:'id2', cat:'idiomes_c2', en:'to take sth for granted', fr:'tenir qqch pour acquis', pos:'loc.', level:'Essentiel',
    example:'For decades, Europe took cheap pipeline gas and abundant summer rainfall for granted.',
    exampleFr:'Pendant des décennies, l’Europe a tenu pour acquis le gaz bon marché par gazoduc et les pluies estivales abondantes.',
    tip:'Passif très fréquent : « peace can no longer be taken for granted ».' },
  { id:'id3', cat:'idiomes_c2', en:'at the expense of', fr:'au détriment de / aux dépens de', pos:'loc.', level:'Essentiel',
    example:'Short-term corporate profits should not be pursued at the expense of long-term ecological stability.',
    exampleFr:'Les profits à court terme ne devraient pas être recherchés au détriment de la stabilité écologique à long terme.',
    tip:'Toujours « expense » au singulier ! (Jamais "at the expenses of").' },
  { id:'id4', cat:'idiomes_c2', en:'a watershed moment', fr:'un tournant historique / moment charnière', pos:'n.', level:'C2',
    example:'The release of conversational AI models marked a watershed moment for education and knowledge work.',
    exampleFr:'La sortie des modèles d’IA conversationnels a marqué un tournant historique pour l’éducation et les métiers intellectuels.',
    tip:'Plus raffiné et journalistique que « turning point ».' },
  { id:'id5', cat:'idiomes_c2', en:'a wake-up call', fr:'un électrochoc / signal d’alarme salutaire', pos:'n.', level:'C1',
    example:'The semiconductor shortage served as a stark wake-up call regarding Europe’s industrial vulnerability.',
    exampleFr:'La pénurie de semi-conducteurs a servi d’électrochoc brutal quant à la vulnérabilité industrielle européenne.',
    tip:'Souvent renforcé par « a stark / overdue wake-up call ».' },
  { id:'id6', cat:'idiomes_c2', en:'to tread a fine line between', fr:'marcher sur une ligne de crête / chercher un équilibre délicat entre', pos:'loc.', level:'C2',
    example:'Lawmakers must tread a fine line between curbing online hate speech and safeguarding free expression.',
    exampleFr:'Les législateurs doivent chercher un équilibre délicat entre la lutte contre la haine en ligne et la préservation de la liberté d’expression.',
    tip:'Parfait pour formuler un dilemme politique ou éthique.' },
  { id:'id7', cat:'idiomes_c2', en:'to bridge the gap / divide', fr:'combler le fossé / réduire la fracture', pos:'loc.', level:'Essentiel',
    example:'Targeted rural broadband subsidies have begun to bridge the digital divide between cities and villages.',
    exampleFr:'Des subventions ciblées pour la fibre rurale ont commencé à combler la fracture numérique entre villes et villages.',
    tip:'Antonyme : to widen the gap / rift.' },
  { id:'id8', cat:'idiomes_c2', en:'the tip of the iceberg', fr:'la partie émergée de l’iceberg', pos:'n.', level:'C1',
    example:'Reported cyberattacks on universities represent merely the tip of the iceberg, as many breaches go undisclosed.',
    exampleFr:'Les cyberattaques déclarées contre des universités ne représentent que la partie émergée de l’iceberg, nombre de fuites restant tues.',
    tip:'Idéal pour révéler l’ampleur cachée d’un phénomène.' },
  { id:'id9', cat:'idiomes_c2', en:'to open Pandora’s box', fr:'ouvrir la boîte de Pandore', pos:'loc.', level:'C1',
    example:'Deploying lethal autonomous drones risks opening Pandora’s box in international warfare.',
    exampleFr:'Déployer des drones autonomes létaux risque d’ouvrir la boîte de Pandore dans les conflits internationaux.',
    tip:'Notez le cas possessif « Pandora’s box » (pas "the box of Pandora").' },
  { id:'id10', cat:'idiomes_c2', en:'to stand the test of time', fr:'résister à l’épreuve du temps', pos:'loc.', level:'C2',
    example:'Democratic institutions only stand the test of time when citizens perceive them as fair and accountable.',
    exampleFr:'Les institutions démocratiques ne résistent à l’épreuve du temps que lorsque les citoyens les perçoivent comme justes et responsables.',
    tip:'Tournure très élégante en conclusion.' },
  { id:'id11', cat:'idiomes_c2', en:'only scratch the surface', fr:'ne faire qu’effleurer la surface', pos:'loc.', level:'C1',
    example:'Banning smartphones in classrooms only scratches the surface of adolescent anxiety.',
    exampleFr:'Interdire les smartphones en classe ne fait qu’effleurer la surface de l’anxiété adolescente.',
    tip:'Excellent pour critiquer une mesure jugée insuffisante.' },
  { id:'id12', cat:'idiomes_c2', en:'to weather the storm', fr:'traverser la tempête / résister à la crise', pos:'loc.', level:'C2',
    example:'Diversified economies with strong social safety nets are far better equipped to weather economic storms.',
    exampleFr:'Les économies diversifiées dotées de solides filets sociaux sont bien mieux armées pour traverser les tempêtes économiques.',
    tip:'« Social safety net » = filet de sécurité sociale.' }
];

// =========================================================================
// DÉTECTEUR LIVE DE GALLICISMES & PIÈGES CLASSIQUES DE THÈME CPGE (26 RÈGLES)
// =========================================================================
const GALLICISM_RULES = [
  { id:'uncount_info', regex:/\binformations\b/i, label:'Indénombrable : « informations »',
    fix:'Écrire « information » (sans -s) ou « pieces of information ».',
    why:'En anglais, « information » est strictement indénombrable (comme advice, research, evidence, progress, equipment).' },
  { id:'uncount_research', regex:/\bresearches\b/i, label:'Indénombrable : « researches »',
    fix:'Écrire « research » (singulier) ou « studies / research projects ».',
    why:'« Research » est indénombrable en anglais académique moderne.' },
  { id:'uncount_advice', regex:/\badvices\b/i, label:'Indénombrable : « advices »',
    fix:'Écrire « advice » ou « pieces of advice ».',
    why:'« Advice » ne prend jamais la marque du pluriel.' },
  { id:'uncount_equip', regex:/\bequipments\b/i, label:'Indénombrable : « equipments »',
    fix:'Écrire « equipment » ou « pieces of equipment ».',
    why:'« Equipment » est indénombrable.' },
  { id:'uncount_progress', regex:/\b(a\s+progress|many\s+progress(es)?|these\s+progresses|those\s+progresses|(great|big|major|scientific|technological|huge)\s+progresses|make\s+progresses)\b/i, label:'Indénombrable : « progress »',
    fix:'Écrire « progress » (sans « a » ni « -es »), « great progress » ou « a breakthrough ».',
    why:'« Progress » est indénombrable : on dit « make progress », jamais « make a progress ».' },
  { id:'uncount_evidence', regex:/\b(an\s+evidence|evidences)\b/i, label:'Indénombrable : « evidence »',
    fix:'Écrire « evidence » ou « a piece of evidence ».',
    why:'« Evidence » est indénombrable en anglais.' },
  { id:'despite_of', regex:/\bdespite\s+of\b/i, label:'Erreur de préposition : « despite of »',
    fix:'Écrire « despite » (sans of) OU « in spite of ».',
    why:'C’est l’une des erreurs les plus fréquentes et les plus sévèrement sanctionnées en CPGE (-2 pts).' },
  { id:'allow_to', regex:/\b(allow|allows|allowed|allowing|enable|enables|enabled|enabling)\s+to\s+[a-z]+/i, label:'Calque syntaxique : « allow/enable to + V » sans COD',
    fix:'Ajouter un complément (ex: « enable scientists to... ») OU utiliser « make it possible to + V » / « allow + V-ing ».',
    why:'En anglais, « allow » et « enable » exigent un COD avant l’infinitif (allow someone to do something).' },
  { id:'since_duration', regex:/\bsince\s+(a|one|two|three|four|five|six|seven|eight|nine|ten|\d+|several|many|few)\s+(year|years|decade|decades|month|months|week|weeks|day|days|century|centuries)\b/i, label:'Confusion « since » / « for » devant une durée',
    fix:'Utiliser « for » (+ Present Perfect) devant une durée (ex: « for a decade », « for ten years »).',
    why:'« Since » introduit uniquement un point de départ précis (since 2015, since the industrial revolution) ; « for » introduit une durée.' },
  { id:'depend_of', regex:/\bdepend(s|ed|ing)?\s+of\b/i, label:'Préposition fautive : « depend of »',
    fix:'Écrire « depend on » (ou mieux en C2 : « hinge on » / « rely on »).',
    why:'Calque du français « dépendre de ».' },
  { id:'responsible_of', regex:/\bresponsible\s+of\b/i, label:'Préposition fautive : « responsible of »',
    fix:'Écrire « responsible for » (ou « accountable for »).',
    why:'Calque du français « responsable de ».' },
  { id:'consist_to', regex:/\bconsist(s|ed|ing)?\s+to\b/i, label:'Préposition fautive : « consist to »',
    fix:'Écrire « consist in + V-ing » ou « consist of + N ».',
    why:'« Consister à » se traduit par « consist in + V-ing ».' },
  { id:'in_same_time', regex:/\bin\s+the\s+same\s+time\b/i, label:'Calque : « in the same time »',
    fix:'Écrire « at the same time » ou « simultaneously ».',
    why:'La préposition anglaise idiomatique est « at ».' },
  { id:'according_me', regex:/\baccording\s+to\s+me\b/i, label:'Calque : « according to me »',
    fix:'Écrire « in my view », « from my perspective » ou « I contend that ».',
    why:'« According to » ne s’emploie JAMAIS avec « me » ; il sert à citer une source tierce.' },
  { id:'it_exists', regex:/\bit\s+exists?\b/i, label:'Gallicisme : « it exists »',
    fix:'Écrire « there is / there are » ou « there exists ».',
    why:'Calque direct de « il existe ».' },
  { id:'must_to', regex:/\b(must|can|should|could|would|may|might)\s+to\s+[a-z]+/i, label:'Erreur modale : modal + « to »',
    fix:'Supprimer « to » après un auxiliaire de modalité (ex: « must adapt », pas « must to adapt »).',
    why:'Les modaux anglais sont toujours suivis de la base verbale nue (sans « to »).' },
  { id:'far_from_to', regex:/\bfar\s+from\s+to\b/i, label:'Erreur de construction : « far from to »',
    fix:'Écrire « far from + V-ing » (ex: « far from replacing »).',
    why:'Après une préposition (« from »), le verbe se met obligatoirement au gérondif (-ing).' },
  { id:'article_abstract', regex:/\bthe\s+(artificial\s+intelligence|science|society|nature|humanity|nuclear\s+energy|globalization|globalisation|climate\s+change|democracy|technology)\b(?!\s+(of|that|which|in|behind))/i, label:'Article « the » abusif devant un concept générique',
    fix:'Supprimer « the » (article zéro Ø) lorsqu’un nom abstrait ou indénombrable a valeur générale.',
    why:'En anglais, on n’emploie pas « the » devant les concepts abstraits pris dans leur généralité (ex: « Artificial intelligence is transforming... », sauf détermination précise comme « the science of climate »).' },
  { id:'faux_ami_actually', regex:/\bactually\b/i, label:'Vérification faux-ami : « actually »',
    fix:'Vérifiez le sens ! « Actually » signifie « en fait / en réalité ». Pour « actuellement », utilisez « currently / at present ».',
    why:'L’un des pièges classiques de thème les plus fréquents.' },
  { id:'faux_ami_eventually', regex:/\beventually\b/i, label:'Vérification faux-ami : « eventually »',
    fix:'« Eventually » = « finalement / à terme ». Pour « éventuellement », écrivez « possibly / potentially ».',
    why:'Faux-ami classique sanctionné comme contresens en thème.' },
  { id:'prevent_to', regex:/\bprevent(s|ed|ing)?\s+(?!from\b)[a-z\s]{1,20}(?<!ing)(?<!from)\s+to\s+[a-z]+/i, label:'Construction de « prevent » fautive',
    fix:'Écrire « prevent + COD + from + V-ing ».',
    why:'« Empêcher de » = prevent (someone) from doing something.' },
  { id:'contraction_formal', regex:/\b(don't|doesn't|didn't|isn't|aren't|wasn't|weren't|can't|won't|wouldn't|shouldn't|hasn't|haven't|it's|that's|there's)\b/i, label:'Contraction familière dans un thème soutenu',
    fix:'Développer la forme pleine (« do not », « cannot », « it is ») dans un texte académique ou journalistique soutenu.',
    why:'Les jurys CPGE attendent un registre formel sans contractions (sauf dialogue direct).' },
  { id:'people_is', regex:/\bpeople\s+(is|was|has)\b/i, label:'Accord de « people » (toujours pluriel)',
    fix:'Écrire « people are / were / have ».',
    why:'« People » (les gens) est un pluriel lexical en anglais.' },
  { id:'news_are', regex:/\bnews\s+(are|were|have)\b/i, label:'Accord de « news » (toujours singulier)',
    fix:'Écrire « the news is / was / has ».',
    why:'Malgré son -s final, « news » est un nom indénombrable singulier.' },
  { id:'for_purpose_ing', regex:/\bin\s+order\s+for\s+to\b/i, label:'Tournure fautive : « in order for to »',
    fix:'Écrire simplement « in order to + V » ou « to + V ».',
    why:'« Pour + infinitif » se traduit par « to + V » ou « in order to + V ».' },
  { id:'make_a_research', regex:/\b(make|do)\s+a\s+research\b/i, label:'Collocation fautive : « make/do a research »',
    fix:'Écrire « conduct / carry out research » (sans « a »).',
    why:'Double piège : verbe collocationnel (« conduct/carry out ») + indénombrable (« research »).' },
  { id:'at_the_expenses', regex:/\bat\s+the\s+expenses\s+of\b/i, label:'Locution fautive : « at the expenses of »',
    fix:'Écrire « at the expense of » (« expense » toujours au singulier !).',
    why:'Calque du pluriel français « aux dépens de ».' },
  { id:'avoid_to', regex:/\bavoid(s|ed|ing)?\s+to\s+[a-z]+/i, label:'Construction verbale : « avoid to + V »',
    fix:'Écrire « avoid + V-ing » (ex: « avoid repeating »).',
    why:'« Avoid » est obligatoirement suivi du gérondif (-ing), jamais de l’infinitif en « to ».' },
  { id:'suggest_to', regex:/\bsuggest(s|ed|ing)?\s+to\s+[a-z]+/i, label:'Construction verbale : « suggest to + V »',
    fix:'Écrire « suggest + V-ing » ou « suggest that + S + (should) + BV ».',
    why:'« Suggest » n’accepte jamais « to + infinitif ».' },
  { id:'unless_not', regex:/\bunless\s+[a-z\s]{1,28}\s+(do|does|did|is|are|was|were|will|would|can)\s+not\b/i, label:'Double négation : « unless ... not »',
    fix:'Supprimer « not » après « unless » (qui signifie déjà « si ... ne ... pas » !).',
    why:'« Unless » contient déjà la négation : « unless governments act » = « si les gouvernements n’agissent pas ».' },
  { id:'state_of_law', regex:/\bstate\s+of\s+law\b/i, label:'Calque juridique : « state of law »',
    fix:'Écrire « the rule of law ».',
    why:'« L’État de droit » se traduit impérativement par « the rule of law ».' },
  { id:'social_elevator', regex:/\bsocial\s+elevator\b/i, label:'Calque : « social elevator »',
    fix:'Écrire « upward social mobility » ou « the social ladder ».',
    why:'« Ascenseur social » ne se traduit jamais mot à mot en anglais.' }
];

// =========================================================================
// 6 EXERCICES DE THÈME FR → EN (24 PHRASES · ~115 SEGMENTS DÉTAILLÉS)
// =========================================================================
const TRANSLATION_EXERCISES = [
  {
    id: 'theme-ia',
    title: 'IA générative et transformation du travail',
    concours: 'Mines-Ponts',
    difficulty: '★★★',
    topic: 'Sciences & IA',
    estimatedMin: 18,
    grammarSummary: [
      'Article zéro (Ø) devant les concepts abstraits génériques (artificial intelligence, automation).',
      'Present Perfect + « for » pour une durée qui continue dans le présent (« depuis près d’une décennie »).',
      'Structure « far from + V-ing » pour traduire « loin de + infinitif ».',
      'Traduction de « permettre de » : « enable sb to + V » (jamais « allow to » seul) ou « make it possible to ».',
      'Emphase C2 avec inversion négative ou tournure concessive (« yet », « while »).'
    ],
    sentences: [
      {
        id: 'ia-1',
        fr: 'Depuis près d’une décennie, l’intelligence artificielle bouleverse en profondeur des secteurs que l’on croyait autrefois réservés aux humains.',
        hints: ['for nearly a decade', 'to reshape / upend', 'once thought to be'],
        model: 'For nearly a decade, artificial intelligence has been profoundly reshaping sectors that were once thought to be reserved for humans.',
        modelC2: 'For close to a decade, artificial intelligence has been fundamentally upending industries once deemed the exclusive preserve of human minds.',
        checkpoints: [
          { label: '« Depuis près d’une décennie » → For nearly/almost a decade + Present Perfect', pattern: /\b(for\s+(nearly|almost|close\s+to)\s+a\s+decade|over\s+the\s+(past|last)\s+decade)\b/i },
          { label: 'Temps : Present Perfect (has been reshaping / has reshaped)', pattern: /\bhas\s+(been\s+)?[a-z]+(ing|ed|pt|en)\b/i },
          { label: 'Article Ø devant « artificial intelligence »', pattern: /(^|[^a-z])(?!the\s+artificial\s+intelligence)artificial\s+intelligence\b/i },
          { label: '« que l’on croyait » → passif (once thought / believed / considered)', pattern: /\b(once|formerly|previously)\s+(thought|believed|considered|deemed|assumed)\b|\bpeople\s+(once\s+)?(thought|believed)\b/i },
          { label: '« réservés aux humains » → reserved for / exclusive to humans', pattern: /\b(reserved\s+for|exclusive\s+to|the\s+preserve\s+of)\s+(human|humans|human\s+beings|mankind)\b/i }
        ],
        segments: [
          { fr: 'Depuis près d’une décennie', en: 'For nearly a decade', variants: 'For almost a decade / Over the past decade',
            trap: '✗ « Since almost a decade » (-2 pts : confusion for/since) ou ✗ « ten days » (faux-ami décade).',
            rule: '« Depuis + durée » qui se prolonge dans le présent impose « for » + Present Perfect (en BE + V-ing pour souligner un processus en cours).' },
          { fr: 'l’intelligence artificielle', en: 'artificial intelligence', variants: 'AI',
            trap: '✗ « The artificial intelligence » (-1 pt : article « the » abusif).',
            rule: 'Article zéro (Ø) devant un concept abstrait ou une discipline prise dans son sens général.' },
          { fr: 'bouleverse en profondeur', en: 'has been profoundly reshaping', variants: 'has deeply disrupted / has fundamentally upended',
            trap: '✗ Présent simple « disrupts » : calque du présent français avec « depuis » !',
            rule: 'L’adverbe (« profoundly / deeply ») se place idéalement entre l’auxiliaire et le participe présent, jamais entre le verbe et son COD.' },
          { fr: 'des secteurs que l’on croyait autrefois', en: 'sectors that were once thought to be', variants: 'industries once deemed / fields formerly believed to be',
            trap: '✗ « that we believed before » (lourd et imprécis pour « on »).',
            rule: 'Le « on » impersonnel français se rend avec élégance par la voix passive anglaise (ou une participiale réduite « once thought to be »).' },
          { fr: 'réservés aux humains', en: 'reserved for humans', variants: 'the exclusive preserve of humans',
            trap: '✗ « reserved to humans » (mauvaise préposition !).',
            rule: 'En anglais, on dit « reserved FOR someone » (≠ « reserved to »).' }
        ]
      },
      {
        id: 'ia-2',
        fr: 'Loin de supprimer systématiquement l’emploi, l’automatisation permet surtout aux ingénieurs de déléguer les tâches les plus répétitives.',
        hints: ['far from + V-ing', 'enable engineers to', 'mundane / repetitive tasks'],
        model: 'Far from systematically eliminating jobs, automation above all enables engineers to delegate the most repetitive tasks.',
        modelC2: 'Far from wiping out employment across the board, automation primarily empowers engineers to offload the most mundane tasks.',
        checkpoints: [
          { label: '« Loin de supprimer » → Far from + V-ing', pattern: /\bfar\s+from\s+[a-z\s]{0,18}(eliminat|suppress|destroy|wip|cut|eradicat|remov|kill)ing\b/i },
          { label: 'Article Ø devant « automation »', pattern: /(^|[^a-z])(?!the\s+automation)automation\b/i },
          { label: '« permet aux ingénieurs de » → enables/allows engineers to', pattern: /\b(enables|allows|empowers)\s+engineers\s+to\b/i },
          { label: '« déléguer » → delegate / offload', pattern: /\b(delegate|offload|hand\s+over)\b/i },
          { label: '« les tâches les plus répétitives » → the most repetitive / mundane tasks', pattern: /\bthe\s+most\s+(repetitive|mundane|tedious|routine)\s+tasks\b/i }
        ],
        segments: [
          { fr: 'Loin de supprimer systématiquement l’emploi', en: 'Far from systematically eliminating jobs', variants: 'Far from systematically destroying employment / wiping out jobs',
            trap: '✗ « Far from to suppress » (-2 pts : pas d’infinitif après une préposition, et « suppress » = censurer/étouffer, faux-ami !).',
            rule: '« Far from » est suivi du gérondif (V-ing). Pour « supprimer un emploi », utiliser « eliminate / cut / destroy jobs », jamais « suppress ».' },
          { fr: 'l’automatisation permet surtout aux ingénieurs de', en: 'automation above all enables engineers to', variants: 'automation primarily allows engineers to',
            trap: '✗ « permits to engineers to » ou « allows to delegate » (-2 pts).',
            rule: '« Enable / allow » + COD direct (sans « to ») + to + BV. « Above all / primarily » traduit finement « surtout ».' },
          { fr: 'déléguer les tâches les plus répétitives', en: 'delegate the most repetitive tasks', variants: 'offload the most mundane tasks',
            trap: '✗ « the more repetitive » (confusion comparatif/superlatif).',
            rule: 'Superlatif des adjectifs longs (≥ 2 syllabes non terminés en -y) : « the most + adj ».' }
        ]
      },
      {
        id: 'ia-3',
        fr: 'Force est toutefois de constater que la rapidité de ces progrès soulève des inquiétudes légitimes quant à la fiabilité des algorithmes.',
        hints: ['it must be acknowledged that', 'pace of this progress', 'as to / regarding'],
        model: 'However, it must be acknowledged that the pace of this progress raises legitimate concerns regarding the reliability of algorithms.',
        modelC2: 'Yet there is no denying that the sheer pace of these breakthroughs raises legitimate concerns as to algorithmic reliability.',
        checkpoints: [
          { label: '« Force est de constater que » → it must be acknowledged / there is no denying', pattern: /\b(must\s+be\s+(acknowledged|admitted|recognized|recognised)|there\s+is\s+no\s+denying|one\s+cannot\s+(fail\s+to\s+notice|deny)|it\s+is\s+clear|it\s+has\s+to\s+be\s+admitted)\b/i },
          { label: '« ces progrès » → this progress (singulier) OU these advances/breakthroughs', pattern: /\b(this\s+progress|such\s+progress|these\s+(advances|breakthroughs|developments))\b/i },
          { label: '« soulève des inquiétudes » → raises concerns / worries', pattern: /\b(raises|triggers|sparks|gives\s+rise\s+to)\s+(legitimate|valid|genuine)\s+(concerns|worries|fears)\b/i },
          { label: '« quant à » → regarding / as to / as regards / about', pattern: /\b(regarding|as\s+to|as\s+regards|concerning|over|about)\b/i },
          { label: '« la fiabilité » → reliability / trustworthiness', pattern: /\b(reliability|trustworthiness)\b/i }
        ],
        segments: [
          { fr: 'Force est toutefois de constater que', en: 'However, it must be acknowledged that', variants: 'Yet there is no denying that / One must nonetheless admit that',
            trap: '✗ « It is forced to notice that » (calque absurde !).',
            rule: 'Tournure idiomatique incontournable de CPGE : « there is no denying that » ou « it must be acknowledged that ».' },
          { fr: 'la rapidité de ces progrès', en: 'the pace of this progress', variants: 'the sheer speed of these breakthroughs / advances',
            trap: '✗ « these progresses » (-2 pts : « progress » est indénombrable !).',
            rule: 'Deux solutions propres : garder « this progress » au singulier OU basculer sur un nom dénombrable pluriel (« these advances / breakthroughs »).' },
          { fr: 'soulève des inquiétudes légitimes', en: 'raises legitimate concerns', variants: 'sparks legitimate worries / triggers valid concerns',
            trap: '✗ « lifts concerns » ou « rises concerns » (confusion transitif raise / intransitif rise !).',
            rule: '« Raise » est transitif (raise a question / concerns) ; « rise » est intransitif (temperatures rise).' },
          { fr: 'quant à la fiabilité des algorithmes', en: 'regarding the reliability of algorithms', variants: 'as to algorithmic reliability / concerning the trustworthiness of algorithms',
            trap: '✗ « as for the fiability » (barbarisme : « fiabilité » = reliability !).',
            rule: '« Quant à » = regarding / as to / as regards. « Fiable » = reliable ; « fiabilité » = reliability.' }
        ]
      },
      {
        id: 'ia-4',
        fr: 'Il appartient donc aux États d’instaurer des garde-fous transparents sans pour autant étouffer la recherche scientifique.',
        hints: ['it is up to states to', 'regulatory safeguards', 'without stifling'],
        model: 'It is therefore up to governments to establish transparent safeguards without stifling scientific research.',
        modelC2: 'The onus therefore lies on governments to put transparent safeguards in place without thereby stifling scientific inquiry.',
        checkpoints: [
          { label: '« Il appartient aux États de » → It is up to states/governments to / The onus is on', pattern: /\b(it\s+is\s+(therefore\s+)?up\s+to|lies\s+(with|on)|falls\s+(to|on)|belongs\s+to|is\s+the\s+responsibility\s+of)\b/i },
          { label: '« instaurer des garde-fous » → establish / introduce / put in place safeguards', pattern: /\b(establish|introduce|set\s+up|implement|put\s+in\s+place|enact)\s+[a-z\s]{0,18}(safeguards|guardrails|frameworks)\b/i },
          { label: '« sans pour autant étouffer » → without stifling / hindering', pattern: /\bwithout\s+(thereby\s+)?(stifling|curbing|hampering|hindering|choking|suffocating)\b/i },
          { label: '« la recherche scientifique » → scientific research (sans -s ni the)', pattern: /(^|[^a-z])(?!the\s+scientific\s+research)scientific\s+(research|inquiry)\b/i }
        ],
        segments: [
          { fr: 'Il appartient donc aux États de', en: 'It is therefore up to governments to', variants: 'The onus therefore falls on states to / It is incumbent upon states to',
            trap: '✗ « It belongs to states to » (calque lourd pour un devoir politique).',
            rule: '« Il appartient à X de » au sens de responsabilité se traduit par « it is up to X to », « it falls to X to » ou « it is incumbent upon X to ».' },
          { fr: 'instaurer des garde-fous transparents', en: 'establish transparent safeguards', variants: 'put transparent guardrails in place / introduce clear safeguards',
            trap: '✗ « mad-guards » ou « barriers » (imprécis).',
            rule: '« Garde-fou » en éthique/droit = « safeguard » ou « guardrail » (très courant dans la presse sur l’IA).' },
          { fr: 'sans pour autant étouffer la recherche scientifique', en: 'without stifling scientific research', variants: 'without thereby hampering scientific inquiry',
            trap: '✗ « without to stifle the scientific researches » (triple faute : to + V, article the, pluriel researches !).',
            rule: '« Without + V-ing » + verbe idiomatique « stifle » (étouffer l’innovation/la recherche) + « scientific research » indénombrable sans article.' }
        ]
      }
    ]
  },

  {
    id: 'theme-nucleaire',
    title: 'L’énergie nucléaire face à l’urgence climatique',
    concours: 'Centrale-Supélec',
    difficulty: '★★★',
    topic: 'Climat & Énergie',
    estimatedMin: 18,
    grammarSummary: [
      'Opposition concessive : « although / even though » (+ proposition) vs « despite / notwithstanding » (+ GN).',
      'Comparatif de proportionnalité ou restriction : « while », « remain + adj », « cannot afford to ».',
      'Emploi idiomatique de « decarbonise / low-carbon / baseload power / nuclear waste ».',
      'Voix passive anglaise pour traduire les pronominaux français (« se heurte à », « s’explique par »).'
    ],
    sentences: [
      {
        id: 'nu-1',
        fr: 'Bien que le nucléaire suscite encore de vives controverses en Europe, de nombreux scientifiques estiment que nous ne pouvons plus nous en passer.',
        hints: ['although nuclear power', 'fierce controversy', 'can no longer do without it'],
        model: 'Although nuclear power still sparks fierce controversy in Europe, many scientists believe that we can no longer do without it.',
        modelC2: 'While nuclear power continues to arouse fierce controversy across Europe, numerous scientists contend that we can ill afford to dispense with it.',
        checkpoints: [
          { label: '« Bien que » → Although / Though / While (pas « Despite + verbe »)', pattern: /\b(although|though|even\s+though|while)\b/i },
          { label: '« suscite de vives controverses » → sparks / arouses / triggers fierce controversy', pattern: /\b(sparks?|arouses?|triggers?|provokes?|generates?)\s+[a-z\s]{0,16}(controversy|controversies|debate|debates)\b/i },
          { label: '« estiment que » → believe / contend / argue / reckon that', pattern: /\b(believe|contend|argue|consider|estimate|maintain|think)\b/i },
          { label: '« ne pouvons plus nous en passer » → can no longer do without / dispense with it', pattern: /\b(can\s+no\s+longer|cannot\s+afford\s+to|can\s+ill\s+afford\s+to)\s+(do\s+without|dispense\s+with|go\s+without)\b/i }
        ],
        segments: [
          { fr: 'Bien que le nucléaire suscite encore', en: 'Although nuclear power still sparks', variants: 'While nuclear energy continues to arouse',
            trap: '✗ « Despite nuclear power sparks... » (-2 pts : despite ne peut JAMAIS introduire un verbe conjugué !).',
            rule: '« Although / while » + sujet + verbe. « Still » se place avant le verbe lexical (« still sparks »).' },
          { fr: 'de vives controverses en Europe', en: 'fierce controversy in Europe', variants: 'heated debate across Europe',
            trap: '✗ « alive controversies » (contresens sur « vif » !).',
            rule: '« Vif » devant un débat/controverse = « fierce », « heated » ou « intense ».' },
          { fr: 'nous ne pouvons plus nous en passer', en: 'we can no longer do without it', variants: 'we can ill afford to dispense with it',
            trap: '✗ « we cannot pass of it » (barbarisme absolu !).',
            rule: '« Se passer de » = « do without » ou « dispense with » (C2). « Ne... plus » = « no longer » placé entre le modal et le verbe.' }
        ]
      },
      {
        id: 'nu-2',
        fr: 'En effet, contrairement au solaire ou à l’éolien, cette source d’énergie fournit une électricité bas-carbone de manière continue, quelles que soient les conditions météorologiques.',
        hints: ['unlike solar or wind power', 'low-carbon electricity', 'regardless of weather conditions'],
        model: 'Indeed, unlike solar or wind power, this energy source provides low-carbon electricity continuously, regardless of weather conditions.',
        modelC2: 'Indeed, unlike intermittent solar or wind power, it delivers steady, low-carbon baseload electricity irrespective of weather conditions.',
        checkpoints: [
          { label: '« contrairement à » → unlike (sans « to » !)', pattern: /\bunlike\s+(?!to\b)/i },
          { label: '« électricité bas-carbone » → low-carbon electricity / power', pattern: /\blow[-\s]carbon\s+(electricity|power|energy)\b/i },
          { label: '« de manière continue » → continuously / steadily / around the clock', pattern: /\b(continuously|steadily|steady|constantly|around\s+the\s+clock|reliably|uninterrupted)\b/i },
          { label: '« quelles que soient les conditions météorologiques » → regardless of / whatever the weather', pattern: /\b(regardless\s+of|irrespective\s+of|whatever\s+the)\s+[a-z\s]{0,12}weather\b/i }
        ],
        segments: [
          { fr: 'contrairement au solaire ou à l’éolien', en: 'unlike solar or wind power', variants: 'in contrast to solar and wind energy',
            trap: '✗ « contrarily to » (lourd/fautif en anglais courant) ou ✗ « unlike to ».',
            rule: '« Contrairement à » = « unlike » suivi directement du nom (jamais « unlike to »).' },
          { fr: 'fournit une électricité bas-carbone de manière continue', en: 'provides low-carbon electricity continuously', variants: 'delivers steady low-carbon baseload power',
            trap: '✗ « provides a low-carbon electricity » (-1 pt : « electricity » est indénombrable, pas de « a » !).',
            rule: 'Indénombrable sans article indéfini. Le terme technique « baseload electricity » (électricité de base) est très apprécié.' },
          { fr: 'quelles que soient les conditions météorologiques', en: 'regardless of weather conditions', variants: 'whatever the weather conditions (may be) / irrespective of the weather',
            trap: '✗ « whatever are the weather conditions » (ordre des mots fautif !).',
            rule: 'Avec « whatever », le verbe vient en fin de proposition (« whatever the weather conditions may be ») — mais « regardless of + GN » est plus concis et sûr.' }
        ]
      },
      {
        id: 'nu-3',
        fr: 'Pourtant, la construction de nouveaux réacteurs se heurte à des coûts exorbitants ainsi qu’à la question irrésolue des déchets radioactifs.',
        hints: ['to come up against / face', 'skyrocketing / prohibitive costs', 'radioactive waste'],
        model: 'Yet the construction of new reactors comes up against exorbitant costs as well as the unresolved issue of radioactive waste.',
        modelC2: 'Nevertheless, building new reactors runs up against prohibitive costs alongside the lingering question of radioactive waste.',
        checkpoints: [
          { label: '« Pourtant » → Yet / However / Nevertheless', pattern: /\b(yet|however|nevertheless|nonetheless)\b/i },
          { label: '« se heurte à » → comes up against / faces / runs into / is hindered by', pattern: /\b(comes?\s+up\s+against|runs?\s+(up\s+)?against|runs?\s+into|faces?|is\s+(hindered|hampered|confronted)\s+(by|with))\b/i },
          { label: '« coûts exorbitants » → exorbitant / prohibitive / soaring costs', pattern: /\b(exorbitant|prohibitive|skyrocketing|soaring|astronomical|staggering)\s+costs\b/i },
          { label: '« déchets radioactifs » → radioactive / nuclear waste (indénombrable, sans -s)', pattern: /\b(radioactive|nuclear)\s+waste\b(?!s)/i }
        ],
        segments: [
          { fr: 'la construction de nouveaux réacteurs se heurte à', en: 'the construction of new reactors comes up against', variants: 'building new reactors faces / runs up against',
            trap: '✗ « hits itself against » (calque du pronominal français !).',
            rule: 'Les verbes pronominaux français se traduisent par des verbes à particule idiomatiques (« come up against / run into ») ou la voix passive.' },
          { fr: 'des coûts exorbitants', en: 'exorbitant costs', variants: 'prohibitive costs / skyrocketing costs',
            trap: '✗ « exorbitants costs » (-2 pts : l’adjectif anglais est TOUJOURS invariable !).',
            rule: '« Prohibitive costs » est une collocation C2 typique de la presse économique.' },
          { fr: 'la question irrésolue des déchets radioactifs', en: 'the unresolved issue of radioactive waste', variants: 'the lingering question of nuclear waste',
            trap: '✗ « radioactive wastes » (-1 pt : « waste » est indénombrable !).',
            rule: '« Waste » (déchets) ne prend pas de -s dans ce sens général.' }
        ]
      },
      {
        id: 'nu-4',
        fr: 'Plutôt que d’opposer les technologies, mieux vaudrait donc combiner énergies renouvelables, nucléaire et sobriété énergétique.',
        hints: ['rather than pitting ... against each other', 'it would be wiser to', 'energy sufficiency'],
        model: 'Rather than pitting technologies against one another, it would therefore be wiser to combine renewables, nuclear power, and energy sufficiency.',
        modelC2: 'Rather than setting technologies against one another, policymakers would be far wiser to pair renewables with nuclear power and energy sufficiency.',
        checkpoints: [
          { label: '« Plutôt que d’opposer » → Rather than pitting/opposing/setting against', pattern: /\brather\s+than\s+(pitting|opposing|setting|contrasting)\b/i },
          { label: '« mieux vaudrait » → it would be better / wiser to', pattern: /\b(would\s+(therefore\s+|thus\s+)?be\s+(far\s+|much\s+)?(better|wiser)|had\s+better)\b/i },
          { label: '« énergies renouvelables » → renewables / renewable energy', pattern: /\b(renewables|renewable\s+energ(y|ies)|renewable\s+sources)\b/i },
          { label: '« sobriété énergétique » → energy sufficiency / sobriety / conservation', pattern: /\benergy\s+(sufficiency|sobriety|conservation|restraint)\b/i }
        ],
        segments: [
          { fr: 'Plutôt que d’opposer les technologies', en: 'Rather than pitting technologies against one another', variants: 'Instead of opposing technologies',
            trap: '✗ « Rather than to oppose » (après « rather than » en tête de phrase, on emploie V-ing ou BV, pas « to + V »).',
            rule: '« Pit X against Y » = opposer artificiellement X à Y (tournure journalistique brillante).' },
          { fr: 'mieux vaudrait donc combiner', en: 'it would therefore be wiser to combine', variants: 'it would be far better to pair',
            trap: '✗ « better would worth » (calque mot à mot !).',
            rule: '« Mieux vaut / mieux vaudrait » = « it is better / it would be wiser to + V ».' },
          { fr: 'énergies renouvelables, nucléaire et sobriété énergétique', en: 'renewables, nuclear power, and energy sufficiency', variants: 'renewable energy, nuclear power, and energy conservation',
            trap: '✗ « renewable energies » est toléré mais « renewables » ou « renewable energy » (indénombrable) est bien plus idiomatique.',
            rule: 'La virgule d’Oxford avant « and » dans une énumération de 3 éléments renforce la clarté en anglais académique.' }
        ]
      }
    ]
  },

  {
    id: 'theme-democratie',
    title: 'Algorithmes, polarisation et débat démocratique',
    concours: 'X-ENS',
    difficulty: '★★★★',
    topic: 'Société & Démocratie',
    estimatedMin: 20,
    grammarSummary: [
      'Traduction du passé récent ou d’un bilan révolu (Prétérit simple avec date/époque révolue) vs présent.',
      'Emploi de « the more..., the more... » pour « plus... plus... ».',
      'Traduction de « en privilégiant » par le participe présent ou « by prioritizing ».',
      'Inversion négative C2 (« Not only do..., but they also... ») et nom composé.'
    ],
    sentences: [
      {
        id: 'de-1',
        fr: 'À leurs débuts, les réseaux sociaux promettaient de revitaliser la démocratie en donnant la parole aux citoyens ordinaires.',
        hints: ['in their early days', 'to revitalize democracy', 'by giving a voice to'],
        model: 'In their early days, social media promised to revitalize democracy by giving a voice to ordinary citizens.',
        modelC2: 'In their infancy, social media platforms held out the promise of revitalizing democracy by giving ordinary citizens a voice.',
        checkpoints: [
          { label: '« À leurs débuts » → In their early days / In their infancy / Initially', pattern: /\b(in\s+their\s+(early\s+days|infancy|beginnings)|at\s+first|initially|when\s+they\s+first\s+emerged)\b/i },
          { label: '« les réseaux sociaux » → social media (sans « s » ni « the »)', pattern: /\bsocial\s+(media|networks)\b/i },
          { label: 'Prétérit « promettaient » → promised / pledged (pas Present Perfect)', pattern: /\b(promised|pledged|vowed|held\s+out\s+the\s+promise)\b/i },
          { label: '« en donnant la parole à » → by giving a voice to / empowering', pattern: /\bby\s+(giving\s+(a\s+voice\s+to|ordinary\s+citizens\s+a\s+voice)|empowering)\b/i }
        ],
        segments: [
          { fr: 'À leurs débuts', en: 'In their early days', variants: 'In their infancy / Early on',
            trap: '✗ « At their debuts » (faux-ami : « debut » = première apparition scénique/sportive).',
            rule: '« In its/their early days » ou « in its/their infancy » (C2) situe un repère passé révolu → impose le PRÉTÉRIT.' },
          { fr: 'les réseaux sociaux promettaient de revitaliser la démocratie', en: 'social media promised to revitalize democracy', variants: 'social networks pledged to breathe new life into democracy',
            trap: '✗ « the social medias » (-2 pts : « media » est déjà le pluriel latin de medium, jamais de -s !).',
            rule: 'Pas d’article « the » devant « social media » ni « democracy » en sens générique.' },
          { fr: 'en donnant la parole aux citoyens ordinaires', en: 'by giving a voice to ordinary citizens', variants: 'by giving ordinary citizens a voice',
            trap: '✗ « in giving the word » (calque français !).',
            rule: '« En + participe présent » exprimant le moyen = « by + V-ing ». « Donner la parole à » = « give a voice to ».' }
        ]
      },
      {
        id: 'de-2',
        fr: 'Or, plus un contenu suscite l’indignation, plus il a de chances d’être amplifié par des algorithmes conçus pour capter notre attention.',
        hints: ['the more..., the more likely...', 'outrage', 'designed to capture'],
        model: 'Yet the more a piece of content sparks outrage, the more likely it is to be amplified by algorithms designed to capture our attention.',
        modelC2: 'Yet the more outrage a post provokes, the greater its chances of being amplified by algorithms engineered to monopolize our attention.',
        checkpoints: [
          { label: '« Or » → Yet / However / As it turns out', pattern: /\b(yet|however|yet\s+in\s+practice|as\s+it\s+turns\s+out|in\s+reality)\b/i },
          { label: 'Double comparatif : « The more..., the more/greater... »', pattern: /\bthe\s+more\b.+\bthe\s+(more|greater|higher)\b/i },
          { label: '« suscite l’indignation » → sparks / provokes / triggers outrage', pattern: /\b(sparks?|provokes?|triggers?|generates?|stirs?)\s+outrage\b|\boutrage\s+[a-z\s]{0,12}(provokes?|sparks?|triggers?)\b/i },
          { label: '« avoir des chances de » → be likely to / chances of being', pattern: /\b(likely\s+it\s+is\s+to|chances\s+(it\s+has\s+)?of\s+being)\b/i },
          { label: '« conçus pour capter » → designed / engineered to capture / grab', pattern: /\b(designed|engineered|built)\s+to\s+(capture|grab|hold|monopolize|monopolise|keep)\b/i }
        ],
        segments: [
          { fr: 'Or, plus un contenu suscite l’indignation', en: 'Yet the more a piece of content sparks outrage', variants: 'Yet the more outrage a post provokes',
            trap: '✗ « More a content sparks... » (-2 pts : « the » obligatoire devant chaque comparatif, et « content » est indénombrable !).',
            rule: 'Double comparatif de proportionnalité : « The more ..., the more ... ». Attention : « content » au sens de contenu numérique est indénombrable (« a piece of content » ou « a post »).' },
          { fr: 'plus il a de chances d’être amplifié', en: 'the more likely it is to be amplified', variants: 'the greater its chances of being amplified',
            trap: '✗ « the more it has lucks to be amplified » (faux-ami « chance » = probabilité → likely / chances, jamais « luck » !).',
            rule: '« Avoir de fortes chances de » = « be likely to + V ». Notez l’inversion attributive : « the more likely IT IS to... ».' },
          { fr: 'par des algorithmes conçus pour capter notre attention', en: 'by algorithms designed to capture our attention', variants: 'by algorithms engineered to monopolize our attention',
            trap: '✗ « conceived for capturing » (faux-ami « conceive » et préposition « for » pour le but).',
            rule: '« Conçu pour + V » = « designed / engineered to + V ».' }
        ]
      },
      {
        id: 'de-3',
        fr: 'En enfermant chaque utilisateur dans une chambre d’écho, ce modèle économique érode peu à peu la confiance envers les médias traditionnels.',
        hints: ['by locking each user', 'echo chamber', 'gradually erodes trust in'],
        model: 'By locking each user inside an echo chamber, this business model gradually erodes trust in mainstream media.',
        modelC2: 'By trapping users within self-reinforcing echo chambers, this business model steadily corrodes public trust in legacy media.',
        checkpoints: [
          { label: '« En enfermant » → By locking / trapping', pattern: /\bby\s+(locking|trapping|confining|enclosing)\b/i },
          { label: '« chambre d’écho » → echo chamber', pattern: /\becho\s+chambers?\b/i },
          { label: '« modèle économique » → business model', pattern: /\bbusiness\s+model\b/i },
          { label: '« érode la confiance envers » → erodes/undermines trust IN', pattern: /\b(erodes?|undermines?|corrodes?|weakens?)\s+[a-z\s]{0,12}trust\s+in\b/i },
          { label: '« médias traditionnels » → mainstream / traditional / legacy media', pattern: /\b(mainstream|traditional|legacy)\s+media\b/i }
        ],
        segments: [
          { fr: 'En enfermant chaque utilisateur dans une chambre d’écho', en: 'By locking each user inside an echo chamber', variants: 'By trapping users within echo chambers',
            trap: '✗ « Locking each users » (« each » + nom SINGULIER !).',
            rule: '« Each » et « every » sont toujours suivis d’un nom singulier.' },
          { fr: 'ce modèle économique', en: 'this business model', variants: 'this economic model',
            trap: '✗ « economical model » (faux-ami : « economical » = économe / peu coûteux !).',
            rule: 'Pour une entreprise/plateforme, « modèle économique » = « business model ».' },
          { fr: 'érode peu à peu la confiance envers les médias traditionnels', en: 'gradually erodes trust in mainstream media', variants: 'steadily undermines public trust in legacy media',
            trap: '✗ « trust towards » ou « trust to » (mauvaise préposition !).',
            rule: 'En anglais, on dit « trust IN someone/something ». « Mainstream media » ou « legacy media » traduit parfaitement « médias traditionnels ».' }
        ]
      },
      {
        id: 'de-4',
        fr: 'Non seulement la désinformation fragilise les élections, mais elle empêche également les sociétés de débattre sereinement des défis communs.',
        hints: ['Not only does disinformation...', 'undermine elections', 'prevent societies from + V-ing'],
        model: 'Not only does disinformation undermine elections, but it also prevents societies from calmly debating shared challenges.',
        modelC2: 'Not only does disinformation weaken the electoral process, but it also prevents societies from engaging in dispassionate debate over common challenges.',
        checkpoints: [
          { label: 'Inversion obligatoire après « Not only » : Not only DOES disinformation...', pattern: /\bnot\s+only\s+does\s+(disinformation|misinformation)\b/i },
          { label: '« fragilise » → undermines / weakens / threatens', pattern: /\b(undermine|weaken|threaten|jeopardize|jeopardise|destabilize)\b/i },
          { label: '« mais ... également » → but it also', pattern: /\bbut\s+it\s+also\b/i },
          { label: '« empêche ... de débattre » → prevents societies from debating', pattern: /\bprevents?\s+[a-z\s]{1,20}\s+from\s+(calmly\s+)?(debating|discussing|engaging)\b/i }
        ],
        segments: [
          { fr: 'Non seulement la désinformation fragilise les élections', en: 'Not only does disinformation undermine elections', variants: 'Not only does disinformation weaken the electoral process',
            trap: '✗ « Not only disinformation undermines... » (-2 pts : oubli de l’inversion auxiliaire + sujet !).',
            rule: 'Règle reine de niveau C2 : tout adverbe négatif ou restrictif placé en tête de phrase (Not only, Seldom, Never, Little) déclenche l’INVERSION sujet-auxiliaire (« Not only DOES disinformation undermine »).' },
          { fr: 'mais elle empêche également les sociétés de débattre sereinement', en: 'but it also prevents societies from calmly debating', variants: 'but it also keeps societies from holding a calm debate',
            trap: '✗ « prevents societies to debate » (-2 pts : « prevent » exige « from + V-ing » !).',
            rule: '« Prevent + COD + from + V-ing ». « Disinformation » est indénombrable singulier → pronom « it ».' },
          { fr: 'des défis communs', en: 'shared challenges', variants: 'common challenges',
            trap: '✗ « debating of common challenges » (« debate » est transitif direct ou suivi de « over/about »).',
            rule: 'On dit « debate an issue » (transitif direct) ou « debate over/about an issue ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-espace',
    title: 'Exploration spatiale et menace des débris orbitaux',
    concours: 'CCINP',
    difficulty: '★★☆',
    topic: 'Sciences & IA',
    estimatedMin: 15,
    grammarSummary: [
      'Traduction de « il y a + durée » : Prétérit simple + « ago » (JAMAIS de Present Perfect !).',
      'Noms composés anglais (satellite constellations, space debris).',
      'Conditionnel de type 2 (« Si aucune règle n’était adoptée, ... risquerait de »).',
      'Indénombrable « debris » (toujours un -s muet, singulier).'
    ],
    sentences: [
      {
        id: 'es-1',
        fr: 'Il y a encore vingt ans, la conquête spatiale demeurait l’apanage exclusif de quelques grandes agences publiques.',
        hints: ['twenty years ago', 'remained the exclusive preserve of', 'public agencies'],
        model: 'Just twenty years ago, space exploration remained the exclusive preserve of a few major public agencies.',
        modelC2: 'As recently as twenty years ago, the conquest of space remained the exclusive domain of a handful of major state agencies.',
        checkpoints: [
          { label: '« Il y a vingt ans » → twenty years ago (Prétérit obligatoire !)', pattern: /\btwenty\s+years\s+ago\b|\b20\s+years\s+ago\b/i },
          { label: 'Prétérit simple : remained / was (pas « has remained »)', pattern: /\b(remained|was|stayed)\b/i },
          { label: '« l’apanage exclusif » → the exclusive preserve / domain / privilege', pattern: /\bexclusive\s+(preserve|domain|privilege|monopoly|prerogative)\b/i },
          { label: '« quelques grandes agences » → a few / a handful of major agencies', pattern: /\b(a\s+few|a\s+handful\s+of)\s+(major|large|big|leading)\s+(public|state|government)\s+agencies\b/i }
        ],
        segments: [
          { fr: 'Il y a encore vingt ans', en: 'Just twenty years ago', variants: 'As recently as twenty years ago',
            trap: '✗ « Since twenty years » ou ✗ « Twenty years ago, space exploration has remained » (-2 pts : « ago » interdit le Present Perfect !).',
            rule: '« Il y a + durée » = « durée + ago » + PRÉTÉRIT SIMPLE exclusivement.' },
          { fr: 'la conquête spatiale demeurait l’apanage exclusif de', en: 'space exploration remained the exclusive preserve of', variants: 'the conquest of space remained the exclusive domain of',
            trap: '✗ « the space exploration » (article zéro devant nom composé générique).',
            rule: '« Apanage » se traduit très élégamment par « preserve », « domain » ou « prerogative ».' },
          { fr: 'quelques grandes agences publiques', en: 'a few major public agencies', variants: 'a handful of major state agencies',
            trap: '✗ « few agencies » sans « a » (signifie « peu de », sens restrictif négatif !).',
            rule: 'Distinction vitale : « a few » = quelques (positif) ≠ « few » = peu de (négatif).' }
        ]
      },
      {
        id: 'es-2',
        fr: 'Aujourd’hui, le déploiement massif de constellations de satellites privés encombre dangereusement l’orbite terrestre basse.',
        hints: ['massive deployment', 'private satellite constellations', 'dangerously crowds / clutters', 'low Earth orbit'],
        model: 'Today, the massive deployment of private satellite constellations is dangerously crowding low Earth orbit.',
        modelC2: 'Today, the rapid proliferation of private satellite constellations is dangerously cluttering low Earth orbit.',
        checkpoints: [
          { label: '« déploiement massif » → massive deployment / proliferation', pattern: /\b(massive|large[-\s]scale|rapid)\s+(deployment|rollout|proliferation)\b/i },
          { label: 'Nom composé : private satellite constellations (pas « satellites constellations »)', pattern: /\bprivate\s+satellite\s+constellations\b/i },
          { label: '« encombre » → is crowding / cluttering / congesting', pattern: /\b(is\s+)?(crowding|cluttering|congesting|crowds|clutters|congests)\b/i },
          { label: '« orbite terrestre basse » → low Earth orbit', pattern: /\blow\s+earth\s+orbit\b/i }
        ],
        segments: [
          { fr: 'constellations de satellites privés', en: 'private satellite constellations', variants: 'constellations of private satellites',
            trap: '✗ « private satellites constellations » (-1 pt : le nom épithète en anglais reste au SINGULIER !).',
            rule: 'Dans un nom composé (« satellite constellations »), le premier nom joue le rôle d’adjectif et reste invariable.' },
          { fr: 'encombre dangereusement l’orbite terrestre basse', en: 'is dangerously crowding low Earth orbit', variants: 'is dangerously cluttering low Earth orbit',
            trap: '✗ « encumbers » (faux-ami trop littéraire ici) ou ✗ « low terrestrial orbit ».',
            rule: 'Terme scientifique exact : « low Earth orbit » (LEO). Le présent en BE + V-ing exprime une évolution en cours.' }
        ]
      },
      {
        id: 'es-3',
        fr: 'Chaque collision génère des milliers de fragments minuscules capables de détruire des infrastructures vitales pour nos télécommunications.',
        hints: ['each collision', 'thousands of tiny fragments', 'capable of destroying', 'vital to'],
        model: 'Each collision generates thousands of tiny fragments capable of destroying infrastructure vital to our telecommunications.',
        modelC2: 'Every collision spawns thousands of tiny fragments capable of knocking out infrastructure vital to global telecommunications.',
        checkpoints: [
          { label: '« des milliers de » → thousands of (avec -s et of)', pattern: /\bthousands\s+of\b/i },
          { label: '« capables de détruire » → capable of destroying / able to destroy', pattern: /\b(capable\s+of\s+(destroying|wrecking|knocking\s+out)|able\s+to\s+destroy)\b/i },
          { label: '« infrastructures vitales » → vital / critical infrastructure', pattern: /\b(vital|critical|essential)\s+(for|to)\b|\b(vital|critical|essential)\s+infrastructures?\b/i },
          { label: '« télécommunications » → telecommunications', pattern: /\btelecommunications\b/i }
        ],
        segments: [
          { fr: 'des milliers de fragments minuscules', en: 'thousands of tiny fragments', variants: 'thousands of microscopic shards',
            trap: '✗ « thousand of fragments » (quand « thousand » est indéterminé, il prend -s et « of » !).',
            rule: 'Règle des grands nombres : « two thousand satellites » (invariable avec chiffre) vs « thousands of fragments » (pluriel + of).' },
          { fr: 'capables de détruire des infrastructures vitales', en: 'capable of destroying infrastructure vital to', variants: 'able to destroy vital infrastructure for',
            trap: '✗ « capable to destroy » (-1 pt : « capable OF + V-ing » vs « able TO + V » !).',
            rule: 'Retenez le duo : « capable of + V-ing » / « able to + BV ». « Infrastructure » s’emploie le plus souvent au singulier collectif en anglais.' }
        ]
      },
      {
        id: 'es-4',
        fr: 'Si aucune réglementation internationale contraignante n’était adoptée, l’accès même à l’espace risquerait d’être compromis pendant des décennies.',
        hints: ['were no binding ... to be adopted / if no ... were adopted', 'very access to space', 'could be jeopardized for decades'],
        model: 'If no binding international regulation were adopted, our very access to space could be jeopardized for decades.',
        modelC2: 'Were no binding international regulations to be adopted, humanity’s very access to space would risk being compromised for decades.',
        checkpoints: [
          { label: 'Conditionnel irréel (Type 2) : If ... were adopted / Were ... to be adopted', pattern: /\b(if\s+no\s+.{3,45}\s+(were|was)\s+adopted|were\s+no\s+.{3,45}\s+adopted|unless\s+.{3,45}\s+(is|were)\s+adopted)\b/i },
          { label: '« contraignante » → binding', pattern: /\bbinding\b/i },
          { label: '« l’accès même à l’espace » → the very access to space / access to space itself', pattern: /\b(very\s+access\s+to\s+space|access\s+to\s+space\s+itself)\b/i },
          { label: '« risquerait d’être compromis pendant des décennies » → could/would be jeopardized/compromised for decades', pattern: /\b(could|would|might)\s+(risk\s+being\s+|be\s+)?(jeopardized|jeopardised|compromised|endangered|threatened)\s+for\s+decades\b/i }
        ],
        segments: [
          { fr: 'Si aucune réglementation internationale contraignante n’était adoptée', en: 'If no binding international regulation were adopted', variants: 'Were no binding international rules to be adopted (inversion C2)',
            trap: '✗ « If no regulation would be adopted » (-2 pts : JAMAIS de « would » dans la subordonnée en « if » !).',
            rule: 'Conditionnel type 2 (hypothèse irréelle) : « If + Prétérit modal (were) ..., ... would/could + BV ». En C2, l’inversion « Were + S + to + V » remplace « If ».' },
          { fr: 'l’accès même à l’espace', en: 'our very access to space', variants: 'access to space itself',
            trap: '✗ « the same access to space » (contresens ! « même » d’emphase = « the very + N »).',
            rule: '« The very + nom » traduit « le [nom] même » (ex: the very notion, the very survival).' },
          { fr: 'risquerait d’être compromis pendant des décennies', en: 'could be jeopardized for decades', variants: 'would risk being compromised for decades',
            trap: '✗ « during decades » (-1 pt : « for » + durée numérique/évaluée, « during » + événement nommé).',
            rule: '« Pendant + durée chiffrée ou vague (decades, years) » = « for » (≠ « during » qui précède un événement : during the war).' }
        ]
      }
    ]
  },

  {
    id: 'theme-bioethique',
    title: 'Édition génomique : espoir médical et vertige éthique',
    concours: 'BCPST / X-ENS',
    difficulty: '★★★★',
    topic: 'Santé & Bioéthique',
    estimatedMin: 20,
    grammarSummary: [
      'Traduction de « permettre de guérir » et « maladies jusqu’ici incurables ».',
      'Emploi de « whereas / while » pour l’opposition conceptuelle.',
      'Expression de la crainte (« fear that ... may/might ») et de la pente glissante (« slippery slope »).',
      'Nuance « où tracer la frontière entre » (« where to draw the line between »).'
    ],
    sentences: [
      {
        id: 'bi-t1',
        fr: 'Grâce aux ciseaux moléculaires CRISPR, les médecins parviennent désormais à corriger des mutations responsables de maladies jusqu’ici incurables.',
        hints: ['thanks to', 'now manage to / are now able to', 'hitherto / previously incurable'],
        model: 'Thanks to CRISPR molecular scissors, doctors now manage to correct mutations responsible for previously incurable diseases.',
        modelC2: 'Armed with CRISPR molecular scissors, clinicians are now able to rectify genetic mutations behind hitherto incurable diseases.',
        checkpoints: [
          { label: '« Grâce à » → Thanks to / Owing to', pattern: /\b(thanks\s+to|owing\s+to|armed\s+with|using)\b/i },
          { label: '« parviennent à » → manage to / succeed in / are able to', pattern: /\b(manage\s+to|succeed\s+in|are\s+(now\s+)?able\s+to)\b/i },
          { label: '« responsables de » → responsible for (jamais « of » !)', pattern: /\b(responsible\s+for|behind|causing|that\s+cause)\b/i },
          { label: '« jusqu’ici incurables » → previously / hitherto / once incurable', pattern: /\b(previously|hitherto|formerly|until\s+now|once)\s+incurable\b/i }
        ],
        segments: [
          { fr: 'les médecins parviennent désormais à corriger', en: 'doctors now manage to correct', variants: 'clinicians are now able to rectify / succeed in correcting',
            trap: '✗ « arrive to correct » (calque français ! « Parvenir à » = manage to / succeed in + V-ing).',
            rule: '« Manage to + BV » implique qu’un obstacle difficile a été surmonté.' },
          { fr: 'responsables de maladies jusqu’ici incurables', en: 'responsible for previously incurable diseases', variants: 'behind hitherto incurable diseases',
            trap: '✗ « responsible of » (-2 pts) et ✗ « incurables diseases » (adjectif invariable).',
            rule: '« Hitherto » (C2) signifie exactement « jusqu’ici / jusqu’alors » et impressionne dans les copies de concours.' }
        ]
      },
      {
        id: 'bi-t2',
        fr: 'Cependant, ces thérapies novatrices coûtent plusieurs millions de dollars par patient, ce qui risque d’aggraver les inégalités d’accès aux soins.',
        hints: ['groundbreaking therapies', 'several million dollars', 'which risks exacerbating', 'healthcare disparities'],
        model: 'However, these innovative therapies cost several million dollars per patient, which risks exacerbating healthcare disparities.',
        modelC2: 'Yet these groundbreaking therapies carry a multi-million-dollar price tag per patient, thereby threatening to widen healthcare disparities.',
        checkpoints: [
          { label: '« plusieurs millions » → several million (sans -s après un quantifieur précis/several !)', pattern: /\b(several\s+|a\s+few\s+|many\s+|multi[-\s])million\b/i },
          { label: '« ce qui risque de » → , which risks / threatens to / thereby threatening', pattern: /(,\s*which\s+(risks?|threatens?|could|may)|thereby\s+(risking|threatening))/i },
          { label: '« aggraver » → exacerbating / worsening / widening', pattern: /\b(exacerbat|worsen|widen|deepen|aggravat)(e|ing)\b/i },
          { label: '« inégalités d’accès aux soins » → healthcare disparities / unequal access to healthcare', pattern: /\b(healthcare\s+(disparities|inequalities)|unequal\s+access\s+to\s+(healthcare|health\s+care|care))\b/i }
        ],
        segments: [
          { fr: 'coûtent plusieurs millions de dollars par patient', en: 'cost several million dollars per patient', variants: 'carry a multi-million-dollar price tag per patient',
            trap: '✗ « several millions of dollars » (-1 pt : « several million » reste invariable, sans « of » !).',
            rule: 'Comme avec un nombre précis (« two million »), « several » et « a few » laissent « million » invariable sans « of ».' },
          { fr: 'ce qui risque d’aggraver les inégalités d’accès aux soins', en: ', which risks exacerbating healthcare disparities', variants: ', thereby threatening to widen unequal access to healthcare',
            trap: '✗ « what risks to exacerbate » (-2 pts : « ce qui » reprenant toute une proposition = « , which » jamais « what », et « risk + V-ing » jamais « risk to + V » !).',
            rule: 'Double règle d’or : pronom relatif de phrase = « , which » + verbe « risk » toujours suivi du gérondif (« risk + V-ing »).' }
        ]
      },
      {
        id: 'bi-t3',
        fr: 'Par ailleurs, nombreux sont les bioéthiciens qui redoutent que la modification d’embryons ne nous entraîne sur une pente glissante vers l’eugénisme.',
        hints: ['many bioethicists fear that', 'embryo editing', 'slippery slope toward eugenics'],
        model: 'Furthermore, many bioethicists fear that modifying embryos might lead us down a slippery slope toward eugenics.',
        modelC2: 'Moreover, many bioethicists worry that germline editing could set humanity on a slippery slope toward eugenics.',
        checkpoints: [
          { label: '« Par ailleurs » → Furthermore / Moreover / Besides', pattern: /\b(furthermore|moreover|besides|in\s+addition)\b/i },
          { label: '« redoutent que ... ne » → fear/worry that (sans négation « not » !)', pattern: /\b(fear|worry|dread)\s+that\b/i },
          { label: '« pente glissante » → slippery slope', pattern: /\bslippery\s+slope\b/i },
          { label: '« eugénisme » → eugenics', pattern: /\beugenics\b/i }
        ],
        segments: [
          { fr: 'redoutent que la modification d’embryons ne nous entraîne', en: 'fear that modifying embryos might lead us', variants: 'worry that embryo editing could set us',
            trap: '✗ « fear that embryo editing does NOT lead us » (-3 pts : contresens total dû au « ne » explétif français !).',
            rule: 'Le « ne » explétif après « craindre/redouter que » n’a AUCUNE valeur négative : ne jamais mettre « not » en anglais ! Utiliser « may / might / could ».' },
          { fr: 'sur une pente glissante vers l’eugénisme', en: 'down a slippery slope toward eugenics', variants: 'on a slippery slope towards eugenics',
            trap: '✗ « sliding slope » ou ✗ « eugenism » (barbarisme : on dit « eugenics » !).',
            rule: 'Expression idiomatique figée : « down / on a slippery slope toward(s) + N ». « Eugenics » prend un -s mais reste singulier.' }
        ]
      },
      {
        id: 'bi-t4',
        fr: 'Toute la difficulté consiste donc à savoir où tracer la frontière entre médecine thérapeutique et augmentation humaine.',
        hints: ['the whole challenge consists in / lies in', 'where to draw the line between', 'human enhancement'],
        model: 'The whole challenge therefore lies in knowing where to draw the line between therapeutic medicine and human enhancement.',
        modelC2: 'The crux of the dilemma therefore lies in deciding where to draw the line between healing disease and pursuing human enhancement.',
        checkpoints: [
          { label: '« consiste à » → lies in / consists in + V-ing (pas « consists to »)', pattern: /\b(lies\s+in|consists\s+in|is\s+to\s+know|is\s+knowing)\b/i },
          { label: '« où tracer la frontière » → where to draw the line', pattern: /\bwhere\s+to\s+draw\s+the\s+line\b/i },
          { label: '« médecine thérapeutique » → therapeutic medicine', pattern: /\btherapeutic\s+medicine\b|\bhealing\b/i },
          { label: '« augmentation humaine » → human enhancement', pattern: /\bhuman\s+enhancement\b/i }
        ],
        segments: [
          { fr: 'Toute la difficulté consiste donc à savoir', en: 'The whole challenge therefore lies in knowing', variants: 'The crux of the dilemma consists in deciding',
            trap: '✗ « consists to know » (-2 pts : « consist IN + V-ing »).',
            rule: '« Lies in + V-ing » ou « consists in + V-ing » traduit avec élégance « consiste à ».' },
          { fr: 'où tracer la frontière entre médecine thérapeutique et augmentation humaine', en: 'where to draw the line between therapeutic medicine and human enhancement', variants: 'where the boundary lies between therapy and human enhancement',
            trap: '✗ « trace the border » et ✗ « human augmentation ».',
            rule: '« Draw the line between A and B » est l’expression idiomatique reine en éthique. « Augmentation humaine » = « human enhancement ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-industrie',
    title: 'Mondialisation, crises et souveraineté industrielle',
    concours: 'Mines-Ponts',
    difficulty: '★★★',
    topic: 'Économie & Travail',
    estimatedMin: 18,
    grammarSummary: [
      'Traduction de « à la suite de » (« in the wake of ») et du bilan récent (Present Perfect).',
      'Éviter le faux-ami « sensible » (→ sensitive / vulnerable) et « actuellement » (→ currently).',
      'Traduction de « il ne suffit plus de » (« it is no longer enough to »).',
      'Emploi de « at the expense of » (« au détriment de ») et « sovereignty ».'
    ],
    sentences: [
      {
        id: 'in-1',
        fr: 'À la suite de la pandémie et des tensions géopolitiques récentes, les économies occidentales ont pris conscience de leur dépendance excessive envers l’Asie.',
        hints: ['in the wake of', 'have woken up to / realized', 'over-reliance on Asia'],
        model: 'In the wake of the pandemic and recent geopolitical tensions, Western economies have realized their excessive dependence on Asia.',
        modelC2: 'In the wake of the pandemic and mounting geopolitical tensions, Western economies have woken up to their over-reliance on Asian supply chains.',
        checkpoints: [
          { label: '« À la suite de » → In the wake of / Following', pattern: /\b(in\s+the\s+wake\s+of|following|in\s+the\s+aftermath\s+of)\b/i },
          { label: '« ont pris conscience de » → have realized / become aware of / woken up to', pattern: /\b(have\s+)?(realized|realised|become\s+aware\s+of|woken\s+up\s+to|awakened\s+to)\b/i },
          { label: '« dépendance envers » → dependence / reliance ON (pas « to/towards »)', pattern: /\b(dependence|over[-\s]?reliance|reliance)\s+on\b/i },
          { label: '« économies occidentales » → Western economies', pattern: /\bwestern\s+economies\b/i }
        ],
        segments: [
          { fr: 'À la suite de la pandémie et des tensions géopolitiques récentes', en: 'In the wake of the pandemic and recent geopolitical tensions', variants: 'In the aftermath of the pandemic...',
            trap: '✗ « At the following of » (calque).',
            rule: '« In the wake of » (dans le sillage de) est très journalistique et idiomatique.' },
          { fr: 'ont pris conscience de leur dépendance excessive envers l’Asie', en: 'have realized their excessive dependence on Asia', variants: 'have woken up to their over-reliance on Asia',
            trap: '✗ « took conscience of their dependence towards Asia » (double gallicisme : « conscience » = conscience morale ; préposition = ON !).',
            rule: '« Prendre conscience de » = « realize / become aware of / wake up to ». « Dépendance envers » = « dependence / reliance ON ».' }
        ]
      },
      {
        id: 'in-2',
        fr: 'Pendant trente ans, la recherche permanente du coût le plus bas a encouragé la délocalisation de secteurs aussi stratégiques que les semi-conducteurs.',
        hints: ['for thirty years', 'relentless pursuit of the lowest cost', 'offshoring / outsourcing', 'as strategic as'],
        model: 'For thirty years, the relentless pursuit of the lowest cost encouraged the offshoring of sectors as strategic as semiconductors.',
        modelC2: 'For three decades, the relentless quest for rock-bottom costs spurred the offshoring of industries as strategic as semiconductors.',
        checkpoints: [
          { label: '« Pendant trente ans » → For thirty years / For three decades', pattern: /\bfor\s+(thirty|30)\s+years\b|\bfor\s+three\s+decades\b/i },
          { label: '« la recherche du coût le plus bas » → the pursuit/quest for the lowest cost', pattern: /\b(pursuit|quest|search|drive)\s+(of|for)\s+the\s+(lowest|rock[-\s]bottom)\s+costs?\b/i },
          { label: '« délocalisation » → offshoring / outsourcing / relocation', pattern: /\b(offshoring|outsourcing|relocation)\b/i },
          { label: '« aussi stratégiques que » → as strategic as', pattern: /\bas\s+strategic\s+as\b/i }
        ],
        segments: [
          { fr: 'Pendant trente ans, ... a encouragé', en: 'For thirty years, ... encouraged', variants: 'For three decades, ... spurred',
            trap: '✗ « During thirty years » (-1 pt : durée chiffrée → « for »).',
            rule: 'Si la période de 30 ans est considérée comme close (« aujourd’hui on relocalise »), le Prétérit simple (« encouraged ») est parfait ; le Present Perfect est aussi accepté si on juge la dynamique encore active.' },
          { fr: 'la délocalisation de secteurs aussi stratégiques que les semi-conducteurs', en: 'the offshoring of sectors as strategic as semiconductors', variants: 'the relocation of industries as vital as microchips',
            trap: '✗ « delocalization » (calque français ! Utilisez « offshoring » ou « outsourcing »).',
            rule: '« Aussi + adj + que » = « as + adj + as » (en phrase affirmative).' }
        ]
      },
      {
        id: 'in-3',
        fr: 'Désormais, les gouvernements multiplient les subventions afin de relocaliser des usines, quitte à raviver les craintes d’un retour du protectionnisme.',
        hints: ['are stepping up subsidies', 'to reshore factories', 'even at the risk of rekindling'],
        model: 'Nowadays, governments are stepping up subsidies in order to reshore factories, even at the risk of rekindling fears of a return to protectionism.',
        modelC2: 'Governments are now rolling out massive subsidies to reshore manufacturing, even at the risk of reviving fears of protectionism.',
        checkpoints: [
          { label: '« multiplient les subventions » → are stepping up / multiplying / rolling out subsidies', pattern: /\b(stepping\s+up|multiplying|increasing|rolling\s+out|handing\s+out|boosting)\s+[a-z\s]{0,12}subsidies\b/i },
          { label: '« relocaliser » → reshore / bring back / relocate', pattern: /\b(reshore|bring\s+back|relocate)\b/i },
          { label: '« quitte à » → even at the risk of + V-ing / even if it means + V-ing', pattern: /\b(even\s+at\s+the\s+risk\s+of|even\s+if\s+it\s+means|at\s+the\s+risk\s+of)\b/i },
          { label: '« protectionnisme » → protectionism (sans « the »)', pattern: /(^|[^a-z])(?!the\s+protectionism)protectionism\b/i }
        ],
        segments: [
          { fr: 'multiplient les subventions afin de relocaliser des usines', en: 'are stepping up subsidies in order to reshore factories', variants: 'are ramping up subsidies to bring manufacturing back',
            trap: '✗ « subventions » (faux-ami français ! Le mot anglais est « subsidies »).',
            rule: '« Une subvention » = « a subsidy » (pluriel : « subsidies »). « Relocaliser » = « to reshore ».' },
          { fr: 'quitte à raviver les craintes d’un retour du protectionnisme', en: 'even at the risk of rekindling fears of a return to protectionism', variants: 'even if it means reviving fears of renewed protectionism',
            trap: '✗ « quit to revive » (calque mot à mot !).',
            rule: '« Quitte à + inf » = « even at the risk of + V-ing » ou « even if it means + V-ing ».' }
        ]
      },
      {
        id: 'in-4',
        fr: 'Toutefois, reconquérir notre souveraineté industrielle exigera bien davantage que des aides financières : il faudra aussi former massivement des ingénieurs.',
        hints: ['regaining industrial sovereignty', 'far more than financial aid', 'we will also need to train'],
        model: 'However, regaining our industrial sovereignty will require far more than financial aid: we will also need to train engineers on a massive scale.',
        modelC2: 'Yet reclaiming industrial sovereignty will demand far more than public subsidies: it will also hinge on training a new generation of engineers at scale.',
        checkpoints: [
          { label: '« souveraineté industrielle » → industrial sovereignty', pattern: /\bindustrial\s+sovereignty\b/i },
          { label: '« exigera bien davantage que » → will require/demand far more than', pattern: /\bwill\s+(require|demand|take)\s+(far|much)\s+more\s+than\b/i },
          { label: '« aides financières » → financial aid / support / subsidies (sans « aids » !)', pattern: /\b(financial\s+(aid|support|backing)|subsidies)\b(?!s)/i },
          { label: '« former des ingénieurs » → train engineers (pas « form » !)', pattern: /\btrain(ing)?\s+[a-z\s]{0,18}engineers\b/i }
        ],
        segments: [
          { fr: 'reconquérir notre souveraineté industrielle exigera bien davantage que', en: 'regaining our industrial sovereignty will require far more than', variants: 'reclaiming industrial sovereignty will demand much more than',
            trap: '✗ « reconquer our industrial sovereignity » (orthographe fautive : « sovereignty » !).',
            rule: 'Un verbe sujet français à l’infinitif (« reconquérir ») se traduit par le GÉRONDIF (« regaining / reclaiming »).' },
          { fr: 'des aides financières : il faudra aussi former massivement des ingénieurs', en: 'financial aid: we will also need to train engineers on a massive scale', variants: 'public subsidies: it will also require training engineers at scale',
            trap: '✗ « financial aids » (attention : « AIDS » = SIDA ! « aid » est indénombrable) et ✗ « form engineers » (faux-ami : « former » = train / educate !).',
            rule: 'Deux pièges majeurs évités : « financial aid » (jamais de -s) et « to train engineers ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-villes',
    title: 'Transition urbaine, logement et mobilité durable',
    concours: 'CCINP / Centrale',
    difficulty: '★★☆',
    topic: 'Climat & Énergie',
    estimatedMin: 16,
    grammarSummary: [
      'Traduction de « de plus en plus de » (« increasingly » / « more and more »).',
      'Constructions « seek to / strive to » et « curb / slash ».',
      'Nuance « alors que » d’opposition (« whereas / while ») vs simultanéité.',
      'Éviter « actual » pour « actuel » et maîtriser « affordable housing ».'
    ],
    sentences: [
      {
        id: 'vi-1',
        fr: 'Face au réchauffement climatique, de plus en plus de métropoles cherchent à réduire la place de la voiture individuelle dans leurs centres-villes.',
        hints: ['faced with global warming', 'more and more major cities', 'seek to curb the role of private cars'],
        model: 'Faced with global warming, more and more major cities are seeking to reduce the presence of private cars in their city centres.',
        modelC2: 'Confronted with climate change, a growing number of major cities are striving to curb reliance on private cars in their downtown cores.',
        checkpoints: [
          { label: '« Face au réchauffement climatique » → Faced with / Confronted with global warming / climate change', pattern: /\b(faced\s+with|confronted\s+with|in\s+the\s+face\s+of)\s+(global\s+warming|climate\s+change)\b/i },
          { label: '« de plus en plus de » → more and more / a growing number of / increasingly', pattern: /\b(more\s+and\s+more|a\s+growing\s+number\s+of|an\s+increasing\s+number\s+of)\b/i },
          { label: '« cherchent à réduire » → seek/strive/aim to reduce/curb', pattern: /\b(are\s+)?(seeking|striving|trying|aiming|seek|strive|try|aim)\s+to\s+(reduce|curb|limit|cut|scale\s+back)\b/i },
          { label: '« voiture individuelle » → private cars', pattern: /\bprivate\s+cars?\b/i }
        ],
        segments: [
          { fr: 'Face au réchauffement climatique', en: 'Faced with global warming', variants: 'In the face of climate change / Confronted with global warming',
            trap: '✗ « Facing to global warming » (pas de « to » après « facing » : « facing global warming » ou « faced with »).',
            rule: 'Deux constructions justes : « Faced with + N » OU « Facing + N » (sans préposition).' },
          { fr: 'réduire la place de la voiture individuelle', en: 'reduce the presence of private cars', variants: 'curb reliance on private cars',
            trap: '✗ « the individual car » (calque français ! En anglais : « private cars »).',
            rule: 'Le pluriel générique « private cars » est bien plus naturel que le singulier « the private car ».' }
        ]
      },
      {
        id: 'vi-2',
        fr: 'Si ces mesures améliorent incontestablement la qualité de l’air, elles suscitent parfois la colère des habitants contraints de parcourir de longues distances.',
        hints: ['while these measures undeniably improve', 'air quality', 'forced to commute long distances'],
        model: 'While these measures undeniably improve air quality, they sometimes spark anger among residents forced to commute long distances.',
        modelC2: 'Although such policies unquestionably improve air quality, they occasionally provoke backlash from commuters forced to travel long distances.',
        checkpoints: [
          { label: '« Si » concessif → While / Although (pas « If » ici !)', pattern: /\b(while|although|though|whereas)\b/i },
          { label: '« qualité de l’air » → air quality (sans « the »)', pattern: /\bair\s+quality\b/i },
          { label: '« suscitent la colère » → spark anger / provoke backlash', pattern: /\b(spark|provoke|trigger|fuel|arouse)\s+(the\s+)?(anger|backlash|resentment|ire)\b/i },
          { label: '« contraints de parcourir » → forced / compelled to commute / travel', pattern: /\b(forced|compelled|obliged)\s+to\s+(commute|travel|drive)\b/i }
        ],
        segments: [
          { fr: 'Si ces mesures améliorent incontestablement la qualité de l’air', en: 'While these measures undeniably improve air quality', variants: 'Although such policies unquestionably improve air quality',
            trap: '✗ « If these measures improve... » (-1 pt : ici « si » exprime la CONCESSION = « bien que », pas une hypothèse !).',
            rule: 'Piège classique de version/thème : le « si » concessif en tête de phrase se traduit toujours par « While » ou « Although ».' },
          { fr: 'des habitants contraints de parcourir de longues distances', en: 'residents forced to commute long distances', variants: 'commuters compelled to travel long distances',
            trap: '✗ « inhabitants constrained to run long distances ».',
            rule: '« Commute » traduit précisément les trajets quotidiens domicile-travail.' }
        ]
      },
      {
        id: 'vi-3',
        fr: 'En effet, la flambée des loyers dans les quartiers centraux repousse de fait les ménages modestes vers des banlieues mal desservies.',
        hints: ['soaring rents', 'pushes low-income households', 'poorly connected / underserved suburbs'],
        model: 'Indeed, soaring rents in central neighbourhoods effectively push low-income households toward poorly served suburbs.',
        modelC2: 'Indeed, skyrocketing rents in downtown districts effectively price low-income households out into poorly connected suburbs.',
        checkpoints: [
          { label: '« la flambée des loyers » → soaring / skyrocketing rents', pattern: /\b(soaring|skyrocketing|surging|spiralling|spiraling)\s+rents\b/i },
          { label: '« ménages modestes » → low-income / modest-income households', pattern: /\b(low[-\s]income|modest[-\s]income|working[-\s]class)\s+(households|families)\b/i },
          { label: '« banlieues mal desservies » → poorly served / poorly connected / underserved suburbs', pattern: /\b(poorly\s+(served|connected)|underserved)\s+(suburbs|outskirts)\b/i }
        ],
        segments: [
          { fr: 'la flambée des loyers', en: 'soaring rents', variants: 'skyrocketing rents / surging housing costs',
            trap: '✗ « the blaze of rents » (calque imagé incorrect).',
            rule: '« Flambée des prix/loyers » = « soaring / skyrocketing + pluriel ».' },
          { fr: 'repousse de fait les ménages modestes vers des banlieues mal desservies', en: 'effectively push low-income households toward poorly served suburbs', variants: 'effectively price low-income households out into poorly connected suburbs',
            trap: '✗ « modest households » (ambigu) et ✗ « badly deserved suburbs » (faux-ami catastrophique : « deserve » = mériter !).',
            rule: '« Mal desservi » (transports) = « poorly connected / poorly served / underserved ». « Price someone out » = chasser quelqu’un par les prix (C2!).' }
        ]
      },
      {
        id: 'vi-4',
        fr: 'Une transition écologique réellement juste suppose donc d’investir simultanément dans les transports en commun et dans le logement abordable.',
        hints: ['a truly fair green transition', 'requires investing simultaneously in', 'public transit / transport', 'affordable housing'],
        model: 'A truly fair green transition therefore requires investing simultaneously in public transport and affordable housing.',
        modelC2: 'A genuinely equitable green transition thus entails simultaneous investment in public transit and affordable housing.',
        checkpoints: [
          { label: '« transition écologique juste » → fair/equitable/just green/ecological transition', pattern: /\b(fair|equitable|just)\s+(green|ecological|environmental)\s+transition\b/i },
          { label: '« suppose d’investir » → requires investing / entails investing / simultaneous investment', pattern: /\b(requires|entails|demands|involves|means)\s+(investing|simultaneous\s+investment)\b/i },
          { label: '« transports en commun » → public transport / public transit', pattern: /\bpublic\s+(transport|transportation|transit)\b/i },
          { label: '« logement abordable » → affordable housing', pattern: /\baffordable\s+housing\b/i }
        ],
        segments: [
          { fr: 'suppose donc d’investir simultanément', en: 'therefore requires investing simultaneously', variants: 'thus entails simultaneous investment',
            trap: '✗ « supposes to invest » (faux-ami : « suppose » = supposer/présumer, pas « impliquer/exiger » !).',
            rule: '« Supposer » au sens de « nécessiter comme condition » = « require + V-ing » ou « entail + N/V-ing ».' },
          { fr: 'dans les transports en commun et dans le logement abordable', en: 'in public transport and affordable housing', variants: 'in public transit and affordable housing',
            trap: '✗ « common transports » (calque français !).',
            rule: '« Public transport » (UK) ou « public transit » (US) + « affordable housing » (indénombrable, pas de -s).' }
        ]
      }
    ]
  },

  {
    id: 'theme-cyber',
    title: 'Cybersécurité, données personnelles et surveillance de masse',
    concours: 'Mines-Ponts',
    difficulty: '★★★',
    topic: 'Sciences & IA',
    estimatedMin: 18,
    grammarSummary: [
      'Indénombrables numériques : « personal data » (souvent accordé au singulier/pluriel sans « a »), « privacy » (jamais de -s).',
      'Locution « at the expense of » (« au détriment de », toujours « expense » au singulier).',
      'Construction « to be willing to + V » (« être prêt à ») et « without + V-ing ».',
      'Traduction de « il suffit de » (« all it takes is / a single ... suffices to »).'
    ],
    sentences: [
      {
        id: 'cy-1',
        fr: 'Chaque jour, des milliards de citoyens acceptent sans même les lire des conditions d’utilisation qui autorisent la collecte massive de leurs données personnelles.',
        hints: ['without even reading them', 'terms of service', 'massive collection / harvesting of personal data'],
        model: 'Every day, billions of citizens accept terms of service without even reading them, authorizing the massive collection of their personal data.',
        modelC2: 'Every single day, billions of users click through terms of service without even glancing at them, sanctioning the wholesale harvesting of their personal data.',
        checkpoints: [
          { label: '« des milliards de » → billions of (pluriel + of)', pattern: /\bbillions\s+of\b/i },
          { label: '« sans même les lire » → without even reading/glancing at them', pattern: /\bwithout\s+even\s+(reading|glancing\s+at)\b/i },
          { label: '« conditions d’utilisation » → terms of service / terms of use', pattern: /\bterms\s+of\s+(service|use)\b/i },
          { label: '« données personnelles » → personal data', pattern: /\bpersonal\s+data\b/i }
        ],
        segments: [
          { fr: 'des milliards de citoyens acceptent sans même les lire', en: 'billions of citizens accept ... without even reading them', variants: 'billions of users agree to ... without even glancing at them',
            trap: '✗ « billion of citizens » (oubli du -s) ou ✗ « without even to read » (-2 pts : V-ing obligatoire après « without » !).',
            rule: '« Billions of » (nombre indéterminé → -s + of). En anglais, le complément d’objet direct (« terms of service ») reste collé au verbe « accept », avant le circonstant « without even reading them ».' },
          { fr: 'des conditions d’utilisation qui autorisent la collecte massive', en: 'terms of service ... authorizing the massive collection', variants: 'terms of use that permit the wholesale harvesting',
            trap: '✗ « conditions of utilization » (calque français !).',
            rule: 'Terme idiomatique consacré : « terms of service » ou « terms of use ».' }
        ]
      },
      {
        id: 'cy-2',
        fr: 'Or, il suffit d’une seule fuite de données dans un hôpital ou une banque pour exposer des millions d’individus au chantage et à l’usurpation d’identité.',
        hints: ['a single data breach suffices to / all it takes is', 'blackmail / extortion', 'identity theft'],
        model: 'Yet a single data breach at a hospital or a bank is enough to expose millions of individuals to blackmail and identity theft.',
        modelC2: 'Yet all it takes is a single data breach at a hospital or bank to expose millions of people to extortion and identity theft.',
        checkpoints: [
          { label: '« il suffit d’une seule » → a single ... is enough / suffices / all it takes is', pattern: /\b(a\s+single\s+.{3,35}\s+(is\s+enough|suffices)|all\s+it\s+takes\s+is\s+a\s+single)\b/i },
          { label: '« fuite de données » → data breach / data leak', pattern: /\bdata\s+(breach|leak)\b/i },
          { label: '« chantage » → blackmail / extortion', pattern: /\b(blackmail|extortion)\b/i },
          { label: '« usurpation d’identité » → identity theft', pattern: /\bidentity\s+theft\b/i }
        ],
        segments: [
          { fr: 'il suffit d’une seule fuite de données', en: 'a single data breach is enough / all it takes is a single data breach', variants: 'a single data leak suffices',
            trap: '✗ « it suffices of a data flight » (double calque : « fuite de données » = data breach / data leak).',
            rule: 'Deux tournures reines pour « il suffit de » : « all it takes is + N + to + V » ou « N + is enough to + V ».' },
          { fr: 'au chantage et à l’usurpation d’identité', en: 'to blackmail and identity theft', variants: 'to extortion and identity theft',
            trap: '✗ « identity usurpation » (calque français !).',
            rule: '« Usurpation d’identité » = « identity theft » ; « chantage » = « blackmail » (les deux sans article « the »).' }
        ]
      },
      {
        id: 'cy-3',
        fr: 'Au nom de la sécurité nationale, certains États déploient désormais la reconnaissance faciale dans l’espace public au détriment de la vie privée.',
        hints: ['in the name of national security', 'facial recognition', 'at the expense of privacy'],
        model: 'In the name of national security, some states are now deploying facial recognition in public spaces at the expense of privacy.',
        modelC2: 'Invoking national security, several governments are now rolling out live facial recognition in public spaces at the expense of privacy.',
        checkpoints: [
          { label: '« Au nom de » → In the name of / Invoking', pattern: /\b(in\s+the\s+name\s+of|invoking|on\s+the\s+grounds\s+of)\b/i },
          { label: '« reconnaissance faciale » → facial recognition', pattern: /\bfacial\s+recognition\b/i },
          { label: '« au détriment de » → at the expense of (singulier !)', pattern: /\bat\s+the\s+expense\s+of\b/i },
          { label: '« la vie privée » → privacy (sans « the » ni -s)', pattern: /(^|[^a-z])(?!the\s+privacy)privacy\b/i }
        ],
        segments: [
          { fr: 'déploient désormais la reconnaissance faciale', en: 'are now deploying facial recognition', variants: 'are now rolling out facial recognition',
            trap: '✗ « deploy now the facial recognition » (ordre adverbe + article « the » abusif).',
            rule: 'Présent en BE + V-ing pour une tendance contemporaine en cours ; « now » se glisse entre l’auxiliaire et le participe présent.' },
          { fr: 'au détriment de la vie privée', en: 'at the expense of privacy', variants: 'to the detriment of privacy',
            trap: '✗ « at the expenses of the private life » (-2 pts : singulier « expense » et « privacy » au lieu de « private life »).',
            rule: '« Privacy » traduit la protection de la vie privée et des données (indénombrable, article Ø).' }
        ]
      },
      {
        id: 'cy-4',
        fr: 'Affaiblir le chiffrement pour faciliter les enquêtes policières reviendrait toutefois à ouvrir une brèche que les cybercriminels s’empresseraient d’exploiter.',
        hints: ['weakening encryption', 'would be tantamount to / would amount to', 'would rush to exploit'],
        model: 'Weakening encryption to facilitate police investigations would, however, amount to opening a loophole that cybercriminals would rush to exploit.',
        modelC2: 'Undermining encryption to aid law enforcement would nonetheless be tantamount to creating a backdoor that cybercriminals would swiftly exploit.',
        checkpoints: [
          { label: 'Gérondif sujet : Weakening / Undermining encryption', pattern: /\b(weakening|undermining)\s+(end[-\s]to[-\s]end\s+)?encryption\b/i },
          { label: '« reviendrait à » → would amount to / would be tantamount to + V-ing', pattern: /\bwould\b.{0,22}\b(amount\s+to|be\s+tantamount\s+to)\s+[a-z]+ing\b/i },
          { label: '« une brèche / faille » → a loophole / backdoor / breach / vulnerability', pattern: /\b(loophole|backdoor|breach|vulnerability|flaw)\b/i },
          { label: '« s’empresseraient d’exploiter » → would rush / be quick / swiftly exploit', pattern: /\bwould\s+(rush\s+to|be\s+quick\s+to|swiftly|eagerly)\s+exploit\b/i }
        ],
        segments: [
          { fr: 'Affaiblir le chiffrement ... reviendrait toutefois à ouvrir', en: 'Weakening encryption ... would, however, amount to opening', variants: 'Undermining encryption ... would be tantamount to creating',
            trap: '✗ « To weaken cryptage would come back to open » (triple faute : infinitif sujet lourd, barbarisme cryptage, calque « come back to » !).',
            rule: 'Infinitif sujet → Gérondif (« Weakening »). « Revenir à + V » = « amount to / be tantamount to + V-ing » (« to » est préposition → gérondif !).' },
          { fr: 'que les cybercriminels s’empresseraient d’exploiter', en: 'that cybercriminals would rush to exploit', variants: 'that cybercriminals would swiftly exploit',
            trap: '✗ « would hurry themselves to exploit » (pronominal calqué).',
            rule: '« S’empresser de » = « rush to / hasten to / be quick to ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-eau',
    title: 'Stress hydrique, sécheresses et conflits autour de l’eau',
    concours: 'Centrale-Supélec',
    difficulty: '★★★',
    topic: 'Climat & Énergie',
    estimatedMin: 18,
    grammarSummary: [
      'Traduction de l’habitude révolue : « used to + BV » (« autrefois, on tenait pour acquis »).',
      'Locution « to take something for granted » et « no longer ».',
      'Conditionnelle négative avec « unless + présent » (JAMAIS de « not » ni de « will » dans la subordonnée !).',
      'Indénombrables environnementaux : « water scarcity », « irrigation », « groundwater ».'
    ],
    sentences: [
      {
        id: 'ea-1',
        fr: 'Pendant longtemps, les pays tempérés d’Europe ont tenu pour acquis un accès abondant et bon marché à l’eau douce.',
        hints: ['for a long time', 'took ... for granted', 'fresh water / freshwater'],
        model: 'For a long time, temperate European countries took abundant and cheap access to fresh water for granted.',
        modelC2: 'For decades, temperate European nations took plentiful, inexpensive freshwater supplies entirely for granted.',
        checkpoints: [
          { label: '« Pendant longtemps » → For a long time / For decades', pattern: /\bfor\s+(a\s+long\s+time|decades|years)\b/i },
          { label: '« tenu pour acquis » → took / have taken ... for granted', pattern: /\b(took|have\s+taken)\b.+\bfor\s+granted\b/i },
          { label: '« eau douce » → fresh water / freshwater (pas « sweet water » !)', pattern: /\bfresh\s?water\b/i }
        ],
        segments: [
          { fr: 'ont tenu pour acquis un accès abondant et bon marché', en: 'took abundant and cheap access ... for granted', variants: 'took plentiful, inexpensive supplies ... for granted',
            trap: '✗ « held for acquired » (calque français) ou ✗ « sweet water » (contresens : eau douce = fresh water !).',
            rule: 'Locution figée indispensable : « take + COD + for granted » (et non « take for granted + long COD » si le COD est court, bien que l’inversion soit admise pour un COD très long).' },
          { fr: 'les pays tempérés d’Europe', en: 'temperate European countries', variants: 'temperate European nations',
            trap: '✗ « the temperate countries of Europe » (acceptable mais lourd ; l’épithète antéposée « temperate European countries » est beaucoup plus anglaise).',
            rule: 'En anglais, l’adjectif de provenance (« European ») se place avant le nom.' }
        ]
      },
      {
        id: 'ea-2',
        fr: 'Aujourd’hui, des sécheresses estivales de plus en plus fréquentes épuisent les nappes phréatiques et ravagent les récoltes agricoles.',
        hints: ['increasingly frequent summer droughts', 'are depleting groundwater / aquifers', 'devastate harvests / crops'],
        model: 'Today, increasingly frequent summer droughts are depleting groundwater reserves and devastating agricultural harvests.',
        modelC2: 'Today, ever more frequent summer droughts are rapidly depleting underground aquifers and wreaking havoc on harvests.',
        checkpoints: [
          { label: '« de plus en plus fréquentes » → increasingly / ever more frequent', pattern: /\b(increasingly|ever\s+more|more\s+and\s+more)\s+frequent\b/i },
          { label: '« sécheresses » → droughts (orthographe -oughts)', pattern: /\bdroughts\b/i },
          { label: '« épuisent les nappes phréatiques » → depleting aquifers / groundwater', pattern: /\b(deplet|exhaust|drain)(e|es|ing)\s+[a-z\s]{0,16}(aquifers|groundwater|water\s+tables)\b/i },
          { label: '« récoltes » → harvests / crops', pattern: /\b(harvests|crops)\b/i }
        ],
        segments: [
          { fr: 'des sécheresses estivales de plus en plus fréquentes', en: 'increasingly frequent summer droughts', variants: 'ever more frequent summer droughts',
            trap: '✗ « draughts » (courants d’air ! « Sécheresse » = drought) et ✗ « more and more frequent » (moins élégant que « increasingly frequent » devant un adjectif long).',
            rule: 'Devant un adjectif, « increasingly + adj » surpasse toujours « more and more + adj ».' },
          { fr: 'épuisent les nappes phréatiques', en: 'are depleting groundwater reserves', variants: 'are depleting underground aquifers / water tables',
            trap: '✗ « exhaust the water sheets » (calque !).',
            rule: 'Vocabulaire scientifique exact : « aquifers », « groundwater » ou « water tables ».' }
        ]
      },
      {
        id: 'ea-3',
        fr: 'Dans plusieurs régions arides, le partage des fleuves transfrontaliers suscite déjà des tensions diplomatiques entre États voisins.',
        hints: ['sharing cross-border rivers', 'is already sparking', 'diplomatic tensions'],
        model: 'In several arid regions, sharing cross-border rivers is already sparking diplomatic tensions between neighbouring states.',
        modelC2: 'Across several arid regions, the allocation of transboundary rivers is already fuelling diplomatic friction between neighbouring states.',
        checkpoints: [
          { label: '« le partage de » → sharing / the allocation of', pattern: /\b(sharing|the\s+(sharing|allocation)\s+of)\b/i },
          { label: '« fleuves transfrontaliers » → cross-border / transboundary rivers', pattern: /\b(cross[-\s]border|transboundary)\s+rivers\b/i },
          { label: '« suscite déjà des tensions » → is already sparking/fuelling/generating tensions', pattern: /\bis\s+already\s+(sparking|fuelling|fueling|generating|causing|triggering)\s+diplomatic\s+(tensions|friction)\b/i },
          { label: '« États voisins » → neighbouring / neighboring states', pattern: /\bneighbou?ring\s+(states|countries|nations)\b/i }
        ],
        segments: [
          { fr: 'le partage des fleuves transfrontaliers', en: 'sharing cross-border rivers', variants: 'the allocation of transboundary rivers',
            trap: '✗ « the sharing of the rivers » (trop lourd ; gérondif direct ou nom abstrait + of).' ,
            rule: '« Fleuve » = « river » (en anglais, pas de distinction fleuve/rivière).' },
          { fr: 'suscite déjà des tensions diplomatiques', en: 'is already sparking diplomatic tensions', variants: 'is already fuelling diplomatic friction',
            trap: '✗ « sparks already » (-1 pt : l’adverbe « already » se place entre l’auxiliaire et le verbe lexical !).',
            rule: 'Place canonique de « already / still / often » : avant le verbe principal (« is already sparking »).' }
        ]
      },
      {
        id: 'ea-4',
        fr: 'À moins que les gouvernements ne modernisent les réseaux d’irrigation et ne réduisent le gaspillage, la pénurie d’eau freinera durablement le développement économique.',
        hints: ['unless governments modernize', 'curb waste', 'water scarcity will lastingly hinder'],
        model: 'Unless governments modernize irrigation networks and curb waste, water scarcity will lastingly hinder economic development.',
        modelC2: 'Unless governments overhaul irrigation networks and rein in waste, chronic water scarcity will severely hamper economic development.',
        checkpoints: [
          { label: '« À moins que ... ne » → Unless + présent affirmatif (JAMAIS « do not » !)', pattern: /\bunless\s+governments\s+(modernize|modernise|upgrade|overhaul)\b/i },
          { label: '« réseaux d’irrigation » → irrigation networks / systems', pattern: /\birrigation\s+(networks|systems)\b/i },
          { label: '« la pénurie d’eau » → water scarcity / water shortages', pattern: /\bwater\s+(scarcity|shortages?)\b/i },
          { label: 'Futur dans la principale : will ... hinder / hamper / curb / slow', pattern: /\bwill\s+[a-z\s]{0,14}(hinder|hamper|curb|slow|impede|hold\s+back)\b/i }
        ],
        segments: [
          { fr: 'À moins que les gouvernements ne modernisent', en: 'Unless governments modernize', variants: 'Unless states overhaul',
            trap: '✗ « Unless governments do not modernize » (-3 pts : double négation = contresens total !) et ✗ « Unless governments will modernize » (-2 pts : pas de « will » dans la subordonnée de condition !).',
            rule: 'Règle absolue : « Unless » + PRÉSENT SIMPLE AFFIRMATIF (jamais de « not », jamais de « will »).' },
          { fr: 'la pénurie d’eau freinera durablement le développement économique', en: 'water scarcity will lastingly hinder economic development', variants: 'water shortages will severely hamper economic growth',
            trap: '✗ « the water penury » (faux-ami : « penury » = extrême pauvreté financière, pas « pénurie » !).',
            rule: '« Pénurie » = « scarcity » ou « shortage » (jamais « penury » !).' }
        ]
      }
    ]
  },

  {
    id: 'theme-ecole',
    title: 'Université, frais de scolarité et panne de l’ascenseur social',
    concours: 'X-ENS',
    difficulty: '★★★★',
    topic: 'Éducation & Culture',
    estimatedMin: 20,
    grammarSummary: [
      'Bannir « social elevator » → « upward social mobility » / « the social ladder ».',
      'Traduction de « avoir les moyens de » : « can afford to + V » (jamais « have the means of » en contexte financier courant).',
      'Structure « even though + S + V » vs « despite + GN ».',
      'Emploi de « tuition fees », « student debt », « meritocracy » et « regardless of ».'
    ],
    sentences: [
      {
        id: 'ed-t1',
        fr: 'Longtemps considérée comme le principal moteur de l’ascenseur social, l’université britannique peine aujourd’hui à tenir sa promesse méritocratique.',
        hints: ['long regarded as', 'engine of upward social mobility', 'struggles to deliver on'],
        model: 'Long regarded as the main engine of upward social mobility, British universities today struggle to deliver on their meritocratic promise.',
        modelC2: 'Long hailed as the primary engine of upward social mobility, Britain’s university system now struggles to live up to its meritocratic ideal.',
        checkpoints: [
          { label: '« Longtemps considérée comme » → Long regarded/considered/hailed as', pattern: /\blong\s+(regarded|considered|viewed|seen|hailed)\s+as\b/i },
          { label: '« ascenseur social » → upward social mobility / the social ladder', pattern: /\b(upward\s+)?social\s+(mobility|ladder)\b/i },
          { label: '« peine à » → struggles / struggle to', pattern: /\bstruggles?\s+to\b/i },
          { label: '« tenir sa promesse » → deliver on / live up to / fulfil / keep', pattern: /\b(deliver\s+on|live\s+up\s+to|fulfil|fulfill|keep)\b/i }
        ],
        segments: [
          { fr: 'Longtemps considérée comme le principal moteur de l’ascenseur social', en: 'Long regarded as the main engine of upward social mobility', variants: 'Long hailed as the primary driver of the social ladder',
            trap: '✗ « the social elevator » (-2 pts : barbarisme !) et ✗ « considered like » (« regarded/considered AS », jamais « like » !).',
            rule: 'Participe passé antéposé très idiomatique (« Long regarded as... »). « Considérer comme » = « regard/view as » ou « consider + Ø/to be ».' },
          { fr: 'peine aujourd’hui à tenir sa promesse méritocratique', en: 'today struggle to deliver on their meritocratic promise', variants: 'now struggles to live up to its meritocratic ideal',
            trap: '✗ « holds its promise » (calque de « tenir » !).',
            rule: '« Tenir une promesse » = « keep / fulfil / deliver on / live up to a promise ».' }
        ]
      },
      {
        id: 'ed-t2',
        fr: 'En Angleterre, la forte hausse des frais de scolarité dissuade de nombreux lycéens issus de milieux modestes de s’engager dans des études longues.',
        hints: ['sharp rise in tuition fees', 'deters ... from + V-ing', 'low-income backgrounds'],
        model: 'In England, the sharp rise in tuition fees deters many high-school students from modest backgrounds from pursuing lengthy studies.',
        modelC2: 'In England, surging tuition fees deter many teenagers from working-class backgrounds from embarking on lengthy degree courses.',
        checkpoints: [
          { label: '« frais de scolarité » → tuition fees', pattern: /\btuition\s+fees\b/i },
          { label: '« dissuade ... de » → deters / discourages ... from + V-ing', pattern: /\b(deters?|discourages?)\s+.{3,60}\s+from\s+[a-z]+ing\b/i },
          { label: '« milieux modestes » → modest / low-income / working-class backgrounds', pattern: /\b(modest|low[-\s]income|working[-\s]class|disadvantaged)\s+backgrounds\b/i }
        ],
        segments: [
          { fr: 'la forte hausse des frais de scolarité', en: 'the sharp rise in tuition fees', variants: 'surging tuition fees',
            trap: '✗ « rise of school frais / scholarity fees » (la préposition après « rise/increase/drop » est « IN » !).',
            rule: 'On dit « a rise IN + nom » (jamais « rise of » devant ce qui augmente). « Frais de scolarité » = « tuition fees ».' },
          { fr: 'dissuade de nombreux lycéens ... de s’engager dans', en: 'deters many high-school students ... from pursuing', variants: 'discourages many sixth-formers ... from embarking on',
            trap: '✗ « dissuades students to pursue » (-2 pts : « deter/discourage/dissuade + COD + FROM + V-ing » !).',
            rule: 'Tous les verbes d’empêchement/dissuasion (prevent, stop, deter, discourage) se construisent avec « FROM + V-ing ».' }
        ]
      },
      {
        id: 'ed-t3',
        fr: 'Même lorsqu’ils obtiennent un diplôme prestigieux, les étudiants endettés n’ont pas toujours les moyens de refuser un emploi précaire ou mal rémunéré.',
        hints: ['even when they earn a prestigious degree', 'indebted graduates', 'cannot always afford to turn down'],
        model: 'Even when they earn a prestigious degree, indebted students cannot always afford to turn down a precarious or poorly paid job.',
        modelC2: 'Even after earning a prestigious degree, debt-laden graduates can rarely afford to turn down precarious or low-paid work.',
        checkpoints: [
          { label: '« diplôme universitaire » → degree (pas « diploma » pour un grade universitaire !)', pattern: /\bdegree\b/i },
          { label: '« n’ont pas les moyens de » → cannot / can rarely afford to', pattern: /\b(cannot\s+(always\s+)?afford\s+to|can\s+rarely\s+afford\s+to)\b/i },
          { label: '« refuser » → turn down / reject / refuse', pattern: /\b(turn\s+down|reject|refuse)\b/i },
          { label: '« précaire ou mal rémunéré » → precarious or poorly/low-paid', pattern: /\bprecarious\s+or\s+(poorly|low)[-\s]paid\b/i }
        ],
        segments: [
          { fr: 'obtiennent un diplôme prestigieux', en: 'earn a prestigious degree', variants: 'graduate with a prestigious degree',
            trap: '✗ « obtain a diploma » (faux-ami de registre : un diplôme universitaire = « a degree » ; « diploma » désigne plutôt un certificat technique ou le parchemin physique).',
            rule: 'Verbes idiomatiques avec « degree » : « earn / obtain / hold a degree ».' },
          { fr: 'n’ont pas toujours les moyens de refuser', en: 'cannot always afford to turn down', variants: 'can rarely afford to reject',
            trap: '✗ « do not have the means of refusing » (lourd et maladroit).',
            rule: '« Avoir les moyens de + V » = « can afford to + BV ». « Turn down an offer/a job » est bien plus naturel que « refuse ».' }
        ]
      },
      {
        id: 'ed-t4',
        fr: 'Refinancer des bourses fondées sur le mérite et les revenus demeure donc indispensable pour garantir l’égalité des chances, quelle que soit l’origine sociale.',
        hints: ['reinvesting in grants', 'equal opportunity', 'regardless of social background'],
        model: 'Reinvesting in merit- and income-based grants therefore remains indispensable to guarantee equal opportunity, regardless of social background.',
        modelC2: 'Restoring means-tested grants and scholarships thus remains vital to ensuring equality of opportunity, irrespective of social origin.',
        checkpoints: [
          { label: '« bourses » → grants / scholarships / bursaries (pas « purses » !)', pattern: /\b(grants|scholarships|bursaries)\b/i },
          { label: '« égalité des chances » → equal opportunity / equality of opportunity', pattern: /\b(equal\s+opportunit(y|ies)|equality\s+of\s+opportunity)\b/i },
          { label: '« quelle que soit l’origine sociale » → regardless/irrespective of social background/origin', pattern: /\b(regardless|irrespective)\s+of\s+(their\s+)?social\s+(background|origin)\b/i }
        ],
        segments: [
          { fr: 'des bourses fondées sur le mérite et les revenus', en: 'merit- and income-based grants', variants: 'means-tested grants and scholarships',
            trap: '✗ « purses » (faux-ami !) ou ✗ « stock exchanges » !',
            rule: '« Bourse sur critères sociaux » = « means-tested grant » ; « bourse au mérite » = « scholarship ».' },
          { fr: 'garantir l’égalité des chances, quelle que soit l’origine sociale', en: 'guarantee equal opportunity, regardless of social background', variants: 'ensure equality of opportunity, irrespective of social origin',
            trap: '✗ « equality of lucks » (-2 pts : « chances » = opportunity !).',
            rule: '« Égalité des chances » = « equal opportunity » ou « equality of opportunity ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-teletravail',
    title: 'Télétravail, équilibre de vie et avenir des bureaux',
    concours: 'CCINP',
    difficulty: '★★☆',
    topic: 'Économie & Travail',
    estimatedMin: 15,
    grammarSummary: [
      '« Depuis + événement précis » (la pandémie de 2020) → « since » + Present Perfect.',
      'Concession par « while » / « although » et « work-life balance ».',
      'Emploi de « commuting », « to miss out on » (« passer à côté de »), « to foster ».'
    ],
    sentences: [
      {
        id: 'te-1',
        fr: 'Depuis la pandémie de 2020, le travail hybride s’est durablement imposé dans la plupart des entreprises de services.',
        hints: ['since the 2020 pandemic', 'hybrid work has become firmly established', 'service companies'],
        model: 'Since the 2020 pandemic, hybrid work has become firmly established in most service companies.',
        modelC2: 'Since the 2020 pandemic, hybrid working has become a permanent fixture across most service-sector firms.',
        checkpoints: [
          { label: '« Depuis la pandémie » → Since the (2020) pandemic (point de départ → since !)', pattern: /\bsince\s+the\s+(2020\s+)?pandemic\b/i },
          { label: 'Present Perfect obligatoire avec « since » : has become / has established', pattern: /\bhas\s+(become|firmly\s+established|taken\s+root|established)\b/i },
          { label: '« travail hybride » → hybrid work / hybrid working', pattern: /\bhybrid\s+work(ing)?\b/i },
          { label: '« la plupart des » → most (sans « of » devant un nom sans déterminant !)', pattern: /\bmost\s+(?!of\s+[a-z]+\s+companies)[a-z-]+\s+(companies|firms)\b/i }
        ],
        segments: [
          { fr: 'Depuis la pandémie de 2020, le travail hybride s’est durablement imposé', en: 'Since the 2020 pandemic, hybrid work has become firmly established', variants: 'Since the 2020 pandemic, hybrid working has become a permanent fixture',
            trap: '✗ « For the 2020 pandemic » (point de départ précis → « since » !) et ✗ « imposed itself » (calque du pronominal).',
            rule: '« Since » + point de départ + Present Perfect.' },
          { fr: 'dans la plupart des entreprises de services', en: 'in most service companies', variants: 'across most service-sector firms',
            trap: '✗ « in the most of service companies » (-2 pts : JAMAIS « the most of » ni « most of + nom sans déterminant » !).',
            rule: '« Most + nom pluriel » (most companies) ≠ « most of THE + nom » (most of the companies in Paris).' }
        ]
      },
      {
        id: 'te-2',
        fr: 'En évitant plusieurs heures de transports chaque semaine, de nombreux salariés bénéficient d’un meilleur équilibre entre vie professionnelle et vie privée.',
        hints: ['by avoiding hours of commuting', 'enjoy a better work-life balance'],
        model: 'By avoiding several hours of commuting every week, many employees enjoy a better work-life balance.',
        modelC2: 'Spared several hours of weekly commuting, many employees now enjoy a far healthier work-life balance.',
        checkpoints: [
          { label: '« En évitant » → By avoiding / Spared', pattern: /\b(by\s+avoiding|spared|avoiding)\b/i },
          { label: '« transports (trajets) » → commuting / daily commutes', pattern: /\bcommut(ing|es?)\b/i },
          { label: '« équilibre vie pro / vie privée » → work-life balance', pattern: /\bwork[-\s]life\s+balance\b/i }
        ],
        segments: [
          { fr: 'En évitant plusieurs heures de transports chaque semaine', en: 'By avoiding several hours of commuting every week', variants: 'By cutting out several hours of weekly commuting',
            trap: '✗ « By avoiding to take transports » (double faute : « avoid + V-ing » et « commuting » bien plus précis !).',
            rule: '« Work-life balance » est la collocation exacte (toujours avec trait d’union).' }
        ]
      },
      {
        id: 'te-3',
        fr: 'Toutefois, certains dirigeants craignent que l’éloignement ne nuise à la créativité collective et ne prive les jeunes recrues d’un mentorat précieux.',
        hints: ['fear that remote work / distance may harm', 'deprive young recruits of', 'valuable mentorship'],
        model: 'However, some executives fear that distance may harm collective creativity and deprive young recruits of valuable mentorship.',
        modelC2: 'Yet some managers worry that working remotely could undermine collective creativity and deprive junior hires of invaluable mentorship.',
        checkpoints: [
          { label: '« craignent que ... ne » → fear/worry that (sans « not » !)', pattern: /\b(fear|worry)\s+that\b/i },
          { label: '« nuise à » → may/could harm / hurt / undermine / damage', pattern: /\b(may|might|could|will)\s+(harm|hurt|undermine|damage|hinder)\b/i },
          { label: '« prive ... de » → deprive ... of', pattern: /\bdeprive\s+.{3,35}\s+of\b/i },
          { label: '« mentorat » → mentorship / mentoring', pattern: /\bmentor(ship|ing)\b/i }
        ],
        segments: [
          { fr: 'craignent que l’éloignement ne nuise à la créativité collective', en: 'fear that distance may harm collective creativity', variants: 'worry that working remotely could undermine collective creativity',
            trap: '✗ « fear that distance does not harm » (-3 pts : « ne » explétif français, ne jamais traduire par « not » !).',
            rule: '« To harm / damage » est transitif DIRECT (jamais « harm to »).' },
          { fr: 'et ne prive les jeunes recrues d’un mentorat précieux', en: 'and deprive young recruits of valuable mentorship', variants: 'and deprive junior hires of invaluable mentoring',
            trap: '✗ « deprive to young recruits » (« deprive + qqn + OF + qqch »).',
            rule: 'Attention au faux-ami positif : « invaluable » = inestimable / extrêmement précieux (≠ « valueless » = sans valeur !).' }
        ]
      },
      {
        id: 'te-4',
        fr: 'L’enjeu consiste donc moins à imposer un retour rigide au bureau qu’à réinventer des espaces conçus pour la collaboration.',
        hints: ['the challenge is less to impose ... than to reinvent', 'designed for collaboration'],
        model: 'The challenge is therefore less to impose a rigid return to the office than to reinvent spaces designed for collaboration.',
        modelC2: 'The challenge thus lies less in mandating a rigid return to the office than in redesigning workplaces around genuine collaboration.',
        checkpoints: [
          { label: 'Structure « moins à ... qu’à ... » → less to ... than to / less in ... than in', pattern: /\bless\s+(to|in)\b.+\bthan\s+(to|in)\b/i },
          { label: '« retour rigide au bureau » → rigid/strict return to the office', pattern: /\b(rigid|strict|mandatory)\s+return\s+to\s+the\s+office\b/i },
          { label: '« conçus pour » → designed / built / tailored for', pattern: /\b(designed|built|tailored|redesigning)\b.+\bcollaboration\b/i }
        ],
        segments: [
          { fr: 'consiste donc moins à imposer ... qu’à réinventer', en: 'is therefore less to impose ... than to reinvent', variants: 'thus lies less in mandating ... than in redesigning',
            trap: '✗ « consists less to impose ... that to reinvent » (double faute : « consists in » et « less ... THAN », jamais « that » !).',
            rule: 'Parallélisme syntaxique rigoureux : « less to A than to B » ou « less in A-ing than in B-ing ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-quantique',
    title: 'Informatique quantique et course technologique mondiale',
    concours: 'X-ENS',
    difficulty: '★★★★',
    topic: 'Sciences & IA',
    estimatedMin: 20,
    grammarSummary: [
      'Traduction de « capable de surpasser » (« capable of outperforming ») et « des ordres de grandeur ».',
      'Conditionnel littéraire C2 : « Should ... succeed » ou « If ... were to ».',
      'Prépositions clés : « to lag behind » (prendre du retard), « to invest heavily in ».'
    ],
    sentences: [
      {
        id: 'qu-1',
        fr: 'En exploitant les lois contre-intuitives de la physique subatomique, les ordinateurs quantiques promettent de résoudre des problèmes hors de portée des supercalculateurs classiques.',
        hints: ['by harnessing the counter-intuitive laws', 'beyond the reach of', 'classical supercomputers'],
        model: 'By harnessing the counter-intuitive laws of subatomic physics, quantum computers promise to solve problems beyond the reach of classical supercomputers.',
        modelC2: 'By exploiting the counter-intuitive laws of subatomic physics, quantum machines promise to crack problems far beyond the reach of classical supercomputers.',
        checkpoints: [
          { label: '« En exploitant » → By harnessing / exploiting', pattern: /\bby\s+(harnessing|exploiting|leveraging)\b/i },
          { label: '« contre-intuitives » → counter-intuitive / counterintuitive', pattern: /\bcounter[-\s]?intuitive\b/i },
          { label: '« ordinateurs quantiques » → quantum computers / machines', pattern: /\bquantum\s+(computers|machines)\b/i },
          { label: '« hors de portée de » → beyond the reach of / out of reach for', pattern: /\b(beyond\s+the\s+reach\s+of|out\s+of\s+reach\s+(of|for))\b/i }
        ],
        segments: [
          { fr: 'En exploitant les lois contre-intuitives de la physique subatomique', en: 'By harnessing the counter-intuitive laws of subatomic physics', variants: 'By leveraging the counter-intuitive rules of quantum physics',
            trap: '✗ « subatomic physic » (« physics » prend toujours un -s mais s’accorde au SINGULIER !).',
            rule: 'Les noms de sciences en -ics (physics, mathematics, economics, genetics) sont invariables avec -s et suivis d’un verbe singulier.' },
          { fr: 'hors de portée des supercalculateurs classiques', en: 'beyond the reach of classical supercomputers', variants: 'far beyond the reach of conventional supercomputers',
            trap: '✗ « out of port » (calque !).',
            rule: '« Hors de portée de » = « beyond the reach of ».' }
        ]
      },
      {
        id: 'qu-2',
        fr: 'S’ils parvenaient un jour à surmonter l’instabilité des qubits, ils pourraient accélérer la découverte de nouveaux médicaments comme de batteries plus performantes.',
        hints: ['should they ever manage to / if they were ever to overcome', 'as well as more efficient batteries'],
        model: 'If they were ever to overcome the instability of qubits, they could accelerate the discovery of new drugs as well as more efficient batteries.',
        modelC2: 'Should researchers ever overcome qubit instability, quantum systems could dramatically speed up the discovery of both novel drugs and higher-performing batteries.',
        checkpoints: [
          { label: 'Hypothèse incertaine : If ... were to / Should ... overcome / If they managed to', pattern: /\b(if\s+.{2,25}\s+(were\s+(ever\s+)?to|managed\s+to|overcame)|should\s+.{2,25}\s+(ever\s+)?overcome)\b/i },
          { label: '« surmonter l’instabilité » → overcome (the) instability / qubit instability', pattern: /\bovercome\s+(the\s+)?(instability\s+of\s+qubits|qubit\s+instability)\b/i },
          { label: '« accélérer la découverte » → accelerate / speed up the discovery', pattern: /\b(accelerate|speed\s+up)\s+the\s+discovery\b/i },
          { label: '« médicaments » → drugs / medicines / pharmaceuticals', pattern: /\b(drugs|medicines|pharmaceuticals)\b/i }
        ],
        segments: [
          { fr: 'S’ils parvenaient un jour à surmonter', en: 'If they were ever to overcome', variants: 'Should they ever manage to overcome (inversion C2 !)',
            trap: '✗ « If they would manage » (-2 pts : jamais « would » après « if » !).',
            rule: '« If + S + were to + BV » ou « Should + S + BV » (inversion formelle C2) rend avec brio un conditionnel hypothétique peu certain.' },
          { fr: 'de nouveaux médicaments comme de batteries plus performantes', en: 'new drugs as well as more efficient batteries', variants: 'both novel drugs and higher-performing batteries',
            trap: '✗ « medicaments » (gallicisme ! On dit « drugs » ou « medicines »).',
            rule: '« Comme » au sens de « ainsi que » = « as well as » ou la corrélation « both ... and ... ».' }
        ]
      },
      {
        id: 'qu-3',
        fr: 'Mais cette technologie fait aussi planer une menace inédite sur la cryptographie qui protège aujourd’hui nos échanges bancaires et nos secrets d’État.',
        hints: ['poses an unprecedented threat to', 'cryptography / encryption', 'state secrets'],
        model: 'Yet this technology also poses an unprecedented threat to the cryptography that currently protects our banking transactions and state secrets.',
        modelC2: 'Yet this breakthrough also casts an unprecedented shadow over the cryptography currently safeguarding banking transactions and state secrets.',
        checkpoints: [
          { label: '« fait planer une menace sur » → poses a threat to / threatens / casts a shadow over', pattern: /\b(poses?\s+an\s+unprecedented\s+threat\s+to|casts?\s+an\s+unprecedented\s+shadow\s+over|threatens?)\b/i },
          { label: '« inédite » → unprecedented', pattern: /\bunprecedented\b/i },
          { label: '« cryptographie » → cryptography / encryption', pattern: /\b(cryptography|encryption)\b/i },
          { label: '« secrets d’État » → state secrets', pattern: /\bstate\s+secrets\b/i }
        ],
        segments: [
          { fr: 'fait aussi planer une menace inédite sur', en: 'also poses an unprecedented threat to', variants: 'also casts an unprecedented shadow over',
            trap: '✗ « makes hover a threat on » (calque ! Et « threat TO », jamais « threat on » !).',
            rule: 'Collocation clé : « pose a threat TO something ».' },
          { fr: 'nos échanges bancaires et nos secrets d’État', en: 'our banking transactions and state secrets', variants: 'financial transactions and state secrets',
            trap: '✗ « banking exchanges » (imprécis : opérations bancaires = banking transactions).',
            rule: 'Nom composé naturel : « state secrets ».' }
        ]
      },
      {
        id: 'qu-4',
        fr: 'Craignant de prendre du retard face à la Chine et aux États-Unis, l’Europe investit massivement dans la recherche fondamentale afin de retenir ses meilleurs physiciens.',
        hints: ['fearing it might lag behind', 'invests heavily in basic research', 'to retain its top physicists'],
        model: 'Fearing it might lag behind China and the United States, Europe is investing heavily in fundamental research in order to retain its best physicists.',
        modelC2: 'Dreading falling behind China and the United States, Europe is pouring substantial funds into basic research to retain its top physicists.',
        checkpoints: [
          { label: '« prendre du retard face à » → lag behind / fall behind', pattern: /\b(lag|fall)(ging|ing)?\s+behind\b/i },
          { label: '« investit massivement dans » → is investing heavily / pouring funds into', pattern: /\b(is\s+investing\s+heavily\s+in|invests\s+heavily\s+in|is\s+pouring\s+[a-z\s]{0,14}\s+into)\b/i },
          { label: '« recherche fondamentale » → fundamental / basic research', pattern: /\b(fundamental|basic)\s+research\b/i },
          { label: '« retenir ses meilleurs physiciens » → retain/keep its best/top physicists', pattern: /\b(retain|keep)\s+its\s+(best|top|leading)\s+physicists\b/i }
        ],
        segments: [
          { fr: 'Craignant de prendre du retard face à', en: 'Fearing it might lag behind', variants: 'Dreading falling behind',
            trap: '✗ « Fearing to take delay » (double faute : « fear + V-ing / that », et « prendre du retard » = lag/fall behind !).',
            rule: '« Lag behind » (sans « of ») est le verbe de référence en économie et géopolitique.' },
          { fr: 'afin de retenir ses meilleurs physiciens', en: 'in order to retain its best physicists', variants: 'to retain its top physicists',
            trap: '✗ « its best physicians » (-3 pts : FAUX-AMI FATAL ! « physician » = médecin ; « physicien » = PHYSICIST !).',
            rule: 'Piège spécial CPGE scientifique : « physicist » (physicien) ≠ « physician » (médecin) !' }
        ]
      }
    ]
  },

  {
    id: 'theme-sante-mentale',
    title: 'Réseaux sociaux, écrans et santé mentale des adolescents',
    concours: 'Mines-Ponts',
    difficulty: '★★★',
    topic: 'Santé & Bioéthique',
    estimatedMin: 18,
    grammarSummary: [
      'Indénombrable « evidence » (« a growing body of evidence »).',
      'Construction « to link A to B » et « to hold someone accountable for ».',
      'Emploi de « let alone » (« encore moins ») après une structure négative/restrictive.',
      'Traduction de « il est grand temps que » : « it is high time + S + PRÉTÉRIT MODAL » !'
    ],
    sentences: [
      {
        id: 'sm-1',
        fr: 'Un nombre croissant d’études établit désormais un lien préoccupant entre l’usage intensif des smartphones et la hausse de l’anxiété chez les adolescents.',
        hints: ['a growing body of studies / research', 'worrying link between', 'rise in anxiety among teenagers'],
        model: 'A growing number of studies now establish a worrying link between intensive smartphone use and the rise in anxiety among teenagers.',
        modelC2: 'A growing body of evidence now links heavy smartphone use to rising anxiety levels among adolescents.',
        checkpoints: [
          { label: '« Un nombre croissant de » → A growing number of / A growing body of', pattern: /\ba\s+(growing|mounting|rising)\s+(number|body)\s+of\b/i },
          { label: '« lien entre ... et » → link between ... and / links ... to', pattern: /\b(link\s+between\b.+\band\b|links?\s+.+\s+to\b)/i },
          { label: '« chez les adolescents » → among teenagers / adolescents', pattern: /\bamong\s+(teenagers|adolescents|teens|young\s+people)\b/i }
        ],
        segments: [
          { fr: 'Un nombre croissant d’études établit désormais un lien', en: 'A growing number of studies now establish a worrying link', variants: 'A growing body of evidence now links...',
            trap: '✗ « A growing number of studies establishes » (en anglais, « a number of + pluriel » prend un verbe PLURIEL ; seul « the number of » prend le singulier !).',
            rule: 'Règle d’accord très piégeuse : « A number of studies SHOW... » (pluriel) ≠ « The number of studies IS rising » (singulier).' },
          { fr: 'la hausse de l’anxiété chez les adolescents', en: 'the rise in anxiety among teenagers', variants: 'rising anxiety levels among adolescents',
            trap: '✗ « at the teenagers » (calque de « chez » !).',
            rule: '« Chez + groupe de personnes » = « among ».' }
        ]
      },
      {
        id: 'sm-2',
        fr: 'Conçues pour prolonger le temps passé devant l’écran, les notifications incessantes perturbent le sommeil et fragmentent la capacité d’attention.',
        hints: ['designed to prolong screen time', 'relentless notifications', 'disrupt sleep', 'attention span'],
        model: 'Designed to prolong screen time, relentless notifications disrupt sleep and fragment attention spans.',
        modelC2: 'Engineered to maximise screen time, incessant notifications undermine sleep quality and fracture teenagers’ attention spans.',
        checkpoints: [
          { label: '« Conçues pour » → Designed / Engineered to', pattern: /\b(designed|engineered|built)\s+to\b/i },
          { label: '« temps d’écran » → screen time', pattern: /\bscreen\s+time\b/i },
          { label: '« perturbent le sommeil » → disrupt / disturb / undermine sleep', pattern: /\b(disrupt|disturb|undermine|impair)\s+sleep\b/i },
          { label: '« capacité d’attention » → attention span(s)', pattern: /\battention\s+spans?\b/i }
        ],
        segments: [
          { fr: 'le temps passé devant l’écran', en: 'screen time', variants: 'time spent on screens',
            trap: '✗ « the time passed in front of the screen » (faux-ami : « passer du temps » = SPEND time, jamais « pass time » !).',
            rule: 'Nom composé concis et naturel : « screen time ».' },
          { fr: 'fragmentent la capacité d’attention', en: 'fragment attention spans', variants: 'fracture teenagers’ attention spans',
            trap: '✗ « attention capacity » (calque).',
            rule: 'Terme psychologique exact : « attention span ».' }
        ]
      },
      {
        id: 'sm-3',
        fr: 'La plupart des parents peinent à surveiller l’activité numérique de leurs enfants, et encore moins à rivaliser avec des algorithmes ultra-sophistiqués.',
        hints: ['struggle to monitor', 'let alone compete with', 'highly sophisticated algorithms'],
        model: 'Most parents struggle to monitor their children’s digital activity, let alone compete with highly sophisticated algorithms.',
        modelC2: 'Most parents struggle to oversee their children’s online lives, let alone compete against hyper-sophisticated algorithms.',
        checkpoints: [
          { label: '« La plupart des parents » → Most parents (sans « of » !)', pattern: /\bmost\s+parents\b/i },
          { label: '« peinent à surveiller » → struggle to monitor / oversee / supervise', pattern: /\bstruggle\s+to\s+(monitor|oversee|supervise|track)\b/i },
          { label: '« et encore moins » → let alone / much less', pattern: /\b(let\s+alone|much\s+less)\b/i },
          { label: '« rivaliser avec » → compete with / compete against / rival', pattern: /\b(compete\s+(with|against)|rival)\b/i }
        ],
        segments: [
          { fr: 'peinent à surveiller l’activité numérique de leurs enfants', en: 'struggle to monitor their children’s digital activity', variants: 'struggle to oversee their children’s online lives',
            trap: '✗ « the digital activity of their children » (moins idiomatique que le génitif « their children’s » pour des animés).',
            rule: 'Privilégiez toujours le cas possessif (’s) avec les êtres humains.' },
          { fr: 'et encore moins à rivaliser avec', en: 'let alone compete with', variants: 'much less compete against',
            trap: '✗ « and even less to compete » (lourd).',
            rule: '« Let alone + BV » (sans « to » !) est la traduction reine de « et encore moins ».' }
        ]
      },
      {
        id: 'sm-4',
        fr: 'Il est donc grand temps que les autorités tiennent les plateformes technologiques pour responsables de la sécurité des mineurs.',
        hints: ['it is high time authorities held (+ prétérit !)', 'hold tech platforms accountable for', 'safety of minors'],
        model: 'It is therefore high time authorities held tech platforms accountable for the safety of minors.',
        modelC2: 'It is therefore high time regulators held technology platforms legally accountable for minors’ online safety.',
        checkpoints: [
          { label: '« Il est grand temps que » + PRÉTÉRIT MODAL : It is high time ... held', pattern: /\bit\s+is\s+(therefore\s+)?(high\s+)?time\s+(that\s+)?(authorities|regulators|governments)\s+held\b/i },
          { label: '« tiennent ... pour responsables de » → held ... accountable/responsible FOR', pattern: /\bheld\s+.{3,35}\s+(accountable|responsible)\s+for\b/i },
          { label: '« sécurité des mineurs » → safety of minors / minors’ safety', pattern: /\b(safety\s+of\s+minors|minors[’']\s+(online\s+)?safety)\b/i }
        ],
        segments: [
          { fr: 'Il est donc grand temps que les autorités tiennent', en: 'It is therefore high time authorities held', variants: 'It is high time regulators held',
            trap: '✗ « It is high time authorities hold » (-2 pts : après « It is (high) time + sujet », l’anglais exige un PRÉTÉRIT MODAL !).',
            rule: 'Règle d’or de grammaire CPGE : « It is high time + sujet + PRÉTÉRIT » (ex: « It is high time we acted » — jamais de présent ni de « should »).' },
          { fr: 'les plateformes technologiques pour responsables de', en: 'tech platforms accountable for', variants: 'technology platforms responsible for',
            trap: '✗ « responsible of » (-2 pts).',
            rule: '« Hold someone accountable FOR something » = tenir quelqu’un pour responsable de.' }
        ]
      }
    ]
  },

  {
    id: 'theme-geopolitique',
    title: 'Terres rares, métaux critiques et nouvelle géopolitique verte',
    concours: 'Centrale-Supélec',
    difficulty: '★★★★',
    topic: 'Géopolitique & Droit',
    estimatedMin: 20,
    grammarSummary: [
      'Adverbes d’énonciation en tête de phrase : « Ironically, ... ».',
      'Verbe C2 « to hinge on » (« reposer entièrement sur ») et « to swap A for B ».',
      'Traduction de « loin de disparaître » (« far from disappearing ») et « à court terme / myope » (« short-sighted »).'
    ],
    sentences: [
      {
        id: 'gp-1',
        fr: 'Paradoxalement, la sortie des énergies fossiles ne met pas fin aux dépendances géopolitiques : elle ne fait que les déplacer vers de nouvelles ressources.',
        hints: ['ironically / paradoxically', 'phasing out fossil fuels', 'merely shifts them toward'],
        model: 'Paradoxically, phasing out fossil fuels does not put an end to geopolitical dependencies: it merely shifts them toward new resources.',
        modelC2: 'Ironically, phasing out fossil fuels does not eliminate geopolitical dependence; it merely shifts it toward a different set of strategic resources.',
        checkpoints: [
          { label: '« Paradoxalement » → Paradoxically / Ironically', pattern: /\b(paradoxically|ironically)\b/i },
          { label: '« la sortie des énergies fossiles » → phasing out fossil fuels', pattern: /\bphasing\s+out\s+fossil\s+fuels\b|\bexit\s+from\s+fossil\s+fuels\b/i },
          { label: '« ne fait que déplacer » → merely/only shifts/moves/transfers', pattern: /\b(merely|only|simply)\s+(shifts?|moves?|transfers?|displaces?)\b/i }
        ],
        segments: [
          { fr: 'la sortie des énergies fossiles', en: 'phasing out fossil fuels', variants: 'the phase-out of fossil fuels',
            trap: '✗ « the exit of fossil energies » (calque français).',
            rule: '« Phasing out + N » (gérondif sujet) est la tournure la plus idiomatique pour « la sortie progressive de ».' },
          { fr: 'elle ne fait que les déplacer', en: 'it merely shifts them', variants: 'it simply transfers them',
            trap: '✗ « it only makes displacing them » (calque de « ne faire que » !).',
            rule: '« Ne faire que + infinitif » = « merely / simply / only + verbe conjugué » (jamais « make » !).' }
        ]
      },
      {
        id: 'gp-2',
        fr: 'Qu’il s’agisse d’éoliennes, de batteries ou de panneaux solaires, la transition écologique repose aujourd’hui sur des métaux critiques largement raffinés en Chine.',
        hints: ['whether it comes to / from wind turbines to', 'hinges on / relies on', 'critical minerals largely refined in China'],
        model: 'Whether for wind turbines, batteries, or solar panels, the ecological transition today hinges on critical minerals largely refined in China.',
        modelC2: 'From wind turbines to batteries and solar panels, the green transition currently hinges on critical metals overwhelmingly refined in China.',
        checkpoints: [
          { label: '« Qu’il s’agisse de » → Whether (it be/for/in) / From ... to', pattern: /\b(whether\b|from\s+wind\s+turbines\s+to)\b/i },
          { label: '« repose sur » → hinges on / relies on / depends on', pattern: /\b(hinges?|relies?|depends?|rests?)\s+on\b/i },
          { label: '« métaux critiques » → critical minerals / critical metals', pattern: /\bcritical\s+(minerals|metals)\b/i },
          { label: '« raffinés en Chine » → refined / processed in China', pattern: /\b(refined|processed)\s+in\s+china\b/i }
        ],
        segments: [
          { fr: 'Qu’il s’agisse d’éoliennes, de batteries ou de panneaux solaires', en: 'Whether for wind turbines, batteries, or solar panels', variants: 'From wind turbines to batteries and solar panels',
            trap: '✗ « Whether it acts of wind turbines » (calque catastrophique de « il s’agit de » !).',
            rule: '« Qu’il s’agisse de A ou de B » = « Whether (it be) A or B » ou l’élégant « From A to B ».' },
          { fr: 'repose aujourd’hui sur des métaux critiques largement raffinés en Chine', en: 'today hinges on critical minerals largely refined in China', variants: 'currently relies on critical metals overwhelmingly processed in China',
            trap: '✗ « depends of » (-2 pts).',
            rule: '« To hinge on » = dépendre crucialement de (verbe C2 très apprécié).' }
        ]
      },
      {
        id: 'gp-3',
        fr: 'Une telle concentration offre à Pékin un levier d’influence redoutable en cas de crise commerciale ou de conflit diplomatique.',
        hints: ['such concentration grants Beijing', 'formidable geopolitical leverage', 'in the event of'],
        model: 'Such concentration grants Beijing formidable leverage in the event of a trade crisis or a diplomatic conflict.',
        modelC2: 'Such market concentration hands Beijing formidable geopolitical leverage in the event of a trade dispute or diplomatic standoff.',
        checkpoints: [
          { label: '« Une telle concentration » → Such (a) concentration (indénombrable → « Such concentration »)', pattern: /\bsuch\s+(a\s+|market\s+)?concentration\b/i },
          { label: '« offre à Pékin » → grants/gives/hands Beijing', pattern: /\b(grants?|gives?|hands?|provides?|offers?)\s+beijing\b/i },
          { label: '« levier d’influence » → leverage', pattern: /\bleverage\b/i },
          { label: '« en cas de » → in the event of / in case of', pattern: /\bin\s+(the\s+event|case)\s+of\b/i }
        ],
        segments: [
          { fr: 'Une telle concentration offre à Pékin un levier d’influence redoutable', en: 'Such concentration grants Beijing formidable leverage', variants: 'Such market concentration hands Beijing formidable geopolitical leverage',
            trap: '✗ « A such concentration » (-2 pts : l’ordre est TOUJOURS « such a + singulier dénombrable » ou « such + indénombrable », jamais « a such » !) et ✗ « a leverage » (indénombrable !).',
            rule: 'Double règle clé : « such (a) » + « leverage » indénombrable. Notez « Beijing » (forme anglaise standard, jamais « Pekin »).' }
        ]
      },
      {
        id: 'gp-4',
        fr: 'Pour éviter de remplacer une vulnérabilité par une autre, l’Union européenne devra diversifier ses approvisionnements tout en développant le recyclage industriel.',
        hints: ['to avoid swapping one vulnerability for another', 'diversify its supplies', 'while scaling up / developing industrial recycling'],
        model: 'To avoid replacing one vulnerability with another, the European Union will have to diversify its supplies while developing industrial recycling.',
        modelC2: 'To avoid trading one vulnerability for another, the European Union will need to diversify its supply chains while scaling up industrial recycling.',
        checkpoints: [
          { label: '« Pour éviter de remplacer » → To avoid replacing/swapping/trading (V-ing après avoid !)', pattern: /\bto\s+avoid\s+(replacing|swapping|trading|substituting)\b/i },
          { label: '« devra diversifier » → will have to / will need to / must diversify', pattern: /\b(will\s+(have|need)\s+to|must)\s+diversify\b/i },
          { label: '« tout en développant » → while developing / scaling up / expanding', pattern: /\bwhile\s+(developing|scaling\s+up|expanding|boosting)\b/i },
          { label: '« recyclage industriel » → industrial recycling', pattern: /\bindustrial\s+recycling\b/i }
        ],
        segments: [
          { fr: 'Pour éviter de remplacer une vulnérabilité par une autre', en: 'To avoid replacing one vulnerability with another', variants: 'To avoid trading/swapping one vulnerability for another',
            trap: '✗ « For avoiding to replace » (double faute : « to + BV » pour le but, et « avoid + V-ing » !).',
            rule: '« Replace A WITH B » vs « swap/trade A FOR B ».' },
          { fr: 'l’Union européenne devra diversifier', en: 'the European Union will have to diversify', variants: 'the EU will need to diversify',
            trap: '✗ « will must diversify » (-3 pts : impossible de combiner deux modaux « will » + « must » !).',
            rule: 'Au futur, le substitut obligatoire de « must » est « will have to » (ou « will need to »).' }
        ]
      }
    ]
  },

  {
    id: 'theme-art-ia',
    title: 'Création artistique, droits d’auteur et défi de l’IA générative',
    concours: 'X-ENS',
    difficulty: '★★★★',
    topic: 'Éducation & Culture',
    estimatedMin: 20,
    grammarSummary: [
      'Traduction de « sans le consentement de » (« without the consent of / without artists’ consent »).',
      'Indénombrable « copyright » (pas de -s pour le droit d’auteur) et « livelihood ».',
      'Emploi de « to blur the line between » et de « whether ... or ... ».'
    ],
    sentences: [
      {
        id: 'ar-1',
        fr: 'Capables de produire en quelques secondes des illustrations ou des symphonies convaincantes, les modèles génératifs brouillent la frontière entre inspiration et plagiat.',
        hints: ['capable of producing ... within seconds', 'blur the line between', 'inspiration and plagiarism'],
        model: 'Capable of producing convincing illustrations or symphonies within seconds, generative models blur the line between inspiration and plagiarism.',
        modelC2: 'Capable of conjuring compelling illustrations or symphonies in a matter of seconds, generative models blur the boundary between inspiration and plagiarism.',
        checkpoints: [
          { label: '« Capables de produire » → Capable of producing/generating/conjuring (OF + V-ing !)', pattern: /\bcapable\s+of\s+(producing|generating|creating|conjuring)\b/i },
          { label: '« en quelques secondes » → within seconds / in a matter of seconds / in seconds', pattern: /\b(within|in\s+a\s+matter\s+of|in\s+(a\s+few\s+)?)\s*seconds\b/i },
          { label: '« brouillent la frontière entre » → blur the line/boundary between', pattern: /\bblur\s+the\s+(line|boundary)\s+between\b/i },
          { label: '« plagiat » → plagiarism', pattern: /\bplagiarism\b/i }
        ],
        segments: [
          { fr: 'Capables de produire en quelques secondes', en: 'Capable of producing ... within seconds', variants: 'Capable of generating ... in a matter of seconds',
            trap: '✗ « Capable to produce » (-2 pts : « capable OF + V-ing », contrairement à « able TO + BV » !).',
            rule: 'Notez que « in a matter of seconds » est une tournure C2 très idiomatique.' },
          { fr: 'brouillent la frontière entre inspiration et plagiat', en: 'blur the line between inspiration and plagiarism', variants: 'blur the boundary between inspiration and plagiarism',
            trap: '✗ « scramble the border » (calque !).',
            rule: '« To blur the line between A and B » est la traduction exacte de « brouiller la frontière entre ».' }
        ]
      },
      {
        id: 'ar-2',
        fr: 'De nombreux écrivains et musiciens reprochent aux géants technologiques d’avoir entraîné leurs algorithmes sur des millions d’œuvres protégées sans autorisation ni rémunération.',
        hints: ['accuse / fault tech giants for having trained', 'copyrighted works', 'without permission or compensation'],
        model: 'Many writers and musicians accuse tech giants of having trained their algorithms on millions of copyrighted works without permission or compensation.',
        modelC2: 'Numerous authors and musicians fault tech giants for training their algorithms on millions of copyrighted works without consent or compensation.',
        checkpoints: [
          { label: '« reprochent ... d’avoir entraîné » → accuse ... of (having) trained/training OR fault ... for training', pattern: /\b(accuse\b.+\bof\s+(having\s+trained|training)|fault\b.+\bfor\s+(having\s+trained|training)|blame\b.+\bfor\s+(having\s+trained|training))\b/i },
          { label: '« des millions de » → millions of', pattern: /\bmillions\s+of\b/i },
          { label: '« œuvres protégées » → copyrighted works / protected works', pattern: /\b(copyrighted|protected)\s+works\b/i },
          { label: '« sans autorisation ni rémunération » → without permission/consent or compensation/pay', pattern: /\bwithout\s+(permission|consent|authorization|authorisation)\s+or\s+(compensation|remuneration|pay|payment)\b/i }
        ],
        segments: [
          { fr: 'reprochent aux géants technologiques d’avoir entraîné', en: 'accuse tech giants of having trained', variants: 'fault tech giants for training / reproach tech giants with having trained',
            trap: '✗ « reproach to tech giants to have trained » (double gallicisme : pas de « to » devant le COD, et gérondif après « of/for » !).',
            rule: '« Accuse sb OF + V-ing » ou « fault / blame sb FOR + V-ing » rendent parfaitement « reprocher à qqn d’avoir fait ».' },
          { fr: 'sans autorisation ni rémunération', en: 'without permission or compensation', variants: 'without consent or remuneration',
            trap: '✗ « without permission nor compensation » (après « without », la coordination standard est « OR », jamais « nor » !).',
            rule: 'En anglais : « without A OR B » (car « without » porte déjà la négation).' }
        ]
      },
      {
        id: 'ar-3',
        fr: 'Au-delà de la question juridique, c’est le gagne-pain même des créateurs indépendants qui se trouve menacé par des contenus synthétiques produits à coût quasi nul.',
        hints: ['beyond the legal issue', 'the very livelihood of independent creators', 'at virtually zero cost'],
        model: 'Beyond the legal issue, it is the very livelihood of independent creators that is threatened by synthetic content produced at virtually zero cost.',
        modelC2: 'Beyond legal disputes, the very livelihood of independent creators stands threatened by synthetic content churned out at near-zero cost.',
        checkpoints: [
          { label: '« Au-delà de » → Beyond', pattern: /\bbeyond\b/i },
          { label: '« le gagne-pain même » → the very livelihood', pattern: /\bthe\s+very\s+livelihood\b/i },
          { label: '« contenus synthétiques » → synthetic content (indénombrable !)', pattern: /\bsynthetic\s+content\b(?!s)/i },
          { label: '« à coût quasi nul » → at virtually/near zero cost', pattern: /\bat\s+(virtually|nearly|almost|near[-\s]?)\s*zero\s+cost\b/i }
        ],
        segments: [
          { fr: 'c’est le gagne-pain même des créateurs indépendants qui se trouve menacé', en: 'it is the very livelihood of independent creators that is threatened', variants: 'the very livelihood of independent creators stands threatened',
            trap: '✗ « the bread-winning » (calque !) et ✗ « synthetic contents » (« content » numérique est indénombrable !).',
            rule: 'Structure clivée emphatique « It is X that... » + « the very + N » (« le ... même »).' }
        ]
      },
      {
        id: 'ar-4',
        fr: 'Reste à savoir si l’art peut encore émouvoir un public dès lors qu’il ne porte plus la trace d’une expérience humaine vécue.',
        hints: ['it remains to be seen whether', 'can still move an audience', 'once it no longer bears the mark of'],
        model: 'It remains to be seen whether art can still move an audience once it no longer bears the mark of lived human experience.',
        modelC2: 'It remains to be seen whether art can still move audiences once it no longer carries the imprint of lived human experience.',
        checkpoints: [
          { label: '« Reste à savoir si » → It remains to be seen whether', pattern: /\b(it\s+)?remains\s+to\s+be\s+seen\s+whether\b/i },
          { label: '« émouvoir » → move / touch / stir', pattern: /\b(move|touch|stir)\s+(an\s+audience|audiences|the\s+public)\b/i },
          { label: '« dès lors que ... ne ... plus » → once it no longer', pattern: /\b(once|when|as\s+soon\s+as)\s+it\s+no\s+longer\b/i },
          { label: '« expérience humaine vécue » → lived human experience', pattern: /\blived\s+human\s+experience\b/i }
        ],
        segments: [
          { fr: 'Reste à savoir si l’art peut encore émouvoir un public', en: 'It remains to be seen whether art can still move an audience', variants: 'It remains to be seen whether art can still stir audiences',
            trap: '✗ « Remains to know if the art » (triple faute : oubli de « It », calque « to know », article « the » abusif devant « art » !).',
            rule: 'Locution reine en conclusion d’essai et de thème : « It remains to be seen whether... » (avec « whether », bien plus soutenu que « if »).' }
        ]
      }
    ]
  },

  {
    id: 'theme-oceans',
    title: 'Biodiversité marine, surpêche et traité sur la haute mer',
    concours: 'BCPST / Centrale',
    difficulty: '★★★',
    topic: 'Climat & Énergie',
    estimatedMin: 18,
    grammarSummary: [
      'Traduction de « jouer un rôle crucial dans » (« play a vital role in + V-ing »).',
      'Conditionnel irréel du passé ou sans-condition (« Without binding rules, ... »).',
      'Lexique écologique précis : « high seas », « overfishing », « deep-sea mining », « enforcement ».'
    ],
    sentences: [
      {
        id: 'oc-1',
        fr: 'En absorbant près d’un quart de nos émissions de dioxyde de carbone, les océans jouent un rôle irremplaçable dans la régulation du climat mondial.',
        hints: ['by absorbing nearly a quarter of', 'play an irreplaceable role in', 'regulating the global climate'],
        model: 'By absorbing nearly a quarter of our carbon dioxide emissions, the oceans play an irreplaceable role in regulating the global climate.',
        modelC2: 'By absorbing roughly a quarter of global carbon-dioxide emissions, oceans play an irreplaceable role in regulating Earth’s climate.',
        checkpoints: [
          { label: '« En absorbant près d’un quart » → By absorbing nearly/almost/roughly a quarter of', pattern: /\bby\s+absorbing\s+(nearly|almost|roughly|close\s+to)\s+a\s+quarter\s+of\b/i },
          { label: '« jouent un rôle irremplaçable dans » → play an irreplaceable/vital role IN + V-ing', pattern: /\bplay\s+an\s+(irreplaceable|vital|indispensable)\s+role\s+in\s+regulating\b/i },
          { label: '« climat mondial » → global climate / Earth’s climate', pattern: /\b(global|world|earth[’']s)\s+climate\b/i }
        ],
        segments: [
          { fr: 'jouent un rôle irremplaçable dans la régulation du climat mondial', en: 'play an irreplaceable role in regulating the global climate', variants: 'play a vital part in regulating Earth’s climate',
            trap: '✗ « play a role to regulate » (-2 pts : « play a role IN + N / V-ing » !).',
            rule: 'Préposition obligatoire : « play a role IN + V-ing ».' }
        ]
      },
      {
        id: 'oc-2',
        fr: 'Pourtant, la surpêche industrielle, la pollution plastique et le réchauffement des eaux menacent d’effondrement des écosystèmes marins déjà fragilisés.',
        hints: ['industrial overfishing', 'threaten ... with collapse', 'already weakened marine ecosystems'],
        model: 'Yet industrial overfishing, plastic pollution, and warming waters threaten already fragile marine ecosystems with collapse.',
        modelC2: 'Yet industrial overfishing, plastic pollution, and ocean warming are pushing already fragile marine ecosystems toward collapse.',
        checkpoints: [
          { label: '« surpêche industrielle » → industrial overfishing', pattern: /\bindustrial\s+overfishing\b/i },
          { label: '« pollution plastique » → plastic pollution (sans « the »)', pattern: /(^|[^a-z])(?!the\s+plastic\s+pollution)plastic\s+pollution\b/i },
          { label: '« effondrement » → collapse', pattern: /\bcollapse\b/i },
          { label: '« écosystèmes marins » → marine ecosystems', pattern: /\bmarine\s+ecosystems\b/i }
        ],
        segments: [
          { fr: 'menacent d’effondrement des écosystèmes marins déjà fragilisés', en: 'threaten already fragile marine ecosystems with collapse', variants: 'are pushing already weakened marine ecosystems toward collapse',
            trap: '✗ « threaten of collapse » (« threaten sb/sth WITH sth », jamais « of » !).',
            rule: 'Construction : « threaten X with Y » ou « push X toward collapse ».' }
        ]
      },
      {
        id: 'oc-3',
        fr: 'Adopté en 2023 après quinze ans de négociations, le traité des Nations unies sur la haute mer vise à protéger trente pour cent des eaux internationales d’ici 2030.',
        hints: ['adopted in 2023', 'UN High Seas Treaty', 'aims to protect 30 per cent ... by 2030'],
        model: 'Adopted in 2023 after fifteen years of negotiations, the United Nations High Seas Treaty aims to protect thirty per cent of international waters by 2030.',
        modelC2: 'Adopted in 2023 after fifteen years of talks, the UN High Seas Treaty seeks to safeguard thirty per cent of international waters by 2030.',
        checkpoints: [
          { label: '« traité sur la haute mer » → High Seas Treaty / treaty on the high seas', pattern: /\b(high\s+seas\s+treaty|treaty\s+on\s+the\s+high\s+seas)\b/i },
          { label: '« vise à protéger » → aims/seeks to protect/safeguard', pattern: /\b(aims|seeks)\s+to\s+(protect|safeguard)\b/i },
          { label: '« d’ici 2030 » → by 2030 (JAMAIS « until 2030 » pour une échéance !)', pattern: /\bby\s+2030\b/i }
        ],
        segments: [
          { fr: 'vise à protéger trente pour cent des eaux internationales d’ici 2030', en: 'aims to protect thirty per cent of international waters by 2030', variants: 'seeks to safeguard 30% of international waters by 2030',
            trap: '✗ « until 2030 » (-2 pts : « d’ici + date limite » = « BY + date » ; « until » signifie « jusqu’à » de manière continue !).',
            rule: 'Distinction capitale en thème : « by 2030 » (avant/au plus tard en 2030) ≠ « until 2030 » (jusqu’en 2030).' }
        ]
      },
      {
        id: 'oc-4',
        fr: 'Néanmoins, cet accord historique restera lettre morte si les grandes puissances maritimes refusent de financer sa mise en œuvre et de sanctionner le chalutage illégal.',
        hints: ['will remain a dead letter / toothless', 'refuse to fund its enforcement', 'illegal trawling'],
        model: 'Nevertheless, this historic agreement will remain a dead letter if major maritime powers refuse to fund its enforcement and penalise illegal trawling.',
        modelC2: 'Nonetheless, this landmark treaty will remain toothless unless major maritime powers commit to funding enforcement and cracking down on illegal trawling.',
        checkpoints: [
          { label: '« restera lettre morte » → will remain a dead letter / toothless / empty words', pattern: /\bwill\s+remain\s+(a\s+dead\s+letter|toothless|an\s+empty\s+promise|unfulfilled)\b/i },
          { label: '« si ... refusent » → if ... refuse / unless ... commit (présent dans la subordonnée !)', pattern: /\b(if\s+.{3,35}\s+refuse\s+to|unless\s+.{3,35}\s+(fund|commit))\b/i },
          { label: '« mise en œuvre / application » → enforcement / implementation', pattern: /\b(enforcement|implementation)\b/i },
          { label: '« chalutage / pêche illégale » → illegal trawling / illegal fishing', pattern: /\billegal\s+(trawling|fishing)\b/i }
        ],
        segments: [
          { fr: 'cet accord historique restera lettre morte', en: 'this historic agreement will remain a dead letter', variants: 'this landmark treaty will remain toothless',
            trap: '✗ « historical agreement » (subtile nuance : « historic » = qui fera date dans l’histoire ; « historical » = qui appartient au passé/à l’histoire !).',
            rule: 'Nuance C2 célèbre : « a historic treaty » (majeur) ≠ « a historical novel » (qui porte sur l’Histoire).' }
        ]
      }
    ]
  },

  {
    id: 'theme-vieillissement',
    title: 'Vieillissement démographique et financement des retraites',
    concours: 'Mines-Ponts',
    difficulty: '★★★',
    topic: 'Économie & Travail',
    estimatedMin: 18,
    grammarSummary: [
      'Lexique démographique exact : « ageing population », « birth rates », « life expectancy », « pension systems ».',
      'Verbe idiomatique : « to place / put severe strain on » (« mettre à rude épreuve »).',
      'Ne pas confondre « retirement » (la retraite, statut) et « pension » (la pension de retraite).'
    ],
    sentences: [
      {
        id: 'ag-1',
        fr: 'Confrontées simultanément à l’allongement de l’espérance de vie et à la chute de la natalité, la plupart des économies avancées vieillissent à un rythme sans précédent.',
        hints: ['faced simultaneously with rising life expectancy', 'falling birth rates', 'at an unprecedented pace'],
        model: 'Faced simultaneously with rising life expectancy and falling birth rates, most advanced economies are ageing at an unprecedented pace.',
        modelC2: 'Confronted with both lengthening life expectancy and plummeting birth rates, most advanced economies are ageing at an unprecedented rate.',
        checkpoints: [
          { label: '« espérance de vie » → life expectancy', pattern: /\blife\s+expectancy\b/i },
          { label: '« chute de la natalité » → falling/declining/plummeting birth rates', pattern: /\b(falling|declining|dropping|plummeting)\s+birth\s+rates?\b/i },
          { label: '« vieillissent » → are ageing / aging', pattern: /\bare\s+age?ing\b/i },
          { label: '« à un rythme sans précédent » → at an unprecedented pace/rate', pattern: /\bat\s+an\s+unprecedented\s+(pace|rate)\b/i }
        ],
        segments: [
          { fr: 'à la chute de la natalité', en: 'falling birth rates', variants: 'plummeting birth rates / declining fertility rates',
            trap: '✗ « the fall of natality » (calque français ! En anglais : « birth rate » ou « fertility rate »).',
            rule: 'On dit « AT a pace / rate » (jamais « to a pace »).' }
        ]
      },
      {
        id: 'ag-2',
        fr: 'Ce déséquilibre démographique fait peser une pression budgétaire croissante sur les systèmes de retraite par répartition et sur les hôpitaux publics.',
        hints: ['places mounting fiscal strain on', 'pay-as-you-go pension systems', 'public hospitals'],
        model: 'This demographic imbalance places mounting fiscal strain on pay-as-you-go pension systems and public hospitals.',
        modelC2: 'This demographic shift puts growing budgetary strain on pay-as-you-go pension schemes and public healthcare systems.',
        checkpoints: [
          { label: '« déséquilibre démographique » → demographic imbalance / shift', pattern: /\bdemographic\s+(imbalance|shift)\b/i },
          { label: '« fait peser une pression sur » → places/puts ... strain/pressure ON', pattern: /\b(places?|puts?)\s+[a-z\s]{0,20}(strain|pressure)\s+on\b/i },
          { label: '« systèmes de retraite » → pension systems / pension schemes', pattern: /\bpension\s+(systems|schemes)\b/i }
        ],
        segments: [
          { fr: 'les systèmes de retraite par répartition', en: 'pay-as-you-go pension systems', variants: 'state pension schemes',
            trap: '✗ « retreat systems » (faux-ami catastrophique : « retreat » = retraite militaire/spirituelle !).',
            rule: 'Retraite (fin de carrière) = « retirement » ; système de retraite = « pension system » ; par répartition = « pay-as-you-go ».' }
        ]
      },
      {
        id: 'ag-3',
        fr: 'S’il semble inévitable de relever progressivement l’âge de départ à la retraite, une telle réforme pénalise injustement les travailleurs exerçant des métiers pénibles.',
        hints: ['while raising the retirement age seems inevitable', 'such a reform unfairly penalises', 'physically demanding jobs'],
        model: 'While gradually raising the retirement age seems inevitable, such a reform unfairly penalises workers in physically demanding jobs.',
        modelC2: 'Although progressively raising the retirement age appears unavoidable, such a reform disproportionately penalises workers in strenuous occupations.',
        checkpoints: [
          { label: '« S’il semble » (concessif) → While / Although (pas « If » !)', pattern: /\b(while|although|though)\b/i },
          { label: '« relever l’âge de départ à la retraite » → raising the retirement age', pattern: /\braising\s+the\s+retirement\s+age\b/i },
          { label: '« une telle réforme » → such a reform (jamais « a such » !)', pattern: /\bsuch\s+a\s+reform\b/i },
          { label: '« métiers pénibles » → physically demanding / arduous / strenuous jobs', pattern: /\b(physically\s+demanding|arduous|strenuous|gruelling|hard)\s+(jobs|occupations|work)\b/i }
        ],
        segments: [
          { fr: 'relever progressivement l’âge de départ à la retraite', en: 'gradually raising the retirement age', variants: 'progressively increasing the state pension age',
            trap: '✗ « rising the retirement age » (-2 pts : « raise » est transitif, « rise » est intransitif !).',
            rule: 'Toujours « raise + COD » (raise taxes, raise the retirement age).' }
        ]
      },
      {
        id: 'ag-4',
        fr: 'Préserver la solidarité entre générations exigera donc autant d’imagination politique que de gains de productivité.',
        hints: ['preserving intergenerational solidarity', 'will require as much political imagination as', 'productivity gains'],
        model: 'Preserving solidarity between generations will therefore require as much political imagination as productivity gains.',
        modelC2: 'Safeguarding intergenerational solidarity will thus demand as much political ingenuity as productivity gains.',
        checkpoints: [
          { label: '« Préserver » (gérondif sujet) → Preserving / Safeguarding', pattern: /\b(preserving|safeguarding|maintaining)\b/i },
          { label: '« solidarité entre générations » → intergenerational solidarity / solidarity between generations', pattern: /\b(intergenerational\s+solidarity|solidarity\s+between\s+generations)\b/i },
          { label: '« autant de ... que de ... » → as much ... as', pattern: /\bas\s+much\b.+\bas\b/i },
          { label: '« gains de productivité » → productivity gains', pattern: /\bproductivity\s+gains\b/i }
        ],
        segments: [
          { fr: 'exigera donc autant d’imagination politique que de gains de productivité', en: 'will therefore require as much political imagination as productivity gains', variants: 'will thus demand as much political ingenuity as productivity gains',
            trap: '✗ « as many political imagination » (« imagination » est indénombrable → « as MUCH », jamais « as many » !).',
            rule: '« As much + indénombrable » ≠ « as many + pluriel dénombrable ».' }
        ]
      }
    ]
  },

  {
    id: 'theme-presse',
    title: 'Crise de la presse écrite et indépendance du journalisme',
    concours: 'X-ENS',
    difficulty: '★★★★',
    topic: 'Société & Démocratie',
    estimatedMin: 20,
    grammarSummary: [
      'Traduction de « en perte de vitesse / en déclin » et « recettes publicitaires » (« advertising revenue »).',
      'Usage précis de « to hold powerful figures to account ».',
      'Conditionnelle négative avec « Without ... » + conditionnel présent (« would struggle »).'
    ],
    sentences: [
      {
        id: 'pr-1',
        fr: 'Privée d’une grande part de ses recettes publicitaires au profit des géants numériques, la presse écrite traverse une crise existentielle depuis vingt ans.',
        hints: ['deprived of much of its advertising revenue', 'print press / newspapers', 'has been going through ... for twenty years'],
        model: 'Deprived of much of its advertising revenue by tech giants, the print press has been going through an existential crisis for twenty years.',
        modelC2: 'Stripped of a large share of its advertising revenue by digital giants, the print press has been weathering an existential crisis for two decades.',
        checkpoints: [
          { label: '« Privée de » → Deprived of / Stripped of', pattern: /\b(deprived|stripped)\s+of\b/i },
          { label: '« recettes publicitaires » → advertising revenue(s)', pattern: /\badvertising\s+revenues?\b/i },
          { label: 'Present Perfect + « for » : has been ... for twenty years / two decades', pattern: /\bhas\s+(been\s+)?[a-z]+(ing|ed)\b.+\bfor\s+(twenty\s+years|20\s+years|two\s+decades)\b/i }
        ],
        segments: [
          { fr: 'Privée d’une grande part de ses recettes publicitaires', en: 'Deprived of much of its advertising revenue', variants: 'Stripped of a large share of its ad revenue',
            trap: '✗ « publicitary recipes » (double faux-ami ! « publicitaire » = advertising ; « recettes » financières = revenue !).',
            rule: '« Revenue » (recettes) est le plus souvent indénombrable singulier en économie.' }
        ]
      },
      {
        id: 'pr-2',
        fr: 'Dans de nombreuses villes américaines, la fermeture des journaux locaux a créé de véritables déserts d’information où la corruption municipale passe inaperçue.',
        hints: ['closure of local newspapers', 'news deserts', 'goes unnoticed'],
        model: 'In many American towns, the closure of local newspapers has created genuine news deserts where municipal corruption goes unnoticed.',
        modelC2: 'Across numerous American towns, the shuttering of local papers has spawned vast news deserts where municipal corruption goes unchecked.',
        checkpoints: [
          { label: '« fermeture des journaux locaux » → closure/closing/shuttering of local newspapers/papers', pattern: /\b(closure|closing|shuttering)\s+of\s+local\s+(newspapers|papers)\b/i },
          { label: '« déserts d’information » → news deserts', pattern: /\bnews\s+deserts\b/i },
          { label: '« passe inaperçue » → goes unnoticed / goes unchecked', pattern: /\bgoes\s+(unnoticed|unchecked|unreported)\b/i }
        ],
        segments: [
          { fr: 'de véritables déserts d’information où la corruption municipale passe inaperçue', en: 'genuine news deserts where municipal corruption goes unnoticed', variants: 'vast news deserts where local corruption goes unchecked',
            trap: '✗ « passes unperceived » (calque français !).',
            rule: '« Passer inaperçu » = « go unnoticed » (verbe « go » + adjectif négatif : go unnoticed, go unchecked, go unanswered).' }
        ]
      },
      {
        id: 'pr-3',
        fr: 'Parallèlement, le rachat de rédactions historiques par de riches industriels fait craindre un affaiblissement durable de l’indépendance éditoriale.',
        hints: ['meanwhile / at the same time', 'acquisition / takeover of historic newsrooms', 'editorial independence'],
        model: 'Meanwhile, the takeover of historic newsrooms by wealthy industrialists raises fears of a lasting weakening of editorial independence.',
        modelC2: 'At the same time, the acquisition of storied newsrooms by billionaire tycoons sparks fears of a lasting erosion of editorial independence.',
        checkpoints: [
          { label: '« rachat » → takeover / acquisition / buyout', pattern: /\b(takeover|acquisition|buyout|purchase)\b/i },
          { label: '« rédactions » → newsrooms / newspapers', pattern: /\b(newsrooms|newspapers|editorial\s+teams)\b/i },
          { label: '« indépendance éditoriale » → editorial independence', pattern: /\beditorial\s+independence\b/i }
        ],
        segments: [
          { fr: 'le rachat de rédactions historiques par de riches industriels', en: 'the takeover of historic newsrooms by wealthy industrialists', variants: 'the acquisition of storied newsrooms by billionaire tycoons',
            trap: '✗ « the rebuy of redactions » (double barbarisme : rachat d’entreprise = takeover/acquisition ; rédaction = newsroom !).',
            rule: 'Vocabulaire médiatique indispensable : « newsroom » (rédaction), « editorial independence » (indépendance éditoriale).' }
        ]
      },
      {
        id: 'pr-4',
        fr: 'Sans un journalisme d’investigation solide capable d’obliger les puissants à rendre des comptes, aucune démocratie ne saurait prospérer durablement.',
        hints: ['without robust investigative journalism', 'hold the powerful to account', 'no democracy can lastingly thrive'],
        model: 'Without robust investigative journalism capable of holding the powerful to account, no democracy can lastingly thrive.',
        modelC2: 'Without fearless investigative journalism able to hold those in power to account, no democracy can thrive for long.',
        checkpoints: [
          { label: '« journalisme d’investigation » → investigative journalism', pattern: /\binvestigative\s+journalism\b/i },
          { label: '« obliger les puissants à rendre des comptes » → hold the powerful / those in power to account / accountable', pattern: /\bhold(ing)?\s+(the\s+powerful|those\s+in\s+power|powerful\s+figures)\s+(to\s+account|accountable)\b/i },
          { label: '« aucune démocratie ne saurait prospérer » → no democracy can/could thrive/flourish', pattern: /\bno\s+democracy\s+(can|could)\b.+\b(thrive|flourish|prosper)\b/i }
        ],
        segments: [
          { fr: 'capable d’obliger les puissants à rendre des comptes', en: 'capable of holding the powerful to account', variants: 'able to hold those in power accountable',
            trap: '✗ « the powerfuls » (-2 pts : un adjectif substantivé « the powerful / the rich / the poor » ne prend JAMAIS de -s !).',
            rule: '« The + adjectif » (the powerful, the affluent, the vulnerable) désigne un groupe entier et reste toujours INVARIABLE.' }
        ]
      }
    ]
  },

  {
    id: 'theme-agri',
    title: 'Agriculture intensive, pesticides et souveraineté alimentaire',
    concours: 'BCPST / CCINP',
    difficulty: '★★★',
    topic: 'Climat & Énergie',
    estimatedMin: 18,
    grammarSummary: [
      'Traduction de « nourrir une population mondiale en hausse » et « au prix de » (« at the cost of »).',
      'Double contrainte avec « caught between A and B » (« pris en étau entre »).',
      'Verbe « to reconcile A with B » (« concilier A et B »).'
    ],
    sentences: [
      {
        id: 'ag2-1',
        fr: 'Depuis la Seconde Guerre mondiale, l’agriculture intensive a permis de nourrir des milliards d’êtres humains, mais au prix d’une dégradation alarmante des sols.',
        hints: ['since the Second World War', 'has made it possible to feed', 'at the cost of alarming soil degradation'],
        model: 'Since the Second World War, intensive farming has made it possible to feed billions of human beings, yet at the cost of alarming soil degradation.',
        modelC2: 'Since the Second World War, intensive agriculture has enabled the world to feed billions of people, albeit at the cost of alarming soil degradation.',
        checkpoints: [
          { label: '« Depuis la Seconde Guerre mondiale » + Present Perfect : Since World War II / the Second World War ... has', pattern: /\bsince\s+(the\s+second\s+world\s+war|world\s+war\s+(ii|two))\b.+\bhas\b/i },
          { label: '« a permis de nourrir » → has made it possible to feed / has enabled ... to feed (pas « has allowed to feed » !)', pattern: /\b(has\s+made\s+it\s+possible\s+to\s+feed|has\s+enabled\s+.{2,20}\s+to\s+feed|has\s+fed)\b/i },
          { label: '« au prix de » → at the cost of / at the price of', pattern: /\bat\s+the\s+(cost|price)\s+of\b/i },
          { label: '« dégradation des sols » → soil degradation', pattern: /\bsoil\s+degradation\b/i }
        ],
        segments: [
          { fr: 'a permis de nourrir des milliards d’êtres humains', en: 'has made it possible to feed billions of human beings', variants: 'has enabled humanity to feed billions of people',
            trap: '✗ « has allowed to feed » (-2 pts : sans COD, JAMAIS « allow to + V » ! Utilisez « make it possible to + V » ou ajoutez un COD « enable humanity to »).',
            rule: 'Piège classique de « permettre de » sans complément de personne.' },
          { fr: 'mais au prix d’une dégradation alarmante des sols', en: 'yet at the cost of alarming soil degradation', variants: 'albeit at the cost of severe soil degradation',
            trap: '✗ « an alarming degradation » est toléré mais « soil degradation » sans « a » est plus fluide.',
            rule: '« Albeit » + groupe prépositionnel (« albeit at the cost of ») est un marqueur C2 imparable.' }
        ]
      },
      {
        id: 'ag2-2',
        fr: 'L’usage massif de pesticides de synthèse décime les insectes pollinisateurs dont dépend pourtant la majorité de nos cultures vivrières.',
        hints: ['heavy use of synthetic pesticides', 'is decimating pollinating insects', 'on which ... depend'],
        model: 'The heavy use of synthetic pesticides is decimating the pollinating insects on which most of our food crops nevertheless depend.',
        modelC2: 'Widespread reliance on synthetic pesticides is wiping out the pollinators upon which the majority of our food crops depend.',
        checkpoints: [
          { label: '« pesticides de synthèse » → synthetic pesticides', pattern: /\bsynthetic\s+pesticides\b/i },
          { label: '« pollinisateurs » → pollinators / pollinating insects', pattern: /\b(pollinators|pollinating\s+insects)\b/i },
          { label: '« dont dépend » → on/upon which ... depend (pas « of which » !)', pattern: /\b(on|upon)\s+which\b.+\bdepend\b|\bthat\b.+\bdepend\s+on\b/i },
          { label: '« cultures vivrières » → food crops', pattern: /\bfood\s+crops\b/i }
        ],
        segments: [
          { fr: 'les insectes pollinisateurs dont dépend pourtant la majorité de nos cultures', en: 'the pollinating insects on which most of our food crops nevertheless depend', variants: 'the pollinators upon which the majority of our food crops depend',
            trap: '✗ « of which depend » (-2 pts : « depend ON », donc le pronom relatif est « ON WHICH » !).',
            rule: 'En anglais, la préposition du verbe (« depend ON ») se place soit devant « which » (registre soutenu : « on which ... depend »), soit en fin de relative.' }
        ]
      },
      {
        id: 'ag2-3',
        fr: 'Pris en étau entre la concurrence internationale et des normes environnementales plus strictes, de nombreux agriculteurs peinent aujourd’hui à vivre dignement de leur travail.',
        hints: ['caught between international competition and', 'stricter environmental standards', 'struggle to make a decent living'],
        model: 'Caught between international competition and stricter environmental standards, many farmers today struggle to make a decent living from their work.',
        modelC2: 'Squeezed between global competition and tighter environmental standards, many farmers now struggle to earn a decent living.',
        checkpoints: [
          { label: '« Pris en étau entre » → Caught/Squeezed between ... and', pattern: /\b(caught|squeezed|trapped)\s+between\b.+\band\b/i },
          { label: '« normes environnementales plus strictes » → stricter/tighter environmental standards/rules', pattern: /\b(stricter|tighter|tougher)\s+environmental\s+(standards|rules|regulations)\b/i },
          { label: '« vivre dignement de son travail » → make/earn a decent living', pattern: /\b(make|earn)\s+a\s+decent\s+living\b/i }
        ],
        segments: [
          { fr: 'peinent aujourd’hui à vivre dignement de leur travail', en: 'today struggle to make a decent living from their work', variants: 'now struggle to earn a decent living',
            trap: '✗ « live worthily of their work » (calque français !).',
            rule: '« Gagner sa vie / vivre de son travail » = « make / earn a (decent) living ».' }
        ]
      },
      {
        id: 'ag2-4',
        fr: 'Réconcilier souveraineté alimentaire et protection de la biodiversité suppose donc d’accompagner financièrement la transition vers l’agroécologie.',
        hints: ['reconciling food sovereignty with', 'requires financially supporting', 'transition to agroecology'],
        model: 'Reconciling food sovereignty with biodiversity protection therefore requires financially supporting the transition to agroecology.',
        modelC2: 'Reconciling food sovereignty with the preservation of biodiversity thus entails backing the shift toward agroecology financially.',
        checkpoints: [
          { label: '« Réconcilier A et B » → Reconciling A with/and B', pattern: /\breconciling\s+food\s+(sovereignty|security)\s+(with|and)\b/i },
          { label: '« suppose d’accompagner » → requires/entails supporting/backing (V-ing !)', pattern: /\b(requires|entails|means|demands)\s+(financially\s+)?(supporting|backing|funding)\b/i },
          { label: '« agroécologie » → agroecology', pattern: /\bagroecology\b/i }
        ],
        segments: [
          { fr: 'Réconcilier souveraineté alimentaire et protection de la biodiversité', en: 'Reconciling food sovereignty with biodiversity protection', variants: 'Reconciling food security with the preservation of biodiversity',
            trap: '✗ « To reconcile ... supposes to accompany » (triple faute : gérondif sujet, faux-ami « suppose », calque « accompany » !).',
            rule: '« Accompagner financièrement » = « financially support / back / fund » (jamais « accompany » qui signifie aller physiquement avec quelqu’un).' }
        ]
      }
    ]
  },

  {
    id: 'theme-science-confiance',
    title: 'Science, expertise et montée du populisme anti-scientifique',
    concours: 'X-ENS / Mines-Ponts',
    difficulty: '★★★★',
    topic: 'Géopolitique & Droit',
    estimatedMin: 20,
    grammarSummary: [
      'Inversion négative C2 en tête de phrase : « Seldom have scientists faced... ».',
      'Vocabulaire épistémologique : « peer-reviewed », « scientific consensus », « to cherry-pick ».',
      'Emploi de « far from being » et « scientific literacy ».'
    ],
    sentences: [
      {
        id: 'sc-t1',
        fr: 'Rarement les scientifiques ont-ils été confrontés à une défiance aussi virulente alors même que la recherche progresse à une vitesse vertigineuse.',
        hints: ['Seldom have scientists faced', 'such fierce distrust', 'even as research advances at breakneck speed'],
        model: 'Seldom have scientists faced such fierce distrust, even as research advances at a dizzying pace.',
        modelC2: 'Seldom have scientists confronted such vehement distrust, even as research progresses at breakneck speed.',
        checkpoints: [
          { label: 'Inversion obligatoire après « Seldom / Rarely » : Seldom HAVE scientists faced', pattern: /\b(seldom|rarely)\s+have\s+scientists\s+(faced|confronted|been\s+confronted)\b/i },
          { label: '« une défiance aussi virulente » → such fierce/vehement/virulent distrust', pattern: /\bsuch\s+(fierce|vehement|virulent|intense|acute)\s+(distrust|mistrust)\b/i },
          { label: '« à une vitesse vertigineuse » → at a dizzying/breakneck pace/speed', pattern: /\bat\s+(a\s+)?(dizzying|breakneck|staggering)\s+(pace|speed)\b/i }
        ],
        segments: [
          { fr: 'Rarement les scientifiques ont-ils été confrontés à', en: 'Seldom have scientists faced', variants: 'Rarely have scientists been confronted with',
            trap: '✗ « Rarely scientists have faced » (-2 pts : oubli de l’inversion sujet-auxiliaire après un adverbe restrictif en tête de phrase !).',
            rule: 'Adverbe négatif/restrictif initial (Seldom, Rarely, Never, Not only) → INVERSION OBLIGATOIRE (« Seldom HAVE scientists faced »).' },
          { fr: 'à une défiance aussi virulente', en: 'such fierce distrust', variants: 'such vehement mistrust',
            trap: '✗ « a so fierce distrust » (-2 pts : « distrust » est indénombrable, et devant un GN on emploie « SUCH », jamais « so » !).',
            rule: '« So + adjectif seul » (so fierce) ≠ « Such + (a) + adj + nom » (such fierce distrust).' }
        ]
      },
      {
        id: 'sc-t2',
        fr: 'Sur les réseaux sociaux, les théories complotistes exploitent habilement le doute méthodique qui constitue pourtant le cœur même de la démarche scientifique.',
        hints: ['conspiracy theories', 'skilfully exploit', 'methodical doubt', 'the very heart of the scientific method'],
        model: 'On social media, conspiracy theories skilfully exploit the methodical doubt that nevertheless lies at the very heart of the scientific method.',
        modelC2: 'On social media, conspiracy theories deftly weaponise the methodical doubt that sits at the very core of scientific inquiry.',
        checkpoints: [
          { label: '« théories complotistes » → conspiracy theories', pattern: /\bconspiracy\s+theories\b/i },
          { label: '« le doute méthodique » → methodical doubt', pattern: /\bmethodical\s+doubt\b/i },
          { label: '« le cœur même de » → the very heart/core of', pattern: /\bthe\s+very\s+(heart|core)\s+of\b/i },
          { label: '« démarche scientifique » → scientific method / scientific inquiry', pattern: /\bscientific\s+(method|inquiry|process)\b/i }
        ],
        segments: [
          { fr: 'exploitent habilement le doute méthodique', en: 'skilfully exploit the methodical doubt', variants: 'deftly weaponise the methodical doubt',
            trap: '✗ « exploit skilfully » (l’adverbe se place avant le verbe principal, jamais entre le verbe et son COD !).',
            rule: '« To weaponise » (instrumentaliser comme une arme) est très courant dans The Economist et The Guardian.' }
        ]
      },
      {
        id: 'sc-t3',
        fr: 'Certains dirigeants populistes n’hésitent plus à discréditer les études évaluées par les pairs dès lors que leurs conclusions contredisent leur programme politique.',
        hints: ['no longer hesitate to discredit', 'peer-reviewed studies', 'whenever their findings contradict'],
        model: 'Some populist leaders no longer hesitate to discredit peer-reviewed studies whenever their findings contradict their political agenda.',
        modelC2: 'Certain populist leaders no longer shy away from disparaging peer-reviewed research whenever its findings clash with their political agenda.',
        checkpoints: [
          { label: '« n’hésitent plus à » → no longer hesitate / shy away from', pattern: /\bno\s+longer\s+(hesitate\s+to|shy\s+away\s+from)\b/i },
          { label: '« études évaluées par les pairs » → peer-reviewed studies / research', pattern: /\bpeer[-\s]reviewed\s+(studies|research|papers)\b/i },
          { label: '« programme politique » → political agenda / programme / platform', pattern: /\bpolitical\s+(agenda|programme|program|platform)\b/i }
        ],
        segments: [
          { fr: 'les études évaluées par les pairs', en: 'peer-reviewed studies', variants: 'peer-reviewed research',
            trap: '✗ « studies evaluated by the pairs » (faux-ami : pair = PEER ; « pair » = paire de chaussures !).',
            rule: 'Orthographe impérative : « peer-reviewed » (avec « ee »).' }
        ]
      },
      {
        id: 'sc-t4',
        fr: 'Pour rétablir la confiance, les chercheurs doivent non seulement vulgariser leurs travaux avec humilité, mais aussi rappeler ce que la science sait et ce qu’elle ignore encore.',
        hints: ['to restore trust', 'not only communicate / popularise their work with humility', 'what science knows and what it still does not know'],
        model: 'To restore trust, researchers must not only popularise their work with humility, but also recall what science knows and what it still does not know.',
        modelC2: 'To rebuild public trust, researchers must not only communicate their findings with humility, but also clearly distinguish what science knows from what remains unknown.',
        checkpoints: [
          { label: '« rétablir la confiance » → restore/rebuild (public) trust', pattern: /\b(restore|rebuild)\s+(public\s+)?trust\b/i },
          { label: '« non seulement ... mais aussi » → not only ... but also', pattern: /\bnot\s+only\b.+\bbut\s+also\b/i },
          { label: '« avec humilité » → with humility / humbly', pattern: /\b(with\s+humility|humbly)\b/i },
          { label: '« ce qu’elle ignore encore » → what it still does not know / what remains unknown (pas « ignores » !)', pattern: /\b(what\s+it\s+still\s+does\s+not\s+know|what\s+remains\s+unknown|what\s+is\s+still\s+unknown)\b/i }
        ],
        segments: [
          { fr: 'vulgariser leurs travaux avec humilité', en: 'popularise their work with humility', variants: 'communicate their findings humbly',
            trap: '✗ « vulgarize their works » (faux-ami ! « vulgarize » est souvent péjoratif = rendre vulgaire ; « work » scientifique est indénombrable → « their work / their findings » !).',
            rule: 'Pour « vulgariser la science », préférez « popularise science » ou « make their findings accessible ».' },
          { fr: 'ce que la science sait et ce qu’elle ignore encore', en: 'what science knows and what it still does not know', variants: 'what science knows from what remains unknown',
            trap: '✗ « what it still ignores » (-2 pts : FAUX-AMI MAJEUR ! « to ignore » = faire exprès de ne pas prêter attention ; « ignorer » au sens de ne pas savoir = « not know / be unaware of » !).',
            rule: 'Un des faux-amis les plus testés aux écrits X-ENS et Mines-Ponts !' }
        ]
      }
    ]
  }
];

// =========================================================================
// DONNÉES PÉDAGOGIQUES CPGE — PARTIE 2 : COMPRÉHENSION ÉCRITE & RÉDACTION
// =========================================================================

const READING_TEXTS = [
  {
    id: 'read-ai-energy',
    title: 'The Hidden Energy Cost of the AI Boom',
    subtitle: 'As tech giants race to build ever larger models, their appetite for electricity is colliding with national climate targets.',
    source: 'Adapté du style The Economist · Science & Énergie',
    concours: 'Centrale-Supélec / Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'For years, digital technology cultivated an aura of weightlessness. Emails replaced paper, streaming supplanted plastic discs, and the very word “cloud” conjured an ethereal realm detached from physical constraints. The explosive rise of generative artificial intelligence has shattered that illusion. Behind every effortless chat prompt or synthetic image lies a sprawling warehouse packed with power-hungry graphics chips, cooled by millions of litres of water every week.',
      'According to projections from the International Energy Agency, electricity demand from data centres could more than double by 2028, rivaling the annual consumption of a mid-sized European nation. A single query to a frontier language model consumes roughly ten times as much electricity as a conventional web search. Worse still, this surge arrives just as power grids are already straining to accommodate heat pumps, electric vehicles, and the rapid retirement of coal-fired stations.',
      'Silicon Valley’s leading firms insist that innovation will eventually solve the problem it helped create. They point to bespoke nuclear deals—including plans to restart mothballed reactors—as well as specialised chips that deliver far more computation per watt. Some executives go further, claiming that AI will optimize grid management and discover breakthrough battery chemistries, thereby offsetting its own carbon footprint several times over.',
      'Energy economists, however, urge a healthy dose of scepticism. History suggests that efficiency gains rarely shrink overall consumption: when computation becomes cheaper and cleaner, firms simply train larger models and embed them into every mundane task—a phenomenon known as Jevons’ paradox. Unless regulators mandate transparent reporting of energy use and tie data-centre expansion to genuinely new clean-power capacity, the digital revolution risks cannibalising the very electrons needed to decarbonise heavy industry.'
    ],
    glossary: [
      { term: 'conjured', fr: 'évoquait / faisait surgir dans l’esprit' },
      { term: 'sprawling', fr: 'tentaculaire / s’étendant à perte de vue' },
      { term: 'straining to accommodate', fr: 'peinant à absorber / supporter' },
      { term: 'mothballed reactors', fr: 'réacteurs mis sous cocon / mis en sommeil' },
      { term: 'Jevons’ paradox', fr: 'paradoxe de Jevons (effet rebond : plus d’efficacité entraîne plus de consommation)' }
    ],
    questions: [
      {
        type: 'mcq',
        badge: 'Compréhension fine',
        paraRef: 0,
        prompt: 'Why does the author mention the word “cloud” in paragraph 1?',
        options: [
          'To explain how water cooling systems recycle evaporated moisture inside data centres.',
          'To highlight the deceptive impression that digital services have virtually no material footprint.',
          'To praise tech companies for reducing paper and plastic waste over the past decade.',
          'To suggest that generative AI operates differently from earlier cloud-computing networks.'
        ],
        correct: 1,
        explanation: 'Dans [§1], le mot « cloud » illustre l’illusion d’immatérialité (« aura of weightlessness », « ethereal realm ») que l’essor énergivore de l’IA vient briser (« shattered that illusion »). Les options A et D déforment le texte ; l’option C prend au premier degré ce qui n’est qu’un contraste rhétorique.'
      },
      {
        type: 'mcq',
        badge: 'Inférence',
        paraRef: 1,
        prompt: 'What makes the rising electricity demand of data centres particularly problematic according to paragraph 2?',
        options: [
          'Data centres exclusively rely on coal-fired power stations that cannot be upgraded.',
          'Conventional web searches are simultaneously increasing tenfold worldwide.',
          'It coincides with other major electrification needs that are already putting pressure on power grids.',
          'The International Energy Agency lacks reliable metrics to forecast consumption beyond 2028.'
        ],
        correct: 2,
        explanation: 'L’expression « Worse still, this surge arrives just as power grids are already straining to accommodate heat pumps, electric vehicles... » dans [§2] montre un effet de concurrence simultanée sur des réseaux électriques déjà tendus.'
      },
      {
        type: 'mcq',
        badge: 'Vocabulaire en contexte',
        paraRef: 2,
        prompt: 'In paragraph 3, the adjective “mothballed” (reactors) is closest in meaning to:',
        options: [
          'permanently dismantled due to safety incidents',
          'newly designed using experimental fusion technology',
          'temporarily shut down and kept in reserve',
          'heavily subsidized by European governments'
        ],
        correct: 2,
        explanation: '« To mothball » (littéralement « mettre dans la naphtaline ») signifie mettre hors service tout en conservant en état de pouvoir être redémarré — confirmé par le contexte « plans to restart mothballed reactors » [§3].'
      },
      {
        type: 'mcq',
        badge: 'Ton & Implicite',
        paraRef: 3,
        prompt: 'How can the author’s overall stance toward Silicon Valley’s climate promises best be described?',
        options: [
          'Enthusiastic endorsement of tech-led nuclear innovation',
          'Measured scepticism calling for binding regulatory oversight',
          'Outright hostility demanding a global ban on generative AI',
          'Detached neutrality presenting no clear conclusion'
        ],
        correct: 1,
        explanation: 'Dans [§4], l’auteur invoque le paradoxe de Jevons pour tempérer l’optimisme des géants de la tech et conclut sur la nécessité de règles contraignantes (« Unless regulators mandate transparent reporting... ») — sans pour autant demander l’interdiction de l’IA.'
      },
      {
        type: 'tfng',
        badge: 'Vrai / Faux / Non mentionné',
        paraRef: 3,
        prompt: 'Statement: According to energy economists cited in the article, making AI chips more energy-efficient will automatically decrease total data-centre power consumption.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. Dans [§4], les économistes affirment exactement l’inverse grâce au paradoxe de Jevons : « efficiency gains rarely shrink overall consumption: when computation becomes cheaper and cleaner, firms simply train larger models... ».'
      }
    ],
    openQuestion: {
      prompt: 'In your own words (35–55 words), explain the tension described in the article between AI expansion and climate goals, and mention the safeguard the author recommends.',
      minWords: 35,
      maxWords: 55,
      criteria: [
        'Mentionner la forte consommation énergétique de l’IA qui entre en concurrence avec l’électrification/décarbonation existante.',
        'Évoquer la limite des gains d’efficacité (effet rebond / paradoxe de Jevons).',
        'Citer la régulation préconisée (transparence énergétique et lien avec de nouvelles capacités bas-carbone).'
      ],
      modelAnswer: 'Rapid AI growth demands vast amounts of electricity, competing with existing decarbonisation efforts on already strained grids. Because higher chip efficiency often triggers greater overall usage rather than savings, the author contends that regulators must enforce transparent energy reporting and link new data centres to genuinely additional clean-power capacity.',
      modelNote: '49 mots · Zéro copier-coller : reformulation complète (« vast amounts of electricity », « triggers greater overall usage », « enforce » au lieu de « mandate »).'
    }
  },

  {
    id: 'read-15min-city',
    title: 'Why Cities Are Rethinking the “15-Minute” Ideal',
    subtitle: 'Urban planners hail walkable neighbourhoods as a blueprint for greener living—yet equity concerns threaten to turn the concept into a luxury enclave.',
    source: 'Adapté du style The Guardian · Urbanisme & Société',
    concours: 'X-ENS / CCINP',
    readTime: '4 min',
    paragraphs: [
      'Popularised during the Covid-19 lockdowns, the “15-minute city” promises a disarmingly simple antidote to urban alienation: every resident should be able to reach schools, clinics, parks, and grocery shops within a quarter-hour walk or bike ride. Cities from Paris to Melbourne swiftly embraced the slogan, turning car lanes into cycleways and converting asphalt squares into shaded pedestrian plazas.',
      'Early indicators in central districts look undeniably encouraging. Pedestrian footfall has surged, local bakeries report livelier trade, and nitrogen-dioxide readings along major avenues have dropped measurably. Yet beneath the glossy before-and-after photographs lies a thornier sociological reality: proximity has rapidly become a premium commodity.',
      'As inner neighbourhoods grow quieter, greener, and more desirable, landlords raise rents accordingly. Teachers, nurses, and delivery workers—the very people who keep a city functioning—increasingly find themselves priced out to outer suburbs where public transit remains infrequent and car ownership is not a lifestyle choice, but an economic necessity. For them, traffic restrictions in the core feel less like ecological enlightenment than a subtle form of geographic exclusion.',
      'Urban sociologists stress that the flaw lies not in the 15-minute vision itself, but in pursuing street redesign without parallel housing policy. Vienna’s experience offers a sobering contrast: by pairing pedestrianisation with extensive municipal housing, the Austrian capital has kept central districts socially mixed. Without robust rent protection and ambitious suburban transit investment, critics warn, the green city risks becoming a serene playground reserved for the affluent.'
    ],
    glossary: [
      { term: 'disarmingly simple', fr: 'd’une simplicité désarmante' },
      { term: 'footfall', fr: 'fréquentation piétonne' },
      { term: 'priced out', fr: 'évincé par la hausse des prix' },
      { term: 'sobering contrast', fr: 'contraste qui donne à réfléchir' },
      { term: 'the affluent', fr: 'les catégories aisées' }
    ],
    questions: [
      {
        type: 'mcq',
        badge: 'Compréhension fine',
        paraRef: 1,
        prompt: 'What paradox does the author underline in paragraph 2?',
        options: [
          'Local shops have lost customers since car lanes were converted into bike paths.',
          'Air quality failed to improve despite heavy municipal spending on pedestrian plazas.',
          'The visible environmental success of walkable centres has inadvertently driven up their financial exclusivity.',
          'Most residents prefer driving to suburban malls rather than shopping in their own neighbourhood.'
        ],
        correct: 2,
        explanation: '[§2] souligne les bénéfices réels (baisse du NO₂, commerce local dynamique) mais introduit aussitôt le revers de la médaille : « proximity has rapidly become a premium commodity ».'
      },
      {
        type: 'mcq',
        badge: 'Inférence',
        paraRef: 2,
        prompt: 'Why do outer-suburb residents often resent inner-city traffic restrictions?',
        options: [
          'Because they are ideologically opposed to cycling and pedestrian zones.',
          'Because inadequate public transport leaves them dependent on cars after high rents pushed them out of the centre.',
          'Because they wish to convert suburban parks into highways.',
          'Because essential workers receive tax rebates for driving petrol vehicles.'
        ],
        correct: 1,
        explanation: 'Dans [§3], l’auteur explique que les travailleurs essentiels sont repoussés (« priced out ») vers des banlieues mal desservies où la voiture est une nécessité économique, rendant les restrictions perçues comme une exclusion géographique.'
      },
      {
        type: 'mcq',
        badge: 'Vocabulaire en contexte',
        paraRef: 1,
        prompt: 'In paragraph 2, “thornier” (sociological reality) means:',
        options: [
          'more visually appealing',
          'more complex and difficult to resolve',
          'more outdated and irrelevant',
          'easier to measure statistically'
        ],
        correct: 1,
        explanation: '« Thorny » (littéralement « épineux ») signifie délicat, complexe et difficile à régler.'
      },
      {
        type: 'mcq',
        badge: 'Rôle d’un exemple',
        paraRef: 3,
        prompt: 'Why does the author cite Vienna in paragraph 4?',
        options: [
          'To prove that the 15-minute city model only works in small historic towns.',
          'To show that urban greening can remain socially inclusive when paired with strong public housing policies.',
          'To argue that Austria has banned private landlords from raising rents.',
          'To illustrate why Paris and Melbourne abandoned pedestrianisation.'
        ],
        correct: 1,
        explanation: 'Dans [§4], Vienne sert de contre-exemple constructif : associer piétonnisation et parc étendu de logements municipaux (« extensive municipal housing ») préserve la mixité sociale.'
      },
      {
        type: 'tfng',
        badge: 'Vrai / Faux / Non mentionné',
        paraRef: 0,
        prompt: 'Statement: The article states that Melbourne has invested more public funds in cycleways than Paris since 2020.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 2,
        explanation: 'NON MENTIONNÉ (Not Given). [§1] cite simplement Paris et Melbourne comme deux exemples de villes ayant adopté le concept, sans jamais comparer leurs budgets ! Piège classique d’extrapolation.'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, summarize why the 15-minute city can deepen social inequalities and how municipalities can prevent this drift.',
      minWords: 35,
      maxWords: 55,
      criteria: [
        'Expliquer le mécanisme de gentrification (hausse des loyers repoussant les travailleurs modestes en périphérie).',
        'Mentionner la dépendance automobile subie en banlieue mal desservie.',
        'Indiquer les deux leviers politiques cités : logement social/encadrement des loyers + transports en banlieue.'
      ],
      modelAnswer: 'Making central neighbourhoods greener raises housing prices, forcing essential workers into poorly connected suburbs where cars remain indispensable. To prevent walkable districts from becoming enclaves for the wealthy, cities must pair street redesign with affordable public housing, rent safeguards, and upgraded suburban transit networks.',
      modelNote: '44 mots · Structure causale limpide, lexique C1/C2 précis (« enclaves for the wealthy », « rent safeguards », « upgraded transit networks »).'
    }
  },

  {
    id: 'read-crispr',
    title: 'CRISPR at Ten: Promise, Peril, and the Price Tag',
    subtitle: 'A decade after gene-editing tools entered laboratories, the first approved cures expose a stark gap between scientific triumph and equitable access.',
    source: 'Adapté du style Nature · Bioéthique & Santé',
    concours: 'BCPST / X-ENS',
    readTime: '4 min',
    paragraphs: [
      'Barely ten years after biologists demonstrated that the bacterial defence system known as CRISPR could be reprogrammed to cut DNA with pinpoint precision, the technology has crossed a historic threshold. Regulators in Britain and the United States recently approved the world’s first CRISPR-based therapy for sickle-cell disease, a painful inherited blood disorder that afflicts millions globally. For clinical trial participants who once spent months in hospital wards, a single infusion has yielded near-complete remission.',
      'Yet the celebrations inside research institutes have been tempered by an uncomfortable arithmetic. The newly approved treatment carries a list price exceeding $2 million per patient and requires weeks of specialised bone-marrow conditioning in advanced hospitals. Crucially, more than three-quarters of sickle-cell sufferers live in sub-Saharan Africa, where annual public health spending per citizen often falls below $50. A breakthrough celebrated as a triumph for humanity thus remains entirely out of reach for the overwhelming majority of those who need it most.',
      'Scientists are now racing to develop next-generation “in vivo” delivery methods—injections capable of editing stem cells directly inside the body without arduous hospital stays. Should such techniques succeed, manufacturing costs could plummet by an order of magnitude within a decade. Still, technical ingenuity alone rarely guarantees fair distribution; patent regimes and pharmaceutical pricing models remain decisive.',
      'Meanwhile, public anxiety persists over a distinct frontier: heritable germline editing, which alters embryos in ways passed down to future generations. Most bioethicists draw a sharp ethical line between somatic therapies that heal an existing patient and enhancements aimed at engineering desired traits. Preserving public trust in gene medicine, they argue, depends on pairing transparent international rules with a genuine commitment to making life-saving cures globally affordable.'
    ],
    glossary: [
      { term: 'pinpoint precision', fr: 'une précision chirurgicale' },
      { term: 'sickle-cell disease', fr: 'la drépanocytose' },
      { term: 'tempered by', fr: 'tempéré / nuancé par' },
      { term: 'an order of magnitude', fr: 'un ordre de grandeur (facteur 10)' },
      { term: 'heritable germline editing', fr: 'édition germinale transmissible à la descendance' }
    ],
    questions: [
      {
        type: 'mcq',
        badge: 'Compréhension fine',
        paraRef: 1,
        prompt: 'What is the central irony highlighted in paragraph 2?',
        options: [
          'British regulators approved the drug before American clinical trials had concluded.',
          'The vast majority of patients suffering from sickle-cell disease live in regions completely unable to afford the new cure.',
          'Bone-marrow conditioning has proven ineffective for patients outside Europe and North America.',
          'Research institutes refused to disclose the manufacturing cost of the therapy.'
        ],
        correct: 1,
        explanation: '[§2] oppose le prix de plus de 2 millions de dollars aux réalités démographiques : plus des trois quarts des malades vivent en Afrique subsaharienne, où les dépenses publiques de santé par habitant sont souvent inférieures à 50 $ par an.'
      },
      {
        type: 'mcq',
        badge: 'Inférence',
        paraRef: 2,
        prompt: 'According to paragraph 3, why might “in vivo” delivery methods not be enough by themselves to ensure global equity?',
        options: [
          'Because editing stem cells directly inside the body is banned in most developing countries.',
          'Because intellectual property rules and drug pricing structures also determine who gets access.',
          'Because the technology will take at least fifty years to reduce costs.',
          'Because patients prefer longer hospital stays for safety reasons.'
        ],
        correct: 1,
        explanation: 'La dernière phrase de [§3] est explicite : « Still, technical ingenuity alone rarely guarantees fair distribution; patent regimes and pharmaceutical pricing models remain decisive. »'
      },
      {
        type: 'mcq',
        badge: 'Vocabulaire en contexte',
        paraRef: 2,
        prompt: 'In paragraph 3, the verb “plummet” is closest in meaning to:',
        options: [
          'fluctuate unpredictably',
          'stagnate temporarily',
          'fall sharply and rapidly',
          'rise gradually'
        ],
        correct: 2,
        explanation: '« To plummet » = chuter brutalement / dégringoler (antonyme de « to soar / skyrocket »).'
      },
      {
        type: 'mcq',
        badge: 'Distinction conceptuelle',
        paraRef: 3,
        prompt: 'What distinction do most bioethicists emphasize in paragraph 4?',
        options: [
          'Between public hospitals and private pharmaceutical firms.',
          'Between treating an individual patient’s disease (somatic) and making heritable genetic modifications or enhancements.',
          'Between bacterial DNA and human blood cells.',
          'Between British and American regulatory agencies.'
        ],
        correct: 1,
        explanation: '[§4] oppose clairement les thérapies somatiques (« somatic therapies that heal an existing patient ») à l’édition germinale transmissible et à l’augmentation humaine (« enhancements aimed at engineering desired traits »).'
      },
      {
        type: 'tfng',
        badge: 'Vrai / Faux / Non mentionné',
        paraRef: 0,
        prompt: 'Statement: Clinical trial participants treated with the newly approved CRISPR infusion achieved near-complete remission from sickle-cell disease.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§1] l’affirme directement : « For clinical trial participants who once spent months in hospital wards, a single infusion has yielded near-complete remission. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain the two main challenges facing CRISPR medicine beyond pure scientific efficacy.',
      minWords: 35,
      maxWords: 55,
      criteria: [
        'Défi 1 : l’accès équitable / le coût prohibitif (2 M$, infrastructure lourde, brevets) excluant les pays les plus touchés.',
        'Défi 2 : l’encadrement éthique (distinction entre soin somatique et modification germinale / augmentation humaine).'
      ],
      modelAnswer: 'Beyond clinical efficacy, CRISPR faces two formidable hurdles. First, prohibitive pricing, complex hospital procedures, and patent rules keep life-saving cures inaccessible to most patients in low-income nations. Second, maintaining public trust requires strict international boundaries separating somatic disease treatment from heritable embryo editing and non-medical enhancement.',
      modelNote: '47 mots · Organisation binaire (« First... Second... ») limpide et parfaitement calibrée pour Centrale/Mines.'
    }
  },

  {
    id: 'read-industrial',
    title: 'The Quiet Return of Industrial Policy',
    subtitle: 'After four decades of free-market orthodoxy, Western capitals are once again picking strategic winners—at considerable fiscal risk.',
    source: 'Adapté du style Financial Times · Économie & Géopolitique',
    concours: 'Mines-Ponts / Centrale-Supélec',
    readTime: '4 min',
    paragraphs: [
      'For nearly forty years following the Thatcher-Reagan era, “industrial policy” was almost a dirty phrase in Western finance ministries. Conventional wisdom held that governments were notoriously inept at picking corporate winners, and that global supply chains—guided by comparative advantage—would reliably deliver microchips, pharmaceuticals, and solar panels to whichever nation bid the lowest price.',
      'Three successive shocks—pandemic border closures, war in Eastern Europe, and intensifying technological rivalry with China—have upended that consensus. Washington’s CHIPS and Inflation Reduction Acts, alongside Europe’s Net-Zero Industry Act, channel hundreds of billions of dollars in subsidies and tax credits toward domestic factories. Resilience and national security have quietly dethroned sheer cost efficiency as the guiding mantra of economic statecraft.',
      'Proponents argue that modern state intervention looks nothing like the lumbering nationalised industries of the 1970s. Rather than running factories directly, governments now seek to crowd in private capital, de-risk nascent green technologies, and nurture regional clusters of engineers and suppliers. Without public backing, they contend, Western firms stand little chance against foreign competitors backed by deep state-owned banks.',
      'Yet veteran economists sound a cautionary note. Lavish subsidy races between allies risk duplicating factories, inflating public debt, and inviting entrenched lobbying from incumbents eager for permanent protection. Even more subtly, throwing money at shiny assembly plants cannot compensate for chronic shortages of skilled technicians, slow permitting processes, and expensive electricity. Industrial revival, it turns out, requires far more than an open chequebook.'
    ],
    glossary: [
      { term: 'comparative advantage', fr: 'avantage comparatif (théorie de Ricardo)' },
      { term: 'statecraft', fr: 'stratégie / art de gouverner un État' },
      { term: 'to crowd in private capital', fr: 'attirer / entraîner des capitaux privés (effet de levier)' },
      { term: 'incumbents', fr: 'acteurs historiques / entreprises déjà en place' },
      { term: 'permitting processes', fr: 'procédures d’autorisation administrative' }
    ],
    questions: [
      {
        type: 'mcq',
        badge: 'Compréhension fine',
        paraRef: 1,
        prompt: 'According to paragraph 2, what priority has largely replaced pure cost efficiency in Western economic policy?',
        options: [
          'Rapid deregulation of global financial markets',
          'Supply-chain resilience and national security',
          'Complete abolition of corporate tax credits',
          'Privatisation of strategic semiconductor plants'
        ],
        correct: 1,
        explanation: '[§2] conclut explicitement : « Resilience and national security have quietly dethroned sheer cost efficiency as the guiding mantra of economic statecraft. »'
      },
      {
        type: 'mcq',
        badge: 'Inférence',
        paraRef: 2,
        prompt: 'How do supporters differentiate contemporary industrial policy from 1970s state intervention?',
        options: [
          'Today’s states avoid subsidizing green technologies altogether.',
          'Today’s governments act as catalysts for private investment and ecosystems rather than directly managing factories.',
          'Modern governments have stopped competing with Asian manufacturers.',
          'Contemporary policy relies exclusively on import bans rather than tax credits.'
        ],
        correct: 1,
        explanation: '[§3] montre le changement de méthode : « Rather than running factories directly, governments now seek to crowd in private capital, de-risk nascent green technologies, and nurture regional clusters... ».'
      },
      {
        type: 'mcq',
        badge: 'Vocabulaire en contexte',
        paraRef: 3,
        prompt: 'In paragraph 4, the word “incumbents” refers to:',
        options: [
          'newly created technology start-ups',
          'established companies already dominating a market',
          'foreign diplomats negotiating trade treaties',
          'unemployed industrial workers'
        ],
        correct: 1,
        explanation: 'En économie, « incumbents » désigne les acteurs déjà établis sur un marché (qui font souvent du lobbying pour se protéger des nouveaux entrants).'
      },
      {
        type: 'mcq',
        badge: 'Ton & Conclusion',
        paraRef: 3,
        prompt: 'What does the closing sentence (“requires far more than an open chequebook”) imply?',
        options: [
          'Governments should stop funding industrial policy completely.',
          'Financial subsidies alone will fail unless structural bottlenecks like skills, energy costs, and bureaucracy are also tackled.',
          'Banks should replace governments in financing factories.',
          'Chequebooks are an outdated payment method in modern supply chains.'
        ],
        correct: 1,
        explanation: '[§4] énumère les freins structurels que l’argent public ne résout pas seul : pénurie de techniciens qualifiés, lenteur administrative, coût de l’électricité.'
      },
      {
        type: 'tfng',
        badge: 'Vrai / Faux / Non mentionné',
        paraRef: 0,
        prompt: 'Statement: During the Thatcher-Reagan era, Western finance ministries enthusiastically championed state-led industrial subsidies.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§1] indique exactement le contraire : « industrial policy was almost a dirty phrase in Western finance ministries ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why Western nations have revived industrial policy and outline the main risks economists highlight.',
      minWords: 35,
      maxWords: 55,
      criteria: [
        'Causes : chocs géopolitiques/sanitaires (pandémie, guerre, rivalité chinoise) faisant primer résilience et sécurité sur le coût minimal.',
        'Risques : surenchère de subventions entre alliés, dette publique, lobbying, et insuffisance sans compétences/énergie abordable.'
      ],
      modelAnswer: 'Geopolitical shocks and supply disruptions have pushed Western governments to prioritise resilience over low prices through vast industrial subsidies. Yet economists caution that subsidy races among allies inflate public debt, encourage corporate lobbying, and will disappoint unless countries also tackle skills shortages, red tape, and high energy costs.',
      modelNote: '48 mots · Synthèse fidèle et percutante (« red tape » reformule élégamment « slow permitting processes » !).'
    }
  },

  {
    id: 'read-lithium',
    topic: 'Climat & Énergie',
    title: 'The Lithium Rush and South America’s Salt Flats',
    subtitle: 'Electric cars promise cleaner air in Europe and California—yet extracting the “white gold” that powers their batteries is straining fragile Andean ecosystems.',
    source: 'Adapté du style The Economist · Ressources & Climat',
    concours: 'Centrale-Supélec',
    readTime: '4 min',
    paragraphs: [
      'High in the arid triangle where Argentina, Bolivia, and Chile meet, shimmering white salt flats conceal more than half of the world’s known lithium reserves. Once an obscure element used mainly in ceramics and psychiatric medication, lithium has become the indispensable lifeblood of the electric-vehicle revolution. As Western automakers race to phase out petrol engines, global demand for battery-grade lithium is projected to quintuple within a decade.',
      'The cheapest way to harvest this metal relies on sheer evaporation. Mining consortia pump mineral-rich brine from beneath the desert crust into turquoise ponds spanning dozens of square kilometres, leaving the fierce Andean sun to evaporate the water over eighteen months. Although less carbon-intensive than hard-rock mining in Australia, the method consumes staggering volumes of desert water—roughly two million litres per tonne of lithium produced.',
      'For indigenous herding communities and flamingo sanctuaries surrounding the Atacama salt flat, that thirst carries an immediate cost. Hydrologists warn that falling water tables are already drying up fragile lagoons and threatening centuries-old pastures. Local mayors increasingly ask why Andean villages should bear the ecological scars of decarbonising suburbs ten thousand kilometres away, while capturing only a slim fraction of the batteries’ final retail value.',
      'Engineers are pinning hopes on “direct lithium extraction”, a filtration process that reinjects depleted brine underground rather than letting it evaporate. Yet commercial plants remain costly and energy-hungry. Ultimately, reconciling green mobility with territorial justice will require not only cleaner extraction, but also smaller vehicle batteries, robust public transit, and strict European recycling quotas.'
    ],
    glossary: [
      { term: 'lifeblood', fr: 'élément vital / nerf essentiel' },
      { term: 'brine', fr: 'saumure (eau très salée riche en minéraux)' },
      { term: 'water tables', fr: 'nappes phréatiques' },
      { term: 'ecological scars', fr: 'cicatrices / dommages écologiques' },
      { term: 'pinning hopes on', fr: 'fonder ses espoirs sur' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'How does evaporation-based lithium extraction in the Andes compare with Australian hard-rock mining?',
        options: [
          'It emits significantly more carbon dioxide but uses virtually no water.',
          'It has a lower carbon footprint yet consumes immense quantities of desert water.',
          'It produces battery-grade lithium in less than two weeks.',
          'It completely avoids pumping underground brine to the surface.'
        ],
        correct: 1,
        explanation: 'Dans [§2], l’auteur précise que l’évaporation est « less carbon-intensive than hard-rock mining in Australia », mais consomme environ deux millions de litres d’eau désertique par tonne produite.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 2,
        prompt: 'What double grievance do local Andean mayors express in paragraph 3?',
        options: [
          'They oppose electric cars in principle and refuse all foreign visitors.',
          'Their region suffers local environmental damage while reaping very little of the final economic value of electric vehicles.',
          'Flamingo sanctuaries are expanding too rapidly onto local farmland.',
          'Western suburbs refuse to purchase South American minerals.'
        ],
        correct: 1,
        explanation: '[§3] souligne l’asymétrie écologique et économique : les villages andins subissent les dommages hydriques (« bear the ecological scars ») tout en ne captant qu’une infime part de la valeur finale (« capturing only a slim fraction »).'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 0,
        prompt: 'In paragraph 1, the verb “quintuple” means to:',
        options: [
          'decline steadily by half',
          'increase fivefold',
          'fluctuate unpredictably',
          'stabilise over five years'
        ],
        correct: 1,
        explanation: '« To quintuple » signifie être multiplié par cinq (increase fivefold).'
      },
      {
        type: 'mcq', badge: 'Ton & Conclusion', paraRef: 3,
        prompt: 'Why does the author mention smaller batteries, public transit, and recycling quotas in paragraph 4?',
        options: [
          'To prove that direct lithium extraction has already failed in every laboratory.',
          'To show that cleaner mining technology alone will not suffice without curbing raw-material appetite.',
          'To argue that Europe should keep selling petrol cars indefinitely.',
          'To explain why Chile banned lithium exports.'
        ],
        correct: 1,
        explanation: '[§4] conclut que les progrès techniques d’extraction ne suffisent pas à eux seuls : il faut réduire la demande brute via des batteries plus modestes, les transports collectifs et le recyclage.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 3,
        prompt: 'Statement: Direct lithium extraction reinjects depleted brine underground instead of relying on open-air evaporation.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§4] le confirme explicitement : « a filtration process that reinjects depleted brine underground rather than letting it evaporate. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, summarise the environmental and social tensions caused by Andean lithium mining and the solutions proposed in the article.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Mentionner l’énorme consommation d’eau de l’évaporation dans un désert fragile et l’asymétrie économique subie par les populations locales.',
        'Évoquer la limite de l’extraction directe (coûteuse et énergivore) et la nécessité de sobriété/recyclage/transports collectifs.'
      ],
      modelAnswer: 'Harvesting Andean lithium through evaporation drains vast quantities of desert groundwater, endangering local ecosystems while leaving indigenous communities with minimal economic rewards. Since direct filtration remains expensive and power-intensive, achieving fair electric mobility also demands downsized car batteries, expanded collective transport, and mandatory European recycling targets.',
      modelNote: '46 mots · Zéro copier-coller, synthèse complète des deux volets (tensions + pistes).'
    }
  },

  {
    id: 'read-smr',
    topic: 'Climat & Énergie',
    title: 'Can Small Modular Reactors Rescue Nuclear Power?',
    subtitle: 'After decades of budget blowouts at giant fission plants, engineers bet on compact factory-made reactors—yet sceptical economists see familiar pitfalls.',
    source: 'Adapté du style Financial Times · Énergie & Industrie',
    concours: 'Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'Conventional nuclear power stations have earned an unenviable reputation in Western Europe and North America: astonishingly reliable once switched on, yet chronically late and ruinously expensive to build. Flagship reactors in Britain, Finland, and France ran billions over budget and more than a decade behind schedule, scaring off private investors who prefer assets that start generating cash within two years rather than fifteen.',
      'Small modular reactors, or SMRs, promise to rewrite that gloomy script. Producing roughly a fifth of a traditional reactor’s output, their components are designed to be standardised on assembly lines and shipped to construction sites by lorry or rail. Advocates claim that repeating the same blueprint dozens of times will unlock manufacturing learning curves similar to those that made jet engines and wind turbines dramatically cheaper.',
      'Tech giants hungry for round-the-clock clean electricity to power AI data centres have emerged as enthusiastic early backers, signing preliminary agreements with several SMR start-ups. Governments, too, view compact reactors as ideal replacements for ageing coal stations, since they can plug straight into existing grid connections without requiring massive transmission upgrades.',
      'Still, nuclear economists urge caution. Scaling down a reactor forfeits traditional economies of scale, meaning SMRs must sell in large numbers just to break even—a classic chicken-and-egg dilemma when regulatory licensing still takes years. Moreover, critics note that smaller cores can generate proportionally more radioactive waste per unit of electricity. Unless designs converge around a few internationally approved standards, SMRs risk repeating the very delays they were invented to cure.'
    ],
    glossary: [
      { term: 'budget blowouts', fr: 'explosions budgétaires / dérapages de coûts' },
      { term: 'learning curves', fr: 'courbes d’apprentissage (baisse des coûts par effet de série)' },
      { term: 'round-the-clock', fr: '24 heures sur 24 / en continu' },
      { term: 'break even', fr: 'atteindre le seuil de rentabilité' },
      { term: 'chicken-and-egg dilemma', fr: 'dilemme de l’œuf et de la poule' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 0,
        prompt: 'Why have private investors grown reluctant to finance traditional Western nuclear plants?',
        options: [
          'Because nuclear reactors prove unreliable once connected to the grid.',
          'Because severe delays and cost overruns postpone financial returns for more than a decade.',
          'Because Finland and France banned private ownership of power utilities.',
          'Because wind turbines generate five times more electricity per station.'
        ],
        correct: 1,
        explanation: '[§1] oppose leur fiabilité en fonctionnement aux retards chroniques et dépassements de milliards d’euros qui rebutent les investisseurs privés.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 1,
        prompt: 'What industrial logic underpins the economic promise of SMRs?',
        options: [
          'Building bespoke, custom-designed reactors tailored to each municipality.',
          'Standardising factory production in high volume to reduce unit costs over time.',
          'Eliminating safety licensing altogether to accelerate deployment.',
          'Relying exclusively on solar panels to cool reactor cores.'
        ],
        correct: 1,
        explanation: '[§2] explique la logique de série industrielle : « standardised on assembly lines... unlock manufacturing learning curves ».'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, the verb “forfeits” (traditional economies of scale) is closest in meaning to:',
        options: [
          'multiplies rapidly',
          'gives up / loses',
          'carefully preserves',
          'legally guarantees'
        ],
        correct: 1,
        explanation: '« To forfeit » signifie renoncer à / perdre un avantage (en réduisant la taille du réacteur, on perd les économies d’échelle classiques).'
      },
      {
        type: 'mcq', badge: 'Rôle des acteurs', paraRef: 2,
        prompt: 'Why are tech companies interested in SMRs according to paragraph 3?',
        options: [
          'They intend to manufacture coal-fired turbines alongside reactors.',
          'They require continuous, low-carbon power for energy-intensive AI data centres.',
          'They want to dismantle existing electrical transmission lines.',
          'They are legally forced by governments to buy nuclear start-ups.'
        ],
        correct: 1,
        explanation: '[§3] indique clairement : « hungry for round-the-clock clean electricity to power AI data centres ».'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 3,
        prompt: 'Statement: Critics argue that SMRs could produce proportionally more radioactive waste per unit of power than giant reactors.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§4] le mentionne explicitement : « smaller cores can generate proportionally more radioactive waste per unit of electricity ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain both the promise of small modular reactors and the main hurdles highlighted by nuclear economists.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Promesse : fabrication standardisée en usine (effets de série) + électricité bas-carbone continue pour data centers et anciens sites charbon.',
        'Obstacles : perte d’économies d’échelle, délais d’homologation, volume de commandes nécessaire et déchets radioactifs proportionnellement supérieurs.'
      ],
      modelAnswer: 'Compact modular reactors aim to overcome giant nuclear cost overruns through standardised factory assembly, appealing to data-centre operators seeking continuous clean electricity. However, economists warn that shrinking reactors sacrifices scale advantages, faces lengthy safety licensing, may increase waste per kilowatt, and requires harmonised global blueprints to become profitable.',
      modelNote: '48 mots · Reformulation propre et équilibre parfait promesse/limites.'
    }
  },

  {
    id: 'read-ai-copyright',
    topic: 'Sciences & IA',
    title: 'Inside the Battle Over AI Copyright',
    subtitle: 'Publishers, musicians, and coders are taking generative-AI firms to court—forcing judges to define where human learning ends and machine copying begins.',
    source: 'Adapté du style The Economist · Droit & Technologie',
    concours: 'X-ENS',
    readTime: '4 min',
    paragraphs: [
      'For two centuries, copyright law rested on a relatively tidy bargain: creators received temporary exclusive control over their works so they could earn a living, while society eventually inherited a richer public domain. Generative artificial intelligence has detonated that equilibrium. To master syntax, composition, and visual style, frontier models ingest billions of books, press articles, songs, and photographs scraped from the open web—overwhelmingly without asking permission.',
      'Technology companies mount an ambitious legal defence rooted in America’s “fair use” doctrine. Training an algorithm, they contend, resembles a human novelist reading thousands of classics in a library before writing something wholly original: the software extracts abstract statistical patterns rather than storing verbatim copies. Requiring licences for every sentence on the internet, Silicon Valley warns, would cripple innovation and hand strategic leadership to less scrupulous foreign rivals.',
      'Creators and newspapers find the human-reader analogy deeply disingenuous. A human writer takes years to read a hundred novels and cannot flood the market with ten thousand competing summaries overnight. When an AI model reproduces a newspaper’s reporting or mimics a living illustrator’s signature aesthetic at near-zero marginal cost, it directly cannibalises the very market that financed the original work in the first place.',
      'Rather than an all-or-nothing courtroom victory, legal scholars foresee a messy compromise emerging: collective licensing schemes similar to those used by radio stations, paired with transparent disclosure of training datasets. How courts draw this boundary will determine not only tech valuations, but whether independent journalism and creative professions remain economically viable in a synthetic age.'
    ],
    glossary: [
      { term: 'tidy bargain', fr: 'compromis clair et équilibré' },
      { term: 'fair use doctrine', fr: 'doctrine de l’usage loyal (exception américaine au droit d’auteur)' },
      { term: 'disingenuous', fr: 'fallacieux / de mauvaise foi' },
      { term: 'cannibalises', fr: 'dévore / détruit de l’intérieur (un marché)' },
      { term: 'collective licensing schemes', fr: 'mécanismes de licences collectives' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'What analogy do AI firms rely on to justify training models on copyrighted material?',
        options: [
          'A radio station paying fixed royalties to music labels.',
          'A human author reading many books to absorb general patterns before creating original work.',
          'A photocopy shop selling identical reprints to university libraries.',
          'A foreign rival ignoring international patent treaties.'
        ],
        correct: 1,
        explanation: '[§2] résume leur argument « fair use » : entraîner un algorithme reviendrait à un romancier lisant des classiques pour en extraire des schémas abstraits sans copier mot à mot.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 2,
        prompt: 'Why do creators reject the tech companies’ analogy in paragraph 3?',
        options: [
          'Because AI software cannot read books written before the twenty-first century.',
          'Because unlike a human reader, AI operates at an industrial speed and near-zero cost that directly undermines creators’ own markets.',
          'Because human novelists never learn from reading earlier works.',
          'Because newspapers refuse to publish their articles online.'
        ],
        correct: 1,
        explanation: '[§3] souligne la différence d’échelle et de concurrence directe : vitesse industrielle, coût marginal quasi nul et cannibalisation du marché qui finançait les œuvres initiales.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 2,
        prompt: 'In paragraph 3, “disingenuous” is closest in meaning to:',
        options: [
          'technically outdated',
          'insincere and misleading',
          'remarkably generous',
          'scientifically proven'
        ],
        correct: 1,
        explanation: '« Disingenuous » (C2) signifie hypocrite, fallacieux, de mauvaise foi.'
      },
      {
        type: 'mcq', badge: 'Perspectives', paraRef: 3,
        prompt: 'What outcome do legal scholars consider most likely in paragraph 4?',
        options: [
          'A permanent ban on all generative AI models worldwide.',
          'Complete abolition of copyright protection for newspapers and musicians.',
          'Collective licensing frameworks combined with greater transparency over training data.',
          'Nationalisation of major Silicon Valley software laboratories.'
        ],
        correct: 2,
        explanation: '[§4] envisage un compromis : licences collectives inspirées des radios + transparence sur les corpus d’entraînement.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 0,
        prompt: 'Statement: The European Union has already fined three major American AI firms under its copyright directives.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 2,
        explanation: 'NON MENTIONNÉ (Not Given). L’article parle des procès en cours et de la doctrine américaine du « fair use », sans jamais citer d’amendes européennes déjà prononcées.'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, contrast the legal arguments of AI developers and creators, and mention the compromise envisaged by legal scholars.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Position IA : comparaison avec l’apprentissage humain (« fair use ») et crainte de freiner l’innovation.',
        'Position créateurs : concurrence industrielle à coût nul qui détruit leur modèle économique.',
        'Compromis : licences collectives + transparence sur les données d’entraînement.'
      ],
      modelAnswer: 'AI developers equate model training with human reading under fair use, warning that licensing would stifle innovation. Creators counter that machines compete at industrial speed and near-zero cost, eroding their own markets. Scholars expect a middle ground combining collective royalty schemes with mandatory disclosure of training sources.',
      modelNote: '47 mots · Contraste très net (« equate... counter... expect »), zéro lifting.'
    }
  },

  {
    id: 'read-phd-drain',
    topic: 'Éducation & Recherche',
    title: 'Why Europe Is Struggling to Keep Its PhDs',
    subtitle: 'The continent trains world-class mathematicians and engineers at public expense—only to watch many of its brightest graduates build their careers in America.',
    source: 'Adapté du style Nature · Science & Carrières',
    concours: 'X-ENS / Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'Every autumn, top American technology laboratories and Ivy League departments welcome a fresh wave of young researchers educated in Paris, Munich, and Zurich. Europe excels at producing scientific talent: its public universities and selective engineering schools offer rigorous mathematical training at a fraction of American tuition fees. Yet when it comes to retaining those doctoral graduates past thirty, the continent suffers a persistent haemorrhage.',
      'Pay explains only part of the exodus. Early-career scientists in Europe frequently endure years of precarious short-term contracts, modest laboratory budgets, and labyrinthine grant applications that consume months of writing for slim odds of success. By contrast, well-endowed American universities and private AI labs offer multi-year start-up packages, faster equipment procurement, and far lighter administrative friction.',
      'Venture capital deepens the divide. A European physicist hoping to spin out a quantum or biotech start-up often faces fragmented national markets, risk-averse banks, and smaller funding rounds than peers in Boston or San Francisco. As a result, promising prototypes invented in European public institutes routinely cross the Atlantic precisely when they are ready to scale into billion-dollar enterprises.',
      'Policymakers in Brussels have begun to treat scientific retention as a pillar of strategic autonomy. Proposals include portable European research fellowships, higher baseline postdoctoral salaries, and a unified capital market to back deep-tech start-ups. Still, academics warn that slogans will change little unless governments embrace a cultural shift—trusting young principal investigators earlier and cutting the red tape that smothers ambition.'
    ],
    glossary: [
      { term: 'haemorrhage', fr: 'hémorragie / fuite massive' },
      { term: 'labyrinthine', fr: 'labyrinthique / d’une complexité kafkaïenne' },
      { term: 'spin out', fr: 'créer une entreprise essaimée (spin-off) à partir d’un labo' },
      { term: 'risk-averse', fr: 'peu enclin à prendre des risques' },
      { term: 'smothers', fr: 'étouffe' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 0,
        prompt: 'What irony does the author point out in paragraph 1?',
        options: [
          'European tuition fees have become higher than Ivy League charges.',
          'Europe successfully trains top scientists using public funds but struggles to retain them once their careers mature.',
          'American laboratories refuse to hire graduates trained in Munich or Paris.',
          'European engineering schools have stopped teaching advanced mathematics.'
        ],
        correct: 1,
        explanation: '[§1] oppose l’excellence de la formation publique peu coûteuse en Europe à l’hémorragie persistante des docteurs après trente ans.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 1,
        prompt: 'According to paragraph 2, why is salary NOT the sole reason young European scientists emigrate?',
        options: [
          'Because European cities lack adequate housing for academics.',
          'Because short-term job insecurity, heavy grant bureaucracy, and slower lab funding also drive them away.',
          'Because American universities forbid short-term contracts completely.',
          'Because European researchers dislike teaching undergraduate students.'
        ],
        correct: 1,
        explanation: '[§2] montre que la précarité contractuelle, la lourdeur des dossiers de financement et les frictions administratives pèsent autant que le salaire.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 2,
        prompt: 'In paragraph 3, “risk-averse” (banks) means banks that are:',
        options: [
          'eager to fund speculative scientific prototypes',
          'reluctant to invest in uncertain or experimental ventures',
          'legally prohibited from lending to European citizens',
          'specialised exclusively in quantum physics'
        ],
        correct: 1,
        explanation: '« Risk-averse » = frileux face au risque, réticent à financer des projets incertains.'
      },
      {
        type: 'mcq', badge: 'Condition de succès', paraRef: 3,
        prompt: 'What cultural change do academics consider necessary in paragraph 4?',
        options: [
          'Raising European tuition fees to match American universities.',
          'Granting earlier autonomy to young researchers and dramatically simplifying administrative procedures.',
          'Banning European start-ups from accepting foreign venture capital.',
          'Replacing public institutes with private American labs.'
        ],
        correct: 1,
        explanation: '[§4] insiste sur la confiance accordée plus tôt aux jeunes chefs d’équipe (« trusting young principal investigators earlier ») et la réduction de la bureaucratie (« cutting the red tape »).'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 2,
        prompt: 'Statement: Prototypes born in European public institutes often relocate to the United States right at the stage when they need large-scale commercial funding.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§3] affirme : « promising prototypes invented in European public institutes routinely cross the Atlantic precisely when they are ready to scale into billion-dollar enterprises. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why Europe loses many of its doctoral scientists to the United States and what reforms are proposed to reverse this trend.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Causes : précarité des postdocs, bureaucratie des bourses, salaires plus bas et manque de capital-risque pour passer à l’échelle.',
        'Réformes : bourses portables, meilleurs salaires, marché unifié des capitaux, confiance plus précoce et moins de paperasserie.'
      ],
      modelAnswer: 'Despite training superb scientists affordably, Europe loses doctoral talent to America owing to insecure contracts, tedious grant bureaucracy, lower pay, and scarce scale-up venture funding. Reversing this exodus demands better postdoctoral wages, unified deep-tech capital markets, earlier independence for junior researchers, and far less administrative friction.',
      modelNote: '46 mots · Reformulation dense et idiomatique, zéro copier-coller.'
    }
  },

  {
    id: 'read-warehouse',
    topic: 'Économie & Travail',
    title: 'The Algorithmic Boss: Surveillance in Modern Warehouses',
    subtitle: 'Handheld scanners and AI scheduling have made next-day delivery miraculous for shoppers—at a steep physical and psychological price for workers.',
    source: 'Adapté du style The Guardian · Travail & Numérique',
    concours: 'Mines-Ponts / CCINP',
    readTime: '4 min',
    paragraphs: [
      'Click “buy now” at ten in the evening, and a parcel lands on your doorstep before breakfast. Behind that consumer convenience operates a choreography of breathtaking mathematical precision. In modern fulfilment centres, software assigns every walking route, times each item scan to the second, and automatically flags any pause—known euphemistically as “time off task”—for disciplinary review.',
      'Logistics executives defend algorithmic management as objective and indispensable. By eliminating arbitrary favouritism from human supervisors and synchronising thousands of orders per hour, data-driven workflows reduce shipping errors and keep retail prices low for inflation-hit households. Some firms also claim wearable sensors can alert staff when heavy lifting postures risk back injury.',
      'Labour sociologists and trade unions tell a starkly different story. When quotas automatically ratchet upward to match the fastest percentile of employees, workers feel treated less as human beings than as interchangeable extensions of a conveyor belt. Studies across Britain and the United States report elevated rates of musculoskeletal injuries, chronic exhaustion, and acute stress among staff constantly monitored by opaque algorithms.',
      'Regulators are slowly waking up to “bossware”. Europe’s Platform Work Directive restricts fully automated firings and requires companies to disclose how workplace algorithms evaluate performance. Yet legal experts warn that rights on paper mean little unless workers have collective bargaining power to negotiate humane speeds—reminding consumers that frictionless speed always carries a human cost.'
    ],
    glossary: [
      { term: 'fulfilment centres', fr: 'centres logistiques / entrepôts d’expédition' },
      { term: 'ratchet upward', fr: 'augmenter inexorablement (effet cliquet)' },
      { term: 'musculoskeletal injuries', fr: 'troubles musculo-squelettiques (TMS)' },
      { term: 'bossware', fr: 'logiciels de surveillance des salariés' },
      { term: 'collective bargaining power', fr: 'pouvoir de négociation collective' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'What arguments do logistics executives advance in favour of algorithmic management?',
        options: [
          'It allows workers to choose their own break schedules freely.',
          'It curbs human favouritism, lowers shipping errors, keeps prices affordable, and may flag unsafe postures.',
          'It replaces all warehouse staff with humanoid robots within two years.',
          'It eliminates the need for handheld scanners.'
        ],
        correct: 1,
        explanation: '[§2] énumère précisément les arguments patronaux : neutralité face au favoritisme, efficacité/prix bas et capteurs ergonomiques.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 2,
        prompt: 'Why does benchmarking quotas against the fastest workers create intense strain?',
        options: [
          'Because quotas steadily climb upward, pushing average employees toward exhaustion and injury.',
          'Because the fastest workers receive lower hourly wages.',
          'Because conveyor belts frequently break down under heavy loads.',
          'Because trade unions demand higher hourly scanning targets.'
        ],
        correct: 0,
        explanation: '[§3] décrit l’effet cliquet (« quotas automatically ratchet upward to match the fastest percentile »), source de TMS et de stress aigu.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 0,
        prompt: 'In paragraph 1, the adverb “euphemistically” implies that the phrase “time off task”:',
        options: [
          'is a technical medical term used by occupational doctors',
          'uses mild, clinical language to mask a harsh form of surveillance',
          'refers to paid annual holidays enjoyed by warehouse employees',
          'was invented by trade unions to mock managers'
        ],
        correct: 1,
        explanation: 'Un euphémisme adoucit une réalité brutale : ici, un terme administratif neutre masque le chronométrage disciplinaire de la moindre pause.'
      },
      {
        type: 'mcq', badge: 'Limites juridiques', paraRef: 3,
        prompt: 'What limitation of Europe’s Platform Work Directive do legal experts highlight in paragraph 4?',
        options: [
          'It allows fully automated dismissals without human oversight.',
          'Formal legal safeguards remain insufficient without collective worker representation to negotiate sustainable paces.',
          'It only applies to traditional postal services.',
          'It forces consumers to pay double for next-day shipping.'
        ],
        correct: 1,
        explanation: '[§4] conclut que des droits sur le papier ne suffisent pas sans pouvoir de négociation collective (« collective bargaining power »).'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 3,
        prompt: 'Statement: Europe’s Platform Work Directive places restrictions on fully automated employee dismissals.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§4] l’indique mot pour mot : « Europe’s Platform Work Directive restricts fully automated firings ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, contrast the commercial benefits of algorithmic warehouse management with its human impact and explain what safeguards are needed.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Bénéfices invoqués : rapidité des livraisons, prix bas, réduction des erreurs et impartialité.',
        'Coût humain : cadences tirées vers le haut, surveillance constante, blessures physiques et stress.',
        'Garde-fous : transparence/interdiction des licenciements automatisés + négociation collective.'
      ],
      modelAnswer: 'Algorithmic scheduling delivers rapid, affordable parcel shipping while reducing managerial bias. Yet constantly escalating productivity quotas and relentless monitoring inflict severe physical injuries and psychological exhaustion on warehouse staff. Beyond European rules curbing automated dismissals and forcing transparency, experts stress that collective bargaining remains vital to secure humane workloads.',
      modelNote: '48 mots · Synthèse fluide, registre académique parfait, zéro lifting.'
    }
  },

  {
    id: 'read-deepsea',
    topic: 'Climat & Énergie',
    title: 'Deep-Sea Mining: Treasure Trove or Ecological Recklessness?',
    subtitle: 'Four kilometres beneath the Pacific lie potato-sized nodules rich in battery metals—sparking a fierce clash between green-tech firms and marine biologists.',
    source: 'Adapté du style Nature · Océans & Transition',
    concours: 'BCPST / Centrale',
    readTime: '4 min',
    paragraphs: [
      'Scattered across the pitch-black abyssal plains of the central Pacific lie billions of polymetallic nodules—dark rocks rich in cobalt, nickel, copper, and manganese that took millions of years to accrete. Mining start-ups describe the seabed as the planet’s richest untapped storehouse of green-transition metals, capable of supplying electric-car batteries without clearing rainforests or displacing terrestrial communities.',
      'Proponents frame seabed harvesting as the lesser of two ecological evils. Land-based nickel mines in Indonesia and cobalt pits in Congo have scarred tropical ecosystems and drawn documented accusations of child labour and toxic runoff. By contrast, vacuuming loose nodules off an uninhabited ocean floor with remotely operated collectors appears, on glossy investor slides, remarkably clean and surgical.',
      'Deep-sea biologists view that narrative with alarm. Far from being a lifeless wasteland, the abyss hosts slow-growing corals, ghostly octopuses, and thousands of undescribed species adapted to extreme pressure and total darkness. Heavy crawler vehicles would crush seabed habitats, kick up suffocating sediment plumes drifting for hundreds of kilometres, and emit deafening acoustic noise disrupting whales and marine mammals.',
      'More than thirty nations—including France, Britain, and Canada—now back a precautionary moratorium until independent science clarifies the irreversible stakes. With recycling advancing and cobalt-free LFP batteries rapidly gaining market share, sceptics argue humanity has no need to gamble on destabilising Earth’s least-understood biome.'
    ],
    glossary: [
      { term: 'accrete', fr: 'se former par accumulation lente' },
      { term: 'lesser of two evils', fr: 'le moindre de deux maux' },
      { term: 'sediment plumes', fr: 'panaches de sédiments en suspension' },
      { term: 'precautionary moratorium', fr: 'moratoire de précaution' },
      { term: 'biome', fr: 'biome / grand écosystème planétaire' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'How do deep-sea mining companies try to justify harvesting the Pacific seabed?',
        options: [
          'By claiming that polymetallic nodules regrow within ten years.',
          'By presenting it as ecologically and socially preferable to destructive land-based mining in tropical regions.',
          'By promising to share half of their profits with marine biologists.',
          'By arguing that whales benefit from acoustic exploration.'
        ],
        correct: 1,
        explanation: '[§2] montre leur stratégie du « moindre mal » : éviter la déforestation tropicale et les violations sociales des mines terrestres de nickel/cobalt.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 2,
        prompt: 'Why does the author refer to “glossy investor slides” in paragraph 2 before detailing marine risks in paragraph 3?',
        options: [
          'To praise the visual quality of the start-ups’ engineering blueprints.',
          'To hint that the firms’ portrayal of clean, surgical mining conceals severe real-world ecological disruption.',
          'To explain how remotely operated collectors navigate in total darkness.',
          'To prove that investors have already financed thirty seabed vessels.'
        ],
        correct: 1,
        explanation: 'L’adjectif « glossy » (sur papier glacé / promotionnel) marque une ironie distante : la réalité scientifique exposée en [§3] contredit cette vitrine trop lisse.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, a “moratorium” refers to:',
        options: [
          'a permanent commercial licence',
          'a temporary suspension or ban pending further review',
          'a financial subsidy for deep-sea crawlers',
          'a deep-ocean geological trench'
        ],
        correct: 1,
        explanation: 'Un « moratorium » est une suspension temporaire officielle dans l’attente d’études scientifiques.'
      },
      {
        type: 'mcq', badge: 'Arguments des sceptiques', paraRef: 3,
        prompt: 'What technological developments weaken the urgency of deep-sea mining according to paragraph 4?',
        options: [
          'New petrol engines that require no batteries at all.',
          'Improved metal recycling and the growing adoption of cobalt-free LFP batteries.',
          'Submarines powered solely by polymetallic nodules.',
          'A collapse in global electric-car sales.'
        ],
        correct: 1,
        explanation: '[§4] cite les progrès du recyclage et l’essor des batteries LFP sans cobalt, qui rendent l’exploitation abyssale non indispensable.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 2,
        prompt: 'Statement: Marine biologists confirm that the central Pacific abyssal plain is essentially devoid of living organisms.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§3] réfute directement ce mythe : « Far from being a lifeless wasteland, the abyss hosts slow-growing corals, ghostly octopuses, and thousands of undescribed species ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, outline the core debate over deep-sea mining and why over thirty countries favour a moratorium.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Argument minier : métaux pour batteries sans déforestation ni abus des mines terrestres.',
        'Alarme biologique : destruction d’espèces méconnues, panaches de sédiments, bruit nuisant aux cétacés.',
        'Alternative : moratoire soutenu car le recyclage et les batteries LFP sans cobalt réduisent le besoin.'
      ],
      modelAnswer: 'Mining firms promote Pacific seabed nodules as a cleaner alternative to destructive terrestrial nickel and cobalt pits. Marine biologists warn that seabed crawlers would crush poorly understood ecosystems, spread suffocating sediment clouds, and harm whales. With recycling and cobalt-free batteries advancing, over thirty states back a precautionary suspension.',
      modelNote: '47 mots · Trois temps logiques clairs, zéro copier-coller.'
    }
  },

  {
    id: 'read-smartphones-teens',
    topic: 'Santé & Bioéthique',
    title: 'How Smartphones Rewired Adolescent Childhood',
    subtitle: 'Between 2010 and 2020, rates of teenage anxiety surged across the English-speaking world—prompting a fierce scientific debate over the role of pocket screens.',
    source: 'Adapté du style The Economist · Psychologie & Société',
    concours: 'Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'Ask a teacher who has spent twenty years in British or American secondary schools what changed most around 2012, and the answer rarely hesitates: recess grew strangely silent. Within half a decade, basic flip phones gave way to front-facing cameras, infinite-scroll feeds, and round-the-clock group chats. Over the very same period, surveys recorded a steep climb in clinical depression, self-harm, and severe anxiety—particularly among adolescent girls.',
      'Social psychologist Jonathan Haidt argues that this timing is no coincidence. Replacing a “play-based childhood”—built around unsupervised outdoor games, face-to-face conflict resolution, and eight hours of uninterrupted sleep—with a “phone-based childhood” systematically deprives developing brains of real-world resilience. Constant social comparison amplified by beauty filters and public “like” counts, he contends, hits early puberty at its peak vulnerability.',
      'Yet a substantial camp of developmental psychologists urges caution against blaming a single culprit. Correlation, they remind readers, does not establish causation: the same decade witnessed post-2008 economic insecurity, climate dread, mounting academic pressure, and far greater willingness among young people to report psychological distress. Several large longitudinal datasets detect only modest statistical links between raw screen hours and poor mental health.',
      'Even sceptical researchers, however, distinguish passive utility from compulsive algorithmic feeds—and agree that smartphones have no place during school lessons or overnight beside pillows. Rather than waiting for impossible laboratory perfection, many parents and ministries are embracing pragmatic norms: school-day phone bans, age verification, and delaying social-media accounts until sixteen.'
    ],
    glossary: [
      { term: 'recess', fr: 'la récréation (US) / breaktime (UK)' },
      { term: 'infinite-scroll feeds', fr: 'fils d’actualité à défilement infini' },
      { term: 'culprit', fr: 'coupable / cause responsable' },
      { term: 'longitudinal datasets', fr: 'études / données longitudinales (suivies dans le temps)' },
      { term: 'pragmatic norms', fr: 'règles de bon sens / normes pragmatiques' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'According to Jonathan Haidt in paragraph 2, why is a “phone-based childhood” harmful?',
        options: [
          'Because smartphones prevent teenagers from learning foreign languages.',
          'Because it crowds out real-world play and sleep while exposing vulnerable adolescents to constant online social comparison.',
          'Because flip phones emitted dangerous electromagnetic radiation.',
          'Because outdoor games cause fewer physical injuries than smartphones.'
        ],
        correct: 1,
        explanation: '[§2] résume la thèse de Haidt : éviction du jeu réel et du sommeil + comparaison sociale permanente au pic de vulnérabilité pubertaire.'
      },
      {
        type: 'mcq', badge: 'Contre-argument scientifique', paraRef: 2,
        prompt: 'Why do other developmental psychologists question blaming smartphones alone?',
        options: [
          'Because teenage anxiety actually declined sharply between 2010 and 2020.',
          'Because other stressors—economic anxiety, climate fears, school pressure, and higher reporting—coincided with the same era, and raw screen-time links look modest.',
          'Because longitudinal studies prove that social media cures depression.',
          'Because adolescents spend less than thirty minutes a day on their phones.'
        ],
        correct: 1,
        explanation: '[§3] rappelle que corrélation ≠ causalité et cite d’autres facteurs concomitants ainsi que des corrélations statistiques modestes pour le temps d’écran brut.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 2,
        prompt: 'In paragraph 3, “culprit” is closest in meaning to:',
        options: [
          'medical cure',
          'sole responsible cause',
          'statistical survey',
          'educational reform'
        ],
        correct: 1,
        explanation: '« A single culprit » = un unique coupable / une cause unique.'
      },
      {
        type: 'mcq', badge: 'Terrain d’entente', paraRef: 3,
        prompt: 'What consensus emerges despite the academic disagreement in paragraph 4?',
        options: [
          'Governments should outlaw all smartphones for adults and minors alike.',
          'Phones should be kept out of classrooms and bedrooms at night, with stricter age limits for algorithmic social feeds.',
          'No regulation should be adopted until a fifty-year clinical trial finishes.',
          'Schools should encourage unlimited smartphone use during exams.'
        ],
        correct: 1,
        explanation: '[§4] montre le consensus pragmatique même chez les chercheurs prudents : pas de téléphone en classe ni la nuit, vérification d’âge et report des réseaux sociaux à 16 ans.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 0,
        prompt: 'Statement: Surveys between 2010 and 2020 observed a particularly sharp rise in anxiety and depression among adolescent girls.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§1] l’indique explicitement : « a steep climb in clinical depression, self-harm, and severe anxiety—particularly among adolescent girls. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, summarise the scientific debate over smartphones and teenage mental health, as well as the practical measures gaining support.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Thèse alarmiste (Haidt) : écrans remplacent jeu/sommeil et intensifient la comparaison sociale.',
        'Nuance critique : facteurs confondants (économie, climat, école, meilleure déclaration) et prudence sur la causalité.',
        'Mesures pragmatiques : interdiction à l’école et la nuit, report des réseaux sociaux à 16 ans.'
      ],
      modelAnswer: 'Some psychologists blame smartphones for surging teen anxiety, arguing digital feeds displace sleep, outdoor play, and resilience. Others caution that economic stress, climate worry, and wider diagnosis confound the data. Nevertheless, both camps increasingly support keeping phones out of classrooms and bedrooms while delaying social-media access until sixteen.',
      modelNote: '47 mots · Nuance scientifique rigoureuse, zéro copier-coller.'
    }
  },

  {
    id: 'read-local-news',
    topic: 'Société & Villes',
    title: 'The Slow Death of the Local Newspaper',
    subtitle: 'When town papers fold, citizens lose more than match scores—civic accountability quietly evaporates.',
    source: 'Adapté du style The Guardian · Médias & Démocratie',
    concours: 'X-ENS',
    readTime: '4 min',
    paragraphs: [
      'For generations, regional dailies served as the unglamorous watchdogs of local democracy. Their reporters sat through tedious planning-committee meetings, scrutinised municipal budgets, and tracked school-board contracts. Over the past two decades, however, more than a third of local newspapers across the United States and Britain have vanished, leaving millions of residents stranded in “news deserts”.',
      'The culprit was not a sudden loss of journalistic integrity, but the collapse of classified advertising. Real-estate listings, job notices, and used-car ads—which once subsidised investigative beats—migrated almost overnight to Google, Meta, and specialised websites. Hedge funds snapped up struggling chains, slashed newsrooms to skeleton staffs, and replaced local reporting with syndicated national wire copy.',
      'Empirical studies reveal startling civic consequences wherever a town loses its paper. Municipal borrowing costs rise because bond markets detect weaker oversight of local finances; voter turnout in local elections falls; and citizens drift toward hyper-partisan national cable news and rumour-filled Facebook groups. Without a shared local record of facts, political polarisation deepens even in small communities.',
      'Rebuilding local journalism will require treating it less like an ordinary commercial widget and more like civic infrastructure. Encouraging experiments are sprouting—from non-profit investigative rooms funded by community endowments to public vouchers allowing citizens to direct small tax credits to outlets of their choice. Safeguarding editorial independence, however, requires keeping politicians strictly at arm’s length from funding decisions.'
    ],
    glossary: [
      { term: 'watchdogs', fr: 'chiens de garde / contre-pouvoirs vigilants' },
      { term: 'classified advertising', fr: 'les petites annonces' },
      { term: 'skeleton staffs', fr: 'effectifs réduits au strict minimum' },
      { term: 'endowments', fr: 'fonds de dotation / mécénat durable' },
      { term: 'at arm’s length', fr: 'à distance (sans ingérence)' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'What triggered the financial collapse of local newspapers according to paragraph 2?',
        options: [
          'A widespread decline in adult literacy rates across Britain and America.',
          'The migration of profitable classified ads to major digital platforms, followed by cost-cutting acquisitions.',
          'Strict government censorship of municipal council reporting.',
          'Rising paper tariffs imposed on national television networks.'
        ],
        correct: 1,
        explanation: '[§2] désigne l’effondrement des petites annonces captées par Google/Meta, aggravé par les coupes budgétaires des fonds d’investissement.'
      },
      {
        type: 'mcq', badge: 'Inférence', paraRef: 2,
        prompt: 'Why do municipal borrowing costs tend to increase when a town’s newspaper closes?',
        options: [
          'Because towns must pay higher fees to advertise bonds on Facebook.',
          'Because financial markets sense reduced journalistic scrutiny over local public spending.',
          'Because local residents stop paying municipal property taxes.',
          'Because national cable channels charge cities for television coverage.'
        ],
        correct: 1,
        explanation: '[§3] établit ce lien fascinant issu d’études empiriques : « Municipal borrowing costs rise because bond markets detect weaker oversight of local finances ».'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, keeping politicians “at arm’s length” from funding decisions means:',
        options: [
          'inviting lawmakers to sit on every editorial board',
          'preventing politicians from interfering in which outlets receive support',
          'requiring journalists to interview local mayors every week',
          'cutting all public tax credits for non-profit media'
        ],
        correct: 1,
        explanation: '« At arm’s length » = à bonne distance, à l’abri de toute ingérence politique afin de préserver l’indépendance éditoriale.'
      },
      {
        type: 'mcq', badge: 'Idée centrale', paraRef: 3,
        prompt: 'What overarching shift in perspective does the author advocate in paragraph 4?',
        options: [
          'Treating local journalism as essential public-interest civic infrastructure rather than a purely commercial product.',
          'Replacing all print journalists with automated social-media algorithms.',
          'Merging regional newspapers into global hedge-fund conglomerates.',
          'Banning citizens from reading national news.'
        ],
        correct: 0,
        explanation: '[§4] l’énonce clairement dès sa première phrase : « treating it less like an ordinary commercial widget and more like civic infrastructure ».'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 2,
        prompt: 'Statement: When local papers shut down, voter participation in local elections generally increases because residents rely on social-media groups.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§3] indique l’exact opposé : « voter turnout in local elections falls ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why local newspapers declined, how their disappearance harms democracy, and what solutions are emerging.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Cause : perte des petites annonces au profit des géants du web + coupes des fonds financiers.',
        'Effets démocratiques : hausse des coûts d’emprunt municipal, baisse de participation, polarisation via réseaux/chaînes nationales.',
        'Solutions : modèles non lucratifs, crédits d’impôt citoyens sans ingérence politique.'
      ],
      modelAnswer: 'Losing classified ads to tech platforms—compounded by hedge-fund cuts—has decimated regional press. Without local scrutiny, towns face costlier municipal debt, falling turnout, and sharper national polarisation. Promising remedies treat reporting as civic infrastructure via non-profit endowments and citizen tax vouchers, provided politicians stay isolated from editorial funding.',
      modelNote: '48 mots · Enchaînement cause → conséquences → remèdes impeccable.'
    }
  },

  {
    id: 'read-desalination',
    topic: 'Climat & Énergie',
    title: 'Desalination’s Salty Dilemma in an Arid World',
    subtitle: 'Turning seawater into drinking water is rescuing drought-stricken coasts—yet its appetite for power and toxic brine discharge worry marine scientists.',
    source: 'Adapté du style The Economist · Eau & Ingénierie',
    concours: 'Centrale-Supélec / CCINP',
    readTime: '4 min',
    paragraphs: [
      'As persistent droughts shrink reservoirs from Catalonia to California, coastal cities are turning toward the one source of water that never runs dry: the ocean. Modern reverse-osmosis desalination plants force seawater through ultra-fine synthetic membranes, stripping out salt to produce crystal-clear drinking water. Worldwide, more than twenty thousand facilities now supply over three hundred million people, with Israel and Gulf nations leading the way.',
      'Technological leaps have roughly halved the electricity needed per cubic metre since the 1990s. Yet pushing ocean water through microscopic pores at high pressure remains inherently energy-intensive. Where plants are powered by natural gas or oil, desalination inadvertently accelerates the very climate warming that dried out regional rivers in the first place.',
      'An equally thorny byproduct flows back into the sea. For every litre of fresh water produced, desalination discharges roughly one and a half litres of hypersaline brine laced with anti-scaling chemicals and heavy metals. Because dense brine sinks straight to the seabed, poorly designed outfall pipes can create oxygen-starved dead zones that suffocate seagrass meadows and coastal fisheries.',
      'Hydrologists do not advocate abandoning desalination altogether—for arid coastal megacities, it is often a lifeline. Rather, they urge pairing solar-powered plants with “brine mining” technologies that recover valuable magnesium and lithium, while prioritising far cheaper measures first: fixing leaky urban pipes, recycling wastewater, and modernising agricultural drip irrigation.'
    ],
    glossary: [
      { term: 'reverse osmosis', fr: 'osmose inverse' },
      { term: 'byproduct', fr: 'sous-produit / résidu' },
      { term: 'hypersaline brine', fr: 'saumure hypersaline' },
      { term: 'outfall pipes', fr: 'conduites de rejet en mer' },
      { term: 'drip irrigation', fr: 'irrigation au goutte-à-goutte' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'What ecological paradox does paragraph 2 highlight regarding desalination?',
        options: [
          'Reverse-osmosis membranes dissolve rapidly in cold seawater.',
          'Running energy-hungry plants on fossil fuels worsens the climate change that caused droughts initially.',
          'Electricity consumption per cubic metre has doubled since the 1990s.',
          'Israel and Gulf nations refuse to share desalination patents.'
        ],
        correct: 1,
        explanation: '[§2] relève le cercle vicieux : alimenter des usines très énergivores aux hydrocarbures aggrave le réchauffement climatique à l’origine des sécheresses.'
      },
      {
        type: 'mcq', badge: 'Mécanisme scientifique', paraRef: 2,
        prompt: 'Why does hypersaline brine discharged from desalination plants threaten coastal marine life?',
        options: [
          'It floats on the surface and blocks sunlight from reaching whales.',
          'Its high density causes it to sink onto the seabed, depleting oxygen and releasing chemical residues.',
          'It freezes coastal fisheries during winter droughts.',
          'It reduces the salt concentration of open oceans.'
        ],
        correct: 1,
        explanation: '[§3] explique que la saumure dense coule vers le fond marin (« sinks straight to the seabed ») et crée des zones mortes privées d’oxygène.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, describing desalination as a “lifeline” means it is:',
        options: [
          'an obsolete nineteenth-century pipe system',
          'an indispensable means of survival for water-scarce coastal cities',
          'a minor recreational expense',
          'a temporary political slogan'
        ],
        correct: 1,
        explanation: '« A lifeline » = une bouée de sauvetage, une ressource vitale indispensable.'
      },
      {
        type: 'mcq', badge: 'Hiérarchie des solutions', paraRef: 3,
        prompt: 'What measures do hydrologists recommend BEFORE building massive new desalination plants?',
        options: [
          'Expanding open-channel farm irrigation and subsidising bottled water.',
          'Repairing leaking pipes, reusing wastewater, and adopting drip irrigation.',
          'Relocating all coastal megacities inland.',
          'Banning solar power near coastal beaches.'
        ],
        correct: 1,
        explanation: '[§4] insiste sur les mesures moins coûteuses prioritaires : réparer les fuites urbaines, recycler les eaux usées et généraliser le goutte-à-goutte.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 2,
        prompt: 'Statement: Producing one litre of desalinated drinking water generates approximately 1.5 litres of hypersaline brine.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§3] donne le ratio exact : « For every litre of fresh water produced, desalination discharges roughly one and a half litres of hypersaline brine ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain the main environmental drawbacks of desalination and the balanced strategy hydrologists advocate.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Inconvénients : forte consommation énergétique (souvent fossile) + rejet de saumure chimique dense créant des zones mortes marines.',
        'Stratégie : usines solaires + valorisation minérale de la saumure, mais priorité aux économies d’eau (fuites, réutilisation, goutte-à-goutte).'
      ],
      modelAnswer: 'While vital for parched coastal cities, seawater desalination demands heavy electricity—often fossil-generated—and releases dense chemical-laden brine that suffocates seabed life. Hydrologists recommend powering facilities with solar energy and extracting minerals from brine, while prioritising cheaper conservation steps: repairing leaky networks, recycling wastewater, and modernising farm irrigation.',
      modelNote: '47 mots · Enchaînement fluide et complet, zéro copier-coller.'
    }
  },

  {
    id: 'read-quantum-crypto',
    topic: 'Sciences & IA',
    title: 'Quantum Computing’s Race Against Encryption',
    subtitle: 'Useful quantum computers may still be years away, yet intelligence agencies and banks are already racing to shield today’s secrets from tomorrow’s machines.',
    source: 'Adapté du style MIT Tech Review · Physique & Cyber',
    concours: 'X-ENS',
    readTime: '4 min',
    paragraphs: [
      'Nearly every secure online interaction—from bank transfers to encrypted medical records—relies on mathematical problems that take classical computers billions of years to solve, such as factoring immense prime numbers. In 1994, mathematician Peter Shor proved on paper that a sufficiently large quantum computer could crack those schemes in hours. For three decades, fragile hardware kept “Q-Day” comfortably theoretical.',
      'Recent strides in quantum error correction have shortened that horizon. Laboratories in California, Delft, and Hefei have demonstrated logical qubits capable of suppressing noise rather than amplifying it, persuading cyber-security agencies that cryptographically relevant quantum machines could arrive within ten to fifteen years. Even more unsettlingly, intelligence services already practise “harvest now, decrypt later”: intercepting encrypted diplomatic or industrial data today in order to unlock it once quantum hardware matures.',
      'Fortunately, mathematicians do not have to wait for quantum hardware to build defences. America’s National Institute of Standards and Technology recently finalised the first generation of “post-quantum” encryption algorithms built on complex multi-dimensional lattice geometry—puzzles believed to resist both classical and quantum attacks alike.',
      'The true bottleneck is no longer mathematical theory, but messy real-world engineering. Upgrading millions of legacy servers, banking terminals, satellites, and industrial controllers without breaking global commerce will take a decade of painstaking coordination. Much like the Y2K bug—only far more intricate—the quiet transition to post-quantum security will succeed only if organisations start well before the threat becomes visible.'
    ],
    glossary: [
      { term: 'factoring prime numbers', fr: 'factorisation de grands nombres premiers' },
      { term: 'error correction', fr: 'correction d’erreurs quantiques' },
      { term: 'harvest now, decrypt later', fr: 'collecter aujourd’hui, déchiffrer plus tard' },
      { term: 'lattice geometry', fr: 'géométrie des réseaux euclidiens (cryptographie post-quantique)' },
      { term: 'legacy servers', fr: 'serveurs anciens / systèmes existants' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'Why is the quantum threat already an urgent concern today even though large-scale quantum computers do not yet exist?',
        options: [
          'Because classical computers can already run Shor’s algorithm.',
          'Because adversaries can intercept encrypted data now and store it to decrypt once quantum machines arrive.',
          'Because prime-number factoring stopped working in 1994.',
          'Because banks have switched off online encryption temporarily.'
        ],
        correct: 1,
        explanation: '[§2] explique la menace « harvest now, decrypt later » : les données sensibles interceptées aujourd’hui (secrets d’État, brevets) pourront être déchiffrées dès que le matériel sera mûr.'
      },
      {
        type: 'mcq', badge: 'Compréhension technique', paraRef: 2,
        prompt: 'How do new “post-quantum” algorithms protect sensitive information?',
        options: [
          'By requiring every citizen to own a personal quantum laptop.',
          'By using lattice-based mathematical problems believed to withstand both classical and quantum computers.',
          'By storing bank records offline on paper ledgers.',
          'By slowing down international internet cables.'
        ],
        correct: 1,
        explanation: '[§3] précise que les standards du NIST reposent sur la géométrie des réseaux (« multi-dimensional lattice geometry »), résistante aux deux types de machines.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, “painstaking” (coordination) is closest in meaning to:',
        options: [
          'hasty and careless',
          'thorough, meticulous, and requiring great effort',
          'financially profitable',
          'completely automated'
        ],
        correct: 1,
        explanation: '« Painstaking » = minutieux, laborieux, exigeant un soin extrême.'
      },
      {
        type: 'mcq', badge: 'Idée centrale', paraRef: 3,
        prompt: 'What is the primary obstacle to post-quantum security according to paragraph 4?',
        options: [
          'Mathematicians have failed to invent quantum-resistant algorithms.',
          'The massive logistical challenge of updating millions of existing hardware and software systems worldwide in time.',
          'Intelligence agencies oppose the use of lattice geometry.',
          'Satellites cannot receive software updates.'
        ],
        correct: 1,
        explanation: '[§4] affirme : « The true bottleneck is no longer mathematical theory, but messy real-world engineering » (migration des systèmes hérités à l’échelle mondiale).'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 0,
        prompt: 'Statement: Peter Shor proved in 1994 that a sufficiently powerful quantum computer could break prime-factorisation encryption.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§1] le mentionne explicitement : « In 1994, mathematician Peter Shor proved on paper that a sufficiently large quantum computer could crack those schemes in hours. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why organisations must adopt post-quantum encryption now and what makes the transition so challenging.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Urgence : progrès de la correction d’erreurs + menace « récolter aujourd’hui, déchiffrer plus tard ».',
        'Réponse existante : algorithmes post-quantiques déjà prêts (réseaux / NIST).',
        'Vrai défi : migration logistique colossale de millions d’équipements anciens sur une décennie.'
      ],
      modelAnswer: 'Advances in quantum error correction mean future machines could crack current encryption, while spies already capture sensitive data to unlock later. Although quantum-resistant mathematical standards are ready, the real hurdle is engineering: migrating millions of ageing banking, industrial, and satellite systems smoothly requires a decade of proactive global coordination.',
      modelNote: '49 mots · Synthèse technique limpide, zéro lifting.'
    }
  },

  {
    id: 'read-japan-robots',
    topic: 'Économie & Travail',
    title: 'Ageing Japan’s Robotics Experiment',
    subtitle: 'With nearly a third of its citizens over sixty-five, Japan offers the world a live preview of how automation can cushion—but not cure—demographic decline.',
    source: 'Adapté du style Financial Times · Démographie & Tech',
    concours: 'CCINP / Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'In Europe and America, robots often trigger anxious headlines about mass technological unemployment. In Japan, where the working-age population has been shrinking for three decades, automation looks less like a threat than an urgent demographic survival kit. Across nursing homes, convenience stores, and precision factories, engineers are deploying machines to fill roles for which human applicants simply no longer exist.',
      'Japan already boasts one of the highest densities of industrial robots on Earth, helping its manufacturers maintain formidable export competitiveness despite acute labour shortages. More recently, government subsidies have backed “carebots”—from hydraulic lifting exoskeletons that spare nurses chronic back pain to conversational companion seals that soothe dementia patients during quiet night shifts.',
      'Yet the nursing-home trials have revealed humbling limits to silicon empathy. Elderly care requires infinite improvisation: noticing a subtle change in a patient’s breathing, coaxing a reluctant resident to eat, or offering warm human reassurance. Robots excel at lifting, monitoring falls, and delivering medicine trays, but they remain clunky and costly when confronted with the messy unpredictability of human fragility.',
      'Demographic economists conclude that Japan’s experiment holds a vital lesson for ageing societies across Europe and East Asia. Robotics can powerfully amplify a smaller workforce and relieve gruelling physical strain, yet machines alone cannot replace human caregivers. Sustaining dignity in an ageing century will also demand higher wages for care workers, flexible retirement, and more open immigration.'
    ],
    glossary: [
      { term: 'cushion', fr: 'amortir / atténuer (un choc)' },
      { term: 'exoskeletons', fr: 'exosquelettes d’assistance physique' },
      { term: 'humbling limits', fr: 'limites qui invitent à l’humilité' },
      { term: 'coaxing', fr: 'persuader avec douceur / amadouer' },
      { term: 'gruelling', fr: 'éreintant / physiquement éprouvant' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Contraste culturel', paraRef: 0,
        prompt: 'Why is robotics perceived more positively in Japan than in much of Europe or America?',
        options: [
          'Because Japanese labour unions legally own all robotics factories.',
          'Because severe demographic shrinking has created acute worker shortages that machines help fill.',
          'Because Japan has banned industrial automation outside hospitals.',
          'Because Japanese workers retire at age eighty-five.'
        ],
        correct: 1,
        explanation: '[§1] oppose les craintes occidentales de chômage technologique au contexte japonais : la population active recule depuis trente ans, faisant des robots un kit de survie démographique.'
      },
      {
        type: 'mcq', badge: 'Limites de la technologie', paraRef: 2,
        prompt: 'What tasks in elderly care continue to defeat robots according to paragraph 3?',
        options: [
          'Lifting heavy beds and delivering medication trays.',
          'Subtle observation, emotional warmth, and improvising around unpredictable human vulnerability.',
          'Detecting sudden falls in hospital corridors.',
          'Manufacturing precision electronic parts.'
        ],
        correct: 1,
        explanation: '[§3] souligne l’écart entre les tâches mécaniques (soulever, livrer) et le soin relationnel qui exige improvisation, empathie et réassurance humaine.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 2,
        prompt: 'In paragraph 3, the adjective “clunky” means:',
        options: [
          'extraordinarily graceful and agile',
          'awkward, clumsy, and poorly adapted',
          'completely silent and invisible',
          'inexpensive to mass-produce'
        ],
        correct: 1,
        explanation: '« Clunky » = lourd, maladroit, peu fluide.'
      },
      {
        type: 'mcq', badge: 'Leçon globale', paraRef: 3,
        prompt: 'Besides robotics, what measures do economists say ageing societies need?',
        options: [
          'Replacing all nurses with companion seals.',
          'Better pay for caregivers, flexible retirement options, and more open immigration.',
          'Eliminating government subsidies for exoskeletons.',
          'Reducing life expectancy through stricter healthcare budgets.'
        ],
        correct: 1,
        explanation: '[§4] cite trois leviers complémentaires indispensables : revaloriser les soignants, assouplir la retraite et ouvrir davantage l’immigration.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 1,
        prompt: 'Statement: Robotic lifting exoskeletons are used in Japanese care facilities to help reduce back injuries among nurses.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§2] mentionne « hydraulic lifting exoskeletons that spare nurses chronic back pain ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain how Japan uses robotics to confront ageing demographics and what limits its experiment reveals.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Apports : compenser la pénurie de main-d’œuvre, soutenir l’industrie et soulager physiquement les soignants (exosquelettes, surveillance).',
        'Limites : incapacité à remplacer l’empathie et l’improvisation humaine → besoin de meilleurs salaires, retraite flexible et immigration.'
      ],
      modelAnswer: 'Facing decades of workforce decline, Japan embraces robots to sustain manufacturing and ease nurses’ physical burden via exoskeletons and fall monitors. Yet nursing trials expose machines’ inability to replicate human empathy and judgement, proving ageing nations must combine automation with better caregiver wages, flexible retirement, and migration.',
      modelNote: '47 mots · Synthèse claire et fidèle, zéro lifting.'
    }
  },

  {
    id: 'read-carbon-offsets',
    topic: 'Climat & Énergie',
    title: 'Can Carbon Offsets Ever Be Trusted?',
    subtitle: 'Airlines and oil majors love promising “carbon-neutral” flights—yet investigations have exposed a sprawling market riddled with phantom climate gains.',
    source: 'Adapté du style The Guardian · Finance & Climat',
    concours: 'Centrale-Supélec',
    readTime: '4 min',
    paragraphs: [
      'For companies struggling to slash emissions quickly, voluntary carbon offsets offered an irresistible shortcut. By paying a few dollars per tonne to protect a tropical rainforest or distribute cleaner cooking stoves abroad, an airline or tech firm could claim its operations were “net zero” without fundamentally altering its business model. At its peak, the voluntary offset market topped two billion dollars annually.',
      'Independent scientific audits, however, have dealt the industry a devastating blow. Examining dozens of flagship forest-conservation projects across South America and Africa, researchers discovered that the vast majority of credits represented “phantom” reductions: project developers routinely exaggerated deforestation baselines, taking credit for saving trees that were never realistically under threat of being logged.',
      'A deeper flaw lies in permanence. Burning a tonne of fossil carbon releases CO₂ that warms the atmosphere for centuries, whereas storing carbon in a planted forest is inherently fragile: a single megafire, beetle outbreak, or political shift can send decades of stored carbon straight back into the sky. Treating the two as mathematically equivalent masks real warming behind comforting accounting.',
      'Rather than scrapping carbon finance altogether—developing nations urgently need funds to protect biodiversity—climate scientists propose strict new rules. Firms should be barred from claiming “carbon neutrality” through cheap avoidance credits, reserving offsets strictly for verified permanent removals such as direct air capture or mineral weathering, and only for the last unavoidable fraction of industrial emissions.'
    ],
    glossary: [
      { term: 'riddled with', fr: 'criblé de / truffé de' },
      { term: 'phantom reductions', fr: 'réductions fantômes / fictives' },
      { term: 'deforestation baselines', fr: 'scénarios de référence de déforestation' },
      { term: 'permanence', fr: 'pérennité / durabilité du stockage' },
      { term: 'mineral weathering', fr: 'altération minérale (piégeage géologique du CO₂)' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'Why did scientific audits classify many forest-conservation carbon credits as “phantom” reductions?',
        options: [
          'Because tropical trees do not absorb carbon dioxide.',
          'Because developers inflated baseline deforestation forecasts and claimed credit for trees not genuinely at risk.',
          'Because airlines refused to pay more than one cent per tonne.',
          'Because satellite images could not photograph South America.'
        ],
        correct: 1,
        explanation: '[§2] explique le biais d’additionnalité : les développeurs gonflaient les scénarios de déforestation fictifs pour s’attribuer le sauvetage d’arbres qui n’étaient pas menacés.'
      },
      {
        type: 'mcq', badge: 'Physique du climat', paraRef: 2,
        prompt: 'What is the “permanence” problem explained in paragraph 3?',
        options: [
          'Fossil-fuel emissions disappear from the sky within five years.',
          'Carbon released from fossil fuels warms the planet for centuries, whereas forest storage can be quickly reversed by fires, pests, or policy changes.',
          'Direct air capture machines permanently emit methane.',
          'Planting forests permanently destroys surrounding rivers.'
        ],
        correct: 1,
        explanation: '[§3] montre l’asymétrie temporelle : le CO₂ fossile dure des siècles, tandis qu’une forêt peut brûler ou être coupée en quelques jours.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, “scrapping” (carbon finance altogether) means:',
        options: [
          'expanding rapidly',
          'abandoning / discarding completely',
          'auditing scientifically',
          'taxing heavily'
        ],
        correct: 1,
        explanation: '« To scrap » = mettre au rebut, abandonner complètement.'
      },
      {
        type: 'mcq', badge: 'Recommandations', paraRef: 3,
        prompt: 'Under the scientists’ stricter rules in paragraph 4, when should carbon offsets be used?',
        options: [
          'To replace every emission cut in aviation and oil extraction.',
          'Exclusively through verified permanent carbon removals, and only for residual emissions that cannot otherwise be eliminated.',
          'Only to finance cheap forest-avoidance claims on airline tickets.',
          'Never under any circumstances, even for heavy cement plants.'
        ],
        correct: 1,
        explanation: '[§4] réserve les crédits aux retraits permanents vérifiés (DAC, altération minérale) et uniquement pour la fraction résiduelle incompressible.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 3,
        prompt: 'Statement: Climate scientists want to end all international financial flows supporting forest biodiversity in developing countries.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§4] précise l’inverse : « Rather than scrapping carbon finance altogether—developing nations urgently need funds to protect biodiversity ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why voluntary carbon offsets have lost credibility and how scientists propose reforming the system.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Défauts : crédits fantômes (scénarios gonflés d’arbres non menacés) + non-permanence des forêts face aux incendies comparée au CO₂ fossile.',
        'Réforme : interdire le marketing « neutre en carbone » par crédits bon marché ; réserver les compensations aux retraits durables vérifiés pour émissions résiduelles.'
      ],
      modelAnswer: 'Audits show most voluntary forest offsets inflate deforestation risks, creating illusory savings, while wildfires make tree storage far less permanent than fossil warming. Rather than ending conservation funding, scientists propose banning cheap neutrality claims and restricting offsets solely to verified permanent carbon removals covering residual unavoidable emissions.',
      modelNote: '47 mots · Reformulation exacte, rigueur scientifique exemplaire.'
    }
  },

  {
    id: 'read-meritocracy',
    topic: 'Éducation & Recherche',
    title: 'The Meritocracy Trap in Anglo-American Universities',
    subtitle: 'Selective admissions were meant to replace inherited privilege with talent—yet a booming test-prep industry has turned merit itself into an inheritable asset.',
    source: 'Adapté du style The Economist · Éducation & Société',
    concours: 'X-ENS',
    readTime: '4 min',
    paragraphs: [
      'When British and American universities replaced aristocratic patronage with standardised entrance exams in the mid-twentieth century, reformers hailed the triumph of meritocracy. Talent, not family surname, would henceforth unlock Oxford, Cambridge, and Harvard. For a generation, generous public grants and booming post-war growth did indeed lift thousands of bright working-class students into positions of leadership.',
      'Over recent decades, however, the meritocratic ladder has quietly tilted back toward wealth. Affluent families now invest staggering sums in private schooling, bespoke admissions consultants, test-prep tutors, and unpaid overseas internships designed to polish a teenager’s résumé. At several Ivy League campuses, more undergraduates come from the top one per cent of the income distribution than from the entire bottom sixty per cent combined.',
      'Philosopher Michael Sandel identifies an even subtler corrosion: the “tyranny of merit”. When elites convince themselves that their credentials stem purely from personal brilliance and hard work, they grow blind to structural luck—and look down on non-graduates as architects of their own stagnation. That quiet hubris, sociologists argue, fuels deep populist resentment against credentialed experts.',
      'Reformers stop short of dismantling academic standards, which remain vital for medicine and engineering. Instead, they advocate contextual admissions that evaluate achievement relative to a pupil’s school resources, robust investment in vocational colleges, and modest wealth-blind lotteries among equally qualified finalists—reminding society that human dignity cannot be reduced to a test score.'
    ],
    glossary: [
      { term: 'aristocratic patronage', fr: 'cooptation aristocratique / piston' },
      { term: 'bespoke', fr: 'sur mesure (haut de gamme)' },
      { term: 'hubris', fr: 'hybris / orgueil démesuré' },
      { term: 'contextual admissions', fr: 'admissions contextualisées (tenant compte du lycée d’origine)' },
      { term: 'credentialed experts', fr: 'experts diplômés' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'How have wealthy families reshaped supposedly merit-based university admissions?',
        options: [
          'By abolishing standardised entrance exams across America.',
          'By spending heavily on private schools, specialised tutoring, and curated extracurriculars to maximise exam and application scores.',
          'By refusing to send their children to Oxford or Harvard.',
          'By demanding equal representation for the bottom sixty per cent.'
        ],
        correct: 1,
        explanation: '[§2] montre comment l’argent achète désormais le « mérite » mesurable via écoles privées, consultants d’admission et stages non rémunérés.'
      },
      {
        type: 'mcq', badge: 'Analyse philosophique', paraRef: 2,
        prompt: 'What social danger does Michael Sandel associate with the “tyranny of merit”?',
        options: [
          'Universities stop teaching philosophy and history.',
          'Successful elites attribute their status entirely to personal virtue, breeding arrogance and provoking populist backlash among non-graduates.',
          'Students refuse to prepare for standardised tests.',
          'Working-class pupils earn higher salaries than university graduates.'
        ],
        correct: 1,
        explanation: '[§3] expose la thèse de Sandel : croire ne rien devoir à la chance engendre l’orgueil des gagnants (« hubris ») et le ressentiment populiste des non-diplômés.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, “stop short of dismantling” means reformers:',
        options: [
          'completely abolish academic standards immediately',
          'choose not to go so far as eliminating academic standards',
          'fail because they run out of funding',
          'refuse to discuss medical or engineering schools'
        ],
        correct: 1,
        explanation: '« To stop short of + V-ing » = ne pas aller jusqu’à faire quelque chose.'
      },
      {
        type: 'mcq', badge: 'Propositions', paraRef: 3,
        prompt: 'Which combination of reforms is suggested in paragraph 4?',
        options: [
          'Higher tuition fees and banning all vocational colleges.',
          'Contextual admissions, stronger vocational pathways, and selective lotteries among equally qualified applicants.',
          'Returning to aristocratic family surnames.',
          'Eliminating all admission criteria for medical schools.'
        ],
        correct: 1,
        explanation: '[§4] propose trois pistes mesurées : admissions contextualisées, valorisation des filières professionnelles et tirage au sort parmi les candidats de niveau équivalent.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 1,
        prompt: 'Statement: At several Ivy League universities, students from the richest 1% outnumber students from the entire bottom 60% of households combined.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§2] cite cette donnée célèbre (issu des travaux de Raj Chetty) : « more undergraduates come from the top one per cent... than from the entire bottom sixty per cent combined ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why selective university meritocracy is criticised today and summarise the reforms proposed.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Critique sociale : capture par les familles aisées (coaching, écoles privées) + orgueil méritocratique alimentant le ressentiment populiste.',
        'Réformes : maintenir l’exigence tout en intégrant admissions contextualisées, formations professionnelles solides et tirage au sort entre finalistes égaux.'
      ],
      modelAnswer: 'Affluent parents now buy competitive advantage through private schooling and coaching, turning meritocracy into inherited privilege while fostering elite arrogance and populist resentment. Without abandoning standards, reformers advocate contextual admissions reflecting pupils’ opportunities, better-funded vocational colleges, and lotteries among equally qualified candidates.',
      modelNote: '44 mots · Droit au but, vocabulaire de sociologie politique irréprochable.'
    }
  },

  {
    id: 'read-mrna-cancer',
    topic: 'Santé & Bioéthique',
    title: 'mRNA Beyond Covid: The Next Frontier Against Cancer',
    subtitle: 'The genetic technology that produced pandemic vaccines in record time is now being tailored to train individual immune systems to hunt down tumours.',
    source: 'Adapté du style Nature · Médecine & Innovation',
    concours: 'BCPST / Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'Before 2020, messenger RNA—the fleeting genetic molecule that instructs cells which proteins to manufacture—was regarded by many pharmaceutical executives as a clever academic curiosity too unstable for everyday clinics. The triumph of Covid-19 vaccines vindicated decades of patient basic research, proving that lipid nanoparticles could safely deliver mRNA blueprints into billions of human arms.',
      'Oncologists are now adapting that very platform to one of medicine’s oldest foes: cancer. Unlike preventative infectious-disease jabs, therapeutic cancer vaccines are bespoke. After surgeons remove a melanoma or pancreatic tumour, geneticists sequence its DNA, pinpoint unique mutant proteins absent from healthy tissue, and encode up to thirty of those “neoantigens” into a custom mRNA injection designed exclusively for that patient.',
      'Early Phase II trial results have electrified cancer conferences. When combined with existing immunotherapy drugs, personalised mRNA shots nearly halved the risk of deadly melanoma recurrence or death over three years compared with immunotherapy alone. Crucially, side effects resembled a brief bout of flu rather than the punishing toxicity of conventional chemotherapy.',
      'Yet formidable obstacles stand between promising trials and universal care. Sequencing each tumour and manufacturing a bespoke batch within weeks currently costs tens of thousands of dollars and strains hospital logistics. Ensuring personalised mRNA oncology does not become a boutique privilege for wealthy patients will require automated micro-factories, public-health price negotiations, and larger Phase III trials confirming long-term survival.'
    ],
    glossary: [
      { term: 'vindicated', fr: 'donné raison à / confirmé avec éclat' },
      { term: 'bespoke', fr: 'personnalisé / conçu sur mesure' },
      { term: 'neoantigens', fr: 'néo-antigènes (protéines mutantes propres à la tumeur)' },
      { term: 'recurrence', fr: 'récidive (d’un cancer)' },
      { term: 'boutique privilege', fr: 'privilège réservé à une clientèle fortunée' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'How do therapeutic mRNA cancer vaccines differ from standard Covid-19 vaccines?',
        options: [
          'They prevent healthy people from ever developing any genetic mutation.',
          'They are custom-manufactured for each patient using unique mutant proteins sequenced from their own tumour.',
          'They rely on traditional chemotherapy chemicals instead of lipid nanoparticles.',
          'They require no surgical biopsy or DNA sequencing.'
        ],
        correct: 1,
        explanation: '[§2] détaille leur caractère sur mesure (« bespoke ») : séquençage de la tumeur du patient pour coder jusqu’à trente néo-antigènes uniques dans l’injection.'
      },
      {
        type: 'mcq', badge: 'Résultats cliniques', paraRef: 2,
        prompt: 'What encouraging outcome emerged from early melanoma Phase II trials?',
        options: [
          'Patients no longer needed surgery or any other medication.',
          'Pairing custom mRNA shots with immunotherapy roughly cut recurrence or death risk in half with mild flu-like side effects.',
          'Side effects proved harsher than conventional chemotherapy.',
          'Tumours vanished within twenty-four hours in 100% of cases.'
        ],
        correct: 1,
        explanation: '[§3] souligne la quasi-division par deux du risque de récidive/décès sur trois ans associée à une tolérance bien meilleure que la chimiothérapie.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 0,
        prompt: 'In paragraph 1, “vindicated” (decades of basic research) means:',
        options: [
          'discredited as a waste of public funds',
          'justified and proved right after long scepticism',
          'postponed indefinitely',
          'replaced with simpler pills'
        ],
        correct: 1,
        explanation: '« To vindicate » = justifier a posteriori, donner raison après des années de doute.'
      },
      {
        type: 'mcq', badge: 'Enjeux d’accès', paraRef: 3,
        prompt: 'What challenges could prevent personalised mRNA therapies from reaching all patients?',
        options: [
          'Lipid nanoparticles cannot be used in oncology.',
          'High custom-manufacturing costs, complex hospital logistics, and the need for broader Phase III validation.',
          'Oncologists refuse to combine mRNA with immunotherapy.',
          'Governments have outlawed DNA sequencing.'
        ],
        correct: 1,
        explanation: '[§4] pointe le coût unitaire élevé, la logistique de fabrication personnalisée rapide et la nécessité d’essais de phase III à grande échelle.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 0,
        prompt: 'Statement: Before 2020, most pharmaceutical executives eagerly invested billions into mRNA vaccines because the molecule was remarkably stable.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§1] dit l’exact contraire : beaucoup la jugeaient une « clever academic curiosity too unstable for everyday clinics ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain how personalised mRNA cancer vaccines work and outline the obstacles to making them widely accessible.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Principe : séquençage de la tumeur du patient → vaccin ARNm sur mesure entraînant le système immunitaire contre les protéines mutantes (résultats prometteurs contre le mélanome).',
        'Obstacles : coût élevé, délais/logistique de production individuelle et besoin d’essais phase III + automatisation/négociation des prix.'
      ],
      modelAnswer: 'Personalised mRNA oncology sequences each patient’s tumour to craft custom injections instructing immunity to attack mutant cancer proteins, sharply curbing melanoma relapse with mild side effects. However, steep manufacturing costs and complex logistics threaten equal access, requiring automated production, public pricing deals, and broader clinical validation.',
      modelNote: '46 mots · Précision biomédicale remarquable, zéro lifting.'
    }
  },

  {
    id: 'read-facial-rec',
    topic: 'Société & Villes',
    title: 'When Facial Recognition Meets the Street',
    subtitle: 'Police forces hail live biometric cameras as a breakthrough against violent crime—while civil-liberties groups fear the quiet death of urban anonymity.',
    source: 'Adapté du style The Guardian · Sécurité & Libertés',
    concours: 'CCINP / Mines-Ponts',
    readTime: '4 min',
    paragraphs: [
      'Strolling through a crowded shopping avenue in London or Cardiff, passers-by may encounter a parked police van mounted with rotating lenses. Inside, live facial-recognition software scans thousands of faces per minute, converting geometric features into mathematical templates and checking them instantaneously against watchlists of wanted suspects. Within seconds, an alert flashes if a match appears.',
      'Police chiefs argue that opposing the tool amounts to tying officers’ hands with outdated methods. Live deployments in Britain have led to hundreds of arrests—including repeat shoplifters and suspects wanted for violent assaults—at a fraction of the manpower traditional patrols require. Used transparently under strict watchlists, proponents insist, cameras keep streets safer without infringing on law-abiding citizens’ daily routines.',
      'Civil-liberties advocates and independent auditors see a far darker precedent. Early algorithms exhibited glaring demographic biases, misidentifying Black and Asian faces at markedly higher rates than white men and exposing innocent shoppers to humiliating public stops. Even if accuracy reached ninety-nine point nine per cent, critics argue, scanning every bystander without individualised suspicion turns the presumption of innocence upside down.',
      'The broader danger is psychological: the chilling effect on democratic life. When citizens know a state database can log who attends a climate rally, visits a trade-union hall, or enters a clinic, public space loses the anonymity that makes free association possible. Europe’s AI Act therefore bans real-time biometric street scanning except for narrow emergencies—drawing a bold line between targeted policing and ubiquitous surveillance.'
    ],
    glossary: [
      { term: 'watchlists', fr: 'listes de personnes recherchées' },
      { term: 'law-abiding', fr: 'respectueux des lois' },
      { term: 'presumption of innocence', fr: 'présomption d’innocence' },
      { term: 'chilling effect', fr: 'effet dissuasif / autocensure par crainte de surveillance' },
      { term: 'free association', fr: 'liberté de réunion / d’association' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 1,
        prompt: 'Why do British police chiefs defend deploying live facial-recognition vans?',
        options: [
          'They claim it replaces all criminal courts with automated fines.',
          'It enables rapid identification and arrest of wanted suspects using far less police manpower.',
          'It stores permanent profiles of every innocent shopper for ten years.',
          'It eliminates shoplifting across the entire European Union.'
        ],
        correct: 1,
        explanation: '[§2] résume l’argument sécuritaire : centaines d’arrestations (vols répétés, agressions) avec beaucoup moins d’effectifs mobilisés.'
      },
      {
        type: 'mcq', badge: 'Objection de principe', paraRef: 2,
        prompt: 'Why do critics remain opposed even if facial-recognition software achieved 99.9% accuracy?',
        options: [
          'Because cameras consume too much diesel fuel.',
          'Because scanning every passer-by without individual suspicion undermines the presumption of innocence.',
          'Because watchlists are updated only once a year.',
          'Because police officers dislike mathematical templates.'
        ],
        correct: 1,
        explanation: '[§3] dépasse le seul problème des biais raciaux : même parfaitement exacte, la biométrie de masse inverse la présomption d’innocence en traitant chaque passant comme suspect.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 3,
        prompt: 'In paragraph 4, the “chilling effect” refers to:',
        options: [
          'cold weather interfering with outdoor camera lenses',
          'citizens refraining from protests or free association out of fear of being tracked',
          'a sudden drop in violent street crime during winter',
          'officers feeling discouraged by EU regulations'
        ],
        correct: 1,
        explanation: 'En droit des libertés publiques, le « chilling effect » désigne l’autocensure qui refroidit l’exercice des libertés (manifester, se réunir) sous l’œil de la surveillance.'
      },
      {
        type: 'mcq', badge: 'Réponse réglementaire', paraRef: 3,
        prompt: 'How does the European Union’s AI Act handle real-time facial recognition in public streets?',
        options: [
          'It mandates live cameras in every European shopping avenue.',
          'It prohibits real-time biometric scanning in public spaces apart from strictly limited emergency exceptions.',
          'It delegates all rules to private camera manufacturers.',
          'It allows unlimited surveillance during political protests.'
        ],
        correct: 1,
        explanation: '[§4] indique que l’AI Act interdit le scan biométrique en temps réel dans la rue, sauf exceptions d’urgence très encadrées.'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 2,
        prompt: 'Statement: Independent audits found that early facial-recognition algorithms misidentified Black and Asian faces more frequently than white men.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 0,
        explanation: 'VRAI. [§3] le précise : « misidentifying Black and Asian faces at markedly higher rates than white men ».'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, contrast the policing case for live street facial recognition with the civil-liberties objections and mention the EU’s approach.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Argument policier : efficacité rapide pour arrêter des suspects recherchés avec moins d’effectifs.',
        'Objections : biais démographiques, atteinte à la présomption d’innocence et effet dissuasif sur les libertés/manifestations.',
        'Approche UE : interdiction de principe via l’AI Act hors urgences strictes.'
      ],
      modelAnswer: 'Police hail live facial recognition for rapidly catching wanted offenders with limited staffing. Critics counter that algorithmic bias harms minorities, mass scanning erodes the presumption of innocence, and lost anonymity intimidates civic protest. Accordingly, Europe’s AI Act bans real-time street biometrics except in narrowly defined emergencies.',
      modelNote: '46 mots · Bilan équilibré et juridique très solide, zéro lifting.'
    }
  },

  {
    id: 'read-space-junk',
    topic: 'Sciences & IA',
    title: 'Space Junk and the Tragedy of the Orbital Commons',
    subtitle: 'Reusable rockets have democratised access to orbit—but without traffic laws, a cascading cloud of shrapnel could lock humanity out of space.',
    source: 'Adapté du style Scientific American · Espace & Droit',
    concours: 'Centrale-Supélec / CCINP',
    readTime: '4 min',
    paragraphs: [
      'For half a century after Sputnik, low Earth orbit felt as boundless as the open ocean. That illusion has evaporated within five years. Plunging launch costs have unleashed commercial mega-constellations beaming broadband from hundreds of kilometres overhead: more active satellites now circle Earth than were launched during the entire first six decades of the Space Age combined.',
      'Alongside functioning spacecraft hurtles a lethal swarm of junk—spent rocket stages, defunct satellites, and more than a million untracked metal shards larger than a centimetre. Travelling at nearly eight kilometres per second, even a stray bolt carries the kinetic punch of a hand grenade. Satellite operators already execute tens of thousands of collision-avoidance manoeuvres every year, burning precious fuel and shortening missions.',
      'Astrophysicists warn of the “Kessler syndrome”, a self-sustaining chain reaction in which a single major smash spawns thousands of fragments that in turn shatter neighbouring craft. Should such a cascade ignite in crowded orbital shells, vital infrastructure underpinning GPS navigation, climate monitoring, precision farming, and financial timing could be degraded for generations.',
      'Governance lags dangerously behind engineering. Existing space treaties date back to 1967 and contain no binding speed limits, disposal fines, or orbital traffic-control agency. Encouragingly, both American and European regulators have tightened post-mission de-orbit deadlines from twenty-five years to five, and prototypes of robotic “tow-truck” satellites are under test. Yet like fisheries on the high seas, orbit will stay usable only if every spacefaring nation accepts enforceable rules.'
    ],
    glossary: [
      { term: 'shrapnel', fr: 'éclats métalliques / projectiles' },
      { term: 'hurtles', fr: 'file à toute allure / fonce violemment' },
      { term: 'kinetic punch', fr: 'énergie cinétique / force d’impact' },
      { term: 'Kessler syndrome', fr: 'syndrome de Kessler (réaction en chaîne de collisions orbitales)' },
      { term: 'spacefaring nation', fr: 'puissance spatiale' }
    ],
    questions: [
      {
        type: 'mcq', badge: 'Compréhension fine', paraRef: 0,
        prompt: 'What has caused the abrupt crowding of low Earth orbit over the past five years?',
        options: [
          'An international treaty requiring every nation to launch weather balloons.',
          'Falling rocket launch costs enabling vast commercial broadband satellite constellations.',
          'The dismantling of the International Space Station.',
          'A natural meteor shower trapped near Earth’s equator.'
        ],
        correct: 1,
        explanation: '[§1] attribue la saturation récente à la chute des coûts de lancement et au déploiement des méga-constellations commerciales.'
      },
      {
        type: 'mcq', badge: 'Concept scientifique', paraRef: 2,
        prompt: 'What is the “Kessler syndrome” described in paragraph 3?',
        options: [
          'A medical disorder affecting astronauts after prolonged weightlessness.',
          'A runaway chain reaction of orbital collisions generating exponentially more debris.',
          'A radio interference effect caused by solar flares.',
          'A legal dispute over mining rights on the Moon.'
        ],
        correct: 1,
        explanation: '[§3] définit le syndrome de Kessler comme une réaction en chaîne auto-entretenue de collisions détruisant les satellites voisins.'
      },
      {
        type: 'mcq', badge: 'Vocabulaire en contexte', paraRef: 1,
        prompt: 'In paragraph 2, “defunct” (satellites) means:',
        options: [
          'newly upgraded and solar-powered',
          'no longer operating / out of service',
          'operated exclusively by military forces',
          'invisible to ground radar'
        ],
        correct: 1,
        explanation: '« Defunct » = hors service, qui ne fonctionne plus.'
      },
      {
        type: 'mcq', badge: 'Gouvernance', paraRef: 3,
        prompt: 'What recent regulatory step does paragraph 4 highlight as encouraging?',
        options: [
          'A total worldwide ban on commercial broadband satellites.',
          'Shortening mandatory end-of-life satellite de-orbit deadlines from twenty-five years to five, alongside debris-removal prototypes.',
          'Abolishing the 1967 Outer Space Treaty.',
          'Moving all GPS satellites onto the Moon.'
        ],
        correct: 1,
        explanation: '[§4] cite le raccourcissement du délai de désorbitation de 25 à 5 ans aux États-Unis et en Europe, ainsi que les satellites « dépanneurs ».'
      },
      {
        type: 'tfng', badge: 'Vrai / Faux / Non mentionné', paraRef: 3,
        prompt: 'Statement: The 1967 space treaties already impose strict financial fines on companies that leave dead rockets in orbit.',
        options: ['True (Vrai)', 'False (Faux)', 'Not Given (Non mentionné)'],
        correct: 1,
        explanation: 'FAUX. [§4] dit exactement l’inverse : « Existing space treaties date back to 1967 and contain no binding speed limits, disposal fines, or orbital traffic-control agency. »'
      }
    ],
    openQuestion: {
      prompt: 'In 35–55 words, explain why orbital debris threatens everyday life on Earth and what governance reforms are needed.',
      minWords: 35, maxWords: 55,
      criteria: [
        'Risque : prolifération des méga-constellations + débris hypervéloces pouvant déclencher une cascade de collisions (syndrome de Kessler) privant la Terre de GPS, météo, finance.',
        'Réformes : traités de 1967 obsolètes → délais de désorbitation raccourcis (5 ans), nettoyage robotisé et règles internationales contraignantes.'
      ],
      modelAnswer: 'Cheap rockets have packed low orbit with commercial constellations and high-speed shrapnel. A cascading Kessler collision could cripple GPS, climate monitoring, and financial networks for decades. Because 1967 treaties lack enforcement, keeping space accessible demands shorter five-year disposal deadlines, debris-removal craft, and binding global traffic rules.',
      modelNote: '47 mots · Synthèse fluide, vocabulaire spatial exact, zéro lifting.'
    }
  }
];

// =========================================================================
// 32 EXERCICES DE RÉSUMÉ / PRÉCIS CPGE (CALIBRAGE STRICT & ANTI-LIFTING)
// =========================================================================
const SUMMARY_EXERCISES = [
  {
    id: 'sum-01', topic: 'Sciences & IA', concours: 'Mines-Ponts',
    title: 'Open-Source AI: Innovation Engine or Security Gamble?',
    source: 'Style The Economist · IA & Sécurité',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'The fiercest philosophical divide in Silicon Valley no longer separates tech optimists from sceptics, but champions of “open-weight” AI models from firms keeping their systems strictly proprietary. Advocates of open-source AI argue that publishing model weights prevents a handful of American monopolies from controlling foundational intelligence, accelerates academic safety audits, and lets hospitals or European start-ups customise tools without leaking confidential data to outside servers.',
      'National-security officials counter that once a powerful model’s weights are posted online, no kill switch exists. Malicious actors can effortlessly strip away built-in ethical guardrails, turning general-purpose software into automated phishing engines or guides for synthesising dangerous pathogens. Unlike closed APIs that can be patched or revoked overnight, leaked code circulates permanently.',
      'Policy researchers increasingly favour a tiered compromise: keeping smaller, everyday models openly accessible while subjecting frontier systems above strict compute thresholds to pre-release safety evaluations—balancing democratic innovation against irreversible misuse.'
    ],
    keyPoints: [
      { label: 'Avantages open-source (anti-monopole, audits académiques, confidentialité/personnalisation)', pattern: /\b(monopol|audit|custom|adapt|privacy|confidential|academ|democrat)/i },
      { label: 'Risques sécuritaires (irréversible, suppression des garde-fous, cyberattaques/pathogènes)', pattern: /\b(irrevers|permanent|strip|remov|guardrail|safety|misuse|phish|pathogen|biolog|cyber|malicious)/i },
      { label: 'Compromis gradué (modèles courants ouverts, systèmes de pointe évalués selon leur puissance)', pattern: /\b(tier|compromis|threshold|evaluat|frontier|smaller|balanc|audit)/i }
    ],
    modelSummary: 'Supporters of open-weight AI contend that sharing code curbs corporate monopolies, fosters academic scrutiny, and protects local data privacy. Security officials warn, however, that once released, ethical restrictions can be permanently stripped for cybercrime or biological misuse. Experts therefore advocate tiered governance: keeping modest models open while testing high-compute frontier systems before release.',
    reformulations: [
      '« prevents a handful of American monopolies from controlling » → « curbs corporate monopolies »',
      '« no kill switch exists / circulates permanently » → « permanently stripped »',
      '« pre-release safety evaluations » → « testing high-compute frontier systems before release »'
    ]
  },
  {
    id: 'sum-02', topic: 'Sciences & IA', concours: 'CCINP',
    title: 'The Rise of AI Tutors in Secondary Classrooms',
    source: 'Style The Guardian · Éducation & IA',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'For forty years, education researchers have known that one-to-one human tutoring dramatically outperforms classroom lectures—yet hiring a private tutor for every pupil remained financially impossible. Conversational AI tutors promise to democratise that advantage, patiently guiding struggling teenagers through algebra proofs or grammar drills at midnight without embarrassment or hourly fees.',
      'Early classroom trials, however, expose a subtle cognitive trap. Whenever chatbots supply instant polished answers rather than Socratic hints, pupils finish homework faster yet perform noticeably worse on unassisted paper exams. Productive struggle—the frustrating process of testing false paths—is precisely what consolidates memory; outsourcing it creates an illusion of mastery.',
      'Educators conclude that AI tools help learning only when carefully engineered to withhold final answers and embedded under human teachers who sustain motivation, discipline, and social belonging.'
    ],
    keyPoints: [
      { label: 'Promesse : démocratiser le tutorat individuel personnalisé à faible coût', pattern: /\b(democrat|affordable|tutor|personali[sz]|one-to-one|individual)/i },
      { label: 'Piège cognitif : réponses directes suppriment l’effort fécond et dégradent les résultats sans aide', pattern: /\b(effort|struggle|trap|illusion|worse|exam|shortcut|answer|depend|passive)/i },
      { label: 'Condition : guidage socratique sans donner la solution + encadrement humain indispensable', pattern: /\b(hint|socratic|withhold|guide|human\s+teacher|teacher|supervis|motivat)/i }
    ],
    modelSummary: 'AI tutors promise affordable, personalised academic support once restricted to wealthy families. Yet classroom trials reveal a learning trap: chatbots providing direct answers eliminate the mental effort required to build memory, lowering students’ independent exam scores. Consequently, educators stress that software must offer Socratic guidance rather than solutions, while remaining supervised by human teachers.',
    reformulations: [
      '« financially impossible / without hourly fees » → « affordable... once restricted to wealthy families »',
      '« productive struggle / consolidates memory » → « mental effort required to build memory »',
      '« withhold final answers » → « offer Socratic guidance rather than solutions »'
    ]
  },
  {
    id: 'sum-03', topic: 'Sciences & IA', concours: 'X-ENS',
    title: 'Autonomous Vehicles and the Moral Trolley Problem',
    source: 'Style Scientific American · Éthique & Mobilité',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Autonomous-car engineers have grown weary of philosophers asking whether a driverless vehicle should swerve into a single pedestrian to spare three passengers. In real traffic, sensors and braking software rarely confront cinematic life-or-death dilemmas; far more often, safety hinges on mundane statistical trade-offs—such as how much lateral clearance to give a cyclist or whether to edge cautiously through an unmarked intersection.',
      'Yet the deeper ethical challenge refuses to vanish: legal and moral accountability. Human motorists cause roughly ninety per cent of road fatalities through speeding, fatigue, or alcohol, meaning autonomous fleets could ultimately save tens of thousands of lives. Still, public tolerance for machine error is vastly lower than for human folly; a single fatal software blunder triggers global headlines and regulatory suspensions.',
      'Transport ethicists argue that building social acceptance demands transparent accident databases, independent safety certification akin to commercial aviation, and clear manufacturer liability rather than shifting blame onto passive human “safety drivers”.'
    ],
    keyPoints: [
      { label: 'Réalité technique : arbitrages statistiques quotidiens plutôt que dilemmes philosophiques spectaculaires', pattern: /\b(statistic|mundane|everyday|routine|trolley|dilemma|clearance|traffic)/i },
      { label: 'Paradoxe d’acceptabilité : potentiel énorme de vies sauvées vs tolérance sociale très faible aux erreurs machine', pattern: /\b(save|lives|human\s+error|toleran|public|trust|fatal|blunder|mistake|accept)/i },
      { label: 'Conditions : transparence des données, certification type aviation et responsabilité claire des constructeurs', pattern: /\b(transparen|certif|aviation|liab|accountab|manufacturer|blame)/i }
    ],
    modelSummary: 'Contrary to dramatic philosophical dilemmas, self-driving software mainly manages everyday statistical traffic risks. Although autonomous fleets could prevent vast numbers of human-caused fatalities, society tolerates machine blunders far less readily than driver negligence. Ethicists contend that earning public trust requires open accident data, aviation-style safety certification, and clear manufacturer liability instead of blaming passive human monitors.',
    reformulations: [
      '« cinematic life-or-death dilemmas / mundane statistical trade-offs » → « dramatic philosophical dilemmas / everyday statistical traffic risks »',
      '« public tolerance for machine error is vastly lower » → « society tolerates machine blunders far less readily »',
      '« shifting blame onto passive human safety drivers » → « blaming passive human monitors »'
    ]
  },
  {
    id: 'sum-04', topic: 'Sciences & IA', concours: 'Centrale-Supélec',
    title: 'Undersea Internet Cables: The Fragile Arteries of Globalisation',
    source: 'Style Financial Times · Infrastructures & Cyber',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Despite the ubiquity of satellites, more than ninety-eight per cent of international internet traffic—including ten trillion dollars in daily financial transfers—flows through roughly five hundred fibre-optic cables resting unguarded on the ocean floor. Scarcely thicker than a garden hose, these submerged glass strands underpin cloud computing, remote surgery, and diplomatic communications alike.',
      'Historically, accidental damage from ship anchors and fishing trawlers accounted for almost all outages, swiftly patched by a small fleet of specialised repair vessels. Recently, however, naval intelligence agencies have warned of deliberate seabed sabotage in strategic chokepoints such as the Red Sea and the Baltic, where attributing covert underwater interference remains notoriously difficult.',
      'Securing global connectivity now requires rerouting redundancy across multiple oceans, expanding allied cable-repair fleets, deploying acoustic seabed sensors, and investing in satellite backups for emergency resilience.'
    ],
    keyPoints: [
      { label: 'Rôle vital : quasi-totalité du trafic internet et des flux financiers passe par des câbles sous-marins fragiles', pattern: /\b(cable|subsea|seabed|undersea|ocean|fibre|fiber|traffic|financial|global)/i },
      { label: 'Menace croissante : au-delà des accidents (ancres/chaluts), risque de sabotage délibéré difficile à attribuer', pattern: /\b(sabotage|deliberat|covert|attack|anchor|trawl|chokepoint|attribut|vulnerab)/i },
      { label: 'Parades : redondance des routes, navires réparateurs, capteurs acoustiques et secours satellitaire', pattern: /\b(redundan|rerout|repair|fleet|sensor|satellite|resilien|backup)/i }
    ],
    modelSummary: 'Overwhelmingly, global data and financial transfers depend not on satellites, but on a few hundred slender seabed fibre-optic cables. Beyond accidental anchor or trawler snags, intelligence agencies now fear covert sabotage at maritime chokepoints that proves hard to attribute. Protecting connectivity demands redundant routing, larger repair fleets, underwater sensors, and satellite emergency backups.',
    reformulations: [
      '« more than ninety-eight per cent of international internet traffic » → « Overwhelmingly, global data »',
      '« scarcely thicker than a garden hose » → « slender seabed fibre-optic cables »',
      '« attributing covert underwater interference remains notoriously difficult » → « covert sabotage... proves hard to attribute »'
    ]
  },
  {
    id: 'sum-05', topic: 'Climat & Énergie', concours: 'X-ENS',
    title: 'Solar Geoengineering: Playing God with the Stratosphere?',
    source: 'Style Nature · Climat & Éthique',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'As global temperatures flirt with critical warming thresholds, a once-taboo proposal is creeping into mainstream climate journals: stratospheric aerosol injection. Inspired by volcanic eruptions that temporarily cool the planet, the technique would deploy high-altitude aircraft to spray reflective sulphate particles into the upper atmosphere, bouncing a tiny fraction of sunlight back into space at a surprisingly low direct cost.',
      'Climate modellers warn, however, that dimming the sun treats symptoms rather than root causes. Ocean acidification from unabated CO₂ would continue unabated, regional monsoon rainfall vital to billions of Asian farmers could shift unpredictably, and halting spraying abruptly would unleash catastrophic “termination shock”—decades of pent-up warming compressed into a few scorching years.',
      'Even more troublingly, no international body governs who sets the global thermostat. While most scientists oppose deployment today, many argue that banning small-scale research blindly leaves humanity dangerously ignorant should desperate nations act unilaterally.'
    ],
    keyPoints: [
      { label: 'Principe : injecter des aérosols réfléchissants (type volcan) pour refroidir rapidement et à faible coût', pattern: /\b(aerosol|particle|sulphate|sulfate|reflect|sunlight|cool|volcan|cheap|low\s+cost)/i },
      { label: 'Dangers majeurs : acidification intacte, dérèglement des moussons et choc terminal en cas d’arrêt', pattern: /\b(acidif|monsoon|rain|termination|abrupt|symptom|stop|halt|unpredict)/i },
      { label: 'Gouvernance : absence de régulation mondiale face au risque unilatéral, plaidoyer pour une recherche prudente sans déploiement', pattern: /\b(govern|unilateral|thermostat|research|study|ban|deploy|treaty|oversight)/i }
    ],
    modelSummary: 'Stratospheric aerosol spraying could cheaply cool Earth by reflecting sunlight like volcanoes, yet it masks warming without curbing carbon or ocean acidification. Critics warn of disrupted Asian monsoons, catastrophic warming if spraying ever stopped, and zero global governance over who controls the climate. While opposing deployment, many researchers urge transparent small-scale studies rather than blind ignorance against unilateral action.',
    reformulations: [
      '« treats symptoms rather than root causes » → « masks warming without curbing carbon »',
      '« termination shock / pent-up warming » → « catastrophic warming if spraying ever stopped »',
      '« leaves humanity dangerously ignorant » → « rather than blind ignorance »'
    ]
  },
  {
    id: 'sum-06', topic: 'Climat & Énergie', concours: 'Centrale-Supélec',
    title: 'Why Hydrogen Struggles to Replace Petrol in Passenger Cars',
    source: 'Style The Economist · Énergie & Physique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'For two decades, several Asian and European carmakers championed hydrogen fuel-cell sedans as the cleanest successor to petrol: refuelling takes five minutes and the tailpipe emits pure water vapour. Yet showroom sales have stalled dramatically while battery-electric vehicles have surged ahead.',
      'The obstacle is ruthless thermodynamics rather than marketing. Producing green hydrogen via renewable electrolysis, compressing and transporting the gas, and converting it back into electricity inside a car loses roughly two-thirds of the original renewable power. Charging a lithium battery directly wastes less than a fifth, meaning hydrogen cars demand three times as many wind turbines to travel the same distance.',
      'Energy engineers therefore urge governments to stop subsidising hydrogen passenger cars and reserve scarce green hydrogen strictly for “hard-to-abate” sectors where heavy batteries fail—such as steelmaking, fertilisers, shipping, and long-haul aviation.'
    ],
    keyPoints: [
      { label: 'Contraste commercial : voitures à hydrogène en échec malgré un plein rapide, surpassées par les batteries', pattern: /\b(battery|electric|stall|lag|fail|surpass|outstrip|passenger|car|sedan)/i },
      { label: 'Cause physique : pertes thermodynamiques massives (~2/3 d’énergie perdue, 3x plus d’électricité nécessaire)', pattern: /\b(thermodynamic|efficien|loss|lose|waste|two-thirds|three\s+times|electrolys)/i },
      { label: 'Priorité stratégique : réserver l’hydrogène vert aux secteurs lourds (acier, engrais, maritime, aviation)', pattern: /\b(steel|fertil|ship|aviat|heavy|hard-to-abate|reserv|subsid)/i }
    ],
    modelSummary: 'Despite rapid refuelling and clean exhaust, hydrogen passenger cars trail battery-electric rivals because of basic thermodynamics: electrolysis, compression, and fuel-cell conversion forfeit roughly two-thirds of initial renewable electricity, needing far more clean power than direct battery charging. Engineers therefore advise ending car subsidies and directing scarce green hydrogen exclusively toward steel, fertilisers, shipping, and aviation.',
    reformulations: [
      '« ruthless thermodynamics » → « basic thermodynamics »',
      '« demand three times as many wind turbines » → « needing far more clean power »',
      '« hard-to-abate sectors » → « steel, fertilisers, shipping, and aviation »'
    ]
  },
  {
    id: 'sum-07', topic: 'Climat & Énergie', concours: 'BCPST',
    title: 'Rewilding Europe: Ecological Triumph or Rural Headache?',
    source: 'Style The Guardian · Biodiversité & Territoires',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Driven by rural depopulation and strict European conservation laws, wildlife once hunted to near-extinction is making an astonishing comeback. Wolves now roam every mainland EU nation, Eurasian lynx prowl Alpine forests, and reintroduced beavers are reshaping degraded rivers—slowing floodwaters and reviving wetland biodiversity at zero engineering cost.',
      'For urban conservationists, “rewilding” offers rare ecological hope. In mountain valleys and pastoral villages, however, the return of apex predators feels less romantic. Sheep and cattle farmers suffer painful livestock losses, face rising fencing costs, and resent feeling lectured by distant city dwellers who bear none of the daily economic strain.',
      'Ecologists insist coexistence is achievable—as proven in regions combining rapid livestock compensation, guard dogs, and electric enclosures—provided rural communities are treated as respected partners rather than obstacles to nature.'
    ],
    keyPoints: [
      { label: 'Succès écologique : retour spectaculaire des loups, lynx et castors grâce aux lois et à la déprise rurale', pattern: /\b(wolf|wolves|beaver|lynx|predator|wildlife|comeback|return|rewild|biodivers)/i },
      { label: 'Tension rurale : pertes de bétail, surcoûts et sentiment d’injustice face aux écologistes urbains', pattern: /\b(farmer|livestock|sheep|rural|urban|city|resent|cost|conflict|strain)/i },
      { label: 'Coexistence : indemnisations rapides, chiens de protection, clôtures et dialogue respectueux avec les éleveurs', pattern: /\b(coexist|compensat|dog|fenc|partner|collaborat|local|involve)/i }
    ],
    modelSummary: 'Conservation laws and rural depopulation have revived European wildlife, bringing back wolves, lynx, and flood-mitigating beavers. Yet rural livestock farmers face mounting predation losses and resent urban environmentalism ignoring their economic burden. Ecologists maintain coexistence works through prompt compensation, guard dogs, and fencing—provided local farming communities are engaged as genuine partners.',
    reformulations: [
      '« slowing floodwaters and reviving wetland biodiversity » → « flood-mitigating beavers »',
      '« lectured by distant city dwellers who bear none of the daily economic strain » → « urban environmentalism ignoring their economic burden »',
      '« treated as respected partners » → « engaged as genuine partners »'
    ]
  },
  {
    id: 'sum-08', topic: 'Climat & Énergie', concours: 'CCINP',
    title: 'Fast Fashion’s Hidden River of Synthetic Waste',
    source: 'Style The Economist · Consommation & Environnement',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Ultra-fast online clothing retailers now release thousands of micro-trend garments every week at prices cheaper than a sandwich. Global apparel production has doubled since 2000, while the average number of times a garment is worn before being discarded has plunged by more than a third. Today, textiles account for roughly eight per cent of global greenhouse emissions—exceeding international aviation and maritime shipping combined.',
      'Most ultra-cheap fabrics are spun from polyester, a petroleum-derived plastic that sheds microscopic fibres during every wash cycle and takes centuries to decompose. Although shoppers soothe their consciences by dropping unwanted clothes into charity bins, a vast share of low-quality surplus is shipped to West Africa and Chile’s Atacama Desert, overwhelming local landfills.',
      'European lawmakers are responding with “extended producer responsibility” levies, bans on destroying unsold stock, and digital durability passports—attempting to make throwaway pricing reflect true ecological costs.'
    ],
    keyPoints: [
      { label: 'Explosion de la mode jetable : production doublée, usage raccourci, empreinte carbone massive', pattern: /\b(fast\s+fashion|apparel|clothing|garment|doubl|emission|carbon|throwaway|cheap)/i },
      { label: 'Pollution plastique & exportation des déchets : polyester/microfibres et décharges en Afrique/Chili', pattern: /\b(polyester|plastic|microfib|waste|landfill|africa|chile|export|dump)/i },
      { label: 'Réponse européenne : taxes producteurs (REP), interdiction de détruire les invendus, passeports durabilité', pattern: /\b(europe|eu|law|regulat|lev|tax|passport|durab|unsold|responsib)/i }
    ],
    modelSummary: 'Booming ultra-fast fashion has doubled global garment output while slashing wear times, generating massive emissions and petroleum-based polyester waste that sheds microfibres. Much donated low-grade surplus ends up choking landfills in West Africa and Chile. European regulators are countering throwaway economics through producer fees, bans on destroying unsold items, and durability standards.',
    reformulations: [
      '« prices cheaper than a sandwich / discarded » → « throwaway economics »',
      '« overwhelming local landfills » → « choking landfills »',
      '« extended producer responsibility levies » → « producer fees »'
    ]
  },
  {
    id: 'sum-09', topic: 'Climat & Énergie', concours: 'Mines-Ponts',
    title: 'Carbon Border Taxes and Green Protectionism',
    source: 'Style Financial Times · Commerce & Climat',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'For years, Europe faced an awkward climate dilemma: forcing domestic steelmakers and cement factories to pay steep carbon prices risked pushing heavy industry abroad to jurisdictions with laxer rules—a phenomenon dubbed “carbon leakage”. The European Union’s Carbon Border Adjustment Mechanism (CBAM) seeks to close that loophole by levying an equivalent carbon tariff on imported steel, aluminium, cement, and fertilisers.',
      'Proponents applaud CBAM as a diplomatic breakthrough capable of exporting Europe’s climate ambition worldwide: rather than handing tariff revenue to Brussels, trading partners have a direct financial incentive to introduce domestic carbon pricing of their own.',
      'Yet emerging economies—led by India, Brazil, and South Africa—denounce the measure as disguised green protectionism that penalises developing industries lacking cheap green capital. Without channeling tariff revenues back into clean-tech transfers for poorer nations, economists warn, carbon borders risk fracturing global trade cooperation.'
    ],
    keyPoints: [
      { label: 'Objectif CBAM : taxer les importations carbonées pour empêcher la « fuite de carbone » des industries européennes', pattern: /\b(leakage|tariff|border|import|steel|cement|loophole|cbam|tax)/i },
      { label: 'Effet levier espéré : inciter les partenaires commerciaux à adopter leur propre tarification carbone', pattern: /\b(incentiv|partner|export|pricing|domest|ambition|adopt)/i },
      { label: 'Critique Sud global : protectionnisme vert déguisé → besoin de financer la transition technologique des pays pauvres', pattern: /\b(protectionis|emerging|developing|poor|transfer|fund|trade|fractur|india|brazil)/i }
    ],
    modelSummary: 'Europe’s Carbon Border Adjustment Mechanism taxes carbon-intensive imports like steel and cement to prevent industries from relocating to looser jurisdictions. Supporters hope this prompts trading partners to adopt domestic carbon pricing. However, emerging nations condemn it as green protectionism penalising poorer economies, leading economists to urge recycling tariff funds into clean-technology transfers to preserve global trade cooperation.',
    reformulations: [
      '« pushing heavy industry abroad to jurisdictions with laxer rules » → « prevent industries from relocating to looser jurisdictions »',
      '« disguised green protectionism » → « condemn it as green protectionism »',
      '« channeling tariff revenues back into clean-tech transfers » → « recycling tariff funds into clean-technology transfers »'
    ]
  },
  {
    id: 'sum-10', topic: 'Sciences & IA', concours: 'Centrale-Supélec',
    title: 'Commercial Fusion: Forever Thirty Years Away?',
    source: 'Style Nature · Physique & Énergie',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'A running joke among physicists holds that commercial nuclear fusion is always thirty years away—and always will be. Yet recent milestones have infused the field with fresh optimism. Laser experiments in California achieved scientific energy breakeven, high-temperature superconducting magnets now allow far more compact tokamaks, and private investors have poured over six billion dollars into agile fusion start-ups.',
      'Bridging the gap from a millisecond laboratory ignition to a power station feeding a national grid twenty-four hours a day remains daunting. Engineers must still solve tritium fuel breeding, construct reactor walls resilient to relentless neutron bombardment, and slash capital costs dramatically.',
      'Consequently, energy planners warn against treating fusion as a short-term climate rescue: decarbonising the next two decades still depends on scaling renewables, fission, and efficiency—while funding fusion patiently as an extraordinary clean energy prize for the second half of the century.'
    ],
    keyPoints: [
      { label: 'Percées récentes : gain énergétique laser, aimants supraconducteurs compacts et milliards d’investissements privés', pattern: /\b(laser|breakeven|magnet|superconduct|compact|private|investor|billion|milestone|breakthrough)/i },
      { label: 'Défis industriels majeurs : tritium, résistance aux neutrons, fonctionnement continu et coûts', pattern: /\b(tritium|neutron|wall|material|cost|continuous|grid|daunting|hurdle|challenge)/i },
      { label: 'Calendrier réaliste : pas une solution court terme pour le climat, mais un pari patient pour la fin du siècle', pattern: /\b(short-term|renewab|fission|efficien|second\s+half|long-term|decad|patient)/i }
    ],
    modelSummary: 'Laser breakeven milestones, compact superconducting magnets, and billions in private capital have revitalised nuclear fusion research. Nevertheless, major engineering obstacles—breeding tritium fuel, withstanding neutron damage, and curbing costs—prevent rapid grid deployment. Planners therefore stress that fusion cannot rescue near-term climate goals, which still depend on renewables, fission, and efficiency, though it merits patient long-term backing.',
    reformulations: [
      '« infused the field with fresh optimism » → « revitalised nuclear fusion research »',
      '« resilient to relentless neutron bombardment » → « withstanding neutron damage »',
      '« short-term climate rescue » → « rescue near-term climate goals »'
    ]
  },
  {
    id: 'sum-11', topic: 'Sciences & IA', concours: 'Mines-Ponts',
    title: 'Lunar Mining and the Scramble for Space Resources',
    source: 'Style The Economist · Espace & Géopolitique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'More than fifty years after Apollo, nations and private companies are racing back to the Moon—not merely to plant flags, but to prospect its shadowed south-polar craters. Frozen water ice locked in permanent darkness could be split into oxygen for astronauts and hydrogen rocket propellant, turning the Moon into a stepping-stone refuelling depot for Mars.',
      'International law, however, is dangerously ambiguous. While the 1967 Outer Space Treaty forbids any state from claiming national sovereignty over celestial bodies, it remains silent on whether commercial firms may extract and sell lunar resources. America’s Artemis Accords endorse private extraction rights, whereas China and Russia are building a rival lunar research coalition outside Washington’s framework.',
      'Space lawyers warn that without a shared multilateral rulebook managing landing zones and lunar ice, geopolitical rivalry on Earth could quickly spill onto the Moon’s scarce sunlit peaks.'
    ],
    keyPoints: [
      { label: 'Enjeu concret : glace d’eau aux pôles lunaires pour oxygène, carburant et base vers Mars', pattern: /\b(ice|water|fuel|propellant|oxygen|mars|polar|crater|depot)/i },
      { label: 'Flou juridique & rivalité : traité de 1967 muet sur l’exploitation commerciale + blocs rivaux (Artémis vs Chine/Russie)', pattern: /\b(1967|treaty|law|ambigu|artemis|china|russia|rival|commercial|sovereign)/i },
      { label: 'Besoin : cadre multilatéral pour éviter l’exportation des conflits géopolitiques sur la Lune', pattern: /\b(multilateral|rule|govern|rivalry|conflict|shared|zone|peak)/i }
    ],
    modelSummary: 'Renewed lunar missions target south-polar water ice that could supply astronauts with oxygen and rocket fuel en route to Mars. Yet the 1967 Space Treaty leaves commercial resource extraction legally ambiguous, fueling competition between America’s Artemis coalition and rival Sino-Russian plans. Jurists warn that without multilateral rules, terrestrial geopolitical rivalries will spread to scarce lunar sites.',
    reformulations: [
      '« stepping-stone refuelling depot for Mars » → « supply astronauts with oxygen and rocket fuel en route to Mars »',
      '« remains silent on whether commercial firms may extract » → « leaves commercial resource extraction legally ambiguous »',
      '« spill onto the Moon’s scarce sunlit peaks » → « spread to scarce lunar sites »'
    ]
  },
  {
    id: 'sum-12', topic: 'Éducation & Recherche', concours: 'X-ENS',
    title: 'The Reproducibility Crisis in Biomedical Research',
    source: 'Style Nature · Méthode Scientifique',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Science prides itself on self-correction, yet over the past fifteen years systematic replication projects have uncovered an unsettling reality across psychology and preclinical biology: a substantial share of landmark published experiments fail to yield the same findings when independent laboratories repeat them carefully.',
      'Blatant fabrication explains only a tiny fraction of failures. Far more pervasive are subtle academic incentives. Because careers and grants hinge on publishing splashy positive discoveries in prestigious journals, researchers face intense pressure to massage noisy datasets, omit inconvenient null results, and rush small-sample trials into print.',
      'Encouragingly, the scientific community is fighting back from within. Leading funders now mandate open data sharing, pre-registration of experimental hypotheses before results are collected, and dedicated funding for replication studies—proving that transparency, not perfection, is what sustains scientific credibility.'
    ],
    keyPoints: [
      { label: 'Constat : nombre important d’études biomédicales/psychologiques non reproductibles par des labos indépendants', pattern: /\b(reproduc|replicat|repeat|fail|biomedi|psycholog|experiment|finding)/i },
      { label: 'Cause structurelle : incitations académiques (« publish or perish ») privilégiant résultats positifs plutôt que fraude pure', pattern: /\b(incentiv|career|grant|journal|positive|null|pressure|fraud|fabricat|small)/i },
      { label: 'Réformes : données ouvertes, pré-enregistrement des protocoles et financement des réplications', pattern: /\b(open\s+data|pre-regist|transparen|funder|reform|credibil)/i }
    ],
    modelSummary: 'Replication projects have revealed that many high-profile psychology and biology studies fail independent verification. Rather than outright fraud, the problem stems mainly from academic incentives rewarding dramatic positive findings over null results, encouraging small samples and selective analysis. In response, funders increasingly require open datasets, pre-registered protocols, and replication grants to reinforce scientific transparency and trust.',
    reformulations: [
      '« blatant fabrication explains only a tiny fraction » → « rather than outright fraud »',
      '« massage noisy datasets, omit inconvenient null results » → « selective analysis... over null results »',
      '« sustains scientific credibility » → « reinforce scientific transparency and trust »'
    ]
  },
  {
    id: 'sum-13', topic: 'Sciences & IA', concours: 'CCINP',
    title: 'Dark Skies Under Threat from Mega-Constellations',
    source: 'Style Scientific American · Astronomie & Technologie',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'For millennia, the night sky was humanity’s shared laboratory and cultural heritage. Today, ground-based astronomers report bright diagonal streaks slashing across long-exposure telescope images—left by thousands of low-orbit broadband satellites reflecting sunlight hours after sunset.',
      'These constellations undeniably bring genuine social value, connecting remote rural schools, ships, and disaster zones previously cut off from reliable internet. Yet optical and radio observatories—including multibillion-dollar facilities built in Chile’s Atacama Desert—warn that unmitigated satellite glare and radio leakage could blind early-warning surveys designed to spot hazardous near-Earth asteroids.',
      'Cooperation between engineers and astrophysicists has yielded partial fixes such as darker coatings and sunshades, though scientists argue international orbital quotas remain vital to preserve humanity’s window onto the cosmos.'
    ],
    keyPoints: [
      { label: 'Conflit d’usage : constellations internet utiles pour zones isolées mais polluant l’observation astronomique', pattern: /\b(satellite|constellation|broadband|internet|rural|remote|astronom|telescope|streak|glare)/i },
      { label: 'Risque critique : gêne pour les grands observatoires et la détection précoce d’astéroïdes dangereux', pattern: /\b(observator|radio|asteroid|hazard|blind|chile|early-warning)/i },
      { label: 'Solutions : revêtements sombres insuffisants seuls → quotas orbitaux internationaux', pattern: /\b(coating|darker|sunshade|quota|limit|international|preserv)/i }
    ],
    modelSummary: 'Low-orbit broadband satellites expand vital internet access to isolated communities, yet their sunlight glare and radio emissions increasingly disrupt ground observatories—threatening surveys tracking hazardous asteroids. Although engineers have tested darker coatings and shields to curb reflections, astronomers contend that binding international limits on orbital constellations remain essential to safeguard humanity’s view of the cosmos.',
    reformulations: [
      '« bright diagonal streaks slashing across long-exposure telescope images » → « sunlight glare... increasingly disrupt ground observatories »',
      '« partial fixes such as darker coatings » → « tested darker coatings and shields to curb reflections »',
      '« window onto the cosmos » → « view of the cosmos »'
    ]
  },
  {
    id: 'sum-14', topic: 'Santé & Bioéthique', concours: 'Mines-Ponts',
    title: 'Weight-Loss Wonder Drugs and the Economics of Obesity',
    source: 'Style The Economist · Santé & Économie',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'A new class of gut-hormone medications known as GLP-1 agonists—originally developed for diabetes—has sparked a medical and commercial earthquake. Clinical trials demonstrate that weekly injections help patients shed fifteen to twenty per cent of their body weight while sharply cutting risks of heart attacks, strokes, and kidney disease.',
      'Enthusiasm, however, collides with daunting fiscal and medical questions. Because patients typically regain weight once injections cease, treatment may prove lifelong—at annual costs exceeding ten thousand dollars per person in America, threatening to bankrupt public healthcare budgets if prescribed broadly. Meanwhile, celebrity off-label demand has periodically caused shortages for diabetic patients.',
      'Public-health experts caution that pharmaceutical breakthroughs should complement, not replace, structural prevention: taxing ultra-processed foods, improving school lunches, and designing walkable cities.'
    ],
    keyPoints: [
      { label: 'Avancée médicale : médicaments GLP-1 entraînent forte perte de poids et baisse des risques cardiovasculaires', pattern: /\b(glp-1|hormone|weight|obes|heart|stroke|cardio|diabet|injection|drug)/i },
      { label: 'Limites financières/cliniques : traitement potentiellement à vie, prix exorbitant pesant sur les budgets et pénuries', pattern: /\b(lifelong|regain|cost|expens|budget|healthcare|shortage|off-label)/i },
      { label: 'Santé publique : ne doit pas dispenser de prévention structurelle (aliments ultra-transformés, urbanisme)', pattern: /\b(prevent|ultra-processed|diet|food|walkable|structural|complement)/i }
    ],
    modelSummary: 'GLP-1 medications induce dramatic weight loss and sharply reduce cardiovascular illness, reshaping obesity medicine. Yet patients often regain weight after stopping, raising fears that lifelong prescriptions at steep prices could strain public health budgets while cosmetic demand triggers shortages for diabetics. Experts therefore argue drugs must complement—not supplant—nutritional policies and healthier urban design.',
    reformulations: [
      '« medical and commercial earthquake » → « reshaping obesity medicine »',
      '« threatening to bankrupt public healthcare budgets » → « could strain public health budgets »',
      '« celebrity off-label demand » → « cosmetic demand »'
    ]
  },
  {
    id: 'sum-15', topic: 'Santé & Bioéthique', concours: 'BCPST',
    title: 'The Silent Pandemic of Antimicrobial Resistance',
    source: 'Style Nature · Microbiologie & Santé Publique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Modern surgery, chemotherapy, and routine childbirth depend invisibly on effective antibiotics. Yet decades of overprescription in clinics and routine prophylactic dosing in industrial livestock have accelerated bacterial evolution, rendering common infections increasingly untreatable. Antimicrobial resistance already contributes to millions of deaths annually worldwide.',
      'Paradoxically, the pipeline of new antibiotics has nearly dried up. Unlike lucrative daily drugs for chronic illnesses, any newly invented antibiotic must be kept locked “on the shelf” as a last-resort defence to delay resistance—meaning pharmaceutical companies cannot recoup billion-dollar research expenses through high sales volumes.',
      'Health economists therefore advocate delinking profits from pill volume through subscription-style public payments—like Britain’s pioneering “Netflix model” for antibiotics—paired with stricter curbs on agricultural overuse.'
    ],
    keyPoints: [
      { label: 'Menace : surusage humain et agricole rend les bactéries résistantes, menaçant chirurgie et médecine moderne', pattern: /\b(antibiotic|resistan|bacteri|overuse|overprescri|livestock|agricult|surgery|death)/i },
      { label: 'Paradoxe économique : nouveaux antibiotiques gardés en dernier recours donc non rentables pour les labos', pattern: /\b(profit|market|pipeline|shelf|last-resort|recoup|sales|volume|pharma)/i },
      { label: 'Solution : déconnecter rémunération et volume (modèle abonnement public UK) + limiter l’usage agricole', pattern: /\b(delink|subscrip|netflix|public\s+payment|curb|farm|agricult)/i }
    ],
    modelSummary: 'Excessive clinical and agricultural antibiotic use is driving bacterial resistance, jeopardising modern surgery and causing millions of deaths. Yet pharmaceutical firms rarely develop replacements because new antibiotics must be reserved as last-resort remedies, preventing profitable sales volumes. Economists therefore recommend subscription-based public funding—delinking rewards from usage—alongside tighter limits on farm antibiotics.',
    reformulations: [
      '« routine prophylactic dosing in industrial livestock » → « agricultural antibiotic use »',
      '« kept locked on the shelf as a last-resort defence » → « reserved as last-resort remedies »',
      '« delinking profits from pill volume » → « delinking rewards from usage »'
    ]
  },
  {
    id: 'sum-16', topic: 'Santé & Bioéthique', concours: 'X-ENS',
    title: 'Brain-Computer Interfaces: From Paralysis Therapy to Mind Reading?',
    source: 'Style MIT Tech Review · Neurosciences & Bioéthique',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Microscopic electrode arrays implanted onto the motor cortex have recently enabled paralysed patients to move computer cursors, operate robotic arms, and even synthesise speech solely by imagining hand movements or spoken syllables. For individuals locked inside unresponsive bodies after strokes or spinal injuries, brain-computer interfaces (BCIs) represent an extraordinary restoration of human agency.',
      'Yet neuroethicists look beyond clinical miracles toward a commercial horizon where consumer headsets and surgical implants might monitor attention, fatigue, or emotional states in workplaces and classrooms. Unlike heart rates or step counts, neural data touches the final sanctuary of personal autonomy: unspoken thoughts.',
      'Pioneering nations such as Chile have begun enshrining “neurorights” into constitutional law to guarantee mental privacy and cognitive liberty. Scientists stress that establishing strict consent and data-ownership safeguards early will allow life-changing neurotechnology to flourish without surrendering inner freedom.'
    ],
    keyPoints: [
      { label: 'Espoir thérapeutique : implants neuronaux redonnent parole et motricité aux patients paralysés', pattern: /\b(paralys|speech|cursor|robot|therap|clinic|stroke|spinal|agency|patient)/i },
      { label: 'Dérive potentielle : surveillance commerciale/professionnelle des émotions et de la vie mentale intime', pattern: /\b(thought|mind|privacy|emotion|workplace|commercial|autonomy|sanctuary|neural\s+data)/i },
      { label: 'Garde-fous : neurodroits (exemple du Chili), consentement strict et propriété des données cérébrales', pattern: /\b(neuroright|chile|consent|ownership|safeguard|law|freedom|liberty)/i }
    ],
    modelSummary: 'Brain-computer implants offer remarkable clinical breakthroughs, letting paralysed patients control devices and recover speech through imagined movement. However, neuroethicists warn that commercialising neural trackers in workplaces or schools could expose unspoken thoughts, eroding mental privacy. Following Chile’s lead on legal “neurorights”, researchers urge strict consent and ownership safeguards so medical neurotechnology advances without compromising cognitive freedom.',
    reformulations: [
      '« extraordinary restoration of human agency » → « remarkable clinical breakthroughs, letting paralysed patients control devices »',
      '« final sanctuary of personal autonomy: unspoken thoughts » → « expose unspoken thoughts, eroding mental privacy »',
      '« surrendering inner freedom » → « compromising cognitive freedom »'
    ]
  },
  {
    id: 'sum-17', topic: 'Santé & Bioéthique', concours: 'BCPST',
    title: 'The Global Race to Slow Human Ageing',
    source: 'Style The Economist · Longévité & Bioéthique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Billionaire-funded biotech firms are pouring vast fortunes into “geroscience”—the ambition to slow biological ageing at the cellular level rather than merely treating heart disease, Alzheimer’s, and cancer one by one. Promising mouse trials targeting senescent “zombie” cells and cellular reprogramming have persuaded serious biologists that extending healthy human “healthspan” by a decade is no longer science fiction.',
      'Yet the prospect triggers profound social questions. If effective anti-ageing pills arrive at steep private prices, societies risk fracturing along biological lines between wealthy elites enjoying century-long vigour and poorer citizens ageing normally. Equally pressing are demographic consequences for pension systems, career ladders, and intergenerational turnover.',
      'Bioethicists therefore urge framing longevity research strictly around compressing late-life illness for all—not selling immortality to billionaires.'
    ],
    keyPoints: [
      { label: 'Objectif scientifique : ralentir le vieillissement cellulaire (healthspan) plutôt que traiter chaque maladie isolément', pattern: /\b(ageing|aging|cellular|healthspan|longev|geroscien|mouse|senescent|disease)/i },
      { label: 'Risques sociaux : fractures biologiques riches/pauvres et pression sur retraites/renouvellement des générations', pattern: /\b(inequal|wealthy|rich|poor|pension|biologic|fractur|demograph|divide)/i },
      { label: 'Cap éthique : réduire les maladies de fin de vie pour tous plutôt que vendre l’immortalité aux plus riches', pattern: /\b(illness|all|equit|public|immortal|billionaire|compress|ethic)/i }
    ],
    modelSummary: 'Well-funded geroscience labs aim to slow cellular ageing itself, potentially extending healthy lifespans by a decade rather than treating chronic illnesses separately. Critics warn that pricey anti-ageing therapies could create biological inequality between rich and poor while straining pensions and generational renewal. Bioethicists therefore insist research should prioritise reducing late-life disease universally over selling longevity to billionaires.',
    reformulations: [
      '« fracturing along biological lines between wealthy elites... and poorer citizens » → « create biological inequality between rich and poor »',
      '« intergenerational turnover » → « generational renewal »',
      '« compressing late-life illness for all » → « reducing late-life disease universally »'
    ]
  },
  {
    id: 'sum-18', topic: 'Économie & Travail', concours: 'CCINP',
    title: 'The Four-Day Working Week: Productivity Boost or Mirage?',
    source: 'Style Financial Times · Travail & Organisation',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'In 2022, sixty-one British employers trialled a bold experiment: cutting staff hours by twenty per cent with zero reduction in pay. Six months later, revenue remained steady or rose, employee burnout dropped sharply, sick leave fell, and over ninety per cent of participating firms opted to continue the shorter schedule.',
      'Sceptical labour economists caution, however, against reading those results as a universal template. Most participating companies were small white-collar agencies—marketing firms, software developers, and consultancies—where eliminating pointless meetings effortlessly compressed five days of output into four. Hospitals, public transit, factories, and schools cannot deliver twenty per cent more surgeries or bus routes simply by working faster.',
      'Consequently, analysts suggest the four-day week works best as a tailored productivity bargain in knowledge sectors rather than a blanket national mandate.'
    ],
    keyPoints: [
      { label: 'Succès de l’essai UK : baisse du burnout et de l’absentéisme sans perte de chiffre d’affaires', pattern: /\b(britain|british|trial|burnout|sick|revenue|steady|shorter|four-day|pay)/i },
      { label: 'Limite sectorielle : facile dans les bureaux/services (moins de réunions), inapplicable à l’hôpital/usines/écoles', pattern: /\b(hospital|school|factor|transit|white-collar|meeting|sector|universal|nurse)/i },
      { label: 'Conclusion : formule flexible adaptée aux métiers du savoir plutôt qu’une obligation générale', pattern: /\b(tailor|flexib|knowledge|blanket|mandate|bargain|selective)/i }
    ],
    modelSummary: 'Britain’s high-profile four-day week trial reduced burnout and absenteeism without cutting pay or company revenues, convincing most participating firms to keep it. Economists note, however, that these were largely office businesses cutting unnecessary meetings, whereas hospitals, factories, and schools cannot compress continuous services. Analysts thus view shorter weeks as a selective white-collar arrangement rather than a universal law.',
    reformulations: [
      '« sixty-one British employers trialled a bold experiment » → « Britain’s high-profile four-day week trial »',
      '« eliminating pointless meetings » → « cutting unnecessary meetings »',
      '« blanket national mandate » → « universal law »'
    ]
  },
  {
    id: 'sum-19', topic: 'Économie & Travail', concours: 'Centrale-Supélec',
    title: 'Why Productivity Stagnates Despite Smartphone Ubiquity',
    source: 'Style The Economist · Macroéconomie & Tech',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Economist Robert Solow once quipped that computers were visible everywhere except in productivity statistics. Nearly four decades later, a remarkably similar puzzle perplexes Western central banks: despite ubiquitous smartphones, cloud computing, and fast wireless networks, output per hour worked has crawled at barely one per cent annually since 2007—half its mid-twentieth-century pace.',
      'Some economists blame measurement error, arguing that free digital marvels like GPS maps, Wikipedia, and video calls enormously enrich daily welfare without inflating official GDP figures. Others point to a darker reality: much modern consumer tech excels at entertaining us rather than revolutionising core physical industries such as construction, transport, and healthcare.',
      'History offers a reassuring precedent, though. Electrification took thirty years to lift factory productivity because firms had to redesign entire floor plans—suggesting AI and digital tools may likewise pay off only after deep organisational overhaul.'
    ],
    keyPoints: [
      { label: 'Paradoxe de Solow actuel : malgré smartphones et cloud omniprésents, la productivité horaire stagne depuis 2007', pattern: /\b(solow|productiv|stagnat|slow|crawl|gdp|smartphone|cloud|paradox|puzzle)/i },
      { label: 'Deux explications : services gratuits mal mesurés dans le PIB OU tech axée loisirs sans transformer BTP/santé', pattern: /\b(measur|free|welfare|entertain|construct|health|physical|gdp)/i },
      { label: 'Précédent historique : comme l’électricité, les gains exigent une réorganisation profonde des entreprises', pattern: /\b(electrif|history|precedent|redesign|organis|organiz|overhaul|decad)/i }
    ],
    modelSummary: 'Despite ubiquitous smartphones and cloud software, Western hourly productivity has grown sluggishly since 2007. Some economists argue official GDP overlooks free digital welfare such as maps and video calls, while others contend consumer technology prioritizes entertainment over physical sectors like construction or healthcare. Yet history—notably the thirty-year lag after electrification—suggests major digital gains require deep organisational redesign first.',
    reformulations: [
      '« crawled at barely one per cent annually » → « has grown sluggishly »',
      '« without inflating official GDP figures » → « official GDP overlooks free digital welfare »',
      '« redesign entire floor plans / deep organisational overhaul » → « deep organisational redesign »'
    ]
  },
  {
    id: 'sum-20', topic: 'Économie & Travail', concours: 'Mines-Ponts',
    title: 'The Gig Economy’s Legal Battle Over Worker Status',
    source: 'Style The Guardian · Droit du Travail & Plateformes',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Ride-hailing apps and meal-delivery platforms built multibillion-dollar businesses around a neat legal classification: their couriers and drivers are not “employees”, but self-employed independent contractors. Platform executives argue this model offers coveted flexibility, allowing students, parents, and migrants to log in whenever they choose without rigid shifts.',
      'Courts across Britain, Spain, and California have grown increasingly sceptical. When an app dictates fares, penalises drivers for rejecting rides, and tracks every turn by GPS, judges observe, contractors enjoy little genuine entrepreneurial autonomy—while bearing vehicle costs, fuel inflation, and accident risks without paid sick leave or minimum-wage guarantees.',
      'Lawmakers are now exploring hybrid third categories and European-wide presumptions of employment—trying to preserve flexible hours without letting digital intermediaries offload social protections onto taxpayers.'
    ],
    keyPoints: [
      { label: 'Modèle plateformes : statut d’indépendant vanté pour la flexibilité des horaires', pattern: /\b(contractor|self-employed|flexib|platform|courier|driver|gig|shift)/i },
      { label: 'Critique judiciaire : contrôle algorithmique fort sans vraie autonomie ni protection sociale (maladie, salaire minimum)', pattern: /\b(court|judge|autonom|algorithm|fare|sick|minimum|wage|risk|protect)/i },
      { label: 'Réponse législative : statut intermédiaire / présomption de salariat pour allier souplesse et droits sociaux', pattern: /\b(hybrid|presumpt|law|regulat|social\s+protect|europe|taxpayer)/i }
    ],
    modelSummary: 'Delivery and ride-hailing apps classify workers as independent contractors, claiming this provides prized schedule flexibility. Yet Western courts increasingly rule that strict algorithmic control over pricing and routes denies genuine autonomy while leaving couriers without sick pay or wage floors. Regulators are therefore crafting employment presumptions and hybrid statuses to pair flexibility with basic social protection.',
    reformulations: [
      '« coveted flexibility, allowing... to log in whenever they choose » → « prized schedule flexibility »',
      '« dictates fares, penalises drivers for rejecting rides » → « strict algorithmic control over pricing and routes »',
      '« minimum-wage guarantees » → « wage floors »'
    ]
  },
  {
    id: 'sum-21', topic: 'Économie & Travail', concours: 'X-ENS',
    title: 'Deglobalisation or “Friend-Shoring”?',
    source: 'Style Financial Times · Commerce Mondial',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Commentators routinely declare that hyper-globalisation is dead, buried beneath trade tariffs, export bans, and geopolitical rivalry. Yet customs statistics tell a far more nuanced story: global merchandise trade as a share of GDP has barely fallen since 2019, and multinational supply chains remain deeply intertwined.',
      'What is unfolding is not wholesale deglobalisation, but “re-globalisation” along geopolitical lines—often called friend-shoring. Western firms have trimmed direct imports from China while dramatically expanding factories in Mexico, Vietnam, Poland, and India. Intriguingly, trade trackers show that many of those intermediary hubs still rely heavily on Chinese components and machinery, stretching supply chains longer and pricier rather than severing Beijing completely.',
      'Economists warn that fragmenting the world into rival trading blocs raises consumer inflation and slows green-tech diffusion—forcing democracies to distinguish truly strategic security goods from everyday commerce.'
    ],
    keyPoints: [
      { label: 'Nuance factuelle : le commerce mondial ne s’effondre pas mais se reconfigure (« friend-shoring »)', pattern: /\b(deglobali|friend-shor|re-global|trade|gdp|intertwin|reconfig|shift)/i },
      { label: 'Paradoxe : délocalisation vers Mexique/Vietnam/Inde qui dépendent encore de composants chinois → chaînes plus chères', pattern: /\b(china|chinese|mexico|vietnam|india|component|longer|pricier|cost|sever)/i },
      { label: 'Avertissement économique : inflation et frein aux technologies vertes → cibler uniquement les biens vraiment stratégiques', pattern: /\b(inflat|green|bloc|security|strategic|everyday|distinguish|rival)/i }
    ],
    modelSummary: 'Rather than collapsing, global trade is reorganising along geopolitical alliances through “friend-shoring”. Western firms are shifting assembly from China to nations like Mexico, Vietnam, and India, though these hubs still depend heavily on Chinese components, making supply chains longer and costlier without truly decoupling. Economists caution that bloc fragmentation fuels inflation and slows green innovation, urging narrow focus on genuinely strategic goods.',
    reformulations: [
      '« barely fallen since 2019 » → « Rather than collapsing »',
      '« rather than severing Beijing completely » → « without truly decoupling »',
      '« distinguish truly strategic security goods from everyday commerce » → « narrow focus on genuinely strategic goods »'
    ]
  },
  {
    id: 'sum-22', topic: 'Société & Villes', concours: 'X-ENS',
    title: 'Citizens’ Assemblies: An Antidote to Partisan Gridlock?',
    source: 'Style The Guardian · Démocratie & Institutions',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Faced with polarised parliaments unable to resolve thorny long-term dilemmas such as climate policy or assisted dying, several democracies—notably Ireland and France—have revived an ancient Athenian tool: sortition. Citizens’ assemblies select a hundred or more ordinary residents by stratified lottery to mirror the nation’s age, gender, geography, and education, then let them hear independent experts and deliberate for months away from partisan TV cameras.',
      'The results have repeatedly surprised sceptics. Freed from re-election cycles and party whips, ordinary citizens display remarkable nuance, forging bold consensus on divisive issues—as when Ireland’s assembly paved the way for historic constitutional referendums.',
      'Yet democratic theorists stress a crucial caveat: assemblies quickly breed cynicism if presidents or parliaments cherry-pick only painless recommendations. To complement representative elections effectively, citizens’ proposals must be guaranteed transparent parliamentary debate or binding public referendums.'
    ],
    keyPoints: [
      { label: 'Principe : assemblées tirées au sort (Irlande, France) représentatives qui délibèrent sereinement avec des experts', pattern: /\b(lottery|sortition|assembl|ireland|france|deliberat|expert|ordinary|mirror|represent)/i },
      { label: 'Force : dépassent les blocages partisans et trouvent des consensus courageux hors cycles électoraux', pattern: /\b(partisan|consensus|polar|re-election|nuance|bold|referendum|gridlock)/i },
      { label: 'Condition : éviter le cynisme lié au tri sélectif politique en garantissant un débat parlementaire ou référendum', pattern: /\b(cynic|cherry-pick|parliament|debated|binding|follow|caveat|implement)/i }
    ],
    modelSummary: 'To overcome partisan gridlock on thorny issues, democracies like Ireland and France have tested citizens’ assemblies—diverse groups selected by lottery to study expert evidence and deliberate outside electoral pressures. Such panels often reach nuanced consensus on divisive reforms. However, theorists warn they trigger public cynicism when politicians ignore uncomfortable proposals, arguing recommendations require guaranteed parliamentary debate or referendums.',
    reformulations: [
      '« Freed from re-election cycles and party whips » → « outside electoral pressures »',
      '« cherry-pick only painless recommendations » → « ignore uncomfortable proposals »',
      '« complement representative elections » → « guaranteed parliamentary debate or referendums »'
    ]
  },
  {
    id: 'sum-23', topic: 'Société & Villes', concours: 'Mines-Ponts',
    title: 'Deepfakes and the “Liar’s Dividend” in Modern Elections',
    source: 'Style The Economist · Médias & Désinformation',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Ahead of recent global elections, commentators feared that AI-generated deepfake videos—fabricating scandalous speeches by rival candidates—would decisively swing gullible voters overnight. In practice, glaring synthetic hoaxes have often been debunked swiftly by journalists and rival campaigns before changing many minds.',
      'Media scholars warn, however, of a far more insidious threat dubbed the “liar’s dividend”. Once the public knows that any audio clip or video can be effortlessly forged, corrupt officials caught red-handed on genuine recordings simply dismiss real evidence as an AI fabrication. Rather than making voters believe every lie, synthetic media encourages them to disbelieve everything—corroding the shared baseline of verifiable truth democracy depends on.',
      'Restoring trust will require cryptographic “content credentials” embedded inside cameras and newsrooms alongside stronger public media literacy.'
    ],
    keyPoints: [
      { label: 'Constat nuancé : les faux grossiers sont souvent vite démentis avant de tromper massivement', pattern: /\b(debunk|hoax|fake|deepfake|swing|gullible|quickly|swift)/i },
      { label: 'Vrai danger (« liar’s dividend ») : permet aux coupables de nier des preuves authentiques → scepticisme généralisé', pattern: /\b(liar|dividend|genuine|real|authentic|dismiss|deny|disbelie|truth|corrupt)/i },
      { label: 'Remèdes : authentification cryptographique des contenus à la source + éducation aux médias', pattern: /\b(cryptograph|credential|watermar|literacy|camera|newsroom|authenticat)/i }
    ],
    modelSummary: 'While blatant electoral deepfakes are frequently debunked swiftly, scholars warn of a deeper danger: the “liar’s dividend”. Because audiences know footage can be forged, dishonest politicians caught on authentic recordings can dismiss genuine proof as synthetic, breeding universal cynicism that erodes shared democratic truth. Countering this requires cryptographic provenance tags embedded at capture alongside stronger media literacy.',
    reformulations: [
      '« corrupt officials caught red-handed on genuine recordings » → « dishonest politicians caught on authentic recordings »',
      '« encourages them to disbelieve everything » → « breeding universal cynicism »',
      '« cryptographic content credentials embedded inside cameras » → « cryptographic provenance tags embedded at capture »'
    ]
  },
  {
    id: 'sum-24', topic: 'Société & Villes', concours: 'CCINP',
    title: 'The Loneliness Epidemic in Hyper-Connected Cities',
    source: 'Style The Guardian · Santé Publique & Urbanisme',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Public-health agencies in Britain, Japan, and the United States now classify chronic loneliness not merely as a private sadness, but as a major medical risk factor comparable to smoking fifteen cigarettes a day, elevating rates of heart disease, dementia, and premature mortality. Strikingly, surveys show young adults in bustling, hyper-connected metropolises report feeling lonely even more frequently than retirees.',
      'Sociologists trace the paradox to the quiet disappearance of “third places”—affordable cafés, community centres, youth clubs, and neighbourhood parks where people once mingled casually without spending money or scheduling appointments. Remote work, food-delivery apps, and solo streaming have made solitary convenience effortless while hollowing out spontaneous human encounters.',
      'Tackling isolation therefore requires urban and civic remedies alongside healthcare: funding public libraries, pedestrian plazas, mixed-age housing, and community sports clubs.'
    ],
    keyPoints: [
      { label: 'Enjeu médical : solitude chronique = grave facteur de risque sanitaire touchant paradoxalement surtout les jeunes urbains', pattern: /\b(lonel|isolat|health|medical|smoking|heart|young|urban|cit)/i },
      { label: 'Cause sociale : disparition des « tiers-lieux » gratuits et confort numérique solitaire (télétravail, livraisons, streaming)', pattern: /\b(third\s+place|café|cafe|park|remote|deliver|stream|convenien|spontaneous|encounter)/i },
      { label: 'Solutions : réinvestir dans les lieux civiques et l’urbanisme convivial (bibliothèques, places, logement intergénérationnel)', pattern: /\b(librar|plaza|housing|club|civic|urban|public\s+space|community)/i }
    ],
    modelSummary: 'Chronic loneliness is now recognised as a severe health hazard—paradoxically hitting hyper-connected urban youth hardest. Sociologists blame the erosion of affordable “third places” alongside remote work, delivery apps, and streaming, which make solitary convenience effortless while eliminating casual encounters. Addressing isolation therefore demands civic and urban investment in public libraries, walkable plazas, mixed-age housing, and local clubs.',
    reformulations: [
      '« comparable to smoking fifteen cigarettes a day » → « severe health hazard »',
      '« hollowing out spontaneous human encounters » → « eliminating casual encounters »',
      '« urban and civic remedies » → « civic and urban investment »'
    ]
  },
  {
    id: 'sum-25', topic: 'Société & Villes', concours: 'Centrale-Supélec',
    title: 'Should Voting Be Made Compulsory in Western Democracies?',
    source: 'Style The Economist · Politique Comparée',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'As voter turnout slides toward historic lows across Europe and North America—especially among younger and lower-income citizens—political scientists increasingly look toward Australia and Belgium, where voting is legally mandatory and turnout routinely tops ninety per cent, enforced by modest fines.',
      'Advocates contend that compulsory voting corrects a dangerous democratic skew. When participation is voluntary, politicians rationally cater to older, wealthier blocs who reliably turn up, neglecting housing and education for abstainers. Moreover, when everyone votes, campaigns shift away from mobilising angry partisan extremes toward persuading moderate swing voters in the centre.',
      'Critics counter on libertarian grounds that the freedom to vote implies the freedom to abstain, warning that coerced ballots may fuel uninformed “donkey voting”. Providing a clear “none of the above” option and making election day a weekend holiday offers a balanced democratic compromise.'
    ],
    keyPoints: [
      { label: 'Arguments pour (modèle Australie/Belgique) : réduit le biais social/générationnel et recentre le débat politique', pattern: /\b(australia|belgium|turnout|skew|bias|wealth|young|moderate|centre|center|extreme)/i },
      { label: 'Objections : liberté de s’abstenir et risque de votes peu éclairés/aléatoires', pattern: /\b(abstain|freedom|libertar|coerc|uninform|random|donkey|critic)/i },
      { label: 'Compromis : vote blanc explicite (« none of the above ») et scrutin le week-end/jour férié', pattern: /\b(none\s+of\s+the\s+above|blank|weekend|holiday|compromis)/i }
    ],
    modelSummary: 'Proponents of mandatory voting—citing Australia and Belgium’s high turnout—argue it prevents politicians from ignoring younger, poorer abstainers and pulls campaigns away from partisan extremes toward moderate voters. Critics object that liberty includes abstaining and fear uninformed ballots. Offering an official blank-ballot choice alongside weekend elections could reconcile broader participation with civic freedom.',
    reformulations: [
      '« corrects a dangerous democratic skew » → « prevents politicians from ignoring younger, poorer abstainers »',
      '« coerced ballots may fuel uninformed donkey voting » → « fear uninformed ballots »',
      '« balanced democratic compromise » → « reconcile broader participation with civic freedom »'
    ]
  },
  {
    id: 'sum-26', topic: 'Éducation & Recherche', concours: 'CCINP',
    title: 'Why Libraries Remain Vital Civic Infrastructure',
    source: 'Style The Guardian · Culture & Service Public',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Every time municipal councils face tight budgets, public libraries are among the first services trimmed—often justified by the assumption that smartphones and e-books have rendered physical bookshelves obsolete. Across Britain alone, hundreds of local branches have closed or slashed opening hours over the past fifteen years.',
      'Sociologist Eric Klinenberg calls that reasoning profoundly shortsighted, describing libraries as “palaces for the people”. In modern cities where almost every indoor space demands a purchase, libraries remain virtually the last free, heated, welcoming rooms open equally to toddlers, job-seekers printing résumés, elderly readers escaping isolation, and teenagers needing quiet Wi-Fi for homework.',
      'Far from being relics of the print era, well-funded libraries act as frontline engines of digital inclusion, social cohesion, and democratic literacy—delivering social returns far exceeding their modest municipal cost.'
    ],
    keyPoints: [
      { label: 'Menace budgétaire : fermetures de bibliothèques au prétexte que le numérique les rendrait obsolètes', pattern: /\b(budget|cut|clos|obsolet|digital|smartphone|e-book|council|municipal)/i },
      { label: 'Rôle social unique : derniers lieux gratuits et ouverts à tous (enfants, demandeurs d’emploi, seniors, accès Wi-Fi)', pattern: /\b(free|open|palace|isolat|job|wi-fi|homework|purchase|elderly|every)/i },
      { label: 'Bénéfice collectif : inclusion numérique et cohésion sociale bien supérieures à leur faible coût', pattern: /\b(inclus|cohes|literac|return|value|modest|cost|democrat)/i }
    ],
    modelSummary: 'Cash-strapped councils frequently cut public libraries, assuming smartphones have made them obsolete. Sociologists counter that libraries offer nearly the sole free, welcoming indoor havens serving everyone—from job-seekers and homework-bound teens to isolated seniors—without requiring spending. Far from outdated print relics, they deliver immense digital inclusion and social cohesion at remarkably modest municipal cost.',
    reformulations: [
      '« municipal councils face tight budgets » → « Cash-strapped councils »',
      '« where almost every indoor space demands a purchase » → « without requiring spending »',
      '« social returns far exceeding their modest municipal cost » → « immense digital inclusion and social cohesion at remarkably modest municipal cost »'
    ]
  },
  {
    id: 'sum-27', topic: 'Éducation & Recherche', concours: 'Mines-Ponts',
    title: 'Banning Smartphones at School: Necessary Shield or Short-Term Fix?',
    source: 'Style The Economist · Éducation & Numérique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'From France and the Netherlands to dozens of American school districts, policymakers are sweeping smartphones out of classrooms through lockable pouches or bell-to-bell bans. Teachers overwhelmingly welcome the shift, reporting quieter corridors, sharper classroom concentration, more playground conversation, and noticeable drops in cyberbullying during school hours.',
      'Academic studies from Spain and England back those observations, linking strict phone bans to modest yet meaningful test-score gains—particularly among lower-achieving pupils most vulnerable to constant notification distractions.',
      'Yet child psychologists warn against treating school bans as a cure-all. Most compulsive scrolling, sleep deprivation, and online harassment unfold at home in the evening. School restrictions provide an essential seven-hour sanctuary, but lasting progress still requires parental boundaries and algorithmic accountability from tech platforms.'
    ],
    keyPoints: [
      { label: 'Bénéfices mesurés : meilleure concentration, baisse du cyberharcèlement et hausse des résultats (surtout élèves fragiles)', pattern: /\b(concentrat|focus|cyberbull|test|score|grade|lower-achiev|struggl|quiet|play)/i },
      { label: 'Limite : la majorité de l’usage compulsif et du manque de sommeil a lieu le soir à la maison', pattern: /\b(home|evening|night|sleep|cure-all|panacea|limit|outside|scroll)/i },
      { label: 'Compléments indispensables : règles familiales + responsabilisation algorithmique des plateformes', pattern: /\b(parent|famil|platform|algorithm|accountab|boundar|sanctuary)/i }
    ],
    modelSummary: 'Growing school smartphone bans across Europe and America have improved classroom focus, playground socialising, and exam results—especially for lower-achieving pupils—while curbing daytime cyberbullying. Psychologists caution, however, that bans are no panacea since compulsive scrolling and sleep loss happen largely at home. Protecting adolescents therefore requires pairing school sanctuaries with parental limits and stricter platform accountability.',
    reformulations: [
      '« bell-to-bell bans / lockable pouches » → « Growing school smartphone bans »',
      '« treating school bans as a cure-all » → « bans are no panacea »',
      '« essential seven-hour sanctuary » → « school sanctuaries »'
    ]
  },
  {
    id: 'sum-28', topic: 'Climat & Énergie', concours: 'BCPST',
    title: 'Vertical Farming: High-Tech Promise Meets Energy Reality',
    source: 'Style Nature · Agronomie & Énergie',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Stacked shelves of hydroponic lettuce glowing beneath purple LEDs inside converted urban warehouses once captivated venture capitalists. Vertical farms slash water use by ninety-five per cent, eliminate agricultural pesticides, operate year-round regardless of droughts, and sit kilometres from supermarket shelves—cutting transport spoilage.',
      'Yet a wave of high-profile bankruptcies has delivered a sobering reality check. Replacing free sunlight with artificial lighting and climate control requires huge amounts of electricity, making indoor greens far costlier than field-grown produce whenever energy prices spike. Worse still, staple calorie crops like wheat, rice, and maize remain wholly uneconomical indoors.',
      'Agronomists conclude that vertical farming will not feed the planet alone, though powered by cheap surplus renewables it can carve out a valuable niche for herbs, leafy greens, and arid-region food security.'
    ],
    keyPoints: [
      { label: 'Atouts agronomiques : économie d’eau (-95%), zéro pesticide, récolte toute l’année près des villes', pattern: /\b(water|pesticide|year-round|drought|urban|transport|hydroponic|spoilage)/i },
      { label: 'Réalité énergétique/économique : faillites dues au coût de l’électricité (LED) et impossibilité pour céréales de base', pattern: /\b(electric|energy|sunlight|bankrupt|cost|expens|wheat|rice|maize|staple|grain)/i },
      { label: 'Avenir réaliste : niche utile (herbes, salades, pays arides) grâce aux renouvelables bon marché', pattern: /\b(niche|herb|green|arid|renewab|alone|supplement)/i }
    ],
    modelSummary: 'Urban vertical farms dramatically cut water consumption, avoid pesticides, and deliver fresh produce year-round near consumers. Yet recent bankruptcies highlight harsh energy economics: substituting free sunlight with LEDs proves costly, and staple grains like wheat or rice remain unviable indoors. Agronomists therefore view vertical farming not as a global food solution, but as a renewable-powered niche for greens and arid regions.',
    reformulations: [
      '« delivered a sobering reality check » → « highlight harsh energy economics »',
      '« staple calorie crops... remain wholly uneconomical » → « staple grains... remain unviable indoors »',
      '« carve out a valuable niche » → « renewable-powered niche »'
    ]
  },
  {
    id: 'sum-29', topic: 'Éducation & Recherche', concours: 'X-ENS',
    title: 'Streaming Algorithms and the Homogenisation of Culture',
    source: 'Style The Guardian · Culture & Numérique',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Global music and film streaming platforms promised an unprecedented golden age of cultural diversity: for a flat monthly fee, listeners could discover obscure jazz trios or independent foreign cinema alongside mainstream blockbusters. Yet cultural critics increasingly detect an opposite outcome—creeping aesthetic homogenisation.',
      'Because recommendation algorithms optimise relentlessly for immediate retention and low skip rates, songs have grown shorter with hooks pushed into the opening ten seconds, while television scripts are tailored for distracted “second-screen” viewers glancing up from their phones. Artists who take slow, experimental risks struggle to trigger algorithmic promotion.',
      'Defenders note that streaming still helps niche global genres find audiences impossible under old broadcast gatekeepers, yet preserving adventurous art requires transparent curation, human editors, and strong public cultural broadcasters.'
    ],
    keyPoints: [
      { label: 'Paradoxe : promesse de diversité culturelle vs tendance à l’uniformisation esthétique', pattern: /\b(divers|homogen|uniform|standard|stream|cultur|paradox)/i },
      { label: 'Effet des algorithmes : morceaux plus courts, formats calibrés pour l’attention fragmentée, risque découragé', pattern: /\b(algorithm|short|hook|skip|retention|second-screen|experiment|risk|distract)/i },
      { label: 'Nuance & remèdes : niche parfois aidée, mais curation humaine et audiovisuel public nécessaires pour l’audace artistique', pattern: /\b(niche|human|editor|curat|public\s+broadcast|adventur|preserv)/i }
    ],
    modelSummary: 'Though streaming platforms promised vast cultural diversity, critics warn they promote aesthetic uniformity. Algorithms optimising instant engagement shorten songs and simplify plots for distracted viewers, penalising slow or experimental artists. While streaming still connects some niche global audiences, sustaining bold artistic creativity requires human curation, algorithmic transparency, and robust public cultural broadcasters.',
    reformulations: [
      '« creeping aesthetic homogenisation » → « promote aesthetic uniformity »',
      '« hooks pushed into the opening ten seconds... second-screen viewers » → « shorten songs and simplify plots for distracted viewers »',
      '« adventurous art » → « bold artistic creativity »'
    ]
  },
  {
    id: 'sum-30', topic: 'Géopolitique & Droit', concours: 'Centrale-Supélec',
    title: 'Sovereign Cloud Computing and Europe’s Digital Dependence',
    source: 'Style Financial Times · Souveraineté & Cloud',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'Although European companies boast world-class industrial engineering, roughly seventy per cent of the continent’s cloud computing infrastructure is supplied by three American hyperscalers—Amazon, Microsoft, and Google. That overwhelming reliance has become a strategic headache for European ministries, hospitals, and defence contractors.',
      'The concern is legal as much as economic. Under America’s CLOUD Act, US authorities can compel American cloud providers to hand over data even when stored on physical servers located in Frankfurt or Paris, colliding directly with Europe’s strict GDPR privacy rules. Meanwhile, switching cloud providers remains prohibitively expensive due to high “egress fees” and proprietary software lock-in.',
      'Brussels’ Data Act seeks to curb lock-in and simplify cloud portability, yet experts note Europe will achieve real digital autonomy only by pooling public procurement to give domestic cloud providers sufficient scale.'
    ],
    keyPoints: [
      { label: 'Dépendance : ~70% du cloud européen contrôlé par trois géants américains (Amazon, Microsoft, Google)', pattern: /\b(amazon|microsoft|google|american|us|seventy|70|three|hyperscaler|relianc|depend)/i },
      { label: 'Risque juridique & captivité : extraterritorialité du CLOUD Act vs RGPD + verrouillage/frais de sortie', pattern: /\b(cloud\s+act|gdpr|privacy|lock-in|egress|switch|legal|jurid|jurisdict)/i },
      { label: 'Leviers européens : Data Act contre le verrouillage + commande publique coordonnée pour créer une échelle européenne', pattern: /\b(data\s+act|portab|procurement|public|scale|domest|autonom)/i }
    ],
    modelSummary: 'Three American giants dominate nearly three-quarters of Europe’s cloud infrastructure, raising acute sovereignty concerns. Legally, America’s CLOUD Act enables US access to data hosted on European soil, clashing with GDPR privacy rules, while steep exit fees lock customers in. Although Europe’s Data Act improves portability, true digital autonomy requires coordinated public procurement to help domestic cloud firms achieve scale.',
    reformulations: [
      '« overwhelming reliance has become a strategic headache » → « raising acute sovereignty concerns »',
      '« prohibitively expensive due to high egress fees and proprietary lock-in » → « steep exit fees lock customers in »',
      '« pooling public procurement » → « coordinated public procurement »'
    ]
  },
  {
    id: 'sum-31', topic: 'Géopolitique & Droit', concours: 'Mines-Ponts',
    title: 'Arctic Melting and the New Polar Trade Routes',
    source: 'Style The Economist · Géopolitique & Climat',
    minWords: 45, maxWords: 65,
    paragraphs: [
      'Warming nearly four times faster than the global average, the Arctic Ocean is losing summer sea ice at an alarming rate. Ironically, climate breakdown is opening commercial opportunities long imagined by mariners: the Northern Sea Route along Siberia can cut container voyages between East Asia and Rotterdam by nearly two weeks compared with the Suez Canal.',
      'Russia and China are investing heavily in icebreakers and polar ports, viewing Arctic corridors as both lucrative trade shortcuts and strategic geopolitical assets. Yet shipping insurers remain wary: shifting sea ice, poor satellite charting, and the absence of nearby rescue infrastructure make polar accidents extraordinarily dangerous.',
      'Environmentalists warn further that heavy fuel spills and soot-darkening black carbon from passing freighters accelerate regional ice melt—calling for binding polar navigation limits and bans on heavy marine fuels.'
    ],
    keyPoints: [
      { label: 'Paradoxe climatique : fonte rapide ouvre des routes maritimes raccourcies (Asie–Europe) convoitées par Russie/Chine', pattern: /\b(melt|ice|warm|route|short|suez|russia|china|trade|arctic|polar)/i },
      { label: 'Risques opérationnels & écologiques : accidents sans secours, marées noires et suie accélérant la fonte', pattern: /\b(accident|insur|rescue|spill|soot|black\s+carbon|accelerat|hazard|danger)/i },
      { label: 'Régulation souhaitée : limites de navigation contraignantes et interdiction des carburants lourds', pattern: /\b(ban|prohibit|heavy\s+fuel|bunker|limit|bind|regulat|navigat|protect)/i }
    ],
    modelSummary: 'Rapid Arctic warming is opening shorter Asia-Europe shipping routes prized by Russia and China as strategic alternatives to Suez. Yet insurers fear perilous ice hazards and scarce rescue capacity, while environmentalists warn that fuel spills and black-carbon soot further accelerate melting. Campaigners therefore demand binding polar traffic restrictions while prohibiting heavy marine bunker oil.',
    reformulations: [
      '« cut container voyages... by nearly two weeks compared with the Suez Canal » → « shorter Asia-Europe shipping routes... alternatives to Suez »',
      '« absence of nearby rescue infrastructure » → « scarce rescue capacity »',
      '« soot-darkening black carbon » → « black-carbon soot »'
    ]
  },
  {
    id: 'sum-32', topic: 'Géopolitique & Droit', concours: 'X-ENS',
    title: 'Should Tech Monopolies Be Broken Up?',
    source: 'Style Financial Times · Concurrence & Tech',
    minWords: 50, maxWords: 70,
    paragraphs: [
      'For thirty years, Western antitrust regulators judged corporate power primarily by one yardstick: consumer prices. Because dominant digital platforms offered free search engines, free maps, and cheap two-day delivery, monopolies expanded almost unchecked—acquiring promising start-ups before they could mature into serious challengers.',
      'A new wave of competition enforcers in Washington and Brussels has shattered that consensus. Even when services are free in monetary terms, they argue, unchecked dominance lets tech titans crush rival innovation, impose thirty-per-cent app-store commissions, degrade privacy standards, and wield disproportionate political influence. Landmark lawsuits now contemplate forcing structural break-ups reminiscent of Standard Oil or AT&T.',
      'Sceptical economists counter that dismantling integrated ecosystems can frustrate everyday users and weaken Western champions against state-backed foreign rivals—advocating strict interoperability mandates and merger curbs instead of drastic structural splits.'
    ],
    keyPoints: [
      { label: 'Bascule antitrust : abandon du seul critère du prix bas face aux effets néfastes des monopoles numériques gratuits', pattern: /\b(antitrust|price|free|monopol|dominan|commission|privacy|innovat|rival|acquir)/i },
      { label: 'Débat radical : procès envisageant le démantèlement (type Standard Oil/AT&T)', pattern: /\b(break-up|breakup|split|dismantl|lawsuit|standard\s+oil|at&t|structural)/i },
      { label: 'Contre-proposition : interopérabilité obligatoire et contrôle des rachats pour ne pas affaiblir l’usage ou les champions occidentaux', pattern: /\b(interoperab|merger|ecosystem|user|foreign|rival|instead|alternative)/i }
    ],
    modelSummary: 'Traditional antitrust ignored free digital platforms because they kept consumer prices low, allowing unchecked acquisitions. Modern US and EU regulators now argue monopoly power stifles innovation, erodes privacy, and levies steep platform fees, prompting lawsuits exploring structural break-ups. Sceptics warn splitting integrated ecosystems could inconvenience users and weaken Western rivals abroad, favouring interoperability rules and stricter merger blocks instead.',
    reformulations: [
      '« judged corporate power primarily by one yardstick: consumer prices » → « ignored free digital platforms because they kept consumer prices low »',
      '« impose thirty-per-cent app-store commissions » → « levies steep platform fees »',
      '« drastic structural splits » → « structural break-ups »'
    ]
  }
];

// =========================================================================
// DONNÉES ATELIER RÉDACTION : ACCROCHES, INTROS A-C-P-A, PEEL & PHRASEBANK
// =========================================================================
const WRITING_DATA = {
  hookChallenges: [
    {
      id: 'hk-ai',
      topic: 'Should artificial intelligence research be slowed down for safety reasons?',
      concours: 'Mines-Ponts / X-ENS',
      choices: [
        {
          tier: 'Cliché (9/20)',
          isBest: false,
          text: 'Nowadays, artificial intelligence is a very big topic in our modern society, and more and more people are talking about its good and bad aspects.',
          verdict: 'À BANNIR ABSOLUMENT. Accumule 5 signaux d’alerte immédiats pour un correcteur CPGE : « Nowadays », « very big », « in our modern society », « more and more », « good and bad aspects ». Aucune précision, aucun angle intellectuel.'
        },
        {
          tier: 'Correcte mais banale (13/20)',
          isBest: false,
          text: 'Artificial intelligence has developed very rapidly over the past few years, raising important questions about whether governments should slow down its progress.',
          verdict: 'Grammaticalement juste et sobre, mais trop paraphrastique : elle se contente de répéter les mots du sujet sans créer de tension intellectuelle ni montrer de culture anglophone.'
        },
        {
          tier: 'Niveau Major (19/20)',
          isBest: true,
          text: 'When over a thousand technology leaders—including several AI pioneers—signed an open letter in 2023 calling for a six-month pause on frontier models, the warning exposed an unprecedented paradox: those building the future seemed suddenly afraid of their own speed.',
          verdict: 'EXCELLENTE ACCROCHE ! Factuelle et précise (la lettre ouverte de 2023), rythmée par un tiret cadratin, et débouche immédiatement sur une tension paradoxale qui nourrit toute la problématique.'
        }
      ],
      models: [
        { strategy: 'Paradoxe / Tension', text: 'Rarely in the history of engineering have the very architects of a breakthrough publicly begged governments to restrain their own creation—yet that is precisely the paradox unfolding in artificial intelligence today.' },
        { strategy: 'Référence culturelle', text: 'Long before algorithms could write code or compose symphonies, Mary Shelley’s Frankenstein warned against technological ambition outpacing moral responsibility—a cautionary tale that has gained startling urgency in the age of generative AI.' },
        { strategy: 'Fait marquant', text: 'Within two months of its launch, ChatGPT reached one hundred million users, outpacing every consumer technology in history while leaving lawmakers scrambling to draft even rudimentary rules.' }
      ]
    },
    {
      id: 'hk-nuclear',
      topic: 'Is nuclear power indispensable to achieving net-zero carbon emissions?',
      concours: 'Centrale-Supélec',
      choices: [
        {
          tier: 'Cliché (8/20)',
          isBest: false,
          text: 'Since the dawn of time, humans have needed energy to survive. Today, climate change is a huge problem and nuclear power is controversial.',
          verdict: 'Catastrophique : « Since the dawn of time » est l’exemple même d’accroche caricaturale citée dans les rapports de jury ! Trop vague, trop loin du sujet.'
        },
        {
          tier: 'Niveau Major (19/20)',
          isBest: true,
          text: 'In April 2023, Germany switched off its last three nuclear reactors in the name of environmental safety—only to burn more lignite coal during windless winter weeks, starkly illustrating Europe’s agonizing energy trilemma.',
          verdict: 'REMARQUABLE. Un exemple européen récent, concret et incontestable qui pose instantanément le nœud du débat (sûreté vs bas-carbone vs pilotabilité) avec un vocabulaire de haute volée (« starkly illustrating », « energy trilemma »).'
        },
        {
          tier: 'Correcte mais plate (12/20)',
          isBest: false,
          text: 'Nuclear energy produces very little carbon dioxide, which is why many experts think it could be useful to reach carbon neutrality by 2050.',
          verdict: 'Fait déjà un argument du développement au lieu d’accrocher le lecteur ; ton un peu scolaire (« very little », « could be useful »).'
        }
      ],
      models: [
        { strategy: 'Fait / Contraste européen', text: 'While France generates roughly two-thirds of its electricity from fission, neighbouring Germany chose to close its final reactors in 2023—two diverging paths that encapsulate the fierce debate over nuclear power’s role in decarbonisation.' },
        { strategy: 'Paradoxe', text: 'Few technologies divide environmentalists as sharply as atomic energy: simultaneously denounced as an unacceptable hazard and hailed as the most reliable ally against global warming.' },
        { strategy: 'Chiffre & Enjeu', text: 'Reaching net-zero emissions by 2050 will require roughly tripling global clean-electricity supply, forcing reluctant policymakers to take a second look at the atom.' }
      ]
    },
    {
      id: 'hk-phones',
      topic: 'Are smartphones and social media eroding democratic debate?',
      concours: 'X-ENS / CCINP',
      choices: [
        {
          tier: 'Niveau Major (19/20)',
          isBest: true,
          text: 'In 2011, social media platforms were hailed as “liberation technologies” capable of toppling autocrats; barely a decade later, those same networks stand accused of hollowing out democracies from within.',
          verdict: 'BRILLANTE ! Un contraste chronologique net (2011 Printemps arabe vs aujourd’hui), syntaxe équilibrée avec point-virgule, verbes puissants (« toppling », « hollowing out »).'
        },
        {
          tier: 'Cliché (9/20)',
          isBest: false,
          text: 'Everyone knows that smartphones are everywhere today and that young people spend too much time on social networks instead of reading newspapers.',
          verdict: '« Everyone knows that » est un lieu commun interdit en dissertation académique ; de plus, l’accroche glisse vers le hors-sujet (les jeunes et leurs écrans au lieu du débat démocratique).'
        },
        {
          tier: 'Correcte mais prévisible (13/20)',
          isBest: false,
          text: 'Smartphones and social media have dramatically changed the way citizens access news and discuss politics in democratic countries.',
          verdict: 'Propre et recevable, mais manque de relief : rien n’accroche l’attention du correcteur après 40 copies identiques.'
        }
      ],
      models: [
        { strategy: 'Contraste historique', text: 'When the Arab Spring erupted in 2011, Twitter was celebrated as a catalyst for freedom; fifteen years on, algorithmic outrage has turned the digital town square into a battleground of polarisation.' },
        { strategy: 'Référence intellectuelle', text: 'In 1985, media critic Neil Postman warned that societies might “amuse themselves to death”—a prophecy that feels eerily prescient in an era of sixty-second political clips and viral disinformation.' },
        { strategy: 'Paradoxe', text: 'Never have citizens enjoyed such effortless access to information, yet seldom has consensus on basic facts seemed more elusive.' }
      ]
    },
    {
      id: 'hk-science',
      topic: 'Why does distrust in science persist in an era of unprecedented scientific progress?',
      concours: 'Mines-Ponts',
      choices: [
        {
          tier: 'Correcte mais scolaire (12/20)',
          isBest: false,
          text: 'Despite huge medical and technological advances, many people still refuse to trust scientists, which is a serious issue for society.',
          verdict: 'Reformule simplement l’énoncé sans apporter d’étincelle ni de précision factuelle.'
        },
        {
          tier: 'Cliché (8/20)',
          isBest: false,
          text: 'In today’s world, science is very important because it helps us live longer, yet fake news on the internet makes people stupid.',
          verdict: 'Registre familier (« makes people stupid »), jugement méprisant contraire à l’esprit analytique de prépa, et ouverture clichée (« In today’s world »).'
        },
        {
          tier: 'Niveau Major (19/20)',
          isBest: true,
          text: 'It took less than twelve months for molecular biologists to develop mRNA vaccines against Covid-19—yet years later, vaccine hesitancy remains stubbornly entrenched, revealing that scientific brilliance alone no longer commands automatic public faith.',
          verdict: 'MAGISTRAL ! Fait scientifique marquant + tension immédiate + verbes de haute précision (« stubbornly entrenched », « commands automatic public faith »).'
        }
      ],
      models: [
        { strategy: 'Paradoxe concret', text: 'Humanity can now photograph black holes and edit human genes with molecular precision, yet a vocal minority still disputes the safety of routine vaccines and the reality of anthropogenic warming.' },
        { strategy: 'Citation / Philosophie des sciences', text: 'Science advances precisely through doubt and falsification, as Karl Popper famously observed; ironically, it is often that very provisional nature that critics weaponize to sow public scepticism.' },
        { strategy: 'Fait contemporain', text: 'During the pandemic, peer-reviewed preprints migrated overnight from university seminars to partisan talk shows, exposing the messy reality of research-in-progress to a public expecting instant certainty.' }
      ]
    },
    {
      id: 'hk-work',
      topic: 'Will automation ultimately liberate humanity from drudgery or deepen inequality?',
      concours: 'Centrale-Supélec / X-ENS',
      choices: [
        {
          tier: 'Cliché (9/20)',
          isBest: false,
          text: 'Robots are taking more and more jobs nowadays, and a lot of workers are scared that they will soon become unemployed.',
          verdict: 'Vocabulaire pauvre (« taking more and more jobs », « a lot of », « scared ») et vision simpliste.'
        },
        {
          tier: 'Niveau Major (19/20)',
          isBest: true,
          text: 'In 1930, economist John Maynard Keynes predicted that technological progress would shrink the working week to fifteen hours by 2030; almost a century later, machines are smarter than ever, yet economic anxiety—not leisure—defines the modern workplace.',
          verdict: 'UN CHEF-D’ŒUVRE D’ACCROCHE CPGE. Référence anglo-saxonne canonique (Keynes, *Economic Possibilities for our Grandchildren*, 1930), mise en perspective temporelle impeccable, antithèse finale percutante.'
        },
        {
          tier: 'Correcte mais incomplète (13/20)',
          isBest: false,
          text: 'Since the Industrial Revolution, new machines have always transformed employment while generating fears about mass unemployment.',
          verdict: 'Exact historiquement mais un peu trop général ; manque de précision ou de formule mémorable.'
        }
      ],
      models: [
        { strategy: 'Référence économique', text: 'Nearly a century after John Maynard Keynes envisioned a fifteen-hour working week enabled by machines, automation is finally tackling white-collar tasks—yet the promised age of universal leisure remains conspicuously absent.' },
        { strategy: 'Paradoxe', text: 'Every wave of automation promises to emancipate workers from mind-numbing routine, yet each invariably reignites fears of a polarised economy divided between capital owners and displaced labour.' },
        { strategy: 'Fait sectoriel', text: 'From automated warehouses to AI coding assistants, software is no longer confined to factory floors; it is now reshaping professions once considered insulated from mechanisation.' }
      ]
    }
  ],

  introPuzzles: [
    {
      id: 'pz-1',
      topic: 'Should space exploration remain a priority while Earth faces an ecological crisis?',
      concours: 'Mines-Ponts',
      blocks: [
        { id: 'b1', role: 'Accroche (Hook)', order: 1, text: 'As billionaire-backed rockets blast off toward Mars while record heatwaves scorch every continent, the contrast between cosmic ambition and terrestrial vulnerability has rarely appeared starker.' },
        { id: 'b2', role: 'Contextualisation & Enjeux (Stakes)', order: 2, text: 'Critics contend that diverting tens of billions of dollars into off-planet ventures is morally indefensible when climate adaptation remains chronically underfunded; yet orbital infrastructure itself underpins weather forecasting, methane tracking, and disaster relief.' },
        { id: 'b3', role: 'Problématique (Guiding Question)', order: 3, text: 'This tension begs a pressing question: is space exploration a reckless distraction from our ecological emergency, or an indispensable scientific ally in solving it?' },
        { id: 'b4', role: 'Annonce de plan (Signposting)', order: 4, text: 'After weighing the legitimate ethical objections against the tangible environmental benefits of space science, this essay will argue that orbital research deserves funding only insofar as it prioritizes planetary stewardship over prestige.' },
        { id: 'b5', role: 'INTRUS (À éliminer !)', order: 0, text: 'In a first part, I will talk about the advantages of space rockets, and in a second part I will explain why pollution is very bad nowadays.', flaw: 'Franglais lourd (« In a first part, I will talk about... »), vocabulaire pauvre (« very bad nowadays ») et annonce scolaire à bannir !' }
      ]
    },
    {
      id: 'pz-2',
      topic: 'Can technological innovation alone solve the climate crisis?',
      concours: 'Centrale-Supélec',
      blocks: [
        { id: 'c1', role: 'Accroche (Hook)', order: 1, text: 'Over the past decade, solar panel prices have plunged by more than eighty per cent, fuelling the comforting belief that human ingenuity will effortlessly engineer our way out of global warming.' },
        { id: 'c2', role: 'Contextualisation & Enjeux (Stakes)', order: 2, text: 'Indeed, breakthroughs in battery chemistry, green hydrogen, and carbon capture offer vital tools to decarbonise heavy industry; however, surging energy demand and rebound effects repeatedly erode hard-won efficiency gains.' },
        { id: 'c3', role: 'Problématique (Guiding Question)', order: 3, text: 'To what extent, therefore, can technological breakthroughs suffice to curb emissions without profound shifts in consumption habits and public policy?' },
        { id: 'c4', role: 'Annonce de plan (Signposting)', order: 4, text: 'While clean innovation is an essential prerequisite for net zero, examining its physical and economic limits reveals why it must be paired with binding regulation and genuine energy sufficiency.' },
        { id: 'c5', role: 'INTRUS (À éliminer !)', order: 0, text: 'Since the beginning of humanity, people have invented tools, so I think technology is definitely the only solution we need.', flaw: 'Cliché « Since the beginning of humanity » + prise de position dogmatique prématurée qui tue toute nuance problématique !' }
      ]
    },
    {
      id: 'pz-3',
      topic: 'Is universal higher education still a reliable engine of social mobility?',
      concours: 'X-ENS',
      blocks: [
        { id: 'd1', role: 'Accroche (Hook)', order: 1, text: 'For post-war generations across Britain and America, a university degree served as the most dependable passport into the middle class; today, mounting student debt and credential inflation have tarnished that promise.' },
        { id: 'd2', role: 'Contextualisation & Enjeux (Stakes)', order: 2, text: 'Although higher-education enrolment has expanded dramatically, selective institutions still draw disproportionately from affluent postcodes, raising doubts about whether mass graduation truly levels the playing field.' },
        { id: 'd3', role: 'Problématique (Guiding Question)', order: 3, text: 'Does contemporary higher education still function as a genuine ladder of upward mobility, or has it subtly become a mechanism that legitimizes inherited privilege?' },
        { id: 'd4', role: 'Annonce de plan (Signposting)', order: 4, text: 'To answer this question, we shall first explore how rising tuition and hidden inequalities undermine meritocracy, before considering how targeted funding and vocational pathways might restore university’s emancipatory role.' },
        { id: 'd5', role: 'INTRUS (À éliminer !)', order: 0, text: 'According to me, universities cost a lot of money and students don’t always find a good job after graduating.', flaw: 'Gallicisme « According to me », contraction familière « don’t », expression vague « a lot of / good job ».' }
      ]
    }
  ],

  introPrompts: [
    {
      id: 'ip-1',
      topic: 'Should democratic governments strictly regulate generative artificial intelligence, even at the risk of falling behind rivals?',
      concours: 'Mines-Ponts',
      starters: {
        hook: ['Rarely has a technological breakthrough...', 'Within months of its release, generative AI...', 'When pioneers of artificial intelligence publicly called for...'],
        stakes: ['While proponents emphasize that unchecked innovation spurs...', 'Caught between geopolitical competition and ethical safeguards, democracies...', 'Indeed, the technology promises immense productivity gains, yet...'],
        thesis: ['This dilemma raises a crucial question: to what extent should...', 'The central issue is therefore whether democracies can...', 'Should policymakers prioritize binding safeguards even if...'],
        plan: ['After examining the strategic risks of unilateral restraint, this essay will contend that...', 'While regulatory caution carries short-term economic trade-offs, we shall demonstrate that...', 'First exploring the competitive pressures at stake, we will then argue that...']
      },
      model: {
        hook: 'Rarely in modern history have the creators of a breakthrough publicly urged lawmakers to slow them down—yet that is precisely the paradox sparked by generative artificial intelligence.',
        stakes: 'Caught between fierce geopolitical competition with China and legitimate fears of disinformation or labour disruption, Western democracies face an acute strategic dilemma.',
        thesis: 'To what extent, therefore, should governments enforce binding AI safeguards even at the risk of ceding short-term commercial advantage?',
        plan: 'After weighing the competitive perils of over-regulation against the systemic dangers of laissez-faire, this essay will argue that credible rules are not a brake on innovation, but the very prerequisite for durable public trust.',
        commentary: '95 mots exacts (zone idéale 75–105 mots). Aucune lourdeur (« In a first part » banni), annonce de plan intégrée à la thèse directrice, vocabulaire C2 naturel (« acute strategic dilemma », « ceding short-term commercial advantage », « prerequisite »).'
      }
    },
    {
      id: 'ip-2',
      topic: 'To what extent is nuclear energy compatible with a truly sustainable transition?',
      concours: 'Centrale-Supélec',
      starters: {
        hook: ['In 2023, Germany shut down its final nuclear plants while...', 'Few technologies divide climate advocates as deeply as...', 'As global electricity demand surges alongside decarbonisation pledges...'],
        stakes: ['On the one hand, atomic fission delivers steady low-carbon power; on the other...', 'Although nuclear plants emit virtually no greenhouse gases during operation, ...', 'Balancing grid reliability, prohibitive construction costs, and waste stewardship...'],
        thesis: ['This stark divide prompts a fundamental question: is nuclear power an indispensable pillar of...', 'Can atomic energy genuinely be reconciled with sustainability, or...', 'To what extent should nations rely on fission to achieve...'],
        plan: ['Having assessed both the carbon advantages and the financial liabilities of new reactors, we shall argue that...', 'While nuclear power is no silver bullet, examining grid constraints demonstrates why...', 'After exploring the case for renewables alone, this essay will contend that...']
      },
      model: {
        hook: 'Few energy sources divide environmentalists as sharply as atomic power: hailed by some as a vital shield against global warming and condemned by others as an unacceptable hazard.',
        stakes: 'As nations scramble to electrify transport and industry while phasing out fossil fuels, nuclear fission’s steady, low-carbon output collides with skyrocketing reactor costs and unresolved waste disposal.',
        thesis: 'To what extent, then, can nuclear energy be considered compatible with a genuinely sustainable transition?',
        plan: 'While atomic power is no panacea, weighing its financial and ecological liabilities against grid intermittency reveals why a pragmatic mix—pairing renewables, existing reactors, and energy sufficiency—remains our most credible path.',
        commentary: '96 mots. Intro parfaitement équilibrée : l’antithèse de l’accroche prépare le terrain, les enjeux confrontent immédiatement les deux dimensions du problème, et la thèse finale est nuancée et mature.'
      }
    },
    {
      id: 'ip-3',
      topic: 'Do social media platforms strengthen or undermine democracy?',
      concours: 'X-ENS',
      starters: {
        hook: ['In 2011, social media networks were hailed as catalysts of liberation; today...', 'Never before have ordinary citizens enjoyed such instant access to public debate, yet...', 'Long hailed as a digital town square, social media now stands accused of...'],
        stakes: ['While online platforms lower barriers to grassroots mobilisation, their attention-driven algorithms...', 'On the one hand, digital networks amplify marginalised voices; on the other...', 'Indeed, the promise of horizontal communication has collided with...'],
        thesis: ['This paradox begs a pressing question: do social media platforms ultimately...', 'Are digital networks revitalising civic engagement, or are they...', 'To what extent can democratic deliberation survive when...'],
        plan: ['After examining how online mobilisation can still empower citizens, we shall show why...', 'While social media is not inherently hostile to democracy, scrutinising its business model reveals...', 'Exploring both the emancipatory potential and the polarising mechanics of algorithmic feeds, this essay will contend that...']
      },
      model: {
        hook: 'In 2011, social networks were celebrated as “liberation technologies” capable of toppling autocrats; barely a decade later, those same platforms stand accused of eroding democracies from within.',
        stakes: 'While digital tools undeniably lower barriers to grassroots mobilisation, engagement-maximising algorithms routinely reward outrage, trap voters in echo chambers, and accelerate disinformation.',
        thesis: 'Do social media platforms ultimately empower democratic citizenship, or are they quietly hollowing out shared public debate?',
        plan: 'Rather than condemning digital connectivity wholesale, examining its commercial architecture demonstrates that social media undermines democracy less by its nature than through an unregulated attention economy.',
        commentary: '89 mots. Problématique dynamique suivie d’une thèse fine qui dépasse le binaire simpliste « pour/contre » — exactement ce qui distingue un 18/20 d’un 12/20 aux ENS et à l’X !'
      }
    },
    {
      id: 'ip-4',
      topic: 'Should there be ethical limits to scientific research and human enhancement?',
      concours: 'BCPST / X-ENS',
      starters: {
        hook: ['From CRISPR gene editing to neural implants, contemporary biology is rapidly blurring...', 'For centuries, science was celebrated as the relentless conquest of nature; today...', 'When a Chinese biophysicist announced the birth of gene-edited twins in 2018...'],
        stakes: ['Although molecular breakthroughs offer realistic cures for devastating hereditary illnesses, they also...', 'While academic freedom has historically fuelled medical progress, unchecked experimentation...', 'Between legitimate therapeutic hope and the spectre of commercial eugenics...'],
        thesis: ['Where, then, should societies draw the line between...', 'To what extent should ethical safeguards constrain scientific inquiry without...', 'Does the pursuit of knowledge justify every application, or must...'],
        plan: ['After distinguishing therapeutic intervention from non-medical enhancement, this essay will argue that...', 'While blanket bans risk stifling life-saving research, we shall contend that...', 'First examining the promise of biomedical freedom, we will then demonstrate why...']
      },
      model: {
        hook: 'When news broke in 2018 that a researcher had used CRISPR to edit the genomes of twin babies, the global outcry revealed a profound unease: scientific capability had abruptly outstripped moral consensus.',
        stakes: 'While gene therapies hold transformative promise against previously incurable hereditary diseases, extending such tools toward non-medical enhancement risks opening a slippery slope toward inequality and eugenics.',
        thesis: 'Where, therefore, should societies draw the ethical line between healing the human body and redesigning it?',
        plan: 'Although rigid censorship would needlessly stall medical progress, this essay will contend that transparent international safeguards are indispensable to protect human dignity without choking genuine therapeutic research.',
        commentary: '98 mots. Accroche factuelle forte (affaire He Jiankui, 2018), distinction conceptuelle immédiate (« healing vs redesigning »), lexique bioéthique irréprochable.'
      }
    },
    {
      id: 'ip-5',
      topic: 'Is economic growth compatible with preserving the planet?',
      concours: 'CCINP / Mines-Ponts',
      starters: {
        hook: ['Infinite material expansion on a finite planet has long been derided as a mathematical absurdity, yet...', 'Every international climate summit collides with the same unspoken taboo:...', 'As global temperatures breach record thresholds while developing nations strive to lift millions out of poverty...'],
        stakes: ['Proponents of “green growth” argue that decoupling GDP from carbon emissions is already underway; critics reply that...', 'Caught between ecological overshoot and legitimate aspirations for prosperity...', 'While technological efficiency has lowered carbon intensity in several rich economies, global emissions...'],
        thesis: ['Can economic growth truly be decoupled from environmental destruction, or must...', 'To what extent is sustained prosperity reconcilable with planetary boundaries?', 'Must rich nations embrace degrowth, or can green innovation reconcile...'],
        plan: ['After evaluating the empirical record of green decoupling, this essay will contend that...', 'While outright degrowth appears politically untenable, examining planetary limits suggests that...', 'First assessing the promise of clean technologies, we will then argue for redefining prosperity beyond...']
      },
      model: {
        hook: 'Pursuing infinite material growth on a planet with finite resources seems, on paper, a physical contradiction—yet modern welfare states still rely heavily on expanding output to fund healthcare and pensions.',
        stakes: 'While champions of “green growth” point to falling renewable costs and relative decoupling in Europe, critics warn that absolute global emissions remain stubbornly incompatible with climate targets.',
        thesis: 'Is sustained economic growth genuinely reconcilable with planetary boundaries, or must prosperous nations rethink their very definition of progress?',
        plan: 'After confronting green-growth optimism with empirical planetary limits, this essay will argue that selective clean investment must be paired with ecological restraint and broader indicators of human well-being.',
        commentary: '99 mots. Prise en compte subtile des enjeux sociaux (« fund healthcare and pensions ») qui évite tout dogmatisme écologique ou productiviste.'
      }
    }
  ],

  styleUpgrades: [
    {
      id: 'up-1',
      category: 'Annonce de plan',
      weak: 'In a first part, I will talk about the benefits of AI, and in a second part I will discuss its dangers.',
      flaw: 'Calque intégral du français (« Dans une première partie... ») + verbes faibles (« talk about »). Instantanément repéré comme niveau B1.',
      options: [
        'First, I am going to speak about the positive points of AI, then I will speak about the negative points.',
        'After examining how AI boosts productivity, this essay will explore the systemic risks that demand binding oversight.',
        'To begin with, AI has many advantages, however it also has many bad consequences for humanity.'
      ],
      correct: 1,
      alternatives: [
        'While AI undeniably unlocks major scientific gains, scrutinising its social costs reveals why governance cannot lag behind.',
        'This essay will first assess the transformative potential of AI before turning to the ethical safeguards required to harness it.'
      ]
    },
    {
      id: 'up-2',
      category: 'Ouverture / Accroche',
      weak: 'Nowadays, climate change is a very big problem in our modern society.',
      flaw: 'Accumulation de clichés scolaires (« nowadays », « very big », « in our modern society »).',
      options: [
        'Today, climate change is a huge issue in the modern world that affects everybody.',
        'With extreme weather records falling almost monthly, climate change has shifted from a distant forecast to an immediate economic reality.',
        'Since the dawn of time, the weather has changed, but nowadays it is much worse.'
      ],
      correct: 1,
      alternatives: [
        'No longer an abstract projection for the end of the century, climate disruption is already reshaping insurance markets, harvests, and geopolitics.',
        'Record-breaking heatwaves across three continents have stripped climate policy of any remaining illusion of gradualism.'
      ]
    },
    {
      id: 'up-3',
      category: 'Transition & Concession',
      weak: 'On the other hand, some people think that nuclear power is too expensive.',
      flaw: '« On the other hand » employé SANS « On the one hand » préalable + vague « some people think ».',
      options: [
        'Conversely, critics contend that soaring construction costs and lengthy delays make new reactors financially unviable.',
        'In another hand, many people say nuclear power costs a lot of money.',
        'Besides, some people are against nuclear power because it is very costly.'
      ],
      correct: 0,
      alternatives: [
        'Yet sceptics rightly point out that multi-billion-euro cost overruns undermine the economic case for new fission plants.',
        'Admittedly, fission delivers reliable power; nevertheless, its prohibitive upfront capital requirements remain a formidable hurdle.'
      ]
    },
    {
      id: 'up-4',
      category: 'Conclusion',
      weak: 'To conclude, we can say that technology has both pros and cons, so we must be careful in the future.',
      flaw: 'Conclusion « eau tiède » sans prise de position, cliché « pros and cons », et formule vide « be careful in the future ».',
      options: [
        'In conclusion, technology is good and bad, which is why governments need to pay attention.',
        'Ultimately, technology is neither destiny nor panacea: whether it widens divides or fosters shared prosperity hinges entirely on the democratic choices made today.',
        'To finish, we have seen that innovation brings opportunities and threats, and only time will tell what happens.'
      ],
      correct: 1,
      alternatives: [
        'In the final analysis, the decisive question is not whether to halt innovation, but how to anchor it firmly within accountable public institutions.',
        'All things considered, harnessing technological breakthroughs for the common good demands political courage rather than passive optimism.'
      ]
    },
    {
      id: 'up-5',
      category: 'Synthèse de documents',
      weak: 'The first text says that remote work is good, and the second text says it is bad.',
      flaw: 'Juxtaposition scolaire (« says... says ») au lieu d’une véritable confrontation analytique exigée à Centrale et Mines-Ponts.',
      options: [
        'Document A highlights the productivity gains of remote work, whereas Document B warns that it steadily erodes mentorship and team cohesion.',
        'Text 1 talks about the positive side of working from home while Text 2 is very negative about it.',
        'In document 1 the author thinks remote work is great, on the contrary document 2 disagrees.'
      ],
      correct: 0,
      alternatives: [
        'While both authors acknowledge the flexibility afforded by hybrid work, they diverge sharply over its long-term impact on corporate culture.',
        'Echoing the concern voiced in Document B, the columnist in Document C questions whether home-working benefits younger employees.'
      ]
    },
    {
      id: 'up-6',
      category: 'Donner son avis (sans gallicisme)',
      weak: 'According to me, governments must to invest more in public research.',
      flaw: 'Double faute grave : « According to me » (interdit !) + « must to » (modal suivi de « to » !).',
      options: [
        'For me, governments have to spend much more money for public researches.',
        'There is a compelling case for governments to scale up long-term funding for fundamental research.',
        'In my opinion, the states must to finance better the scientific research.'
      ],
      correct: 1,
      alternatives: [
        'I would contend that sustained public investment in basic science remains irreplaceable.',
        'From a long-term perspective, bolstering public R&D budgets is both economically sound and strategically vital.'
      ]
    },
    {
      id: 'up-7',
      category: 'Introduire un exemple précis',
      weak: 'For example, in Europe, there is a new law about AI to protect people.',
      flaw: 'Imprécis (« a new law », « protect people ») : en CPGE, nommer précisément l’institution ou le texte rapporte immédiatement des points de culture !',
      options: [
        'A case in point is the European Union’s AI Act, which classifies systems by risk tier and bans biometric mass surveillance.',
        'For instance, European politicians voted a big regulation to stop AI from hurting citizens.',
        'Like we can see in Europe, there exists a rule for artificial intelligence now.'
      ],
      correct: 0,
      alternatives: [
        'This approach is vividly illustrated by the EU AI Act, the world’s first comprehensive risk-based framework for artificial intelligence.',
        'Nowhere is this regulatory ambition clearer than in Brussels’ landmark AI Act.'
      ]
    },
    {
      id: 'up-8',
      category: 'Nuancer un argument',
      weak: 'Electric cars are not completely green because batteries pollute a lot.',
      flaw: 'Manque de nuance scientifique et vocabulaire familier (« pollute a lot »).',
      options: [
        'Electric vehicles are actually bad for the environment since their batteries make big pollution.',
        'While electric vehicles drastically cut tailpipe emissions, mining lithium and cobalt entails substantial environmental costs that must be mitigated through recycling.',
        'Even if electric cars are cleaner, batteries are really dirty for nature.'
      ],
      correct: 1,
      alternatives: [
        'Admittedly, electric cars curb urban air pollution; yet their lifecycle footprint hinges heavily on how both batteries and electricity are produced.',
        'Electric mobility slashes operational emissions, albeit at the cost of resource-intensive battery supply chains.'
      ]
    }
  ],

  peelDrills: [
    {
      id: 'peel-1',
      topic: 'Paragraph goal: Argue that unregulated AI risks amplifying discrimination.',
      point: 'Far from being neutral arbiters, automated decision-making systems frequently codify and scale up existing human biases.',
      explanation: 'Because machine-learning models are trained on historical datasets, they inevitably absorb past prejudices in hiring, lending, or policing—and then apply them at industrial speed under a misleading veneer of mathematical objectivity.',
      exampleQuestion: 'Choisissez l’exemple (E — Example) le plus crédible et valorisé en CPGE :',
      exampleOptions: [
        'For example, many companies use computers to read CVs and sometimes they do not choose women, which is unfair.',
        'A telling case in point occurred in 2018, when Amazon scrapped an experimental recruiting algorithm after discovering that it systematically downgraded résumés containing the word “women’s”, having been trained on a decade of male-dominated tech hires.',
        'For instance, movies like Terminator show that machines cannot be trusted to make fair decisions for humans.'
      ],
      correctExample: 1,
      link: 'Consequently, deploying AI in high-stakes public or corporate decisions without independent bias audits is tantamount to automating inequality.'
    },
    {
      id: 'peel-2',
      topic: 'Paragraph goal: Show that public investment can successfully catalyse green industrial breakthroughs.',
      point: 'Contrary to the cliché that state intervention inevitably stifles efficiency, targeted public funding often provides the patient capital required to launch risky clean technologies.',
      explanation: 'Private venture capitalists typically seek rapid returns and shy away from capital-intensive hardware projects with decade-long timelines; early state subsidies, procurement guarantees, and national lab research bridge this “valley of death”.',
      exampleQuestion: 'Choisissez l’exemple (E — Example) le plus percutant :',
      exampleOptions: [
        'Britain’s Contracts for Difference scheme vividly illustrates this dynamic: by guaranteeing stable electricity prices to developers, the UK slashed offshore wind costs by roughly two-thirds over a decade and built Europe’s largest fleet.',
        'For example, governments give money to green companies and then solar panels become cheaper for people to buy.',
        'As everyone knows, renewable energy is much better than oil and several European countries have built wind turbines.'
      ],
      correctExample: 0,
      link: 'Such empirical success suggests that smartly designed public policy does not crowd out private initiative; rather, it creates the predictable markets in which innovation thrives.'
    },
    {
      id: 'peel-3',
      topic: 'Paragraph goal: Explain how algorithmic business models threaten democratic trust.',
      point: 'The democratic threat posed by social media stems less from free speech itself than from an advertising model engineered to monetize moral outrage.',
      explanation: 'Because platforms maximize revenue by maximizing time spent on screen, ranking algorithms systematically promote emotionally charged or divisive posts over nuanced reporting, fragmenting the shared factual ground required for compromise.',
      exampleQuestion: 'Choisissez l’exemple (E — Example) le plus rigoureux :',
      exampleOptions: [
        'For instance, people argue a lot in the comments section on social networks and sometimes insult each other.',
        'The 2018 Cambridge Analytica scandal—and subsequent internal disclosures from Facebook whistleblower Frances Haugen—laid bare how micro-targeted political ads and engagement algorithms amplified polarisation ahead of pivotal Western elections.',
        'In America, politics has become very tense recently because everyone has a smartphone in their pocket.'
      ],
      correctExample: 1,
      link: 'Reforming democratic debate online therefore requires addressing opaque algorithmic amplification rather than merely censoring individual posts after they go viral.'
    }
  ],

  phrasebank: [
    { fn: 'Accrocher & Contextualiser', en: 'Rarely in modern history has [X] sparked such fierce debate.', fr: 'Rarement dans l’histoire moderne [X] a suscité un débat aussi vif.' },
    { fn: 'Accrocher & Contextualiser', en: 'At first glance, [X] appears to be a triumph of progress; yet beneath the surface...', fr: 'À première vue, [X] semble être un triomphe ; pourtant sous la surface...' },
    { fn: 'Accrocher & Contextualiser', en: 'Caught between [A] and [B], Western societies face an acute dilemma.', fr: 'Pris entre [A] et [B], les sociétés occidentales font face à un dilemme aigu.' },
    { fn: 'Accrocher & Contextualiser', en: 'Long dismissed as science fiction, [X] has swiftly moved to the forefront of public debate.', fr: 'Longtemps relégué à la science-fiction, [X] s’est vite hissé au premier plan du débat.' },
    { fn: 'Accrocher & Contextualiser', en: 'In the wake of [event], conventional wisdom regarding [X] has been thoroughly upended.', fr: 'À la suite de [événement], les certitudes sur [X] ont été profondément bouleversées.' },
    { fn: 'Accrocher & Contextualiser', en: 'Few issues encapsulate the tensions of the 21st century as starkly as [X].', fr: 'Peu d’enjeux incarnent les tensions du XXIᵉ siècle avec autant d’acuité que [X].' },

    { fn: 'Problématiser & Annoncer', en: 'This paradox begs a pressing question: to what extent can...?', fr: 'Ce paradoxe appelle une question pressante : dans quelle mesure... ?' },
    { fn: 'Problématiser & Annoncer', en: 'The crux of the debate therefore lies in whether [X] or [Y].', fr: 'Le cœur du débat réside donc dans la question de savoir si...' },
    { fn: 'Problématiser & Annoncer', en: 'After weighing [A] against [B], this essay will contend that...', fr: 'Après avoir mis en balance [A] et [B], cet essai soutiendra que...' },
    { fn: 'Problématiser & Annoncer', en: 'While [X] undeniably brings [A], scrutinising its limits reveals why...', fr: 'Si [X] apporte indéniablement [A], l’examen de ses limites révèle pourquoi...' },
    { fn: 'Problématiser & Annoncer', en: 'Far from being a mere technicality, this issue hinges on fundamental political choices.', fr: 'Loin d’être un simple détail technique, cet enjeu repose sur des choix politiques.' },
    { fn: 'Problématiser & Annoncer', en: 'Rather than framing this as a binary choice, we shall explore how...', fr: 'Plutôt que d’y voir une alternative binaire, nous verrons comment...' },

    { fn: 'Argumenter & Nuancer', en: 'Admittedly, ... ; nevertheless, it would be shortsighted to overlook...', fr: 'Certes, ... ; néanmoins, il serait myope de négliger...' },
    { fn: 'Argumenter & Nuancer', en: 'A compelling case can be made for + V-ing, all the more so as...', fr: 'On peut défendre de façon convaincante..., d’autant plus que...' },
    { fn: 'Argumenter & Nuancer', en: 'Not only does [X] foster [A], but it also paves the way for [B].', fr: 'Non seulement [X] favorise [A], mais il ouvre aussi la voie à [B].' },
    { fn: 'Argumenter & Nuancer', en: 'Yet this optimistic narrative rests on a flawed assumption, namely that...', fr: 'Pourtant ce récit optimiste repose sur un postulat biaisé, à savoir que...' },
    { fn: 'Argumenter & Nuancer', en: 'This holds true only insofar as adequate safeguards are enforced.', fr: 'Cela n’est vrai que dans la mesure où des garde-fous adéquats sont appliqués.' },
    { fn: 'Argumenter & Nuancer', en: 'Be that as it may, the long-term benefits far outweigh the transitional costs.', fr: 'Quoi qu’il en soit, les bénéfices à long terme l’emportent largement sur les coûts.' },

    { fn: 'Confronter (Synthèse)', en: 'Whereas Document A champions [X], Document B sounds a cautionary note regarding [Y].', fr: 'Tandis que le doc A défend [X], le doc B invite à la prudence quant à [Y].' },
    { fn: 'Confronter (Synthèse)', en: 'Both columnists converge on the diagnosis, yet diverge sharply over the remedy.', fr: 'Les deux chroniqueurs convergent sur le constat, mais divergent nettement sur le remède.' },
    { fn: 'Confronter (Synthèse)', en: 'Echoing the warning voiced in Document C, the Economist editorial stresses that...', fr: 'Faisant écho à l’alerte du doc C, l’éditorial de The Economist souligne que...' },
    { fn: 'Confronter (Synthèse)', en: 'The cartoon ironically undercuts the technological optimism displayed in Document A.', fr: 'Le dessin de presse sape ironiquement l’optimisme technologique du doc A.' },
    { fn: 'Confronter (Synthèse)', en: 'Taking this argument one step further, [Author] contends that...', fr: 'Poussant ce raisonnement un cran plus loin, [Auteur] affirme que...' },
    { fn: 'Confronter (Synthèse)', en: 'In stark contrast to [Author A]’s alarmism, [Author B] adopts a measured, pragmatic stance.', fr: 'En net contraste avec l’alarmisme de A, B adopte une posture mesurée et pragmatique.' },

    { fn: 'Illustrer avec précision', en: 'A telling case in point is [example], which vividly illustrates...', fr: 'Un exemple parlant est [exemple], qui illustre vivement...' },
    { fn: 'Illustrer avec précision', en: 'Nowhere is this trend more conspicuous than in [country/sector].', fr: 'Nulle part cette tendance n’est plus frappante qu’en [pays/secteur].' },
    { fn: 'Illustrer avec précision', en: 'Empirical evidence from [country] bears out this concern.', fr: 'Les données empiriques issues de [pays] corroborent cette inquiétude.' },
    { fn: 'Illustrer avec précision', en: 'The recent backlash against [X] serves as a sobering reminder that...', fr: 'La récente levée de boucliers contre [X] rappelle utilement que...' },
    { fn: 'Illustrer avec précision', en: 'As the landmark [Act/Report] demonstrates, policy can indeed...', fr: 'Comme le démontre le texte/rapport majeur [...], l’action publique peut bel et bien...' },

    { fn: 'Conclure avec brio', en: 'Ultimately, [X] is neither a silver bullet nor an inevitable doom.', fr: 'En fin de compte, [X] n’est ni une panacée ni une fatalité.' },
    { fn: 'Conclure avec brio', en: 'In the final analysis, the decisive challenge is less technical than political.', fr: 'En dernière analyse, le défi décisif est moins technique que politique.' },
    { fn: 'Conclure avec brio', en: 'Whether [X] widens inequalities or strengthens democracy will hinge on the rules crafted today.', fr: 'Que [X] creuse les inégalités ou renforce la démocratie dépendra des règles forgées aujourd’hui.' },
    { fn: 'Conclure avec brio', en: 'Far from calling for paralysis, caution invites us to steer innovation toward the common good.', fr: 'Loin d’appeler à la paralysie, la prudence invite à orienter l’innovation vers le bien commun.' },
    { fn: 'Conclure avec brio', en: 'Looking ahead, the real test for democracies will be reconciling [A] with [B].', fr: 'À l’avenir, le véritable test pour les démocraties sera de concilier [A] et [B].' }
  ],

  concoursGuide: [
    { concours: 'X-ENS', epreuves: 'Synthèse (4h) + Essai / Version-Thème (selon filière)', mots: 'Synthèse 500 mots (±10%) · Essai ~400 mots', piege: 'Manquer d’esprit de nuance ou recopier des segments des textes sources (lifting lourdement sanctionné).' },
    { concours: 'Mines-Ponts', epreuves: 'Version + Thème + Questions / Essai (1h30)', mots: 'Questions ~80–120 mots · Essai 250–300 mots', piege: 'Fautes de grammaire basiques en thème (for/since, article Ø, indénombrables, modal + to) : barème négatif rapide !' },
    { concours: 'Centrale-Supélec', epreuves: 'Synthèse de dossier (4h) sur 3 à 4 documents (dont 1 iconographique)', mots: '500 mots (±10% strict — compter chaque mot !)', piege: 'Oublier d’intégrer le dessin/graphique dans la confrontation, ou donner son avis personnel dans la synthèse (strictement neutre !).' },
    { concours: 'CCINP', epreuves: 'Synthèse + Traduction (Version/Thème) + Essai (3h)', mots: 'Synthèse ~300 mots · Essai ~250 mots', piege: 'Hors-sujet partiel dans l’essai ou manque d’exemples précis tirés du monde anglophone (UK / US / Commonwealth).' }
  ]
};
