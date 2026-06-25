import { Program } from "@/types";

export const program: Program = {
  "Pectoraux + Triceps": {
    Pecs: [
    {
        name: "Pompes",
        reps: "12x7",
        force: "push",
        level: "débutant",
        mechanic: "polyarticulaire",
        equipment: "poids du corps",
        primaryMuscles: [
            "pectoraux"
        ],
        secondaryMuscles: [
            "épaules",
            "triceps"
        ],
        instructions: [
            "Allongez-vous face contre le sol et placez vos mains à environ 90 cm l'une de l'autre tout en maintenant votre corps en appui sur les bras tendus.",
            "Ensuite, descendez lentement votre corps jusqu'à ce que votre poitrine soit presque en contact avec le sol tout en inspirant.",
            "Expirez puis poussez votre corps vers le haut pour revenir à la position de départ en contractant les pectoraux.",
            "Après une courte pause en position haute, redescendez à nouveau et répétez le mouvement pour le nombre de répétitions souhaité."
        ],
        category: "force",
        images: [
            "/images/pushups/1.gif",
            // "/images/pushups/0.jpg",
            // "/images/pushups/1.jpg"
        ]
    },
    {
        name: "Développé incliné à la barre - Prise moyenne",
        reps: "12x3",
        force: "push",
        level: "débutant",
        mechanic: "polyarticulaire",
        equipment: "Barre",
        primaryMuscles: ["pectoraux"],
        secondaryMuscles: ["épaules", "triceps"],
        instructions: [
            "Allongez-vous sur un banc incliné. À l'aide d'une prise moyenne (une prise qui crée un angle de 90 degrés entre les avant-bras et les bras au milieu du mouvement), soulevez la barre du support et maintenez-la au-dessus de vous avec les bras complètement tendus. Cette position constitue la position de départ.",
            "En inspirant, descendez lentement la barre jusqu'à ce qu'elle atteigne le haut de votre poitrine.",
            "Après une courte pause, remontez la barre jusqu'à la position de départ en expirant et en poussant avec les muscles pectoraux. Verrouillez les bras en position haute, contractez les pectoraux pendant une seconde, puis redescendez lentement. Conseil : la phase de descente doit durer environ deux fois plus longtemps que la phase de montée.",
            "Répétez le mouvement pour le nombre de répétitions prévu.",
            "Une fois l'exercice terminé, replacez la barre sur son support."
        ],
        category: "strength",
        images: [ "/images/Barbell_Incline_Bench_Press_-_Medium_Grip/1.gif"
            // "/images/Barbell_Incline_Bench_Press_-_Medium_Grip/0.jpg",
            // "/images/Barbell_Incline_Bench_Press_-_Medium_Grip/1.jpg"
        ]
    },
    {
        name: "Développé couché avec haltères",
        reps: "12x3",
        force: "push",
        level: "débutant",
        mechanic: "polyarticulaire",
        equipment: "haltères",
        primaryMuscles: ["pectoraux"],
        secondaryMuscles: ["épaules", "triceps"],
        instructions: [
            "Allongez-vous sur un banc plat en tenant un haltère dans chaque main, posés sur le dessus de vos cuisses. Les paumes de vos mains doivent être orientées l'une vers l'autre.",
            "À l'aide de vos cuisses pour donner de l'élan, soulevez les haltères un par un jusqu'à les maintenir devant vous à la largeur des épaules.",
            "Une fois les haltères positionnés à la largeur des épaules, faites pivoter vos poignets vers l'avant afin que les paumes soient orientées vers l'avant. Les haltères doivent se trouver de chaque côté de votre poitrine, avec les bras et les avant-bras formant un angle de 90 degrés. Gardez un contrôle total des haltères pendant toute la durée de l'exercice. Cette position constitue la position de départ.",
            "En expirant, poussez les haltères vers le haut en utilisant vos pectoraux. Verrouillez vos bras en position haute, contractez les pectoraux pendant une seconde, puis redescendez lentement. Conseil : la phase de descente doit idéalement durer environ deux fois plus longtemps que la phase de montée.",
            "Répétez le mouvement pour le nombre de répétitions prévu dans votre programme d'entraînement."
        ],
        category: "strength",
        images: [
            "/images/Dumbbell_Bench_Press/1.gif",
            // "/images/Dumbbell_Bench_Press/0.jpg",
            // "/images/Dumbbell_Bench_Press/1.jpg"
        ]
    },
    {
        name: "Développé serré avec haltère",
        reps: "12x3",
        force: "push",
        level: "débutant",
        mechanic: "polyarticulaire",
        equipment: "haltères",
        primaryMuscles: [
            "pectoraux"
        ],
        secondaryMuscles: [
            "triceps",
            "épaules"
        ],
        instructions: [
            "Allongez-vous sur le dos sur un banc plat, les pieds bien ancrés au sol pour assurer une bonne stabilité.",
            "Saisissez un haltère dans chaque main en prise neutre (paumes face à face) et tenez-les au-dessus de votre poitrine, bras tendus.",
            "Maintenez les deux haltères l'un contre l'autre tout au long du mouvement, en gardant les coudes près du corps. Cette position constitue la position de départ.",
            "Commencez le mouvement en abaissant lentement les deux haltères vers le bas de votre poitrine, en contrôlant la descente.",
            "Revenez à la position de départ en poussant les haltères vers le haut en tendant les coudes jusqu'à l'extension complète des bras, tout en maintenant les haltères serrés l'un contre l'autre."
        ],
        category: "strength",
        images: [
            "/images/Close-Grip_Dumbbell_Press/1.gif"
        ]
    },
    {
        name: "Butterfly (Écarté à la machine)",
        reps: "12x3",
        force: "pull",
        level: "débutant",
        mechanic: "isolation",
        equipment: "machine",
        primaryMuscles: ["pectoraux"],
        secondaryMuscles: [],
        instructions: [
            "Asseyez-vous sur la machine en gardant le dos bien plaqué contre le dossier.",
            "Saisissez les poignées. Conseil : vos bras doivent être parallèles au sol. Ajustez la machine si nécessaire. Cette position constitue la position de départ.",
            "Rapprochez lentement les poignées l'une vers l'autre en contractant fortement les pectoraux au centre du mouvement. Expirez pendant cette phase et maintenez la contraction pendant une seconde.",
            "Revenez lentement à la position de départ en inspirant jusqu'à ce que les muscles pectoraux soient complètement étirés.",
            "Répétez le mouvement pour le nombre de répétitions recommandé."
        ],
        category: "strength",
            images: [
            "/images/butterfly/0.jpg",
            "/images/butterfly/1.jpg"
        ]
    },
    ],

    Triceps: [
        {
            name: "Extension des triceps à la poulie",
            reps: "15x3",
            force: "push",
            level: "débutant",
            mechanic: "isolation",
            equipment: "câble",
            primaryMuscles: ["triceps"],
            secondaryMuscles: [],
            instructions: [
                "Attachez une barre droite ou coudée à une poulie haute et saisissez-la en pronation (paumes vers le bas) à largeur d’épaules.",
                "Debout, le torse droit et légèrement incliné vers l’avant, gardez les bras supérieurs proches du corps et perpendiculaires au sol. Les avant-bras doivent pointer vers le haut en direction de la poulie en tenant la barre. Ceci est votre position de départ.",
                "En utilisant les triceps, poussez la barre vers le bas jusqu’à ce qu’elle touche l’avant de vos cuisses et que vos bras soient complètement tendus. Les bras supérieurs doivent rester immobiles contre le torse, seuls les avant-bras bougent. Expirez pendant le mouvement.",
                "Après une seconde de contraction, remontez lentement la barre jusqu’à la position de départ. Inspirez pendant cette phase.",
                "Répétez pour le nombre de répétitions recommandé."
            ],
            category: "force",
            images: [
                "/images/Triceps_Pushdown/0.jpg",
                "/images/Triceps_Pushdown/1.jpg"
            ]
        },
        {
            name: "Extension des triceps à la poulie - corde",
            reps: "15x3",
            force: "push",
            level: "débutant",
            mechanic: "isolation",
            equipment: "câble",
            primaryMuscles: ["triceps"],
            secondaryMuscles: [],
            instructions: [
                "Fixez une corde à une poulie haute et saisissez-la en prise neutre (paumes face à face).",
                "Debout, le torse droit et légèrement incliné vers l’avant, gardez les bras supérieurs proches du corps et perpendiculaires au sol. Les avant-bras doivent pointer vers le haut en direction de la poulie en tenant la corde, paumes face à face. Ceci est votre position de départ.",
                "En utilisant les triceps, poussez la corde vers le bas en écartant les extrémités de la corde vers l’extérieur au niveau des cuisses. À la fin du mouvement, les bras sont complètement tendus et perpendiculaires au sol. Les bras supérieurs restent immobiles contre le torse, seuls les avant-bras bougent. Expirez pendant le mouvement.",
                "Après une seconde de contraction, remontez lentement la corde jusqu’à la position de départ. Inspirez pendant cette phase.",
                "Répétez pour le nombre de répétitions recommandé."
            ],
            category: "force",
            images: [
                "/images/Triceps_Pushdown_-_Rope_Attachment/1.gif",
                // "/images/Triceps_Pushdown_-_Rope_Attachment/0.jpg",
                // "/images/Triceps_Pushdown_-_Rope_Attachment/1.jpg"
            ]
        },
        {
        name: "Dips sur banc",
        reps: "20x3",
        force: "push",
        level: "débutant",
        mechanic: "polyarticulaire",
        equipment: "poids du corps",
        primaryMuscles: ["triceps"],
        secondaryMuscles: ["pectoraux", "épaules"],
        instructions: [
            "Placez un banc derrière vous. Le banc étant perpendiculaire à votre corps, dos à celui-ci, saisissez le bord du banc avec les mains en prise ferme, bras tendus et écartés à largeur d’épaules. Les jambes sont tendues vers l’avant, fléchies au niveau des hanches, perpendiculaires au buste. Ceci est votre position de départ.",
            "Descendez lentement le corps en inspirant en fléchissant les coudes jusqu’à former un angle légèrement inférieur à 90° entre le bras et l’avant-bras. Gardez les coudes proches du corps pendant tout le mouvement et les avant-bras orientés vers le bas.",
            "En utilisant les triceps, poussez pour remonter le corps jusqu’à la position de départ.",
            "Répétez pour le nombre de répétitions recommandé."
        ],
        category: "force",
        images: [
                "/images/Bench_Dips/1.gif",
                // "/images/Bench_Dips/0.jpg",
                // "/images/Bench_Dips/1.jpg"
            ]
        },
        {
        name: "Extension des triceps au-dessus de la tête avec corde",
        reps: "15x3",
        force: "push",
        level: "débutant",
        mechanic: "isolation",
        equipment: "câble",
        primaryMuscles: ["triceps"],
        secondaryMuscles: [],
        instructions: [
            "Fixez une corde à une poulie basse. Après avoir sélectionné une charge appropriée, saisissez la corde à deux mains et placez-vous dos à la machine.",
            "Positionnez vos mains derrière la tête avec les coudes pointant vers le haut. Les coudes doivent être fléchis au départ. Vous pouvez adopter une position de fente et vous pencher légèrement en arrière pour plus de stabilité. Ceci est votre position de départ.",
            "Pour effectuer le mouvement, étendez les coudes tout en gardant les bras supérieurs immobiles, en amenant les mains au-dessus de la tête.",
            "Contractez les triceps en haut du mouvement, puis redescendez lentement la charge jusqu’à la position de départ."
        ],
        category: "force",
        images: [
                "/images/Triceps_Overhead_Extension_with_Rope/1.gif",
                // "/images/Triceps_Overhead_Extension_with_Rope/0.jpg",
                // "/images/Triceps_Overhead_Extension_with_Rope/1.jpg"
            ]
        }
    ]
  },

  "Dos + Épaules": {},

  "Jambes + Biceps": {}
};