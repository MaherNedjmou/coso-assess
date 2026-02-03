export const C3_KPIS = [
  {
    key: "coverage",
    title: "Taux de couverture des activités de contrôle",
    formula:
      "(Activités de contrôle définies et appliquées ÷ Activités essentielles prévues) × 100",
    numeratorLabel: "Activités de contrôle définies et appliquées",
    denominatorLabel: "Activités essentielles prévues",
    example: "Exemple : 12 / 15",
  },
  {
    key: "procedures",
    title: "% de procédures écrites disponibles et diffusées",
    formula:
      "(Procédures documentées et accessibles ÷ Procédures totales) × 100",
    numeratorLabel: "Procédures documentées et accessibles",
    denominatorLabel: "Procédures totales",
    example: "Exemple : 8 / 10",
  },
  {
    key: "execution",
    title: "% de contrôles exécutés conformément aux procédures",
    formula:
      "(Contrôles réalisés correctement ÷ Contrôles prévus) × 100",
    numeratorLabel: "Contrôles réalisés correctement",
    denominatorLabel: "Contrôles prévus",
    example: "Exemple : 20 / 25",
  },
  {
    key: "segregation",
    title: "% de séparation des tâches respectée",
    formula:
      "(Fonctions correctement séparées ÷ Fonctions critiques) × 100",
    numeratorLabel: "Fonctions correctement séparées",
    denominatorLabel: "Fonctions critiques",
    example: "Exemple : 5 / 6",
  },
  {
    key: "itControls",
    title: "% de contrôles IT appliqués",
    formula:
      "(Contrôles d’accès, sauvegardes, intégrité appliqués ÷ Contrôles IT prévus) × 100",
    numeratorLabel: "Contrôles IT appliqués",
    denominatorLabel: "Contrôles IT prévus",
    example: "Exemple : 6 / 8",
  },
  {
    key: "backups",
    title: "% de sauvegardes réussies et testées",
    formula:
      "(Sauvegardes exécutées et testées ÷ Sauvegardes prévues) × 100",
    numeratorLabel: "Sauvegardes exécutées et testées",
    denominatorLabel: "Sauvegardes prévues",
    example: "Exemple : 9 / 10",
  },
  {
    key: "correctiveActions",
    title: "% d’actions correctives mises en œuvre",
    formula:
      "(Actions correctives appliquées ÷ Actions identifiées) × 100",
    numeratorLabel: "Actions correctives appliquées",
    denominatorLabel: "Actions identifiées",
    example: "Exemple : 4 / 7",
  },
] as const;
