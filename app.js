const catalogoProductos = [
  // ALIMENTOS (Fruco y Maizena)
  { codigo: "ALI-001", nombre: "Fruco Salsa de Tomate 1000g (Pague 800g Lleve 1000g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-002", nombre: "Fruco Salsa de Tomate 400g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-003", nombre: "Fruco Salsa de Tomate 190g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-004", nombre: "Fruco Salsa de Tomate 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-005", nombre: "Fruco Mayonesa 1000g (Pague 800g Lleve 1000g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-006", nombre: "Fruco Mayonesa 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-007", nombre: "Fruco Mayonesa 190g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-008", nombre: "Fruco Mayonesa 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-009", nombre: "Fruco Salsa BBQ Ahumada 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-010", nombre: "Fruco Salsa BBQ Picante 120g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-011", nombre: "Fruco Salsa de Tomate Caja 12 sachets x 80g (960g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-012", nombre: "Fruco Salsa con Mostaza Caja 12 und x 80g (960g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-013", nombre: "Fruco Salsa BBQ Ahumada Caja 12 sachets x 80g (960g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-014", nombre: "Fruco Salsa Rosada Caja 12 und x 80g (960g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-015", nombre: "Fruco Suprema 440g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-016", nombre: "Fruco Salsa de Tomate 340g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-017", nombre: "Fruco Salsa de Mayonesa 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-018", nombre: "Fruco Salsa con Mostaza 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-019", nombre: "Fruco Mayoajo 330g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-020", nombre: "Fruco Mayo Parrilla 331g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-021", nombre: "Fruco Mayonesa Suprema Artesanal 140g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-022", nombre: "Fruco Salsa con Mostaza 200g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-023", nombre: "Fruco Mayoajo 190g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-024", nombre: "Fruco Salsa Rosada 180g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-025", nombre: "Fruco Mayo Parrilla 200g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-026", nombre: "Fruco Pasta de Tomate Lyte 180g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-027", nombre: "Fruco Salsa BBQ Artesanal 180g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-028", nombre: "Fruco Salsa de Mayonesa Lyte 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-029", nombre: "Del Huerto Mayonesa Pack del Ahorro 1000g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-030", nombre: "Del Huerto Salsa de Tomate Pack del Ahorro 1kg", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-031", nombre: "Del Huerto Mayonesa Súper Precio 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-032", nombre: "Del Huerto Salsa de Tomate Súper Precio 380g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-033", nombre: "Fruco Salsa China 165ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-034", nombre: "Fruco Salsa Carnes 165ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-035", nombre: "Fruco Salsa Ají 165ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-036", nombre: "Fruco Salsa Soya 165ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-037", nombre: "Fruco Salsa Carnes 265ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-038", nombre: "Fruco Salsa Negra 165ml", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-039", nombre: "Maizena Fécula de Maíz 720g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-040", nombre: "Maizena Fécula de Maíz 450g (Pague 380g Lleve 450g)", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-041", nombre: "Maizena Fécula de Maíz 90g", categoria: "Alimentos", embalaje: 24 },
  { codigo: "ALI-042", nombre: "Maizena Colada Vainilla 180g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-043", nombre: "Maizena Colada Fresa Display 18x28g", categoria: "Alimentos", embalaje: 18 },
  { codigo: "ALI-044", nombre: "Maizena Colada Vainilla Display 18x28g", categoria: "Alimentos", embalaje: 18 },
  { codigo: "ALI-045", nombre: "Maizena Colada Arequipe Display 18x28g", categoria: "Alimentos", embalaje: 18 },
  { codigo: "ALI-046", nombre: "Maizena Colada Ristra Surtida 18 sobres x 28g", categoria: "Alimentos", embalaje: 18 },
  { codigo: "ALI-047", nombre: "Maizena Natilla Coco 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-048", nombre: "Maizena Natilla Arequipe 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-049", nombre: "Maizena Natilla Milo 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-050", nombre: "Maizena Natilla Tres Leches 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-051", nombre: "Maizena Natilla Tradicional 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-052", nombre: "Maizena Natilla Maracuyá 300g", categoria: "Alimentos", embalaje: 12 },
  { codigo: "ALI-053", nombre: "Maizena Buñuelos 300g", categoria: "Alimentos", embalaje: 12 },

  // PERSONALES Y CABELLO (Rexona, Dove, Axe, Savital, Sedal, eGo, Pond's, Vasenol, Fortident)
  { codigo: "PER-001", nombre: "Rexona Tono Perfecto 72h Aerosol", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-002", nombre: "Rexona Bamboo & Aloe Vera 72h Aerosol 2x Precio Especial", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-003", nombre: "Rexona Clinical Expert Classic 3x 96h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-004", nombre: "Rexona Men Clinical Expert Clean 3x Aerosol", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-005", nombre: "Rexona Men V8 72h Aerosol 2x150ml Precio Especial", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-006", nombre: "Rexona Xtracool 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-007", nombre: "Rexona Antibacterial + Invisible 72h Aerosol 150ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-008", nombre: "Rexona Men Clinical Clean Crema 60g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-009", nombre: "Rexona Men Clinical Clean Crema 30g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-010", nombre: "Rexona Men Clinical Clean Sachet 8.5g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-011", nombre: "Rexona Men Rolón V8 30ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-012", nombre: "Rexona Dama Clinical Classic Crema 60g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-013", nombre: "Rexona Dama Clinical Classic Crema 30g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-014", nombre: "Rexona Dama Clinical Classic Sachet 8.5g", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-015", nombre: "Rexona Dama Bamboo Rolón 30ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-016", nombre: "Rexona Men Rolón 50ml (Xtra Cool / V8 / Clinical Expert)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-017", nombre: "Rexona Dama Rolón 50ml (Powder Dry / Bamboo / Clinical)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-018", nombre: "Rexona Men Clinical Crema 48g / Gel 113g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-019", nombre: "Rexona Línea Clinical 48g / Seca 45g-50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-020", nombre: "Rexona Efficient Talco Pies 180g + 55g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-021", nombre: "Rexona Efficient Talco Pies 300g + 85g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-022", nombre: "Dove Mini Original / Men Clean Comfort Roll On 30ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-023", nombre: "Dove Dermoaclarant Antitranspirante Crema Caja 10x8.5g", categoria: "Personales y Cabello", embalaje: 10 },
  { codigo: "PER-024", nombre: "Dove Antitranspirante Aerosol 87g-150ml / 145g-250ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-025", nombre: "Dove Men +Care Antitranspirante (Clean Comfort / Invisible Dry)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-026", nombre: "Axe Antitranspirante 72h / Epic Fresh / Dark Temptation", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-027", nombre: "Axe Fine Fragrance Body Spray 150ml (Green Geranium / Blue Lavender / Aqua Citrus)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-028", nombre: "Axe Fine Fragrance Body Spray 150ml (Peach Infusion / Cherry Spritz)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-029", nombre: "Dove Reconstrucción + Aminoácido Shampoo Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-030", nombre: "Dove Reconstrucción + Aminoácido Acondicionador Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-031", nombre: "Dove Hidratación + Hialuron-VIT Shampoo Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-032", nombre: "Dove Hidratación + Hialuron-VIT Acondicionador Sachet 18ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-033", nombre: "Dove Hair Therapy Hidratación + Hialurónico Tratamiento 22ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-034", nombre: "Dove Anticaspa Shampoo 2 en 1 Sachet 15ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-035", nombre: "Dove Reconstrucción Aminoácido Bio-Protein Shampoo 190ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-036", nombre: "Dove Dermacare Scalp Anticaspa 2 en 1 Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-037", nombre: "Dove Humectación + Coco Antioxi Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-038", nombre: "Dove Hidratación + Hialuron-VIT Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-039", nombre: "Dove Reconstrucción + Aminoácido Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-040", nombre: "Dove Nutrición + Tri-Óleos Shampoo 370ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-041", nombre: "Dove Bond Repair + Péptido Shampoo 350ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-042", nombre: "Dove Largos Fortalecidos + Biotina Acondicionador 400ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-043", nombre: "Dove Bond Intense Repair Péptido Acondicionador 250ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-044", nombre: "Dove Acondicionador 370ml (Coco / Tri-Óleos / Hialuron-VIT / Aminoácido)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-045", nombre: "Dove Dermacare Scalp Anticaspa 2x400ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-046", nombre: "Dove Súper Acondicionador 1 Minuto 170ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-047", nombre: "Dove Máscara de Tratamiento 12% Aminoácido Complex 300g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-048", nombre: "Savital Elixir de Romero, Biotina y Sábila Shampoo / Acond. / Tratamiento", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-049", nombre: "Savital Tratamiento Sin Enjuague 270ml (Jojoba Argán / Niacinamida)", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-050", nombre: "Savital Tratamiento Sin Enjuague Sachet 27ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-051", nombre: "Savital Fusión Herbal Niacinamida y Sábila (Shampoo / Acond. / Crema Peinar)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-052", nombre: "Savital Rutina Aminoácidos / Hialurónico (Shampoo / Acond. / Trat. / Crema)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-053", nombre: "Savital Rutina Multivitaminas / Elixir de Romero (Shampoo / Acond. / Trat. / Crema)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-054", nombre: "Savital Rutina Jojoba, Argán y Sábila / Fusión Proteínas", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-055", nombre: "Savital Anticaspa Shampoo 510ml (Té Verde Seda / Menta Eucalipto)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-056", nombre: "Savital Multióleos y Sábila (Shampoo 510ml / Acond. 490ml / Crema Rizos 275ml)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-057", nombre: "Savital Shampoo Doypack 350ml (Complejo Hialurónico / Sérum Aminoácidos)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-058", nombre: "Savital Shampoo / Acond. / Crema Peinar Display 20x25ml", categoria: "Personales y Cabello", embalaje: 20 },
  { codigo: "PER-059", nombre: "Savital Tratamiento Capilar Display 12x33ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-060", nombre: "Sedal Toque de Seda (Shampoo 340ml / Acond. 250ml / Crema Peinar 300ml)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-061", nombre: "Sedal Brillo Ceramidas / Rizos Definidos Botella 12 und/caja", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-062", nombre: "Sedal Luminous UV Glycol-Vita C Botella 12 und/caja", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-063", nombre: "Sedal Shampoo Sobre Display 12 und (Toque de Seda / Luminous / Keratina / Ceramidas)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-064", nombre: "Sedal Crema para Peinar Sobre Display 12 und (Toque de Seda / Rizos / Luminous)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-065", nombre: "eGo Extreme Max Gel Pote 110ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-066", nombre: "eGo Extreme Max Gel Pote 240ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-067", nombre: "eGo Extreme Max Gel Pote 500ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-068", nombre: "eGo Gel Sachet 15x25ml Caja 24 und", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-069", nombre: "eGo Ultra Intense / Vitamin Care Gel Pote 110ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-070", nombre: "eGo Ultra Intense / Vitamin Care Gel Pote 240ml / 500ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-071", nombre: "eGo Ultra Intense Gel Pote 6 und/caja (2x240ml)", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-072", nombre: "eGo Look Definido Cera Moldeadora Pote 60ml / 160ml", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-073", nombre: "eGo Look Definido Cera Moldeadora Pote 6 und/caja (2x160ml)", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-074", nombre: "eGo Look Definido Cera Ristra 24 und/caja (10x19ml)", categoria: "Personales y Cabello", embalaje: 24 },
  { codigo: "PER-075", nombre: "eGo Crema para Peinar / Black Fusion / Shampoo For Men 230ml-265ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-076", nombre: "Pond's Rejuveness / Clarant B3 Crema Facial Display 12 und/caja (10x8.5g)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-077", nombre: "Pond's Crema Facial Tarro 6 und/caja (100g+50g)", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-078", nombre: "Pond's Crema Facial Tubo 12 und/caja (Clarant B3 / Rejuveness / Crema S / Bright Miracle)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-079", nombre: "Pond's Crema Facial Básica 12 und/caja (50g / 100g)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-080", nombre: "Pond's Age Miracle Ultimate Youth Crema Facial 50g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-081", nombre: "Pond's Bright Miracle Agua Micelar 300ml / Loción Dual 200ml / Limpiador 100g", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-082", nombre: "Pond's UV Miracle Protector Solar FPS 50 40g (Oil Control / Bright)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-083", nombre: "Pond's Hydra Active Limpiador 200ml / Gel Hidratante / Serum", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-084", nombre: "Pond's Juice Collection Vitamina C Agua Micelar / Serum / Gel", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-085", nombre: "Vasenol Crema Corporal Botella 6 und/caja 1L", categoria: "Personales y Cabello", embalaje: 6 },
  { codigo: "PER-086", nombre: "Vasenol / Dove Body Love Crema Corporal Botella 12 und/caja 400ml / 200ml", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-087", nombre: "Rexona Jabón Antibacterial Barra 16 und/caja (3x110g)", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-088", nombre: "Rexona Jabón Antibacterial Barra 8 und/caja (6x110g)", categoria: "Personales y Cabello", embalaje: 8 },
  { codigo: "PER-089", nombre: "Rexona Jabón Antibacterial Barra 48 und/caja 110g", categoria: "Personales y Cabello", embalaje: 48 },
  { codigo: "PER-090", nombre: "Dove Jabón Humectante Barra 16 und/caja (3x90g)", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-091", nombre: "Dove Jabón Humectante Barra 48 und/caja 90g", categoria: "Personales y Cabello", embalaje: 48 },
  { codigo: "PER-092", nombre: "Dove Jabón Humectante Barra 12 und/caja (4x90g)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-093", nombre: "Baby Dove Jabón Hipoalergénico Barra 16 und/caja (3x75g)", categoria: "Personales y Cabello", embalaje: 16 },
  { codigo: "PER-094", nombre: "Baby Dove Jabón Líquido 12 und/caja (1x200ml)", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-095", nombre: "Fortident Crema Dental Tubo 72 und/caja 76g", categoria: "Personales y Cabello", embalaje: 72 },
  { codigo: "PER-096", nombre: "Fortident Econopack x3 Crema Dental Tubo 12 und/caja", categoria: "Personales y Cabello", embalaje: 12 },
  { codigo: "PER-097", nombre: "Fortident Econopack x3 Crema Dental Tubo 24 und/caja", categoria: "Personales y Cabello", embalaje: 24 },

  // ASEO (3D, Fab, Aromatel, Lavomatic, Vel Rosita, Coco Varela, Barrigón, Puro)
  { codigo: "ASE-001", nombre: "3D Multiusos Detergente Polvo Bolsa 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-002", nombre: "3D Multiusos Detergente Polvo Bolsa 2kg", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-003", nombre: "3D Multiusos Detergente Polvo Bolsa 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-004", nombre: "3D Multiusos Detergente Polvo Bolsa 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-005", nombre: "3D Multiusos Detergente Polvo Bolsa 250g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-006", nombre: "3D Multiusos Detergente Polvo Bolsa 125g", categoria: "Aseo", embalaje: 98 },
  { codigo: "ASE-007", nombre: "3D Lavanda Detergente Polvo Bolsa 4 und/caja 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-008", nombre: "3D Lavanda Detergente Polvo Bolsa 8 und/caja 2kg", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-009", nombre: "3D Lavanda Detergente Polvo Bolsa 12 und/caja 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-010", nombre: "3D Lavanda Detergente Polvo Bolsa 22 und/caja 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-011", nombre: "3D Lavanda Detergente Polvo Bolsa 24 und/caja 250g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-012", nombre: "3D Lavanda Detergente Polvo Bolsa 98 und/caja 125g", categoria: "Aseo", embalaje: 98 },
  { codigo: "ASE-013", nombre: "3D Manzana Detergente Polvo Bolsa 4 und/caja 3kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-014", nombre: "3D Manzana Detergente Polvo Bolsa 6 und/caja 2kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-015", nombre: "3D Manzana Detergente Polvo Bolsa 12 und/caja 1kg", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-016", nombre: "3D Manzana Detergente Polvo Bolsa 22 und/caja 500g", categoria: "Aseo", embalaje: 22 },
  { codigo: "ASE-017", nombre: "3D Detergente Líquido Botella / Doypack 12 und/caja 1L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-018", nombre: "3D Detergente Líquido Doypack 6 und/caja", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-019", nombre: "3D Detergente Líquido Botella 12 und/caja 2L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-020", nombre: "3D Detergente Líquido Botella 4 und/caja 4L", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-021", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 3 und/caja 5kg", categoria: "Aseo", embalaje: 3 },
  { codigo: "ASE-022", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 4 und/caja 4kg", categoria: "Aseo", embalaje: 4 },
  { codigo: "ASE-023", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 6 und/caja 3kg", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-024", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 8 und/caja 2kg", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-025", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 18 und/caja 1kg", categoria: "Aseo", embalaje: 18 },
  { codigo: "ASE-026", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 18 und/caja 700g", categoria: "Aseo", embalaje: 18 },
  { codigo: "ASE-027", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 30 und/caja 450g", categoria: "Aseo", embalaje: 30 },
  { codigo: "ASE-028", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 64 und/caja 225g", categoria: "Aseo", embalaje: 64 },
  { codigo: "ASE-029", nombre: "Fab Ultra Flash Detergente Polvo Bolsa 112 und/caja 100g", categoria: "Aseo", embalaje: 112 },
  { codigo: "ASE-030", nombre: "Fab Ultra Flash Detergente Líquido Doypack 12 und/caja 300ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-031", nombre: "Fab Ultra Flash Detergente Líquido Doypack 12 und/caja 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-032", nombre: "Fab Ultra Flash Detergente Líquido Doypack 5 und/caja 1.3L", categoria: "Aseo", embalaje: 5 },
  { codigo: "ASE-033", nombre: "Fab Ultra Flash Detergente Líquido Doypack 5 und/caja 1.8L", categoria: "Aseo", embalaje: 5 },
  { codigo: "ASE-034", nombre: "Fab Ultra Flash Líquido Doypack 2 und/caja 330ml Concentrado", categoria: "Aseo", embalaje: 2 },
  { codigo: "ASE-035", nombre: "Aromatel Suavizante para Ropa 900ml (Floral / Frambuesa / Manzana)", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-036", nombre: "Aromatel Suavizante para Ropa 2500ml (Floral / Mandarina / Manzana)", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-037", nombre: "Aromatel Líquido 1.8L / 4L", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-038", nombre: "Aromatel Suavizante Mega Pack 420ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-039", nombre: "Aromatel Doypack 900ml / 1.3L Floral", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-040", nombre: "Lavomatic Detergente Líquido Doypack 12 und/caja 1.3L", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-041", nombre: "Lavomatic Detergente Líquido Doypack 8 und/caja 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-042", nombre: "Vel Rosita Jabón Barra 25 und/paca 180g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-043", nombre: "Vel Rosita Jabón Barra 24 und/paca 3x180g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-044", nombre: "Vel Rosita Detergente Líquido Doypack 12 und/paca 300ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-045", nombre: "Vel Rosita Detergente Líquido Doypack 12 und/paca 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-046", nombre: "Vel Rosita Detergente Líquido Doypack 8 und/paca 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-047", nombre: "Vel Rosita Detergente Líquido Botella 3 und/paca 3L", categoria: "Aseo", embalaje: 3 },
  { codigo: "ASE-048", nombre: "Coco Varela Jabón Barra 25 und/paca 180g", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-049", nombre: "Coco Varela Jabón Barra 10 und/paca 3x300g", categoria: "Aseo", embalaje: 10 },
  { codigo: "ASE-050", nombre: "Coco Varela Detergente Líquido Doypack 12 und/paca 300ml / 900ml", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-051", nombre: "Coco Varela Detergente Líquido Doypack 8 und/paca 1.8L", categoria: "Aseo", embalaje: 8 },
  { codigo: "ASE-052", nombre: "Coco Varela Detergente Líquido Botella 6 und/paca 3L", categoria: "Aseo", embalaje: 6 },
  { codigo: "ASE-053", nombre: "Barrigón Jabón Barra 12 und/caja 2x400g", categoria: "Aseo", embalaje: 12 },
  { codigo: "ASE-054", nombre: "Puro Fuerza Azul Jabón Barra 25 und/caja (360g / 320g / 180g)", categoria: "Aseo", embalaje: 25 },
  { codigo: "ASE-055", nombre: "Puro Fuerza Azul Jabón Barra 24 und/caja 3x215g", categoria: "Aseo", embalaje: 24 },
  { codigo: "ASE-056", nombre: "Fab Multiusos Jabón Barra 48 und/caja (200g / 300g)", categoria: "Aseo", embalaje: 48 }
];

const STORAGE_KEY = "inventario_bodega_v1";
let conteo = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");
const btnLimpiar = document.getElementById("btnLimpiar");

function guardarEstado() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conteo));
}

function obtenerCantidad(codigo) {
  return conteo[codigo] || { pacas: 0, unidades: 0 };
}

function renderizarTabla() {
  const texto = buscador.value.trim().toLowerCase();
  const catSeleccionada = filtroCategoria.value;

  const filtrados = catalogoProductos.filter((prod) => {
    const coincideTexto =
      prod.codigo.toLowerCase().includes(texto) ||
      prod.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      catSeleccionada === "TODAS" || prod.categoria === catSeleccionada;
    return coincideTexto && coincideCategoria;
  });

  cuerpoTabla.innerHTML = "";

  filtrados.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    const totalUnidadesFila = pacas * prod.embalaje + unidades;

    const tr = document.createElement("tr");
    if (totalUnidadesFila > 0) tr.classList.add("con-stock");

    tr.innerHTML = `
      <td><strong>${prod.codigo}</strong></td>
      <td>${prod.nombre}</td>
      <td>${prod.categoria}</td>
      <td>x${prod.embalaje}</td>
      <td>
        <input
          type="number"
          min="0"
          inputmode="numeric"
          class="qty-input"
          data-codigo="${prod.codigo}"
          data-tipo="pacas"
          value="${pacas || ""}"
          placeholder="0"
        />
      </td>
      <td>
        <input
          type="number"
          min="0"
          inputmode="numeric"
          class="qty-input"
          data-codigo="${prod.codigo}"
          data-tipo="unidades"
          value="${unidades || ""}"
          placeholder="0"
        />
      </td>
      <td class="total-fila" id="total-${prod.codigo}">${totalUnidadesFila}</td>
    `;

    cuerpoTabla.appendChild(tr);
  });

  actualizarTotales(filtrados);
}

function actualizarTotales(listaVisible) {
  let sumaPacasVisibles = 0;
  let sumaUnidadesVisibles = 0;
  let sumaTotalUnidadesVisibles = 0;

  listaVisible.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    sumaPacasVisibles += pacas;
    sumaUnidadesVisibles += unidades;
    sumaTotalUnidadesVisibles += pacas * prod.embalaje + unidades;
  });

  document.getElementById("footPacas").textContent = sumaPacasVisibles;
  document.getElementById("footUnidades").textContent = sumaUnidadesVisibles;
  document.getElementById("footTotalUnidades").textContent = sumaTotalUnidadesVisibles;

  let globalReferencias = 0;
  let globalPacas = 0;
  let globalUnidades = 0;

  catalogoProductos.forEach((prod) => {
    const { pacas, unidades } = obtenerCantidad(prod.codigo);
    if (pacas > 0 || unidades > 0) {
      globalReferencias++;
      globalPacas += pacas;
      globalUnidades += unidades;
    }
  });

  document.getElementById("totalReferencias").textContent = globalReferencias;
  document.getElementById("totalPacas").textContent = globalPacas;
  document.getElementById("totalUnidades").textContent = globalUnidades;
}

cuerpoTabla.addEventListener("input", (e) => {
  if (!e.target.classList.contains("qty-input")) return;

  const codigo = e.target.dataset.codigo;
  const tipo = e.target.dataset.tipo;
  const valor = Math.max(0, parseInt(e.target.value, 10) || 0);

  if (!conteo[codigo]) {
    conteo[codigo] = { pacas: 0, unidades: 0 };
  }
  conteo[codigo][tipo] = valor;

  if (conteo[codigo].pacas === 0 && conteo[codigo].unidades === 0) {
    delete conteo[codigo];
  }

  guardarEstado();

  const prod = catalogoProductos.find((p) => p.codigo === codigo);
  const { pacas, unidades } = obtenerCantidad(codigo);
  const totalFila = pacas * prod.embalaje + unidades;

  const celdaTotal = document.getElementById(`total-${codigo}`);
  if (celdaTotal) celdaTotal.textContent = totalFila;

  const fila = e.target.closest("tr");
  fila.classList.toggle("con-stock", totalFila > 0);

  const texto = buscador.value.trim().toLowerCase();
  const catSeleccionada = filtroCategoria.value;
  const visibles = catalogoProductos.filter(
    (p) =>
      (p.codigo.toLowerCase().includes(texto) ||
        p.nombre.toLowerCase().includes(texto)) &&
      (catSeleccionada === "TODAS" || p.categoria === catSeleccionada)
  );
  actualizarTotales(visibles);
});

buscador.addEventListener("input", renderizarTabla);
filtroCategoria.addEventListener("change", renderizarTabla);

btnLimpiar.addEventListener("click", () => {
  if (!confirm("¿Seguro que deseas borrar todo el conteo guardado?")) return;
  conteo = {};
  guardarEstado();
  renderizarTabla();
});

renderizarTabla();
