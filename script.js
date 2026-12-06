        const startMya = 315, endMya = 0, leftMargin = 40, rightMargin = 980;
        const timelineWidth = rightMargin - leftMargin;
        const timelineY = 90;
        const PIN_HEAD_R = 4;
        const PIN_STEM_H = 10;
        const PIN_HEAD_Y = timelineY - PIN_STEM_H - PIN_HEAD_R;
        const GUIDE_LINE_TOP = timelineY + 8;
        const GUIDE_LINE_BOTTOM = 540;

        const masterBackingData = {
  "sauropsida": {
    "markers": [{"age": 350, "x": 25.0}, {"age": 299, "x": 164.2}, {"age": 252, "x": 292.4}, {"age": 201, "x": 431.6}, {"age": 145, "x": 584.4}, {"age": 66, "x": 799.9}, {"age": 0, "x": 980.0}],
    "periods": [
      {
        "name": "Late Carboniferous",
        "start": 350,
        "end": 299,
        "xOffset": 0
      },
      {
        "name": "Early Permian",
        "start": 299,
        "end": 252,
        "xOffset": 0
      },
      {
        "name": "Triassic",
        "start": 252,
        "end": 201,
        "xOffset": 0
      },
      {
        "name": "Jurassic",
        "start": 201,
        "end": 145,
        "xOffset": 0
      },
      {
        "name": "Cretaceous",
        "start": 145,
        "end": 66,
        "xOffset": 0
      },
      {
        "name": "Paleogene / Neogene",
        "start": 66,
        "end": 0,
        "xOffset": 0
      }
    ],
    "nodes": [
      {
        "id": "root",
        "label": "Early Amniotes",
        "mya": 320,
        "x": null,
        "y": 215,
        "isRoot": true,
        "extinct": true,
        "labelYOffset": -19,
        "labelXOffset": -17,
        "profile": {
          "scientificName": "Hylonomus sp.",
          "commonName": "Early Amniote",
          "taxonomicClassification": "Clade Amniota ",
          "geologicalAge": "320 MYA",
          "habitat": "Terrestrial",
          "diet": "Insectivorous",
          "distinguishingFeatures": "• First vertebrates with amniotic egg \n• Reproduction independent of water",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Early%20Amniotes/Early%20Amniotes.png"
          ],
          "extinctionMya": 312,
          "ancestor": "Unknown"
        }
      },
      {
        "id": "s_sauropsida",
        "label": "Sauropsida",
        "mya": 315,
        "x": null,
        "y": 271,
        "extinct": true,
        "labelYOffset": -11,
        "labelXOffset": -5,
        "profile": {
          "scientificName": "Captorhinus sp.",
          "commonName": "Early Reptile",
          "taxonomicClassification": "Clade - Sauropsida",
          "geologicalAge": "315 MYA",
          "habitat": "Terrestrial.",
          "diet": "Carnivorous",
          "distinguishingFeatures": "• Body covered with scales \n• Compact skull\n• Shelled Eggs laid on Land \n",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Sauropsida/Sauropsida.png"
          ],
          "extinctionMya": 255,
          "ancestor": "Hylonomus sp. (Early Relative)"
        }
      },
      {
        "id": "s_diapsida",
        "label": "Diapsida",
        "mya": 307,
        "x": null,
        "y": 310,
        "extinct": false,
        "labelYOffset": 19,
        "labelXOffset": -20,
        "profile": {
          "scientificName": " Petrolacosaurus sp.",
          "commonName": "Early Diapsid",
          "taxonomicClassification": "Clade: Diapsida ",
          "geologicalAge": "307 MYA",
          "habitat": "Terrestrial.",
          "diet": "Insectivorous ",
          "distinguishingFeatures": "- Two openings (temporal fenestrae) on each side of skull\n- Lightweight skull allowing stronger jaw muscles",
          "status": "living",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Diapsida/Petrolacosaurus.png"
          ],
          "extinctionMya": 303,
          "ancestor": ""
        }
      },
      {
        "id": "s_rhynchocephalia",
        "label": "Rhynchocephalia",
        "mya": 200,
        "x": null,
        "y": 337,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Rhynchocephalia sp. ",
          "commonName": "Tuatara",
          "taxonomicClassification": "Clade Lepidosauromorpha, Order Rhynchocephalia",
          "geologicalAge": "200 MYA",
          "habitat": "Terrestrial,\nBurrowing",
          "diet": "Insectivorous Carnivorous ",
          "distinguishingFeatures": "• Prominent spiny crest along head, neck and back\n• Large, rounded head with beak-like snout\n• Robust lizard-like body with granular scales and olive-green colouration",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Rhyncocephalia/Tuatara.png"
          ],
          "extinctionMya": 0,
          "ancestor": ""
        }
      },
      {
        "id": "s_squamata",
        "label": "Squamata",
        "mya": 240,
        "x": null,
        "y": 230,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Najash sp.",
          "commonName": "Reptiles, Snakes ",
          "taxonomicClassification": "Clade: Squamata",
          "geologicalAge": "240 MYA",
          "habitat": "Terrestrial, Arboreal, Aquatic, Marine",
          "diet": "Carnivorous Insectivorous ",
          "distinguishingFeatures": "- Movable quadrate bone allowing wide jaw opening\n- Body covered in overlapping keratinous scales\n- Largest living reptile order over 11,000 species",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Squamata/Squamata.png"
          ],
          "extinctionMya": 0,
          "ancestor": ""
        }
      },
      {
        "id": "s_archosauromorpha",
        "label": "Thecodonts",
        "mya": 260,
        "x": null,
        "y": 380,
        "extinct": true,
        "labelYOffset": -15,
        "labelXOffset": 26,
        "profile": {
          "scientificName": "Euparkeria sp.",
          "commonName": "Archosaur like reptiles",
          "taxonomicClassification": "Clade: Archosauromorpha",
          "geologicalAge": "260 MYA",
          "habitat": " Terrestrial, Aquatic",
          "diet": "Carnivorous, Herbivorous",
          "distinguishingFeatures": "• Elongated, crocodile-like snout\n• Sharp, recurved teeth\n• Strong limbs and long tail",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Thecodont/Thecodont.png"
          ],
          "extinctionMya": 201,
          "ancestor": "Petrolaceosaurus sp.\n(Distant relative)"
        }
      },
      {
        "id": "s_crocodilia",
        "label": "Crocodylomorpha",
        "mya": 95,
        "x": null,
        "y": 355,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 3,
        "profile": {
          "scientificName": "Hesperosuchus sp.",
          "commonName": "Early Crocodile Relative ",
          "taxonomicClassification": "Clade: Archosauria, Order: Crocodilia",
          "geologicalAge": "95 MYA",
          "habitat": "Terrestrial environments,\nRivers, Streams.",
          "diet": "Carnivorous",
          "distinguishingFeatures": "• Long, narrow snout with sharp teeth.\n• Long hindlimbs and comparatively slender forelimbs.\n• Long, tapering tail that helped balance its body during movement.",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Crocodylia/Hesperosuchus.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Euparkeria sp.\n(Distant relative)"
        }
      },
      {
        "id": "s_dinosauria",
        "label": "Dinosauria",
        "mya": 235,
        "x": null,
        "y": 485,
        "extinct": true,
        "labelYOffset": 16,
        "labelXOffset": -16,
        "profile": {
          "scientificName": "Eoraptor sp.",
          "commonName": "Dawn Thief",
          "taxonomicClassification": " Clade Dinosauria (Non-avian)",
          "geologicalAge": "235 MYA",
          "habitat": "Terrestrial",
          "diet": "Omnivorous",
          "distinguishingFeatures": "• Small, lightly built body with long hindlimbs.\n• Long tail for balancing during locomotion.\n• Heterodont dentition — different types of teeth.",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Dinosauria/Eoraptor.png"
          ],
          "extinctionMya": 66,
          "ancestor": "Proterosuchus sp.(Early/Distant Relative)"
        }
      },
      {
        "id": "sau_spawn_1782192188359",
        "label": "Archeopteryx †",
        "mya": 150,
        "x": null,
        "y": 450,
        "extinct": true,
        "labelYOffset": -11,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Archaeopteryx sp. ",
          "commonName": "Feathered Dinosaur",
          "taxonomicClassification": "Clade Dinosauria ",
          "geologicalAge": "150 MYA",
          "habitat": "Terrestrial, Arboreal",
          "diet": "Omnivorous ",
          "distinguishingFeatures": "• Feathered wings , Sharp teeth\n• Clawed fingers on wings\n• Bipedal Posture\n• Long bony tail ",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Archeopteryx/Archeopteryx.png"
          ],
          "extinctionMya": 148,
          "ancestor": "Eoraptor sp.\n(Early Distant relative)"
        }
      },
      {
        "id": "sau_spawn_1782192285452",
        "label": "Brachiosauria †",
        "mya": 154,
        "x": null,
        "y": 511,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Brachiosaurus sp. † (Fossil based AI Reconstruction)",
          "commonName": " Arm Lizard",
          "taxonomicClassification": "Clade Dinosauria, Family Brachiosauridae",
          "geologicalAge": "154 MYA",
          "habitat": "Terrestrial (Woodlands)",
          "diet": "Herbivorous ",
          "distinguishingFeatures": "• Forelimbs longer than hindlimbs.\n• Extremely long neck.\n• Nostrils positioned on top of skull above eyes\n• Height 39-43 ft",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            
          ],
          "extinctionMya": 145,
          "ancestor": "Eoraptor sp.\n(Early Distant relative)"
        }
      },
      {
        "id": "sau_spawn_1782192410213",
        "label": "Stegosauria †",
        "mya": 155,
        "x": null,
        "y": 420,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Stegosaurus sp.",
          "commonName": "Plated Dinosaur",
          "taxonomicClassification": "Clade Dinosauria",
          "geologicalAge": "155 MYA",
          "habitat": "Terrestrial",
          "diet": "Herbivorous",
          "distinguishingFeatures": "• Double row of bony plates along the back\n• Four tail spikes for defence\n• Tiny brain relative to large body size",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Stegosauria/Stegosaurus.png"
          ],
          "extinctionMya": 145,
          "ancestor": "Eoraptor sp.\n(Early Distant relative)"
        }
      },
      {
        "id": "sau_spawn_1789322951931",
        "label": "Stem Turtles",
        "mya": 210,
        "x": null,
        "y": 265,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Proganochelys sp. ",
          "commonName": "Stem Turtle",
          "taxonomicClassification": "Clade: Testudines",
          "geologicalAge": "210 MYA",
          "habitat": "Terrestrial, \nSemi-Aquatic",
          "diet": "Herbivorous, Omnivorous ",
          "distinguishingFeatures": "• Hard shell with non retractable head.\n• Small teeth, Bony spikes on head.\n• Limbs for walking.",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Testudines/Testudines.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Petrolaceosaurus sp.\n(Early Diapsid Relative)"
        }
      },
      {
        "id": "s_ichthyosauria",
        "label": "Ichthyosauria †",
        "mya": 200,
        "x": null,
        "y": 285,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Ichthyosaurus sp.",
          "commonName": "Ichthyosaurs (fish-like reptiles)",
          "taxonomicClassification": "Clade Diapsida, Order Ichthyosauria",
          "geologicalAge": "200 MYA",
          "habitat": "Marine",
          "diet": "Carnivore (fish, squid-like cephalopods)",
          "distinguishingFeatures": "• Land reptiles that returned to the sea\n• Streamlined, dolphin-like body with paddle limbs and a tail fin\n• Gave birth to live young in water",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Ichthyosauria/Ichthyosaurus.png"
          ],
          "extinctionMya": 100,
          "ancestor": "Exact diapsid ancestor uncertain\n(Dotted link)"
        }
      },
      {
        "id": "sau_spawn_1792165495180",
        "label": "Aves ",
        "mya": 67,
        "x": null,
        "y": 420,
        "extinct": false,
        "labelYOffset": 0,
        "labelXOffset": 5,
        "profile": {
          "scientificName": "Asteriornis maastrichtensis ",
          "commonName": "Wonderchicken",
          "taxonomicClassification": "Class: Aves, Clade: Neornithes",
          "geologicalAge": "67 MYA",
          "habitat": "Nearshore coastal environments",
          "diet": "Omnivorous ",
          "distinguishingFeatures": "• Toothless bird-like beak without teeth.\n• Feathered wings.\n• Long leg (hindlimbs) suited to moving on the ground.",
          "status": "living",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Crown%20Aves/Asteriornis%20maastrichtensis.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Archaeopteryx sp. \n(Distant Ancestor)"
        }
      },
      {
        "id": "sau_spawn_1792165679248",
        "label": "Tyranosauria",
        "mya": 68,
        "x": null,
        "y": 501,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Tyranosaurus rex",
          "commonName": "Tyrrant Lizard ",
          "taxonomicClassification": "Clade: Dinosauria ",
          "geologicalAge": "68 MYA",
          "habitat": "Forests, floodplains.",
          "diet": "Carnivore \n(Apex Predator)",
          "distinguishingFeatures": "• Massive skull with powerful jaws \n• large, serrated teeth.\n• Very small forelimbs.\n• Strong hindlimbs.\n• Long, muscular tail.",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Tyranosauria/Tyranosauria.png"
          ],
          "extinctionMya": 66,
          "ancestor": ""
        }
      }
    ],
    "edges": [
      {
        "parent": "root",
        "child": "s_sauropsida"
      },
      {
        "parent": "s_sauropsida",
        "child": "s_diapsida"
      },
      {
        "parent": "s_diapsida",
        "child": "s_archosauromorpha"
      },
      {
        "parent": "s_archosauromorpha",
        "child": "s_crocodilia",
        "style": "dotted"
      },
      {
        "parent": "s_archosauromorpha",
        "child": "s_dinosauria"
      },
      {
        "parent": "s_dinosauria",
        "child": "sau_spawn_1782192188359"
      },
      {
        "parent": "s_dinosauria",
        "child": "sau_spawn_1782192285452"
      },
      {
        "parent": "s_dinosauria",
        "child": "sau_spawn_1782192410213"
      },
      {
        "parent": "s_diapsida",
        "child": "sau_spawn_1789322951931",
        "style": "dotted"
      },
      {
        "parent": "s_diapsida",
        "child": "s_rhynchocephalia"
      },
      {
        "parent": "s_diapsida",
        "child": "s_squamata"
      },
      {
        "parent": "s_diapsida",
        "child": "s_ichthyosauria",
        "style": "dotted"
      },
      {
        "parent": "sau_spawn_1782192188359",
        "child": "sau_spawn_1792165495180",
        "style": "dotted"
      },
      {
        "parent": "s_dinosauria",
        "child": "sau_spawn_1792165679248",
        "style": "solid"
      }
    ]
  },
  "synapsida": {
    "markers": [{"age": 315, "x": 25.0}, {"age": 299, "x": 73.5}, {"age": 252, "x": 216.0}, {"age": 201, "x": 370.6}, {"age": 145, "x": 540.4}, {"age": 66, "x": 779.9}, {"age": 0, "x": 980.0}],
    "periods": [
      {
        "name": "Late Carboniferous",
        "start": 315,
        "end": 299,
        "xOffset": 0
      },
      {
        "name": "Early Permian",
        "start": 299,
        "end": 252,
        "xOffset": 0
      },
      {
        "name": "Triassic",
        "start": 252,
        "end": 201,
        "xOffset": 0
      },
      {
        "name": "Jurassic",
        "start": 201,
        "end": 145,
        "xOffset": 0
      },
      {
        "name": "Cretaceous",
        "start": 145,
        "end": 66,
        "xOffset": 0
      },
      {
        "name": "Paleogene / Neogene",
        "start": 66,
        "end": 0,
        "xOffset": 0
      }
    ],
    "nodes": [
      {
        "id": "root",
        "label": "Early Amniotes",
        "mya": 315,
        "x": null,
        "y": 215,
        "isRoot": true,
        "extinct": true,
        "labelYOffset": -18,
        "labelXOffset": -22,
        "profile": {
          "scientificName": "Hylonomus sp. ",
          "commonName": "Early Amniotes ",
          "taxonomicClassification": "Clade Amniota",
          "geologicalAge": "315 MYA",
          "habitat": "Terrestrial",
          "diet": "Insectivorous  ",
          "distinguishingFeatures": "• First Amniote with amniotic egg\n• Water Independent reproduction\n• Water proof skin.",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Early%20Amniotes/Early%20Amniotes.png"
          ],
          "extinctionMya": 312,
          "ancestor": ""
        }
      },
      {
        "id": "syn_synapsida",
        "label": "Synapsida",
        "mya": 306,
        "x": null,
        "y": 239,
        "extinct": true,
        "labelYOffset": 20,
        "labelXOffset": -20,
        "profile": {
          "scientificName": "Archaeothyris sp. ",
          "commonName": "Early Synapsid",
          "taxonomicClassification": " Clade Synapsida",
          "geologicalAge": "306 MYA",
          "habitat": "Terrestrial\n",
          "diet": "Carnivorous, Insectivorous",
          "distinguishingFeatures": "• One temporal opening behind each eye (Temporal fenestra).\n• Heterodont teeth indicating early trend towards all modern mammals",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Synapsida/Artheothyrus.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Hylonomus sp.\nEarly Distant relative"
        }
      },
      {
        "id": "syn_pelycosauria",
        "label": "Pelycosaurs †",
        "mya": 280,
        "x": null,
        "y": 197,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Dimetrodon sp.",
          "commonName": "Sail-backed reptiles",
          "taxonomicClassification": "Clade Synapsida, Order Pelycosauria",
          "geologicalAge": "280 MYA",
          "habitat": "Terrestrial",
          "diet": "Carnivorous apex predator",
          "distinguishingFeatures": "• Large dorsal sail supported by elongated neural spines ",
          "status": "extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Pelycosauria/Dimetrodon.png"
          ],
          "extinctionMya": 252,
          "ancestor": "Archaeothyris sp. (Early Synapid relative)"
        }
      },
      {
        "id": "syn_therapsida",
        "label": "Therapsida",
        "mya": 272,
        "x": null,
        "y": 279,
        "extinct": true,
        "labelYOffset": -12,
        "labelXOffset": -6,
        "profile": {
          "scientificName": "Inostrancevia sp. ",
          "commonName": " Beast-faced reptiles",
          "taxonomicClassification": "Clade Synapsida, Order Therapsida",
          "geologicalAge": "272 MYA",
          "habitat": "Terrestrial",
          "diet": "Herbivore, Carnivore",
          "distinguishingFeatures": "• Semi Erect Limb Posture.\n• Enlarged temporal fenestra (stronger jaw muscles).\n• Long Saber like Canines",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Therapsida/Inostrancevia.png"
          ],
          "extinctionMya": 165,
          "ancestor": "Archaeothyris sp. \n(Early Synapsid Relative) "
        }
      },
      {
        "id": "syn_spawn_1789286049942",
        "label": "Mammalia",
        "mya": 190,
        "x": null,
        "y": 303,
        "extinct": true,
        "labelYOffset": 16,
        "labelXOffset": -19,
        "profile": {
          "scientificName": "Mammalia ",
          "commonName": "Shrew like ",
          "taxonomicClassification": "Clade: Mammaliaformes ",
          "geologicalAge": "190 MYA",
          "habitat": "Terrestrial, Aquatic ",
          "diet": "Omnivorous",
          "distinguishingFeatures": "• Three Middle earbones (Maleus, Incus, Stapes)\n",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Mammalia/Mammalia.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Morganucodon sp. (Early Relative)"
        }
      },
      {
        "id": "syn_spawn_1789286260328",
        "label": "Placentalia",
        "mya": 83,
        "x": null,
        "y": 269,
        "extinct": true,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Eomaia sp.",
          "commonName": "Early Placental",
          "taxonomicClassification": "Clade: Placentalia",
          "geologicalAge": "83 MYA",
          "habitat": "Terrestrial",
          "diet": "Insectivorous ",
          "distinguishingFeatures": "• Small Body Size with snout \n• Major diverse group",
          "status": "extant_extinct",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Placentalia/Placentalia.png"
          ],
          "extinctionMya": 0,
          "ancestor": ""
        }
      },
      {
        "id": "syn_spawn_1789288818622",
        "label": "Marsupialia",
        "mya": 80,
        "x": null,
        "y": 335,
        "extinct": false,
        "labelYOffset": 0,
        "labelXOffset": 0,
        "profile": {
          "scientificName": "Didelphis sp.",
          "commonName": "Opossum",
          "taxonomicClassification": "Clade: Marsupalia ",
          "geologicalAge": "80 MYA",
          "habitat": "Terrestrial ",
          "diet": "Omnivorous ",
          "distinguishingFeatures": "• Short Gestation\n• Pouch (Marsupium) which hosts the young.",
          "status": "living",
          "emoji": "🦎",
          "images": [
            "https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/Marsupial/Marsupial.png"
          ],
          "extinctionMya": 0,
          "ancestor": "Shrew like \nEarly Mammal"
        }
      }
    ],
    "edges": [
      {
        "parent": "root",
        "child": "syn_synapsida"
      },
      {
        "parent": "syn_synapsida",
        "child": "syn_pelycosauria",
        "style": "solid"
      },
      {
        "parent": "syn_synapsida",
        "child": "syn_therapsida"
      },
      {
        "parent": "syn_spawn_1789286049942",
        "child": "syn_spawn_1789286260328",
        "style": "solid"
      },
      {
        "parent": "syn_spawn_1789286049942",
        "child": "syn_spawn_1789288818622",
        "style": "solid"
      },
      {
        "parent": "syn_therapsida",
        "child": "syn_spawn_1789286049942",
        "style": "solid"
      }
    ]
  }
};

        let lineagesData = JSON.parse(JSON.stringify(masterBackingData));

        // ── Connection style (per edge): { parent, child, style?: 'solid' | 'dotted' }
        // Missing or unknown values are treated as 'solid', so older saved maps
        // load unchanged. The style is a visual annotation only (e.g. uncertain or
        // broad relationship) — it never implies direct ancestry.
        function getEdgeStyle(edge) {
            return (edge && edge.style === 'dotted') ? 'dotted' : 'solid';
        }

        function setEdgeStyle(parentId, childId, style) {
            const dataset = lineagesData[currentCladeId];
            const edge = dataset.edges.find(e => e.parent === parentId && e.child === childId);
            const next = style === 'dotted' ? 'dotted' : 'solid';
            if (!edge || getEdgeStyle(edge) === next) return;
            pushUndoSnapshot('Link style: ' + parentId + ' -> ' + childId);
            edge.style = next;
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(dataset));
            renderActiveCladeEngine();
        }

        function onEdgeStyleButton(btn) {
            setEdgeStyle(btn.dataset.parent, btn.dataset.child, btn.dataset.style);
        }

        // Selector rows for every connection that ends at this node (normally one: its parent link)
        function edgeStyleControlsHtml(nodeId) {
            const dataset = lineagesData[currentCladeId];
            if (!dataset) return '';
            return dataset.edges.filter(e => e.child === nodeId).map(e => {
                const parent = dataset.nodes.find(n => n.id === e.parent);
                const st = getEdgeStyle(e);
                const attrs = `data-parent="${escHtml(e.parent)}" data-child="${escHtml(e.child)}"`;
                return `<div class="edge-style-row">
                    <span class="edge-style-label">Link from ${escHtml(parent ? parent.label : e.parent)}</span>
                    <span class="edge-style-toggle" role="group" aria-label="Connection style">
                        <button type="button" class="edge-style-opt${st === 'solid' ? ' active' : ''}" aria-pressed="${st === 'solid'}" ${attrs} data-style="solid" onclick="onEdgeStyleButton(this)">— Solid</button>
                        <button type="button" class="edge-style-opt${st === 'dotted' ? ' active' : ''}" aria-pressed="${st === 'dotted'}" ${attrs} data-style="dotted" onclick="onEdgeStyleButton(this)">··· Dotted</button>
                    </span>
                </div>`;
            }).join('');
        }

        // Keep every open selector (dev panel, spawn fine-tune) in step with the data,
        // including after undo/redo or APPLY CHANGES.
        function refreshEdgeStyleHosts() {
            document.querySelectorAll('.edge-style-host').forEach(host => {
                host.innerHTML = host.dataset.node ? edgeStyleControlsHtml(host.dataset.node) : '';
            });
            const dataset = lineagesData[currentCladeId];
            const legendItem = document.getElementById('tsl-dotted-link-item');
            if (legendItem) legendItem.hidden = !(dataset && dataset.edges.some(e => getEdgeStyle(e) === 'dotted'));
        }
        let currentCladeId = "sauropsida";
        let localSelectedNodeId = null;
        let isEvolutionTrackActive = false;
        let allocatedProfileTabs = new Set();

        // Oldest age shown on the active clade's timeline (its first marker), e.g. 350 Mya
        function timelineMaxMya() {
            const d = (typeof lineagesData !== 'undefined' && lineagesData[currentCladeId]) || null;
            const ages = d && Array.isArray(d.markers) ? d.markers.map(m => +m.age).filter(n => !isNaN(n)) : [];
            return ages.length ? Math.max(startMya, ...ages) : startMya;
        }

        // On wide screens the timeline is spread out horizontally so the frame fills the
        // width. Saved positions (pins, nodes) stay in base units; only drawing is stretched.
        let X_STRETCH = 1;
        const XS_ORIGIN = 25;
        function sxX(x) { return XS_ORIGIN + (x - XS_ORIGIN) * X_STRETCH; }   // base → drawn
        function uxX(x) { return XS_ORIGIN + (x - XS_ORIGIN) / X_STRETCH; }   // drawn → base

        function getBaseX(mya) {
            return leftMargin + ((startMya - mya) / (startMya - endMya)) * timelineWidth;
        }
        function getXCoordinate(mya) { return sxX(getBaseX(mya)); }

        function resolveNodeXCoordinate(node, activeDataset) { return sxX(resolveNodeXBase(node, activeDataset)); }

        function resolveNodeXBase(node, activeDataset) {
            const isLockEnabled = document.getElementById("lock-geological-scale").checked;
            const connectPinsOn = document.getElementById("connect-pins").checked;

            if (activeDataset.markers) {
                // Exact marker match when lock is enabled
                if (isLockEnabled) {
                    const exact = activeDataset.markers.find(m => m.age === node.mya);
                    if (exact && exact.x !== undefined && exact.x !== null) return exact.x;
                }

                // Interpolate between nearest markers when Connect Pins is ON
                if (connectPinsOn) {
                    const sorted = [...activeDataset.markers].sort((a, b) => b.age - a.age);
                    for (let i = 0; i < sorted.length - 1; i++) {
                        if (sorted[i].age >= node.mya && sorted[i+1].age <= node.mya) {
                            const t = (sorted[i].age - node.mya) / (sorted[i].age - sorted[i+1].age);
                            return sorted[i].x + t * (sorted[i+1].x - sorted[i].x);
                        }
                    }
                }
            }

            return (node.x !== undefined && node.x !== null) ? node.x : getBaseX(node.mya);
        }

        document.addEventListener("DOMContentLoaded", () => { renderActiveCladeEngine(); initAutosave(); });

        // ── AUTOSAVE (this browser only) ──
        // Keeps a copy of the on-screen tree every few seconds so closing or
        // refreshing the page never loses work. On the next open, if that copy
        // differs from the data built into this file, the user chooses to
        // restore or discard it — nothing is overwritten silently.
        // Storage can be unavailable (private mode, in-app previews): every
        // access is wrapped so the page works the same without it.
        const AUTOSAVE_KEY = 'amniotix-nexus:autosave:v1';
        let autosaveActive = false, autosaveLast = '';

        function readAutosave() {
            try {
                const raw = localStorage.getItem(AUTOSAVE_KEY);
                if (!raw) return null;
                const d = JSON.parse(raw);
                const ok = d && d.data && typeof d.data === 'object' && Object.values(d.data).length > 0 &&
                    Object.values(d.data).every(c => c && Array.isArray(c.nodes) && Array.isArray(c.edges) && Array.isArray(c.markers) && Array.isArray(c.periods));
                return ok ? d : null;
            } catch (_) { return null; }
        }

        function writeAutosave(force) {
            if (!autosaveActive) return;
            let json;
            try { json = JSON.stringify(lineagesData); } catch (_) { return; }
            if (!force && json === autosaveLast) return;
            try {
                localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ savedAt: new Date().toISOString(), data: lineagesData }));
                autosaveLast = json;
            } catch (_) { /* storage full or blocked — keep working without it */ }
        }

        function startAutosave() {
            if (autosaveActive) return;
            autosaveActive = true;
            writeAutosave(true);
            setInterval(() => writeAutosave(false), 3000);
            window.addEventListener('pagehide', () => writeAutosave(true));
            document.addEventListener('visibilitychange', () => { if (document.hidden) writeAutosave(true); });
        }

        // Pasted "styled" letters (math-italic Unicode) render in a system
        // math font, not IBM Plex. Turn them back into plain letters; the app adds the italics.
        const STYLED_LETTERS = /[\u{1D400}-\u{1D7FF}]/u;
        function plainLetters(v) {
            if (typeof v === 'string') return STYLED_LETTERS.test(v) ? v.normalize('NFKC') : v;
            if (Array.isArray(v)) return v.map(plainLetters);
            if (v && typeof v === 'object') { for (const k of Object.keys(v)) v[k] = plainLetters(v[k]); }
            return v;
        }
        function repairDatasetImages(data) {
            plainLetters(data);
            Object.values(data || {}).forEach(c => (c.nodes || []).forEach(n => {
                if (n.profile && Array.isArray(n.profile.images)) n.profile.images = n.profile.images.map(u => typeof u === 'string' ? repairImageUrl(u.trim()) : u);
            }));
            return data;
        }

        function initAutosave() {
            const draft = readAutosave();
            if (draft) repairDatasetImages(draft.data);
            if (!draft || JSON.stringify(draft.data) === JSON.stringify(masterBackingData)) { startAutosave(); return; }
            let when = '';
            try { when = new Date(draft.savedAt).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (_) {}
            // Say exactly how the saved work differs from this file, so the choice is easy
            const added = new Set(), removed = new Set(); let edited = 0, other = false;
            new Set([...Object.keys(draft.data), ...Object.keys(masterBackingData)]).forEach(c => {
                const dc = draft.data[c], fc = masterBackingData[c];
                const dn = dc ? dc.nodes : [], fn = fc ? fc.nodes : [];
                const fm = new Map(fn.map(n => [n.id, n])), dm = new Map(dn.map(n => [n.id, n]));
                dn.forEach(n => { if (!fm.has(n.id)) added.add(n.label); else if (JSON.stringify(n) !== JSON.stringify(fm.get(n.id))) edited++; });
                fn.forEach(n => { if (!dm.has(n.id)) removed.add(n.label); });
                if (dc && fc && ['edges', 'markers', 'periods'].some(k => JSON.stringify(dc[k]) !== JSON.stringify(fc[k]))) other = true;
            });
            const names = set => { const a = [...set]; return a.slice(0, 4).map(escHtml).join(', ') + (a.length > 4 ? ', …' : ''); };
            const diffs = [];
            if (added.size) diffs.push(`<b>${added.size} added</b> (${names(added)})`);
            if (removed.size) diffs.push(`<b>${removed.size} removed</b> (${names(removed)})`);
            if (edited) diffs.push(`<b>${edited} edited</b>`);
            if (!diffs.length && other) diffs.push('links or timeline changed');
            const bar = document.createElement('div');
            bar.id = 'autosave-restore-bar';
            bar.setAttribute('role', 'alertdialog');
            bar.innerHTML = `<span>Unsaved work found on this device${when ? ' (' + escHtml(when) + ')' : ''}. Compared with this file: ${diffs.join(', ') || 'small changes'}.
                <small class="asr-help"><b>Restore</b> loads that work · <b>Discard</b> keeps this file as it is. Please choose before editing — new edits are saved only after you choose.</small></span>
                <span class="asr-btns"><button type="button" id="asr-restore">Restore</button><button type="button" id="asr-discard">Discard</button></span>`;
            document.body.appendChild(bar);
            document.getElementById('asr-restore').onclick = () => {
                Object.keys(draft.data).forEach(k => {
                    lineagesData[k] = JSON.parse(JSON.stringify(draft.data[k]));
                    masterBackingData[k] = JSON.parse(JSON.stringify(draft.data[k]));
                });
                undoStack = []; redoStack = []; updateUndoRedoUI();
                invalidateLineageColorCache();
                localSelectedNodeId = null;
                renderActiveCladeEngine();
                bar.remove(); startAutosave();
            };
            document.getElementById('asr-discard').onclick = () => {
                if (!confirm('Discard the unsaved work stored on this device? This cannot be undone.')) return;
                try { localStorage.removeItem(AUTOSAVE_KEY); } catch (_) {}
                bar.remove(); startAutosave();
            };
        }

        function handleScaleLockToggle() {
            const cb = document.getElementById("lock-geological-scale");
            const fb = document.getElementById("sync-feedback-text");
            fb.textContent = cb.checked ? "Geological Scale Locked" : "Geological Scale Unlocked";
            fb.style.color = cb.checked ? "#10b981" : "#f59e0b";
            renderActiveCladeEngine();
        }

        function handleConnectPinsToggle() { renderActiveCladeEngine(); }

        function applyMatrixChanges() {
            const textarea = document.getElementById("state-debugger");
            try {
                const parsed = JSON.parse(textarea.value);
                if (!parsed.nodes || !parsed.edges || !parsed.markers || !parsed.periods) throw new Error("Missing arrays");
                if (!confirm("Apply JSON changes? This will overwrite the current master state. Undo (Ctrl+Z) is available if needed.")) return;
                pushUndoSnapshot('Apply JSON');
                invalidateLineageColorCache();
                lineagesData[currentCladeId] = plainLetters(parsed);
                // Auto-persist into masterBackingData so RESET restores to this state
                masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(parsed));
                renderActiveCladeEngine();
                if (localSelectedNodeId) {
                    const n = parsed.nodes.find(n => n.id === localSelectedNodeId);
                    if (n) selectTaxonNode(n);
                }
            } catch(e) { alert("Invalid JSON structure"); }
        }

        function resetMatrixChanges() {
            pushUndoSnapshot('Reset');
            invalidateLineageColorCache();
            lineagesData[currentCladeId] = JSON.parse(JSON.stringify(masterBackingData[currentCladeId]));
            renderActiveCladeEngine();
            if (localSelectedNodeId) {
                const n = lineagesData[currentCladeId].nodes.find(n => n.id === localSelectedNodeId);
                if (n) selectTaxonNode(n);
            }
        }

        function refreshEditorTextArea() {
            document.getElementById("state-debugger").value = JSON.stringify(lineagesData[currentCladeId], null, 2);
        }

        function allocateProfileTab() {
            if (!localSelectedNodeId) return;
            const dataset = lineagesData[currentCladeId];
            const targetNode = dataset.nodes.find(n => n.id === localSelectedNodeId);
            if (!targetNode) return;
            const uid = `profile-tab-${targetNode.id}`;
            if (!allocatedProfileTabs.has(targetNode.id)) {
                allocatedProfileTabs.add(targetNode.id);
                const tabContainer = document.getElementById("workspace-tabs");
                const btn = document.createElement("button");
                btn.id = uid; btn.className = "tab-btn profile-tab-item";
                btn.innerHTML = `<span></span><span class="tab-close-icon" onclick="destroyProfileTab(event,'${targetNode.id}')">&times;</span>`;
                btn.querySelector('span').textContent = targetNode.label;
                btn.addEventListener("click", (e) => {
                    if (e.target.classList.contains("tab-close-icon")) return;
                    activateProfileViewContext(targetNode.id, targetNode.label);
                });
                tabContainer.appendChild(btn);
            }
            activateProfileViewContext(targetNode.id, targetNode.label);
        }

        function activateProfileViewContext(nodeId, nodeLabel) {
            closeNodePeek(false);
            commitPendingImageUrl();
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            const t = document.getElementById(`profile-tab-${nodeId}`);
            if (t) t.classList.add("active");
            document.getElementById("cladogram-view-wrapper").style.display = "none";
            const pw = document.getElementById("profile-view-wrapper");
            pw.style.display = "flex";
            pw.style.flexDirection = "column";
            document.getElementById("stat-active-clade").textContent = nodeLabel + " Profile";
            // Set activeProfileNodeId eagerly so isProfileViewActive() returns true immediately
            activeProfileNodeId = nodeId;
            activeProfileClade = currentCladeId;
            // Remove zoom-pan-active so touch-action:none doesn't bleed into the profile card
            const container = document.querySelector('.canvas-container');
            if (container) container.classList.remove('zoom-pan-active');
            // Hide zoom/pan controls — isProfileViewActive() is now reliable
            applyControlsRowVisibility();
            // Render the profile card (will overwrite activeProfileNodeId/Clade with same values)
            renderProfileCard(nodeId, currentCladeId);
        }

        function destroyProfileTab(event, nodeId) {
            event.stopPropagation();
            const t = document.getElementById(`profile-tab-${nodeId}`);
            const wasActive = t.classList.contains("active");
            t.remove(); allocatedProfileTabs.delete(nodeId);
            if (wasActive) {
                profileEditMode = false;
                switchLineageTab(currentCladeId);
            }
        }

        function toggleEvolutionTrack() {
            const btn = document.getElementById("evolution-track-btn");
            isEvolutionTrackActive = !isEvolutionTrackActive;
            btn.classList.toggle("active", isEvolutionTrackActive);
            renderActiveCladeEngine();
        }

        let gearHoldTimer = null;
        let gearProgressAnim = null;
        // ── Light / dark theme (dark is the default; the choice is remembered on this device) ──
        function applyTheme(theme) {
            const light = theme === 'light';
            if (light) document.documentElement.setAttribute('data-theme', 'light');
            else document.documentElement.removeAttribute('data-theme');
            const cs = document.querySelector('meta[name="color-scheme"]'); if (cs) cs.setAttribute('content', light ? 'light' : 'dark');
            const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', light ? '#edeef1' : '#0f111a');
            const btn = document.getElementById('theme-toggle-btn');
            if (btn) { const t = light ? 'Switch to dark mode' : 'Switch to light mode'; btn.title = t; btn.setAttribute('aria-label', t); }
        }
        function toggleTheme() {
            const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next);
            try { localStorage.setItem('amniotix-nexus:theme', next); } catch (e) {}
        }
        applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

        let isDevModeActive = false;

        function startGearHold(e) {
            if (e.button > 0) return;            // only the main button / a finger / a pen tip
            e.preventDefault();
            // If already active, single click turns it off
            if (isDevModeActive) { disableDevMode(); return; }
            // Keep receiving this press even if the pointer drifts slightly off the button
            try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}

            const circle = document.querySelector(".dev-gear-progress circle");
            const circumference = 2 * Math.PI * 15.5; // r=15.5
            circle.style.strokeDasharray = circumference;
            circle.style.strokeDashoffset = circumference;

            const duration = 2000;
            const startTime = performance.now();

            function animateProgress(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                circle.style.strokeDashoffset = circumference * (1 - progress);
                if (progress < 1) {
                    gearProgressAnim = requestAnimationFrame(animateProgress);
                }
            }
            gearProgressAnim = requestAnimationFrame(animateProgress);

            gearHoldTimer = setTimeout(() => {
                gearHoldTimer = null;
                cancelAnimationFrame(gearProgressAnim);
                circle.style.strokeDashoffset = circumference;
                showDevModal();
            }, duration);
        }

        // Released before the 2 seconds were up: explain instead of doing nothing
        function endGearHold(e) {
            const stillCounting = gearHoldTimer !== null;
            cancelGearHold();
            if (stillCounting && !isDevModeActive) showGearHint('Hold the ⚙ gear for 2 seconds to turn on Dev Mode');
        }

        let gearHintTimer = null;
        function showGearHint(msg) {
            let hint = document.getElementById('gear-hint');
            if (!hint) {
                hint = document.createElement('div');
                hint.id = 'gear-hint'; hint.className = 'gear-hint'; hint.setAttribute('role', 'status');
                document.body.appendChild(hint);
            }
            hint.textContent = msg;
            const g = document.getElementById('dev-gear-btn').getBoundingClientRect();
            hint.style.top = Math.round(g.bottom + 8) + 'px';
            hint.style.left = '0px';
            const w = hint.offsetWidth;
            hint.style.left = Math.round(Math.max(8, Math.min(window.innerWidth - w - 8, g.left + g.width / 2 - w / 2))) + 'px';
            hint.classList.add('visible');
            clearTimeout(gearHintTimer);
            gearHintTimer = setTimeout(() => hint.classList.remove('visible'), 2800);
        }

        function cancelGearHold() {
            if (gearHoldTimer) { clearTimeout(gearHoldTimer); gearHoldTimer = null; }
            if (gearProgressAnim) { cancelAnimationFrame(gearProgressAnim); gearProgressAnim = null; }
            const circle = document.querySelector(".dev-gear-progress circle");
            const circumference = 2 * Math.PI * 15.5;
            circle.style.strokeDashoffset = circumference;
        }

        function showDevModal() {
            document.getElementById("dev-modal-overlay").classList.add("visible");
        }

        function closeDevModal() {
            document.getElementById("dev-modal-overlay").classList.remove("visible");
        }

        function enableDevMode() {
            closeDevModal();
            if (isSpawnModeActive) toggleSpawnMode(); // mutually exclusive with Spawn Mode
            isDevModeActive = true;
            const btn = document.getElementById("dev-gear-btn");
            btn.classList.add("dev-active");
            btn.title = "DEV ON";
            document.getElementById("developer-panel").classList.remove("collapsed");
            const hint = document.getElementById('gear-hint'); if (hint) hint.classList.remove('visible');
            if (window.matchMedia('(max-width: 768px)').matches) {
                setTimeout(() => document.getElementById("developer-panel").scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
            }
            // Reveal the EDIT button immediately if a profile card is open
            if (activeProfileNodeId) renderProfileCard(activeProfileNodeId, activeProfileClade);
            renderActiveCladeEngine();
            showUndoStatus('⚙ Dev Mode ON');
        }

        function disableDevMode() {
            isDevModeActive = false;
            profileEditMode = false; // can't stay in an edit state that's no longer reachable
            const btn = document.getElementById("dev-gear-btn");
            btn.classList.remove("dev-active");
            btn.title = "DEV OFF";
            document.getElementById("developer-panel").classList.add("collapsed");
            // Hide the EDIT button and drop back to read-only if a profile card is open
            if (activeProfileNodeId) renderProfileCard(activeProfileNodeId, activeProfileClade);
            renderActiveCladeEngine();
            showUndoStatus('⚙ Dev Mode OFF');
        }

        function switchLineageTab(targetClade) {
            if (targetClade !== currentCladeId) closeNodePeek(false);
            closeProfileInfoPopover();
            commitPendingImageUrl();    // keep a typed-but-not-SET picture link when leaving a card this way
            // Returning to the SAME clade (e.g. from a profile card) keeps the selected node, so the
            // dev panel's Y / label X / label Y sliders stay open; only a real clade switch clears it.
            const sameClade = targetClade === currentCladeId;
            currentCladeId = targetClade;
            if (!sameClade) localSelectedNodeId = null;
            // Clear profile state so isProfileViewActive() doesn't return stale true
            profileEditMode = false;
            activeProfileNodeId = null;
            activeProfileClade = null;
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            const t = document.getElementById(`tab-clade-${targetClade}`);
            if (t) t.classList.add("active");
            document.getElementById("profile-view-wrapper").style.display = "none";
            document.getElementById("cladogram-view-wrapper").style.display = "block";
            // Restore zoom-pan-active if pan/zoom is currently unlocked
            const container = document.querySelector('.canvas-container');
            if (container && !isPanZoomLocked) container.classList.add('zoom-pan-active');
            // Back on the cladogram canvas — zoom/pan controls are relevant again (if not toggled off)
            applyControlsRowVisibility();
            document.getElementById("stat-active-clade").textContent = targetClade;
            const keep = sameClade && localSelectedNodeId
                ? (lineagesData[targetClade].nodes.find(n => n.id === localSelectedNodeId) || null) : null;
            if (keep) { selectTaxonNode(keep); return; }       // redraws and rebuilds the sliders
            localSelectedNodeId = null;
            document.getElementById("node-meta-view").innerHTML = `<div class="instructions">Click any active node vector inside the cladogram canvas to balance structural coordinates.</div>`;
            renderActiveCladeEngine();
        }

        function calculateAncestralMap(selectedId, activeDataset) {
            const ancestorNodes = new Set(), ancestorEdges = new Set();
            if (!selectedId) return { ancestorNodes, ancestorEdges };
            let cur = selectedId;
            ancestorNodes.add(cur);
            while (cur !== "root") {
                const edge = activeDataset.edges.find(e => e.child === cur);
                if (!edge) break;
                ancestorEdges.add(`${edge.parent}->${edge.child}`);
                cur = edge.parent;
                ancestorNodes.add(cur);
            }
            return { ancestorNodes, ancestorEdges };
        }

        // The drawing area was a fixed 1160 units wide, but the timeline stops at 980, leaving an
        // empty strip on the right. Fit the canvas to what is actually drawn (timeline, nodes,
        // labels) plus a small margin; the frame's shape follows, so the tree gets bigger.
        // Computer screens: the frame takes the full width and the height left under the
        // header and above the controls and legend. Phones keep the drawing's own shape.
        function treeFrameSpace() {
            const wrap = document.getElementById('cladogram-view-wrapper');
            if (!wrap || window.innerWidth <= 768 || wrap.style.display === 'none') return null;
            const box = wrap.parentElement;
            const cs = getComputedStyle(box);
            let avail = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            [...box.children].forEach(el => {
                if (el === wrap || el.offsetParent === null) return;
                const st = getComputedStyle(el);
                if (st.position === 'absolute' || st.position === 'fixed') return;
                avail -= el.getBoundingClientRect().height + parseFloat(st.marginTop) + parseFloat(st.marginBottom);
            });
            const innerW = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
            return { innerW: Math.min(innerW, 2400), avail: Math.max(260, avail - 2) };
        }
        function sizeTreeFrame() {
            const wrap = document.getElementById('cladogram-view-wrapper');
            if (!wrap) return;
            const sp = treeFrameSpace();
            if (!sp) { wrap.style.removeProperty('max-width'); return; }
            const ratio = parseFloat(wrap.style.getPropertyValue('--tree-ratio')) || 2;
            wrap.style.maxWidth = Math.floor(Math.min(sp.innerW, sp.avail * ratio)) + 'px';
        }
        let _refitting = false;
        window.addEventListener('resize', () => {
            clearTimeout(sizeTreeFrame._t);
            sizeTreeFrame._t = setTimeout(() => { try { renderActiveCladeEngine(); } catch (_) { sizeTreeFrame(); } }, 120);
        });

        function fitCanvasWidth() {
            const svg = document.getElementById('cladogram-canvas');
            if (!svg || !svg.getBoundingClientRect().width) return;      // hidden (profile view open)
            const H = 580, MIN_W = 900, MAX_W = 1160, PAD = 28;
            let right = 0;
            ['pins-group', 'edges-group', 'nodes-group', 'labels-group'].forEach(id => {
                const g = document.getElementById(id); if (!g) return;
                try { const b = g.getBBox(); if (b.width || b.height) right = Math.max(right, b.x + b.width); } catch (_) {}
            });
            if (!right) return;
            let W = Math.round(Math.min(MAX_W, Math.max(MIN_W, right + PAD)));
            const sp = treeFrameSpace();
            if (sp) {
                // fill the frame: viewBox matches the available shape, timeline spread to fit
                const targetW = Math.round(H * sp.innerW / sp.avail);
                const ds = lineagesData[currentCladeId];
                const baseNow = Math.max(...ds.markers.map(m => m.x != null ? m.x : getBaseX(m.age)));
                const overhang = Math.max(0, right - sxX(baseNow));       // names and badges past "Today"
                const k = Math.max(1, Math.min(2.4, (targetW - PAD - overhang - XS_ORIGIN) / (baseNow - XS_ORIGIN)));
                if (Math.abs(k - X_STRETCH) > 0.01 && !_refitting) {
                    X_STRETCH = k; _refitting = true;
                    try { renderActiveCladeEngine(); } finally { _refitting = false; }
                    return;
                }
                W = Math.max(targetW, Math.round(right + PAD));
            } else if (X_STRETCH !== 1 && !_refitting) {
                X_STRETCH = 1; _refitting = true;
                try { renderActiveCladeEngine(); } finally { _refitting = false; }
                return;
            }
            svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
            const wrap = svg.closest('.svg-viewport-wrapper');
            if (wrap) wrap.style.setProperty('--tree-ratio', (W / H).toFixed(4));
            sizeTreeFrame();
            const edge = W - 12;
            document.querySelectorAll('#grid-group line').forEach(l => l.setAttribute('x2', W));
            document.querySelectorAll('#period-bands-group .period-band[data-youngest]').forEach(r =>
                r.setAttribute('width', Math.max(0, edge - (+r.getAttribute('x')))));
            document.querySelectorAll('#periods-container .period-label[data-youngest]').forEach(l => {
                const sx = +l.dataset.sx, ex = Math.max(+l.dataset.ex, edge);
                l.setAttribute('x', sx + (ex - sx) / 2 + (+l.dataset.xoff || 0));
            });
        }

        function renderActiveCladeEngine() {
            const gridGroup = document.getElementById("grid-group");
            const pinGuidesGroup = document.getElementById("pin-guides-group");
            const pinsGroup = document.getElementById("pins-group");
            const ticksContainer = document.getElementById("ticks-container");
            const periodsContainer = document.getElementById("periods-container");
            const edgesGroup = document.getElementById("edges-group");
            const nodesGroup = document.getElementById("nodes-group");
            const labelsGroup = document.getElementById("labels-group");

            ticksContainer.innerHTML = "";
            periodsContainer.innerHTML = "";
            const periodBands = document.getElementById("period-bands-group");
            if (periodBands) periodBands.innerHTML = "";
            pinGuidesGroup.innerHTML = "";
            pinsGroup.innerHTML = "";
            edgesGroup.innerHTML = "";
            nodesGroup.innerHTML = "";
            labelsGroup.innerHTML = "";

            while (gridGroup.children.length > 3) gridGroup.removeChild(gridGroup.lastChild);

            const activeDataset = lineagesData[currentCladeId];
            const connectPinsOn = document.getElementById("connect-pins").checked;
            const ns = "http://www.w3.org/2000/svg";

            // Resolve any age to X using actual marker positions when Connect Pins is ON
            const resolveAgeX = (age) => {
                if (connectPinsOn && activeDataset.markers) {
                    const exact = activeDataset.markers.find(m => m.age === age);
                    if (exact) return sxX(exact.x);
                    const sorted = [...activeDataset.markers].sort((a, b) => b.age - a.age);
                    for (let i = 0; i < sorted.length - 1; i++) {
                        if (sorted[i].age >= age && sorted[i+1].age <= age) {
                            const t = (sorted[i].age - age) / (sorted[i].age - sorted[i+1].age);
                            return sxX(sorted[i].x + t * (sorted[i+1].x - sorted[i].x));
                        }
                    }
                }
                return getXCoordinate(age);
            };

            // Update timeline bar to span first-to-last marker actual x values
            if (activeDataset.markers && activeDataset.markers.length >= 2) {
                const mSorted = [...activeDataset.markers].sort((a, b) => b.age - a.age);
                const bar = document.getElementById("timeline-bar");
                bar.setAttribute("x1", connectPinsOn ? sxX(mSorted[0].x) : getXCoordinate(mSorted[0].age));
                bar.setAttribute("x2", connectPinsOn ? sxX(mSorted[mSorted.length-1].x) : getXCoordinate(mSorted[mSorted.length-1].age));
            }

            // Geological time scale: era + period ribbons, ticks, pins (draggable in Dev Mode)
            renderTimeScale(activeDataset, resolveAgeX, { pinsGroup, pinGuidesGroup, ticksContainer, periodsContainer, periodBands, connectPinsOn });

            const isTrackingEffective = isEvolutionTrackActive && localSelectedNodeId !== null;
            const { ancestorNodes, ancestorEdges } = calculateAncestralMap(localSelectedNodeId, activeDataset);

            const lineageMap = computeLineageColorMap(activeDataset);
            const lineageColorOn = document.getElementById('lineage-color-toggle')
                ? document.getElementById('lineage-color-toggle').checked : true;
            const isolatedBranch = window._isolatedLineageBranch || null;

            activeDataset.edges.forEach(edge => {
                const pNode = activeDataset.nodes.find(n => n.id === edge.parent);
                const cNode = activeDataset.nodes.find(n => n.id === edge.child);
                if (pNode && cNode) {
                    const pX = resolveNodeXCoordinate(pNode, activeDataset);
                    const cX = resolveNodeXCoordinate(cNode, activeDataset);
                    const path = document.createElementNS(ns, "path");
                    path.setAttribute("d", `M ${pX} ${pNode.y} L ${cX} ${pNode.y} L ${cX} ${cNode.y}`);
                    const edgeKey = `${edge.parent}->${edge.child}`;
                    let cls = "edge-path active-lineage";
                    if (getEdgeStyle(edge) === 'dotted') cls += " edge-dotted";
                    if (isTrackingEffective) cls += ancestorEdges.has(edgeKey) ? " highlighted-track" : " faded-element";

                    const branchId = lineageMap.edgeBranch[edgeKey];
                    if (lineageColorOn && branchId && !isTrackingEffective) {
                        cls += " lineage-tinted";
                        path.style.setProperty('--lineage-color', lineageMap.colors[branchId]);
                        if (isolatedBranch && branchId !== isolatedBranch) cls += " faded-element";
                    }
                    path.setAttribute("class", cls);
                    edgesGroup.appendChild(path);
                }
            });

            activeDataset.nodes.forEach(node => {
                // Authoritative extinction source: the profile card's status field
                // (not the legacy node.extinct flag, which can drift out of sync).
                // Works identically for both Sauropsida and Synapsida since it
                // reads from each node's own profile.
                // Three-state Taxon Status: 'living' | 'extinct' | 'extant_extinct'
                const profileStatus = (node.profile && node.profile.status) ? node.profile.status : '';
                const profileIsExtinct = (profileStatus === 'extinct' || profileStatus === 'extant_extinct');
                const profileHasExtant = (profileStatus === 'living' || profileStatus === 'extant_extinct');

                const cx = resolveNodeXCoordinate(node, activeDataset);
                const circle = document.createElementNS(ns, "circle");
                circle.setAttribute("cx", cx); circle.setAttribute("cy", node.y);
                circle.setAttribute("r", node.isRoot ? "7" : "5.5");
                let cls = "cladogram-node";
                if (node.isRoot) cls += " root-node";
                if (profileIsExtinct) cls += " extinct-node";
                if (localSelectedNodeId === node.id) cls += " selected";
                if (isTrackingEffective && !ancestorNodes.has(node.id)) cls += " faded-element";

                const nodeBranchId = lineageMap.nodeBranch[node.id];
                if (lineageColorOn && nodeBranchId && !node.isRoot && !isTrackingEffective && localSelectedNodeId !== node.id) {
                    cls += " lineage-tinted";
                    circle.style.setProperty('--lineage-color', lineageMap.colors[nodeBranchId]);
                    if (isolatedBranch && nodeBranchId !== isolatedBranch) cls += " faded-element";
                }
                circle.setAttribute("class", cls);
                // Spawn Mode intercepts first; then Dev Mode drag; then normal select
                // (normal select also zooms to the node and slides in its profile card).
                const onNodeMouseDown = (e) => {
                    if (e.button !== undefined && e.button !== 0) return;
                    if (isSpawnModeActive) {
                        e.stopPropagation(); e.preventDefault();
                        handleSpawnNodeClick(node);
                        return;
                    }
                    if (!isDevModeActive) { e.stopPropagation(); selectTaxonNode(node); openNodePeek(node); return; }
                    e.stopPropagation(); e.preventDefault();
                    startNodeDrag(e, node, circle);
                };
                const onNodeTouchStart = (e) => {
                    if (isSpawnModeActive) {
                        e.stopPropagation(); e.preventDefault();
                        handleSpawnNodeClick(node);
                        return;
                    }
                    if (!isDevModeActive) return;   // the tap arrives as a click/mousedown
                    e.stopPropagation(); e.preventDefault();
                    startNodeDrag(e.touches[0], node, circle);
                };
                circle.addEventListener("mousedown", onNodeMouseDown);
                circle.addEventListener("touchstart", onNodeTouchStart, { passive: false });
                // Invisible, larger tap target so small nodes are easy to hit on phones.
                const hit = document.createElementNS(ns, "circle");
                hit.setAttribute("cx", cx); hit.setAttribute("cy", node.y);
                hit.setAttribute("r", "16");
                hit.setAttribute("class", "node-hit");
                hit.addEventListener("mousedown", onNodeMouseDown);
                hit.addEventListener("touchstart", onNodeTouchStart, { passive: false });
                nodesGroup.appendChild(circle);
                // all tap targets sit beneath every visible node, so a neighbour's
                // larger tap area can never cover (or steal a drag from) another node
                nodesGroup.insertBefore(hit, nodesGroup.firstChild);

                const text = document.createElementNS(ns, "text");
                text.setAttribute("x", cx + 12 + (node.labelXOffset || 0));
                text.setAttribute("y", node.y + 4 + (node.labelYOffset || 0));
                let lcls = `taxon-node-label${profileIsExtinct ? ' extinct' : ''}`;
                if (isTrackingEffective && !ancestorNodes.has(node.id)) lcls += " faded-element";
                if (lineageColorOn && nodeBranchId && !node.isRoot && !isTrackingEffective) {
                    lcls += " lineage-tinted";
                    text.style.setProperty('--lineage-color', lineageMap.colors[nodeBranchId]);
                    if (isolatedBranch && nodeBranchId !== isolatedBranch) lcls += " faded-element";
                }
                text.setAttribute("class", lcls);
                // Tapping a label opens the same node (not while editing / spawning).
                text.addEventListener("mousedown", (e) => {
                    if (e.button !== 0 || isSpawnModeActive || isDevModeActive) return;
                    e.stopPropagation(); selectTaxonNode(node); openNodePeek(node);
                });
                // Strip any pre-existing trailing dagger(s) from the stored label,
                // then append exactly one iff the profile status is extinct.
                // node.label itself is never mutated — this is display-only.
                const plainLabel = String(node.label || '')
                    .replace(/\s*\u2020+\s*$/u, '')
                    .trim();
                text.textContent = profileIsExtinct
                    ? `${plainLabel}\u2020`
                    : plainLabel;
                // Extant indicator: small green dot, rendered beside the dagger
                // when the status is 'extant_extinct', on its own when 'living'.
                if (profileHasExtant) {
                    const extantDot = document.createElementNS(ns, "tspan");
                    extantDot.setAttribute("class", "taxon-extant-dot");
                    extantDot.textContent = " \u2022";
                    text.appendChild(extantDot);
                }
                labelsGroup.appendChild(text);
            });

            renderLineageLegend(lineageMap, activeDataset);

            document.getElementById("stat-total-nodes").textContent = activeDataset.nodes.length;
            document.getElementById("stat-total-edges").textContent = activeDataset.edges.length;
            refreshEditorTextArea();
            refreshEdgeStyleHosts();
            fitCanvasWidth();
            renderScienceLayers(activeDataset);
        }

        function selectTaxonNode(node) {
            localSelectedNodeId = node.id;
            renderActiveCladeEngine();
            document.getElementById("node-meta-view").innerHTML = `
                <div class="stat-row"><span>Node Reference:</span><span class="stat-val">${node.id}</span></div>
                <div class="stat-row"><span>Timeline Age:</span><span class="stat-val" style="color:#eab308;">${node.mya} Mya</span></div>
                <div class="stat-row" style="margin-top:0.5rem;flex-direction:column;gap:0.25rem;">
                    <span style="font-size:0.75rem;color:var(--text-muted);align-self:flex-start;">Modify Label:</span>
                    <input type="text" id="node-rename-field" value="${escHtml(node.label)}" style="background:#090a0f;border:1px solid var(--panel-border);padding:0.4rem;border-radius:4px;color:#fff;font-size:0.8rem;width:100%;">
                </div>
                <div class="stat-row" style="margin-top:0.75rem;flex-direction:column;gap:0.25rem;">
                    <span style="font-size:0.75rem;color:var(--text-muted);align-self:flex-start;">Vertical Shift Grid (Y: ${node.y}px):</span>
                    <input type="range" id="node-y-slider" min="140" max="520" value="${node.y}" style="width:100%;accent-color:var(--accent);">
                </div>
                <div class="stat-row" style="margin-top:0.75rem;flex-direction:column;gap:0.25rem;">
                    <div style="display:flex;justify-content:space-between;width:100%;font-size:0.75rem;color:var(--text-muted);">
                        <span>Label X Offset:</span>
                        <span id="label-x-offset-val" style="font-weight:600;color:var(--profile-accent);">${node.labelXOffset||0}px</span>
                    </div>
                    <input type="range" id="node-label-x-offset-slider" min="-40" max="40" value="${node.labelXOffset||0}" style="width:100%;accent-color:var(--profile-accent);">
                </div>
                <div class="stat-row" style="margin-top:0.5rem;flex-direction:column;gap:0.25rem;">
                    <div style="display:flex;justify-content:space-between;width:100%;font-size:0.75rem;color:var(--text-muted);">
                        <span>Label Y Offset:</span>
                        <span id="label-offset-val" style="font-weight:600;color:var(--profile-accent);">${node.labelYOffset||0}px</span>
                    </div>
                    <input type="range" id="node-label-offset-slider" min="-40" max="40" value="${node.labelYOffset||0}" style="width:100%;accent-color:var(--profile-accent);">
                </div>
                <div class="stat-row edge-style-host" style="margin-top:0.75rem;flex-direction:column;gap:0.4rem;" data-node="${escHtml(node.id)}">${edgeStyleControlsHtml(node.id)}</div>
            `;
            const ri = document.getElementById("node-rename-field");
            let _renameUndoPushed = false;
            if (ri) ri.addEventListener("input", (e) => {
                if (!e.target.value.trim()) return;           // never leave a node nameless
                if (!_renameUndoPushed) { pushUndoSnapshot('Rename: ' + node.id); _renameUndoPushed = true; }
                node.label = e.target.value; renderActiveCladeEngine();
                const ot = document.getElementById(`profile-tab-${node.id}`);
                if (ot) ot.querySelector("span").textContent = node.label;
            });
            if (ri) ri.addEventListener("change", () => { _renameUndoPushed = false; commitWorkingCopy(); });
            const ys = document.getElementById("node-y-slider");
            let _yUndoPushed = false;
            ys.addEventListener("pointerdown", () => { _yUndoPushed = false; });
            ys.addEventListener("change", () => { _yUndoPushed = false; commitWorkingCopy(); });
            ys.addEventListener("input", (e) => {
                if (!_yUndoPushed) { pushUndoSnapshot('Move Y: ' + node.id); _yUndoPushed = true; }
                node.y = parseInt(e.target.value);
                if (node.isRoot) {
                    lineagesData.sauropsida.nodes.find(n=>n.isRoot).y = node.y;
                    lineagesData.synapsida.nodes.find(n=>n.isRoot).y = node.y;
                }
                renderActiveCladeEngine();
            });
            const _lxSlider = document.getElementById("node-label-x-offset-slider");
            let _lxUndoPushed = false;
            _lxSlider.addEventListener("pointerdown", () => { _lxUndoPushed = false; });
            _lxSlider.addEventListener("change", () => { _lxUndoPushed = false; commitWorkingCopy(); });
            _lxSlider.addEventListener("input", (e) => {
                if (!_lxUndoPushed) { pushUndoSnapshot('LabelX: ' + node.id); _lxUndoPushed = true; }
                node.labelXOffset = parseInt(e.target.value);
                document.getElementById("label-x-offset-val").textContent = `${node.labelXOffset>0?'+':''}${node.labelXOffset}px`;
                renderActiveCladeEngine();
            });
            const _lySlider = document.getElementById("node-label-offset-slider");
            let _lyUndoPushed = false;
            _lySlider.addEventListener("pointerdown", () => { _lyUndoPushed = false; });
            _lySlider.addEventListener("change", () => { _lyUndoPushed = false; commitWorkingCopy(); });
            _lySlider.addEventListener("input", (e) => {
                if (!_lyUndoPushed) { pushUndoSnapshot('LabelY: ' + node.id); _lyUndoPushed = true; }
                node.labelYOffset = parseInt(e.target.value);
                document.getElementById("label-offset-val").textContent = `${node.labelYOffset>0?'+':''}${node.labelYOffset}px`;
                renderActiveCladeEngine();
            });
        }

        // Save a file to the device. The link is attached to the page before the
        // click and the blob URL is released later (revoking it immediately can
        // cancel the download on mobile browsers). In-app previews (e.g. a chat
        // app's file viewer) run the page in a sandboxed frame that blocks
        // downloads entirely — tell the user instead of failing silently.
        function saveBlobToDevice(blob, filename) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = filename; a.rel = 'noopener'; a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            let framed = true;
            try { framed = window.self !== window.top; } catch (_) { framed = true; }
            showUndoStatus(framed
                ? '⚠ Preview mode may block saving. Open this page directly in Chrome to download ' + filename
                : 'Saving ' + filename, framed ? 7000 : 2500);
        }

        function exportCurrentLayout() {
            const data = lineagesData[currentCladeId];
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
            saveBlobToDevice(blob, `${currentCladeId}-layout.json`);
        }

        // Copy what is on screen (working copy) into the saved copy that HTML
        // snapshots, RESET and the leave-page warning use.
        function commitWorkingCopy() {
            Object.keys(lineagesData).forEach(k => {
                masterBackingData[k] = JSON.parse(JSON.stringify(lineagesData[k]));
            });
        }

        function saveCurrentLayoutToMaster() {
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            const btn = document.getElementById("save-master-btn");
            const orig = btn.textContent;
            btn.textContent = "SAVED";
            btn.style.background = "#a78bfa";
            btn.style.color = "#07080d";
            setTimeout(() => {
                btn.textContent = orig;
                btn.style.background = "";
                btn.style.color = "";
            }, 1800);
        }

        // Quote-aware scan for the matching closing brace of a JSON object
        // literal. Walks character-by-character, treating anything inside a
        // double-quoted string as inert (including escaped characters), so
        // curly braces typed into profile text (e.g. "see note {Smith 2019")
        // can never throw off the depth count.
        function findJsonObjectEnd(text, openBraceIdx) {
            let depth = 0, inString = false;
            for (let i = openBraceIdx; i < text.length; i++) {
                const ch = text[i];
                if (inString) {
                    if (ch === '\\') { i++; continue; } // skip escaped char (e.g. \" or \\)
                    if (ch === '"') inString = false;
                    continue;
                }
                if (ch === '"') { inString = true; continue; }
                if (ch === '{') depth++;
                else if (ch === '}') { depth--; if (depth === 0) return i; }
            }
            return -1;
        }

        function exportHtmlSnapshot() {
            // Close profile card if open — JS runtime state doesn't carry over
            if (isProfileViewActive()) closeProfileCard();
            // Export exactly what is on screen, including dev-panel edits
            commitWorkingCopy();
            // The profile card is rebuilt from data when opened; don't bake the last one into
            // the file (its images would load before the page's code and log errors)
            const _pcc = document.getElementById('profile-card-container');
            if (_pcc) _pcc.innerHTML = '';

            // Remove all dynamically injected profile tab buttons from the DOM
            // before capturing outerHTML — they are runtime-only and would
            // reopen profile cards on load since allocatedProfileTabs starts empty.
            document.querySelectorAll('.profile-tab-item').forEach(el => el.remove());
            allocatedProfileTabs.clear();

            // Read the page's own markup straight from the DOM instead of
            // fetch()-ing it. fetch(window.location.href) is blocked by CORS
            // on file:// (the common case for a standalone HTML file), and
            // outerHTML avoids that entirely while still preserving the
            // <script> tag's literal source text (mutating JS variables at
            // runtime does not rewrite a <script> element's textContent).
            // Keep the runtime-only restore prompt out of the saved file
            const _asrBar = document.getElementById('autosave-restore-bar');
            const _asrNext = _asrBar ? _asrBar.nextSibling : null;
            if (_asrBar) _asrBar.remove();
            const _hint = document.getElementById('gear-hint'); if (_hint) _hint.remove();
            const sourceHtml = ("<!DOCTYPE html>\n" + document.documentElement.outerHTML)
                .replace(/(<html\b[^>]*?)\s+data-theme="light"/, '$1')
                .replace(/<meta name="color-scheme" content="light">/, '<meta name="color-scheme" content="dark">')
                .replace(/<meta name="theme-color" content="#edeef1">/, '<meta name="theme-color" content="#0f111a">');
            if (_asrBar) document.body.insertBefore(_asrBar, _asrNext);

            const serialized = JSON.stringify(masterBackingData, null, 2)
                .replace(/<\/script/gi, '<\\/script'); // prevent a literal "</script" in any
                                                          // profile text from closing the tag early
            const marker = "const masterBackingData = ";
            const start = sourceHtml.indexOf(marker);
            if (start === -1) { alert("Could not locate masterBackingData in source."); return; }

            const objStart = start + marker.length;
            const found = findJsonObjectEnd(sourceHtml, objStart);
            if (found === -1) { alert("Could not parse masterBackingData boundaries. Use EXPORT JSON to save your data instead."); return; }

            const snapshot = (sourceHtml.slice(0, objStart) +
                             serialized +
                             sourceHtml.slice(found + 1))
                             // Strip Dev Mode visual state so the exported file
                             // always opens with Dev Mode off, regardless of
                             // whether it was on at the time of export.
                             .replace('class="dev-gear-btn dev-active" title="DEV ON"', 'class="dev-gear-btn" title="DEV OFF"')
                             .replace('id="developer-panel" class="sidebar"', 'id="developer-panel" class="sidebar collapsed"');

            // Normalize checkbox states — browsers may not serialize the runtime
            // .checked property as a checked="" attribute in outerHTML, so the
            // snapshot could open with checkboxes incorrectly unchecked even though
            // they were on at export time. Explicitly inject the correct state.
            function normalizeCheckbox(html, id, isChecked) {
                // Build a pattern that matches the input tag for this id, with or without checked=""
                const withChecked = new RegExp('(id="' + id + '"[^>]*?)\\s+checked=""([^>]*?>)');
                // First strip any existing checked, then add back only if needed
                let result = html.replace(withChecked, '$1$2');
                if (isChecked) result = result.replace(new RegExp('(id="' + id + '"[^>]*?)>'), '$1 checked="">');
                return result;
            }
            let finalSnapshot = snapshot;
            ['connect-pins', 'lock-geological-scale', 'lineage-color-toggle'].forEach(id => {
                const el = document.getElementById(id);
                if (el) finalSnapshot = normalizeCheckbox(finalSnapshot, id, el.checked);
            });

            const blob = new Blob([finalSnapshot], { type: "text/html" });
            saveBlobToDevice(blob, `cladogram-snapshot-${Date.now()}.html`);
        }

        // ══════════════════════════════════════════════════
        // PROFILE CARD SYSTEM
        // ══════════════════════════════════════════════════

        let activeProfileNodeId = null;
        let activeProfileClade = null;
        let profileEditMode = false;

        function getProfileNode() {
            if (!activeProfileNodeId || !activeProfileClade) return null;
            return lineagesData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
        }

        function getAncestorNode(nodeId, clade) {
            const dataset = lineagesData[clade];
            const edge = dataset.edges.find(e => e.child === nodeId);
            if (!edge) return null;
            return dataset.nodes.find(n => n.id === edge.parent) || null;
        }

        function escHtml(str) {
            return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
        }

        // ── Supabase image storage ──
        // Profile images are stored as short paths (e.g. "Diapsid/Proterosuchus (Thecodont).png")
        // relative to this bucket, not full URLs — keeps the data/export small and images
        // always load fresh from Supabase on every page open.
        const SUPABASE_URL = 'https://ypminrbyqdlgysfitjst.supabase.co';
        const SUPABASE_BUCKET = 'Phylogenix DB';

        // Image folders were renamed and moved under assets/; older saved sessions still
        // carry the old addresses. Rewrite them to the current location.
        const IMG_FOLDER_RENAMES = {
            'Crocodilia%2C': 'Crocodylia', 'Crocodalia': 'Crocodylia', 'Crocodilia': 'Crocodylia',
            'Ichthyosaurus': 'Ichthyosauria', 'Ichyosauria': 'Ichthyosauria',
            'Pelycosaurs': 'Pelycosauria', 'Stegosaurus': 'Stegosauria', 'Proganochelys': 'Testudines'
        };
        const IMG_FILE_RENAMES = { 'Hesperosuchus%20sp.png': 'Hesperosuchus.png', 'Mammals.png': 'Mammalia.png' };
        function repairImageUrl(url) {
            const m = /^https:\/\/raw\.githubusercontent\.com\/(?:Dray-Ashcroft|Adishura-05)\/Amniotix-Nexus\/refs\/heads\/main\/(?:assets\/)?Evolution%20Assets\/([^/]+)\/([^/?#]+)$/i.exec(url);
            if (!m) return url;
            const folder = IMG_FOLDER_RENAMES[m[1]] || m[1];
            const file = IMG_FILE_RENAMES[m[2]] || m[2];
            return `https://raw.githubusercontent.com/Adishura-05/Amniotix-Nexus/refs/heads/main/assets/Evolution%20Assets/${folder}/${file}`;
        }

        function buildImageUrl(path) {
            if (!path) return null;
            const trimmed = repairImageUrl(path.trim());
            if (!trimmed) return null;
            // Already a full URL (e.g. pasted directly, or from an older export) — use as-is
            if (/^https?:\/\//i.test(trimmed)) return trimmed;
            // Pictures kept in the repo next to index.html ("images/x.webp", "./x.webp")
            if (/^(images\/|\.{1,2}\/)/i.test(trimmed)) return trimmed.split('/').map(seg => seg === '.' || seg === '..' ? seg : encodeURIComponent(seg)).join('/');
            // Otherwise treat as a Supabase Storage path: encode each segment,
            // but keep the "/" folder separators intact
            const encodedPath = trimmed.split('/').map(encodeURIComponent).join('/');
            return `${SUPABASE_URL}/storage/v1/object/public/${encodeURIComponent(SUPABASE_BUCKET)}/${encodedPath}`;
        }

        // Shown when an <img> fails to load — instead of silently swapping to
        // the emoji with no trace, this surfaces the exact URL that failed
        // (tap to copy/inspect) and lets you retry without re-typing the path.
        // ── Profile-card image info popover ("Representative reconstruction") ──
        // Only one popover instance is ever open at a time; state is centralized
        // here so switching cards, toggling the button, or any close path
        // always leaves things in a clean, listener-free state.
        let profileInfoPopoverState = null;

        function bindProfileInfoPopover(root) {
            if (!root) return;
            const btn = root.querySelector('.pcf-info-btn');
            const popover = root.querySelector('.pcf-info-popover');
            if (!btn || !popover) return;

            // Note: the button's toggle and the close-button's click are wired
            // via inline onclick="" in the renderProfileCard() template (same
            // convention as the rest of this file's dynamically-built markup).
            // Only bind here what that markup doesn't already cover.

            // Clicks inside the popover itself should never bubble to the
            // document-level "click outside" handler.
            popover.addEventListener('click', function(e) { e.stopPropagation(); });

            // Desktop: pause the auto-close timer while hovered, resume on leave.
            popover.addEventListener('mouseenter', function() {
                const st = profileInfoPopoverState;
                if (st && st.popover === popover && st.timerId) {
                    clearTimeout(st.timerId);
                    st.timerId = null;
                    st.remainingMs -= (Date.now() - st.startedAt);
                    if (st.remainingMs < 0) st.remainingMs = 0;
                }
            });
            popover.addEventListener('mouseleave', function() {
                const st = profileInfoPopoverState;
                if (st && st.popover === popover && !st.timerId) {
                    startProfileInfoTimer(st.remainingMs > 0 ? st.remainingMs : 15000);
                }
            });
        }

        function startProfileInfoTimer(ms) {
            if (!profileInfoPopoverState) return;
            profileInfoPopoverState.startedAt = Date.now();
            profileInfoPopoverState.remainingMs = ms;
            profileInfoPopoverState.timerId = setTimeout(closeProfileInfoPopover, ms);
        }

        function openProfileInfoPopover(btn, popover) {
            // Only one open at a time — close any previous instance first
            // (also covers re-opening the same popover after it was closed).
            closeProfileInfoPopover();

            popover.hidden = false;
            btn.setAttribute('aria-expanded', 'true');

            const docClickHandler = function(e) {
                if (popover.contains(e.target) || e.target === btn) return;
                closeProfileInfoPopover();
            };
            const escHandler = function(e) {
                if (e.key === 'Escape') closeProfileInfoPopover();
            };
            // Capture phase so this reliably sees the click before other
            // handlers (e.g. the image frame's onclick) can stop propagation.
            document.addEventListener('click', docClickHandler, true);
            document.addEventListener('keydown', escHandler, true);

            profileInfoPopoverState = {
                btn, popover, docClickHandler, escHandler,
                timerId: null, remainingMs: 15000, startedAt: Date.now()
            };
            startProfileInfoTimer(15000);
        }

        function closeProfileInfoPopover() {
            if (!profileInfoPopoverState) return;
            const { btn, popover, timerId, docClickHandler, escHandler } = profileInfoPopoverState;
            if (timerId) clearTimeout(timerId);
            document.removeEventListener('click', docClickHandler, true);
            document.removeEventListener('keydown', escHandler, true);
            popover.hidden = true;
            btn.setAttribute('aria-expanded', 'false');
            profileInfoPopoverState = null;
        }

        function toggleProfileInfoPopover(event, btn) {
            const popover = btn.nextElementSibling && btn.nextElementSibling.classList.contains('pcf-info-popover')
                ? btn.nextElementSibling
                : btn.closest('.pcf-img-frame').querySelector('.pcf-info-popover');
            if (!popover) return;
            if (profileInfoPopoverState && profileInfoPopoverState.popover === popover) {
                closeProfileInfoPopover();
            } else {
                openProfileInfoPopover(btn, popover);
            }
        }

        function onProfileImageError(imgEl) {
            const url = imgEl.dataset.imgUrl || '';
            const frame = imgEl.closest('.pcf-img-frame');
            if (!frame) return;
            // Replace only the image content — never the frame itself, so the
            // info button/popover (siblings of .pcf-img-content) survive a
            // failed image load.
            const content = frame.querySelector('.pcf-img-content') || frame;
            const node = getProfileNode();
            const emoji = (node && node.profile && node.profile.emoji) || '\u{1F98E}';
            content.innerHTML = `
                <div class="pcf-img-error">
                    <div class="pcf-img-error-emoji">${emoji}</div>
                    <div class="pcf-img-error-msg">Image failed to load</div>
                    <div class="pcf-img-error-url" title="${escHtml(url)}">${escHtml(url)}</div>
                    <button type="button" class="pcf-img-retry-btn" onclick="event.stopPropagation(); renderProfileCard(activeProfileNodeId, activeProfileClade);">&#8635; Retry</button>
                </div>`;
            console.warn('Profile image failed to load:', url);
        }

        // Scientific names: genus (and species epithet) in italics; "sp.", "spp." and notes
        // in brackets stay upright. Higher groups ("Mammalia …") are left upright.
        function formatTaxonName(name) {
            // NFKD turns "styled" Unicode letters (e.g. pasted math-italic letters) back into plain letters
            const s = String(name || '').normalize('NFKD');
            const m = s.match(/^(\s*)([A-Z][a-zA-Z-]+)(.*)$/s);
            if (!m) return escHtml(s.trim());
            const [, , genus, rest] = m;
            const MARKERS = /^\s+(sp|spp|cf|aff|ssp|subsp|var)\b\.?/;
            const ep = rest.match(/^\s+([a-z][a-z-]+)(?=\s|$|[,;(†])/);
            if (ep && !MARKERS.test(rest)) {          // binomial: Genus species
                return '<i>' + escHtml(genus + ' ' + ep[1]) + '</i>' + escHtml(rest.slice(ep[0].length));
            }
            if (MARKERS.test(rest)) return '<i>' + escHtml(genus) + '</i>' + escHtml(rest);   // Genus sp.
            return escHtml(s.trim());                 // not a genus-level name
        }

        // Keep BACK / EDIT exactly above the card's top-left corner, whatever the card's width
        function alignProfileToolbar() {
            const bar = document.querySelector('.pc-toolbar');
            const card = document.querySelector('#profile-card-container > .profile-card');
            if (!bar || !card || !card.offsetWidth) return;
            bar.style.maxWidth = card.offsetWidth + 'px';
        }
        window.addEventListener('resize', () => requestAnimationFrame(alignProfileToolbar));

        function renderProfileCard(nodeId, clade) {
            // Rebuilding the card discards the old DOM (and its popover), so
            // detach any lingering document-level listeners/timers first —
            // otherwise switching organisms would leak a stale handler.
            closeProfileInfoPopover();

            activeProfileNodeId = nodeId;
            activeProfileClade = clade;

            const dataset = lineagesData[clade];
            const node = dataset.nodes.find(n => n.id === nodeId);
            if (!node) return;

            // Auto-inherit full template for any new/future node
            if (!node.profile) {
                node.profile = {
                    scientificName: node.label.replace(' \u2020',''),
                    commonName: '', taxonomicClassification: '',
                    geologicalAge: node.mya + ' MYA',
                    habitat: '', diet: '', distinguishingFeatures: '',
                    status: node.extinct ? 'extinct' : 'living', extinctionMya: 0,
                    ancestor: '', emoji: '\u{1F98E}', images: []
                };
            }
            // Backfill missing fields for older nodes
            const pDef = { scientificName: node.label.replace(' \u2020',''),
                commonName:'', taxonomicClassification:'', geologicalAge: node.mya + ' MYA',
                habitat:'', diet:'', distinguishingFeatures:'',
                status: node.extinct ? 'extinct' : 'living', extinctionMya: 0,
                ancestor: '', emoji:'\u{1F98E}', images:[] };
            Object.keys(pDef).forEach(k => { if (!(k in node.profile)) node.profile[k] = pDef[k]; });

            const p = node.profile;
            const statusValue = (p.status === 'extinct' || p.status === 'extant_extinct') ? p.status : 'living';
            const isExtinct = (statusValue === 'extinct' || statusValue === 'extant_extinct');
            // Chrono Horizon endpoint: only a purely-extinct taxon terminates at an
            // extinction date. 'living' and 'extant_extinct' both continue to the
            // present, so neither shows/requires the extinction-year field.
            const requiresExtinctionYear = (statusValue === 'extinct');
            const acNode = getAncestorNode(nodeId, clade);
            const acP = acNode ? (acNode.profile || {}) : {};

            // One image slot (images[0]); any extra entries in images[] are kept but not shown
            const imgPaths = [0, 1].map(i => (p.images && p.images[i]) ? p.images[i] : null);
            const imgSlotHtml = (i) => {
                const path = imgPaths[i];
                const src = buildImageUrl(path);
                return `
        <div class="pcf-img-slot">
          <div class="pcf-img-frame${profileEditMode ? ' editable' : ''}${src ? ' has-image' : ''}"
               onclick="${profileEditMode ? `document.getElementById('img-url-input-${i}').focus()` : ''}">
            <div class="pcf-img-content">
            ${src
              ? `<img src="${escHtml(src)}" data-img-url="${escHtml(src)}" onerror="onProfileImageError(this)">`
              : `<div class="pcf-img-empty"><div class="pcf-img-empty-emoji">${escHtml(p.emoji || '\u{1F98E}')}</div><div class="pcf-img-empty-caption">No image set</div></div>`}
            </div>
          </div>
          <div class="pc-image-url-row">
            <input class="pc-image-url-input" id="img-url-input-${i}"
              placeholder="Image: images/file.webp or full URL" value="${escHtml(path || '')}"
              onkeydown="if (event.key === 'Enter') { event.preventDefault(); applyImageUrl(${i}); }">
            <button class="pc-image-url-btn" onclick="applyImageUrl(${i})">SET</button>
          </div>
        </div>`;
            };
            const endColor = requiresExtinctionYear ? '#ef4444' : '#10b981';

            const html = `
<div class="profile-card${profileEditMode ? ' pc-editing' : ''}" id="active-profile-card">

  <!-- HEADER -->
  <div class="pcf-header">
    <div class="pcf-header-top">
      ${profileEditMode
        ? `<textarea class="pc-editable pcf-name pcf-wrap-field" data-field="scientificName" rows="1"
        placeholder="Scientific name…" spellcheck="false">${escHtml(p.scientificName)}</textarea>`
        : `<div class="pcf-name pcf-name-display" role="heading" aria-level="2">${formatTaxonName(p.scientificName) || escHtml(node.label.replace(' \u2020', ''))}</div>`}
      ${profileEditMode
        ? `<div class="pcf-status-toggle">
             <button type="button" class="pcf-status-opt living${statusValue === 'living' ? ' active' : ''}" title="Extant" onclick="setProfileStatus('living')">&#128994; Extant</button>
             <button type="button" class="pcf-status-opt extinct${statusValue === 'extinct' ? ' active' : ''}" title="Extinct" onclick="setProfileStatus('extinct')">&#10060; Extinct</button>
             <button type="button" class="pcf-status-opt both${statusValue === 'extant_extinct' ? ' active' : ''}" title="Extant + Extinct" onclick="setProfileStatus('extant_extinct')">&#10060;&#128994; Both</button>
           </div>`
        : `<div class="pc-status-pill ${statusValue === 'extant_extinct' ? 'both' : (isExtinct ? 'extinct' : 'living')}">
             ${statusValue === 'extant_extinct' ? '&#10060;&#128994; Extant + Extinct' : (isExtinct ? '&#10060; Extinct' : '&#128994; Extant')}
           </div>`}
    </div>
    <textarea class="pc-editable pcf-subtitle pcf-wrap-field" data-field="taxonomicClassification" rows="1"
      placeholder="Taxonomic classification…" spellcheck="false">${escHtml(p.taxonomicClassification)}</textarea>
    ${profileEditMode
      ? `<label class="pcf-tree-label-row">
           <span class="pcf-fact-label">Tree label</span>
           <input class="pcf-tree-label-input" type="text" value="${escHtml(node.label)}"
             placeholder="Name shown on the cladogram…" oninput="onTreeLabelInput(event)">
         </label>`
      : ''}
    <div class="pc-edit-hint">&#9998; Click any field to edit</div>
  </div>

  <div class="pcf-body">

    <!-- IMAGE (one slot) -->
    <div class="pcf-image-block">
      <div class="pcf-img-pair">
        <button type="button" class="pcf-info-btn" aria-label="About this image" aria-expanded="false" onclick="event.stopPropagation(); toggleProfileInfoPopover(event, this);">i</button>
        <div class="pcf-info-popover" role="dialog" aria-modal="false" aria-label="Illustrative reconstruction" hidden>
          <button type="button" class="pcf-info-popover-close" aria-label="Close" onclick="event.stopPropagation(); closeProfileInfoPopover();">&times;</button>
          <p class="pcf-info-popover-title">Illustrative reconstruction</p>
          <p class="pcf-info-popover-body">This image is an illustrative AI reconstruction based on fossil and scientific evidence. It is not an exact image of the organism, and it represents this lineage rather than a confirmed direct ancestor.</p>
        </div>
        ${imgSlotHtml(0)}
      </div>
    </div>

    <div class="pcf-right-col">
      <!-- CHRONO HORIZON (horizontal bar) -->
      <div class="pcf-chrono-block">
        <div class="pcf-chrono-head">Chrono<br>Horizon</div>
        <div class="pcf-chrono-track">
          ${profileEditMode
            ? `<input class="pcf-chrono-input" type="number" min="0" max="${timelineMaxMya()}" step="any" inputmode="decimal"
                 value="${node.mya}" style="color:#10b981;" title="Chart spans 0–${timelineMaxMya()} Mya"
                 oninput="onChronoOriginInput(event)">`
            : `<span class="pcf-chrono-tag" style="color:#10b981;">${escHtml(String(node.mya))}<span class="pcf-chrono-unit">Mya</span></span>`}
          <span class="pcf-chrono-dot" style="background:#10b981;"></span>
          <span class="pcf-chrono-line" style="background:linear-gradient(to right,#10b981,${endColor});"></span>
          <span class="pcf-chrono-dot" style="background:${endColor};"></span>
          ${requiresExtinctionYear
            ? (profileEditMode
                ? `<input class="pcf-chrono-input" type="number" min="0" step="1" inputmode="numeric"
                     value="${p.extinctionMya || 0}" style="color:${endColor};"
                     oninput="onChronoExtinctionInput(event)">`
                : `<span class="pcf-chrono-tag" style="color:${endColor};">${escHtml(String(p.extinctionMya || 0))}<span class="pcf-chrono-unit">Mya</span></span>`)
            : `<span class="pcf-chrono-tag" style="color:${endColor};">Present</span>`}
        </div>
      </div>

      <!-- KEY FACTS (two columns) -->
      <div class="pcf-facts-row">
        <div>
          <div class="pcf-fact-label">Phylogenetic relative</div>
          <textarea class="pc-editable pcf-fact-value" data-field="ancestor" placeholder="e.g. inferred phylogenetic relative or node name…">${escHtml(p.ancestor || (acNode ? (acP.scientificName || acNode.label.replace(' \u2020','')) : 'Unknown'))}</textarea>
        </div>
        <div>
          <div class="pcf-fact-label">Diet</div>
          <textarea class="pc-editable pcf-fact-value" data-field="diet" placeholder="e.g. Carnivore…">${escHtml(p.diet)}</textarea>
        </div>
      </div>
      <div class="pcf-facts-row">
        <div>
          <div class="pcf-fact-label">Common Name</div>
          <textarea class="pc-editable pcf-fact-value" data-field="commonName" placeholder="e.g. Turtles…">${escHtml(p.commonName)}</textarea>
        </div>
        <div>
          <div class="pcf-fact-label">Habitat</div>
          <textarea class="pc-editable pcf-fact-value" data-field="habitat" placeholder="e.g. Marine, Terrestrial…">${escHtml(p.habitat)}</textarea>
        </div>
      </div>

      <!-- DISTINGUISHING CHARACTERS -->
      <div class="pcf-features">
        <div class="pcf-features-label">Distinguishing Characters</div>
        <textarea class="pc-editable pcf-features-text" data-field="distinguishingFeatures"
          placeholder="Key morphological or behavioural features…"
          spellcheck="false">${escHtml(p.distinguishingFeatures)}</textarea>
      </div>
    </div>

  </div>

</div>`;

            document.getElementById('profile-card-container').innerHTML = html;
            document.getElementById('pc-toolbar-title').innerHTML =
                formatTaxonName(p.scientificName) || escHtml(node.label.replace(' \u2020',''));

            // Wire the image-info button/popover for this freshly rendered card
            bindProfileInfoPopover(document.getElementById('active-profile-card'));
            alignProfileToolbar();

            // Edit toggle visibility driven by Dev Mode
            const editToggle = document.getElementById('pc-edit-toggle-btn');
            if (editToggle) {
                editToggle.classList.toggle('visible', isDevModeActive);
                editToggle.textContent = profileEditMode ? 'DONE EDITING' : 'EDIT';
                editToggle.classList.toggle('editing', profileEditMode);
            }

            // Auto-size all pcf-features-text textareas to fit their content
            // rAF ensures layout is complete before reading scrollHeight
            function autosizeTextarea(el) {
                el.style.height = 'auto';
                requestAnimationFrame(() => { el.style.height = el.scrollHeight + 'px'; });
            }
            document.querySelectorAll('.pcf-features-text, .pcf-fact-value, .pcf-wrap-field').forEach(el => { if (el.tagName === 'TEXTAREA') autosizeTextarea(el); });
            // Name / classification wrap visually but stay single-line values: no Enter, no pasted line breaks
            document.querySelectorAll('.pcf-wrap-field').forEach(el => {
                el.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); el.blur(); } });
                el.addEventListener('input', () => {
                    if (/[\r\n]/.test(el.value)) { el.value = el.value.replace(/[\r\n]+/g, ' '); el.dispatchEvent(new Event('change')); }
                });
            });

            // Wire all editable fields — read-only when not editing
            document.querySelectorAll('.pc-editable').forEach(el => {
                el.addEventListener('input', onProfileFieldInput);
                el.addEventListener('change', onProfileFieldInput);
                if (el.tagName === 'TEXTAREA') {
                    el.addEventListener('input', () => autosizeTextarea(el));
                }
                if (!profileEditMode) {
                    el.setAttribute('readonly', '');
                    el.setAttribute('disabled', '');
                    el.style.pointerEvents = 'none';
                } else {
                    el.removeAttribute('readonly');
                    el.removeAttribute('disabled');
                    el.style.pointerEvents = '';
                }
            });

            // Keep the Dev Panel's APPLY CHANGES textarea in sync — without this,
            // it can hold a stale snapshot from before this edit, and clicking
            // APPLY CHANGES would silently overwrite (erase) what you just did here.
            if (clade === currentCladeId) refreshEditorTextArea();
        }


        // Tree label = node.label, the name drawn on the cladogram. Kept separate
        // from profile.scientificName (the card title), as in Evo-Gen.
        function onTreeLabelInput(e) {
            const node = getProfileNode();
            if (!node) return;
            const val = e.target.value.trim();
            if (!val) return;   // never leave a node nameless
            if (!e.target._undoPushed) {
                pushUndoSnapshot('Tree label: ' + node.id);
                e.target._undoPushed = true;
                e.target.addEventListener('blur', () => { e.target._undoPushed = false; }, { once: true });
            }
            node.label = val;
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) masterNode.label = val;
            const tabText = document.querySelector('#profile-tab-' + CSS.escape(node.id) + ' span');
            if (tabText) tabText.textContent = val;
            if (activeProfileClade === currentCladeId) refreshEditorTextArea();
        }

        window.addEventListener('resize', () => {
            document.querySelectorAll('#active-profile-card textarea').forEach(el => {
                el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px';
            });
        });

        function onProfileFieldInput(e) {
            const node = getProfileNode();
            if (!node) return;
            const field = e.target.dataset.field;
            if (!field) return;
            // Push undo snapshot only on first keystroke per focus session
            if (!e.target._undoPushed) {
                pushUndoSnapshot('Edit profile.' + field + ': ' + node.id);
                e.target._undoPushed = true;
                e.target.addEventListener('blur', () => { e.target._undoPushed = false; }, { once: true });
            }
            node.profile[field] = e.target.value;
            // Sync masterBackingData immediately
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) masterNode.profile[field] = e.target.value;
        }

        // Extant / Extinct / Extant+Extinct toggle — keeps node.extinct (used by the
        // cladogram canvas for node color/label styling) in sync with the
        // profile's status field.
        function setProfileStatus(newStatus) {
            const node = getProfileNode();
            if (!node) return;
            if (node.profile.status === newStatus) return;
            pushUndoSnapshot('Status: ' + node.id);
            node.profile.status = newStatus;
            node.extinct = (newStatus === 'extinct' || newStatus === 'extant_extinct');
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) { masterNode.profile.status = newStatus; masterNode.extinct = node.extinct; }
            renderProfileCard(activeProfileNodeId, activeProfileClade);
        }

        // Chrono Horizon — origin point (node.mya, the same field that drives
        // the node's position on the main cladogram timeline)
        function onChronoOriginInput(e) {
            const node = getProfileNode();
            if (!node) return;
            const val = parseFloat(e.target.value);
            if (isNaN(val) || val < 0 || val > timelineMaxMya()) return;   // stay on the chart's timeline
            if (!e.target._undoPushed) {
                pushUndoSnapshot('Chrono origin: ' + node.id);
                e.target._undoPushed = true;
                e.target.addEventListener('blur', () => { e.target._undoPushed = false; }, { once: true });
            }
            node.mya = val;
            node.x = null; // recompute x from the geological scale at render time
            if (node.profile) node.profile.geologicalAge = val + ' MYA';
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) {
                masterNode.mya = val; masterNode.x = null;
                if (masterNode.profile) masterNode.profile.geologicalAge = val + ' MYA';
            }
        }

        // Chrono Horizon — extinction point (only meaningful while status is 'extinct')
        function onChronoExtinctionInput(e) {
            const node = getProfileNode();
            if (!node) return;
            const val = parseFloat(e.target.value);
            if (isNaN(val) || val < 0) return;
            if (!e.target._undoPushed) {
                pushUndoSnapshot('Chrono extinction: ' + node.id);
                e.target._undoPushed = true;
                e.target.addEventListener('blur', () => { e.target._undoPushed = false; }, { once: true });
            }
            node.profile.extinctionMya = val;
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) masterNode.profile.extinctionMya = val;
        }

        function toggleProfileEditMode() {
            commitPendingImageUrl();
            profileEditMode = !profileEditMode;
            renderProfileCard(activeProfileNodeId, activeProfileClade);
        }

        function applyImageUrl(slot = 0) {
            const input = document.getElementById('img-url-input-' + slot);
            if (!input) return;
            if (setProfileImageSlot(slot, input.value.trim()))
                renderProfileCard(activeProfileNodeId, activeProfileClade);
        }

        // A link typed into the box but not SET is kept when the card is left
        // (EDIT off, BACK, switching to another organism, export).
        function commitPendingImageUrl() {
            if (!profileEditMode) return;
            const input = document.getElementById('img-url-input-0');
            const node = getProfileNode();
            if (!input || !node) return;
            const current = ((node.profile && node.profile.images) || [])[0] || '';
            const typed = input.value.trim();
            if (typed !== current) setProfileImageSlot(0, typed);
        }

        function setProfileImageSlot(slot, url) {
            const node = getProfileNode();
            if (!node) return false;
            if (!node.profile) node.profile = {};
            pushUndoSnapshot('Image ' + (slot + 1) + ' URL: ' + node.id);
            // Fill any gap with '' so the array never has holes (keeps JSON export clean)
            const setSlot = (arr) => { for (let k = 0; k < slot; k++) if (arr[k] == null) arr[k] = ''; arr[slot] = url; };
            if (!node.profile.images) node.profile.images = [];
            setSlot(node.profile.images);
            const masterNode = masterBackingData[activeProfileClade].nodes.find(n => n.id === activeProfileNodeId);
            if (masterNode) {
                if (!masterNode.profile) masterNode.profile = {};
                if (!masterNode.profile.images) masterNode.profile.images = [];
                setSlot(masterNode.profile.images);
            }
            return true;
        }

        function closeProfileCard() {
            commitPendingImageUrl();
            profileEditMode = false;
            activeProfileNodeId = null;
            activeProfileClade = null;
            document.getElementById('profile-view-wrapper').style.display = 'none';
            document.getElementById('cladogram-view-wrapper').style.display = 'block';
            // Restore zoom-pan-active if pan/zoom is currently unlocked
            const container = document.querySelector('.canvas-container');
            if (container && !isPanZoomLocked) container.classList.add('zoom-pan-active');
            // Back on the cladogram canvas — zoom/pan controls are relevant again (if not toggled off)
            applyControlsRowVisibility();
            // Restore clade tab active state
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            const t = document.getElementById('tab-clade-' + currentCladeId);
            if (t) t.classList.add('active');
            document.getElementById('stat-active-clade').textContent = currentCladeId;
            // Pick up any status/timeline edits made in the profile card (node color, position)
            renderActiveCladeEngine();
        }

        // ══════════════════════════════════════════════════
        // DRAG-TO-REPOSITION NODES (Dev Mode Only)
        // ══════════════════════════════════════════════════

        let dragState = null;

        function getSVGPoint(clientX, clientY) {
            const svg = document.getElementById('cladogram-canvas');
            const pt = svg.createSVGPoint();
            pt.x = clientX; pt.y = clientY;
            return pt.matrixTransform(svg.getScreenCTM().inverse());
        }

        function getSnapX(svgX, activeDataset) {
            // Find nearest marker x within 18px
            if (!activeDataset.markers) return null;
            let nearest = null, nearestDist = 18;
            activeDataset.markers.forEach(m => {
                const mx = (m.x !== undefined && m.x !== null) ? sxX(m.x) : getXCoordinate(m.age);
                const dist = Math.abs(svgX - mx);
                if (dist < nearestDist) { nearest = mx; nearestDist = dist; }
            });
            return nearest;
        }

        function startNodeDrag(e, node, circleEl) {
            const svgPt = getSVGPoint(e.clientX, e.clientY);
            const activeDataset = lineagesData[currentCladeId];

            pushUndoSnapshot('Drag: ' + node.id);
            dragState = {
                node,
                circleEl,
                startSVGX: svgPt.x,
                startSVGY: svgPt.y,
                startNodeY: node.y,
                startNodeX: resolveNodeXCoordinate(node, activeDataset),
                shiftHeld: e.shiftKey,
                moved: false
            };

            circleEl.classList.add('dragging');

            // Add snap indicator group
            const svg = document.getElementById('cladogram-canvas');
            let snapGroup = document.getElementById('drag-snap-group');
            if (!snapGroup) {
                snapGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                snapGroup.id = 'drag-snap-group';
                svg.appendChild(snapGroup);
            }
            snapGroup.innerHTML = '';

            document.addEventListener('mousemove', onNodeDragMove);
            document.addEventListener('mouseup', onNodeDragEnd);
            document.addEventListener('touchmove', onNodeDragTouchMove, { passive: false });
            document.addEventListener('touchend', onNodeDragEnd);
        }

        function onNodeDragTouchMove(e) {
            e.preventDefault();
            onNodeDragMove(e.touches[0]);
        }

        function onNodeDragMove(e) {
            if (!dragState) return;
            const svgPt = getSVGPoint(e.clientX, e.clientY);
            const activeDataset = lineagesData[currentCladeId];
            const { node, circleEl, startSVGX, startSVGY, startNodeY, startNodeX } = dragState;

            const dX = svgPt.x - startSVGX;
            const dY = svgPt.y - startSVGY;
            dragState.moved = Math.abs(dX) > 3 || Math.abs(dY) > 3;
            dragState.shiftHeld = e.shiftKey;

            // Always update Y
            const newY = Math.max(155, Math.min(540, Math.round(startNodeY + dY)));
            node.y = newY;

            // Update X only when Shift is held
            if (dragState.shiftHeld) {
                const rawX = startNodeX + dX;
                const snapped = getSnapX(rawX, activeDataset);
                const newX = snapped !== null ? snapped : Math.max(sxX(leftMargin), Math.min(sxX(rightMargin), Math.round(rawX)));
                node.x = Math.round(uxX(newX) * 10) / 10;

                // Show snap indicator
                const snapGroup = document.getElementById('drag-snap-group');
                snapGroup.innerHTML = '';
                if (snapped !== null) {
                    const snapLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                    snapLine.setAttribute('x1', snapped); snapLine.setAttribute('y1', '50');
                    snapLine.setAttribute('x2', snapped); snapLine.setAttribute('y2', '540');
                    snapLine.setAttribute('class', 'drag-snap-line');
                    snapGroup.appendChild(snapLine);
                }
            }

            // Live-update circle and label positions without full re-render
            circleEl.setAttribute('cx', node.x !== undefined && node.x !== null ? sxX(node.x) : resolveNodeXCoordinate(node, activeDataset));
            circleEl.setAttribute('cy', node.y);

            // Update label text position
            const labelsGroup = document.getElementById('labels-group');
            const allLabels = labelsGroup.querySelectorAll('text');
            const nodeIdx = activeDataset.nodes.indexOf(node);
            if (allLabels[nodeIdx]) {
                const lx = resolveNodeXCoordinate(node, activeDataset) + 12 + (node.labelXOffset || 0);
                allLabels[nodeIdx].setAttribute('x', lx);
                allLabels[nodeIdx].setAttribute('y', node.y + 4 + (node.labelYOffset || 0));
            }

            // Redraw connected edges only
            redrawConnectedEdges(node, activeDataset);

            // Update dev panel Y display if node is selected
            const ySlider = document.getElementById('node-y-slider');
            if (ySlider && localSelectedNodeId === node.id) ySlider.value = newY;
        }

        function redrawConnectedEdges(node, activeDataset) {
            const ns = 'http://www.w3.org/2000/svg';
            const edgesGroup = document.getElementById('edges-group');
            const allPaths = edgesGroup.querySelectorAll('path');
            const nodeIdx = activeDataset.nodes.indexOf(node);

            activeDataset.edges.forEach((edge, idx) => {
                if (edge.parent !== node.id && edge.child !== node.id) return;
                const pNode = activeDataset.nodes.find(n => n.id === edge.parent);
                const cNode = activeDataset.nodes.find(n => n.id === edge.child);
                if (!pNode || !cNode) return;
                const pX = resolveNodeXCoordinate(pNode, activeDataset);
                const cX = resolveNodeXCoordinate(cNode, activeDataset);
                if (allPaths[idx]) {
                    allPaths[idx].setAttribute('d', `M ${pX} ${pNode.y} L ${cX} ${pNode.y} L ${cX} ${cNode.y}`);
                }
            });
        }

        function onNodeDragEnd(e) {
            if (!dragState) return;
            const { node, circleEl, moved } = dragState;

            circleEl.classList.remove('dragging');

            // Clear snap indicator
            const snapGroup = document.getElementById('drag-snap-group');
            if (snapGroup) snapGroup.innerHTML = '';

            document.removeEventListener('mousemove', onNodeDragMove);
            document.removeEventListener('mouseup', onNodeDragEnd);
            document.removeEventListener('touchmove', onNodeDragTouchMove);
            document.removeEventListener('touchend', onNodeDragEnd);

            if (moved) {
                // Sync root Y across both clades
                if (node.isRoot) {
                    lineagesData.sauropsida.nodes.find(n => n.isRoot).y = node.y;
                    lineagesData.synapsida.nodes.find(n => n.isRoot).y = node.y;
                }
                // Persist to masterBackingData immediately
                masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
                // Full re-render to clean up
                renderActiveCladeEngine();
                // Re-select to refresh dev panel sliders
                if (localSelectedNodeId === node.id) selectTaxonNode(node);
            } else {
                // Pure click — select node
                selectTaxonNode(node);
            }

            dragState = null;
        }

        // ══════════════════════════════════════════════════
        // UNDO / REDO STACK ENGINE
        // ══════════════════════════════════════════════════

        const UNDO_MAX = 30;
        let undoStack = [];   // array of {clade, snapshot, description}
        let redoStack = [];
        let undoStatusTimer = null;

        // Call this BEFORE any mutation to capture previous state
        function pushUndoSnapshot(description) {
            const snapshot = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            undoStack.push({ clade: currentCladeId, snapshot, description });
            if (undoStack.length > UNDO_MAX) undoStack.shift();
            redoStack = []; // clear redo on new action
            updateUndoRedoUI();
        }

        function isProfileViewActive() {
            const pw = document.getElementById('profile-view-wrapper');
            return !!(activeProfileNodeId && pw && pw.style.display !== 'none');
        }

        // ── Nav controls (zoom toolbar + pan navigator) visibility ──
        // Hidden automatically in profile view (they don't act there) AND/OR
        // manually via the compass toggle button — either reason hides them.
        let navControlsVisible = true;   // shown by default; the compass button hides them

        function applyControlsRowVisibility() {
            const statusLegend = document.getElementById('taxon-status-legend');
            if (statusLegend) statusLegend.classList.toggle('hidden', isProfileViewActive());
            const sciBar = document.getElementById('sci-bar');
            if (sciBar) sciBar.classList.toggle('hidden', isProfileViewActive());
            const controlsRow = document.getElementById('controls-row');
            if (!controlsRow) return;
            controlsRow.classList.toggle('hidden', isProfileViewActive() || !navControlsVisible);
            requestAnimationFrame(sizeTreeFrame);
        }

        // Unified legend (taxon status + lineages) — collapse / expand
        // Legend: a pop-up panel above the control row, opened from the legend button,
        // so it never takes height away from the tree frame.
        function toggleTaxonLegend(e, force) {
            if (e) e.stopPropagation();
            const legend = document.getElementById('taxon-status-legend');
            const bc = document.getElementById('bottom-controls');
            if (!legend) return;
            if (bc && legend.parentElement !== bc) bc.appendChild(legend);
            const open = force !== undefined ? force : legend.classList.contains('collapsed');
            legend.classList.toggle('collapsed', !open);
            const chip = document.getElementById('legend-chip');
            if (chip) { chip.classList.toggle('on', open); chip.setAttribute('aria-expanded', String(open)); }
            const btn = document.getElementById('tsl-toggle-btn');
            if (btn) btn.setAttribute('aria-expanded', String(open));
        }
        document.addEventListener('pointerdown', e => {
            const legend = document.getElementById('taxon-status-legend');
            if (legend && !legend.classList.contains('collapsed') && !legend.contains(e.target) && !e.target.closest('#legend-chip')) toggleTaxonLegend(null, false);
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleTaxonLegend(null, false); });
        document.addEventListener('DOMContentLoaded', () => {
            const legend = document.getElementById('taxon-status-legend'), bc = document.getElementById('bottom-controls');
            if (legend && bc && legend.parentElement !== bc) bc.appendChild(legend);
            requestAnimationFrame(() => { try { renderActiveCladeEngine(); } catch (_) { sizeTreeFrame(); } });
        });

        function toggleNavControls() {
            navControlsVisible = !navControlsVisible;
            const btn = document.getElementById('nav-controls-toggle-btn');
            if (btn) {
                btn.classList.toggle('nav-toggle-off', !navControlsVisible);
                btn.title = navControlsVisible ? 'Hide navigation controls' : 'Show navigation controls';
            }
            applyControlsRowVisibility();
        }

        // Undo/redo swap in fresh copies of the data. Re-point every open editor
        // (profile card, dev-panel profiler, spawn fine-tune) at the restored
        // nodes; otherwise they keep editing detached copies and edits vanish.
        function resyncUiAfterRestore() {
            const ds = lineagesData[currentCladeId];
            const exists = id => !!id && ds.nodes.some(n => n.id === id);
            if (spawnTargetNodeId) {
                if (exists(spawnTargetNodeId)) spawnOpenFineTune(ds.nodes.find(n => n.id === spawnTargetNodeId));
                else { spawnTargetNodeId = null; document.getElementById('spawn-fine-tune').classList.remove('visible'); }
            }
            if (isProfileViewActive()) {
                if (exists(activeProfileNodeId)) renderProfileCard(activeProfileNodeId, activeProfileClade);
                else closeProfileCard();   // the node this card showed no longer exists
                return;
            }
            if (exists(localSelectedNodeId)) {
                selectTaxonNode(ds.nodes.find(n => n.id === localSelectedNodeId));
            } else {
                localSelectedNodeId = null;
                document.getElementById("node-meta-view").innerHTML = `<div class="instructions">Click any active node vector inside the cladogram canvas to balance structural coordinates.</div>`;
                renderActiveCladeEngine();
            }
        }

        function undoAction() {
            if (undoStack.length === 0) return;
            const entry = undoStack.pop();
            // Save the correct clade's current state to redo stack (entry.clade, not currentCladeId)
            redoStack.push({
                clade: entry.clade,
                snapshot: JSON.parse(JSON.stringify(lineagesData[entry.clade])),
                description: entry.description
            });
            // Restore
            invalidateLineageColorCache();
            lineagesData[entry.clade] = JSON.parse(JSON.stringify(entry.snapshot));
            masterBackingData[entry.clade] = JSON.parse(JSON.stringify(entry.snapshot));
            // Switch tab if needed
            if (entry.clade !== currentCladeId) switchLineageTab(entry.clade);
            else resyncUiAfterRestore();
            showUndoStatus('↩ Undid: ' + entry.description);
            updateUndoRedoUI();
        }

        function redoAction() {
            if (redoStack.length === 0) return;
            const entry = redoStack.pop();
            // Save current state to undo stack
            undoStack.push({
                clade: currentCladeId,
                snapshot: JSON.parse(JSON.stringify(lineagesData[currentCladeId])),
                description: entry.description
            });
            // Restore
            lineagesData[entry.clade] = JSON.parse(JSON.stringify(entry.snapshot));
            masterBackingData[entry.clade] = JSON.parse(JSON.stringify(entry.snapshot));
            if (entry.clade !== currentCladeId) switchLineageTab(entry.clade);
            else resyncUiAfterRestore();
            showUndoStatus('↪ Redid: ' + entry.description);
            updateUndoRedoUI();
        }

        function updateUndoRedoUI() {
            const undoBtn = document.getElementById('undo-btn');
            const redoBtn = document.getElementById('redo-btn');
            if (!undoBtn || !redoBtn) return;
            undoBtn.disabled = undoStack.length === 0;
            redoBtn.disabled = redoStack.length === 0;
            undoBtn.classList.toggle('has-steps', undoStack.length > 0);
            redoBtn.classList.toggle('has-steps', redoStack.length > 0);
            undoBtn.title = undoStack.length > 0
                ? `Undo: ${undoStack[undoStack.length-1].description} (Ctrl+Z)` : 'Nothing to undo';
            redoBtn.title = redoStack.length > 0
                ? `Redo: ${redoStack[redoStack.length-1].description} (Ctrl+Y)` : 'Nothing to redo';
        }

        function showUndoStatus(msg, ms = 2500) {
            const bar = document.getElementById('undo-status-bar');
            if (!bar) return;
            bar.textContent = msg;
            bar.style.opacity = '1';
            if (undoStatusTimer) clearTimeout(undoStatusTimer);
            undoStatusTimer = setTimeout(() => { bar.style.opacity = '0'; }, ms);
        }

        // Keyboard shortcut: Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z
        document.addEventListener('keydown', (e) => {
            if (!isDevModeActive && !isSpawnModeActive) return;
            const ctrl = e.ctrlKey || e.metaKey;
            if (ctrl && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undoAction(); }
            if (ctrl && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redoAction(); }
        });

        // ══════════════════════════════════════════════════
        // SEARCH / JUMP TO ORGANISM
        // ══════════════════════════════════════════════════

        let searchResults = [];
        let searchActiveIdx = -1;
        let searchBlurTimer = null;

        function buildSearchIndex() {
            const index = [];
            ['sauropsida', 'synapsida'].forEach(clade => {
                lineagesData[clade].nodes.forEach(node => {
                    const p = node.profile || {};
                    index.push({
                        id:           node.id,
                        clade:        clade,
                        label:        node.label,
                        scientificName: p.scientificName || node.label.replace(' †',''),
                        commonName:   p.commonName || '',
                        mya:          node.mya,
                        extinct:      node.extinct || false,
                        isRoot:       node.isRoot || false,
                        // Searchable blob
                        searchBlob:   [
                            node.label,
                            p.scientificName || '',
                            p.commonName || '',
                            p.taxonomicClassification || '',
                            p.habitat || '',
                            String(node.mya)
                        ].join(' ').normalize('NFKD').toLowerCase()   // styled Unicode letters still match
                    });
                });
            });
            return index;
        }

        function highlightMatch(text, query) {
            if (!query) return escHtml(text);
            const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return escHtml(text).replace(
                new RegExp('(' + escaped + ')', 'gi'),
                '<em>$1</em>'
            );
        }

        function onSearchInput(query) {
            const clearBtn = document.getElementById('search-clear-btn');
            clearBtn.classList.toggle('visible', query.length > 0);

            if (!query.trim()) {
                closeSearchDropdown();
                return;
            }

            const q = query.trim().toLowerCase();
            const index = buildSearchIndex();
            searchResults = index.filter(item => item.searchBlob.includes(q)).slice(0, 12);
            searchActiveIdx = -1;
            renderSearchDropdown(query.trim());
        }

        function renderSearchDropdown(rawQuery) {
            const dropdown = document.getElementById('search-dropdown');
            if (searchResults.length === 0) {
                dropdown.innerHTML = `<div class="search-no-results">No organisms match "${escHtml(rawQuery)}"</div>`;
            } else {
                dropdown.innerHTML = searchResults.map((item, i) => {
                    const dotColor = item.isRoot ? '#eab308' : item.extinct ? '#ef4444' : '#10b981';
                    const cladeLabel = item.clade === 'sauropsida' ? 'SAURO' : 'SYN';
                    const displayName = highlightMatch(item.scientificName || item.label, rawQuery);
                    const sub = item.commonName
                        ? `${escHtml(item.commonName)} · ${item.mya} Mya`
                        : `${item.mya} Mya · ${item.extinct ? 'Extinct' : 'Living'}`;
                    return `<div class="search-result-item${i === searchActiveIdx ? ' active' : ''}"
                                onmousedown="selectSearchResult(${i})">
                        <div class="search-result-dot" style="background:${dotColor};"></div>
                        <div class="search-result-main">
                            <div class="search-result-label">${displayName}</div>
                            <div class="search-result-sub">${sub}</div>
                        </div>
                        <div class="search-result-clade">${cladeLabel}</div>
                    </div>`;
                }).join('');
            }
            dropdown.classList.add('open');
        }

        function onSearchKeydown(e) {
            if (!document.getElementById('search-dropdown').classList.contains('open')) return;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                searchActiveIdx = Math.min(searchActiveIdx + 1, searchResults.length - 1);
                renderSearchDropdown(document.getElementById('organism-search-input').value);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                searchActiveIdx = Math.max(searchActiveIdx - 1, 0);
                renderSearchDropdown(document.getElementById('organism-search-input').value);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const idx = searchActiveIdx >= 0 ? searchActiveIdx : 0;
                if (searchResults[idx]) selectSearchResult(idx);
            } else if (e.key === 'Escape') {
                clearSearch();
            }
        }

        function selectSearchResult(idx) {
            const result = searchResults[idx];
            if (!result) return;

            clearSearch();

            // Switch clade tab if needed
            if (result.clade !== currentCladeId) {
                switchLineageTab(result.clade);
            }

            // Small delay to allow render after tab switch
            setTimeout(() => {
                const dataset = lineagesData[result.clade];
                const node = dataset.nodes.find(n => n.id === result.id);
                if (!node) return;

                // Select the node (updates dev panel)
                selectTaxonNode(node);

                // Pulse-highlight the node circle on the canvas
                pulseSearchNode(result.id);

                // Scroll SVG canvas to centre on the node
                scrollCanvasToNode(node, result.clade);
            }, result.clade !== currentCladeId ? 120 : 0);
        }

        function pulseSearchNode(nodeId) {
            // Find the circle in the SVG and add pulse animation class
            const nodesGroup = document.getElementById('nodes-group');
            if (!nodesGroup) return;
            const circles = nodesGroup.querySelectorAll('circle');
            const dataset = lineagesData[currentCladeId];
            dataset.nodes.forEach((node, i) => {
                if (node.id === nodeId && circles[i]) {
                    circles[i].classList.add('search-highlight-pulse');
                    circles[i].addEventListener('animationend', () => {
                        circles[i].classList.remove('search-highlight-pulse');
                    }, { once: true });
                }
            });
        }

        function scrollCanvasToNode(node, clade) {
            // Centers the node using the zoom-pan transform system (replaces native scroll).
            const wrapper = document.getElementById('cladogram-view-wrapper');
            const svgEl = document.getElementById('cladogram-canvas');
            if (!wrapper || !svgEl) return;

            const dataset = lineagesData[clade];
            const nodeX = resolveNodeXCoordinate(node, dataset);
            const nodeY = node.y;

            const viewBox = svgEl.viewBox.baseVal;
            const wrapperRect = wrapper.getBoundingClientRect();
            // Base (unzoomed) scale of SVG content to wrapper pixels
            const baseScaleX = wrapperRect.width  / viewBox.width;
            const baseScaleY = wrapperRect.height / viewBox.height;
            const baseScale = Math.min(baseScaleX, baseScaleY);

            // Zoom in a bit for visibility, but don't exceed max
            const targetScale = Math.min(ZOOM_MAX, Math.max(zoomPanState.scale, 1.4));

            // Node position in wrapper-local pixels at scale=1
            const nodePixelX = nodeX * baseScale;
            const nodePixelY = nodeY * baseScale;

            // We want nodePixelX*targetScale + tx = wrapperRect.width/2
            zoomPanState.scale = targetScale;
            zoomPanState.tx = wrapperRect.width  / 2 - nodePixelX * targetScale;
            zoomPanState.ty = wrapperRect.height / 2 - nodePixelY * targetScale;

            applyZoomPanTransform(true);
        }

        function onSearchFocus() {
            if (searchBlurTimer) { clearTimeout(searchBlurTimer); searchBlurTimer = null; }
            const q = document.getElementById('organism-search-input').value;
            if (q.trim()) renderSearchDropdown(q.trim());
        }

        function onSearchBlur() {
            // Small delay so mousedown on result fires first
            searchBlurTimer = setTimeout(closeSearchDropdown, 180);
        }

        function closeSearchDropdown() {
            const dd = document.getElementById('search-dropdown');
            if (dd) dd.classList.remove('open');
            searchResults = [];
            searchActiveIdx = -1;
        }

        function clearSearch() {
            const input = document.getElementById('organism-search-input');
            const clearBtn = document.getElementById('search-clear-btn');
            if (input) input.value = '';
            if (clearBtn) clearBtn.classList.remove('visible');
            closeSearchDropdown();
        }

        // Global Ctrl+F / Cmd+F hijack to focus search
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                const input = document.getElementById('organism-search-input');
                if (input) { input.focus(); input.select(); }
            }
        });

        // ══════════════════════════════════════════════════
        // CLADE LINEAGE COLOR THEMING
        // ══════════════════════════════════════════════════

        const LINEAGE_PALETTE = [
            '#3b82f6', // blue
            '#10b981', // emerald
            '#f59e0b', // amber
            '#ec4899', // pink
            '#8b5cf6', // violet
            '#06b6d4', // cyan
            '#ef4444', // red
            '#84cc16', // lime
            '#f97316', // orange
            '#6366f1', // indigo
        ];

        let lineageColorCache = {}; // clade -> { nodeBranch, edgeBranch, colors }

        function computeLineageColorMap(activeDataset) {
            // Branch points = the first node(s) along each path from root that have
            // 2+ children (the first real evolutionary split). Single-child chains
            // (like root -> Sauropsida) are skipped so coloring starts where the
            // tree actually diverges, not at a single pass-through node.
            const cacheKey = currentCladeId + ':' + activeDataset.nodes.length + ':' + activeDataset.edges.length;
            if (lineageColorCache[cacheKey]) return lineageColorCache[cacheKey];

            const rootNode = activeDataset.nodes.find(n => n.isRoot);
            if (!rootNode) return { nodeBranch: {}, edgeBranch: {}, colors: {}, branchList: [] };

            const childrenOf = (id) => activeDataset.edges.filter(e => e.parent === id).map(e => e.child);

            // Walk down single-child chains from root until we hit the first
            // node with 2+ children — that node's children are the true branch roots.
            function findBranchPoint(startId) {
                let cur = startId;
                while (true) {
                    const kids = childrenOf(cur);
                    if (kids.length !== 1) return cur; // 0 or 2+ children: stop here
                    cur = kids[0];
                }
            }

            const branchPointId = findBranchPoint(rootNode.id);
            const branchRoots = childrenOf(branchPointId);

            const colors = {};
            branchRoots.forEach((childId, i) => {
                colors[childId] = LINEAGE_PALETTE[i % LINEAGE_PALETTE.length];
            });

            const nodeBranch = {};
            const edgeBranch = {};

            // Tag the pass-through chain from root to branchPoint with no color (neutral)
            // BFS from each branch root, tagging all descendants
            branchRoots.forEach(branchRootId => {
                const queue = [branchRootId];
                nodeBranch[branchRootId] = branchRootId;
                while (queue.length) {
                    const cur = queue.shift();
                    activeDataset.edges.forEach(e => {
                        if (e.parent === cur) {
                            const edgeKey = `${e.parent}->${e.child}`;
                            edgeBranch[edgeKey] = branchRootId;
                            if (!nodeBranch[e.child]) {
                                nodeBranch[e.child] = branchRootId;
                                queue.push(e.child);
                            }
                        }
                    });
                }
            });

            // Tag branchPoint -> branchRoot edges too
            branchRoots.forEach(branchRootId => {
                edgeBranch[`${branchPointId}->${branchRootId}`] = branchRootId;
            });

            const branchList = branchRoots.map(id => {
                const node = activeDataset.nodes.find(n => n.id === id);
                return { id, label: node ? node.label.replace(' †','') : id, color: colors[id] };
            });

            const result = { nodeBranch, edgeBranch, colors, branchList };
            lineageColorCache = { [cacheKey]: result };
            return result;
        }

        function renderLineageLegend(lineageMap, activeDataset) {
            const legend = document.getElementById('lineage-legend');
            if (!legend) return;

            const isolatedBranch = window._isolatedLineageBranch || null;

            legend.innerHTML = lineageMap.branchList.map(b => `
                <div class="lineage-legend-item${isolatedBranch && isolatedBranch !== b.id ? ' dimmed' : ''}"
                     onclick="toggleLineageIsolation('${b.id}')">
                    <span class="lineage-legend-dot" style="background:${b.color};"></span>
                    <span>${escHtml(b.label)}</span>
                </div>
            `).join('');
        }

        function toggleLineageIsolation(branchId) {
            window._isolatedLineageBranch = (window._isolatedLineageBranch === branchId) ? null : branchId;
            renderActiveCladeEngine();
        }

        function handleLineageColorToggle() {
            renderActiveCladeEngine();
        }

        // Invalidate color cache whenever topology changes (add/delete node, apply JSON, reset)
        function invalidateLineageColorCache() {
            lineageColorCache = {};
        }

        // ══════════════════════════════════════════════════
        // SPAWN MODE ENGINE
        // ══════════════════════════════════════════════════

        let isSpawnModeActive = false;
        let spawnAction = null;        // 'add' | 'label' | 'timeline'
        let spawnTargetNodeId = null;  // node currently targeted by fine-tune panel

        /* ── Toggle spawn mode on/off ── */
        function toggleSpawnMode() {
            isSpawnModeActive = !isSpawnModeActive;
            const btn  = document.getElementById('spawn-mode-btn');
            const tray = document.getElementById('spawn-tray');
            const stage = document.getElementById('zoom-pan-stage');

            btn.classList.toggle('spawn-active', isSpawnModeActive);
            tray.classList.toggle('visible', isSpawnModeActive);
            if (stage) stage.classList.toggle('spawn-mode-active', isSpawnModeActive);

            if (isSpawnModeActive && isDevModeActive) disableDevMode(); // mutually exclusive with Dev Mode
            syncEditModeUi();

            if (!isSpawnModeActive) {
                spawnAction = null;
                spawnTargetNodeId = null;
                document.querySelectorAll('.spawn-action-pill').forEach(p => p.classList.remove('pill-active'));
                document.getElementById('spawn-fine-tune').classList.remove('visible');
            }
        }

        /* ── Select an action pill ── */
        function setSpawnAction(action) {
            spawnAction = spawnAction === action ? null : action;
            document.getElementById('spawn-pill-add').classList.toggle('pill-active', spawnAction === 'add');
            document.getElementById('spawn-pill-label').classList.toggle('pill-active', spawnAction === 'label');
            document.getElementById('spawn-pill-timeline').classList.toggle('pill-active', spawnAction === 'timeline');
            if (!spawnAction) {
                spawnTargetNodeId = null;
                document.getElementById('spawn-fine-tune').classList.remove('visible');
            }
        }

        /* ── Central node-click handler for Spawn Mode ── */
        function handleSpawnNodeClick(node) {
            if (!isSpawnModeActive || !spawnAction) return;
            if (spawnAction === 'add')      spawnHandleAddDelete(node);
            else if (spawnAction === 'label')    spawnHandleLabel(node);
            else if (spawnAction === 'timeline') spawnHandleTimeline(node);
        }

        // Parse a typed age: accepts "2.5" or "2,5"; null if not a number
        function parseMyaInput(str) {
            if (str === null || str === undefined) return null;
            const v = Number(String(str).trim().replace(',', '.'));
            return (String(str).trim() === '' || isNaN(v)) ? null : v;
        }

        // Validate an age for a node under `parentNode`. Returns true if OK to use.
        function confirmAgeAgainstParent(mya, parentNode, label) {
            if (mya === null || mya < 0 || mya > timelineMaxMya()) {
                alert('Please enter an age between 0 and ' + timelineMaxMya() + ' MYA (e.g. 66 or 2.5).');
                return false;
            }
            if (parentNode && mya > parentNode.mya) {
                return confirm(`${mya} MYA is OLDER than its parent "${parentNode.label}" (${parentNode.mya} MYA).\n\n` +
                    `A descendant is normally younger than its ancestor node. Use ${mya} MYA anyway?`);
            }
            return true;
        }

        // Pick a Y for a new child that doesn't sit on top of its siblings or
        // on nodes at a similar time position.
        function findFreeChildY(parentNode, childMya) {
            const ds = lineagesData[currentCladeId];
            const cx = resolveNodeXCoordinate({ mya: childMya, x: null }, ds);
            const siblings = new Set(ds.edges.filter(e => e.parent === parentNode.id).map(e => e.child));
            const near = ds.nodes.filter(n => siblings.has(n.id) || Math.abs(resolveNodeXCoordinate(n, ds) - cx) < 140);
            for (const off of [50, -50, 90, -90, 130, -130, 170, -170, 210, -210, 250, -250]) {
                const y = parentNode.y + off;
                if (y < 160 || y > 520) continue;
                if (!near.some(n => Math.abs(n.y - y) < 24)) return y;
            }
            return Math.min(520, parentNode.y + 50);
        }

        /* ── ADD / DELETE ── */
        function spawnHandleAddDelete(clickedNode) {
            const dataset = lineagesData[currentCladeId];
            const choice = confirm(
                `Node: "${clickedNode.label}"\n\n` +
                `OK  → add a new child node under this node.\n` +
                `Cancel → delete this node (and its edges).`
            );

            if (choice) {
                const labelRaw = prompt('Label for new node:', 'New Taxon');
                const label = labelRaw === null ? '' : labelRaw.trim();
                if (!label) return;
                const myaStr = prompt('Age (MYA) for new node:', String(Math.max(0, clickedNode.mya - 20)));
                if (myaStr === null) return;
                const mya = parseMyaInput(myaStr);
                if (!confirmAgeAgainstParent(mya, clickedNode, clickedNode.label)) return;

                pushUndoSnapshot('Spawn Add: ' + label);
                invalidateLineageColorCache();

                const newId = currentCladeId.slice(0,3) + '_spawn_' + Date.now();
                const newNode = {
                    id: newId, label: label, mya: mya,
                    x: null,   // x is always derived from mya at render time — never hard-coded
                    y: findFreeChildY(clickedNode, mya),
                    extinct: false, labelYOffset: 0, labelXOffset: 0,
                    profile: {
                        scientificName: label, commonName: '', taxonomicClassification: '',
                        geologicalAge: mya + ' MYA', habitat: '', diet: '',
                        distinguishingFeatures: '', status: 'living', emoji: '🦎', images: []
                    }
                };

                dataset.nodes.push(newNode);
                dataset.edges.push({ parent: clickedNode.id, child: newId, style: 'solid' });
                masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(dataset));
                renderActiveCladeEngine();
                spawnOpenFineTune(newNode);

            } else {
                if (clickedNode.isRoot) { alert('The root node cannot be deleted.'); return; }

                const hasChildren = dataset.edges.some(e => e.parent === clickedNode.id);
                if (hasChildren) {
                    const ok = confirm(`"${clickedNode.label}" has children. Deleting it removes all descendants. Continue?`);
                    if (!ok) return;
                    const toDelete = new Set([clickedNode.id]);
                    let changed = true;
                    while (changed) {
                        changed = false;
                        dataset.edges.forEach(e => {
                            if (toDelete.has(e.parent) && !toDelete.has(e.child)) { toDelete.add(e.child); changed = true; }
                        });
                    }
                    pushUndoSnapshot('Spawn Delete tree: ' + clickedNode.id);
                    invalidateLineageColorCache();
                    dataset.nodes = dataset.nodes.filter(n => !toDelete.has(n.id));
                    dataset.edges = dataset.edges.filter(e => !toDelete.has(e.parent) && !toDelete.has(e.child));
                } else {
                    if (!confirm(`Delete "${clickedNode.label}"?\n\nOK → delete (you can Undo)\nCancel → keep it`)) return;
                    pushUndoSnapshot('Spawn Delete: ' + clickedNode.id);
                    invalidateLineageColorCache();
                    dataset.nodes = dataset.nodes.filter(n => n.id !== clickedNode.id);
                    dataset.edges = dataset.edges.filter(e => e.parent !== clickedNode.id && e.child !== clickedNode.id);
                }

                if (spawnTargetNodeId === clickedNode.id) {
                    spawnTargetNodeId = null;
                    document.getElementById('spawn-fine-tune').classList.remove('visible');
                }
                if (localSelectedNodeId === clickedNode.id) localSelectedNodeId = null;
                masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(dataset));
                renderActiveCladeEngine();
            }
        }

        /* ── LABEL NODE ── */
        function spawnHandleLabel(node) {
            const newLabel = prompt('Rename node:', node.label);
            if (newLabel === null || newLabel.trim() === '') return;
            pushUndoSnapshot('Spawn Label: ' + node.id);
            node.label = newLabel.trim();
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            renderActiveCladeEngine();
            spawnOpenFineTune(node);
        }

        /* ── ADJUST TIMELINE ──
           Only mutates node.mya and clears node.x so resolveNodeXCoordinate
           re-derives the position from the geological scale at render time.
           The timeline constants (startMya, endMya, leftMargin, rightMargin),
           zoom state, and pan transform are NEVER touched. */
        function spawnHandleTimeline(node) {
            const myaStr = prompt(
                `Timeline position for "${node.label}"\nCurrent: ${node.mya} MYA\n\nNew MYA value (higher = older):`,
                String(node.mya)
            );
            if (myaStr === null) return;
            const mya = parseMyaInput(myaStr);
            const tlDataset = lineagesData[currentCladeId];
            const tlParentEdge = tlDataset.edges.find(e => e.child === node.id);
            const tlParent = tlParentEdge ? tlDataset.nodes.find(n => n.id === tlParentEdge.parent) : null;
            if (!confirmAgeAgainstParent(mya, tlParent, node.label)) return;

            pushUndoSnapshot('Spawn Timeline: ' + node.id);
            node.mya = mya;
            node.x   = null;  // cleared — x will be computed by resolveNodeXCoordinate
            if (node.profile) node.profile.geologicalAge = mya + ' MYA';
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            renderActiveCladeEngine();
            spawnOpenFineTune(node);
        }

        /* ── Open fine-tune panel for a node ── */
        function spawnOpenFineTune(node) {
            spawnTargetNodeId = node.id;
            document.getElementById('spawn-ft-node-name').textContent = node.label;
            document.getElementById('spawn-ft-y').value   = node.y;
            document.getElementById('spawn-ft-y-val').textContent  = node.y;
            document.getElementById('spawn-ft-lx').value  = node.labelXOffset || 0;
            document.getElementById('spawn-ft-lx-val').textContent = (node.labelXOffset || 0);
            document.getElementById('spawn-ft-ly').value  = node.labelYOffset || 0;
            document.getElementById('spawn-ft-ly-val').textContent = (node.labelYOffset || 0);
            const ftEdgeHost = document.getElementById('spawn-ft-edge-style');
            ftEdgeHost.dataset.node = node.id;
            ftEdgeHost.innerHTML = edgeStyleControlsHtml(node.id);
            document.getElementById('spawn-fine-tune').classList.add('visible');
        }

        function _getSpawnTargetNode() {
            if (!spawnTargetNodeId) return null;
            return lineagesData[currentCladeId].nodes.find(n => n.id === spawnTargetNodeId) || null;
        }

        function onSpawnFtY(val) {
            const node = _getSpawnTargetNode(); if (!node) return;
            node.y = parseInt(val);
            document.getElementById('spawn-ft-y-val').textContent = val;
            if (node.isRoot) {
                lineagesData.sauropsida.nodes.find(n => n.isRoot).y = node.y;
                lineagesData.synapsida.nodes.find(n => n.isRoot).y  = node.y;
            }
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            renderActiveCladeEngine();
        }

        function onSpawnFtLx(val) {
            const node = _getSpawnTargetNode(); if (!node) return;
            node.labelXOffset = parseInt(val);
            document.getElementById('spawn-ft-lx-val').textContent = val;
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            renderActiveCladeEngine();
        }

        function onSpawnFtLy(val) {
            const node = _getSpawnTargetNode(); if (!node) return;
            node.labelYOffset = parseInt(val);
            document.getElementById('spawn-ft-ly-val').textContent = val;
            masterBackingData[currentCladeId] = JSON.parse(JSON.stringify(lineagesData[currentCladeId]));
            renderActiveCladeEngine();
        }

        // ══════════════════════════════════════════════════
        // ZOOM AND PAN — Cladogram Canvas
        // ══════════════════════════════════════════════════

        const ZOOM_MIN = 0.5;
        const ZOOM_MAX = 4;
        let zoomPanState = { scale: 1, tx: 0, ty: 0 };
        let panStart = null;        // { startX, startY, startTx, startTy }
        let zoomHintTimer = null;
        let isPanZoomLocked = true; // locked by default — page scrolls normally until user opts in

        const ICON_LOCK_CLOSED = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="9" rx="2"></rect><path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"></path></svg>';
        const ICON_LOCK_OPEN = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="9" rx="2"></rect><path d="M7.5 11V7.5a4.5 4.5 0 0 1 8.5-2"></path></svg>';

        function toggleZoomPanLock() {
            isPanZoomLocked = !isPanZoomLocked;
            const btn = document.getElementById('zoom-lock-btn');
            const badge = document.getElementById('pan-locked-badge');
            const stage = getStage();
            const container = document.querySelector('.canvas-container');

            if (isPanZoomLocked) {
                btn.classList.remove('unlocked');
                btn.innerHTML = ICON_LOCK_CLOSED;
                btn.title = 'Enable pan & zoom';
                if (stage) stage.classList.add('locked');
                if (container) container.classList.remove('zoom-pan-active');
                if (badge) {
                    badge.classList.add('visible');
                    setTimeout(() => badge.classList.remove('visible'), 1600);
                }
                panStart = null;
            } else {
                btn.classList.add('unlocked');
                btn.innerHTML = ICON_LOCK_OPEN;
                btn.title = 'Lock pan & zoom';
                if (stage) stage.classList.remove('locked');
                if (container) container.classList.add('zoom-pan-active');
                showZoomHint();
            }
        }

        function getStage() { return document.getElementById('zoom-pan-stage'); }

        function applyZoomPanTransform(animate) {
            const stage = getStage();
            if (!stage) return;
            stage.classList.toggle('no-transition', !animate);
            stage.style.transform =
                `translate(${zoomPanState.tx}px, ${zoomPanState.ty}px) scale(${zoomPanState.scale})`;
            const pctLabel = document.getElementById('zoom-pct-label');
            if (pctLabel) pctLabel.textContent = Math.round(zoomPanState.scale * 100) + '%';
        }

        // A saved page can carry a stale zoom / "unlocked" look from the moment it was exported.
        // Make the view, lock button and touch behaviour match the real state on every load.
        function syncZoomPanUI() {
            applyZoomPanTransform(false);
            const btn = document.getElementById('zoom-lock-btn');
            if (btn) {
                btn.classList.toggle('unlocked', !isPanZoomLocked);
                btn.innerHTML = isPanZoomLocked ? ICON_LOCK_CLOSED : ICON_LOCK_OPEN;
                btn.title = isPanZoomLocked ? 'Enable pan & zoom' : 'Lock pan & zoom';
            }
            const stage = getStage(); if (stage) stage.classList.toggle('locked', isPanZoomLocked);
            const container = document.querySelector('.canvas-container');
            if (container) container.classList.toggle('zoom-pan-active', !isPanZoomLocked);
        }
        syncZoomPanUI();

        function zoomCanvas(factor, centerX, centerY) {
            const wrapper = document.getElementById('cladogram-view-wrapper');
            const rect = wrapper.getBoundingClientRect();
            const cx = centerX !== undefined ? centerX - rect.left : rect.width / 2;
            const cy = centerY !== undefined ? centerY - rect.top  : rect.height / 2;

            const prevScale = zoomPanState.scale;
            let newScale = prevScale * factor;
            newScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, newScale));
            const appliedFactor = newScale / prevScale;

            // Keep the point under the cursor/finger stationary while zooming
            zoomPanState.tx = cx - (cx - zoomPanState.tx) * appliedFactor;
            zoomPanState.ty = cy - (cy - zoomPanState.ty) * appliedFactor;
            zoomPanState.scale = newScale;

            applyZoomPanTransform(true);
        }

        function resetZoomPan() {
            zoomPanState = { scale: 1, tx: 0, ty: 0 };
            applyZoomPanTransform(true);
        }

        function showZoomHint() {
            const hint = document.getElementById('zoom-hint');
            if (!hint) return;
            hint.classList.add('visible');
            if (zoomHintTimer) clearTimeout(zoomHintTimer);
            zoomHintTimer = setTimeout(() => hint.classList.remove('visible'), 2200);
        }

        // ── Mouse wheel zoom (desktop / trackpad) ──────────────────────────
        function onCanvasWheel(e) {
            // Only act when hovering the cladogram view (not profile card)
            if (document.getElementById('cladogram-view-wrapper').style.display === 'none') return;
            if (isPanZoomLocked) return; // let the page scroll normally while locked
            e.preventDefault();
            const factor = e.deltaY < 0 ? 1.1 : 0.9;
            zoomCanvas(factor, e.clientX, e.clientY);
        }

        // ── Mouse drag pan (desktop) ────────────────────────────────────────
        function onCanvasMouseDown(e) {
            if (document.getElementById('cladogram-view-wrapper').style.display === 'none') return;
            if (isPanZoomLocked) return; // pan disabled while locked
            // Don't pan if clicking a node (dragState/context menu handle that),
            // or if currently dragging a node
            if (dragState) return;
            if (e.target.closest && e.target.closest('.cladogram-node, .node-hit, .taxon-node-label')) return;
            if (e.button !== 0) return;

            panStart = {
                startX: e.clientX, startY: e.clientY,
                startTx: zoomPanState.tx, startTy: zoomPanState.ty
            };
            getStage().classList.add('panning');
            document.addEventListener('mousemove', onCanvasMouseMove);
            document.addEventListener('mouseup', onCanvasMouseUp);
        }

        function onCanvasMouseMove(e) {
            if (!panStart) return;
            zoomPanState.tx = panStart.startTx + (e.clientX - panStart.startX);
            zoomPanState.ty = panStart.startTy + (e.clientY - panStart.startY);
            applyZoomPanTransform(false);
        }

        function onCanvasMouseUp() {
            panStart = null;
            const stage = getStage();
            if (stage) stage.classList.remove('panning');
            document.removeEventListener('mousemove', onCanvasMouseMove);
            document.removeEventListener('mouseup', onCanvasMouseUp);
        }

        // ── Touch: single-finger pan + double-tap reset (pinch-zoom removed — use the arrow navigator instead) ───────
        let lastTapTime = 0;

        function onCanvasTouchStart(e) {
            if (document.getElementById('cladogram-view-wrapper').style.display === 'none') return;

            if (e.touches.length === 1) {
                // Taps on nodes/labels/the peek card are handled by the node-focus code
                if (e.target.closest && e.target.closest('.cladogram-node, .node-hit, .taxon-node-label, .sci-hit, #node-peek')) { lastTapTime = 0; return; }
                // Double-tap-to-reset always available
                const now = Date.now();
                if (now - lastTapTime < 320) {
                    resetZoomPan();
                    lastTapTime = 0;
                    return;
                }
                lastTapTime = now;

                // Single-finger pan is disabled while locked — this is the
                // "swipe moves the whole cladogram" issue; locking restores
                // normal single-finger page scroll behaviour.
                if (isPanZoomLocked) return;

                // Don't pan if touching a node (handled by node drag system)
                if (e.target.closest && e.target.closest('.cladogram-node, .node-hit, .taxon-node-label')) return;
                if (dragState) return;

                panStart = {
                    startX: e.touches[0].clientX, startY: e.touches[0].clientY,
                    startTx: zoomPanState.tx, startTy: zoomPanState.ty
                };
                showZoomHint();
            }
        }

        function onCanvasTouchMove(e) {
            if (document.getElementById('cladogram-view-wrapper').style.display === 'none') return;
            if (e.touches.length === 1 && panStart) {
                e.preventDefault();
                zoomPanState.tx = panStart.startTx + (e.touches[0].clientX - panStart.startX);
                zoomPanState.ty = panStart.startTy + (e.touches[0].clientY - panStart.startY);
                applyZoomPanTransform(false);
            }
        }

        function onCanvasTouchEnd(e) {
            if (document.getElementById('cladogram-view-wrapper').style.display === 'none') return;
            if (e.touches.length === 0) panStart = null;
        }

        // ── Small arrow-pad navigator — pan the cladogram with discrete taps.
        // Works regardless of the pan/zoom lock state, since a button press
        // (unlike a swipe) can't be confused with normal page scrolling. ──
        const PAN_STEP = 90;
        function panCladogram(direction) {
            const deltas = { up: [0, PAN_STEP], down: [0, -PAN_STEP], left: [PAN_STEP, 0], right: [-PAN_STEP, 0] };
            const d = deltas[direction];
            if (!d) return;
            zoomPanState.tx += d[0];
            zoomPanState.ty += d[1];
            applyZoomPanTransform(true);
        }

        // ── Double-click reset (desktop) ────────────────────────────────────
        function onCanvasDoubleClick(e) {
            if (e.target.closest && e.target.closest('.cladogram-node, .node-hit, .taxon-node-label')) return;
            resetZoomPan();
        }


        // ══════════════════════════════════════════════════
        // NODE FOCUS — tap a node: zoom to it, slide in its profile card
        // ══════════════════════════════════════════════════
        let nodePeekId = null;          // id of the node whose card is open
        let nodePeekPrevView = null;    // view to return to when the card closes
        const PEEK_ZOOM = 2.4;

        function isNarrowLayout() { return window.matchMedia('(max-width: 760px)').matches; }

        function animateStageTo(scale, tx, ty) {
            const stage = getStage();
            if (!stage) return;
            zoomPanState = { scale, tx, ty };
            stage.classList.add('focus-anim');
            applyZoomPanTransform(true);
            clearTimeout(animateStageTo._t);
            animateStageTo._t = setTimeout(() => stage.classList.remove('focus-anim'), 700);
        }

        // Centre the node in the visible part of the tree frame (left of the card on wide screens).
        function focusOnNode(node) {
            const svg = document.getElementById('cladogram-canvas');
            const wrapper = document.getElementById('cladogram-view-wrapper');
            if (!svg || !wrapper || wrapper.style.display === 'none') return;
            const ctm = svg.getScreenCTM();
            if (!ctm) return;
            const cx = resolveNodeXCoordinate(node, lineagesData[currentCladeId]);
            const screenX = cx * ctm.a + node.y * ctm.c + ctm.e;
            const screenY = cx * ctm.b + node.y * ctm.d + ctm.f;
            const r = wrapper.getBoundingClientRect();
            const { scale, tx, ty } = zoomPanState;
            const ux = (screenX - r.left - tx) / scale;   // position at scale 1, no pan
            const uy = (screenY - r.top - ty) / scale;
            let visRight = r.right;
            if (!isNarrowLayout()) {
                const peek = document.getElementById('node-peek');
                const pw = peek ? peek.offsetWidth + 28 : 0;
                visRight = Math.min(r.right, window.innerWidth - pw);
                if (visRight - r.left < r.width * 0.35) visRight = r.right;
            }
            const targetX = (visRight - r.left) / 2;
            const targetY = r.height / 2;
            const S = Math.min(ZOOM_MAX, PEEK_ZOOM * (isNarrowLayout() ? 1.15 : 1));
            animateStageTo(S, targetX - ux * S, targetY - uy * S);
        }

        function peekRow(label, value) {
            if (value === undefined || value === null || String(value).trim() === '') return '';
            return `<div class="np-row"><span class="np-k">${label}</span><span class="np-v">${escHtml(String(value).trim())}</span></div>`;
        }

        function buildNodePeekHtml(node) {
            const p = node.profile || {};
            const status = p.status || (node.extinct ? 'extinct' : 'living');
            const statusText = status === 'extinct' ? 'Extinct' : status === 'extant_extinct' ? 'Extant + Extinct' : 'Extant';
            const src = (p.images && p.images[0]) ? buildImageUrl(p.images[0]) : '';
            const anc = getAncestorNode(node.id, currentCladeId);
            const plain = String(node.label || '').replace(/\s*†+\s*$/u, '').trim();
            const extinctRow = status === 'extinct' && p.extinctionMya ? peekRow('Extinct by', p.extinctionMya + ' Mya') : '';
            const features = (p.distinguishingFeatures || '').trim();
            return `
            <div class="np-head">
                <div class="np-titles">
                    <div class="np-eyebrow">${escHtml(currentCladeId === 'synapsida' ? 'Synapsida' : 'Sauropsida')} · ${escHtml(String(node.mya))} Mya</div>
                    <div class="np-title">${escHtml(plain)}</div>
                </div>
                <button type="button" class="np-close" aria-label="Close" onclick="closeNodePeek(true)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button>
            </div>
            <div class="np-body">
                <div class="np-media">${src
                    ? `<img src="${escHtml(src)}" alt="${escHtml(plain)}" loading="lazy" onerror="this.parentNode.classList.add('np-media-empty');this.remove();">`
                    : ''}<div class="np-emoji">${escHtml(p.emoji || '\u{1F98E}')}</div></div>
                <div class="np-names">
                    ${p.scientificName ? `<div class="np-sci">${escHtml(p.scientificName)}</div>` : ''}
                    ${p.commonName ? `<div class="np-common">${escHtml(p.commonName)}</div>` : ''}
                    <span class="np-status np-status-${status}">${statusText}</span>
                </div>
                <div class="np-rows">
                    ${peekRow('Age', p.geologicalAge || (node.mya + ' MYA'))}
                    ${extinctRow}
                    ${peekRow('Classification', p.taxonomicClassification)}
                    ${peekRow('Habitat', p.habitat)}
                    ${peekRow('Diet', p.diet)}
                    ${peekRow('Ancestor', anc ? String(anc.label).replace(/\s*†+\s*$/u, '') : p.ancestor)}
                </div>
                ${features ? `<div class="np-feat-h">Distinguishing features</div><div class="np-feat">${escHtml(features)}</div>` : ''}
                ${sciPeekHtml(node)}
            </div>
            <div class="np-actions">
                <button type="button" class="np-btn np-btn-primary" onclick="openNodePeekFullProfile()">Full profile</button>
                <button type="button" class="np-btn" onclick="closeNodePeek(true)">Back to tree</button>
            </div>`;
        }

        function placeNodePeek(peek) {
            if (isNarrowLayout()) {
                // Phones: the card fills the space under the tree so the zoomed node stays visible.
                const w = document.getElementById('cladogram-view-wrapper').getBoundingClientRect();
                const top = Math.max(70, Math.min(w.bottom + 10, window.innerHeight * 0.5));
                peek.style.top = top + 'px';
            } else {
                const hdr = document.querySelector('header');
                peek.style.top = ((hdr ? hdr.getBoundingClientRect().bottom : 0) + 14) + 'px';
            }
        }

        // Size each image box to its picture's own proportions.
        function fitImageBox(img) {
            const box = img.closest('#node-peek .np-media, .pcf-img-frame');
            if (!box || !img.naturalWidth || !img.naturalHeight) return;
            box.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
            box.classList.add('fit-img');
        }
        document.addEventListener('load', e => {
            if (e.target && e.target.tagName === 'IMG') fitImageBox(e.target);
        }, true);
        new MutationObserver(muts => {
            for (const m of muts) for (const n of m.addedNodes) {
                if (n.nodeType !== 1) continue;
                const imgs = n.tagName === 'IMG' ? [n] : n.querySelectorAll ? n.querySelectorAll('img') : [];
                for (const im of imgs) if (im.complete && im.naturalWidth) fitImageBox(im);
            }
        }).observe(document.documentElement, { childList: true, subtree: true });

        // ── Credits card
        function toggleCredits(e, force) {
            if (e) e.stopPropagation();
            const card = document.getElementById('credits-card'), btn = document.getElementById('credits-btn');
            if (!card || !btn) return;
            const open = force !== undefined ? force : card.hidden;
            if (card.parentElement !== document.body) document.body.appendChild(card);
            if (open) {
                const hb = btn.getBoundingClientRect();
                card.hidden = false;
                const cw = card.offsetWidth;
                card.style.top = (hb.bottom + 10) + 'px';
                card.style.right = 'auto';
                card.style.left = Math.max(10, Math.min(window.innerWidth - cw - 10, hb.right - cw)) + 'px';
            }
            card.hidden = !open;
            btn.setAttribute('aria-expanded', String(open));
        }
        document.addEventListener('pointerdown', e => {
            const card = document.getElementById('credits-card');
            if (card && !card.hidden && !card.contains(e.target) && !e.target.closest('#credits-btn')) toggleCredits(null, false);
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleCredits(null, false); });

        // Shrink the tree frame beside the card (wide screens) and re-fit the timeline to it.
        function setPeekDocked(on) {
            if (document.body.classList.contains('peek-docked') === on) return;
            document.body.classList.toggle('peek-docked', on);
            try { renderActiveCladeEngine(); } catch (_) { sizeTreeFrame(); }
        }

        function openNodePeek(node) {
            if (!node) return;
            if (nodePeekId === node.id && document.getElementById('node-peek')?.classList.contains('open')) {
                focusOnNode(node);              // same node again: just re-centre
                return;
            }
            if (!nodePeekId) nodePeekPrevView = { ...zoomPanState };
            let peek = document.getElementById('node-peek');
            if (!peek) {
                peek = document.createElement('aside');
                peek.id = 'node-peek';
                peek.setAttribute('role', 'dialog');
                peek.setAttribute('aria-label', 'Taxon profile');
                peek.addEventListener('mousedown', e => e.stopPropagation());
                peek.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
                document.body.appendChild(peek);
            }
            nodePeekId = node.id;
            peek.innerHTML = buildNodePeekHtml(node);
            peek.scrollTop = 0;
            placeNodePeek(peek);
            setPeekDocked(!isNarrowLayout());
            requestAnimationFrame(() => {
                peek.classList.add('open');
                focusOnNode(node);
            });
        }

        function closeNodePeek(restoreView) {
            const peek = document.getElementById('node-peek');
            if (peek) {
                peek.classList.remove('open');
                setTimeout(() => { if (!peek.classList.contains('open')) peek.remove(); }, 400);
            }
            setPeekDocked(false);
            if (nodePeekId && restoreView && nodePeekPrevView) {
                const v = nodePeekPrevView;
                animateStageTo(v.scale, v.tx, v.ty);
            }
            nodePeekId = null;
            nodePeekPrevView = null;
        }

        function openNodePeekFullProfile() {
            const id = nodePeekId;
            if (!id) return;
            const prev = nodePeekPrevView;
            closeNodePeek(false);
            if (prev) { zoomPanState = { ...prev }; applyZoomPanTransform(false); }
            localSelectedNodeId = id;
            allocateProfileTab();
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nodePeekId) closeNodePeek(true);
        });
        // Tapping empty tree space closes the card (a drag to pan does not).
        (function () {
            let down = null;
            document.addEventListener('pointerdown', (e) => {
                down = (e.target.closest && e.target.closest('#cladogram-view-wrapper')) ? { x: e.clientX, y: e.clientY } : null;
            }, true);
            document.addEventListener('pointerup', (e) => {
                if (!down || !nodePeekId) return;
                const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6;
                const onNode = e.target.closest && e.target.closest('.cladogram-node, .node-hit, .taxon-node-label, .sci-hit');
                down = null;
                if (!moved && !onNode) closeNodePeek(true);
            }, true);
        })();
        window.addEventListener('resize', () => {
            const peek = document.getElementById('node-peek');
            if (peek && nodePeekId) {
                placeNodePeek(peek);
                document.body.classList.toggle('peek-docked', !isNarrowLayout());
                const n = lineagesData[currentCladeId].nodes.find(x => x.id === nodePeekId);
                if (n) focusOnNode(n);
            }
        });


        // ══════════════════════════════════════════════════
        // SCIENCE LAYERS — key traits, skull types, mass extinctions,
        // time ranges, body size
        // ══════════════════════════════════════════════════
        const SKULL_TYPES = {
            anapsid:   { name: 'Anapsid',   openings: 0, note: 'No opening in the skull behind the eye. Seen in the earliest amniotes.' },
            synapsid:  { name: 'Synapsid',  openings: 1, note: 'One opening low behind the eye, used for jaw muscles. This is the line that leads to mammals.' },
            diapsid:   { name: 'Diapsid',   openings: 2, note: 'Two openings behind the eye. Shared by lizards, snakes, tuatara, crocodiles, dinosaurs and birds.' },
            euryapsid: { name: 'Euryapsid', openings: 3, note: 'A single high opening: a diapsid skull that lost its lower opening (ichthyosaurs, plesiosaurs).' },
            turtle:    { name: 'Anapsid-like', openings: 0, note: 'Turtles have no openings, but they descend from diapsids: the openings closed again later.' }
        };

        // Keyed by node id. trait = what evolved on the branch leading to this group.
        // size = body length of the representative genus shown on the card.
        const SCI_DATA = {
            // ── shared root
            'root': { trait: { short: 'Amniotic egg', name: 'Amniotic egg', note: 'An egg with its own water supply and protective membranes (amnion, chorion, allantois). Reproduction no longer needed open water.' },
                      skull: 'anapsid', size: { m: 0.2, ref: 'Hylonomus' } },
            // ── Sauropsida
            's_sauropsida': { trait: { short: 'β-keratin scales', name: 'Beta-keratin scales', note: 'Tough scales made of beta-keratin, a protein found only in reptiles and birds (it later built feathers too).' },
                      skull: 'anapsid', size: { m: 0.3, ref: 'Captorhinus' } },
            's_diapsida': { trait: { short: 'Two skull openings', name: 'Diapsid skull', note: 'Two openings behind each eye gave jaw muscles more room to attach and bulge.' },
                      skull: 'diapsid', size: { m: 0.4, ref: 'Petrolacosaurus' } },
            's_rhynchocephalia': { trait: { short: 'Teeth fused to jaw', name: 'Acrodont teeth', note: 'Teeth fused to the top of the jaw bone, with a beak-like tip. The tuatara of New Zealand is the only survivor.' },
                      skull: 'diapsid', size: { m: 0.6, ref: 'Sphenodon (tuatara)' } },
            's_squamata': { trait: { short: 'Flexible skull', name: 'Kinetic skull', note: 'Loosely joined skull bones let the jaws open very wide; snakes took this furthest.' },
                      skull: 'diapsid', skullNote: 'Diapsid, with the lower bar lost so the skull can flex.', size: { m: 2, ref: 'Najash' } },
            's_archosauromorpha': { trait: { short: 'Teeth in sockets', name: 'Thecodont teeth', note: 'Teeth set in deep sockets, plus an extra opening in front of the eye (antorbital fenestra).' },
                      skull: 'diapsid', size: { m: 0.6, ref: 'Euparkeria' } },
            's_crocodilia': { trait: { short: 'Bony palate', name: 'Secondary palate and armour', note: 'A bony roof separating the nose from the mouth (breathing with a mouthful of prey) and bony armour plates.' },
                      skull: 'diapsid', size: { m: 1.2, ref: 'Hesperosuchus' } },
            's_dinosauria': { trait: { short: 'Upright legs', name: 'Upright limbs', note: 'Legs held straight under the body, with an open hip socket. Efficient walking and running.' },
                      skull: 'diapsid', size: { m: 1, ref: 'Eoraptor' } },
            'sau_spawn_1782192188359': { trait: { short: 'Flight feathers', name: 'Asymmetric flight feathers', note: 'Feathers with an uneven vane, shaped like an aerofoil, a sign of flight ability.' },
                      skull: 'diapsid', size: { m: 0.5, ref: 'Archaeopteryx' } },
            'sau_spawn_1782192285452': { trait: { short: 'Very long neck', name: 'Long neck, pillar legs', note: 'A very long neck for high browsing and column-like legs to carry an enormous body.' },
                      skull: 'diapsid', size: { m: 21, ref: 'Brachiosaurus' } },
            'sau_spawn_1782192410213': { trait: { short: 'Plates & spikes', name: 'Back plates and tail spikes', note: 'Two rows of bony plates along the back and a spiked tail (thagomizer) for defence.' },
                      skull: 'diapsid', size: { m: 9, ref: 'Stegosaurus' } },
            'sau_spawn_1789322951931': { trait: { short: 'Shell', name: 'Bony shell', note: 'A shell built from broadened ribs and backbone, fused with bony plates.' },
                      skull: 'turtle', size: { m: 1, ref: 'Proganochelys' } },
            's_ichthyosauria': { trait: { short: 'Fish-like body', name: 'Streamlined body, live birth', note: 'Flippers, a tail fin and live birth. A reptile shaped like a dolphin by convergent evolution.' },
                      skull: 'euryapsid', size: { m: 2, ref: 'Ichthyosaurus' } },
            'sau_spawn_1792165495180': { trait: { short: 'Toothless beak', name: 'Toothless beak', note: 'A light, toothless beak and a short fused tail. Birds are the dinosaurs that survived.' },
                      skull: 'diapsid', skullNote: 'Diapsid, heavily modified and lightened.', size: { m: 0.3, ref: 'Asteriornis' } },
            'sau_spawn_1792165679248': { trait: { short: 'Huge skull', name: 'Massive skull, tiny arms', note: 'A deep, powerful skull with bone-crushing bite and very short two-fingered arms.' },
                      skull: 'diapsid', size: { m: 12, ref: 'Tyrannosaurus rex' } },
            // ── Synapsida
            'syn_synapsida': { trait: { short: 'One skull opening', name: 'Synapsid skull', note: 'A single opening low behind each eye. Every mammal, including you, still carries this design.' },
                      skull: 'synapsid', size: { m: 0.5, ref: 'Archaeothyris' } },
            'syn_pelycosauria': { trait: { short: 'Back sail', name: 'Sail of long spines', note: 'Some, like Dimetrodon, grew a tall sail of spines, probably for display or warming up.' },
                      skull: 'synapsid', size: { m: 3, ref: 'Dimetrodon' } },
            'syn_therapsida': { trait: { short: 'Varied teeth', name: 'Upright limbs, varied teeth', note: 'Legs moved more under the body and teeth split into incisors, large canines and cheek teeth.' },
                      skull: 'synapsid', size: { m: 3.5, ref: 'Inostrancevia' } },
            'syn_spawn_1789286049942': { trait: { short: 'Hair & milk', name: 'Hair, milk, three ear bones', note: 'Hair, mammary glands, and three tiny middle-ear bones that were once jaw bones.' },
                      skull: 'synapsid', skullNote: 'Synapsid: the opening has merged with the eye socket.', size: { m: 0.1, ref: 'Morganucodon' } },
            'syn_spawn_1789286260328': { trait: { short: 'Placenta', name: 'Long pregnancy with placenta', note: 'Young grow for a long time inside the mother, fed through a placenta.' },
                      skull: 'synapsid', skullNote: 'Synapsid: the opening has merged with the eye socket.', size: { m: 0.1, ref: 'Eomaia' } },
            'syn_spawn_1789288818622': { trait: { short: 'Pouch', name: 'Short pregnancy, pouch', note: 'Tiny young are born early and finish growing attached to a teat, often in a pouch.' },
                      skull: 'synapsid', skullNote: 'Synapsid: the opening has merged with the eye socket.', size: { m: 0.75, ref: 'Didelphis (opossum)' } }
        };

        const MASS_EXTINCTIONS = [
            { age: 252, short: 'End-Permian', name: 'End-Permian extinction (~252 Mya)',
              note: 'The largest mass extinction: roughly 80–90% of marine species and most land vertebrates died out, linked to huge volcanic eruptions in Siberia. Pelycosaurs and many therapsids vanished.' },
            { age: 201, short: 'End-Triassic', name: 'End-Triassic extinction (~201 Mya)',
              note: 'About three-quarters of species were lost as volcanism tore Pangaea apart. Many early archosaurs disappeared, leaving the way open for dinosaurs.' },
            { age: 66, short: 'K–Pg', name: 'End-Cretaceous (K–Pg) extinction (66 Mya)',
              note: 'An asteroid hit Chicxulub, Mexico, and about 75% of species died, including all non-bird dinosaurs. Birds, mammals, crocodiles, turtles and lizards survived.' }
        ];

        const SCI_LAYER_DEFAULTS = { traits: true, extinctions: true, ranges: false };
        let sciLayers = { ...SCI_LAYER_DEFAULTS };
        try { Object.assign(sciLayers, JSON.parse(localStorage.getItem('amniotix-nexus:sci-layers') || '{}')); } catch (_) {}

        function sciDataFor(node) {
            return node ? (SCI_DATA[node.id] || (node.isRoot ? SCI_DATA.root : null)) : null;
        }

        function syncSciBar() {
            document.querySelectorAll('#sci-bar .sci-chip[data-layer]').forEach(b => {
                const on = !!sciLayers[b.dataset.layer];
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', String(on));
            });
        }

        function toggleSciLayer(name) {
            sciLayers[name] = !sciLayers[name];
            try { localStorage.setItem('amniotix-nexus:sci-layers', JSON.stringify(sciLayers)); } catch (_) {}
            showUndoStatus(({ traits: 'Key traits', extinctions: 'Mass extinctions', ranges: 'Time ranges' })[name] + (sciLayers[name] ? ' on' : ' off'));
            syncSciBar();
            renderScienceLayers(lineagesData[currentCladeId]);
        }

        function sciAgeX(age, ds) {
            const connectPinsOn = document.getElementById('connect-pins')?.checked;
            if (connectPinsOn && ds.markers) {
                const exact = ds.markers.find(m => m.age === age);
                if (exact && exact.x != null) return sxX(exact.x);
                const sorted = [...ds.markers].sort((a, b) => b.age - a.age);
                for (let i = 0; i < sorted.length - 1; i++) {
                    if (sorted[i].age >= age && sorted[i + 1].age <= age) {
                        const t = (sorted[i].age - age) / (sorted[i].age - sorted[i + 1].age);
                        return sxX(sorted[i].x + t * (sorted[i + 1].x - sorted[i].x));
                    }
                }
            }
            return getXCoordinate(age);
        }

        function sciGroup(id, beforeId) {
            const svg = document.getElementById('cladogram-canvas');
            let g = document.getElementById(id);
            if (!g) {
                g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.id = id;
                const ref = beforeId ? document.getElementById(beforeId) : null;
                if (ref) svg.insertBefore(g, ref); else svg.appendChild(g);
            }
            g.innerHTML = '';
            return g;
        }

        // Dev Mode / Spawn Mode: science overlays and labels stop catching taps so
        // node dragging, spawning and editing behave exactly as before.
        function syncEditModeUi() {
            const svg = document.getElementById('cladogram-canvas');
            const editing = !!(isDevModeActive || isSpawnModeActive);
            if (svg) svg.classList.toggle('edit-mode', editing);
            if (editing) {
                if (nodePeekId) closeNodePeek(true);
                document.getElementById('sci-pop')?.classList.remove('open');
            }
        }

        function renderScienceLayers(ds) {
            const svg = document.getElementById('cladogram-canvas');
            if (!svg || !ds) return;
            syncEditModeUi();
            const ns = 'http://www.w3.org/2000/svg';
            const under = sciGroup('sci-under-group', 'edges-group');
            const over = sciGroup('sci-over-group', 'drag-snap-group');
            const el = (tag, attrs, parent) => {
                const e = document.createElementNS(ns, tag);
                for (const k in attrs) e.setAttribute(k, attrs[k]);
                parent.appendChild(e);
                return e;
            };
            // phones show the tree small: give the diamonds and extinction lines bigger tap areas
            const narrow = (document.getElementById('cladogram-view-wrapper')?.clientWidth || 1000) < 600;
            const TRAIT_HIT_R = narrow ? 24 : 14;
            const lineageMap = computeLineageColorMap(ds);
            const colorOf = id => (lineageMap.nodeBranch[id] && lineageMap.colors[lineageMap.nodeBranch[id]]) || '#9ca3af';
            const byId = id => ds.nodes.find(n => n.id === id);

            // Time ranges: first appearance → extinction (or today)
            if (sciLayers.ranges) {
                ds.nodes.forEach(n => {
                    const st = (n.profile && n.profile.status) || (n.extinct ? 'extinct' : 'living');
                    const end = st === 'extinct' ? Math.max(0, +(n.profile && n.profile.extinctionMya) || 0) : 0;
                    const x1 = resolveNodeXCoordinate(n, ds), x2 = sciAgeX(Math.min(end, n.mya), ds);
                    if (x2 - x1 < 1) return;
                    el('rect', { x: x1, y: n.y - 4, width: x2 - x1, height: 8, rx: 4,
                        class: 'sci-range' + (st === 'extinct' ? ' sci-range-ended' : ''),
                        style: `--range-color:${colorOf(n.id)}` }, under);
                    if (st === 'extinct') el('line', { x1: x2, y1: n.y - 7, x2: x2, y2: n.y + 7, class: 'sci-range-end', style: `--range-color:${colorOf(n.id)}` }, under);
                });
            }

            // Mass extinctions
            if (sciLayers.extinctions) {
                MASS_EXTINCTIONS.forEach((ev, i) => {
                    const x = sciAgeX(ev.age, ds);
                    const g = el('g', { class: 'sci-ext sci-hit', 'data-kind': 'extinction', 'data-i': i }, under);
                    el('line', { x1: x, y1: GUIDE_LINE_TOP + 46, x2: x, y2: GUIDE_LINE_BOTTOM, class: 'sci-ext-line' }, g);
                    el('line', { x1: x, y1: GUIDE_LINE_TOP + 46, x2: x, y2: GUIDE_LINE_BOTTOM, class: 'sci-ext-hit', style: narrow ? 'stroke-width:30px' : '' }, g);
                    const label = ev.short;
                    const w = label.length * 5.6 + 12;
                    el('rect', { x: x - w / 2, y: GUIDE_LINE_BOTTOM - 16, width: w, height: 15, rx: 7.5, class: 'sci-ext-pill' }, g);
                    const t = el('text', { x: x, y: GUIDE_LINE_BOTTOM - 5.5, 'text-anchor': 'middle', class: 'sci-ext-text' }, g);
                    t.textContent = label;
                    g.addEventListener('mousedown', e => { e.stopPropagation(); showSciPop(e, ev.name, ev.note, '#ef4444'); });
                });
            }

            // Key traits on the branch leading to each group
            if (sciLayers.traits) {
                const place = [];
                ds.nodes.forEach(n => {
                    const d = sciDataFor(n);
                    if (!d || !d.trait) return;
                    const cx = resolveNodeXCoordinate(n, ds);
                    const inEdge = ds.edges.find(e => e.child === n.id);
                    const parent = inEdge ? byId(inEdge.parent) : null;
                    // candidate label spots, best first: [x, y, anchor]
                    let mx, my, spots;
                    if (!parent) {
                        mx = cx - 16; my = n.y;
                        spots = [[mx - 4, n.y - 28, 'start'], [mx - 6, n.y + 3, 'end'], [mx - 4, n.y - 40, 'start'], [mx, n.y + 15, 'middle']];
                    } else {
                        const px = resolveNodeXCoordinate(parent, ds);
                        const dy = n.y - parent.y;
                        if (Math.abs(dy) >= 18) {
                            mx = cx; my = parent.y + dy / 2;
                            spots = [[cx - 8, my + 3, 'end'], [cx + 8, my + 3, 'start'], [cx - 8, my - 7, 'end'], [cx - 8, my + 13, 'end'], [cx + 8, my - 7, 'start'], [cx + 8, my + 13, 'start']];
                        } else {
                            mx = Math.max(px + 6, cx - 18); my = parent.y;
                            spots = [[mx, my - 8, 'middle'], [mx, my + 14, 'middle'], [mx - 8, my + 3, 'end']];
                        }
                    }
                    place.push({ n, d, mx, my, spots });
                });
                // things a trait label must not cover: taxon names, node dots, other trait labels
                const boxes = [];
                const pad = (b, p) => ({ x: b.x - p, y: b.y - p, w: b.width + 2 * p, h: b.height + 2 * p });
                const hits = (a) => boxes.some(b => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y);
                svg.querySelectorAll('#labels-group > text, #nodes-group > circle.cladogram-node').forEach(e => {
                    try { const b = e.getBBox(); if (b.width) boxes.push(pad(b, 1.5)); } catch (_) {}
                });
                place.forEach(({ n, d, mx, my, spots }) => {
                    const g = el('g', { class: 'sci-trait sci-hit', style: `--trait-color:${colorOf(n.id)}` }, over);
                    el('circle', { cx: mx, cy: my, r: TRAIT_HIT_R, class: 'sci-trait-hit' }, g);
                    el('rect', { x: mx - 3.6, y: my - 3.6, width: 7.2, height: 7.2, transform: `rotate(45 ${mx} ${my})`, class: 'sci-trait-mark' }, g);
                    const t = el('text', { class: 'sci-trait-text' }, g);
                    t.textContent = d.trait.short;
                    let placed = null;
                    for (const [x, y, anchor] of spots) {
                        t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('text-anchor', anchor);
                        const b = pad(t.getBBox(), 1);
                        if (b.x >= 2 && !hits(b)) { placed = { y, b }; break; }
                    }
                    if (!placed) t.remove();   // no clear spot: keep the diamond, drop the text (tap still explains it)
                    else {
                        boxes.push(placed.b);
                        if (placed.y < my - 14) el('line', { x1: mx, y1: my - 5, x2: mx, y2: placed.y + 3, class: 'sci-trait-leader' }, g);
                    }
                    g.addEventListener('mousedown', e => {
                        e.stopPropagation();
                        const who = String(n.label || '').replace(/\s*†+\s*$/u, '').trim();
                        showSciPop(e, d.trait.name, d.trait.note, colorOf(n.id), 'Evolved on the way to ' + who);
                    });
                });
            }
        }

        // Small explanation bubble for traits / extinctions
        function showSciPop(e, title, text, color, eyebrow) {
            let pop = document.getElementById('sci-pop');
            if (!pop) {
                pop = document.createElement('div');
                pop.id = 'sci-pop';
                pop.setAttribute('role', 'tooltip');
                pop.addEventListener('mousedown', ev => ev.stopPropagation());
                document.body.appendChild(pop);
                document.addEventListener('mousedown', ev => {
                    if (!ev.target.closest('#sci-pop, .sci-hit')) pop.classList.remove('open');
                }, true);
                document.addEventListener('keydown', ev => { if (ev.key === 'Escape') pop.classList.remove('open'); });
            }
            pop.style.setProperty('--pop-color', color || 'var(--profile-accent)');
            pop.innerHTML = `${eyebrow ? `<div class="sp-eyebrow">${escHtml(eyebrow)}</div>` : ''}<div class="sp-title">${escHtml(title)}</div><div class="sp-text">${escHtml(text)}</div>`;
            pop.classList.add('open');
            const pw = Math.min(300, window.innerWidth - 24);
            pop.style.width = pw + 'px';
            const ph = pop.offsetHeight;
            let x = e.clientX - pw / 2, y = e.clientY + 14;
            x = Math.max(12, Math.min(window.innerWidth - pw - 12, x));
            if (y + ph > window.innerHeight - 12) y = Math.max(12, e.clientY - ph - 14);
            pop.style.left = x + 'px'; pop.style.top = y + 'px';
        }

        // ── Profile-card science section: key trait, skull type, size ──
        // Skull reference images (synapsid: one opening behind the eye; diapsid: two)
        const SKULL_PHOTOS = {
            synapsid: 'data:image/webp;base64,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',
            anapsid: 'data:image/webp;base64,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',
            turtle: 'data:image/webp;base64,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',
            euryapsid: 'data:image/webp;base64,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',
            diapsid: 'data:image/webp;base64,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'
        };
        function skullSvg(type) {
            const k = SKULL_TYPES[type] || SKULL_TYPES.anapsid;
            const holes = {
                0: '',
                1: '<ellipse cx="58" cy="34" rx="7" ry="6" class="sk-hole"/>',
                2: '<ellipse cx="58" cy="22" rx="6" ry="5" class="sk-hole"/><ellipse cx="58" cy="37" rx="7" ry="5" class="sk-hole"/>',
                3: '<ellipse cx="58" cy="21" rx="7" ry="5" class="sk-hole"/>'
            }[k.openings];
            return `<svg class="np-skull" viewBox="0 0 92 54" aria-hidden="true">
                <path d="M6 30 C6 16 20 8 40 8 L66 8 C80 8 88 18 88 30 C88 40 82 46 72 46 L22 46 C12 46 6 40 6 30 Z" class="sk-bone"/>
                <circle cx="34" cy="24" r="8" class="sk-orbit"/>
                <circle cx="12" cy="27" r="2.6" class="sk-hole"/>
                ${holes}
                <path d="M14 46 L70 46" class="sk-jaw"/>
            </svg>`;
        }
        function formatLen(m) {
            if (m < 1) return Math.round(m * 100) + ' cm';
            return (m % 1 ? m.toFixed(1) : m) + ' m';
        }
        // Body length on a logarithmic ruler (10 cm … 30 m), with a faint human reference tick
        function sizeSvg(m, color) {
            const W = 300, H = 68, P = 14, axisY = 34;
            const lo = Math.log10(0.05), hi = Math.log10(40);
            const X = v => P + (Math.log10(v) - lo) / (hi - lo) * (W - 2 * P);
            let ticks = '';
            [0.1, 1, 10].forEach(dec => {
                for (let k = 1; k <= 9; k++) {
                    const v = dec * k;
                    if (v < 0.05 || v > 40) continue;
                    const major = k === 1;
                    ticks += `<line x1="${X(v)}" y1="${axisY}" x2="${X(v)}" y2="${axisY + (major ? 7 : 3.5)}" class="${major ? 'sr-tick-major' : 'sr-tick'}"/>`;
                }
            });
            ticks += `<line x1="${X(30)}" y1="${axisY}" x2="${X(30)}" y2="${axisY + 7}" class="sr-tick-major"/>`;
            const labels = [[0.1, '10 cm'], [1, '1 m'], [10, '10 m'], [30, '30 m']]
                .map(([v, t]) => `<text x="${X(v)}" y="${axisY + 18}" text-anchor="middle" class="sr-label">${t}</text>`).join('');
            const hx = X(1.7);
            const mx = X(Math.max(0.05, Math.min(40, m)));
            const val = '≈ ' + formatLen(m);
            const vx = Math.max(P + 18, Math.min(W - P - 18, mx));
            return `<svg class="np-size" viewBox="0 0 ${W} ${H}" aria-hidden="true">
                <line x1="${P}" y1="${axisY}" x2="${W - P}" y2="${axisY}" class="sr-axis"/>
                ${ticks}${labels}
                <line x1="${hx}" y1="${axisY - 9}" x2="${hx}" y2="${axisY}" class="sr-human"/>
                ${Math.abs(X(Math.max(0.05, Math.min(40, m))) - hx) > 38 ? `<text x="${hx}" y="${axisY - 12}" text-anchor="middle" class="sr-human-text">Human</text>` : `<text x="${hx}" y="${axisY + 29}" text-anchor="middle" class="sr-human-text">Human</text>`}
                <line x1="${P}" y1="${axisY}" x2="${mx}" y2="${axisY}" class="sr-fill" style="stroke:${color}"/>
                <circle cx="${mx}" cy="${axisY}" r="7" class="sr-glow" style="fill:${color}"/>
                <circle cx="${mx}" cy="${axisY}" r="3.6" class="sr-dot" style="fill:${color}"/>
                <text x="${vx}" y="${axisY - 13}" text-anchor="middle" class="sr-value">${val}</text>
            </svg>`;
        }
        function sciPeekHtml(node) {
            const d = sciDataFor(node);
            if (!d) return '';
            const lm = computeLineageColorMap(lineagesData[currentCladeId]);
            const color = (lm.nodeBranch[node.id] && lm.colors[lm.nodeBranch[node.id]]) || 'var(--profile-accent)';
            const sk = d.skull ? SKULL_TYPES[d.skull] : null;
            return `
                ${d.trait ? `<div class="np-sci-block">
                    <div class="np-feat-h">Key new trait</div>
                    <div class="np-trait"><span class="np-trait-mark" style="--trait-color:${color}"></span><div><b>${escHtml(d.trait.name)}</b><div class="np-sub">${escHtml(d.trait.note)}</div></div></div>
                </div>` : ''}
                ${sk ? (SKULL_PHOTOS[d.skull] ? `<div class="np-sci-block">
                    <div class="np-feat-h">Skull type</div>
                    <figure class="np-skull-photo">
                        <img src="${SKULL_PHOTOS[d.skull]}" alt="${escHtml(sk.name)} skull" loading="lazy">
                        <figcaption>${escHtml(sk.name)} skull · representative reconstruction</figcaption>
                    </figure>
                    <div class="np-skull-text"><b>${escHtml(sk.name)}</b><div class="np-sub">${escHtml(d.skullNote || sk.note)}</div></div>
                </div>` : `<div class="np-sci-block">
                    <div class="np-feat-h">Skull type</div>
                    <div class="np-skull-row">${skullSvg(d.skull)}<div><b>${escHtml(sk.name)}</b><div class="np-sub">${escHtml(d.skullNote || sk.note)}</div></div></div>
                </div>`) : ''}
                ${d.size ? `<div class="np-sci-block">
                    <div class="np-feat-h">Body length</div>
                    ${sizeSvg(d.size.m, color)}
                    <div class="np-sub"><i>${escHtml(d.size.ref)}</i>, approximate · logarithmic scale</div>
                </div>` : ''}`;
        }

        document.addEventListener('DOMContentLoaded', syncSciBar);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { tsTextWidth._c = null; renderActiveCladeEngine(); } catch (_) {} });


        // ══════════════════════════════════════════════════
        // GEOLOGICAL TIME SCALE — era/period ribbons, ticks, pins
        // (pins draggable / editable in Dev Mode only)
        // ══════════════════════════════════════════════════
        const TS = { ERA_Y: 29, ERA_H: 16, PER_Y: 48, PER_H: 24, AXIS_Y: timelineY, LABEL_Y: 109, TINT_TOP: 118 };
        // International Chronostratigraphic Chart colours
        const ICS_PERIODS = [
            { key: 'quatern', name: 'Quaternary', short: 'Q', color: '#F9F97F' },
            { key: 'neog', name: 'Neogene', short: 'N', color: '#FFE619' },
            { key: 'paleog', name: 'Paleogene', short: 'Pg', color: '#FD9A52' },
            { key: 'cretac', name: 'Cretaceous', short: 'K', color: '#7FC64E' },
            { key: 'juras', name: 'Jurassic', short: 'J', color: '#34B2C9' },
            { key: 'trias', name: 'Triassic', short: 'T', color: '#812B92' },
            { key: 'perm', name: 'Permian', short: 'P', color: '#F04028' },
            { key: 'carbon', name: 'Carboniferous', short: 'C', color: '#67A599' },
            { key: 'devon', name: 'Devonian', short: 'D', color: '#CB8C37' }
        ];
        const ICS_ERAS = [
            { name: 'Cenozoic', start: 66, end: 0, color: '#F2F91D' },
            { name: 'Mesozoic', start: 252, end: 66, color: '#67C5CA' },
            { name: 'Paleozoic', start: 539, end: 252, color: '#99C08D' }
        ];
        function icsMatches(name) {
            const n = String(name || '').toLowerCase();
            return ICS_PERIODS.filter(p => n.includes(p.key)).sort((a, b) => n.indexOf(a.key) - n.indexOf(b.key));
        }
        function inkFor(hex) {
            const h = hex.replace('#', ''); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
            return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#14161f' : '#ffffff';
        }
        function tsTextWidth(text, size, weight) {
            const c = tsTextWidth._c || (tsTextWidth._c = document.createElement('canvas').getContext('2d'));
            c.font = `${weight || 600} ${size}px ${getComputedStyle(document.body).fontFamily}`;
            return c.measureText(text).width;
        }
        function scaleMaxAge(ds) {
            const ages = (ds.markers || []).map(m => +m.age);
            return ages.length ? Math.max(...ages) : startMya;
        }
        // Inverse of the age → x mapping (for the hover readout and adding pins)
        function ageAtX(x, ds) {
            x = uxX(x);   // drawn → base units
            const connectPinsOn = document.getElementById('connect-pins')?.checked;
            if (connectPinsOn && ds.markers && ds.markers.length > 1) {
                const m = [...ds.markers].filter(k => k.x != null).sort((a, b) => a.x - b.x);
                if (x <= m[0].x) return m[0].age;
                for (let i = 0; i < m.length - 1; i++) {
                    if (x >= m[i].x && x <= m[i + 1].x) {
                        const t = (x - m[i].x) / ((m[i + 1].x - m[i].x) || 1);
                        return m[i].age + t * (m[i + 1].age - m[i].age);
                    }
                }
                return m[m.length - 1].age;
            }
            return startMya - ((x - leftMargin) / timelineWidth) * (startMya - endMya);   // x is in base units here
        }
        function periodAtAge(age, ds) {
            const p = (ds.periods || []).find(q => age <= q.start && age >= q.end);
            if (!p) return '';
            const parts = icsMatches(p.name);
            if (parts.length > 1) {          // e.g. "Paleogene / Neogene": name the real one (Neogene from 23 Mya)
                const neo = parts.find(q => q.key === 'neog'), pal = parts.find(q => q.key === 'paleog');
                if (neo && pal) return age < 23 ? 'Neogene' : 'Paleogene';
            }
            return p.name;
        }

        function renderTimeScale(ds, ageX, g) {
            const ns = 'http://www.w3.org/2000/svg';
            const el = (tag, attrs, parent, text) => {
                const e = document.createElementNS(ns, tag);
                for (const k in attrs) e.setAttribute(k, attrs[k]);
                if (text != null) e.textContent = text;
                parent.appendChild(e);
                return e;
            };
            const maxAge = scaleMaxAge(ds);
            const x0 = ageX(maxAge), xNow = ageX(0);
            const svg = document.getElementById('cladogram-canvas');
            let defs = document.getElementById('ts-defs');
            if (!defs) { defs = document.createElementNS(ns, 'defs'); defs.id = 'ts-defs'; svg.insertBefore(defs, svg.firstChild); }
            defs.innerHTML = '';

            // ── Era ribbon
            const eraG = el('g', { class: 'ts-eras' }, g.periodsContainer);
            ICS_ERAS.forEach(e => {
                const a = Math.min(e.start, maxAge), b = Math.max(e.end, 0);
                if (a <= b) return;
                const sx = ageX(a), ex = ageX(b), w = ex - sx;
                if (w < 2) return;
                el('rect', { x: sx + 0.5, y: TS.ERA_Y, width: w - 1, height: TS.ERA_H, rx: 3, class: 'ts-era', style: `--c:${e.color}` }, eraG);
                // spaced capitals; the trailing letter-space is offset so the word stays centred
                const ERA_FS = 10.5, ERA_LS = ERA_FS * 0.32;
                const nm = e.name.toUpperCase();
                const label = tsTextWidth(nm, ERA_FS, 600) * 1.05 + nm.length * ERA_LS + 14 < w ? nm : (tsTextWidth(nm[0], ERA_FS, 600) + 8 < w ? nm[0] : '');
                if (label) el('text', { x: sx + w / 2 + ERA_LS / 2, y: TS.ERA_Y + 11.8, 'text-anchor': 'middle', class: 'ts-era-text' }, eraG, label);
            });

            // ── Period ribbon + faint period columns behind the tree
            const perG = el('g', { class: 'ts-periods' }, g.periodsContainer);
            const youngestEnd = Math.min(...(ds.periods || []).map(q => q.end));
            (ds.periods || []).forEach((p, idx) => {
                const sx = ageX(Math.min(p.start, maxAge)), ex = ageX(Math.max(p.end, 0)), w = ex - sx;
                if (w < 1) return;
                const parts = icsMatches(p.name);
                let fill = parts.length ? parts[0].color : '#6b7280';
                let ink = inkFor(fill);
                if (parts.length > 1) {
                    const gid = 'ts-grad-' + idx;
                    const lg = el('linearGradient', { id: gid, x1: '0', x2: '1', y1: '0', y2: '0' }, defs);
                    parts.forEach((q, i) => el('stop', { offset: (i / (parts.length - 1)), 'stop-color': q.color }, lg));
                    ink = inkFor(parts[0].color);
                    fill = `url(#${gid})`;
                }
                const grp = el('g', { class: 'ts-period sci-hit', 'data-i': idx }, perG);
                el('rect', { x: sx + 0.5, y: TS.PER_Y, width: Math.max(0, w - 1), height: TS.PER_H, rx: 4, class: 'ts-period-rect', style: `fill:${fill}` }, grp);
                const full = p.name, shortName = parts.map(q => q.name).join(' / ') || full, abbr = parts.map(q => q.short).join('/') || full.slice(0, 2);
                const label = [full, shortName, abbr].find(t => tsTextWidth(t, 10, 700) + 10 < w) || '';
                if (label) el('text', { x: sx + w / 2 + (p.xOffset || 0), y: TS.PER_Y + 15.5, 'text-anchor': 'middle', class: 'ts-period-text', style: `fill:${ink}` }, grp, label);
                grp.addEventListener('mousedown', ev => {
                    ev.stopPropagation();
                    const dur = Math.round((p.start - p.end) * 10) / 10;
                    showSciPop(ev, p.name, `${p.start}–${p.end} million years ago · lasted about ${dur} million years.`, parts.length ? parts[0].color : 'var(--profile-accent)', 'Geological period');
                });
                if (g.periodBands) {
                    const tint = el('rect', { x: sx, y: TS.TINT_TOP, width: w, height: GUIDE_LINE_BOTTOM - TS.TINT_TOP,
                        class: 'period-band period-tint', style: `--tint:${parts.length ? parts[0].color : '#6b7280'}` }, g.periodBands);
                }
            });

            // ── Axis ticks: minor every 10 My, medium every 50 My
            const markerAges = new Set((ds.markers || []).map(m => +m.age));
            for (let a = Math.floor(maxAge / 10) * 10; a >= 0; a -= 10) {
                if (markerAges.has(a)) continue;
                const x = ageX(a), big = a % 50 === 0;
                el('line', { x1: x, y1: TS.AXIS_Y, x2: x, y2: TS.AXIS_Y + (big ? 6 : 3.5), class: big ? 'ts-tick ts-tick-mid' : 'ts-tick' }, g.ticksContainer);
            }
            // invisible strip that catches double-clicks to add a pin (Dev Mode)
            const axisHit = el('rect', { x: x0 - 6, y: TS.AXIS_Y - 10, width: (xNow - x0) + 12, height: 30, class: 'ts-axis-hit' }, g.ticksContainer);
            axisHit.addEventListener('dblclick', ev => { if (!isDevModeActive) return; ev.stopPropagation(); addScalePinAt(ev); });

            // ── Pins (major ticks with ages); handles only in Dev Mode
            const sorted = [...(ds.markers || [])].sort((a, b) => b.age - a.age);
            // Age badges: "252 Mya" pills; a badge that would touch its neighbour drops to a second row
            let prevRight = -Infinity, prevRow = 0;
            // phones show the whole tree very small, so the badges are drawn larger there
            const wrapW = document.getElementById('cladogram-view-wrapper')?.clientWidth || 1000;
            const BF = wrapW < 600 ? 1.45 : 1;
            const badges = sorted.map(m => {
                const x = (m.x != null) ? sxX(m.x) : getXCoordinate(m.age);
                const now = +m.age === 0;
                const num = now ? 'Today' : String(m.age);
                const w = Math.ceil((tsTextWidth(num, 12, 700) + (now ? 0 : tsTextWidth(' Mya', 9, 600)) + 14) * BF);
                const cx = Math.max(w / 2 + 1, x);
                let row = 0;
                if (cx - w / 2 < prevRight + 4) row = prevRow === 0 ? 1 : 0;
                prevRight = cx + w / 2; prevRow = row;
                return { x, cx, w, num, now, row };
            });
            sorted.forEach((m, i) => {
                const x = (m.x != null) ? sxX(m.x) : getXCoordinate(m.age);
                if (g.connectPinsOn) el('line', { x1: x, y1: TS.TINT_TOP, x2: x, y2: GUIDE_LINE_BOTTOM, class: 'ts-guide' }, g.pinGuidesGroup);
                const pg = el('g', { class: 'ts-pin' + (isDevModeActive ? ' ts-pin-dev' : '') + (+m.age === 0 ? ' ts-pin-now' : '') }, g.pinsGroup);
                el('line', { x1: x, y1: TS.AXIS_Y - 4, x2: x, y2: TS.AXIS_Y + 8, class: 'ts-major' }, pg);
                const bd = badges[i];
                const bh = 18 * BF;
                const by = TS.LABEL_Y - 11 + bd.row * (bh + 2);
                if (bd.row) el('line', { x1: x, y1: TS.AXIS_Y + 8, x2: x, y2: by, class: 'ts-badge-stem' }, pg);
                const t = el('g', { class: 'ts-age-badge' + (bd.now ? ' ts-badge-now' : '') }, pg);
                el('rect', { x: bd.cx - bd.w / 2, y: by, width: bd.w, height: bh, rx: bh / 2, class: 'ts-badge-bg' }, t);
                const tx = el('text', { x: bd.cx, y: by + 13 * BF, 'text-anchor': 'middle', class: 'ts-badge-text', style: `font-size:${12 * BF}px` }, t);
                el('tspan', { class: 'ts-badge-num' }, tx, bd.num);
                if (!bd.now) el('tspan', { class: 'ts-badge-unit', dx: String(2 * BF), style: `font-size:${9 * BF}px` }, tx, 'Mya');
                if (isDevModeActive) {
                    const h = el('g', { class: 'ts-handle' }, pg);
                    el('circle', { cx: x, cy: TS.AXIS_Y, r: 12, class: 'ts-handle-hit' }, h);
                    el('circle', { cx: x, cy: TS.AXIS_Y, r: 5.5, class: 'ts-handle-dot' }, h);
                    startPinGestures(h, m, i, sorted);
                    t.classList.add('ts-age-edit');
                    t.setAttribute('title', 'Tap to change this age');
                    t.addEventListener('mousedown', ev => { ev.stopPropagation(); ev.preventDefault(); openPinAgeEditor(m, sorted, ev); });
                }
            });
            if (g.connectPinsOn === false) {
                // pins off: still show the end labels so the axis reads
            }
            refreshFocusSelect(ds);
        }

        // ── Dev Mode pin gestures: drag to move, long-press / right-click to remove
        function startPinGestures(handle, marker, idx, sorted) {
            const begin = (clientX, clientY, ev) => {
                ev.stopPropagation(); if (ev.cancelable) ev.preventDefault();
                const ds = lineagesData[currentCladeId];
                const first = idx === 0, last = idx === sorted.length - 1;
                const minX = first ? 0 : sorted[idx - 1].x + 12;
                const maxX = last ? 1150 : sorted[idx + 1].x - 12;
                let moved = false, raf = 0, sx = clientX, sy = clientY;
                const longT = setTimeout(() => { if (!moved) { cleanup(); removeScalePin(marker); } }, 650);
                const move = (cx, cy) => {
                    if (!moved && Math.hypot(cx - sx, cy - sy) < 4) return;
                    if (!moved) { moved = true; clearTimeout(longT); pushUndoSnapshot('Move pin: ' + marker.age); }
                    const pt = getSVGPoint(cx, cy);
                    marker.x = Math.round(Math.max(minX, Math.min(maxX, uxX(pt.x))) * 10) / 10;
                    if (!raf) raf = requestAnimationFrame(() => { raf = 0; renderActiveCladeEngine(); });
                };
                const onMouse = e => move(e.clientX, e.clientY);
                const onTouch = e => { if (e.cancelable) e.preventDefault(); move(e.touches[0].clientX, e.touches[0].clientY); };
                const end = () => { cleanup(); if (moved) { commitWorkingCopy(); renderActiveCladeEngine(); showUndoStatus('Pin ' + marker.age + ' moved'); } };
                const cleanup = () => {
                    clearTimeout(longT);
                    document.removeEventListener('mousemove', onMouse); document.removeEventListener('mouseup', end);
                    document.removeEventListener('touchmove', onTouch); document.removeEventListener('touchend', end);
                };
                document.addEventListener('mousemove', onMouse); document.addEventListener('mouseup', end);
                document.addEventListener('touchmove', onTouch, { passive: false }); document.addEventListener('touchend', end);
            };
            handle.addEventListener('mousedown', e => { if (e.button === 0) begin(e.clientX, e.clientY, e); });
            handle.addEventListener('touchstart', e => begin(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
            handle.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); removeScalePin(marker); });
        }

        function removeScalePin(marker) {
            const ds = lineagesData[currentCladeId];
            const sorted = [...ds.markers].sort((a, b) => b.age - a.age);
            if (marker === sorted[0] || marker === sorted[sorted.length - 1]) { showUndoStatus('The first and last pins stay'); return; }
            pushUndoSnapshot('Remove pin: ' + marker.age);
            ds.markers = ds.markers.filter(m => m !== marker);
            commitWorkingCopy(); renderActiveCladeEngine();
            showUndoStatus('Pin ' + marker.age + ' removed');
        }

        function addScalePinAt(ev) {
            const ds = lineagesData[currentCladeId];
            const pt = getSVGPoint(ev.clientX, ev.clientY);
            const age = Math.round(ageAtX(pt.x, ds));
            if (ds.markers.some(m => Math.abs(m.age - age) < 1)) return;
            const sorted = [...ds.markers].sort((a, b) => b.age - a.age);
            if (age >= sorted[0].age || age <= sorted[sorted.length - 1].age) return;
            pushUndoSnapshot('Add pin: ' + age);
            ds.markers.push({ age, x: Math.round(uxX(pt.x) * 10) / 10 });
            commitWorkingCopy(); renderActiveCladeEngine();
            showUndoStatus('Pin ' + age + ' added');
        }

        function openPinAgeEditor(marker, sorted, ev) {
            document.getElementById('ts-age-editor')?.remove();
            const idx = sorted.indexOf(marker);
            const older = idx > 0 ? sorted[idx - 1].age : Infinity;
            const younger = idx < sorted.length - 1 ? sorted[idx + 1].age : -Infinity;
            const box = document.createElement('div');
            box.id = 'ts-age-editor';
            box.innerHTML = `<label>Pin age (Mya)</label><input type="number" step="0.1" min="0" value="${marker.age}"><div class="ts-ed-hint">${isFinite(older) ? `between ${younger === -Infinity ? 0 : younger} and ${older}` : `older than ${younger}`}</div>`;
            document.body.appendChild(box);
            const r = ev.target.getBoundingClientRect();
            box.style.left = Math.max(8, Math.min(window.innerWidth - 168, r.left + r.width / 2 - 80)) + 'px';
            box.style.top = (r.bottom + 8) + 'px';
            const input = box.querySelector('input');
            input.focus(); input.select();
            let closed = false;
            const done = (apply) => {
                if (closed) return;
                closed = true;
                const v = parseFloat(input.value);
                box.remove();
                if (!apply || isNaN(v) || v === marker.age) return;
                if (!(v < older && v > younger) || v < 0) { showUndoStatus('Age must stay between its neighbours'); return; }
                const ds = lineagesData[currentCladeId];
                pushUndoSnapshot('Pin age: ' + marker.age + ' → ' + v);
                (ds.periods || []).forEach(p => { if (p.start === marker.age) p.start = v; if (p.end === marker.age) p.end = v; });
                marker.age = v;
                commitWorkingCopy(); renderActiveCladeEngine();
                showUndoStatus('Pin set to ' + v + ' Mya');
            };
            input.addEventListener('keydown', e => { if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); });
            input.addEventListener('blur', () => done(true));
        }

        // ── Presets (Dev Mode panel)
        function refreshFocusSelect(ds) {
            const sel = document.getElementById('ts-focus-select');
            if (!sel) return;
            const names = (ds.periods || []).map(p => p.name);
            if (sel.dataset.sig === names.join('|')) return;
            const prev = sel.value;
            sel.innerHTML = names.map(n => `<option value="${escHtml(n)}">${escHtml(n)}</option>`).join('');
            sel.dataset.sig = names.join('|');
            if (names.includes(prev)) sel.value = prev; else if (names.includes('Triassic')) sel.value = 'Triassic';
        }
        function applyScalePreset(kind) {
            const ds = lineagesData[currentCladeId];
            const m = [...ds.markers].sort((a, b) => b.age - a.age);
            if (m.length < 2) return;
            const x0 = m[0].x != null ? m[0].x : getBaseX(m[0].age);
            const x1 = m[m.length - 1].x != null ? m[m.length - 1].x : getBaseX(m[m.length - 1].age);
            let weights;
            if (kind === 'even') weights = m.slice(1).map(() => 1);
            else {
                let fs = null, fe = null;
                if (kind === 'focus') {
                    const name = document.getElementById('ts-focus-select')?.value;
                    const p = (ds.periods || []).find(q => q.name === name);
                    if (p) { fs = p.start; fe = p.end; }
                }
                weights = m.slice(1).map((b, i) => {
                    const a = m[i], dt = a.age - b.age;
                    if (fs == null) return dt;
                    const ov = Math.max(0, Math.min(a.age, fs) - Math.max(b.age, fe));
                    return (dt - ov) + ov * 3;
                });
            }
            const total = weights.reduce((s, w) => s + w, 0) || 1;
            pushUndoSnapshot('Scale preset: ' + kind);
            let acc = 0;
            m.forEach((mk, i) => {
                if (i > 0) acc += weights[i - 1];
                mk.x = Math.round((x0 + (x1 - x0) * (acc / total)) * 10) / 10;
            });
            commitWorkingCopy(); renderActiveCladeEngine();
            showUndoStatus({ true: 'True time spacing', even: 'Even pin spacing', focus: 'Focused on ' + (document.getElementById('ts-focus-select')?.value || '') }[kind]);
        }

        // ── Hover readout: exact age + period under the mouse
        document.addEventListener('DOMContentLoaded', () => {
            const svg = document.getElementById('cladogram-canvas');
            if (!svg) return;
            const ns = 'http://www.w3.org/2000/svg';
            const hide = () => { ['time-readout', 'time-readout-line'].forEach(id => { const r = document.getElementById(id); if (r) r.style.display = 'none'; }); };
            svg.addEventListener('pointermove', e => {
                if (e.pointerType !== 'mouse' || dragState) { hide(); return; }
                const ds = lineagesData[currentCladeId];
                const pt = getSVGPoint(e.clientX, e.clientY);
                const maxAge = scaleMaxAge(ds);
                const sorted = [...ds.markers].sort((a, b) => b.age - a.age);
                const xa = sxX(sorted[0].x), xb = sxX(sorted[sorted.length - 1].x);
                if (pt.y < TS.TINT_TOP || pt.y > GUIDE_LINE_BOTTOM || pt.x < xa || pt.x > xb) { hide(); return; }
                const age = Math.max(0, Math.min(maxAge, ageAtX(pt.x, ds)));
                // the line sits behind the tree (under branches, dots and names); the age pill stays on top
                let r = document.getElementById('time-readout');
                if (!r || r.parentNode !== svg) {
                    r = document.createElementNS(ns, 'g'); r.id = 'time-readout';
                    r.innerHTML = '<rect class="tr-pill" rx="8" height="16"></rect><text class="tr-text" text-anchor="middle"></text>';
                    svg.appendChild(r);
                }
                let rl = document.getElementById('time-readout-line');
                if (!rl || rl.parentNode !== svg) {
                    rl = document.createElementNS(ns, 'g'); rl.id = 'time-readout-line';
                    rl.innerHTML = '<line class="tr-line"></line>';
                    svg.insertBefore(rl, document.getElementById('edges-group'));
                }
                r.style.display = ''; rl.style.display = '';
                const label = (age < 10 ? age.toFixed(1) : Math.round(age)) + ' Mya · ' + periodAtAge(age, ds);
                const w = tsTextWidth(label, 9.5, 700) + 14;
                const ln = rl.querySelector('.tr-line');
                ln.setAttribute('x1', pt.x); ln.setAttribute('x2', pt.x);
                ln.setAttribute('y1', TS.TINT_TOP + 18); ln.setAttribute('y2', GUIDE_LINE_BOTTOM);
                const px = Math.max(xa + w / 2, Math.min(xb + 60 - w / 2, pt.x));
                r.querySelector('.tr-pill').setAttribute('x', px - w / 2); r.querySelector('.tr-pill').setAttribute('y', TS.TINT_TOP + 2); r.querySelector('.tr-pill').setAttribute('width', w);
                const tx = r.querySelector('.tr-text'); tx.setAttribute('x', px); tx.setAttribute('y', TS.TINT_TOP + 13.2); tx.textContent = label;
            });
            svg.addEventListener('pointerleave', hide);
        });


        // ══════════════════════════════════════════════════
        // JOYSTICK PAN — drag the knob; speed grows with distance; springs back
        // ══════════════════════════════════════════════════
        function clampPanState() {
            const wrap = document.getElementById('cladogram-view-wrapper');
            if (!wrap) return;
            const W = wrap.clientWidth, H = wrap.clientHeight, s = zoomPanState.scale;
            // keep at least half of the frame filled by the tree
            const minX = W - W * s - W * 0.5, maxX = W * 0.5;
            const minY = H - H * s - H * 0.5, maxY = H * 0.5;
            zoomPanState.tx = Math.max(minX, Math.min(maxX, zoomPanState.tx));
            zoomPanState.ty = Math.max(minY, Math.min(maxY, zoomPanState.ty));
        }

        function nudgePan(dx, dy) {          // dx, dy: direction the view travels (+x = look right)
            zoomPanState.tx -= dx * PAN_STEP;
            zoomPanState.ty -= dy * PAN_STEP;
            clampPanState();
            applyZoomPanTransform(true);
        }

        (function initJoystick() {
            const setup = () => {
                const js = document.getElementById('pan-joystick');
                if (!js || js.dataset.ready) return;
                js.dataset.ready = '1';
                const knob = js.querySelector('.js-knob');
                const arrows = [...js.querySelectorAll('.js-arrow')];
                const MAX_SPEED = 320;            // px per second at full tilt
                const DEAD = 0.12;
                let active = null, vx = 0, vy = 0, raf = 0, last = 0, lastTap = 0;

                const light = (x, y) => arrows.forEach(a => {
                    const d = a.dataset.dir;
                    const on = (d === 'right' && x > 0.3) || (d === 'left' && x < -0.3) || (d === 'down' && y > 0.3) || (d === 'up' && y < -0.3);
                    a.classList.toggle('lit', on);
                });
                const setKnob = (x, y) => {
                    const r = (js.clientWidth - knob.offsetWidth) / 2 - 3;
                    knob.style.transform = `translate(${x * r}px, ${y * r}px)`;
                    light(x, y);
                };
                const loop = (t) => {
                    const dt = Math.min(0.05, (t - last) / 1000); last = t;
                    const m = Math.hypot(vx, vy);
                    if (m > DEAD) {
                        const k = Math.pow((m - DEAD) / (1 - DEAD), 2.2) * MAX_SPEED * dt / m;
                        zoomPanState.tx -= vx * k;
                        zoomPanState.ty -= vy * k;
                        clampPanState();
                        applyZoomPanTransform(false);
                    }
                    if (active) raf = requestAnimationFrame(loop); else raf = 0;
                };
                const readVector = (e) => {
                    const r = js.getBoundingClientRect();
                    const R = (r.width - knob.offsetWidth) / 2 - 3;
                    let x = (e.clientX - (r.left + r.width / 2)) / R;
                    let y = (e.clientY - (r.top + r.height / 2)) / R;
                    const m = Math.hypot(x, y);
                    if (m > 1) { x /= m; y /= m; }
                    return [x, y];
                };
                js.addEventListener('pointerdown', (e) => {
                    if (e.button !== undefined && e.button !== 0) return;
                    e.preventDefault(); e.stopPropagation();
                    js.setPointerCapture(e.pointerId);
                    const now = performance.now();
                    const [x, y] = readVector(e);
                    // double-tap the centre: re-centre the view
                    if (Math.hypot(x, y) < 0.45 && now - lastTap < 320) { lastTap = 0; resetZoomPan(); return; }
                    lastTap = now;
                    active = { id: e.pointerId, t0: now, x0: x, y0: y, moved: false };
                    js.classList.add('dragging');
                    vx = x; vy = y; setKnob(x, y);
                    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
                });
                js.addEventListener('pointermove', (e) => {
                    if (!active || e.pointerId !== active.id) return;
                    const [x, y] = readVector(e);
                    if (Math.hypot(x - active.x0, y - active.y0) > 0.15) active.moved = true;
                    vx = x; vy = y; setKnob(x, y);
                });
                const end = (e) => {
                    if (!active || (e && e.pointerId !== active.id)) return;
                    const quick = performance.now() - active.t0 < 200 && !active.moved;
                    const m = Math.hypot(active.x0, active.y0);
                    if (quick && m > 0.55) {
                        // a tap on the ring: one step in that direction (snapped to 8 directions)
                        const ang = Math.round(Math.atan2(active.y0, active.x0) / (Math.PI / 4)) * (Math.PI / 4);
                        nudgePan(Math.round(Math.cos(ang) * 100) / 100, Math.round(Math.sin(ang) * 100) / 100);
                    }
                    active = null; vx = vy = 0;
                    js.classList.remove('dragging');
                    setKnob(0, 0);
                };
                js.addEventListener('pointerup', end);
                js.addEventListener('pointercancel', end);
                js.addEventListener('lostpointercapture', end);
                // keep the canvas' own mouse/touch panning from reacting
                ['mousedown', 'touchstart', 'dblclick', 'wheel'].forEach(ev => js.addEventListener(ev, e => e.stopPropagation(), { passive: ev !== 'touchstart' }));
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
        })();

        // Arrow keys pan the tree (not while typing, not on the profile page)
        document.addEventListener('keydown', (e) => {
            const map = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
            const d = map[e.key];
            if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
            const t = e.target;
            if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
            if (document.getElementById('search-dropdown')?.classList.contains('open')) return;
            if (typeof isProfileViewActive === 'function' && isProfileViewActive()) return;
            e.preventDefault();
            nudgePan(d[0] * 0.6, d[1] * 0.6);
        });

        // ── Wire up all listeners once DOM is ready ─────────────────────────
        // Warn before closing/refreshing if any profile data has been filled
        window.addEventListener('beforeunload', (e) => {
            const hasFilled = Object.values(masterBackingData).some(clade =>
                clade.nodes.some(n => n.profile && (
                    n.profile.diet || n.profile.distinguishingFeatures ||
                    n.profile.commonName || n.profile.habitat ||
                    n.profile.taxonomicClassification ||
                    (n.profile.images && n.profile.images.length > 0)
                ))
            );
            if (hasFilled) {
                e.preventDefault();
                e.returnValue = '';
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
            const container = document.querySelector('.canvas-container');
            if (!container) return;

            container.addEventListener('wheel', onCanvasWheel, { passive: false });
            container.addEventListener('mousedown', onCanvasMouseDown);
            container.addEventListener('dblclick', onCanvasDoubleClick);

            container.addEventListener('touchstart', onCanvasTouchStart, { passive: false });
            container.addEventListener('touchmove', onCanvasTouchMove, { passive: false });
            container.addEventListener('touchend', onCanvasTouchEnd);
            container.addEventListener('touchcancel', onCanvasTouchEnd);

            // No auto-hint on load — pan/zoom is locked by default, so the
            // gesture hint only appears after the user explicitly unlocks it
            // (see showZoomHint() calls in toggleZoomPanLock).
        });

    
